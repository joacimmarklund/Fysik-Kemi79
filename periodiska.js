/* periodiska.js – interaktivt periodiskt system med alla 118 grundämnen. */
'use strict';
/* tecken|namn|atommassa (u, [masstal] för ämnen utan stabil isotop)|typ – i ordning efter atomnummer */
var GRUND = ('H|Väte|1,008|i;He|Helium|4,003|e;Li|Litium|6,94|a;Be|Beryllium|9,012|j;B|Bor|10,81|h;C|Kol|12,01|i;N|Kväve|14,01|i;O|Syre|16,00|i;F|Fluor|19,00|g;Ne|Neon|20,18|e;' +
  'Na|Natrium|22,99|a;Mg|Magnesium|24,31|j;Al|Aluminium|26,98|m;Si|Kisel|28,09|h;P|Fosfor|30,97|i;S|Svavel|32,06|i;Cl|Klor|35,45|g;Ar|Argon|39,95|e;K|Kalium|39,10|a;Ca|Kalcium|40,08|j;' +
  'Sc|Skandium|44,96|o;Ti|Titan|47,87|o;V|Vanadin|50,94|o;Cr|Krom|52,00|o;Mn|Mangan|54,94|o;Fe|Järn|55,85|o;Co|Kobolt|58,93|o;Ni|Nickel|58,69|o;Cu|Koppar|63,55|o;Zn|Zink|65,38|o;' +
  'Ga|Gallium|69,72|m;Ge|Germanium|72,63|h;As|Arsenik|74,92|h;Se|Selen|78,97|i;Br|Brom|79,90|g;Kr|Krypton|83,80|e;Rb|Rubidium|85,47|a;Sr|Strontium|87,62|j;Y|Yttrium|88,91|o;Zr|Zirkonium|91,22|o;' +
  'Nb|Niob|92,91|o;Mo|Molybden|95,95|o;Tc|Teknetium|[98]|o;Ru|Rutenium|101,1|o;Rh|Rodium|102,9|o;Pd|Palladium|106,4|o;Ag|Silver|107,9|o;Cd|Kadmium|112,4|o;In|Indium|114,8|m;Sn|Tenn|118,7|m;' +
  'Sb|Antimon|121,8|h;Te|Tellur|127,6|h;I|Jod|126,9|g;Xe|Xenon|131,3|e;Cs|Cesium|132,9|a;Ba|Barium|137,3|j;La|Lantan|138,9|l;Ce|Cerium|140,1|l;Pr|Praseodym|140,9|l;Nd|Neodym|144,2|l;' +
  'Pm|Prometium|[145]|l;Sm|Samarium|150,4|l;Eu|Europium|152,0|l;Gd|Gadolinium|157,3|l;Tb|Terbium|158,9|l;Dy|Dysprosium|162,5|l;Ho|Holmium|164,9|l;Er|Erbium|167,3|l;Tm|Tulium|168,9|l;Yb|Ytterbium|173,0|l;' +
  'Lu|Lutetium|175,0|l;Hf|Hafnium|178,5|o;Ta|Tantal|180,9|o;W|Volfram|183,8|o;Re|Rhenium|186,2|o;Os|Osmium|190,2|o;Ir|Iridium|192,2|o;Pt|Platina|195,1|o;Au|Guld|197,0|o;Hg|Kvicksilver|200,6|o;' +
  'Tl|Tallium|204,4|m;Pb|Bly|207,2|m;Bi|Vismut|209,0|m;Po|Polonium|[209]|m;At|Astat|[210]|g;Rn|Radon|[222]|e;Fr|Francium|[223]|a;Ra|Radium|[226]|j;Ac|Aktinium|[227]|k;Th|Torium|232,0|k;' +
  'Pa|Protaktinium|231,0|k;U|Uran|238,0|k;Np|Neptunium|[237]|k;Pu|Plutonium|[244]|k;Am|Americium|[243]|k;Cm|Curium|[247]|k;Bk|Berkelium|[247]|k;Cf|Californium|[251]|k;Es|Einsteinium|[252]|k;Fm|Fermium|[257]|k;' +
  'Md|Mendelevium|[258]|k;No|Nobelium|[259]|k;Lr|Lawrencium|[262]|k;Rf|Rutherfordium|[267]|o;Db|Dubnium|[268]|o;Sg|Seaborgium|[269]|o;Bh|Bohrium|[270]|o;Hs|Hassium|[269]|o;Mt|Meitnerium|[278]|u;Ds|Darmstadtium|[281]|u;' +
  'Rg|Röntgenium|[282]|u;Cn|Copernicium|[285]|u;Nh|Nihonium|[286]|u;Fl|Flerovium|[289]|u;Mc|Moskovium|[290]|u;Lv|Livermorium|[293]|u;Ts|Tenness|[294]|u;Og|Oganesson|[294]|u').split(';').map(function (r, i) {
  var d = r.split('|'); return { z: i + 1, s: d[0], n: d[1], m: d[2], k: d[3] };
});
var KAT = {
  a: ['Alkalimetall', '#fecaca'], j: ['Alkalisk jordartsmetall', '#fed7aa'], o: ['Övergångsmetall', '#fef08a'], m: ['Annan metall', '#d9f99d'], h: ['Halvmetall', '#a7f3d0'],
  i: ['Ickemetall', '#bae6fd'], g: ['Halogen', '#c7d2fe'], e: ['Ädelgas', '#f5d0fe'], l: ['Lantanoid', '#fbcfe8'], k: ['Aktinoid', '#e9d5ff'], u: ['Egenskaperna är inte säkert kända', '#e2e8f0']
};
var EXTRA = {
  H: 'Det vanligaste ämnet i universum. Används i bränsleceller och vid ståltillverkning.', He: 'Lättare än luft och brinner inte. Används i ballonger och för att kyla magneter i magnetkameror.', Li: 'Den lättaste metallen. Används i uppladdningsbara batterier.', C: 'Finns i allt levande. Diamant och grafit är båda rent kol.',
  N: 'Utgör ungefär 78 % av luften. Viktigt i proteiner och gödsel.', O: 'Utgör ungefär 21 % av luften. Behövs vid cellandning och förbränning.', F: 'Det mest reaktiva grundämnet. Fluorföreningar i tandkräm stärker tänderna.', Ne: 'Lyser rött i neonskyltar.', Na: 'Mjuk metall som reagerar häftigt med vatten. Ingår i koksalt.', Mg: 'Brinner med starkt vitt ljus. Finns i klorofyll, växternas gröna färg.',
  Al: 'Lätt metall som inte rostar sönder. Används i burkar, cyklar och flygplan.', Si: 'Halvledare som används i datorchip och solceller.', P: 'Viktigt i DNA, skelett och gödsel. Upptäcktes ur urin 1669.', S: 'Gult ämne. Ger sur nederbörd när svavelhaltiga bränslen eldas.', Cl: 'Giftig gas som används för att desinficera vatten. Ingår i koksalt.', Ar: 'Utgör knappt 1 % av luften.',
  K: 'Behövs för nerver och muskler. Finns i bland annat bananer och potatis.', Ca: 'Bygger upp skelett, tänder, kalksten och snäckskal.', Ti: 'Stark och lätt. Används i implantat.', Fe: 'Den mest använda metallen. Blir stål med lite kol. Finns i blodets hemoglobin.', Co: 'Upptäcktes av svensken Georg Brandt. Används i batterier.', Ni: 'Upptäcktes av svensken Axel Fredrik Cronstedt. Kan ge kontaktallergi.', Cu: 'Leder ström mycket bra. Används i kablar. Bröts i Falun i hundratals år.', Zn: 'Skyddar järn mot rost (galvanisering).',
  Br: 'En av två grundämnen som är flytande vid rumstemperatur.', Ag: 'Den metall som leder ström och värme bäst.', Sn: 'Ingår i brons tillsammans med koppar.', I: 'Behövs för sköldkörteln. Tillsätts därför ofta i salt.', W: 'Har högst smältpunkt av alla metaller, ungefär 3 400 °C.', Pt: 'Används i bilars katalysatorer.', Au: 'Reagerar nästan inte alls. Förekommer rent i naturen.', Hg: 'Den enda metall som är flytande vid rumstemperatur. Mycket giftig.', Pb: 'Tung och giftig metall.', Rn: 'Radioaktiv gas som kan läcka in i hus från marken.', Ra: 'Upptäcktes av Marie och Pierre Curie 1898.', U: 'Används som bränsle i kärnkraftverk.', Pu: 'Bildas i kärnreaktorer.',
  Y: 'Ett av fyra ämnen som är uppkallade efter Ytterby i Stockholms skärgård.', Tb: 'Uppkallat efter Ytterby.', Er: 'Uppkallat efter Ytterby. Används i fiberoptik.', Yb: 'Uppkallat efter Ytterby.', Ho: 'Uppkallat efter Stockholm (Holmia på latin).', Am: 'Används i vissa brandvarnare.', Nd: 'Används i mycket starka magneter.', Cm: 'Uppkallat efter Marie och Pierre Curie.', Es: 'Uppkallat efter Albert Einstein.', No: 'Uppkallat efter Alfred Nobel.', Mt: 'Uppkallat efter Lise Meitner.', Md: 'Uppkallat efter Dmitrij Mendelejev.', Bh: 'Uppkallat efter Niels Bohr.'
};
function elektronskal(z) { var k = [2, 8, 8, 2], ut = []; for (var i = 0; i < 4 && z > 0; i++) { var n = Math.min(k[i], z); ut.push(n); z -= n; } return ut; }
/* ritar en atom enligt skalmodellen (upp till atomnummer 20) */
function ritaAtom(h, cx, cy, z, n, R0, vinkel) {
  var sk = elektronskal(z); R0 = R0 || 30; vinkel = vinkel || 0;
  h.cir(cx, cy, 20, '#fecaca', '#dc2626', 2);
  h.T(z + ' p⁺', cx, cy - 1, { a: 'center', f: 'bold 11px system-ui' }); if (n !== null) h.T(n + ' n', cx, cy + 11, { a: 'center', f: '11px system-ui' });
  sk.forEach(function (antal, i) {
    var r = R0 + 8 + i * 24; h.cir(cx, cy, r, null, '#94a3b8', 1.2);
    for (var e = 0; e < antal; e++) { var v = vinkel / (i + 1) + e * 2 * Math.PI / antal - Math.PI / 2; h.cir(cx + r * Math.cos(v), cy + r * Math.sin(v), 5, i === sk.length - 1 ? '#2563eb' : '#60a5fa', '#1e3a8a', 1); }
  });
}
function plats(z) {
  if (z === 1) return [1, 1]; if (z === 2) return [1, 18];
  if (z <= 4) return [2, z - 2]; if (z <= 10) return [2, z + 8];
  if (z <= 12) return [3, z - 10]; if (z <= 18) return [3, z];
  if (z <= 36) return [4, z - 18]; if (z <= 54) return [5, z - 36];
  if (z <= 56) return [6, z - 54]; if (z <= 71) return [9, z - 57 + 3]; if (z <= 86) return [6, z - 68];
  if (z <= 88) return [7, z - 86]; if (z <= 103) return [10, z - 89 + 3]; return [7, z - 100];
}
function faskod(e) { if (['H', 'N', 'O', 'F', 'Cl'].indexOf(e.s) >= 0 || (e.k === 'e' && e.z < 100)) return 'gas'; if (e.s === 'Br' || e.s === 'Hg') return 'flytande'; return e.z >= 100 ? 'okänd' : 'fast'; }

