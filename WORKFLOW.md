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

## Senere: nyt design

Jeg bad agenten om et mere moderne udseende. Siden fik kort i to kolonner (én på telefon), et samlet beløb og lyst og mørkt tema. Beregningerne blev ikke ændret, og de 8 test bestod stadig. Agenten så designet igennem i browseren på computer- og mobilbredde.

## 6. Refleksion

*Udkast skrevet af kodeagenten.*

**Hvad gik godt?** Jeg kunne starte med et skærmbillede og en kort besked og få en kørende app. Fordi testene blev skrevet før koden, var der noget konkret at holde koden op imod. Det var også billigt at skifte emne: opsætningen og serveren kunne genbruges, da pointtælleren blev til "Del regningen".

**Hvad skulle jeg selv beslutte?** Opgaveteksten var åben, så jeg skulle vælge, hvad der skulle bygges, og senere at emnet skulle skiftes. Agenten kom med forslag, men retningen var min.

**Hvad skal man være opmærksom på?** Grønne test betyder ikke, at alt er rigtigt. I den første app var en af agentens egne test forkert, og en fejl i brugerfladen blev ikke fanget af testene, fordi de kun dækkede reglerne. Meget af koden er skrevet uden, at jeg har været med linje for linje, så jeg er nødt til at læse den for at kunne stå inde for den.

**Hvad ville jeg gøre anderledes?** Jeg ville beskrive opgaven og kravene, før agenten begynder at bygge, så emnet ligger fast fra start. Jeg ville også selv gennemgå koden og afprøve appen på en telefon, i stedet for kun at stole på agentens afprøvning.
