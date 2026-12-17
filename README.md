# Kemi och fysik åk 7–9 – interaktiv kurs

En interaktiv webbkurs i kemi och fysik för högstadiet (årskurs 7–9), kopplad till det centrala innehållet i Lgr22. Den har samma upplägg som kursen *Matematik åk 7–9*.

**Startsida:** *Naturvetenskapens hjältar*. Där finns sexton forskare med sina formler, interaktiva demos och spelet "Vem är vem?".

## Innehåll
- 38 lektioner i 9 moduler:
  - Gemensamt: Arbeta som en forskare
  - Kemi: Materia och atomer · Kemiska reaktioner · Kolets kemi, kropp och miljö
  - Fysik: Krafter och rörelse · Energi, värme och klimat · Elektricitet och magnetism · Ljud, ljus och strålning · Universum
- Varje lektion har en genomgång, lösta exempel, en interaktiv laboration, en resonemangsfråga med utvecklat svar och övningar på tre nivåer (ungefär E, C och A) med ledtrådar och lösningar. Lektionen avslutas med en sammanfattning och en ordlista.
- *Labba själv*: enkla försök med vardagsmaterial och säkerhetsinformation i många lektioner.
- Interaktivt periodiskt system med alla 118 grundämnen.
- Diagnos och självtest för varje modul, och slutprov i kemi, i fysik eller i båda.
- Formelsamling, ordlista och en lärarsida med en matris som kopplar lektionerna till Lgr22.
- Uppgiftsblad med facit som går att skriva ut.

## Publicera med GitHub Pages
1. Skapa ett nytt repo, till exempel `KemiFysik79`.
2. Ladda upp **alla filer** i den här mappen till repots rot (Add file → Upload files).
3. Gå till Settings → Pages och välj *Deploy from a branch* → `main` / `/ (root)` → Save.
4. Efter någon minut finns kursen på `https://<användarnamn>.github.io/<repo>/`.

Kursen är helt statisk och behöver inget byggsteg. KaTeX laddas från cdn.jsdelivr.net. Elevernas framsteg sparas bara lokalt i webbläsaren (localStorage).

## Filer
| Fil | Innehåll |
|---|---|
| `index.html`, `hjaltar.js` | Startsidan Naturvetenskapens hjältar |
| `kurs.html` | Kursöversikt och framsteg |
| `lektion.html` | Lektionssidan (`lektion.html?id=3.4`) |
| `prov.html` | Diagnos, självtest och slutprov |
| `periodiska.html`, `periodiska.js` | Periodiska systemet |
| `formler.html`, `ordlista.html`, `larare.html` | Formelsamling, ordlista och lärarsida |
| `kurs.js` | Motorn: rättning, övningar, laborationer och framsteg |
| `data-m1.js` … `data-m9.js` | Innehållet i modulerna |
| `style.css` | Gemensam stil |

## Kursen som app (PWA)
Kursen kan installeras som en app och fungerar sedan utan internet.
- **iPhone/iPad:** öppna kursen i Safari → Dela → *Lägg till på hemskärmen*.
- **Android:** öppna kursen i Chrome och tryck på *Installera app* (eller på knappen *📲 Installera appen* på startsidan).
- **Dator:** öppna kursen i Chrome eller Edge och klicka på installera-ikonen i adressfältet.

Appfilerna är `manifest.json`, `sw.js`, `app.js` och ikonerna (`*.png`).
**När du ändrar något i kursen:** öka `VERSION` i `sw.js` (till exempel `kemifysik79-v2`). Då hämtar de installerade apparna de nya filerna.