function visaPeriodiska() {
  sidram('Periodiska systemet');
  var main = document.getElementById('innehall');
  main.style.maxWidth = '1180px';
  main.innerHTML = '<style>.ps{display:grid;grid-template-columns:repeat(18,minmax(46px,1fr));gap:3px;min-width:900px}.ps button,.ps span{border:1px solid rgba(15,23,42,.15);border-radius:6px;padding:3px 2px;font:inherit;line-height:1.15;text-align:center;cursor:pointer;color:#0f172a}.ps span{border:0;font-size:.72rem;color:#475569;cursor:default}' +
    '.ps small{display:block;font-size:.62rem}.ps b{font-size:1.05rem}.ps button.vald{outline:3px solid #0f766e;z-index:2}.ps button.svag{opacity:.22}.pslag{display:flex;flex-wrap:wrap;gap:6px;margin:14px 0}.pslag button{border:1px solid #cbd5e1;border-radius:99px;padding:3px 11px;font:inherit;font-size:.85rem;cursor:pointer;color:#0f172a}.psinfo{display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:18px;align-items:center}@media(max-width:700px){.psinfo{grid-template-columns:1fr}}.psinfo canvas{width:260px;max-width:100%}</style>' +
    '<h1 style="margin-top:.8em">Periodiska systemet</h1><p class="ingress">Klicka på ett grundämne för att läsa om det. Klicka på en färg för att markera en grupp av ämnen. Raderna kallas <b>perioder</b> och kolumnerna <b>grupper</b>.</p>' +
    '<input class="sok" id="sok" type="search" placeholder="Sök namn, tecken eller atomnummer …" aria-label="Sök grundämne"><div class="pslag" id="lag"></div><div class="kort" id="info" aria-live="polite"></div><div class="tabell-wrap"><div class="ps" id="ps"></div></div>' +
    '<p><small>Atommassorna är avrundade och anges i atommasseenheten u. Siffror inom hakparentes är masstalet för en långlivad isotop av ett ämne utan stabila isotoper. Läs mer i <a href="lektion.html?id=2.4">lektion 2.4</a> och <a href="lektion.html?id=2.5">2.5</a>.</small></p>';
  var ps = document.getElementById('ps'), kn = {};
  GRUND.forEach(function (e) {
    var p = plats(e.z), b = document.createElement('button'); b.type = 'button'; b.style.gridRow = p[0]; b.style.gridColumn = p[1]; b.style.background = KAT[e.k][1];
    b.innerHTML = '<small>' + e.z + '</small><b>' + e.s + '</b><small>' + e.m + '</small>'; b.title = e.n; b.setAttribute('aria-label', e.n + ', atomnummer ' + e.z);
    b.addEventListener('click', function () { visa(e); }); ps.appendChild(b); kn[e.z] = b;
  });
  [[6, '57–71'], [7, '89–103']].forEach(function (x) { var s = document.createElement('span'); s.style.gridRow = x[0]; s.style.gridColumn = 3; s.textContent = x[1]; ps.appendChild(s); });
  var mellan = document.createElement('span'); mellan.style.gridRow = 8; mellan.style.gridColumn = '1 / 18'; mellan.innerHTML = '&nbsp;'; ps.appendChild(mellan);
  var lag = document.getElementById('lag'), filter = '';
  function dampa(f) { GRUND.forEach(function (e) { kn[e.z].classList.toggle('svag', !f(e)); }); }
  Object.keys(KAT).forEach(function (k) {
    var b = document.createElement('button'); b.type = 'button'; b.style.background = KAT[k][1]; b.textContent = KAT[k][0];
    b.addEventListener('click', function () { filter = filter === k ? '' : k; dampa(function (e) { return !filter || e.k === filter; }); }); lag.appendChild(b);
  });
  document.getElementById('sok').addEventListener('input', function (ev) {
    var q = ev.target.value.trim().toLowerCase(); filter = '';
    var traff = GRUND.filter(function (e) { return e.s.toLowerCase() === q || String(e.z) === q || (q.length > 1 && e.n.toLowerCase().indexOf(q) === 0); });
    dampa(function (e) { return !q || traff.indexOf(e) >= 0; }); if (q && traff.length) visa(traff[0]);
  });
  function visa(e) {
    Object.keys(kn).forEach(function (z) { kn[z].classList.toggle('vald', +z === e.z); });
    var p = plats(e.z), grupp = e.k === 'l' || e.k === 'k' ? '–' : p[1], period = p[0] === 9 ? 6 : p[0] === 10 ? 7 : p[0];
    var mt = /\[/.test(e.m) ? parseInt(e.m.slice(1), 10) : Math.round(parseFloat(e.m.replace(',', '.')));
    /* vanligaste isotopen där avrundad atommassa ger fel */
    var vanlig = { Cl: 35, Cu: 63, Zn: 64, Ni: 58, Br: 79, Ag: 107, Ti: 48, Ga: 69, Ge: 74, Se: 80, Kr: 84 }[e.s]; if (vanlig) mt = vanlig;
    var skal = e.z <= 20 ? elektronskal(e.z).join(', ') : 'mer komplicerat än skalmodellen i grundskolan';
    document.getElementById('info').innerHTML = '<div class="psinfo"><div><h2 style="margin:0">' + e.n + ' (' + e.s + ')</h2><p><span class="bricka" style="background:' + KAT[e.k][1] + ';color:#0f172a">' + KAT[e.k][0] + '</span></p><p>' + (EXTRA[e.s] || '') + '</p>' +
      '<table class="tab"><tr><th>Atomnummer</th><td>' + e.z + ' (= antal protoner)</td></tr><tr><th>Atommassa</th><td>' + e.m + (e.m[0] === '[' ? '' : ' u') + '</td></tr><tr><th>Period / grupp</th><td>' + period + ' / ' + grupp + '</td></tr><tr><th>Fas vid 20 °C</th><td>' + faskod(e) + '</td></tr><tr><th>Elektroner per skal</th><td>' + skal + '</td></tr></table></div>' +
      (e.z <= 20 ? '<canvas width="520" height="520" role="img" aria-label="Skalmodell av ' + e.n + '"></canvas>' : '') + '</div>';
    if (e.z <= 20) { var c = document.querySelector('#info canvas').getContext('2d'); c.scale(2, 2); ritaAtom(mkH(c, 260, 260), 130, 130, e.z, mt - e.z, 32); }
  }
  visa(GRUND[5]);
}
