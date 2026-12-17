/* hjaltar.js – startsidan "Naturvetenskapens hjältar": porträtt, svävande formler, demos och spel. */
'use strict';

function portratt(u, storlek) {
  storlek = storlek || 110;
  var h = u.harf || '#3f2a1e', s = '';
  s += '<svg viewBox="0 0 100 100" width="' + storlek + '" height="' + storlek + '" aria-hidden="true">';
  s += '<defs><clipPath id="cl' + u.id + storlek + '"><circle cx="50" cy="50" r="47"/></clipPath></defs>';
  s += '<circle cx="50" cy="50" r="48" fill="' + u.bak + '" stroke="#fff" stroke-width="2"/>';
  s += '<g clip-path="url(#cl' + u.id + storlek + ')">';
  if (u.har === 'lang' || u.har === 'peruk') s += '<path d="M28 40 Q26 75 33 82 L67 82 Q74 75 72 40 Z" fill="' + h + '"/>';
  if (u.har === 'peruk') s += '<circle cx="30" cy="62" r="8" fill="' + h + '"/><circle cx="70" cy="62" r="8" fill="' + h + '"/><circle cx="29" cy="74" r="7" fill="' + h + '"/><circle cx="71" cy="74" r="7" fill="' + h + '"/>';
  s += '<path d="M10 104 Q12 74 50 72 Q88 74 90 104 Z" fill="' + u.klader + '"/>';
  if (u.krage) s += '<path d="M38 74 L50 84 L62 74 Q56 78 50 78 Q44 78 38 74 Z" fill="#fff"/>';
  s += '<rect x="44" y="58" width="12" height="16" rx="4" fill="' + u.hud + '"/>';
  if (u.har === 'knut') s += '<circle cx="50" cy="20" r="9" fill="' + h + '"/>';
  s += '<ellipse cx="50" cy="44" rx="16" ry="19" fill="' + u.hud + '"/>';
  if (u.har === 'lockig') { for (var i = 0; i < 9; i++) { var a = Math.PI * (1.05 + i * 0.11); s += '<circle cx="' + (50 + 17 * Math.cos(a)).toFixed(1) + '" cy="' + (42 + 19 * Math.sin(a)).toFixed(1) + '" r="6" fill="' + h + '"/>'; } }
  if (u.har === 'kort' || u.har === 'lang' || u.har === 'knut' || u.har === 'peruk') s += '<path d="M33 42 Q32 22 50 22 Q68 22 67 42 Q62 30 50 30 Q38 30 33 42 Z" fill="' + h + '"/>';
  if (u.har === 'skallig') s += '<path d="M33 44 Q32 36 35 34 L37 46 Z" fill="' + h + '"/><path d="M67 44 Q68 36 65 34 L63 46 Z" fill="' + h + '"/>';
  if (u.har === 'turban') s += '<path d="M32 38 Q30 18 50 18 Q70 18 68 38 Q60 32 50 33 Q40 32 32 38 Z" fill="' + (u.turf || '#f8fafc') + '" stroke="#cbd5e1" stroke-width="1"/><path d="M36 26 Q50 32 64 24" stroke="#cbd5e1" fill="none"/>';
  if (u.har === 'mossa') s += '<path d="M33 40 Q32 26 50 26 Q68 26 67 40 Q60 36 50 36 Q40 36 33 40 Z" fill="' + h + '"/><path d="M30 32 Q30 14 50 14 Q72 14 72 30 Q60 26 50 26 Q38 26 30 32 Z" fill="' + u.mossf + '"/>';
  if (u.skagg) s += '<path d="M34 46 Q35 70 50 72 Q65 70 66 46 Q62 56 50 57 Q38 56 34 46 Z" fill="' + (u.skaggf || h) + '"/>';
  if (u.mustasch) s += '<path d="M42 53 Q50 49 58 53 Q50 52 42 53 Z" fill="' + h + '" stroke="' + h + '" stroke-width="2"/><path d="M48 60 L52 60 L50 66 Z" fill="' + h + '"/>';
  s += '<circle cx="44" cy="44" r="1.8" fill="#1f2937"/><circle cx="56" cy="44" r="1.8" fill="#1f2937"/>';
  if (!u.skagg) s += '<path d="M45 53 Q50 56 55 53" stroke="#7c2d12" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
  s += '</g></svg>';
  return s;
}

