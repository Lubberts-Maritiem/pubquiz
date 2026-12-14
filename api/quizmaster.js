// Quizmaster-login: controleert het wachtwoord en geeft een moderatorsleutel (JWT) voor JaaS terug.
// Geheimen staan als Environment Variables in Vercel, nooit in deze code:
//   QUIZMASTER_WACHTWOORD  het wachtwoord voor de quizmasters
//   JAAS_PRIVATE_KEY       de private key (PEM) van de JaaS API key
//   JAAS_KEY_ID            het laatste deel van de Key ID uit JaaS, bijvoorbeeld "a1b2c3"
const crypto = require("crypto");

const APP_ID = "vpaas-magic-cookie-7a6170f550a74d8bb3a7833fb5d5fd47";
const GELDIG_UREN = 12;

const b64url = (x) => Buffer.from(typeof x === "string" ? x : JSON.stringify(x)).toString("base64url");

function gelijk(a, b) {
  const ha = crypto.createHash("sha256").update(String(a)).digest();
  const hb = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ fout: "Gebruik POST." });
  }

  const wachtwoord = process.env.QUIZMASTER_WACHTWOORD;
  const sleutel = process.env.JAAS_PRIVATE_KEY;
  const keyId = (process.env.JAAS_KEY_ID || "").trim().split("/").pop();
  if (!wachtwoord || !sleutel || !keyId) {
    return res.status(503).json({ fout: "De quizmaster-login is nog niet ingesteld." });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch (e) { body = {}; }
  }
  const ingevuld = String((body && body.wachtwoord) || "");
  const naam = String((body && body.naam) || "Quizmaster").trim().slice(0, 40) || "Quizmaster";

  if (!gelijk(ingevuld, wachtwoord)) {
    await new Promise((r) => setTimeout(r, 1500));
    return res.status(401).json({ fout: "Onjuist wachtwoord." });
  }

  const nu = Math.floor(Date.now() / 1000);
  const exp = nu + GELDIG_UREN * 3600;
  const header = { alg: "RS256", typ: "JWT", kid: `${APP_ID}/${keyId}` };
  const payload = {
    aud: "jitsi", iss: "chat", sub: APP_ID, room: "*",
    iat: nu, nbf: nu - 60, exp,
    context: {
      user: { moderator: true, name: naam, id: "quizmaster-" + crypto.randomUUID(), avatar: "", email: "" },
      features: {
        livestreaming: false, recording: false, transcription: false,
        "outbound-call": false, "sip-outbound-call": false, "file-upload": false,
        "list-visitors": false, flip: false,
      },
    },
  };

  try {
    const pem = sleutel.includes("\\n") ? sleutel.replace(/\\n/g, "\n") : sleutel;
    const data = b64url(header) + "." + b64url(payload);
    const handtekening = crypto.sign("RSA-SHA256", Buffer.from(data), pem).toString("base64url");
    return res.status(200).json({ jwt: data + "." + handtekening, geldigTot: exp * 1000 });
  } catch (e) {
    return res.status(500).json({ fout: "De sleutel kon niet worden gemaakt. Controleer JAAS_PRIVATE_KEY in Vercel." });
  }
};
