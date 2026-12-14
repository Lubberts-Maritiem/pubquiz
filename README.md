# Nieuwjaarspubquiz 2027 · Café het Bolle Buikje

Een online "lobby" waarmee mensen thuis kunnen meedoen met de pubquiz. De pagina draait gratis op GitHub Pages; de videocall loopt via [Jitsi Meet](https://meet.jit.si) (gratis, geen account nodig voor deelnemers).

## Instellingen

Bovenaan het script in `index.html` staat een blok `INSTELLINGEN`:

- `ruimte`: naam van de Jitsi-vergaderruimte. Houd hem lang en uniek.
- `start`: begintijd van de quiz, voor de aftelklok.
- `datum`: de tekst onder de titel.

## Online zetten (GitHub Pages)

1. Zet deze bestanden in een repository op GitHub.
2. Ga naar **Settings > Pages**, kies bij *Source* **Deploy from a branch**, branch `main`, map `/ (root)`, en klik **Save**.
3. Na een minuut staat de site op `https://<account>.github.io/<repository>/`.

## Tips voor de quizmasters

- **Start de call als eerste.** Op meet.jit.si moet de organisator inloggen (Google, GitHub of Facebook) om de vergadering te starten. Doe dat een kwartier van tevoren.
- **Zet een wachtwoord of wachtkamer aan** via het beveiligingsschild in Jitsi, als je zeker wilt weten dat er geen vreemden binnenkomen.
- **Scherm delen met geluid:** speel de PowerPoint af in de presentatieweergave en deel het venster. Voor video's en muziek met geluid: deel in Chrome of Edge een **tabblad** of je **hele scherm** en vink *Systeemaudio/tabbladaudio delen* aan.
- **Vraag deelnemers hun microfoon uit te zetten** tijdens de vragen.

## Videocall via JaaS (8x8)

De call is ingebouwd in de pagina via JaaS (Jitsi as a Service van 8x8), gratis tot 25 deelnemers tegelijk. De AppID staat in `INSTELLINGEN.jaasAppId`. Maak je dat veld leeg, dan opent de call weer in een nieuw tabblad op meet.jit.si.

## Wachtkamer en quizmasters

Gasten doen mee zonder login en zijn gewone deelnemers. Quizmasters loggen in met een wachtwoord en worden moderator:

1. Open `https://bollebuikje.vercel.app/#quizmaster`.
2. Vul je naam in, daarna het **wachtwoord**, en klik **Inloggen**. Je blijft 12 uur ingelogd in die browser.
3. Doe mee. Zodra je moderator bent, gaat de **wachtkamer** automatisch aan. Gasten kloppen aan; jij krijgt een melding met **Toelaten / Afwijzen**.

Kom als eerste binnen: wie vóór de quizmaster binnenkomt, zit er al in voordat de wachtkamer aangaat.

De login werkt alleen op Vercel, want hij gebruikt de serverfunctie `api/quizmaster.js`. Die controleert het wachtwoord en maakt een moderatorsleutel (JWT) die 12 uur geldig is.

### Instellingen in Vercel (Settings > Environment Variables)

| Naam | Inhoud |
|---|---|
| `QUIZMASTER_WACHTWOORD` | het wachtwoord voor de quizmasters |
| `JAAS_PRIVATE_KEY` | de private key (PEM) van de API key in JaaS |
| `JAAS_KEY_ID` | de Key ID uit JaaS (het deel na de `/`) |

Na het wijzigen van deze waarden: **Redeploy** in Vercel. Geen van deze waarden staat in deze repository.