var HJALTAR = [
  { id: 'arkimedes', namn: 'Arkimedes', ar: 'ca 287–212 f.Kr.', plats: 'Syrakusa (Sicilien)', fodd: -287, lek: '5.4',
    form: 'F_{lyft} = \\rho\\cdot V\\cdot g', kort: 'Förklarade varför saker flyter',
    bio: 'Arkimedes undersökte hävstänger och lyftkraft och byggde maskiner som försvarade hans hemstad. Enligt en berömd berättelse kom han på hur man mäter volymen av en krona när han klev ned i badet, och sprang ut på gatan och ropade "Heureka!" (Jag har funnit det!). Om det verkligen hände vet ingen, men principen om lyftkraft bär hans namn.',
    u: { hud: '#e8b98f', har: 'lockig', harf: '#e5e7eb', skagg: true, klader: '#f5f5f4', bak: '#bfdbfe' },
    demo: { txt: 'Sänk ned kronan. Ju mer vatten den tränger undan, desto större lyftkraft.', r: [{ id: 'd', namn: 'Nedsänkt del', min: 0, max: 100, steg: 5, v: 40, vis: function (v) { return v + ' %'; } }], h: 260,
      rita: function (c, s, h) { var y = 25 + s.d * 0.75; h.rect(190, 120 - s.d * 0.14, 220, 130 + s.d * 0.14, '#bae6fd'); h.L(190, 40, 190, 250, F.mork, 3); h.L(410, 40, 410, 250, F.mork, 3); h.L(190, 250, 410, 250, F.mork, 3); h.L(300, 0, 300, y, F.gra, 2); h.T('👑', 300, y + 62, { a: 'center', f: '68px system-ui' }); h.T('kraft i snöret', 450, 110, { f: '14px system-ui', c: F.gra }); h.T(fmt(20 - s.d * 0.0125, 2) + ' N', 450, 140, { f: 'bold 24px system-ui' }); },
      text: function (s) { return 'Lyftkraft: ' + fmt(s.d * 0.0125, 2) + ' N = tyngden av det undanträngda vattnet.'; } } },
  { id: 'alhazen', namn: 'Ibn al-Haytham', ar: 'ca 965–1040', plats: 'Basra (Irak) och Kairo (Egypten)', fodd: 965, lek: '8.2',
    form: 'i = r', kort: 'Visade hur vi ser ljus',
    bio: 'Många trodde att ögat sände ut strålar för att se. Ibn al-Haytham, som i Europa kallades Alhazen, argumenterade för att det är ljus från föremålen som når ögat. Han gjorde noggranna försök med speglar, linser och mörka rum med ett litet hål. Hans stora verk om optik lästes i Europa i flera hundra år, och han brukar lyftas fram som en föregångare till det naturvetenskapliga arbetssättet.',
    u: { hud: '#c68c5f', har: 'turban', harf: '#3f2a1e', skagg: true, klader: '#0f766e', bak: '#fef3c7' },
    demo: { txt: 'Infallsvinkeln är lika stor som reflektionsvinkeln. Träffa stjärnan!', r: [{ id: 'i', namn: 'Infallsvinkel', min: 5, max: 80, v: 30, vis: function (v) { return v + '°'; } }], h: 260,
      rita: function (c, s, h) { var a = s.i * Math.PI / 180, x = 320, y = 220, L1 = 230; h.L(60, y, 580, y, '#0ea5e9', 6); h.L(x, 10, x, y, F.gra, 1.5, [5, 5]); h.pil(x - L1 * Math.sin(a), y - L1 * Math.cos(a), x, y - 3, F.or, 4); var sx = x + 180 * Math.sin(50 * Math.PI / 180), sy = y - 180 * Math.cos(50 * Math.PI / 180); h.pil(x, y - 3, x + L1 * Math.sin(a), y - L1 * Math.cos(a), F.or, 4); s.ok = Math.abs(s.i - 50) <= 2; h.T(s.ok ? '🌟' : '⭐', sx, sy + 12, { a: 'center', f: (s.ok ? 44 : 32) + 'px system-ui' }); },
      text: function (s) { return '$i = r = ' + s.i + '°$' + (s.ok ? ' – 🎯 Träff!' : ''); } } },
  { id: 'galilei', namn: 'Galileo Galilei', ar: '1564–1642', plats: 'Italien', fodd: 1564, lek: '5.1',
    form: 's = \\frac{a\\cdot t^2}{2}', kort: 'Lät försöken avgöra',
    bio: 'Galilei mätte hur kulor rullar nedför lutande plan och visade att sträckan ökar med kvadraten på tiden. 1610 riktade han ett teleskop mot himlen och upptäckte fyra månar runt Jupiter. Det visade att inte allt kretsar kring jorden. Han stödde idén att jorden går runt solen och dömdes för det av kyrkan till husarrest. Först 1992 erkände kyrkan officiellt att han behandlats fel.',
    u: { hud: '#eec39a', har: 'skallig', harf: '#9ca3af', skagg: true, klader: '#1f2937', krage: true, bak: '#fecaca' },
    demo: { txt: 'Släpp en sten på olika himlakroppar. En prick per tiondels sekund – ser du att avstånden ökar?', r: [{ id: 'g', namn: 'Plats', min: 0, max: 2, v: 2, vis: function (v) { return ['månen', 'Mars', 'jorden'][v]; } }, { id: 't', namn: 'Tid', min: 0, max: 2, steg: 0.1, v: 1, vis: function (v) { return fmt(v) + ' s'; } }], h: 290,
      rita: function (c, s, h) { var g = [1.6, 3.7, 9.8][s.g]; for (var i = 0; i <= Math.round(s.t * 10); i++) { var y = 18 + g * i * i / 200 * 12.5; h.cir(260, y, i === Math.round(s.t * 10) ? 10 : 5, i === Math.round(s.t * 10) ? F.rd : '#fca5a5'); } for (i = 0; i <= 20; i += 5) { h.L(310, 18 + i * 12.5, 325, 18 + i * 12.5, F.gra); h.T(i + ' m', 332, 22 + i * 12.5, { f: '12px system-ui' }); } h.L(310, 18, 310, 268, F.gra); },
      text: function (s) { var g = [1.6, 3.7, 9.8][s.g]; return '$s = \\frac{' + fm(g) + '\\cdot ' + fm(s.t) + '^2}{2} = ' + fm(g * s.t * s.t / 2, 1) + '$ m. Dubbel tid ger fyra gånger så lång sträcka.'; } } },
  { id: 'newton', namn: 'Isaac Newton', ar: '1643–1727', plats: 'England', fodd: 1643, lek: '5.3',
    form: 'F = m\\cdot a', kort: 'Samma lagar på jorden och i himlen',
    bio: 'Newton visade att samma kraft som får ett äpple att falla håller månen i sin bana. I boken <i>Principia</i> från 1687 formulerade han tre lagar för rörelse och en lag för gravitationen. Han delade också upp vitt ljus i färger med ett prisma och byggde ett spegelteleskop. Han var begåvad men ofta i konflikt med andra, bland annat om vem som först uppfann en ny gren av matematiken.',
    u: { hud: '#f2c9a5', har: 'peruk', harf: '#d6d3d1', klader: '#7c2d12', krage: true, bak: '#ddd6fe' },
    demo: { txt: 'Skjut iväg en kanonkula från ett högt berg. Med rätt fart faller den "runt" jorden. (Luftmotståndet är borttaget.)', r: [{ id: 'v', namn: 'Utgångsfart', min: 3, max: 11, steg: 0.5, v: 6, vis: function (v) { return fmt(v) + ' km/s'; } }], h: 330,
      rita: function (c, s, h) { var R0 = 85, k = R0 / 6371, cx = 320, cy = 175, x = 0, y = 6371 * 1.12, vx = s.v, vy = 0, GM = 398600, p = [[cx, cy - y * k]], i; s.u = 'bana'; for (i = 0; i < 9000; i++) { var r = Math.hypot(x, y), dt = 4, a = -GM / (r * r * r); vx += a * x * dt; vy += a * y * dt; x += vx * dt; y += vy * dt; if (Math.hypot(x, y) < 6371) { s.u = 'faller'; break; } if (Math.hypot(x, y) > 40000) { s.u = 'ut'; break; } if (i % 12 === 0) p.push([cx + x * k, cy - y * k]); if (i > 300 && x > -100 && x < 60 && y > 0 && vx > 0) break; } h.cir(cx, cy, R0, '#60a5fa', '#1e3a8a', 2); h.poly([[cx - 14, cy - R0 + 1], [cx, cy - R0 * 1.12], [cx + 14, cy - R0 + 1]], '#78716c'); for (i = 1; i < p.length; i++) h.L(p[i - 1][0], p[i - 1][1], p[i][0], p[i][1], F.rd, 2.5); },
      text: function (s) { return s.u === 'faller' ? 'Kulan faller till marken. Öka farten!' : s.u === 'ut' ? 'Kulan försvinner långt ut i rymden.' : '🛰️ Kulan har blivit en satellit! Den faller hela tiden men missar jorden.'; } } },
  { id: 'celsius', namn: 'Anders Celsius', ar: '1701–1744', plats: 'Uppsala', fodd: 1701, lek: '6.2',
    form: '0\\,°\\text{C} \\leftrightarrow 100\\,°\\text{C}', kort: 'Termometern med hundra steg',
    bio: 'Celsius var professor i astronomi i Uppsala och lät bygga stadens första riktiga observatorium. 1742 föreslog han en temperaturskala med hundra steg mellan vattnets fryspunkt och kokpunkt. I hans egen version var kokpunkten 0 och fryspunkten 100! Skalan vändes strax efter hans död. Han deltog också i en expedition till Tornedalen som visade att jorden är lite tillplattad vid polerna.',
    u: { hud: '#f5cfae', har: 'peruk', harf: '#e7e5e4', klader: '#1e3a8a', krage: true, bak: '#bae6fd' },
    demo: { txt: 'Jämför tre temperaturskalor.', r: [{ id: 't', namn: 'Temperatur', min: -273, max: 120, v: 20, vis: function (v) { return fmt(v) + ' °C'; } }], h: 270,
      rita: function (c, s, h) { [['Celsius', s.t, ' °C', 140], ['Kelvin', s.t + 273, ' K', 320], ['Fahrenheit', s.t * 1.8 + 32, ' °F', 500]].forEach(function (q) { var H = (s.t + 273) / 393 * 180; h.rect(q[3] - 12, 20, 24, 195, '#fff', F.gra, 2); h.rect(q[3] - 9, 212 - H, 18, H, F.rd); h.cir(q[3], 220, 18, F.rd); h.T(fmt(q[1], 0) + q[2], q[3] + 24, 110, { f: 'bold 17px system-ui' }); h.T(q[0], q[3], 260, { a: 'center', f: '14px system-ui' }); }); },
      text: function (s) { return s.t === -273 ? '<b>Absoluta nollpunkten</b> – kallare än så går inte.' : s.t < 0 ? 'Vatten är is.' : s.t < 100 ? 'Vatten är flytande.' : 'Vatten är gas (vid normalt lufttryck).'; } } },
  { id: 'lavoisier', namn: 'Antoine och Marie-Anne Lavoisier', ar: '1743–1794 och 1758–1836', plats: 'Paris', fodd: 1743, lek: '3.3',
    form: 'm_{före} = m_{efter}', kort: 'Vägde allt – även luften',
    bio: 'Antoine Lavoisier förklarade förbränning som en reaktion med syre och visade med noggranna vägningar att massan bevaras. Marie-Anne Paulze Lavoisier var hans närmaste medarbetare: hon förde laboratorieanteckningar, ritade apparaterna och översatte vetenskapliga texter från engelska. Antoine avrättades under franska revolutionen, eftersom han varit skatteindrivare. Marie-Anne gav ut hans efterlämnade arbeten. Syre upptäcktes ungefär samtidigt av Joseph Priestley och av Carl Wilhelm Scheele, som verkade i Sverige.',
    u: { hud: '#f5cfae', har: 'peruk', harf: '#e5e7eb', klader: '#111827', krage: true, bak: '#bbf7d0' },
    demo: { txt: 'Bränn järnull på en våg, i ett öppet eller ett stängt kärl.', r: [{ id: 'f', namn: 'Hur mycket som brunnit', min: 0, max: 100, steg: 10, v: 0, vis: function (v) { return v + ' %'; } }, { id: 's', namn: 'Kärl', min: 0, max: 1, v: 0, vis: function (v) { return v ? 'stängt' : 'öppet'; } }], h: 240,
      rita: function (c, s, h) { var m = s.s ? 0 : s.f * 0.04; h.rect(220, 190, 200, 35, '#475569'); h.T(fmt(10 + (s.s ? 15 : 0) + m, 1) + ' g', 320, 214, { a: 'center', f: 'bold 20px system-ui', c: '#a7f3d0' }); if (s.s) h.rect(250, 60, 140, 130, 'rgba(186,230,253,.35)', F.gra, 3); h.cir(320, 160, 28, 'rgb(' + Math.round(100 + s.f * 0.3) + ',' + Math.round(116 - s.f * 0.5) + ',' + Math.round(139 - s.f * 1) + ')'); if (s.f > 0 && s.f < 100) h.T('🔥', 320, 140, { a: 'center', f: '36px system-ui' }); for (var i = 0; i < 10; i++) if (!s.s || i >= s.f / 12) h.cir(262 + (i * 47) % 116, 72 + (i * 29) % 50, 4, F.rd); h.T('röda prickar = syre', 440, 90, { f: '13px system-ui', c: F.gra }); },
      text: function (s) { return s.s ? 'I det stängda kärlet är massan <b>oförändrad</b>, eftersom syret fanns med på vågen från början.' : 'I det öppna kärlet <b>ökar</b> massan, eftersom järnet tar upp syre från luften utanför.'; } } },
  { id: 'berzelius', namn: 'Jacob Berzelius', ar: '1779–1848', plats: 'Östergötland och Stockholm', fodd: 1779, lek: '3.1',
    form: '\\text{H}_2\\text{O}', kort: 'Gav kemin dess alfabet',
    bio: 'Berzelius införde de kemiska tecknen med en eller två bokstäver som används över hela världen i dag. Han bestämde atommassor med stor noggrannhet och upptäckte grundämnena cerium, selen och torium. Han var också den som började använda ord som <i>katalys</i> och <i>protein</i>. I hans laboratorium i Stockholm utbildades många av tidens främsta kemister.',
    u: { hud: '#f5cfae', har: 'kort', harf: '#57534e', klader: '#312e81', krage: true, bak: '#fde68a' },
    demo: { txt: 'Bygg en formel av väte, kol och syre. Hittar du ett ämne som finns?', r: [{ id: 'c', namn: 'Kol (C)', min: 0, max: 2, v: 0 }, { id: 'h', namn: 'Väte (H)', min: 0, max: 6, v: 2 }, { id: 'o', namn: 'Syre (O)', min: 0, max: 2, v: 1 }], h: 170,
      rita: function (c, s, h) { var a = []; ['C', 'H', 'O'].forEach(function (k, i) { for (var j = 0; j < [s.c, s.h, s.o][i]; j++) a.push(k); }); a.forEach(function (k, i) { h.cir(320 + (i - (a.length - 1) / 2) * 56, 80, 24, ATOMF2[k], F.mork, 2); h.T(k, 320 + (i - (a.length - 1) / 2) * 56, 87, { a: 'center', f: 'bold 19px system-ui', c: k === 'H' ? F.mork : '#fff' }); }); },
      text: function (s) { var d = function (k, n) { return n ? k + (n > 1 ? '₀₁₂₃₄₅₆'[n] : '') : ''; }, f = d('C', s.c) + d('H', s.h) + d('O', s.o), K = { 'H₂O': 'vatten', 'H₂O₂': 'väteperoxid', 'CO₂': 'koldioxid', 'CO': 'kolmonoxid', 'CH₄': 'metan', 'C₂H₆': 'etan', 'C₂H₄': 'eten', 'C₂H₂': 'etyn (acetylen)', 'C₂H₆O': 'etanol', 'CH₄O': 'metanol', 'CH₂O': 'formaldehyd', 'CH₂O₂': 'myrsyra', 'C₂H₄O₂': 'ättiksyra', 'H₂': 'vätgas', 'O₂': 'syrgas', 'C₂H₄O': 'acetaldehyd' }; return f ? '<b>' + f + '</b>' + (K[f] ? ' ✅ ' + K[f] : ' – inget vanligt stabilt ämne. Prova en annan kombination!') : 'Lägg till atomer.'; } } },
  { id: 'ohm', namn: 'Georg Ohm', ar: '1789–1854', plats: 'Tyskland', fodd: 1789, lek: '7.2',
    form: 'U = R\\cdot I', kort: 'Sambandet i elläran',
    bio: 'Ohm var lärare och byggde sina egna instrument. Han mätte hur strömmen genom metalltrådar beror på spänning, längd och tjocklek, och publicerade sitt samband 1827. Till en början fick han mycket kritik och sade upp sig från sin tjänst. Först många år senare erkändes hans arbete, och i dag bär enheten för resistans hans namn.',
    u: { hud: '#f2c9a5', har: 'lockig', harf: '#78716c', klader: '#374151', krage: true, bak: '#fed7aa' },
    demo: { txt: 'Ändra spänning och resistans och se punkten flytta sig på linjen.', r: [{ id: 'U', namn: 'Spänning', min: 0, max: 12, v: 6, vis: function (v) { return v + ' V'; } }, { id: 'R', namn: 'Resistans', min: 10, max: 100, steg: 10, v: 30, vis: function (v) { return v + ' Ω'; } }], h: 280,
      rita: function (c, s, h) { h.vy(-1.5, 13, -0.16, 1.28); h.rut(2, 0.2); h.fn(function (x) { return x / s.R; }, F.or, 3, 0, 12); h.pk(s.U, s.U / s.R, F.rd, '', 8); h.T('ström (A)', 72, 16, { f: '13px system-ui', c: F.gra }); h.T('spänning (V)', 628, 238, { a: 'right', f: '13px system-ui', c: F.gra }); },
      text: function (s) { return '$I = \\frac{' + s.U + '}{' + s.R + '} \\approx ' + fm(s.U / s.R, 2) + '$ A. Större resistans ger flackare linje.'; } } },
  { id: 'faraday', namn: 'Michael Faraday', ar: '1791–1867', plats: 'London', fodd: 1791, lek: '7.4',
    form: 'U = N\\cdot\\frac{\\Delta\\Phi}{\\Delta t}', kort: 'Gjorde el av magneter',
    bio: 'Faraday växte upp fattigt och lärde sig naturvetenskap genom att läsa böckerna han band in som lärling hos en bokbindare. 1831 upptäckte han induktion: en magnet som rör sig i en spole ger ström. Nästan all världens el görs så i dag. Han uppfann också en enkel elmotor och införde idén om fält. Hans populära julföreläsningar för ungdomar hålls fortfarande i London.',
    u: { hud: '#f5cfae', har: 'lockig', harf: '#57534e', klader: '#1f2937', krage: true, bak: '#c7d2fe' },
    demo: { txt: 'Magneten rör sig in och ut ur spolen. Ändra hur snabbt den rör sig.', r: [{ id: 'f', namn: 'Hastighet', min: 0, max: 5, v: 2 }], h: 230, init: function (s) { s.t = 0; }, anim: function (s, dt) { s.t += dt * s.f; },
      rita: function (c, s, h) { var x = 190 + 90 * Math.sin(s.t), u = s.f * Math.cos(s.t) * Math.exp(-Math.pow((x - 280) / 70, 2)) * (x > 280 ? -1 : 1), i; for (i = 0; i < 8; i++) { c.beginPath(); c.ellipse(255 + i * 13, 120, 12, 52, 0, 0, 7); c.strokeStyle = '#c2410c'; c.lineWidth = 3; c.stroke(); } h.rect(x - 70, 102, 50, 36, F.bl); h.rect(x - 20, 102, 50, 36, F.rd); h.T('S', x - 45, 127, { a: 'center', c: '#fff', f: 'bold 17px system-ui' }); h.T('N', x + 5, 127, { a: 'center', c: '#fff', f: 'bold 17px system-ui' }); h.cir(510, 120, 62, '#fff', F.mork, 3); var a = -Math.PI / 2 + Math.max(-1.2, Math.min(1.2, u * 0.4)); h.pil(510, 150, 510 + 75 * Math.cos(a), 150 + 75 * Math.sin(a), F.rd, 3); h.T('spänning', 510, 205, { a: 'center', f: '13px system-ui' }); },
      text: function (s) { return s.f ? 'Ju snabbare magneten rör sig, desto större utslag.' : 'Stilla magnet – ingen spänning.'; } } },
  { id: 'mendelejev', namn: 'Dmitrij Mendelejev', ar: '1834–1907', plats: 'Ryssland', fodd: 1834, lek: '2.4',
    form: '\\text{eka-Al} \\Rightarrow \\text{Ga}', kort: 'Förutsade okända grundämnen',
    bio: 'Mendelejev föddes i Sibirien som yngst i en mycket stor syskonskara. När han skrev en lärobok 1869 ordnade han grundämnena efter atommassa och egenskaper. Där inget känt ämne passade lämnade han en lucka och förutsade hur det saknade ämnet skulle vara. Ett av dem kallade han eka-aluminium. 1875 hittades det och fick namnet gallium.',
    u: { hud: '#eec39a', har: 'lang', harf: '#a8a29e', skagg: true, klader: '#44403c', bak: '#fecdd3' },
    demo: { txt: 'Vilket ämne passar i luckan? Uppskatta atommassan av grannarna ovanför och under.', r: [{ id: 'm', namn: 'Din gissning av atommassan', min: 40, max: 100, v: 50 }], h: 250,
      rita: function (c, s, h) { [['Al', '27', 60, '#d9f99d'], ['?', s.m + '', 130, '#fef08a'], ['In', '115', 200, '#d9f99d']].forEach(function (q) { h.rect(275, q[2] - 45, 90, 62, q[3], F.mork, 2); h.T(q[0], 320, q[2] - 12, { a: 'center', f: 'bold 24px system-ui' }); h.T(q[1], 320, q[2] + 9, { a: 'center', f: '14px system-ui' }); }); },
      text: function (s) { var d = Math.abs(s.m - 70); return d <= 2 ? '🎉 <b>Mycket nära!</b> Mendelejev förutsade ungefär 68 och gallium har 69,7. Medelvärdet av 27 och 115 är 71.' : d <= 10 ? 'Nära! Prova att räkna medelvärdet av 27 och 115.' : 'Värdet bör ligga ungefär mitt emellan 27 och 115.'; } } },
  { id: 'arrhenius', namn: 'Svante Arrhenius', ar: '1859–1927', plats: 'Uppsala och Stockholm', fodd: 1859, lek: '3.4',
    form: '\\text{HCl} \\rightarrow \\text{H}^+ + \\text{Cl}^-', kort: 'Joner – och första klimatberäkningen',
    bio: 'Arrhenius föreslog att salter och syror delas upp i joner när de löses i vatten. Idén var så ny att hans doktorsavhandling fick lågt betyg, men 1903 blev han den första svensken med ett Nobelpris, i kemi. 1896 räknade han ut att mer koldioxid i luften skulle göra jorden varmare, en av de första beräkningarna av sitt slag. Han stödde också rasbiologi, som i dag är helt övergiven. Även stora forskare kan ha fel.',
    u: { hud: '#f5cfae', har: 'kort', harf: '#a8763e', mustasch: true, klader: '#1f2937', krage: true, bak: '#a7f3d0' },
    demo: { txt: 'Häll i syra. Hur många vätejoner finns det per ruta vatten?', r: [{ id: 'p', namn: 'pH', min: 1, max: 4, v: 3 }], h: 230,
      rita: function (c, s, h) { var n = [0, 1000, 100, 10, 1][s.p], i; h.rect(120, 15, 400, 200, '#e0f2fe', F.gra, 3); for (i = 0; i < n; i++) h.cir(128 + (i * 97.3) % 384, 23 + (i * 61.7) % 184, n > 500 ? 2 : 4, F.rd); h.T(fmt(n) + ' H⁺', 535, 120, { f: 'bold 18px system-ui', c: F.rd }); },
      text: function () { return 'Varje steg på pH-skalan ändrar antalet vätejoner <b>tio gånger</b>.'; } } },
  { id: 'curie', namn: 'Marie Curie', ar: '1867–1934', plats: 'Warszawa och Paris', fodd: 1867, lek: '8.4',
    form: '\\text{Ra} \\rightarrow \\text{Rn} + \\alpha', kort: 'Två Nobelpris i två ämnen',
    bio: 'Maria Skłodowska fick inte studera vid universitetet i Warszawa eftersom hon var kvinna, så hon flyttade till Paris. Tillsammans med sin man Pierre upptäckte hon polonium och radium, och hon införde ordet <i>radioaktivitet</i>. Hon fick Nobelpriset i fysik 1903 och i kemi 1911 och är än i dag den enda som fått pris i två olika naturvetenskaper. Under första världskriget ordnade hon röntgenbilar till fronten. Strålningen skadade troligen hennes hälsa.',
    u: { hud: '#f2c9a5', har: 'knut', harf: '#78716c', klader: '#111827', bak: '#bbf7d0' },
    demo: { txt: 'Radium-226 har halveringstiden 1 600 år. Hur mycket finns kvar av 100 gram?', r: [{ id: 't', namn: 'Tid', min: 0, max: 8000, steg: 100, v: 1600, vis: function (v) { return fmt(v) + ' år'; } }], h: 280,
      rita: function (c, s, h) { h.vy(-900, 8300, -13, 108); h.rut(1600, 25); h.fn(function (x) { return 100 * Math.pow(0.5, x / 1600); }, F.gr, 3, 0, 8000); h.pk(s.t, 100 * Math.pow(0.5, s.t / 1600), F.rd, '', 8); h.T('gram', 70, 16, { f: '13px system-ui', c: F.gra }); },
      text: function (s) { return 'Efter ' + fmt(s.t) + ' år: <b>' + fmt(100 * Math.pow(0.5, s.t / 1600), 1) + ' g</b> radium kvar.'; } } },
  { id: 'leavitt', namn: 'Henrietta Swan Leavitt', ar: '1868–1921', plats: 'Massachusetts (USA)', fodd: 1868, lek: '9.2',
    form: '\\text{period} \\Rightarrow \\text{ljusstyrka}', kort: 'Måttstocken till galaxerna',
    bio: 'Leavitt arbetade på Harvards observatorium, där kvinnor anställdes för att mäta stjärnor på glasplåtar till låg lön. Hon undersökte stjärnor som växlar i ljusstyrka och upptäckte att de som pulserar långsamt är starkare. Därmed gick det att räkna ut avstånd: jämför hur starkt stjärnan lyser på riktigt med hur stark den ser ut. Edwin Hubble använde hennes metod när han visade att det finns andra galaxer än Vintergatan.',
    u: { hud: '#f5cfae', har: 'knut', harf: '#57372a', klader: '#4c1d95', krage: true, bak: '#fbcfe8' },
    demo: { txt: 'En cepheid pulserar. Längre period betyder en ljusstarkare stjärna. Ändra avståndet och se hur stark den ser ut.', r: [{ id: 'P', namn: 'Period', min: 3, max: 50, v: 10, vis: function (v) { return v + ' dygn'; } }, { id: 'd', namn: 'Avstånd', min: 1, max: 5, v: 2, vis: function (v) { return v + ' gånger'; } }], h: 230, init: function (s) { s.t = 0; }, anim: function (s, dt) { s.t += dt; },
      rita: function (c, s, h) { h.rect(0, 0, 640, 230, '#020617'); for (var i = 0; i < 50; i++) h.cir((i * 137.5) % 640, (i * 71.3) % 230, 1, '#94a3b8'); var L1 = Math.pow(s.P / 10, 0.55), p = 1 + 0.3 * Math.sin(s.t * 12 / s.P * 2), r = 42 * L1 / s.d * p; h.cir(320, 115, r * 1.7, 'rgba(253,224,71,.2)'); h.cir(320, 115, r, '#fde047'); },
      text: function (s) { var L1 = Math.pow(s.P / 10, 1.1); return 'Stjärnans verkliga ljusstyrka: ungefär ' + fmt(L1, 1) + ' (10-dygnsstjärnan = 1). På ' + s.d + ' gånger avståndet ser den $' + s.d + '^2 = ' + s.d * s.d + '$ gånger svagare ut.'; } } },
  { id: 'meitner', namn: 'Lise Meitner', ar: '1878–1968', plats: 'Wien, Berlin och Stockholm', fodd: 1878, lek: '8.4',
    form: '\\text{U} + n \\rightarrow \\text{Ba} + \\text{Kr} + 3n', kort: 'Förklarade hur atomkärnan klyvs',
    bio: 'Meitner forskade i Berlin i trettio år men tvingades fly från Nazityskland 1938 på grund av sin judiska bakgrund. Hon kom till Sverige. Julen 1938 promenerade hon i snön i Kungälv med sin systerson Otto Frisch och kom på förklaringen till ett märkligt resultat: urankärnan hade delats. Nobelpriset gick bara till kollegan Otto Hahn, vilket många i dag anser var orättvist. Hon vägrade delta i arbetet med atombomben. Grundämnet meitnerium är uppkallat efter henne.',
    u: { hud: '#f2c9a5', har: 'knut', harf: '#374151', klader: '#334155', krage: true, bak: '#fde68a' },
    demo: { txt: 'Varje klyvning ger nya neutroner. Vad händer om i genomsnitt 0,9, 1,0 eller 2 av dem klyver en ny kärna?', r: [{ id: 'k', namn: 'Nya klyvningar per klyvning', min: 0.8, max: 2, steg: 0.1, v: 1 }, { id: 'n', namn: 'Antal steg', min: 1, max: 12, v: 8 }], h: 250,
      rita: function (c, s, h) { var m = Math.max(100, 100 * Math.pow(s.k, s.n)), i; for (i = 0; i <= s.n; i++) { var v = 100 * Math.pow(s.k, i), H = v / m * 200; h.rect(40 + i * 45, 225 - H, 36, H, s.k > 1.04 ? F.rd : s.k < 0.96 ? F.bl : F.gr); h.T(i + '', 58 + i * 45, 243, { a: 'center', f: '12px system-ui' }); } },
      text: function (s) { return '100 klyvningar har blivit <b>' + fmt(100 * Math.pow(s.k, s.n), 0) + '</b> efter ' + s.n + ' steg. ' + (s.k > 1.04 ? 'Reaktionen växer.' : s.k < 0.96 ? 'Reaktionen dör ut.' : 'Jämn effekt – så körs ett kärnkraftverk.'); } } },
  { id: 'einstein', namn: 'Albert Einstein', ar: '1879–1955', plats: 'Tyskland, Schweiz och USA', fodd: 1879, lek: '6.1',
    form: 'E = m\\cdot c^2', kort: 'Massa är energi',
    bio: 'Einstein arbetade på patentverket i Bern när han 1905 publicerade flera artiklar som förändrade fysiken. Han visade att tid och rum är relativa och att massa och energi är två sidor av samma sak. Nobelpriset för 1921 fick han för förklaringen av den fotoelektriska effekten, som solceller bygger på. Hans teori om gravitationen behövs för att GPS ska visa rätt. Han flydde undan nazismen och arbetade för fred och mänskliga rättigheter.',
    u: { hud: '#f2c9a5', har: 'lockig', harf: '#e5e7eb', mustasch: true, klader: '#78716c', bak: '#bfdbfe' },
    demo: { txt: 'Om en liten massa helt kunde omvandlas till energi – hur många svenska villor skulle det räcka till i ett år? (20 000 kWh per villa)', r: [{ id: 'm', namn: 'Massa', min: 1, max: 20, v: 1, vis: function (v) { return v + ' gram'; } }], h: 220,
      rita: function (c, s, h) { var n = Math.round(s.m * 1250 / 250), i; for (i = 0; i < Math.min(100, n); i++) h.T('🏠', 30 + (i % 20) * 30, 40 + Math.floor(i / 20) * 38, { a: 'center', f: '22px system-ui' }); h.T('varje hus = 250 villor', 620, 212, { a: 'right', f: '13px system-ui', c: F.gra }); },
      text: function (s) { return '$E = ' + fm(s.m / 1000) + '\\cdot (3\\cdot 10^8)^2 = ' + fm(s.m * 9) + '\\cdot 10^{13}$ J = ' + fmt(s.m * 25) + ' miljoner kWh, ungefär <b>' + fmt(s.m * 1250) + ' villor</b>.'; } } },
  { id: 'bohr', namn: 'Niels Bohr', ar: '1885–1962', plats: 'Köpenhamn', fodd: 1885, lek: '2.5',
    form: '\\Delta E = h\\cdot f', kort: 'Elektronerna i skal',
    bio: 'Bohr föreslog 1913 att elektroner bara kan finnas i vissa skal. När en elektron hoppar till ett skal närmare kärnan sänder atomen ut ljus med en bestämd färg. Det förklarade varför väte lyser med just vissa färger. Han fick Nobelpriset i fysik 1922, och hans institut i Köpenhamn blev en mötesplats för världens fysiker. 1943 flydde han till Sverige i en båt över Öresund. Grundämnet bohrium bär hans namn.',
    u: { hud: '#f5cfae', har: 'kort', harf: '#44403c', klader: '#1e3a8a', krage: true, bak: '#fed7aa' },
    demo: { txt: 'Låt elektronen i väteatomen hoppa in till skal 2. Vilken färg får ljuset?', r: [{ id: 'n', namn: 'Hoppar från skal', min: 3, max: 6, v: 3 }], h: 290, init: function (s) { s.t = 0; }, anim: function (s, dt) { s.t = (s.t + dt * 0.4) % 1; },
      rita: function (c, s, h) { var r = [0, 18, 36, 60, 84, 108, 132], f = ['#ef4444', '#22d3ee', '#4f46e5', '#7c3aed'][s.n - 3], x = 190, y = 145, i; h.cir(x, y, 8, F.rd); for (i = 1; i <= 6; i++) h.cir(x, y, r[i], null, i === 2 || i === s.n ? F.mork : '#cbd5e1', i === 2 || i === s.n ? 2 : 1); var q = s.t < 0.35 ? r[s.n] : s.t < 0.5 ? r[s.n] + (r[2] - r[s.n]) * (s.t - 0.35) / 0.15 : r[2], a = -0.5 + s.t * 1.5; h.cir(x + q * Math.cos(a), y + q * Math.sin(a), 7, F.bl); if (s.t > 0.45) for (i = 0; i < 70; i++) { var X = 250 + (s.t - 0.45) * 520 + i; h.cir(X, y + 9 * Math.sin(i * 0.5 * (1 + (s.n - 3) * 0.2)), 2, f); } h.rect(590, 40, 30, 200, f); },
      text: function (s) { return 'Från skal ' + s.n + ' till 2: våglängd ungefär <b>' + [656, 486, 434, 410][s.n - 3] + ' nm</b>, ' + ['rött', 'blågrönt', 'blåviolett', 'violett'][s.n - 3] + ' ljus. Större hopp ger mer energi och kortare våglängd.'; } } }
];
var ATOMF2 = { C: '#334155', H: '#f8fafc', O: '#ef4444' };

