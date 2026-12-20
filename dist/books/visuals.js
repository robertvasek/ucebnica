'use strict';

window.AtlasLab = (() => {
  function photo(name, alt, label = '') {
    return '<figure class="atlas-lab-photo"><img decoding="async" src="books/art/' + name +
      '.webp" alt="' + alt + '">' + (label ? '<figcaption>' + label + '</figcaption>' : '') + '</figure>';
  }
  function svg(title, content, view = '0 0 760 340', extra = '') {
    return '<svg class="atlas-svg ' + extra + '" viewBox="' + view + '" role="img" aria-label="' + title + '">' + content + '</svg>';
  }
  function pane(type, content) {
    return '<section class="atlas-lab" data-lab="' + type + '">' + content + '</section>';
  }
  function label(x,y,text,attrs = '') {
    return '<text x="' + x + '" y="' + y + '" ' + attrs + '>' + text + '</text>';
  }
  function range(name, text, min, max, step, value, unit) {
    return '<label class="atlas-range"><span>' + text + ' <strong><output data-range-value="' + name + '">' +
      number(value) + '</output> ' + unit + '</strong></span><input type="range" min="' + min +
      '" max="' + max + '" step="' + step + '" value="' + value + '" data-range="' + name + '"></label>';
  }
  function choices(labelText, options) {
    return '<div class="atlas-choices" role="group" aria-label="' + labelText + '">' +
      options.map((option,i) => '<button type="button" class="button" data-choice="' + i +
        '" aria-pressed="' + (i === 0) + '">' + option + '</button>').join('') + '</div>';
  }
  function explanation(title, text) {
    return '<div class="atlas-explain" aria-live="polite"><strong>' + title + '</strong><p>' + text + '</p></div>';
  }
  function plane(x,y,angle = 0, color = '#fafff4') {
    return '<path transform="translate(' + x + ' ' + y + ') rotate(' + angle +
      ')" d="M25 0Q23-4 9-4L-1-18H-7L-3-4H-18L-22-9H-26L-25 0L-26 9H-22L-18 4H-3L-7 18H-1L9 4Q23 4 25 0Z" fill="' +
      color + '" stroke="#1b3741" stroke-width="1.6"/>';
  }
  function cloud(x,y,scale = 1, fill = '#f3f5ed') {
    return '<path transform="translate(' + x + ' ' + y + ') scale(' + scale +
      ')" d="M0 25C0 16 11 12 20 15C24 0 46-5 56 10C66 4 81 10 82 20C99 17 106 26 99 34H10Q0 34 0 25Z" fill="' +
      fill + '" stroke="#7798a5" stroke-width="1.2"/>';
  }
  function arrow(x1,y1,x2,y2,stroke = '#335b6a', both = false) {
    const angle = Math.atan2(y2-y1,x2-x1)*180/Math.PI;
    const head = (x,y,rotation) => '<path transform="translate(' + x + ' ' + y + ') rotate(' + rotation +
      ')" d="M0 0l-11-6v12Z" fill="' + stroke + '"/>';
    return '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" stroke="' + stroke +
      '" stroke-width="2.5"/>' + head(x2,y2,angle) + (both ? head(x1,y1,angle+180) : '');
  }
  function number(value) {
    return value.toLocaleString('cs-CZ',{maximumFractionDigits:1});
  }
  const sky = '<defs><linearGradient id="atlas-sky" x2="0" y2="1" gradientUnits="objectBoundingBox">' +
    '<stop stop-color="#b3d4de"/><stop offset="1" stop-color="#edf0df"/></linearGradient></defs>';
  function vmc() {
    return pane('vmc', photo('vmc','Pohled přes čelní sklo. Před letounem je krajina a nad ní základny oblaků.',
      'Dohlednost posuzuješ ve směru letu. Odstup od oblaků posuzuješ i nahoru a do stran.') +
      '<div class="atlas-cues"><p><strong>Před sebe</strong> Do jaké vzdálenosti rozeznáš orientační body?</p>' +
      '<p><strong>K nejbližšímu oblaku</strong> Kolik místa máš svisle a do strany?</p>' +
      '<p><strong>Pro návrat</strong> Poznáš na trase místo, kde se ještě stihneš otočit do lepších podmínek?</p></div>');
  }
  function minimaGraphic(v) {
    const cloudX = 337 + v.horizontal/9;
    const cloudY = 205 - v.vertical/13;
    return svg('Boční řez oblohou. Svislá a vodorovná šipka měří odstup od oblaku. Spodní šipka ukazuje dohlednost.',
      sky + '<rect width="760" height="300" fill="url(#atlas-sky)"/>' +
      '<path d="M0 257Q125 224 237 266T486 258T760 250V300H0Z" fill="#8a9f76"/>' +
      '<path d="M0 282Q171 250 329 287T760 275V300H0Z" fill="#bdd0a0"/>' +
      cloud(cloudX,cloudY,1.12) + plane(152,224) +
      '<path d="M184 218H' + cloudX + 'V' + (cloudY+36) + '" fill="none" stroke="#69808d" stroke-dasharray="4 5"/>' +
      arrow(191,224,cloudX,224,'#34596d',true) + arrow(cloudX+15,218,cloudX+15,cloudY+38,'#34596d',true) +
      arrow(150,267,Math.max(165,150+v.visibility*40),267,'#263f2e') +
      label(210,213,'odstup do strany') + label(cloudX+26,(218+cloudY+38)/2+5,'odstup svisle') +
      label(152,291,'dohlednost ve směru letu'), '0 0 760 300');
  }
  function minimaState(v) {
    const fail = [];
    if (v.visibility < 5) fail.push('dohlednost 5 km');
    if (v.horizontal < 1500) fail.push('vodorovný odstup 1 500 m');
    if (v.vertical < 1000) fail.push('svislý odstup 1 000 ft');
    return fail.length ? ['Pod minimem','V tomto modelu chybí: ' + fail.join(', ') + '.'] :
      ['Všechna tři minima jsou splněna','Zadaná dohlednost a oba odstupy vycházejí pro let ve třídě D pod FL 100. Pro vstup do prostoru a letištní provoz platí i další podmínky.'];
  }
  function minima() {
    const v = {visibility:6,horizontal:1800,vertical:800};
    return pane('vmc-minima','<header><h2>Zkus tři hodnoty</h2><p>Model běžného letu ve třídě D pod FL 100. V řezu sleduj různé směry měření.</p></header>' +
      '<div data-lab-graphic>' + minimaGraphic(v) + '</div><div class="atlas-ranges">' +
      range('visibility','Dohlednost',1,10,.5,v.visibility,'km') + range('horizontal','Vodorovný odstup',300,2500,100,v.horizontal,'m') +
      range('vertical','Svislý odstup',300,1800,100,v.vertical,'ft') + '</div>' + explanation(...minimaState(v)));
  }

  const airLayers = [
    {name:'G · u země',color:'#b8d194', shape:'M0 214L135 196L240 225L335 217L382 232L522 252L633 228L760 206V352H0Z',
      text:'V modelu kopíruje vršek třídy G terén: leží 1 000 ft AGL. Při zemi mimo aktivní CTR je v Česku obvykle třída G.'},
    {name:'E · nad terénem',color:'#59bac4', shape:'M0 100H760V206L633 228L522 252L382 232L335 217L240 225L135 196L0 214Z',
      text:'E najdeš mimo vymezené CTR a TMA nad hranicí G až po FL 95 včetně. VFR zde běžně nepotřebuje povolení z titulu třídy E.'},
    {name:'D · CTR',color:'#f9ba72', shape:'M484 211L626 145L750 192L602 276L484 211V275L602 345L750 256V192M602 276V345',
      text:'Oranžový okrsek sahá k zemi. Proto do něj můžeš vstoupit vodorovně, i když letíš pod spodní hranicí TMA. Pro běžný vstup VFR do aktivního CTR řešíš povolení před hranicí.'},
    {name:'D · TMA',color:'#e297a1', shape:'M331 133L558 101L707 128L476 165L331 133V189L476 215L707 177V128M476 165V215',
      text:'Růžová koncová oblast v modelu začíná až ve vzduchu. Pod její vyznačenou spodní hranicí může být E, G nebo samostatný okrsek. V Česku je většina aktivních TMA třídy D.'},
    {name:'C · CTA',color:'#a9a8ec', shape:'M0 28H760V100H0Z',
      text:'Nad FL 95 je v CTA 2 Praha třída C do FL 660. V Česku je také TMA Praha třídy C. Zde vyznačujeme horní vrstvu modelu.'},
  ];
  function terrainLayers(active) {
    const shape = (layer,index) => '<path d="' + layer.shape + '" fill="' + layer.color +
      '" fill-opacity="' + (index === active ? '.71' : '.22') + '" stroke="' +
      (index === active ? '#fffcef' : '#203e4a') + '" stroke-width="' + (index === active ? '3' : '1.4') +
      '" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>';
    const positions = [[82,252,'G'],[102,156,'E'],[597,291,'CTR'],[491,153,'TMA'],[120,62,'C']];
    return svg('Model českého prostoru na leteckém pohledu. Zvýrazněná oblast: ' + airLayers[active].name + '.',
      '<image href="books/art/airspace.webp" width="760" height="352" preserveAspectRatio="xMidYMid slice"/>' +
      airLayers.map(shape).join('') + (active === 0 ? '<path d="M0 214L135 196L240 225L335 217L382 232L522 252L633 228L760 206" fill="none" stroke="#fffcef" stroke-width="3"/>' : '') +
      positions.map(([x,y,name],i) =>
        '<g transform="translate(' + x + ' ' + y + ')"><rect x="-24" y="-17" width="48" height="30" rx="8" fill="' +
        (i === active ? '#fffcef' : '#173544') + '"/>' + label(0,4,name,'text-anchor="middle" style="fill:' +
        (i === active ? '#183440' : '#fffcef') + ';font-size:14px"') + '</g>').join(''), '0 0 760 352');
  }
  function airspace() {
    return pane('airspace','<header><h2>Odkryj jednotlivé prostory</h2><p>Vyber označení pod krajinou. Sleduj zejména, jestli zvýrazněná hranice sahá až na zem.</p></header>' +
      '<div data-lab-graphic>' + terrainLayers(0) + '</div>' + choices('Třída ve vzdušném prostoru',airLayers.map(layer => layer.name)) +
      explanation(airLayers[0].name,airLayers[0].text) +
      '<p class="atlas-figure-note">Schematické výšky a hranice. Zobrazené letiště slouží pouze jako podklad pro model.</p>');
  }
  const routeSteps = [
    {x:146,title:'A · Mimo vyznačené řízené objemy',text:'Letíme ve 2 200 ft AMSL. V modelu jsme mimo CTR i vodorovný půdorys TMA. Podle výšky nad terénem jsme v E.'},
    {x:361,title:'B · Pod TMA',text:'Spodek TMA je ve 2 500 ft AMSL. Mezi letounem a touto hranicí je v modelu 300 ft.'},
    {x:620,title:'C · Uvnitř CTR',text:'Poloha i při stejné výšce protne boční stěnu CTR. Povolení ke vstupu řeš před touto hranicí.'},
  ];
  function routeGraphic(i) {
    return svg('Řez letovou tratí ve 2 200 ft. Letoun je v bodě ' + ['A','B','C'][i] + '.',
      sky + '<rect width="760" height="340" fill="url(#atlas-sky)"/>' +
      '<path d="M243 41H716V126H243Z" fill="#df9ea5" fill-opacity=".72" stroke="#874653" stroke-width="2"/>' +
      '<path d="M525 126H716V274H525Z" fill="#efb87a" fill-opacity=".80" stroke="#875328" stroke-width="2"/>' +
      '<path d="M0 287Q90 269 169 279T298 276T437 285T535 274T760 277V340H0Z" fill="#83956f"/>' +
      '<path d="M75 160H704" stroke="#2b5a65" stroke-width="2" stroke-dasharray="8 5"/>' +
      '<path d="M431 126V160" stroke="#274751" stroke-width="2" stroke-dasharray="4 3"/>' +
      [146,361,620].map((x,n) => '<circle cx="' + x + '" cy="160" r="13" fill="' +
        (n === i ? '#ffe5a0' : '#fffdf1') + '" stroke="#2b5a65"/>' +
        label(x,166,['A','B','C'][n],'text-anchor="middle"')).join('') + plane(routeSteps[i].x,193) +
      label(266,75,'TMA') + label(266,106,'spodek 2 500 ft AMSL') +
      label(543,218,'CTR') + label(543,245,'od země') + label(78,141,'2 200 ft AMSL') +
      label(451,150,'300 ft') + label(76,308,'terén'));
  }
  function route() {
    return pane('airspace-route','<header><h2>Stejná výška, jiný prostor</h2><p>Postupuj po trati od A k C.</p></header>' +
      '<div data-lab-graphic>' + routeGraphic(0) + '</div>' +
      choices('Poloha letounu',['A · Před TMA','B · Pod TMA','C · V CTR']) +
      explanation(routeSteps[0].title,routeSteps[0].text));
  }

  const leanSteps = [
    {angle:0,title:'Rovně s viditelným horizontem',text:'Oči vidí rovný horizont a přístroj ukazuje vodorovnou polohu. Vnitřní ucho tu žádnou změnu náklonu nehlásí.'},
    {angle:18,title:'Pozvolný náklon v oblaku',text:'Přístroj ukazuje náklon. Bez vnějšího horizontu může pilot stále cítit rovný let, pokud změnu vnitřní ucho dostatečně nezachytilo.'},
    {angle:0,title:'Srovnání křídel',text:'Přístroj je zpět ve vodorovnu. Rychlejší pohyb opačným směrem může pilot vnímat jako náklon na druhou stranu.'},
  ];
  function attitude(i) {
    const angle = leanSteps[i].angle;
    return svg(angle ? 'Umělý horizont ukazuje náklon kolem 18 stupňů.' : 'Umělý horizont ukazuje rovná křídla.',
      '<defs><clipPath id="atlas-dial"><circle cx="180" cy="142" r="105"/></clipPath></defs>' +
      '<rect width="360" height="284" fill="#23343a" rx="14"/><circle cx="180" cy="142" r="112" fill="#172127" stroke="#75878b" stroke-width="2"/>' +
      '<g clip-path="url(#atlas-dial)"><g transform="rotate(' + angle + ' 180 142)">' +
      '<path d="M30 0H330V142H30Z" fill="#5388b0"/><path d="M30 142H330V284H30Z" fill="#9a6346"/>' +
      '<path d="M44 142H316M151 111h58M165 126h30M151 173h58M165 158h30" fill="none" stroke="#fffcec" stroke-width="2.5"/>' +
      '</g></g><path d="M106 142h45l13 11h32l13-11h45" fill="none" stroke="#18272d" stroke-width="8"/>' +
      '<path d="M106 142h45l13 11h32l13-11h45" fill="none" stroke="#ffdf91" stroke-width="4"/>' +
      '<path d="M180 31l-6 10h12Z" fill="#fffcec"/><circle cx="180" cy="143" r="3" fill="#ffdf91"/>',
      '0 0 360 284');
  }
  function disorientation() {
    return pane('disorientation','<div class="atlas-spread">' +
      photo('disorient','Mléčně bílý výhled přes přední sklo letadla. Vně kabiny není vidět země ani obzor.','V oblaku zmizí pevná vnější reference.') +
      photo('ear','Ilustrace hlavy pilota a zvětšeného vnitřního ucha za uchem.','Ve vnitřním uchu reagují polokruhovité kanálky na změnu otáčení hlavy.') +
      '</div><div class="atlas-cues"><p><strong>Se zavřenýma očima</strong> Představ si, že tě někdo velmi pomalu otáčí na židli. Změnu můžeš vnímat slaběji než při rychlém otočení.</p>' +
      '<p><strong>V kabině</strong> Bez horizontu můžeš podobně přehlédnout začínající náklon. Jeho skutečnou velikost ukáže spolehlivý umělý horizont.</p></div>');
  }
  function leans() {
    return pane('disorientation-steps','<header><h2>Co ukazuje přístroj a co cítí pilot</h2><p>Přepni mezi třemi okamžiky. Žlutá značka představuje letadlo, barevná hranice horizont.</p></header>' +
      '<div class="atlas-instrument" data-lab-graphic>' + attitude(0) + '</div>' +
      choices('Okamžik letu',['1 · Horizont venku','2 · Pomalu do náklonu','3 · Zpět rovně']) +
      explanation(leanSteps[0].title,leanSteps[0].text));
  }

  function frontGraphic(cold) {
    const slope = cold ? 'M0 122C209 125 365 146 433 263H0Z' : 'M121 60C314 89 489 168 584 263H760V60Z';
    const rain = (x1,x2,y) => Array.from({length:Math.floor((x2-x1)/10)},(_,i) =>
      '<path d="M' + (x1+10*i) + ' ' + (y+(i%3)*7) + 'l-9 40" stroke="#628594" stroke-width="2" opacity=".8"/>').join('');
    return svg(cold ? 'Studený vzduch vniká zleva pod teplý. Ten stoupá u čela klínu. Úzký pás přeháněk.' :
      'Teplý vzduch vystupuje do výšky po širokém, mírném klínu chladného vzduchu. Oblačnost a déšť se rozprostírají před frontou.',
      sky + '<rect width="760" height="318" fill="url(#atlas-sky)"/>' +
      '<rect width="760" height="264" fill="#e9b879" opacity=".65"/><path d="' + slope + '" fill="#92bbce" stroke="#4d849c" stroke-width="2"/>' +
      '<path d="M0 273Q142 257 262 267T497 272T760 264V318H0Z" fill="#869878"/>' +
      (cold ? cloud(357,81,1.42,'#e1e9e9') + cloud(383,58,.92) + rain(406,484,137) +
        arrow(258,228,377,228,'#315e74') + arrow(509,225,475,145,'#984d32') +
        label(105,191,'studený vzduch') + label(544,222,'teplý vzduch') + label(501,113,'přeháňky') +
        arrow(486,295,698,295,'#f8f6df') :
        cloud(174,35,1.05)+cloud(281,67,1.23)+cloud(397,117,1.26)+cloud(522,158,1.06)+rain(420,633,193) +
        arrow(419,231,348,186,'#984d32') + arrow(326,170,221,122,'#984d32') +
        label(115,209,'teplý vzduch') + label(584,117,'studený vzduch') +
        label(503,149,'déšť před frontou') + arrow(486,295,698,295,'#f8f6df')) +
      label(266,302,'směr postupu fronty','style="fill:#fffdeb"'), '0 0 760 318');
  }
  function front(cold) {
    return pane(cold ? 'front-cold' : 'front-warm',
      photo(cold ? 'frontcold' : 'warm', cold ? 'Úzký tmavý pruh přeháněk pod mohutným oblakem.' :
        'Rozsáhlá vrstva šedých oblaků a srážky nad zvlněnou krajinou.') +
      '<header><h2>' + (cold ? 'Studený vzduch vniká pod teplý' : 'Teplý vzduch klouže po chladném klínu vzhůru') +
      '</h2><p>Čti řez od země vzhůru. Modrá označuje studený, oranžová teplý vzduch.</p></header>' +
      '<div data-lab-graphic>' + frontGraphic(cold) + '</div><div class="atlas-cues"><p><strong>Výstup a ochlazování</strong> Stoupající vzduch se ochlazuje. ' +
      'Při dosažení nasycení se začnou tvořit oblaky.</p><p><strong>Co uvidíš z kabiny</strong> ' +
      (cold ? 'Při vhodné vlhkosti a nestabilitě může vznikat úzký pás přeháněk, výrazná turbulence nebo bouřky. Záleží na konkrétní situaci.' :
        'V typickém případě se oblačnost zahušťuje a snižuje už před přechodem fronty. Z rozsáhlejší vrstvy mohou padat vytrvalejší srážky.') +
      '</p></div><div class="atlas-lab-links"><a href="#knihy/vizualni-atlas-letani/' +
      (cold ? 'tepla-fronta">Srovnat s teplou frontou' : 'studena-fronta">Srovnat se studenou frontou') + '</a></div>');
  }
  const metarGroups = [
    ['LKKU','Letiště Kunovice','Čtyřpísmenný kód určuje, ke kterému letišti hlášení patří.'],
    ['121230Z','Dvanáctého ve 12:30 UTC','První dvě číslice jsou den v měsíci, další čtyři čas. Písmeno Z označuje čas UTC.'],
    ['24012G22KT','Vítr od 240° při 12 kt, nárazy 22 kt','Směr je vztažený k zeměpisnému severu. G uvozuje nárazy, KT znamená uzly.'],
    ['8000','Převládající dohlednost 8 km','Čtyřmístné číslo čteš v metrech.'],
    ['−SHRA','Slabé dešťové přeháňky','Znaménko minus značí slabou intenzitu. SH znamená přeháňky, RA déšť.'],
    ['BKN018','Pět až sedm osmin oblohy, základna 1 800 ft','Poslední tři číslice čteš ve stovkách stop nad úrovní letiště.'],
    ['17/13','Teplota 17 °C, rosný bod 13 °C','Rosný bod je teplota, na kterou se vzduch musí ochladit, aby při stejném tlaku a obsahu vodní páry dosáhl nasycení.'],
    ['Q1007','QNH 1 007 hPa','Nastavení tlakového výškoměru pro přibližnou nadmořskou výšku.'],
  ];
  function metar() {
    return pane('metar','<header><h2>Rozlož jednu zprávu</h2><p>Ukázkový METAR. Vyber skupinu kódu a přečti si její význam.</p></header>' +
      '<div class="atlas-code">' + choices('Skupina hlášení METAR',metarGroups.map(item => item[0])) + '</div>' +
      explanation(...metarGroups[0].slice(1)));
  }
  function qnhGraphic(v) {
    const current = 1500 - (1013-v.pressure)*28;
    const y = 116 + (1500-current)*.13;
    return svg('Stálých indikovaných 1 500 ft při starém nastavení. Při místním QNH odpovídá přibližně ' +
      number(current) + ' ft indikované nadmořské výšky.',sky + '<rect width="760" height="300" fill="url(#atlas-sky)"/>' +
      '<path d="M0 267Q91 287 220 264T478 252T760 238V300H0Z" fill="#91a279"/>' +
      '<path d="M34 116H718" stroke="#688194" stroke-dasharray="6 6" stroke-width="2"/>' +
      '<path d="M285 ' + y + 'H718" stroke="#365d68" stroke-width="2"/>' + plane(285,y) +
      label(40,102,'1 500 ft · staré nastavení') + label(335,y+26,number(current) + ' ft · po přenastavení') +
      label(41,259,'terén') + (y > 125 ? arrow(646,117,646,y,'#974d34',true) : ''), '0 0 760 300');
  }
  function qnhState(v) {
    const difference = (1013-v.pressure)*28;
    return [difference ? 'Přibližná chyba ' + number(difference) + ' ft' : 'Obě nastavení jsou stejná',
      'Při místním QNH ' + number(v.pressure) + ' hPa by výškoměr na stejném místě ukazoval přibližně ' +
      number(1500-difference) + ' ft. Při samotném přenastavení se poloha letounu nemění.'];
  }
  function qnh() {
    const v = {pressure:1003};
    return pane('qnh','<header><h2>Stejný letoun, dva údaje</h2><p>Při ponechaných 1 013 hPa čteš 1 500 ft. Simulace mění QNH v novém místě a ukazuje opravený údaj.</p></header>' +
      '<div data-lab-graphic>' + qnhGraphic(v) + '</div><div class="atlas-ranges">' +
      range('pressure','QNH v novém místě',990,1013,1,v.pressure,'hPa') + '</div>' + explanation(...qnhState(v)));
  }
  function windValues(v) {
    const relative = (v.windDirection - 270)*Math.PI/180;
    return [v.speed*Math.cos(relative), v.speed*Math.sin(relative)].map(value => Math.abs(value) < .05 ? 0 : value);
  }
  function windState(v) {
    const [forward,side] = windValues(v);
    return ['Příčná složka ' + number(Math.abs(side)) + ' kt' + (side ? (side < 0 ? ' zleva' : ' zprava') : ''),
      'Podélná složka ' + number(Math.abs(forward)) + ' kt' + (forward ? (forward > 0 ? ' proti směru letu.' : ' zezadu.') : '.')];
  }
  function windGraphic(v) {
    const [forward,side] = windValues(v);
    const x = 373+forward*4.4, y = 164+side*3.1;
    return svg('Pohled shora na dráhu. Pohyb vzduchu ukazuje oranžová šipka. Její složky ukazují modré šipky.',
      '<rect width="760" height="318" fill="#d0dec2"/><path d="M0 99H760V229H0Z" fill="#c2d2b2"/>' +
      '<path d="M79 141H689V187H79Z" fill="#4a585b"/><path d="M100 164H664" stroke="#f6f7ee" stroke-width="2" stroke-dasharray="15 13"/>' +
      '<path d="M102 147v34m8-34v34m8-34v34m8-34v34m526-34v34m8-34v34m8-34v34" stroke="#eef4ec" stroke-width="3"/>' +
      arrow(500,213,635,213,'#315549') + label(530,239,'směr letu 270°') + plane(373,164) +
      (forward ? arrow(x,y,373,y,'#175678') : '') + (side ? arrow(373,y,373,164,'#175678') : '') +
      (forward || side ? arrow(x,y,373,164,'#a45231') : '') +
      label(77,54,'Levá strana pilota') + label(77,270,'Pravá strana pilota'), '0 0 760 318');
  }
  function crosswind() {
    const v = {windDirection:240,speed:20};
    return pane('crosswind','<header><h2>Rozlož vítr vzhledem k dráze</h2><p>Letoun je otočený ve směru 270°. Nastav, odkud vítr fouká. Všechna zadání používají stejnou směrovou referenci.</p></header>' +
      '<div data-lab-graphic>' + windGraphic(v) + '</div><div class="atlas-ranges">' +
      range('windDirection','Směr, odkud vítr přichází',0,360,5,v.windDirection,'°') +
      range('speed','Rychlost větru',0,32,1,v.speed,'kt') + '</div>' + explanation(...windState(v)));
  }

  const logSteps = [
    {x:125,y:217,p:124,h:133,title:'A · Po odletu',text:'Čas 02:00. Záznam udává 1 400 ft. Trať je zatím přímá.'},
    {x:363,y:101,p:358,h:52,title:'B · Uprostřed oblouku',text:'Čas 08:00. Záznam udává 2 300 ft. Na mapě je vidět změna směru, na profilu výška.'},
    {x:628,y:161,p:592,h:111,title:'C · Při sestupu',text:'Čas 14:00. Záznam udává 1 650 ft. Z klesající křivky můžeš poznat sestup.'},
  ];
  function logGraphic(i) {
    const mark = (x,y,n) => '<circle cx="' + x + '" cy="' + y + '" r="' + (n === i ? 14 : 11) +
      '" fill="' + (n === i ? '#ffe4a0' : '#f7fff0') + '" stroke="#33584a" stroke-width="2"/>' +
      label(x,y+5,['A','B','C'][n],'text-anchor="middle"');
    return '<div class="atlas-log">' + svg('Modelová mapa ukazuje body A, B a C. Zvýrazněný je bod ' + ['A','B','C'][i] + '.',
      '<rect width="760" height="280" fill="#dce8ca"/><path d="M-20 177Q117 91 276 184T525 176T785 205" ' +
      'fill="none" stroke="#8ebacc" stroke-width="31"/><path d="M14 78Q161 129 261 42M471 13Q588 119 764 69M345 278Q433 245 540 271" ' +
      'stroke="#b5c6a1" stroke-width="25" fill="none"/><path d="M73 227C244 196 248 79 363 101S529 203 682 151" ' +
      'fill="none" stroke="#2f6957" stroke-width="4"/>' +
      logSteps.map((step,n) => mark(step.x,step.y,n)).join('') + label(33,38,'Mapa · tvar trati'), '0 0 760 280') +
      svg('Profil výšky se stejnými body jako mapa. Zvýrazněný je bod ' + ['A','B','C'][i] + '.',
        '<rect width="760" height="215" fill="#edf1e9"/><path d="M46 162H723M46 110H723M46 59H723" stroke="#cad4c9"/>' +
        '<path d="M46 160L124 133Q234 90 358 52Q471 34 592 111L701 150" fill="none" stroke="#316756" stroke-width="4"/>' +
        logSteps.map((step,n) => mark(step.p,step.h,n)).join('') +
        label(33,30,'Profil · čas a výška') + label(124,188,'02 min','text-anchor="middle"') +
        label(358,188,'08 min','text-anchor="middle"') + label(592,188,'14 min','text-anchor="middle"'), '0 0 760 215') + '</div>';
  }
  function log() {
    return pane('flight-log','<header><h2>Najdi stejný okamžik v obou pohledech</h2><p>Vyber bod. Rozsvítí se na mapě i na časovém profilu.</p></header>' +
      '<div data-lab-graphic>' + logGraphic(0) + '</div>' + choices('Bod v záznamu letu',['Bod A','Bod B','Bod C']) +
      explanation(logSteps[0].title,logSteps[0].text) + '<p class="atlas-figure-note">Trasa, časy i výšky jsou smyšlené.</p>');
  }

  const diagrams = {
    vmc, 'vmc-minima':minima, airspace, 'airspace-route':route, disorientation, 'disorientation-steps':leans,
    'front-warm':() => front(false), 'front-cold':() => front(true), metar, qnh, crosswind, 'flight-log':log,
  };
  const buttonModels = {
    airspace:[terrainLayers, airLayers.map(({name,text}) => [name,text])],
    'airspace-route':[routeGraphic,routeSteps.map(({title,text}) => [title,text])],
    'disorientation-steps':[attitude,leanSteps.map(({title,text}) => [title,text])],
    metar:[null,metarGroups.map(group => group.slice(1))],
    'flight-log':[logGraphic,logSteps.map(({title,text}) => [title,text])],
  };
  const sliderModels = {
    'vmc-minima':[minimaGraphic,minimaState], qnh:[qnhGraphic,qnhState], crosswind:[windGraphic,windState],
  };
  function update(pane, graphic, result) {
    if (graphic) pane.querySelector('[data-lab-graphic]').innerHTML = graphic;
    const box = pane.querySelector('.atlas-explain');
    box.querySelector('strong').textContent = result[0];
    box.querySelector('p').textContent = result[1];
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('.atlas-lab [data-choice]');
    if (!button) return;
    const pane = button.closest('[data-lab]');
    const index = Number(button.dataset.choice);
    const [graphic, descriptions] = buttonModels[pane.dataset.lab];
    for (const control of pane.querySelectorAll('[data-choice]')) {
      control.setAttribute('aria-pressed',String(control === button));
    }
    update(pane, graphic?.(index), descriptions[index]);
  });
  document.addEventListener('input', event => {
    if (!event.target.matches('.atlas-lab [data-range]')) return;
    const pane = event.target.closest('[data-lab]');
    const values = Object.fromEntries([...pane.querySelectorAll('[data-range]')].map(input =>
      [input.dataset.range, Number(input.value)]));
    for (const output of pane.querySelectorAll('[data-range-value]')) {
      output.value = number(values[output.dataset.rangeValue]);
    }
    const [graphic, result] = sliderModels[pane.dataset.lab];
    update(pane, graphic(values), result(values));
  });
  return {render: type => window.CourseModels.enhance(type,diagrams[type]())};
})();
