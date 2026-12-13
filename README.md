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

Gasten doen mee zonder sleutel en zijn gewone deelnemers. Quizmasters zijn moderator via een persoonlijke sleutel (JWT):

1. Open `https://lubberts-maritiem.github.io/pubquiz/#quizmaster`.
2. Plak je quizmastersleutel in het vak **Quizmastersleutel** en klik **Bewaren**. De sleutel blijft alleen in die browser bewaard.
3. Doe mee. Zodra je moderator bent, gaat de **wachtkamer** automatisch aan. Gasten kloppen aan; jij krijgt een melding met **Toelaten / Afwijzen**.

Kom als eerste binnen: wie vóór de quizmaster binnenkomt, zit er al in voordat de wachtkamer aangaat.

De sleutels zijn ondertekend met een eigen sleutelpaar (publieke sleutel staat in JaaS onder API keys) en zijn geldig tot 2 januari 2027. De sleutels staan nooit in deze repository.