/* ---------- Bygg sidan ---------- */
function byggStartsida() {
  sidram('Start');
  var flyt = document.getElementById('flyt');
  HJALTAR.forEach(function (p, i) {
    var f = document.createElement('button');
    f.className = 'flytformel'; f.type = 'button'; f.setAttribute('data-k', p.id);
    f.setAttribute('aria-label', 'Formel av ' + p.namn);
    f.innerHTML = '$' + p.form + '$';
    var pos = FLYTPOS[i % FLYTPOS.length];
    f.style.left = (pos[0] + Math.random() * 2) + '%';
    f.style.top = (pos[1] + Math.random() * 2) + '%';
    f.style.animationDuration = (7 + Math.random() * 6) + 's';
    f.style.animationDelay = (-Math.random() * 6) + 's';
    f.addEventListener('mouseenter', function () { markera(p.id, true); });
    f.addEventListener('mouseleave', function () { markera(p.id, false); });
    f.addEventListener('click', function () { oppna(p.id); });
    flyt.appendChild(f);
  });
  var g = document.getElementById('galleri');
  HJALTAR.slice().sort(function (a, b) { return a.fodd - b.fodd; }).forEach(function (p) {
    var k = document.createElement('button');
    k.className = 'hkort'; k.type = 'button'; k.id = 'kort-' + p.id;
    k.innerHTML = portratt(Object.assign({ id: p.id }, p.u), 104) + '<span class="hnamn">' + p.namn + '</span><span class="har">' + p.ar + '</span><span class="hkortt">' + p.kort + '</span><span class="hform">$' + p.form + '$</span>';
    k.addEventListener('click', function () { oppna(p.id); });
    k.addEventListener('mouseenter', function () { markera(p.id, true); });
    k.addEventListener('mouseleave', function () { markera(p.id, false); });
    g.appendChild(k);
  });
  document.getElementById('modguide').innerHTML = MODULER.map(function (m) {
    var n = LEKTIONER_ANTAL[m.n - 1];
    return '<a class="minimod" href="kurs.html#m' + m.n + '" style="border-top:5px solid ' + m.f + '"><span style="font-size:1.6rem">' + m.ikon + '</span><b>' + m.t + '</b><small>' + n + ' lektioner</small></a>';
  }).join('');
  tex(document.body);
  document.getElementById('stang').addEventListener('click', stang);
  document.getElementById('dialog').addEventListener('click', function (e) { if (e.target.id === 'dialog') stang(); });
  document.getElementById('dialog').addEventListener('close', function () { if (location.hash) history.replaceState(null, '', location.pathname + location.search); });
  document.getElementById('foreg').addEventListener('click', function () { bladdra(-1); });
  document.getElementById('nast').addEventListener('click', function () { bladdra(1); });
  spel();
  var hash = location.hash.slice(1);
  if (hash && HJALTAR.some(function (p) { return p.id === hash; })) setTimeout(function () { oppna(hash); }, 200);
}
var LEKTIONER_ANTAL = [3, 5, 5, 5, 5, 4, 4, 4, 3];
var FLYTPOS = [[74, 3], [88, 8], [78, 17], [86, 26], [81, 36], [84, 46], [4, 64], [19, 61], [35, 66], [50, 60], [66, 60], [7, 82], [25, 80], [43, 83], [62, 78], [80, 70]];
function markera(id, pa) {
  document.querySelectorAll('[data-k="' + id + '"]').forEach(function (e) { e.classList.toggle('lyser', pa); });
  var k = document.getElementById('kort-' + id); if (k) k.classList.toggle('lyser', pa);
}
var aktuell = null;
function oppna(id) {
  var p = HJALTAR.filter(function (x) { return x.id === id; })[0]; if (!p) return;
  aktuell = id;
  var d = document.getElementById('dialog');
  document.getElementById('dinnehall').innerHTML =
    '<div class="dhuvud">' + portratt(Object.assign({ id: p.id + 'd' }, p.u), 120) + '<div><h2 style="margin:0">' + p.namn + '</h2><div class="har">' + p.ar + ' · ' + p.plats + '</div>' +
    '<div class="dform">$$' + p.form + '$$</div></div></div><p>' + p.bio + '</p><h3>Prova själv</h3><div id="demo"></div>' +
    '<p style="margin-top:14px"><a class="knapp" href="lektion.html?id=' + p.lek + '">Till lektionen ' + p.lek + ' →</a></p>';
  if (!d.open) { if (d.showModal) d.showModal(); else d.setAttribute('open', ''); }
  tex(document.getElementById('dinnehall'));
  widget(document.getElementById('demo'), p.demo);
  history.replaceState(null, '', '#' + id);
}
function stang() { var d = document.getElementById('dialog'); if (d.close) d.close(); else d.removeAttribute('open'); }
function bladdra(steg) {
  var lista = HJALTAR.slice().sort(function (a, b) { return a.fodd - b.fodd; });
  var i = lista.findIndex(function (p) { return p.id === aktuell; });
  oppna(lista[(i + steg + lista.length) % lista.length].id);
  document.getElementById('dialog').scrollTop = 0;
}

