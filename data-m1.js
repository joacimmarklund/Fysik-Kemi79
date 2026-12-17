/* Modul 1 – Arbeta som en forskare */
L({
  id: '1.1', t: 'Systematiska undersökningar', ak: 7, lgr: ['S1'], m: 'galilei',
  ing: 'Hur tar man reda på om något stämmer? Här lär du dig planera en undersökning så att resultatet går att lita på.',
  g: `<p>En <b>systematisk undersökning</b> är ett planerat sätt att få svar på en fråga. Den följer ungefär de här stegen:</p>
<ol><li><b>Fråga</b> som går att undersöka, till exempel <i>Hur påverkar vattnets temperatur hur snabbt en brustablett löses upp?</i></li>
<li><b>Hypotes</b> – vad du tror ska hända, <b>och varför</b>.</li>
<li><b>Planering</b> – material, metod, vad du ska mäta och vilka risker som finns.</li>
<li><b>Genomförande</b> – gör försöket och skriv upp resultatet direkt.</li>
<li><b>Slutsats</b> – svara på frågan med hjälp av resultatet.</li>
<li><b>Utvärdering</b> – felkällor och förbättringar.</li></ol>
<h3>Ändra en sak i taget</h3>
<ul><li>Den <b>oberoende variabeln</b> är det du ändrar (temperaturen).</li>
<li>Den <b>beroende variabeln</b> är det du mäter (tiden).</li>
<li><b>Kontrollvariabler</b> är allt som ska vara lika (mängd vatten, samma sorts tablett, ingen omrörning).</li></ul>
<div class="tips">En hypotes är inte "fel" om försöket visar något annat. Då har du lärt dig något!</div>
<p>Gör försöket <b>flera gånger</b>. Då märker du om ett värde sticker ut, och medelvärdet blir säkrare.</p>`,
  ex: [
    { q: 'Ali vill veta om salt is smälter snabbare än vanlig is. Vad ska han ändra, mäta och hålla lika?', l: 'Han <b>ändrar</b> om isen har salt på sig eller inte. Han <b>mäter</b> tiden tills isen har smält. Han <b>håller lika</b> isbitarnas storlek och form, rummets temperatur och underlaget.' },
    { q: 'Skriv en hypotes med motivering till brustablettsförsöket.', l: '"Jag tror att tabletten löses snabbare i varmt vatten, <b>eftersom</b> vattnets partiklar rör sig snabbare där och krockar oftare med tabletten."' }
  ],
  u: {
    txt: 'Brustablettsförsöket. Välj temperatur och tryck på <b>Mät</b> flera gånger. Tiderna varierar lite – precis som i verkligheten. Vilket samband ser du?',
    r: [{ id: 'T', namn: 'Vattnets temperatur', min: 5, max: 65, steg: 10, v: 25, vis: function (v) { return v + ' °C'; } }], h: 300,
    init: function (s) { s.p = []; },
    k: [{ t: 'Mät ⏱', f: function (s) { s.p.push([s.T, 120 * Math.exp(-0.028 * s.T) * (0.92 + Math.random() * 0.16)]); } }, { t: 'Rensa', f: function (s) { s.p = []; } }],
    rita: function (c, s, h) { h.vy(-8, 72, -14, 130); h.rut(10, 20); h.T('tid (s)', 78, 16, { f: '13px system-ui', c: F.gra }); h.T('temperatur (°C)', 628, 250, { a: 'right', f: '13px system-ui', c: F.gra }); s.p.forEach(function (p, i) { h.pk(p[0], p[1], i === s.p.length - 1 ? F.rd : F.tu); }); },
    text: function (s) { if (!s.p.length) return 'Inga mätningar än.'; var n = s.p.filter(function (p) { return p[0] === s.T; }), m = n.reduce(function (a, p) { return a + p[1]; }, 0) / (n.length || 1); return n.length ? '<b>' + n.length + '</b> mätning(ar) vid ' + s.T + ' °C. Medelvärde: <b>' + fmt(m, 0) + ' s</b>.' : 'Ingen mätning vid ' + s.T + ' °C än.'; }
  },
  lab: { t: 'Brustabletter i varmt och kallt vatten', m: 'tre likadana brustabletter, tre glas, kallt, ljummet och varmt kranvatten, tidtagarur', s: ['Skriv en hypotes med motivering.', 'Häll lika mycket vatten i varje glas.', 'Släpp i en tablett i taget och ta tiden tills den är helt löst.', 'Rita ett diagram med temperaturen på x-axeln och tiden på y-axeln.'], r: 'Använd kranvatten, inte kokande vatten. Drick inte lösningen.', f: 'Tabletten löses snabbast i det varma vattnet. Partiklarna rör sig snabbare när det är varmt. De krockar oftare och hårdare, så reaktionen går fortare.' },
  res: { q: 'Två elever undersöker vilket hushållspapper som suger bäst. Elev A använder olika stora papper men lika mycket vatten. Elev B gör allt lika men bara en gång. Vilken undersökning litar du mest på, och hur kan båda bli bättre?', l: 'Elev A:s resultat går inte att tolka, eftersom <b>två saker ändras samtidigt</b>: märket och storleken. Ett större papper suger mer oavsett märke. Elev B har kontroll över variablerna, så den undersökningen är mer tillförlitlig, men ett enda försök kan påverkas av slumpen. A bör klippa lika stora bitar. B bör upprepa försöket minst tre gånger och räkna medelvärde. Båda bör väga pappret före och efter i stället för att bedöma med ögat.' },
  ov: [
    [MC('Vad är en hypotes?', ['En motiverad gissning om vad som ska hända', 'Ett bevis för att något är sant', 'En lista med material', 'En sammanfattning av resultatet'], 'En hypotes är vad du tror ska hända och varför. Den formuleras <b>före</b> försöket.'),
    MC('Vilken fråga går att undersöka med ett försök i klassrummet?', ['Hur påverkar höjden hur högt en boll studsar?', 'Är fotboll roligare än hockey?', 'Vilken färg är finast?', 'Borde alla äta frukost?'], 'Höjd går att ändra och studs går att mäta. De andra frågorna handlar om åsikter.'),
    MC('Vad kallas det som du själv ändrar i ett försök?', ['Oberoende variabel', 'Beroende variabel', 'Kontrollvariabel', 'Felkälla'], 'Den oberoende variabeln är den du bestämmer över.'),
    SF('I en rättvis undersökning ändrar man så många saker som möjligt på en gång.', false, 'Man ändrar en sak i taget, annars vet man inte vad som påverkade resultatet.'),
    MC('Varför upprepar man ett försök flera gånger?', ['För att resultatet ska bli säkrare', 'För att hypotesen ska bli rätt', 'För att slippa skriva rapport', 'För att få olika svar att välja mellan'], 'Upprepning visar hur mycket värdena varierar och avslöjar misstag.')],
    [MC('Maja undersöker hur mängden ljus påverkar hur höga ärtplantor blir. Vilken är den beroende variabeln?', ['Plantornas höjd', 'Mängden ljus', 'Mängden vatten', 'Jordens sort'], 'Höjden är det hon mäter. Den <i>beror</i> på ljuset.', 'Den beroende variabeln är det man mäter.'),
    MC('Maja undersöker hur mängden ljus påverkar ärtplantors höjd. Vad ska hon hålla lika?', ['Mängden vatten och jord', 'Mängden ljus', 'Plantornas höjd', 'Ingenting'], 'Vatten och jord är kontrollvariabler. Ljuset ska ändras och höjden mätas.'),
    function () { var a = R(20, 40), d = R(1, 4), e = R(1, 3), s = a + (a + d + e) + (a + 2 * d - e); while (s % 3) { s++; } var x = s - a - (a + d); return NU('En brustablett löses på ' + a + ' s, ' + (a + d) + ' s och ' + x + ' s i tre likadana försök. Vilket är medelvärdet?', s / 3, 's', '$\\frac{' + a + ' + ' + (a + d) + ' + ' + x + '}{3} = \\frac{' + s + '}{3} = ' + s / 3 + '$ s', 'Lägg ihop tiderna och dela med antalet försök.'); },
    MC('Vilken hypotes är bäst motiverad?', ['Sockret löses snabbare i varmt vatten eftersom partiklarna rör sig snabbare', 'Sockret löses snabbare i varmt vatten eftersom det brukar vara så', 'Jag tror att det blir bra', 'Sockret löses nog'], 'En bra hypotes förklarar <i>varför</i> med naturvetenskap.')],
    [MC('I ett försök blev tiderna 31 s, 32 s, 58 s och 30 s. Vad är klokast att göra?', ['Undersöka vad som hände vid 58 s och göra om den mätningen', 'Stryka 58 s utan att berätta det', 'Använda bara 58 s', 'Ändra hypotesen så att den passar'], 'Ett värde som avviker mycket kan bero på ett misstag. Man gör om mätningen och redovisar öppet vad man har gjort.'),
    MC('En grupp testar om en ny tandkräm ger vitare tänder. Gruppen som får tandkrämen slutar samtidigt dricka kaffe. Vad är problemet?', ['Man vet inte om det är tandkrämen eller kaffet som påverkar', 'Man borde ha fler färger på tandkrämen', 'Försöket är för långt', 'Det finns inget problem'], 'Två variabler ändras samtidigt. En <b>kontrollgrupp</b> med samma vanor behövs.'),
    MC('Varför låter man ofta en kontrollgrupp få ett verkningslöst piller när man testar läkemedel?', ['För att skilja läkemedlets verkan från effekten av att tro på behandlingen', 'För att spara pengar', 'För att alla ska bli lika friska', 'För att göra försöket kortare'], 'Förväntningar kan göra att man känner sig bättre (placeboeffekt). Skillnaden mellan grupperna visar vad läkemedlet gör.')]
  ],
  f: ['Fråga → hypotes → planering → genomförande → slutsats → utvärdering', 'Ändra <b>en</b> sak i taget och håll resten lika', 'Upprepa och räkna medelvärde'],
  o: { 'hypotes': 'En motiverad gissning om vad en undersökning ska visa.', 'oberoende variabel': 'Det man själv ändrar i ett försök.', 'beroende variabel': 'Det man mäter i ett försök.', 'kontrollvariabel': 'Något som hålls lika under hela försöket.', 'felkälla': 'Något som kan göra att resultatet blir osäkert eller fel.' }
});

