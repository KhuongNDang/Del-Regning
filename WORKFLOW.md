# Workflow: programmeringsopgave løst med en kodeagent

**Kursus:** AIDA Fall 2026, 04-Kodeagenter
**Agent:** Claude Code (desktop-appen), modellen Claude Sonnet 5.6
**Opgave:** En webapp i TypeScript, der deler udgifter og viser, hvem der skylder hvem

## 1. Fra opgavetekst til konkret opgave

Jeg gav agenten et skærmbillede af kursussiden og skrev: *"hjælp mig med at lave en app der løser denne opgave i billedet"*. Siden nævner ikke en bestemt programmeringsopgave, så agenten gav mig forslag at vælge imellem.

Først valgte jeg en pickleball-pointtæller, og agenten byggede den. Derefter skrev jeg *"kan vi lave det om til noget andet end pickleball?"* og valgte "Del regningen". Agenten byggede den nye app i en ny mappe og genbrugte opsætningen og den lokale server.

**Arbejdsdeling:** Jeg valgte opgaven. Agenten foreslog arkitekturen, skrev koden og testene og afprøvede appen.

## 2. Arkitektur

| Fil | Ansvar |
| --- | --- |
| `src/split.ts` | Beregningerne som funktioner uden DOM. |
| `src/app.ts` | Formularer, visning og lagring i browseren. |
| `index.html`, `style.css` | Siden. |
| `server.js` | Lille lokal server, der kun udleverer appens egne filer. |
| `test/split.test.ts` | Test af beregningerne med Nodes indbyggede testværktøj. |

Valg undervejs:

- Beløb regnes i hele øre for at undgå afrundingsfejl med kommatal.
- Går et beløb ikke op, får de første deltagere én øre ekstra, så summen passer.
- Afregningen lader den, der skylder mest, betale til den, der har mest til gode. Det giver få overførsler, men ikke nødvendigvis det færrest mulige.

## 3. Test først

1. Agenten skrev funktionerne som tomme skaller, der kastede `ikke implementeret`.
2. Agenten skrev 8 test og kørte dem. Alle 8 fejlede.
3. Derefter blev funktionerne skrevet, og alle 8 bestod i første forsøg.

## 4. Debugging og refactoring

Denne app krævede ingen fejlretning efter implementeringen og blev ikke refaktoreret.

Den første app (pointtælleren) gjorde begge dele:

- En test fejlede, fordi testens rækkefølge af dueller var forkert, ikke koden.
- Et felt til kampens mål kunne ændres midt i kampen uden virkning. Det blev låst.
- En funktion blev delt i to (`addPoint` og `loseServe`), og testene bestod både før og efter.

## 5. Afprøvning i browseren

Agenten tilføjede tre personer (et dobbelt navn blev afvist) og to udgifter, prøvede et ugyldigt beløb (fejlbesked), genindlæste siden (listen var bevaret), slettede en udgift og så siden på mobilbredde. Der var ingen fejl i browserkonsollen.

Ikke afprøvet: "Start forfra" og brug på en rigtig telefon.

## 6. Refleksion

*Skriv selv: Hvad gik godt i samarbejdet med agenten? Hvad skulle du selv beslutte eller kontrollere? Hvad ville du gøre anderledes?*