/* ---------- Spelet "Vem är vem?" ---------- */
function spel() {
  var el = document.getElementById('spel'), poang = 0, omg = 0, ordning = SH(HJALTAR);
  function runda() {
    if (omg >= 10) {
      el.innerHTML = '<p style="font-size:1.3rem">Du fick <b>' + poang + ' av 10</b> rätt! ' + (poang >= 9 ? '🏆' : poang >= 6 ? '👏' : '💪') + '</p><button class="knapp" type="button" id="igen">Spela igen</button>';
      document.getElementById('igen').addEventListener('click', function () { poang = 0; omg = 0; ordning = SH(HJALTAR); runda(); });
      return;
    }
    var ratt = ordning[omg % ordning.length], alt = SH([ratt].concat(SH(HJALTAR.filter(function (p) { return p !== ratt; })).slice(0, 3)));
    el.innerHTML = '<div class="spelinfo">Fråga ' + (omg + 1) + ' av 10 · Poäng: ' + poang + '</div><div class="spelform">$$' + ratt.form + '$$</div><p>Vem förknippas med formeln?</p><div class="spelalt"></div><div class="spelsvar"></div>';
    var box = el.querySelector('.spelalt');
    alt.forEach(function (p) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'spelknapp';
      b.innerHTML = portratt(Object.assign({ id: p.id + 's' + omg }, p.u), 48) + '<span>' + p.namn + '</span>';
      b.addEventListener('click', function () {
        box.querySelectorAll('button').forEach(function (x) { x.disabled = true; });
        var ok = p === ratt; if (ok) poang++;
        b.classList.add(ok ? 'ratt' : 'fel');
        if (!ok) box.querySelectorAll('button')[alt.indexOf(ratt)].classList.add('ratt');
        el.querySelector('.spelsvar').innerHTML = (ok ? '✅ Rätt! ' : '❌ Det var ' + ratt.namn + '. ') + ratt.kort + '. <button class="knapp liten" type="button" id="vidare">Nästa →</button>';
        document.getElementById('vidare').addEventListener('click', function () { omg++; runda(); });
      });
      box.appendChild(b);
    });
    tex(el);
  }
  runda();
}
