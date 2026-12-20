'use strict';

window.WaterVisuals = (() => {
  const cream = '#fff2ce';
  const blue = '#a8e8f0';
  const gold = '#ffcb79';
  const red = '#ff9690';
  const green = '#8eddb4';
  const ink = '#143a48';
  const palette = '#145e70';
  const txt = (x,y,text,attrs = '') => '<text x="'+x+'" y="'+y+'" '+attrs+'>'+text+'</text>';
  const path = (d,attrs) => '<path d="'+d+'" '+attrs+'/>';
  const circle = (x,y,r,fill,attrs = '') => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" '+attrs+'/>';
  function arrow(x,y,x2,y2,color = blue,dash = false) {
    const a = Math.atan2(y2-y,x2-x)*180/Math.PI;
    return path('M'+x+' '+y+'L'+x2+' '+y2,'stroke="'+color+'" stroke-width="3" '+(dash ? 'stroke-dasharray="7 6"' : '')) +
      path('M0 0l-11-6v12Z','fill="'+color+'" transform="translate('+x2+' '+y2+') rotate('+a+')"');
  }
  function boat(x,y,a = 0,color = cream,scale = 1) {
    return '<g transform="translate('+x+' '+y+') rotate('+a+') scale('+scale+')">' +
      path('M-25-13Q8-18 25-8L40 0L25 8Q8 18-25 13Z','fill="'+color+'" stroke="'+ink+'" stroke-width="2"') +
      path('M-16-9H8Q19-8 22 0Q19 8 8 9H-16Z','fill="#225366" stroke="'+ink+'" stroke-width="1.5"') +
      path('M-10-6H6M-10 6H6','stroke="#a0ced1" stroke-width="1.3" opacity=".8"') +
      path('M-29-8v16','stroke="'+cream+'" stroke-width="1.4"') + '</g>';
  }
  function sideBoat(x,y) {
    return '<g transform="translate('+x+' '+y+')">'+
      path('M-34-1H39L27 12H-24Z','fill="'+cream+'" stroke="'+ink+'" stroke-width="2"')+
      path('M-18-1v-15H7l12 15','fill="#d7e8d7" stroke="'+ink+'" stroke-width="2"')+
      path('M-12-11H5l5 8h-22Z','fill="#315e6e"')+'</g>';
  }
  function frame(title,contents,height = 314) {
    return '<svg class="water-chart" viewBox="0 0 640 '+height+'" role="img" aria-label="'+title+'">' +
      '<defs><linearGradient id="water-surface" x2="0" y2="1"><stop stop-color="#155970"/><stop offset="1" stop-color="#123748"/></linearGradient>' +
      '<pattern id="water-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#92c4c6" stroke-opacity=".14"/></pattern></defs>' +
      '<rect width="640" height="'+height+'" fill="url(#water-surface)"/><rect width="640" height="'+height+'" fill="url(#water-grid)"/>'+
      contents+'</svg>';
  }
  function bank(y,flip = false) {
    return '<g transform="translate(0 '+y+') '+(flip ? 'scale(1 -1)' : '')+'">' +
      path('M0 0Q124 4 251 18T465 4T640 17V81H0Z','fill="#727d5a" stroke="#d4d7a0" stroke-width="2"') +
      path('M0 21Q124 25 251 39T465 25T640 38M0 33Q124 37 251 51T465 37T640 50','fill="none" stroke="#c1cc93" opacity=".34"')+'</g>';
  }
  const header = (title,description) => '<header><h2>'+title+'</h2><p>'+description+'</p></header>';
  const explain = ([title,body]) => '<div class="atlas-explain" aria-live="polite"><strong>'+title+'</strong><p>'+body+'</p></div>';
  function staticPanel(title,description,render) {
    return () => '<section class="atlas-lab water-panel">'+header(title,description)+render()+'</section>';
  }
  function selection(kind,title,description,options,render) {
    return {
      markup: () => '<section class="atlas-lab water-panel" data-water-model="'+kind+'">'+header(title,description)+
        '<div data-water-graphic>'+render(0)+'</div><div class="atlas-choices" role="group" aria-label="'+title+'">'+
        options.map(([name],i) => '<button class="button" type="button" data-water-step="'+i+'" aria-pressed="'+(i===0)+'">'+name+'</button>').join('')+
        '</div>'+explain(options[0].slice(1))+'</section>',
      render,options,
    };
  }
  const dynamic = {};
  function interactive(kind,title,description,options,render) {
    const model = selection(kind,title,description,options,render);
    dynamic[kind] = model;
    return model.markup;
  }
  const charts = {
    bridge: interactive('bridge','Stejný most, jiná hladina','Modelové rozměry. Sleduj volné místo nad nejvyšším bodem lodi.',
      [['Počáteční stav','3,2 − 2,8 = 0,4 m','Geometrický rozdíl mezi mostem a nejvyšším bodem lodi je 40 cm.'],
       ['Hladina +30 cm','2,9 − 2,8 = 0,1 m','Most zůstal na místě. Z původního rozdílu zbývá 10 cm. Ani jeden výsledek neurčuje bezpečnou rezervu.']],
      i => {
        const surface = i ? 233 : 254;
        return frame('Řez mostem. Stav vody '+(i ? 'o 30 cm vyšší' : 'výchozí')+'.',
          path('M14 70H626V102H14Z M70 102h35v225H70Z M535 102h35v225h-35Z','fill="#b69f7c"') +
          path('M0 '+surface+'H640V314H0Z','fill="#3698a3" opacity=".75"') +
          path('M214 '+(surface-12)+'h172l-17 18H239Z M251 '+(surface-50)+'h76v38h-76Z','fill="'+cream+'" stroke="'+ink+'" stroke-width="2"') +
          path('M288 '+(surface-51)+'v-65','stroke="'+cream+'" stroke-width="3"') +
          arrow(449,surface-1,449,104,blue) + txt(465,(surface+102)/2,i ? '2,9 m' : '3,2 m')+
          arrow(201,surface-1,201,surface-114,gold)+txt(121,surface-64,'2,8 m')+
          txt(33,50,'Spodní hrana mostu')+txt(39,surface-10,'Hladina'));
      }),
    'boat-parts': staticPanel('Pohled shora na malý motorový člun','Boky lodi určuje směr k přídi.',
      () => frame('Příď vpravo, záď vlevo, levý bok nahoře a pravý bok dole.',
        boat(317,156,0,cream,3.8)+txt(278,50,'Levý bok')+txt(270,271,'Pravý bok')+
        txt(471,110,'Příď')+txt(86,106,'Záď')+arrow(508,115,465,151,gold)+arrow(110,115,212,147,gold)+
        arrow(311,58,311,96,blue)+arrow(317,255,317,213,blue))),
    current: interactive('current','Stejně natočený člun, různá stopa','Pohled shora. Žlutá šipka je pohyb člunu vůči vodě, tyrkysová je proud a světlá je stopa vůči břehu.',
      [['Stojatá voda','Příď a stopa míří stejně','V modelu nepůsobí proud ani vítr. Člun se vůči břehu pohybuje přímo napříč.'],
       ['Slabší proud','Stopa se posune po proudu','Člun stále míří napříč. Za stejný čas ho proud posune podél břehu.'],
       ['Silnější proud','Větší posun po proudu','Příčná složka zůstává stejná. V silnějším proudu je skutečná stopa víc vychýlená.']],
      i => frame('Člun míří napříč řekou. Stopa se '+['shoduje se směrem přídě.','stáčí mírně po proudu.','stáčí výrazně po proudu.'][i],
        bank(0,true)+bank(267)+boat(206,221,-90)+
        arrow(206,188,206,93,gold)+txt(44,119,'Vůči vodě')+
        (i ? arrow(207,93,207+i*92,93,blue)+txt(221,76,'Proud')+arrow(213,190,207+i*92,99,cream,true) :
          txt(225,91,'Také stopa vůči břehu'))+
        txt(275,230,'Příď nemění směr'))),
    turn: staticPanel('Příď doleva, záď se vychyluje','Čárkovaný člun ukazuje výchozí polohu. Svislá hrana představuje molo.',
      () => frame('Příď uhýbá od mola, záď vybočuje k molu.',
        '<rect x="510" width="130" height="314" fill="#ae9877"/>'+txt(529,44,'Molo')+
        '<g opacity=".31">'+boat(405,153,-90,cream,2.1)+'</g>'+boat(405,143,-119,cream,2.1)+
        arrow(376,96,337,67,gold)+arrow(405,198,462,213,red)+txt(116,65,'Příď od mola')+txt(178,226,'Záď k molu'))),
    heel: interactive('heel','Přesuň posádku na bok','Přední pohled na stejný trup. Model neudává úhly ani bezpečné zatížení.',
      [['Uprostřed','Hmotnost je zhruba souměrná','Oba boky mají v příkladu podobný volný bok.'],
       ['Vpravo','Pravý bok klesne','Celková hmotnost je stejná. Na zatížené straně se horní okraj boku přiblíží k hladině.']],
      i => frame('Přední pohled na člun. '+(i ? 'Posádka je na pravé straně kresby.' : 'Posádka sedí uprostřed.'),
        '<g transform="rotate('+(i ? 12 : 0)+' 320 195)">'+
        path('M173 147Q179 240 264 260Q320 279 375 260Q461 240 467 147Z','fill="#d9e7da" stroke="'+ink+'" stroke-width="3"')+
        path('M182 155H458','stroke="#6f9fa9" stroke-width="5"')+
        [0,1,2].map(n=>circle((i ? 347 : 270)+n*37,132,13,gold,'stroke="'+ink+'" stroke-width="2"')).join('')+
        '</g>'+path('M0 229H640V314H0Z','fill="#37a0ae" opacity=".64"')+txt(31,219,'Hladina')+
        txt(385,280,i ? 'Méně volného boku' : 'Volný bok'))),
    wake: staticPanel('Vlna pokračuje k molu','Přerušované čáry představují postupující vlnění, nikoli pevně daný tvar nebo výšku vlny.',
      () => frame('Člun jede doprava, jeho vlnění dosáhne k molu a vyvázané lodi.',
        bank(269)+path('M36 237h230v25H36Z','fill="#ad9374"')+boat(216,218,180,cream,1.05)+boat(459,118,0,cream,1.3)+
        path('M428 122Q288 147 155 226M421 114Q285 114 155 62M401 129Q260 164 112 248','fill="none" stroke="'+blue+'" stroke-width="2" stroke-dasharray="8 5"')+
        txt(81,59,'Vlna se šíří do stran')+txt(378,205,'Jedoucí člun'))),
    banks: interactive('banks','Stejné břehy v obou směrech','Referencí pro jméno břehu je pohled po proudu. Obrat lodě jméno břehu nemění.',
      [['Po proudu','Pravý břeh je po pravoboku','Při zobrazeném směru po proudu je pravý břeh ve spodní části výřezu.'],
       ['Proti proudu','Pravý břeh vidíš nalevo','Loď se otočila. Rozhraní pravé a levé strany zůstalo na stejném místě.']],
      i => frame('Pravý břeh dole a levý nahoře. Loď jede '+(i ? 'proti proudu.' : 'po proudu.'),
        bank(61,true)+bank(251)+txt(35,33,'Levý břeh')+txt(35,295,'Pravý břeh')+
        arrow(231,104,436,104,blue)+txt(302,93,'Po proudu')+boat(318,174,i ? 180 : 0,cream,1.7)+
        circle(469,132,10,green)+circle(469,221,10,red))),
    'large-vessel': staticPanel('Co může být skryté před přídí','Rozsah slepého prostoru závisí na konstrukci, nákladu, výhledu a místní situaci.',
      () => frame('Malý člun před přídí velké lodi může zmizet ze zorného pole kormidelníka.',
        path('M171 152L587 96V207Z','fill="#e8b584" opacity=".35" stroke="'+gold+'" stroke-dasharray="8 7"')+
        path('M46 111H275L344 156L275 201H46Z','fill="#d4cead" stroke="'+ink+'" stroke-width="2"')+
        path('M53 119h46v74H53Z','fill="#325c69"')+circle(69,155,8,blue)+boat(470,155,0,cream,.86)+
        txt(31,236,'Kormidelna')+txt(381,74,'Možný slepý prostor')+arrow(121,230,75,170,gold))),
    encounter: interactive('encounter','Tři půdorysy, tři odlišné situace','Zjednodušené situace dvou malých motorových plavidel v českém vnitrozemí.',
      [['Potkání','Plavidla plují proti sobě','V tomto běžném modelu si ponechají levé boky proti sobě, každé má prostor vpravo.'],
       ['Křížení','Zprava přijíždí druhý člun','Žlutý člun má bílý po pravoboku. Uvolní mu dráhu včas.'],
       ['Předjíždění','Rychlejší loď dohání pomalejší','Žlutá musí nejdřív vyhodnotit prostor a rozhled. Světlá šipka ukazuje obvyklé předjetí zleva, je-li bezpečné.']],
      i => frame(['Dvě lodě proti sobě ve dvou stopách.','Dvě protínající se stopy.','Dvě lodě stejným směrem.'][i],
        bank(19,true)+bank(272)+ (i===0 ? boat(190,201,0,gold)+boat(450,111,180)+
          arrow(235,201,399,201,gold)+arrow(404,111,238,111,cream) :
        i===1 ? boat(175,144,0,gold)+boat(372,231,-90)+arrow(220,144,466,144,gold,true)+
          arrow(372,190,372,72,cream)+circle(372,144,11,red) :
          boat(334,175,0)+boat(147,175,0,gold)+path('M191 172Q271 95 450 103','fill="none" stroke="'+cream+'" stroke-width="3"')+
          arrow(449,103,508,108,cream)+arrow(381,175,520,175,blue,true)))),
    lights: staticPanel('Boční světla vidíš jen z jejich sektorů','Kresba vysvětluje barvy bočních světel. Úplná sestava závisí na typu, délce a situaci.',
      () => frame('Zelené světlo je vpravo od přídě, červené vlevo.',
        path('M320 157L455 157A135 135 0 0 0 268 32Z','fill="#fb7770" opacity=".3" stroke="'+red+'"')+
        path('M320 157L455 157A135 135 0 0 1 268 282Z','fill="#79d3a6" opacity=".32" stroke="'+green+'"')+
        boat(311,157,0,cream,2.4)+circle(322,131,9,red)+circle(322,183,9,green)+
        txt(203,70,'Červené · levobok')+txt(207,253,'Zelené · pravobok')+txt(473,159,'Příď vpravo'))),
    dock: interactive('dock','Co s lodí dělá proud a boční vítr','Pohled shora na říční molo. Šipky ukazují modelový snos při vynechání korekce.',
      [['Jen proud','Loď se snáší podél mola','Příď míří proti proudu. Při volném snosu se loď vůči břehu posunuje po proudu.'],
       ['Vítr k molu','Přibývá snos k molu','Loď se může dotknout mola dřív, než chceš. Připrav odrazníky a ponech si prostor k přerušení.'],
       ['Vítr od mola','Přibývá snos od mola','Mezera se může otevřít. Pokud posádka bezpečně nedosáhne na břeh, manévr přeruš.']],
      i => frame(['Proud nese loď podél mola.','Proud a vítr tlačí loď šikmo k molu.','Proud a vítr tlačí loď šikmo od mola.'][i],
        bank(267)+path('M140 230h352v26H140Z','fill="#a88d66" stroke="#f0d7a1" stroke-width="2"')+
        path('M159 231v24m22-24v24m22-24v24m22-24v24m22-24v24m22-24v24m22-24v24m22-24v24m22-24v24m22-24v24m22-24v24m22-24v24m22-24v24m22-24v24m22-24v24','stroke="#5c5547" opacity=".56"')+
        txt(262,294,'Molo')+boat(272,165,180,cream,1.3)+arrow(77,67,216,67,blue)+txt(94,52,'Proud')+
        (i ? arrow(429,i===1 ? 93 : 202,429,i===1 ? 171 : 123,gold)+txt(449,144,'Vítr') : '')+
        arrow(323,166,455,i===1 ? 217 : i===2 ? 103 : 165,cream,true)+txt(335,84,'Volný snos'))),
    lines: interactive('lines','Zvýrazni jedno vyvazovací lano','Příď je vpravo. Sleduj úhel mezi lanem a hranou mola.',
      [['Příďové lano','Drží polohu přídě','V modelu vede od přední části lodi k úvazu před přídí.'],
       ['Záďové lano','Drží polohu zádě','Vede od zádě k úvazu směrem za loď.'],
       ['Spring','Omezuje posun podél mola','Přední spring vede od přídě šikmo dozadu. Tento spring omezuje pohyb lodi vpřed.']],
      i => frame('Pohled shora na vyvázanou loď. Zvýrazněné '+['příďové lano.','záďové lano.','šikmé podélné lano.'][i],
        path('M0 217H640V314H0Z','fill="#b09a78"')+txt(35,279,'Molo')+boat(322,142,0,cream,2.1)+
        [[367,162,502,235],[275,162,131,235],[365,162,218,235]].map(([x,y,a,b],idx)=>
          path('M'+x+' '+y+'L'+a+' '+b,'stroke="'+(i===idx ? gold : '#66858b')+'" stroke-width="'+(i===idx ? 5 : 2)+'"')+
          circle(a,b,7,'#213d47')).join('')+txt(456,65,'Příď vpravo'))),
    lock: interactive('lock','Od čekání po vyplutí','Boční řez komorou. Model začíná na nižší hladině vlevo a postupuje výš doprava.',
      [['Čekání','Vjezd se připravuje','Červená se zelenou v tomto příkladu znamenají ještě vyčkat.'],
       ['Vplutí','Zelená umožňuje vjezd','Při vplutí se řiď signálem a pokyny obsluhy.'],
       ['Plnění','Loď stoupá s hladinou','Lana upravuj podle měnící se výšky a způsobu vyvázání.'],
       ['Vyplutí','Hladiny jsou srovnané','Vyplouváš až na příslušný signál nebo podle pokynů obsluhy.']],
      i => {
        const surface = i < 2 ? 219 : i === 2 ? 162 : 102;
        return frame('Řez plavební komorou. Fáze: '+['čekání','vplutí','zvyšování hladiny','vyplutí'][i]+'.',
          path('M0 219H155V314H0Z M155 '+surface+'H480V314H155Z M480 102H640V314H480Z','fill="#54a6aa" fill-opacity=".72"')+
          path('M0 278H638V314H0Z','fill="#ab9473"')+
          (i!==1 ? path('M148 86h15v191h-15Z','fill="#a6aeb0" stroke="'+ink+'"') : '')+
          (i!==3 ? path('M472 64h16v210h-16Z','fill="#a6aeb0" stroke="'+ink+'"') : '')+
          sideBoat([73,277,286,554][i],(i===0?219:surface)-6)+
          (i===0 ? circle(127,74,9,red)+circle(127,94,9,green) :
            i===1 ? circle(127,83,10,green) : i===3 ? circle(493,71,10,green) : arrow(370,198,370,139,blue))+
          txt(13,259,'Dolní hladina')+txt(241,51,'Plavební komora')+txt(496,132,'Horní hladina'));
      }),
    anchor: staticPanel('Loď změní polohu kolem kotvy','Čárkovaný kruh ukazuje, kam se může vyvázaný člun při změně větru otočit. Velikost je modelová.',
      () => frame('Loď může kolem bodu kotvy obsáhnout široký prostor.',
        circle(321,149,113,'none','stroke="'+gold+'" stroke-dasharray="8 6" stroke-width="2"')+
        path('M321 141v24m-12-9q12 20 24 0','stroke="'+cream+'" stroke-width="3" fill="none"')+
        path('M321 149L436 149M321 149L248 235','stroke="'+blue+'" stroke-width="2" stroke-dasharray="5 6"')+
        boat(441,149,180,cream,.93)+boat(242,240,-53,'#a9d0d1',.9)+txt(236,120,'Kotva')+
        path('M486 222q58-45 154-26v118H475Z','fill="#85916b"')+txt(493,252,'Mělčina'))),
    mob: staticPanel('Poloha pádu a poloha člověka se mohou rozejít','Jeden člen posádky sleduje člověka. Poloha uložená v navigaci zůstává na místě pádu.',
      () => frame('Proud posunul člověka po proudu od místa prvního pádu.',
        boat(180,198,24,cream,1.15)+arrow(79,66,201,66,blue)+txt(79,50,'Proud')+
        path('M214 189L432 133','stroke="'+gold+'" stroke-width="2" stroke-dasharray="5 6"')+
        circle(288,133,14,'none','stroke="'+blue+'" stroke-width="3"')+circle(444,130,13,red)+
        path('M440 147l-8 12m17-12 9 10','stroke="'+red+'" stroke-width="4"')+
        txt(207,104,'Místo pádu')+txt(399,104,'Osoba teď')+txt(334,229,'Stálý vizuální kontakt'))),
    'sail-points': interactive('sail-points','Změň kurz vzhledem k větru','Vítr fouká shora. Zóna u osy větru představuje prostor, kam běžná plachetnice přímo nezamíří pod účinně nastavenými plachtami.',
      [['Ostře proti větru','Šikmo k větru','Loď může získávat vzdálenost proti větru. Na cíl přímo proti větru se dostane střídáním stran.'],
       ['Boční vítr','Příď míří kolmo ke směru větru','Loď pluje napříč směrem proudění. Skutečné nastavení plachet záleží na zdánlivém větru.'],
       ['Zadní vítr','Vítr přichází zezadu','Pozor na změny směru a nechtěnou halzu. V kresbě je loď natočená po směru větru.']],
      i => frame(['Plachetnice míří šikmo vzhůru doprava.','Plachetnice míří doprava.','Plachetnice míří dolů, po směru větru.'][i],
        path('M321 177L237 57A145 145 0 0 1 404 57Z','fill="#eab984" opacity=".34" stroke="'+gold+'" stroke-dasharray="8 6"')+
        circle(321,177,116,'none','stroke="#b8dde3" stroke-opacity=".5" stroke-dasharray="5 6"')+
        arrow(105,43,105,131,blue)+txt(33,32,'Vítr shora')+
        txt(433,66,'Zóna přímo do větru')+
        boat(321,177,[-49,0,90][i],cream,1.36)+arrow(329,180,[437,487,321][i],[76,180,288][i],gold,true))),
    tack: interactive('tack','Který konec přechází přes vítr?','Osa větru je uprostřed. Šipky schematicky ukazují změnu natočení přídě.',
      [['Obrat','Příď přes osu větru','Při obratu proti větru projde nejdřív příď směrem, odkud fouká.'],
       ['Halza','Záď přes osu větru','Při obratu po větru projde přes osu záď. Ráhno změní stranu.']],
      i => frame(i ? 'Halza: loď přechází přes osu větru zádí.' : 'Obrat proti větru: loď přechází přes osu přídí.',
        arrow(321,33,321,103,blue)+txt(341,61,'Vítr')+path('M321 109V286','stroke="'+blue+'" stroke-width="2" stroke-dasharray="6 6"')+
        boat(177,181,i ? 45 : -45,cream,1.45)+boat(456,181,i ? 132 : -132,gold,1.45)+
        path(i ? 'M245 190Q322 263 396 190' : 'M245 158Q321 99 396 158','fill="none" stroke="'+gold+'" stroke-width="3" stroke-dasharray="6 5"')+
        txt(267,i ? 247 : 127,i ? 'Přechází záď' : 'Přechází příď')+txt(49,275,'Poloha před obratem')+txt(430,275,'Po obratu'))),
    depth: interactive('depth','Mapa, hladina a kýl','Všechny modelové údaje vycházejí ze stejné mapové nuly.',
      [['Hladina +0,7 m','Modelová hloubka 3,1 m','Mapovaných 2,4 m plus 0,7 m vody nad mapovou nulou. Hrubý rozdíl pod kýlem je 1,8 m.'],
       ['Hladina na nule','Modelová hloubka 2,4 m','Dno se v příkladu nezměnilo. Při ponoru 1,3 m je hrubý rozdíl pod kýlem 1,1 m.']],
      i => {
        const surface = i ? 126 : 83;
        return frame(i ? 'Hladina je na mapové nule.' : 'Hladina je 0,7 m nad mapovou nulou.',
          path('M0 '+surface+'H640V278H0Z','fill="#3992a0" opacity=".68"')+
          path('M0 126H640','stroke="'+cream+'" stroke-dasharray="6 6" opacity=".75"')+
          path('M0 286Q152 274 314 283T640 276V314H0Z','fill="#b39a69"')+
          path('M191 '+(surface-19)+'h216l-38 53H233Z M271 '+(surface+33)+'h16v35h-16Z','fill="'+cream+'" stroke="'+ink+'" stroke-width="2"')+
          arrow(166,surface,166,surface+67,gold)+txt(34,surface+34,'Ponor 1,3 m')+
          arrow(516,surface,516,276,blue)+txt(528,191,i ? '2,4 m' : '3,1 m')+
          txt(35,116,'Mapová nula')+txt(32,272,'Dno'));
      }),
    iala: interactive('iala','Námořní značky IALA v regionu A','Vyber laterální nebo severní kardinální značení. Schéma představuje barvy a tvary za dne.',
      [['Laterální značky','V konvenčním směru vlevo červená','Pravá strana je zelená. Skutečný konvenční směr čti v mapě.'],
       ['Severní kardinální','Bezpečnější voda je severně od značky','Oba černé hroty míří vzhůru. Barvy těla jsou černá nahoře, žlutá dole.']],
      i => frame(i ? 'Severní kardinální značka: dvě špičky vzhůru, černá nad žlutou.' : 'IALA region A: červená válcová vlevo, zelená kuželová vpravo.',
        i ? arrow(321,141,321,44,blue)+txt(338,61,'Sever')+
          path('M304 147l18-26 18 26Z M304 174l18-26 18 26Z M306 176H337V216H306Z','fill="#151e21" stroke="#f0ea9e" stroke-width="1"')+
          path('M306 216H337V249H306Z','fill="#ffe47b"')+txt(378,220,'Značka') :
          arrow(321,253,321,58,blue)+txt(345,71,'Konvenční směr')+
          path('M122 143h44v73h-44Z','fill="#e85e63" stroke="'+cream+'" stroke-width="2"')+
          path('M466 215L488 141L510 215Z','fill="#5ab88c" stroke="'+cream+'" stroke-width="2"')+
          txt(62,254,'Levá strana')+txt(442,254,'Pravá strana'))),
    bearing: staticPanel('Stejný směr, menší vzdálenost','Náměr je směr, pod kterým vidíš druhé plavidlo. V obrázku jsou tři předchozí polohy na stejné přímce od pozorovatele.',
      () => frame('Druhá loď se přibližuje po téměř neměnném náměru.',
        boat(144,224,-31,gold,1.2)+path('M168 213L564 71','fill="none" stroke="'+blue+'" stroke-width="2" stroke-dasharray="6 6"')+
        boat(533,82,160,'#85a8ae',.84)+boat(423,120,160,'#b3d2d3',.84)+boat(309,162,160,cream,.84)+
        txt(504,50,'Dříve')+txt(291,120,'Teď')+txt(82,274,'Pozorovatel')+txt(397,234,'Neměnný náměr'))),
  };
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-water-step]');
    if (!button) return;
    const pane = button.closest('[data-water-model]');
    const index = Number(button.dataset.waterStep);
    const model = dynamic[pane.dataset.waterModel];
    for (const option of pane.querySelectorAll('[data-water-step]')) {
      option.setAttribute('aria-pressed',String(option === button));
    }
    const [,title,body] = model.options[index];
    pane.querySelector('[data-water-graphic]').innerHTML = model.render(index);
    pane.querySelector('.atlas-explain strong').textContent = title;
    pane.querySelector('.atlas-explain p').textContent = body;
  });

  return {render: kind => window.CourseModels.enhance(kind,charts[kind]())};
})();