L({
  id: '1.2', t: 'Mäta, räkna och redovisa', ak: 7, lgr: ['S1', 'F10'], m: 'celsius',
  ing: 'Mätvärden är forskarens råmaterial. Här tränar du på enheter, prefix, noggrannhet och diagram.',
  g: `<p>En <b>storhet</b> är något som går att mäta, till exempel längd, massa, tid eller temperatur. Ett mätvärde består av ett <b>mätetal</b> och en <b>enhet</b>: 25 cm.</p>
<div class="tabell-wrap"><table class="tab"><tr><th>Storhet</th><th>Beteckning</th><th>Enhet</th><th>Instrument</th></tr>
<tr><td>Längd</td><td>s</td><td>meter (m)</td><td>linjal, måttband</td></tr><tr><td>Massa</td><td>m</td><td>kilogram (kg)</td><td>våg</td></tr>
<tr><td>Tid</td><td>t</td><td>sekund (s)</td><td>tidtagarur</td></tr><tr><td>Volym</td><td>V</td><td>m³, liter</td><td>mätglas</td></tr>
<tr><td>Kraft</td><td>F</td><td>newton (N)</td><td>dynamometer</td></tr><tr><td>Temperatur</td><td>T</td><td>°C, kelvin (K)</td><td>termometer</td></tr>
<tr><td>Ström</td><td>I</td><td>ampere (A)</td><td>amperemeter</td></tr><tr><td>Spänning</td><td>U</td><td>volt (V)</td><td>voltmeter</td></tr></table></div>
<h3>Prefix</h3><p>milli (m) = en tusendel, centi (c) = en hundradel, kilo (k) = tusen, mega (M) = en miljon. Alltså är 1 km = 1 000 m och 1 mA = 0,001 A.</p>
<p>Kom ihåg: <b>1 cm³ = 1 ml</b> och <b>1 dm³ = 1 liter</b>.</p>
<h3>Mätosäkerhet</h3><p>Ingen mätning är exakt. Läs av i ögonhöjd, använd rätt instrument och mät flera gånger. Skriv inte fler decimaler än instrumentet klarar.</p>
<h3>Diagram</h3><ul><li><b>Linjediagram</b> när något ändras steglöst, till exempel temperatur över tid.</li><li><b>Stapeldiagram</b> när du jämför grupper, till exempel olika material.</li><li>Sätt den oberoende variabeln på <b>x-axeln</b>. Skriv alltid storhet och enhet på axlarna.</li></ul>`,
  ex: [{ q: 'Hur många meter är 3,2 km?', l: 'Kilo betyder tusen: $3{,}2\\cdot 1000 = 3\\,200$ m.' }, { q: 'En sten sänks ned i ett mätglas. Vattnet stiger från 50 ml till 68 ml. Vilken volym har stenen?', l: '$68 - 50 = 18$ ml, alltså 18 cm³.' }],
  u: {
    txt: 'Läs av mätglaset. Vattenytan buktar – läs av vid den <b>lägsta</b> punkten, i ögonhöjd. Ändra ögats höjd och se hur avläsningen blir fel.',
    r: [{ id: 'v', namn: 'Volym i glaset', min: 20, max: 90, v: 56, vis: function () { return '?'; } }, { id: 'o', namn: 'Ögats höjd', min: -60, max: 60, steg: 5, v: 40, vis: function (v) { return v === 0 ? 'i nivå med ytan' : v > 0 ? 'för högt' : 'för lågt'; } }], h: 330,
    rita: function (c, s, h) { var Y = function (v) { return 310 - v * 2.8; }, x = 150, w = 90; h.rect(x, Y(s.v), w, 310 - Y(s.v), '#bae6fd'); h.poly([[x, Y(s.v) - 6], [x + w / 2, Y(s.v) + 5], [x + w, Y(s.v) - 6], [x + w, Y(s.v) + 6], [x, Y(s.v) + 6]], '#bae6fd'); h.L(x, 20, x, 310, F.mork, 3); h.L(x + w, 20, x + w, 310, F.mork, 3); h.L(x, 310, x + w, 310, F.mork, 3);
      for (var i = 0; i <= 100; i += 2) { h.L(x, Y(i), x + (i % 10 ? 10 : 24), Y(i), F.gra, 1); if (i % 10 === 0) h.T(i + '', x - 8, Y(i) + 4, { a: 'right', f: '12px system-ui' }); }
      var oy = Y(s.v) - s.o, ex = 520, sk = Y(s.v) + s.o * (x + w - x) / (ex - x - w) * 0.9; h.L(ex, oy, x, sk, F.rd, 2, [6, 4]); h.T('👁', ex, oy + 8, { f: '28px system-ui' }); s.l = (310 - sk) / 2.8; h.T('ml', x + w + 8, 34); },
    text: function (s) { return 'Ögat läser av ungefär <b>' + fmt(s.l, 0) + ' ml</b>. ' + (s.o === 0 ? '✅ Rätt höjd – det är det sanna värdet.' : 'Det sanna värdet är ' + s.v + ' ml. Felet kallas <b>parallaxfel</b>.'); }
  },
  res: { q: 'Två grupper mäter samma stens densitet och får 2,6 g/cm³ och 3,4 g/cm³. Vilka orsaker kan finnas, och hur tar man reda på vem som är närmast?', l: 'Densiteten beror på både massa och volym, så fel i <b>någon</b> av dem påverkar svaret. Vanliga orsaker är att vågen inte var nollställd, att mätglaset lästes av snett eller att luftbubblor satt på stenen. Grupperna kan upprepa mätningen, byta instrument med varandra och jämföra med ett tabellvärde. Om volymen är liten ger ett avläsningsfel på 1 ml ett stort fel i procent, så en större sten ger säkrare resultat.' },
  ov: [
    [function () { var o = P([['massa', 'våg'], ['temperatur', 'termometer'], ['kraft', 'dynamometer'], ['ström', 'amperemeter'], ['volym', 'mätglas'], ['tid', 'tidtagarur']]); return { q: 'Vilket instrument använder du för att mäta ' + o[0] + '?', alt: [o[1]].concat(SH(['våg', 'termometer', 'dynamometer', 'amperemeter', 'mätglas', 'tidtagarur'].filter(function (x) { return x !== o[1]; })).slice(0, 3)), a: o[1], l: 'Storheten ' + o[0] + ' mäts med ' + o[1] + '.' }; },
    function () { var k = R(12, 95) / 10; return NU('Hur många meter är ' + fmt(k) + ' km?', k * 1000, 'm', '$' + fm(k) + '\\cdot 1000 = ' + fm(k * 1000) + '$ m', 'Kilo betyder tusen.'); },
    function () { var a = R(30, 60), b = R(5, 35); return NU('En sten sänks ned i ett mätglas. Vattnet stiger från ' + a + ' ml till ' + (a + b) + ' ml. Vilken volym har stenen?', b, 'cm³', '$' + (a + b) + ' - ' + a + ' = ' + b + '$ ml = ' + b + ' cm³', 'Stenen tränger undan lika mycket vatten som sin egen volym.'); },
    MC('Vilken enhet har kraft?', ['newton (N)', 'kilogram (kg)', 'joule (J)', 'volt (V)'], 'Kraft mäts i newton, uppkallat efter Isaac Newton.')],
    [function () { var a = R(2, 95) * 10; return NU('Hur många ampere är ' + a + ' mA?', a / 1000, 'A', 'Milli = tusendel: $' + a + '/1000 = ' + fm(a / 1000) + '$ A', 'Dela med 1 000.'); },
    function () { var d = R(2, 30) * 100; return NU('Hur många liter är ' + fmt(d) + ' cm³?', d / 1000, 'liter', '1 liter = 1 000 cm³: $' + fm(d) + '/1000 = ' + fm(d / 1000) + '$ liter'); },
    MC('Du mäter temperaturen i en kopp te varje minut. Vilket diagram passar bäst?', ['Linjediagram med tiden på x-axeln', 'Cirkeldiagram', 'Stapeldiagram med temperaturen på x-axeln', 'Inget diagram går att rita'], 'Temperaturen ändras steglöst med tiden. Tiden är den oberoende variabeln.'),
    MC('Vad är parallaxfel?', ['Att man läser av en skala snett från sidan', 'Att vågen är trasig', 'Att man glömmer enheten', 'Att man räknar fel'], 'Ögat ska vara i höjd med det man läser av.')],
    [function () { var t = R(8, 15), v = R(11, 18) / 10; return NU('Du vill mäta tiden för en pendels svängning. På 10 svängningar mäter du ' + fmt(v * 10) + ' s. Hur lång tid tar en svängning?', v, 's', '$' + fm(v * 10) + '/10 = ' + fm(v) + '$ s. Genom att mäta många svängningar blir reaktionstidens fel mindre per svängning.'); },
    function () { var m = P([50, 100, 200]), f = P([1, 2, 5]); return NU('En våg visar ' + m + ' g med mätosäkerheten ± ' + f + ' g. Hur stor är osäkerheten i procent?', 100 * f / m, '%', '$\\frac{' + f + '}{' + m + '} = ' + fm(100 * f / m) + '\\,\\%$', 'Dela osäkerheten med mätvärdet.'); },
    MC('En elev skriver att bordet är 1,203 847 m långt efter att ha mätt med måttband. Vad är fel?', ['Svaret har fler decimaler än måttbandet klarar', 'Längd mäts i kilogram', 'Bord kan inte mätas i meter', 'Inget är fel'], 'Ett måttband kan läsas av på ungefär 1 mm, så 1,204 m är rimligt.')]
  ],
  f: ['1 km = 1 000 m · 1 kg = 1 000 g · 1 A = 1 000 mA', '1 cm³ = 1 ml · 1 dm³ = 1 liter · 1 m³ = 1 000 liter', 'Oberoende variabel på x-axeln, beroende på y-axeln'],
  o: { 'storhet': 'En egenskap som går att mäta, t.ex. massa eller tid.', 'enhet': 'Det man mäter i, t.ex. kilogram eller sekund.', 'prefix': 'Förled som visar storleken, t.ex. kilo (tusen) och milli (tusendel).', 'mätosäkerhet': 'Hur mycket ett mätvärde kan avvika från det sanna värdet.' }
});

