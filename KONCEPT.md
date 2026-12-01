# Notkollen – koncept och testplan

**Mål (en sak):** läsa noter. Eleven ska kunna avgöra hur lång en not är, vilken ton
en not på notsystemet motsvarar och hur en takt fylls.

**Målgrupp och årskurs:** musik åk 4–6 (kategori 3–6). Katalogen hade två appar i
Kreativt × 3–6 (Färghjulet, Tryckpressen) och ingen om notläsning.

**Kärnmekanik (touch först):** en notbild ritas i kod (notsystem med G-klav, noter,
taktlinjer) och eleven trycker på ett av tre kort. Ett tryck per uppgift, inget drag,
ingen text att läsa för att komma igång – frågan skrivs och läses upp.

**5-minuterssession:** 15 uppgifter i tre nivåer, fem i varje. Stjärna per rätt svar
på första försöket. Fel kostar ingen stjärna; efter ett fel en uppmaning, efter två
pulserar rätt kort. Slutruta med "Nästa nivå" och "↻".

**Belöning barnet kan berätta om:** stjärnor per nivå och en slutruta – "jag klarade
alla nivåer med 15 stjärnor".

**Vad barnet lär:**
- Nivå 1 – notvärden: fjärdedelsnot (1 slag), halvnot (2), helnot (4), åttondelsnot (½)
  och prickad halvnot (3).
- Nivå 2 – tonnamn på G-klavens notsystem: noten läses av på linjer och i mellanrum
  (E, G, A, H, C), och tonen hörs (WebAudio) när svaret är rätt.
- Nivå 3 – fyll en 4/4-takt: hur många slag fattas när noter redan står i takten.

**Lgr22 (1 punkt):** MU.4-6.2.5 – "Musiksymboler, grafisk notation, ackordbeteckningar
och grundläggande notkännedom." (ordagrant ur Skolverkets API).

**Varför det funkar på iPad:** allt ritas i kod (ingen CDN, inga bildfiler), ett tryck
per uppgift, stora kort (≥ 76 px), 0 px scroll i alla testade storlekar, ljudreglage,
`prefers-reduced-motion`, Kottens hörn (80×80 px uppe till vänster) hålls tomt.

## Testplan (mätbara krav)
1. Spelbart med bara fingrar: ett tryck per uppgift, tryckytor ≥ 44 px.
2. Allt ryms: `scrollHeight − innerHeight == 0` och `scrollWidth − innerWidth == 0`
   i 1024×768, 768×1024, 390×844, 1440×900.
3. Svensk text i barnets nivå, "du" inte "ni"; allt som sägs står också skrivet.
4. Återkoppling + nytt försök: fel kostar ingen stjärna, två fel ger puls.
5. Ingen inloggning, ingen reklam, inga länkar ut, inga uppgifter om barn.
6. Korrekt notkunskap: varje uppgift kontrolleras av `node verify.cjs` mot en
   handskriven tabell (notvärden, frekvenser, hur många slag som fattas i takten).
7. Röst: varje replik har en färdig mp3 (sv-SE-Sofie), ingen talsyntes i koden.