L({
  id: '1.3', t: 'Modeller, källor och argument', ak: 9, lgr: ['S2', 'S3'], m: 'bohr',
  ing: 'Hur vet forskare det de vet? Och hur skiljer du fakta från reklam och rykten?',
  g: `<p>En <b>modell</b> är en förenklad bild av verkligheten. En karta är inte landskapet, men den hjälper dig att hitta. På samma sätt är en atommodell inte en atom, men den hjälper oss att förklara och förutsäga.</p>
<h3>Modeller förändras</h3><ul><li><b>Demokritos</b> (ca 400 f.Kr.) tänkte sig små odelbara atomer.</li><li><b>Dalton</b> (tidigt 1800-tal): varje grundämne har sin sorts atom.</li><li><b>Thomson</b> (1897) upptäckte elektronen: atomen är inte odelbar.</li><li><b>Rutherford</b> (1911): nästan all massa sitter i en liten kärna.</li><li><b>Bohr</b> (1913): elektronerna finns i skal.</li><li><b>I dag</b>: elektronerna beskrivs som moln av sannolikhet.</li></ul>
<p>I naturvetenskap är en <b>teori</b> inte en gissning. Det är en förklaring som har prövats många gånger och stöds av mycket data.</p>
<h3>Granska en källa</h3><ol><li><b>Vem</b> står bakom, och vad kan de om ämnet?</li><li><b>Varför</b> finns texten – informera, sälja eller övertyga?</li><li><b>När</b> skrevs den?</li><li><b>Hur vet de det?</b> Finns undersökningar, och säger andra oberoende källor samma sak?</li></ol>
<h3>Ett starkt argument</h3><p><b>Påstående</b> + <b>naturvetenskapligt belägg</b> + <b>förklaring av hur belägget stöder påståendet</b>. Ta också upp motargument.</p>
<div class="obs">Att två saker händer samtidigt (<b>korrelation</b>) betyder inte att den ena orsakar den andra. Glassförsäljning och drunkning ökar båda på sommaren – på grund av värmen.</div>`,
  ex: [{ q: 'En annons säger: "Vårt vatten är kemikaliefritt!" Vad är problemet?', l: 'Vatten <b>är</b> en kemikalie, H₂O. Allt omkring oss består av kemiska ämnen. Ordet används för att låta tryggt men säger ingenting.' }, { q: 'Varför lär vi oss Bohrs skalmodell fast den är förenklad?', l: 'Den räcker för att förklara det vi behöver: hur atomer bildar föreningar. En modell ska vara tillräckligt bra för sitt syfte.' }],
  u: {
    txt: 'Dra i reglaget och se hur bilden av atomen har förändrats när nya försök gav nya resultat.',
    r: [{ id: 'm', namn: 'Modell', min: 0, max: 4, v: 0, vis: function (v) { return ['Dalton, ca 1805', 'Thomson, 1904', 'Rutherford, 1911', 'Bohr, 1913', 'I dag'][v]; } }], h: 280,
    init: function (s) { s.t = 0; s.q = []; for (var i = 0; i < 700; i++) { var r = 18 + 80 * Math.sqrt(-Math.log(1 - Math.random() * 0.98)) / 1.6, v = Math.random() * 6.283; s.q.push([r * Math.cos(v), r * Math.sin(v)]); } },
    anim: function (s, dt) { s.t += dt; },
    rita: function (c, s, h) { var x = 320, y = 140, i, v; if (s.m === 0) h.cir(x, y, 85, '#94a3b8', '#475569', 3); if (s.m === 1) { h.cir(x, y, 100, '#fecaca', '#f87171', 2); for (i = 0; i < 8; i++) { v = i * 2.4; h.cir(x + 28 * Math.sqrt(i + 1) * Math.cos(v), y + 28 * Math.sqrt(i + 1) * Math.sin(v), 8, F.bl); } } if (s.m >= 2) h.cir(x, y, 12, F.rd); if (s.m === 2) for (i = 0; i < 4; i++) { c.save(); c.translate(x, y); c.rotate(i * Math.PI / 4); c.beginPath(); c.ellipse(0, 0, 115, 38, 0, 0, 7); c.strokeStyle = '#cbd5e1'; c.stroke(); h.cir(115 * Math.cos(s.t * 2 + i), 38 * Math.sin(s.t * 2 + i), 6, F.bl); c.restore(); } if (s.m === 3) [[45, 2], [90, 6]].forEach(function (q, j) { h.cir(x, y, q[0], null, '#94a3b8', 1.5); for (i = 0; i < q[1]; i++) { v = s.t * (1.4 - j * 0.6) + i * 6.283 / q[1]; h.cir(x + q[0] * Math.cos(v), y + q[0] * Math.sin(v), 6, F.bl); } }); if (s.m === 4) s.q.forEach(function (q) { h.cir(x + q[0], y + q[1], 1.8, 'rgba(37,99,235,.45)'); }); },
    text: function (s) { return ['En massiv, odelbar kula. Förklarar varför ämnen reagerar i bestämda proportioner.', 'Elektroner i en positiv "deg". Byggde på upptäckten av elektronen 1897.', 'Alfapartiklar som sköts mot guldfolie studsade ibland tillbaka. Alltså måste atomen ha en liten, tung kärna.', 'Elektronerna finns i skal med bestämd energi. Förklarar vätets ljusfärger och kemiska bindningar.', 'Elektronerna har inga bestämda banor. Molnet visar var de troligen finns.'][s.m]; }
  },
  res: { q: 'En influerare säger: "Jag drack grön smoothie i en vecka och min förkylning försvann. Smoothien botar förkylning!" Bedöm påståendet.', l: 'Påståendet har svagt stöd. För det första går en förkylning oftast över av sig själv på ungefär en vecka, så tillfrisknandet kan ha skett ändå. För det andra är det <b>en enda person</b> utan kontrollgrupp. För det tredje förväxlas korrelation med orsak. Dessutom kan influeraren tjäna pengar på produkten. För att pröva idén behövs en undersökning med många personer i två slumpade grupper, där bara den ena får smoothien. En smoothie kan vara nyttig ändå, men det är ett annat påstående.' },
  ov: [
    [MC('Vad är en modell i naturvetenskap?', ['En förenklad bild som förklarar något', 'En exakt kopia av verkligheten', 'En gissning utan stöd', 'Ett mätinstrument'], 'Modeller är förenklade men användbara.'),
    SF('En naturvetenskaplig teori är bara en gissning.', false, 'En teori är en väl prövad förklaring som stöds av många undersökningar.'),
    SF('Naturvetenskapliga modeller kan ändras när nya resultat kommer.', true, 'Atommodellen har till exempel ändrats flera gånger.'),
    MC('Vilken källa är mest pålitlig om hur vaccin fungerar?', ['Folkhälsomyndighetens webbplats', 'En anonym kommentar på nätet', 'En reklamfilm', 'Ett rykte i skolan'], 'Myndigheten har experter och bygger på forskning.')],
    [MC('Vad visade Rutherfords försök med guldfolie?', ['Att atomen har en liten, tung kärna', 'Att atomer inte finns', 'Att guld är radioaktivt', 'Att elektroner är tunga'], 'De flesta alfapartiklar gick rakt igenom, men några studsade tillbaka mot något litet och tungt.'),
    MC('Antalet storkar och antalet födda barn är högre på landet än i staden. Vad kan man dra för slutsats?', ['Det finns ett samband, men det visar inte att storkar orsakar barn', 'Storkar kommer med barn', 'Barn lockar till sig storkar', 'Siffrorna måste vara fel'], 'Korrelation är inte orsak.'),
    MC('Ett företag säger att deras kräm är "kliniskt testad". Vad bör du fråga först?', ['Hur testades den, på hur många, och vad blev resultatet?', 'Vilken färg har förpackningen?', 'Har den många följare?', 'Är den dyr?'], '"Testad" säger inget om resultatet.')],
    [MC('Vilket argument är starkast i frågan om cykelhjälm?', ['Studier visar färre skallskador bland cyklister med hjälm, eftersom hjälmen förlänger inbromsningen och sprider kraften', 'Alla vet att hjälm är bra', 'Min granne använder alltid hjälm', 'Hjälmar är snygga'], 'Argumentet har både belägg och en naturvetenskaplig förklaring.'),
    MC('97 studier visar ett resultat och 3 visar motsatsen. Vad är rimligast?', ['Lita mest på den samlade bilden, men undersöka varför tre avviker', 'Säga att forskarna är helt oeniga', 'Lita på de tre, eftersom de är modiga', 'Strunta i alla studier'], 'Den samlade forskningen väger tyngst. Avvikelser kan bero på metod eller slump.'),
    MC('Varför räknas Bohrs modell som användbar trots att den är förenklad?', ['Den kan förutsäga och förklara det vi behöver på en viss nivå', 'Den är äldst', 'Den går inte att kritisera', 'Den visar exakt hur atomen ser ut'], 'En modells värde beror på vad den ska användas till.')]
  ],
  f: ['Modell = förenklad bild som förklarar och förutsäger', 'Källkritik: vem, varför, när och hur vet de det?', 'Argument = påstående + belägg + förklaring', 'Korrelation är inte samma sak som orsak'],
  o: { 'modell': 'En förenklad bild av verkligheten som hjälper oss att förklara och förutsäga.', 'teori': 'En väl prövad naturvetenskaplig förklaring som stöds av mycket data.', 'källkritik': 'Att bedöma hur pålitlig information är.', 'korrelation': 'Att två saker varierar tillsammans, utan att den ena behöver orsaka den andra.', 'belägg': 'Fakta eller resultat som stöder ett påstående.' }
});
