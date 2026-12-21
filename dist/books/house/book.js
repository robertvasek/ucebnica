'use strict';

window.HOUSE_BOOK = (() => {
  const sources = {
    small:['MMR · Drobné stavby, aktualizovaná metodika z prosince 2026','https://mmr.gov.cz/cs/ministerstvo/stavebni-pravo/pravo-a-legislativa/novy-stavebni-zakon/metodiky/stavby-podle-noveho-stavebniho-zakona/drobne-stavby-podle-zakona-c-283-2021-sb'],
    selfbuild:['MMR · Úplné znění stavebního zákona a § 159','https://novystavebnizakon.gov.cz/legislativa/uplne-zneni-zakona/'],
    excavate:['e-Sbírka · Nařízení vlády č. 591/2006 Sb., bezpečnost na staveništi','https://e-sbirka.gov.cz/sb/2006/591'],
    sewer:['Pipelife · Uložení venkovního kanalizačního potrubí PVC KG','https://www.pipelife.cz/content/dam/pipelife/czech-republic/ke-stazen%C3%AD/katalogy/kanalizacni_systemy/Kanaliza%C4%8Dn%C3%AD%20syst%C3%A9m%20PVC%20KG.pdf#page=6'],
    concrete:['Beton.cz · Návod na použití transportbetonu','https://www.beton.cz/files/uploads/Navod-na-pouziti-betonu.pdf'],
    masonry:['Wienerberger · Podklad pro provádění zdiva Porotherm','https://www.wienerberger.cz/content/dam/wienerberger/czech-republic/marketing/documents-magazines/instructions-guidelines/CZ_Podklad_pro_provadeni.pdf#page=35'],
    metalroof:['DEKMETAL · Plechová krytina a návazné vrstvy','https://dekmetal.cz/plechove-strechy/linedek/linedek-montazny-navod/'],
    roofing:['BMI Bramac · Skladba šikmé střechy a doplňková hydroizolace','https://www.bmigroup.com/cz/bmi-bramac/o-znacce-bmi-bramac/poradna/konstrukce-sikme-strechy-a-skladba-stresniho-plaste/'],
    windowcz:['ČKLOP · Zabudování okna podle ČSN 74 6077','https://www.cklop.cz/clanek/364-cz-zabudovani-okna-podle-zasad-csn-74-6077'],
    etics:['Cech pro zateplování budov · Komentované kontrolní listy ETICS','https://www.czb.cz/wp-content/uploads/Kontroln%C3%AD-listy-ETICS-1.pdf'],
    heating:['REHAU · Technické informace k plošnému vytápění a chlazení','https://www.rehau.com/downloads/752370/plosne-vytapeni-chlazeni.pdf'],
    drywall:['Rigips · Sádrokartonové příčky a dělicí stěny','https://www.rigips.cz/clanky/pricky-a-delici-steny/'],
    bath:['Weber · Izolace koupelen a sprchových koutů','https://www.cz.weber/lepidla-na-obklady-dlazby-sparovaci-hmoty/jak-spravne-izolovat-koupelny-sprchove-kouty-v-bytech'],
    screed:['Cemix · Technické podklady konkrétního anhydritového potěru a měření vlhkosti','https://www.cemix.cz/cs/p/5200-Potery/5290-ANHYDRITOVY-POTER'],
    living:['IKEA · Funkční uspořádání malého obýváku','https://www.ikea.com/cz/cs/rooms/living-room/how-to/napady-jak-zaridit-velmi-maly-obyvaci-pokoj-a-maximalne-vyuzit-dostupny-prostor-pub655da950/'],
    lighting:['IKEA · Celkové, pracovní a náladové osvětlení','https://www.ikea.com/cz/cs/rooms/living-room/how-to/to-nejlepsi-mozne-vyuziti-osvetleni-v-obyvacim-pokoji-pub75352e80/'],
    kitchen:['IKEA · Příprava a plánování kuchyně','https://www.ikea.com/cz/cs/rooms/kitchen/'],
    dining:['IKEA · Plánování prostoru jídelny','https://www.ikea.com/cz/cs/rooms/dining/how-to/jak-naplanovat-prostor-vasi-jidelny-pub85dbbcb0/'],
    kitchenlight:['IKEA · Pracovní a celkové světlo v kuchyni','https://www.ikea.com/cz/cs/rooms/kitchen/how-to/jak-nastavit-osvetleni-kuchyne-pubc94e8510/'],
    law:['e-Sbírka · Stavební zákon č. 283/2021 Sb.','https://e-sbirka.gov.cz/sb/2021/283'],
    amendment:['e-Sbírka · Novela č. 215/2026 Sb. a přechodná ustanovení','https://e-sbirka.gov.cz/sb/2026/215'],
    design:['e-Sbírka · Vyhláška č. 131/2024 Sb., dokumentace staveb','https://e-sbirka.gov.cz/sb/2024/131'],
    building:['e-Sbírka · Vyhláška č. 146/2024 Sb., požadavky na výstavbu','https://e-sbirka.gov.cz/sb/2024/146'],
    permit:['MMR · Portál stavebníka','https://www.mmr.gov.cz/cs/ministerstvo/stavebni-pravo/digitalizace-stavebniho-rizeni-v-cr/informacni-systemy/portal-stavebnika'],
    approval:['Portál veřejné správy · Kolaudační rozhodnutí','https://portal.gov.cz/sluzby-vs/vydani-kolaudacniho-rozhodnuti-S47217'],
    cadastre:['ČÚZK · Údaje z katastru nemovitostí','https://cuzk.gov.cz/Katastr-nemovitosti/Poskytovani-udaju-z-KN/Poskytovani-udaju-z-KN.aspx'],
    water:['e-Sbírka · Vodní zákon č. 254/2001 Sb.','https://e-sbirka.gov.cz/sb/2001/254'],
    radon:['SÚJB · Radonový index pozemku a radon ve stavbách','https://sujb.gov.cz/radiacni-ochrana/prirodni-zdroje-ionizujiciho-zareni/radonovy-index-pozemku-a-radon-ve-stavbach'],
    heat:['U.S. DOE · Přenos tepla obálkou domu','https://bsesc.energy.gov/energy-basics/building-envelope-building-science-intro-heat-flow'],
    insulation:['U.S. DOE · Tepelná izolace a tepelný odpor','https://www.energy.gov/energysaver/insulation'],
    bridge:['Passive House Institute · Princip výpočtu tepelných mostů','https://passipedia.org/basics/building_physics_-_basics/thermal_bridges/tbcalculation/basic_principle_for_calculating_thermal_bridges'],
    flow:['U.S. DOE · Pohyb vlhkosti v obálce stavby','https://bsesc.energy.gov/energy-basics/building-enclosure-building-science-intro-moisture-flow'],
    capillary:['U.S. DOE · Přerušení kapilárního vzlínání pod deskou','https://bsesc.energy.gov/energy-basics/capillary-break-beneath-slab'],
    rain:['Building Science Corporation · Odvod vody v obálce','https://buildingscience.com/documents/digests/bsd-105-understanding-drainage-planes'],
    wet:['EPA · Vlhkost při návrhu, stavbě a údržbě','https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100HF07.TXT'],
    mold:['EPA · Vlhkost, kondenzace a plísně','https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home'],
    dew:['National Weather Service · Vztah rosného bodu a relativní vlhkosti','https://www.weather.gov/media/key/Climate/MM2022_CRA.pdf#page=1'],
    windows:['U.S. DOE · Energetické parametry oken','https://www.energy.gov/energysaver/energy-performance-ratings-windows-doors-and-skylights'],
    opening:['U.S. DOE · Vzduchotěsnost kolem otvorů','https://bsesc.energy.gov/energy-basics/rough-opening-flashing-air-sealing'],
    shade:['U.S. DOE · Stínění oken','https://www.energy.gov/energysaver/energy-efficient-window-coverings'],
    blower:['U.S. DOE · Tlaková zkouška budov','https://www.energy.gov/energysaver/blower-door-tests'],
    vent:['U.S. DOE · Větrání celého domu','https://www.energy.gov/energysaver/whole-house-ventilation'],
    ducts:['U.S. DOE · Vyvážené větrání a vedení vzduchu','https://bsesc.energy.gov/energy-basics/hvac-whole-house-ventilation-0'],
    recovery:['U.S. DOE · Teplotní účinnost zpětného získávání tepla','https://www.energy.gov/sites/default/files/2021-06/field-validation-smart-energy-recovery.pdf#page=45'],
    pump:['U.S. DOE · Tepelná čerpadla vzduch–vzduch a vzduch–voda','https://www.energy.gov/energysaver/air-source-heat-pumps'],
    penb:['MPO · Průkaz energetické náročnosti budovy','https://mpo.gov.cz/cz/energetika/uspory-energie/uspory-v-praxi/prukazy-energeticke-narocnosti-budov/prukaz-energeticke-narocnosti-budovy--277417/'],
    scheduling:['NASA · Technické plánování a kritická cesta','https://www.nasa.gov/reference/6-1-technical-planning/'],
    electrical:['e-Sbírka · Nařízení vlády č. 190/2022 Sb., vyhrazená elektrická zařízení','https://e-sbirka.gov.cz/sb/2022/190'],
  };
  const sections = ['Než začne stavba', 'Výkopy a základy', 'Zdivo, strop a střecha', 'Okna a zateplení', 'Rozvody a dokončování', 'Převzetí domu', 'Zařizování pokojů', 'Přílohy'];
  const lessons = [];
  const quiz = [];
  function cite(keys) {
    return keys.split(' ').map(key => {
      const [label,url] = sources[key];
      return {label,url};
    });
  }
  function page(id,title,intro,body,reference,keys,check,figure = {}) {
    const [question,correct,wrongA,wrongB,answer] = check;
    lessons.push({id,title,intro,body,citation:reference,sources:cite(keys),question,answer,...figure});
    quiz.push({id:'house-'+id,text:question,options:[correct,wrongA,wrongB],correct:[0],explanation:answer});
  }
  const lab = interactive => ({interactive});
  const photo = (name,photoAlt,caption) => ({photo:'house/'+name+'.webp',photoAlt,caption});
  const notes = (...example) => ({example});
  const build = (step,extra={}) => ({interactive:'build',visualState:{step},...extra});
  const room = (room,layout=0,light=0) => ({interactive:'room',visualState:{room,layout,light}});

  const stages = [
    {name:'Vytyčený dům',lesson:'vytyceni-domu',work:'Na terénu se vyznačuje obvod domu. Ověřuje se poloha vůči hranicím, přístup a napojení.',gate:'Vytyčení, sítě a výšková reference jsou připravené před příjezdem techniky.'},
    {name:'Skrývka a výkopy',lesson:'vytyceni-a-vykop',work:'Po sejmutí ornice se odkopou jen místa, kde budou pásy. Střed modelu je dočasně přístupný pro další práce.',gate:'Podloží a výšky se přebírají po odkrytí a před betonáží.'},
    {name:'Betonové pásy',lesson:'zaklady',work:'Pásy přenášejí tíhu od nosných linií do podloží. Nad nimi se připraví tvárnice nebo monolitické zdivo spodní stavby podle projektu.',gate:'Rozměry, případná výztuž, uložení a prostupy jsou ověřené před zakrytím.'},
    {name:'Trubky pod deskou',lesson:'prostupy-pod-deskou',work:'Přibývá ležatá kanalizace v loži, vývody a chráničky pro další profese.',gate:'Před obsypem se ověří spády, uložení a zkoušky a zaměří skutečné vývody.'},
    {name:'Podklad a výztuž před betonáží',lesson:'betonaz-desky',work:'Pásy už drží spodní stavbu. Uvnitř je zhutněný podklad, bednění a ocel na distančních podložkách.',gate:'Odpovědná osoba přebírá výztuž, podklad, bednění a prostupy před příjezdem směsi.'},
    {name:'Vybetonovaná deska',lesson:'ulozeni-betonu',work:'Čerstvý beton se uloží, zhutní a srovná. Vývody zůstávají na místech určených projektem.',gate:'Beton je ošetřovaný a splní podmínky pro bezpečné navázání prací.'},
    {name:'Izolační rovina',lesson:'hydroizolace-desky',work:'Přibývá vodotěsná a podle návrhu protiradonová rovina s napojením u okrajů a kolem vývodů.',gate:'Spoje, prostupy a případné opravy se dokumentují před zakrytím.'},
    {name:'První řady zdiva',lesson:'prvni-rada-zdiva',work:'Po založení první řady rostou keramické bloky s vazbou spár. Už se rýsují budoucí místnosti.',gate:'Rohy, výška a otvory sedí proti půdorysu a řezu.'},
    {name:'Stěny, věnec a strop',lesson:'zdivo-a-strop',work:'Nad otvory jsou překlady. Železobetonový strop a projektovaný věnec propojují nosné prvky.',gate:'Staticky důležité detaily, podpory a prostupy jsou převzaté před zakrytím.'},
    {name:'Krov a střešní plášť',lesson:'strecha',work:'Sedlová střecha dostává krokve, doplňkovou hydroizolaci, kontralatě, latě a tašky. Část střechy je v modelu odříznutá.',gate:'Kontrolují se kotvy, větrané detaily a odvod vody až po okap.'},
    {name:'Osazená okna',lesson:'okno-a-napojeni',work:'Do připravených otvorů přibyly rámy a zasklení. Na domě je pořád vidět keramické zdivo a styky kolem oken.',gate:'Podložení, kotvení a uzávěry spáry se ověřují dřív, než je zakryje ostění a fasáda.'},
    {name:'Zateplená obálka',lesson:'skladba-steny',work:'Na zdivo se přidává fasádní izolace. U soklu, věnce a rámů navazuje na sousední konstrukce.',gate:'Před omítkou se ověřují spoje, rohy, kotvení i napojení u otvorů.'},
    {name:'Otevřené rozvody',lesson:'elektrika-a-koordinace',work:'Voda, odpady, elektro a větrání mají rozvržené trasy. Spoje a prostupy jsou přístupné.',gate:'Před zaklopením jsou hotové předepsané zkoušky a záznam skutečných tras.'},
    {name:'Příčky, podhled a omítky',lesson:'pricky-a-omitky',work:'Po kontrole instalací se uzavírají dutiny, omítá zdivo a v pokojích jsou vidět nenosné příčky.',gate:'Výztuhy, rozvody a napojení příček se zkontrolovaly ještě před zaklopením.'},
    {name:'Topné okruhy před zalitím',lesson:'podlahove-topeni',work:'Na podlahové izolaci přibyly okruhy s rozdělovačem. Betonovou desku od trubek dělí další vrstvy podlahy.',gate:'Tlaková zkouška, okruhy a trasy se dokumentují před položením potěru.'},
    {name:'Potěr a vysychání',lesson:'vysychani',work:'Trubky jsou uvnitř potěru. Podlaha je zatím bez nášlapné vrstvy, aby se mohl ověřit stav podkladu.',gate:'Před pokládkou se ověřují požadavky konkrétní krytiny na stav a vlhkost podkladu.'},
    {name:'Hydroizolace v koupelně',lesson:'koupelna-pod-obkladem',work:'V koupelně přibyly izolace pod dlažbu, napojení odtoku a systémové těsnění v koutech.',gate:'Vrstva, pásky a manžety se kontrolují ještě před položením obkladu a dlažby.'},
    {name:'Hotové podlahy a dveře',lesson:'podlahy-a-dvere',work:'Po převzetí podkladu se klade dřevo a dlažba. Dveře a prahy se osazují vůči hotovým výškám.',gate:'Porovnají se návaznosti krytin, dveří a schodu. Předepsané pohybové spáry zůstávají funkční.'},
    {name:'Dokončený sokl a terén',lesson:'teren-a-sokl',work:'Přibývá chodník a skutečné výšky terénu. Svod převádí vodu do navrženého odvodu.',gate:'Zkontroluje se odtok u prahů a soklu a přístup k revizním prvkům.'},
    {name:'Dům připravený k převzetí',lesson:'predani-a-kolaudace',work:'Dokončují se zkoušky a regulace techniky. V řezu je vidět dokončená stavba před nastěhováním.',gate:'Před užíváním se vyřeší potřeba příslušného rozhodnutí, vady a předání dokladů.'},
    {name:'Vybavení po nastěhování',lesson:'dispozice-interieru',work:'Po předání přichází nábytek. V obýváku se zkouší průchod, sezení a světlo.',gate:'Vyzkoušej nábytek v běžném provozu a zkontroluj osvětlení ráno i večer.'},
  ];

  page('plan-stavby','Než se začne stavět',
    'Nejdřív si ujasni, jak chceš v domě bydlet, co se vejde na pozemek a kdo stavbu povede. První fyzický krok přijde až po přípravě a vytyčení.',
    ['Sepiš potřeby domácnosti, rozpočet s rezervou a požadovaný rozsah práce. Do zadání patří třeba místnost v přízemí, možnost pozdější změny dispozice nebo místo, kudy půjde technika a sítě. Projektant pak prověří, co reálně umožní pozemek.',
     'V knize postupně postavíme jeden zděný dům bez suterénu. Má základové pásy, desku na terénu, keramické stěny, sedlovou střechu a teplovodní podlahové vytápění. U každého kroku uvidíš stav, do kterého jsme při čtení došli, a co zkontrolovat před další prací.',
     'V našem příkladu jsou kroky seřazené pro čtení. Na stavbě se některé práce časově překrývají, ale každá potřebuje převzít připravený podklad. Pro rozhovor s firmou nebo stavbyvedoucím máš pracovní list s místem na termín, odpovědnou osobu a doklad.'],
    'Stavební zákon a prováděcí dokumentace pro role a kontroly. EPA, pořadí prací a řízení vlhkosti.',
    'law design wet',
    ['Co má kromě data obsahovat důležitý předávací bod v harmonogramu?','Podmínku, odpovědnost a doklad, že se může pokračovat.','Pouze pořadové číslo týdne.','Jenom jméno dodavatele oken.','Předávací bod spojuje hotový stav, kontrolu a předání další profesi.'],
    {download:['house/plan-stavby.pdf','Stáhnout pracovní plán stavby (PDF)']});

  page('prohlidka-domu','Co je schované za povrchem domu',
    'Představ si stejný dům pětkrát. Jednou sleduješ, kudy nese tíhu. Podruhé tě zajímá déšť, potom teplo, vzduch a nakonec instalace.',
    ['Obálka odděluje vytápěný vnitřek od venkovního prostředí, zeminy a případných nevytápěných prostor. V řezu sleduj její uzavřený obvod. V domě s nevytápěnou půdou může vést stropem přízemí, v domě s obytným podkrovím střechou.',
     'Jedna součást může plnit víc úloh. Stěna přenáší zatížení, obvykle také omezuje únik tepla a společně s navazujícími detaily pomáhá chránit před deštěm. Na každou úlohu se dívej samostatně. V místě okna nebo prostupu se materiál změní, funkce však musí pokračovat.',
     'V průvodci používáme modelový český rodinný dům bez suterénu s obytným podkrovím. Otoč si ho a vyber systém. Číslem pod modelem přiblížíš místo v konstrukci. Prosvícením si zobrazíš i vedení za povrchem. Model je výukový, skutečné dimenze, skladby a provedení řeší projekt pro konkrétní místo.'],
    'U.S. DOE, přenos tepla a vlhkosti obálkou; příloha k vyhlášce o dokumentaci staveb pro konkrétní výkresy.',
    'heat flow design',
    ['Kde vede tepelná obálka nad nevytápěnou půdou, když je izolace v nejvyšším stropu?','Po stropu mezi vytápěnými místnostmi a půdou.','Vždy po vnější krytině střechy.','Pouze po vnějším líci fasády.','Tepelná hranice sleduje vytápěný objem. Pokud je půda mimo něj, prochází nejvyšším stropem.'],
    lab('systems'));

  page('pudorys-a-rez','Jeden dům, půdorys a dva odlišné pohledy',
    'Půdorys je vodorovný řez. Ukáže uspořádání na podlaží. Svislý řez podél označené linie ukáže výšky a návaznosti.',
    ['Nejdřív se podívej po řezové čáře A–A a jejích šipkách. Říkají, kudy prochází rovina řezu a ze které strany se díváš. Silněji kreslené části zpravidla označují konstrukce, které řez protíná. Další obrysy mohou být až v pohledu za nimi.',
     'Výška ±0,000 se v příkladu vztahuje k dokončené podlaze přízemí. Když porovnáváš kóty, vyhledej, zda platí k hotovému povrchu nebo k nosné konstrukci. To umí změnit výšku prahu i prostor pro podlahové vrstvy.',
     'Ve schématu přepni podlaží a sleduj, která stěna, schodiště nebo instalační prostor leží nad stejným místem. Koordinaci je levnější udělat na dvou výkresech než po betonáži.'],
    'Vyhláška o dokumentaci staveb, výkresová část pro pozemní stavby.',
    'design law',
    ['Na kterém výkresu nejlíp ověříš výškový rozdíl mezi podlahou přízemí a podlahou podkroví?','Ve svislém řezu procházejícím oběma podlažími.','Pouze v půdorysu přízemí.','Výhradně v mapě katastru.','Svislý řez ukazuje výšky ve stejné referenci. Půdorys ukazuje především dispozici podlaží.'],
    lab('plans'));

  page('pozemek','První výkres začíná mimo dům',
    'Než vybereš půdorys, projdi si pozemek. Důležité jsou přístup, terén, sítě a pravidla místa.',
    ['V katastru ověř parcelu a práva, která mohou mít vliv na stavbu. U obce nebo stavebního úřadu ověř platnou územně plánovací dokumentaci a místní podmínky. Vyznač si právně zajištěný přístup i prostor pro samotnou stavbu.',
     'Vyjádření k sítím řeší s jejich správci projektant nebo stavebník podle dohody. Orientační mapa nenahrazuje vytyčení před výkopy. Podklad pro založení vychází z průzkumu podloží, vody a historie místa.',
     'Pozoruj, kam teče voda po dešti, kudy se dostane technika a co sousední stavba stíní. Jednoduchá dispozice na papíře může vyžadovat složité opěrné konstrukce, pokud ji zasadíš do svahu bez přípravy.'],
    'ČÚZK, poskytování údajů z katastru; stavební zákon a Portál stavebníka.',
    'cadastre law permit',
    ['Stačí k bezpečnému výkopu čára sítě v obecné mapě?','Ne, ověřím podklady správce a potřebné vytyčení.','Ano, každá mapa garantuje centimetrovou přesnost.','Ano, pokud výkop povede jen na vlastní parcele.','Mapa pomáhá s orientací. Přesná poloha a podmínky práce se ověřují se správci a podle podkladů pro konkrétní staveniště.'],
    notes(['Ověřit na mapě','Parcela, orientace, přístup, širší vztahy.'],['Ověřit na místě','Terén, voda, příjezd, okolní stavby.'],['Před návrhem','Územní podmínky, správci sítí a průzkumy.']));

  page('projekt-a-urad','Povolení a výkres pro stavbu mají jiný úkol',
    'Modelový případ je nový běžný rodinný dům v Česku. Podmínky konkrétního záměru ověř podle účinného znění a s projektantem nebo stavebním úřadem.',
    ['Před podáním projdi požadavky území, doklady k pozemku, sítě a dotčené zájmy. Pro běžný nový rodinný dům řešíš povolení záměru. Žádosti a podklady lze podat prostřednictvím Portálu stavebníka.',
     'Dokumentace pro povolení a dokumentace pro provádění stavby mají různé účely. Pro stavbu jsou zásadní prováděcí detaily: uložení nosníků, spáry, prostupy, osazení oken a křížení rozvodů. Povinný rozsah a výjimky si ověř pro vlastní záměr.',
     'Při dohodě o dodávce si ujasni, kdo odpovídá za odborné vedení a kdo kontroluje práci pro stavebníka. U stavby pro bydlení prováděné svépomocí vyžaduje stavební zákon odborné vedení stavby stavbyvedoucím. Po zahájení eviduj schválené změny a verze výkresů.'],
    'Stavební zákon, zejména § 159 a § 160, povolování záměrů a příloha č. 2; 131/2024 Sb.; novela a přechodná ustanovení.',
    'law amendment design permit',
    ['Proč si ještě před realizací vyžádat detail izolace a prostupů?','Aby měly navazující profese společně ověřené řešení, dokud jde věc změnit na výkrese.','Protože všechny domy používají stejný detail.','Protože detail slouží pouze jako obrázek k inzerátu.','Jednotlivý detail řeší místo, kde se stýká více vrstev, materiálů a odpovědností.'],
    notes(['Povolení','Posouzení a povolení konkrétního záměru.'],['Prováděcí dokumentace','Podklady pro provedení a koordinaci profesí.'],['Změnový list','Co se mění, kdo změnu odsouhlasil a které výkresy platí.']));

  page('svepomoci','Rodinný dům a zahradní dílna svépomocí',
    'Začni účelem. Zahradní sklad na nářadí, vytápěná dílna a malý domek k bydlení mohou zvenku vypadat podobně, ale potřebují jiné technické řešení i posouzení stavebního režimu.',
    ['U modelové nevytápěné dřevěné dílny u stávajícího domu nejdřív prověř umístění a skutečné využití. U jedné z kategorií drobných staveb u domu uvádí MMR od 1. prosince 2026 hranici do 60 m². Tento bod přílohy počítá mimo jiné s výškou do 5 m, odstupem nejméně 2 m od hranic a nejméně polovinou pozemku zázemí stavby schopnou vsakovat. Rozhoduje i počet podlaží, účel a vztah k hlavní stavbě. Prověř územní plán, ochranná pásma, požární odstupy a přístup. Když některá podmínka nesedí, ověř režim se stavebním úřadem ještě před nákupem materiálu.',
     'U rodinného domu prováděného svépomocí zajisti odborné vedení stavby stavbyvedoucím. Stavební dozor je jiná zákonná role. U stavby od firmy může jako kontrola na straně investora pomoci nezávislý technický dozor stavebníka. Ve smlouvě určete, kdo přijde před zakrytím a kdo potvrdí odstranění zjištěných vad.',
     'U dílny dává smysl rozdělit práce podle rizika a vybavení. Nejprve rozhodni o podloží, podlaze, kotvení a ztužení. Rozměry a spoje řeší návrh nebo dokumentace konkrétního stavebního systému. Dobře zvládnutelnou vlastní prací mohou být povrchy, obklad podle odzkoušené skladby, výmalba nebo montáž vybavení. Na síťové elektroinstalaci pracuje odborně způsobilá osoba.'],
    'Stavební zákon § 159 a přílohy č. 1 a 2. Metodika MMR pro drobné stavby aktualizovaná 3. prosince 2026.',
    'law amendment small selfbuild electrical',
    ['Platí hranice 60 m² automaticky pro stavbu k bydlení?','Ne. Rozhoduje skutečný účel a další zákonné podmínky.','Ano, stačí ji nazvat zahradním domkem.','Ano, pokud už na pozemku stojí jiný dům.','Doplňková stavba a stavba pro bydlení mají odlišné podmínky. Zkontroluj režim záměru jako celku.'],
    lab('workshop'));

  page('drevena-dilna','Malá dřevěná dílna od patky po plášť',
    'Modelujeme nevytápěnou dílnu na nářadí vedle hotového domu. Dřevěná konstrukce přibývá ve třech krocích. Způsob založení vychází z podloží, zatížení a toho, jak budeš dílnu používat.',
    ['Lehká rámová dílna v modelu má navržené betonové patky, ocelové kotevní prvky a dřevěný podlahový rošt. Jiným řešením může být navržená deska, například při požadavku na těžké vybavení nebo odolnou podlahu. Pokud má stát na patkách, čti v návrhu, kam se zatížení skutečně přenáší a jak zůstane dřevo oddělené od odstřikující vody a vlhké zeminy.',
     'Běžný rám se skládá ze sloupků, dolního a horního prahu a konstrukčních spojů. Pevnostně tříděné řezivo a vhodné spojovací prostředky vybírá návrh. Kolmo k rámu působí vítr, proto řeš ztužení i kotvení. V modelu je vidět šikmé ztužení. V systému s konstrukční deskou rozhoduje také druh desky, poloha spojů a předepsané připevnění.',
     'Pro nevytápěnou stavbu je zásadní udržet vodu mimo dřevo a umožnit vysychání. Na střeše modelu je lehká plechová krytina s výrobcem určenými sklony a detaily. Provětrávaný dřevěný obklad potřebuje odvětrání a odvod vody. Přechod na vytápěnou dílnu mění požadavky na skladby, tepelné mosty, větrání i posouzení účelu.',
     'Zvol-li stavebnici, předem si vyžádej výkres založení a kotev, deklarované podmínky použití a montážní návod. U vlastního návrhu si nech ověřit založení, nosnou soustavu a kotvy. Vlastní práce si rozděl na přípravu, otevřený rám a plášť. Po každé etapě zkontroluj geometrii a zdokumentuj to, co zmizí.'],
    'Stavební režim podle platného stavebního zákona. Požadavky na stabilitu a ochranu před vlhkostí podle prováděcích předpisů a systému.',
    'small building design excavate metalroof',
    ['Co zajišťuje, aby se dřevěná dílna při větru nedeformovala a neposunula?','Navržené ztužení a ukotvení nosné soustavy.','Samotný nátěr dřeva.','Jen váha plechové krytiny.','Ztužení a kotvení musí fungovat jako součást navržené konstrukce.'],
    {...lab('workshop'),site:['Před zakrytím rámu','Patky, výšky a kotvy odpovídají výkresu a podmínkám pozemku.','Rám je v geometrii a ztužení a spoje jsou převzaté.','Je vyřešen odvod deště a oddělení dřeva od trvale vlhkých ploch.']});

  page('radon','Podloží pouští do domu víc než vodu',
    'Radon je neviditelný radioaktivní plyn. Ze zeminy může do domu pronikat zejména netěsnostmi konstrukcí v kontaktu s podložím.',
    ['Radonová mapa má informační hodnotu pro oblast. Radonový index vlastního stavebního pozemku se zjišťuje měřením v místě. Posuzuje se koncentrace v půdním vzduchu i propustnost zeminy pro plyny.',
     'Projektant z výsledku a koncepce domu vybere vhodná opatření. Závisí také na skladbě, prostupech, případném podlahovém vytápění a podmínkách pod budovou. Kritický je souvislý detail tam, kde z podloží vstupují potrubí.',
     'Před zakrytím si podle projektu nech zkontrolovat spojitost vrstvy a prostupy. Ve stávajícím nebo hotovém domě je informací o skutečné expozici měření radonu ve vnitřním vzduchu.'],
    'SÚJB, radonový index a opatření; SÚRO, měření pozemku.',
    'radon',
    ['Potvrdí barva oblasti na mapě radonový index konkrétní parcely?','Nepotvrdí. Index konkrétního stavebního pozemku se zjišťuje měřením.','Ano, každá parcela v oblasti má stejný index.','Ano, radon zjistíš podle vlhké omítky.','Regionální mapa je orientační. Podmínky pro návrh opatření se určují pro konkrétní pozemek.'],
    lab('ground'));

  page('kontroly-pred-zakrytim','Na stavbě jsou věci na několik hodin vidět naposledy',
    'Prostupy, spoje, vyztužení a skryté rozvody se kontrolují, dokud jsou přístupné. Datum této kontroly domluv předem.',
    ['U každého zakrývaného detailu měj příslušný výkres a dohodnuté kritérium. Zaveď přehled, kdo kontroluje práci, kdy se koná kontrola a jaký bude záznam. Pokud projekt nebo povolení vyžadují zvláštní postup, zahrň ho do harmonogramu.',
     'Rozmysli si, jak fotografii později poznáš. Pomáhá orientační snímek, detail, popis podlaží, poloha a datování. Je-li potřebná zkouška, fotka ji nenahradí.',
     'Když kontrola odhalí závadu, domluv, kdo stanoví nápravu a kdo potvrdí její provedení. Teprve potom má smysl detail překrýt.'],
    'Stavební zákon, povinnosti při provádění; EPA, kontroly a zkoušky během realizace.',
    'law design wet',
    ['Stačí fotka rozvodů k ověření těsnosti?','Ne. Je to záznam polohy a provedení, zkouška ověřuje jinou vlastnost.','Ano, pokud je fotografie dost ostrá.','Ano, ale jen po zakrytí obkladem.','Fotografie a funkční zkouška mají různé účely. Obojí se hodí před zakrytím.'],
    notes(['Před betonáží','Založení a výztuž podle prováděcí dokumentace, prostupy a kontrola odpovědnou osobou.'],
      ['Před izolací a obkladem','Spoje a vrstvy obálky, kritická napojení, dokumentace skutečného provedení.'],
      ['Před zakrytím rozvodů','Trasy a přístup, zkoušky podle projektu, fotodokumentace a potvrzení.']));

  page('navaznosti','Čekání, dodávky a kritická cesta',
    'Harmonogram není jen seznam činností za sebou. Práce se překrývají, ale některé mohou začít až po splnění konkrétní podmínky.',
    ['Začni seznamem návazností. V modelu se nosná stavba opírá o dokončené založení. Střecha potřebuje připravenou nosnou konstrukci. Dokončení podlah čeká na podklady a jejich stav, i když se mezitím mohou dělat jiné činnosti.',
     'Kritická cesta v jednoduchém síťovém plánu je nejdelší sled závislých prací a určuje nejdřívější dokončení. Zpoždění na větvi s rezervou nemusí pohnout s koncem projektu. Zpoždění na kritické cestě ho při stejných ostatních podmínkách posune.',
     'Model nezohledňuje kapacity part, kalendář práce, počasí, nákupní smlouvy ani skutečné časy zrání. Slouží k otázkám pro plánování, například co vyvolá pozdě objednané okno.'],
    'Model síťového plánování s výslovnými návaznostmi; EPA, pořadí dodávek a podmínky mokrých prací.',
    'wet design scheduling',
    ['Kdy zpoždění jedné souběžné činnosti skutečně posune konec modelové stavby?','Když překročí časovou rezervu své větve nebo nastane na kritické cestě.','Pokaždé o stejný počet dnů.','Nikdy, protože práce probíhají souběžně.','Termín určuje nejpozdější z potřebných souběžných větví. Kratší větev může mít určitou rezervu.'],
    lab('schedule'));

  page('vytyceni-domu','Vytyčení polohy a výšky domu',
    'Projekt je připravený. Před příjezdem bagru potřebuje stavba v terénu polohu, výškovou referenci a vyznačené sítě.',
    ['Vytyčení přenese do terénu polohu z dokumentace. V modelu vidíš kolíky a šňůru kolem obrysu domu. Při zemních pracích se používají také odsazené značky, aby šlo obrys a osy obnovit i po sejmutí ornice.',
     'Výškový bod ulož mimo výkop a mimo dráhu techniky. V řezu si ověř, k čemu se vztahuje výška ±0,000. V našem domě označuje dokončenou podlahu přízemí. Od této reference se odvozují potřebné výšky výkopu, desky i dalších vrstev.',
     'Před otevřením výkopu si nech potvrdit vytyčení stavby i dotčených sítí. Zhotovitel musí vědět, co se chrání, kde může jet stroj a kam se uloží ornice.'],
    'Prováděcí dokumentace a bezpečnost zemních prací podle nařízení vlády č. 591/2006 Sb.',
    'design excavate',
    ['Proč výškový bod neleží uvnitř budoucí rýhy?','Aby se zachoval a mohl dál sloužit k měření výšek.','Protože je nutné jej při každém měření přestavět.','Protože jeho úkolem je označit místo pro záhon.','Podle zachovaného bodu lze porovnat dno výkopu i hotovou podlahu se stejnou výškovou referencí.'],
    build(0));

  page('vytyceni-a-vykop','Ornice a výkopy pro základové pásy',
    'Poloha i výšky jsou vytyčené. Teď se oddělí ornice a odkryje místo, kde základové pásy ponesou dům.',
    ['Polohu obvodů a důležitých os přenesou vytyčovací body. Výškový bod si tým ochrání mimo dosah techniky. Číslo ±0,000 na výkresu si spoj s konkrétní nadmořskou výškou a s tím, co v domě označuje. Obvykle jde o dokončenou podlahu přízemí. Před zemními pracemi zajisti ověření a vytyčení sítí.',
     'Ornice se ukládá odděleně, pokud se později využije na zahradě. Pod základy má být podloží určené projektem a ověřené po odkrytí. Rozbahněné dno, odpad v navážce nebo průsak vody jsou důvod přizvat odpovědnou osobu a porovnat stav s průzkumem. Způsob zajištění výkopu určuje odpovědná osoba podle konkrétních podmínek.',
     'Výkop oměř z bezpečného místa s odborníkem. Zaměřuje se poloha, šířka a úroveň základové spáry, tedy plochy, která převezme zatížení. Pokud bagr zajede příliš hluboko, další postup určí projektant. Zasypání libovolnou zeminou může změnit sedání základu.'],
    'Vyhláška o dokumentaci staveb. Nařízení vlády č. 591/2006 Sb., příloha č. 3, zemní práce.',
    'design building excavate',
    ['Co uděláš, když se v základové spáře objeví měkká navážka, která ve zprávě nebyla?','Zaznamenám místo a přizvu stavbyvedoucího a podle potřeby projektanta nebo geotechnika.','Zakryji ji betonem, aby se dno nerozmočilo.','Nasypu do ní ornici a pokračuji.','Odkryté podloží je čas posoudit. Vhodnou nápravu je potřeba navrhnout podle skutečného stavu.'],
    build(1,{site:['Před betonáží základů','Výškový bod je zachovaný a poloha výkopu souhlasí s vytyčením.','Odpovědná osoba převzala základovou spáru po odkrytí a zaznamenala odchylky.','Vyřešilo se zajištění výkopu, voda a bezpečný přístup.']}));

  page('zaklady','Dům dostává betonové pásy',
    'Spára ve výkopech je převzatá. V našem domě se betonují pásy pod nosnými stěnami. Uprostřed zatím zůstává odkrytá zemina pro rozvody a skladbu podlahy.',
    ['Pásy obvykle vedou pod liniovými nosnými prvky a přenášejí jejich zatížení do zeminy. Samostatná podlaha na terénu vedle nich může mít jinou funkci. Nosná základová deska roznáší zatížení přes plošný prvek, pokud je na to navržená.',
     'Návrh potřebuje zatížení, vrstvy zeminy, podzemní vodu, podmínky mrazu a vliv okolních staveb. Nerovnoměrné sedání je důležité i tehdy, když samotná zemina unese průměrné zatížení.',
     'Před betonáží se podle dokumentace kontroluje například podklad, výztuž, uložení, krytí, poloha prostupů a koordinace s odbornými profesemi. Po zakrytí už mnoho z toho nejde ověřit bez zásahu.'],
    'Stavební zákon, mechanická odolnost a stabilita; stavebně konstrukční řešení v dokumentaci.',
    'design building law',
    ['Proč nestačí okopírovat základy ze sousední stavby?','Zatížení, voda a vlastnosti podloží se mohou lišit.','Protože všechny domy mají shodnou únosnost.','Výběr základu závisí jen na půdorysné ploše.','Návrh založení spojuje chování konkrétní konstrukce a podloží, včetně sedání a vody.'],
    build(2,{site:['Před zakrytím základů','Typ založení, podloží a výšková úroveň odpovídají prováděcím podkladům.','Případná výztuž, krytí, potřebné prostupy a uložení jsou převzaté.','Změny oproti průzkumu nebo návrhu byly zaznamenané a vyřešené.']}));

  page('zaklady-varianty','Detail. Pásy a nosná základová deska',
    'Náš dům už má pásy. Tady můžeš srovnat, kudy by se zatížení přenášelo při plošném založení.',
    ['U pásů vede zatížení z nosných stěn do podloží po nosných liniích. Podlahová deska na terénu může plnit samostatnou funkci. Plošná základová deska má v tomto srovnání statickou funkci a rozkládá síly na svou plochu.',
     'Volba vychází z geotechniky, vody, zatížení a očekávaného sedání. Rozměry výukového řezu slouží k porovnání principu.'],
    'Stavebně konstrukční řešení v prováděcí dokumentaci.',
    'design building',
    ['Který prvek přenáší tíhu nosných stěn našeho domu do zeminy?','Základové pásy pod nosnými stěnami.','Podlahová krytina.','Soklová omítka.','Pásy tvoří navrženou nosnou cestu pod stěnami.'],
    lab('foundation'));

  page('prostupy-pod-deskou','Co musí projít pod deskou',
    'Před zalitím podlahové desky jsou vidět potrubí, jeho uložení i vývody. Pozdější přesun kvůli toaletě znamená zásah do hotové konstrukce.',
    ['V našem domě vedou pod deskou větve ležaté splaškové kanalizace. Trubky s těsněnými hrdly a tvarovkami leží v upraveném loži a jsou správně obsypané podle návrhu a montážního návodu. Polohu a výšku určuje trasa i potřebný spád k napojení. Používají se například plastové systémy z PVC-U nebo polypropylenu určené pro uložení v zemi.',
     'Vedle odpadů se řeší prostup vodovodu, chráničky pro elektro a případná další vedení. Chránička je ochranná trubka. Napojení přes hydroizolační nebo protiradonovou rovinu vyžaduje kompatibilní těsnicí detail. Vedení přes nosný základ musí být schválené v projektu.',
     'Vývody zkontroluj proti výkresu kuchyně a koupelny, odměř je od založené stěny a vztáhni k plánované výšce podlahy. Na dokumentaci zachyť směr, výšku i revizi výkresu. Předepsanou zkoušku a převzetí řeš před zakrytím.'],
    'Dokumentace pro provádění stavby a požadavky na ochranu prostupů. Technické podklady výrobce kanalizace pro uložení v zemi.',
    'design building sewer radon',
    ['Je správně, když poloha konce potrubí sedí, ale nikdo neověřil výšku trasy a spád?','Je potřeba ověřit i výšky a spád vůči projektu.','Ano, stačí zkontrolovat je až po zalití.','Ano, odpadní voda je vždy hnaná tlakem.','U gravitační kanalizace poloha na půdorysu sama nestačí. Výšky rozhodují o průtoku i o napojení.'],
    build(3,{site:['Před obsypem a zakrytím','Vývody jsou zaměřené od stěn a od sjednané výškové reference.','Sklon, uložení a napojení jsou převzaté podle projektu a návodu systému.','Jsou zdokumentované skutečné trasy a předepsané zkoušky.']}));

  page('betonaz-desky','Příprava výztuže a bednění desky',
    'Potrubí je uložené a podklad připravený. Beton ještě nepřijel, takže výztuž, vývody a bednění jsou pořád přístupné.',
    ['Navezený materiál musí být vhodný a zhutněný po vrstvách. Kontrolu zhutnění a případné měření určuje projekt. Po uložení rozvodů se připraví bednění, tedy dočasný tvar desky, a projektovaná výztuž. Může jí být svařovaná ocelová síť, pruty nebo jejich kombinace. Distanční podložky drží ocel v předepsané výšce. Krytí je tloušťka betonu mezi ocelí a nejbližším povrchem konstrukce.',
     'Před příjezdem směsi nechej zkontrolovat podložky, polohu a přesahy výztuže, výstupy potrubí a výšky bednění. Přesná kritéria určuje výkres. Připrav také způsob uložení a následného ošetřování podle plánovaného počasí a použité směsi.'],
    'Prováděcí dokumentace a technické podklady pro ukládání a ošetřování betonu.',
    'design concrete excavate',
    ['Na co jsou podložky pod ocelovou výztuží?','Udržují polohu výztuže a předepsané krytí betonem.','Nahrazují zhutnění podkladu.','Slouží jen k označení směru lití.','Výztuž musí zůstat ve výšce navržené statikem i při ukládání betonu.'],
    build(4,{site:['Před příjezdem betonu','Výztuž, její podepření, přesahy, krytí a ochranu prostupů převzala odpovědná osoba podle výkresu.','Sedí bednění, výšková reference a objednaná specifikace betonu.','Je dohodnutý způsob uložení, ošetřování, ochrana před počasím a záznam betonáže.']}));

  page('ulozeni-betonu','Betonáž a ošetřování desky',
    'Poloha výztuže a prostupů je převzatá. Teď se všechno spojí do betonové desky, ze které zůstanou vyčnívat připravené vývody.',
    ['Objednávka transportbetonu vychází ze specifikace projektu. Při dodávce se porovná údaj na dodacím listu včetně požadovaných vlastností. Vodu do směsi svévolně nepřidávej. Čerstvý beton se uloží, zhutní způsobem předepsaným pro použitou směs a srovná do požadované výšky.',
     'Po uložení začíná ošetřování. Brání nadměrnému vysychání a podle podmínek řeší i teplotu a ochranu čerstvé plochy. O odformování a následném zatížení rozhoduje projekt a skutečné podmínky zrání. Tvrdý povrch sám o sobě nepotvrzuje připravenost na založení zdiva.'],
    'Prováděcí dokumentace a technické podklady pro ukládání a ošetřování betonu.',
    'design concrete',
    ['Kdy začíná ošetřování čerstvě uloženého betonu?','Hned po uložení podle předepsaného postupu a podmínek.','Až když je deska zcela vyschlá.','Až po založení obvodového zdiva.','Právě zpočátku je potřeba chránit beton před nepříznivými vlivy.'],
    build(5,{site:['Po betonáži desky','Dodací listy jsou uložené u záznamu betonáže.','Způsob ošetřování odpovídá směsi a počasí.','Připravenost desky na další práci potvrdila odpovědná osoba.']}));

  page('hydroizolace-desky','Hydroizolace, spoje a prostupy',
    'V našem modelu leží hlavní izolační rovina na podkladním betonu. Musí navazovat pod stěnami, u okraje desky a kolem každého vývodu.',
    ['Projekt zohlední vodní namáhání a radon. Obvyklými materiály jsou například vhodné modifikované asfaltové pásy nebo fóliové systémy s řešenými spoji. O vhodnosti proti radonu rozhodují vlastnosti konkrétního výrobku, projekt a provedení celé soustavy. Některé situace vyžadují i další opatření, například odvětrání podloží.',
     'Postup se liší podle systému. Pod zdivem může být nejprve založen napojitelný pás. Na ostatních plochách se vrstva doplní později, pokud zůstanou spoje čisté, nepoškozené a přístupné. Ve výukovém řezu je pro přehled vidět celá rovina najednou.',
     'Nejlepší chvíle ke kontrole je po vytvoření spojů a před zakrytím deskami tepelné izolace či další vrstvou. Znáš-li název pásu nebo fólie, můžeš dohledat montážní podklad, způsob spojování i kompatibilní manžetu. Prohlídka a fotografie ukážou polohu a návaznosti. Poškození a opravy zaznamenej.'],
    'SÚJB, ochrana proti radonu z podloží. Vyhláška č. 146/2024 Sb., ochrana podzemních konstrukcí i prostupů.',
    'radon building design',
    ['Stačí, že je plocha pokrytá, když kolem trubky zůstala otevřená mezera?','Ne. Souvislou ochranu je třeba uzavřít podle detailu prostupu.','Ano, pokud je mezera schovaná pod tepelnou izolací.','Ano, pokud je trubka z plastu.','Voda nebo půdní plyn mohou využít netěsnost kolem potrubí.'],
    build(6,{site:['Před zakrytím izolační roviny','Typ a skladba pásu nebo fólie odpovídají projektu a vodnímu a radonovému namáhání.','Napojení pod stěnami, spoje a manžety jsou přístupné a převzaté.','Poškození jsou zdokumentovaná a schváleně opravená před zakrytím.']}));

  page('voda-pod-domem','Čtyři cesty, kterými se voda dostane dolů',
    'Vedle vody padající ze střechy řeší dům srážkovou vodu po povrchu terénu, vzlínání a případný tlak podzemní vody.',
    ['Dešťová voda se má zachytit a odvézt do místa řešeného projektem. Pro vodu v okolí základů se nejdřív řeší uspořádání povrchu a odtok, potom ochrana konstrukce podle průzkumu.',
     'Kapilární vzlínání je nasávání vody drobnými póry. Kapilárně přerušující vrstva je jiný princip než vodotěsná izolace proti tlaku vody. U skutečné stavby je důležitá spojitost a vhodnost pro konkrétní namáhání.',
     'Drenáž kolem základů dává smysl jen tam, kde je navržená pro dané podmínky, má funkční a dovolený odtok a dá se udržovat. V úvahu patří také ochrana sousedních pozemků a staveb.'],
    'U.S. DOE, pohyb vlhkosti a kapilární přerušení; vodní zákon a místní požadavky.',
    'capillary flow water building',
    ['Může samotný hrubý podsyp nahradit navrženou vodotěsnou ochranu proti tlakové vodě?','Ne. Omezení vzlínání a ochrana proti tlakové vodě jsou různé úlohy.','Ano, každý štěrk je vodotěsný.','Ano, pokud je půda suchá v den betonáže.','Podsyp může omezit kapilární přenos. Vodotěsnost při tlaku vody řeší vhodný systém podle skutečného namáhání.'],
    {...lab('rain'),...photo('rain','Malý dům v dešti, se svodem a terénem u fasády.','Sleduj celou trasu vody od krytiny až po místo, kde se bezpečně vsakne nebo odvede.')});

  page('prvni-rada-zdiva','První řada, zdění a otvory',
    'První řada srovnává rozdíly v podkladu. Její výška a poloha se promítnou do ostění, stropu i návazností v dalších patrech.',
    ['Náš dům používá broušené keramické bloky s kontaktním zateplením. V běžném systému se první řada zakládá do vyrovnaného maltového lože na připraveném a navrženém podkladu. Vymezí se rohy, výška a líc. Další řady mají spáru a předepsaný materiál podle systému, například tenkovrstvou maltu. U starších nebroušených cihel bývala silnější běžná maltová spára. U některých moderních systémů se používá systémové lepidlo. Způsob spojování určuje konkrétní blok i detail, především u řezaných kusů.',
     'Keramický blok je jen jedna možnost. Pórobetonové tvárnice se snadno řežou a mají vlastní detaily spár a kotvení. Vápenopískové zdivo je obvykle hustší a může dobře pomoci se vzduchovou neprůzvučností, tepelnou ochranu obvodové stěny pak typicky zajišťuje samostatná izolace. Záměna systému se promítá do hmotnosti, prostupu tepla, akustiky, detailů a statiky.',
     'Nad okny a dveřmi nese zdivo překlad. Jeho typ, délka uložení a případné dočasné podepření vycházejí z návrhu. Věnec je ztužující prvek, v modelu ze železobetonu. O jeho vyztužení a kotvení navazujících konstrukcí rozhoduje statik. Obojí se dobře kontroluje dřív, než je zakryje strop nebo izolace.'],
    'Montážní podklady výrobce keramického systému. Pro nosné prvky platí jeho technické podklady a statický návrh.',
    'masonry design building',
    ['Může zhotovitel zaměnit nosné keramické bloky za pórobeton jen podle stejné tloušťky?','Změnu musí ověřit projektant podle všech vlastností a návazností.','Ano, je-li výsledná stěna stejně široká.','Ano, pokud se použije více malty.','Shodná tloušťka neříká nic o únosnosti, kotvení, akustice ani tepelných detailech.'],
    build(7,{site:['Před navázáním stropu','Poloha první řady a horní úroveň stěn odpovídají výškové referenci.','Výšky parapetů a otvory sedí proti výkresu oken, dveří a hotových podlah.','Překlady, uložení, ztužení, kotvy a povolené prostupy jsou převzaté podle statiky.']}));

  page('co-drzi-dum','Kam jde tíha střechy',
    'Střecha, sníh, lidé i nábytek zatěžují konstrukci. Tíha se musí přenést po spojité cestě až do zeminy.',
    ['V nejjednodušším modelu se zatížení střechy přenáší z krokví přes uložení do stěn nebo nosníků. Nosné prvky předávají zatížení základům a základy podloží. Odlišný krov může mít odlišné uložení a jiné vodorovné síly.',
     'Příčka dělí místnosti, nosná stěna přenáší zatížení. Vizuálně mohou vypadat podobně. Před bouráním, vyřezáním otvoru nebo drážkou v nosném prvku je rozhodující výkres, ověření skutečného stavu a posouzení statika.',
     'Vítr přidává vodorovné síly a může střechu nadzvedávat. Ztužení a kotvení musí fungovat i v etapě, kdy ještě nejsou dokončené všechny prvky. O pořadí montáže rozhoduje konstrukční řešení.'],
    'Technické požadavky na mechanickou odolnost a stabilitu ve stavebním zákoně a prováděcím předpisu; stavebně konstrukční dokumentace.',
    'law building design',
    ['Proč nelze podle tloušťky samotné poznat, zda lze stěnu vybourat?','O její úloze rozhoduje skutečná nosná soustava a posouzení.','Každá tenká stěna je automaticky nenosná.','O bourání rozhoduje barva omítky.','Přenos zatížení závisí na uložení a návaznostech. Potřebuješ ověření skutečného stavu a statické posouzení.'],
    lab('structure'));

  page('zdivo-a-strop','Strop stojí na tom, co je pod ním',
    'V hrubé stavbě začnou být vidět otvory, nosníky a budoucí schodiště. Některé detaily se zakryjí už při další betonáži.',
    ['Překlad přenáší zatížení nad otvorem do podpěr po stranách. Strop přenáší jiné síly podle své konstrukce a směru uložení. Uložení prvků, otvory a podporování během stavby patří do prováděcí dokumentace.',
     'Než se osadí strop, porovnej pozice šachet, schodiště a větších prostupů s půdorysem obou podlaží. Pokud něco nevychází, nesnaž se to napravit drážkou v nosném prvku bez posouzení.',
     'Před pokračováním nech ověřit rozměry otvorů pro okna a dveře, úrovně podlah a detaily styku nosných prvků s obálkou. Změnu proti výkresu zaznamenej s důvodem, autorem a datem.'],
    'Stavebně konstrukční řešení v prováděcí dokumentaci; požadavky na stabilitu a provádění stavby.',
    'design building law',
    ['Kdy se má ověřit, že šachta opravdu projde oběma podlažími?','Než se zakryje nebo dokončí konstrukce, do které má být prostup vložen.','Po namontování finální podlahy.','Stačí v den objednávky sanity.','Kontrola mezi profesemi a podlažími má proběhnout před zásahem do nosné konstrukce.'],
    build(8,{...photo('build','Rozestavěný zděný rodinný dům.','V hrubé stavbě se kontroluje uložení konstrukcí, dokud jsou vidět.'),site:['Před betonáží nebo zakrytím stropu','Překlady, uložení stropu, věnec a dočasné podpory odpovídají statickému návrhu.','Otvory a prostupy jsou ve správné výšce a poloze.','Odpovědná osoba převzala výztuž a návaznosti, které po betonáži zmizí.']}));

  page('strecha','Střecha musí unést, ochránit a odvést',
    'Krov nebo jiná nosná soustava drží střechu. Krytina odvádí déšť. V obytném podkroví střecha zároveň tvoří tepelnou část obálky.',
    ['V modelu je dřevěný krov z projektovaného řeziva. Mezi krokvemi a pod nimi je podle navržené skladby minerální izolace. Z interiéru navazuje těsná vrstva, například systémová parobrzda, která omezuje prostup vodní páry. Vnější část má doplňkovou hydroizolaci a kontralatě po spádu. Přes ně se ukládají latě a krytina z pálených nebo betonových tašek podle zvoleného systému. Používají se také plechové krytiny, jejich detaily závisí na konkrétním výrobku.',
     'Úžlabí, prostupy, napojení na stěnu a okap jsou místa, kde se geometrie změní a voda se soustředí. Správný detail zajistí návrat vody ven i pod vnějším povrchem. U jiné střechy platí jiná skladba a způsob odvodnění.',
     'Po zhotovení se snadno vidí vnější krytina. Napojení pod ní kontroluj v době, kdy je přístupné. I dobrý návrh selže, když jedna profese rozpojí vrstvu, na kterou má navázat druhá.'],
    'Building Science Corporation, odvod vody v obálce; EPA, střechy a vlhkost při provádění.',
    'rain wet design roofing metalroof',
    ['Proč si při stavbě vyfotit detail napojení pod krytinou?','Po zakrytí je špatně přístupný a ovlivňuje, kudy voda odteče.','Krytina vždy zachytí všechnu vodu bez ohledu na detaily.','Fotografie nahradí kontrolu únosnosti krovu.','Oplechování, membrány a prostupy se mají zkontrolovat před zakrytím. Fotka je užitečný záznam, nikoli náhrada kontroly.'],
    build(9,{...photo('roof','Šikmá střecha s plechovou krytinou a okapem.','Alternativa ke krytině z tašek. Plech má své požadavky na sklon, podklad i spoje.'),site:['Před zakrytím střechy','Kotvy, ztužení a dřevěné prvky převzal stavbyvedoucí podle statického návrhu.','Doplňková hydroizolace a prostupy jsou napojené a odvádějí vodu podle detailů.','Výstup a přívod větrání i rozteče latí odpovídají zvolenému systému.']}));

  page('okno-a-napojeni','Osazení oken do připravených otvorů',
    'Okno řeší světlo, teplo, hluk, větrání i déšť. Výsledek ovlivňuje vedle výrobku spára a její napojení na stěnu.',
    ['U okna si všimni hodnoty celého výrobku a hodnot samotného zasklení. V katalogu může být Uw pro celé okno, Ug pro zasklení a g pro celkový prostup sluneční energie zasklením. Ověř, ke kterému výrobku, rozměru a konfiguraci se deklarace vztahuje.',
     'Připojovací spára má umožnit navázat vzduchotěsnou rovinu, tepelně izolovat místo a chránit ho před počasím. Vnější parapet a jeho konce musí odvádět vodu způsobem navrženým pro konkrétní systém.',
     'Před zakrytím spáry si nech ukázat spojení u prahu, ostění a nadpraží. Zároveň ověř, zda připravené venkovní stínění nenaruší izolaci, těsnění nebo přístup k opravě.'],
    'U.S. DOE, energetické parametry oken a vzduchotěsnost otvorů; BSC, odvod vody.',
    'windows opening rain windowcz',
    ['Který údaj se vztahuje k prostupu tepla celým oknem?','Uw.','Ug, který patří zasklení.','g, tedy prostup sluneční energie.','Uw zahrnuje celek okna v příslušné deklarované konfiguraci. Ug označuje zasklení.'],
    build(10,{site:['Před zakrytím ostění a parapetů','Je ověřené podložení a mechanické kotvení rámu podle montážního podkladu.','Vnitřní a vnější uzávěr jsou souvislé i v rozích a navazují na podklad.','Parapet, odvodnění rámu a napojení izolace jsou převzaté.']}));

  page('skladba-steny','Souvislé zateplení fasády',
    'Výukový detail ukazuje jednu příkladovou zděnou stěnu s vnějším zateplením. Každou vrstvu můžeš samostatně zvýraznit a přečíst si, za co odpovídá.',
    ['Vnitřní omítka může u vhodné skladby tvořit součást vzduchotěsné roviny. Nosné zdivo přenáší zatížení. Zateplení omezuje tok tepla. Vnější souvrství chrání fasádu před počasím podle konkrétního systému.',
     'V domě z knihy tvoří vnější zateplení kontaktní systém ETICS. Desky z fasádního EPS nebo minerální vlny patří do zkoušené sestavy s vlastní lepicí hmotou, kotvami, výztužnou vrstvou a omítkou. Minerální izolace a EPS se liší v řadě vlastností. Výběr se opírá o požár, podklad, vlhkost, tepelný návrh a detaily. Na stávajícím domě se nejprve ověřuje stav omítky a podkladu.',
     'Tloušťka vrstvy a tepelná vodivost určují její tepelný odpor. U stejného materiálu vyšší tloušťka znamená větší odpor. V celé skladbě záleží také na povrchových odporech, jiných vrstvách a detailech.',
     'Vlhkostní návrh závisí na materiálech, podmínkách a schopnosti vysychat. U lehké dřevostavby mohou stejné funkce zajišťovat jiné vrstvy, v jiném pořadí a s jinou cestou odvodu deště.'],
    'U.S. DOE, tepelná izolace a tepelný odpor; EPA, řízení vlhkosti v konstrukcích.',
    'insulation heat wet etics',
    ['Co se stane s tepelným odporem stejné vrstvy izolace, když její tloušťku zdvojnásobíš?','Přibližně se zdvojnásobí, pokud zůstává stejná tepelná vodivost.','Přibližně klesne na polovinu.','Zůstane stejný, protože název výrobku se nezměnil.','Pro homogenní vrstvu je tepelný odpor tloušťka dělená tepelnou vodivostí. Výsledek platí pro tuto vrstvu, ne automaticky pro celý dům.'],
    build(11,{site:['Před finální fasádní omítkou','Izolační desky, kotvení a ostatní součásti tvoří předepsaný systém.','Spáry, okna, sokl a rohy odpovídají detailu.','Základní vrstva má systémovou skleněnou síťovinu včetně výztuh u otvorů.']}));

  page('detail-okna','Detail. Tři funkce připojovací spáry',
    'Okno je právě osazené. Přibliž si kotvení, tepelnou výplň a těsnění kolem rámu, dokud jsou přístupné.',
    ['Mezera mezi rámem a stavbou musí řešit tepelnou ochranu, vnitřní vzduchotěsný uzávěr a vnější ochranu před povětrností. Mechanické kotvení a podepření řeší samostatné prvky podle konkrétního návrhu.',
     'U parapetu sleduj podložení a výšku rámu, návaznost těsnění a odvod vody. Podomítkové vrstvy se dají zkontrolovat před dokončením ostění.'],
    'ČKLOP, zabudování okna podle zásad ČSN 74 6077.',
    'windowcz opening',
    ['Kdy je možné zkontrolovat spoj kolem rámu po celém obvodu?','Po montáži a před zakrytím ostěním.','Až po začištění a výmalbě.','Pouze po sundání skla.','Před zakrytím jsou přístupné rohy, spoje i napojení na stavbu.'],
    lab('window'));

  page('detail-skladby-steny','Detail. Z čeho je naše obvodová stěna',
    'Dům právě dostal tepelnou izolaci. V malém řezu si od sebe odděl zdivo, izolaci a povrch, abys poznal funkci každé vrstvy.',
    ['Keramické zdivo nese zatížení, vnější izolace omezuje tok tepla. Systémová výztužná vrstva pod omítkou je výztuží povrchu kontaktního zateplení. Nosnou funkci samotného zdiva nepřebírá.',
     'U soklu a okna se skladba mění. Rozhoduje spojitost funkce mezi vrstvami na obou stranách detailu. Motory stínění, prostupy a kotvy je potřeba koordinovat před začištěním fasády.'],
    'Cech pro zateplování budov, komentované kontrolní listy ETICS.',
    'etics insulation',
    ['Která část kontaktní skladby hlavně omezuje prostup tepla?','Tepelněizolační vrstva.','Síťovina v povrchové stěrce.','Odstín omítky.','Hlavní tepelný odpor v tomto modelu zajišťuje izolace.'],
    lab('wall'));

  page('tepelny-most','Slabé místo bývá v napojení',
    'Tepelný most je místo, kde teplo proudí ve větší míře než okolní konstrukcí, například kvůli tvaru nebo materiálu. V zimě se tam může ochladit vnitřní povrch.',
    ['Obvyklá místa k prověření jsou sokl, okolí okna, hrana stropu a kontakt střechy se stěnou. U některých detailů určuje problém přerušení izolace. U jiných mění tok tepla geometrie, i když účinnou vrstvu nepřerušíš.',
     'Ve dvojici modelů vyhledej místo, kudy izolace přestala navazovat. Barevné čáry jen ilustrují princip. Skutečné teploty, vliv na energii a vhodnost detailu vyžadují výpočet s konkrétní geometrií a materiály.',
     'Při návrhu se zkoumá i minimální teplota vnitřního povrchu. Plísně mohou vznikat při dlouhodobě zvýšené povrchové vlhkosti ještě předtím, než uvidíš kapky.'],
    'Passive House Institute, výpočet tepelných mostů; EPA, vlhkost a plísně.',
    'bridge heat mold',
    ['Kde se vyplatí hledat tepelný most?','V napojeních, například u hrany stropu a kolem oken.','Výhradně uprostřed homogenní plochy bez změn.','Pouze v místě, kde praskla vodovodní trubka.','Napojení mění tvar nebo materiály a může vytvořit místo se zvýšeným tokem tepla.'],
    lab('bridge'));

  page('tesnost-a-vlhkost','Vzduchotěsnost se kreslí jednou souvislou čarou',
    'Najdi na řezu domu čáru, po které probíhá vzduchotěsná rovina. Sleduj ji přes střechu, okna a konstrukce u země. Kudy bezpečně přejde přes každý spoj?',
    ['Vzduchová netěsnost a difuze vodní páry jsou různé mechanismy. Proud vzduchu může nést vlhkost skrz spáru. Pára může procházet vhodným materiálem i bez přímého proudění. Způsob omezení difuze závisí na skladbě, klimatu a možnostech vysychání.',
     'Řeš především prostupy a místa, kde se materiály mění. Rozvody navrhuj tak, aby zbytečně neprocházely kritickou rovinou. Napojení musí být přístupné ve správné fázi stavby.',
     'Tlaková zkouška měří únik vzduchu při řízeném rozdílu tlaků. S doplňkovou diagnostikou pomůže najít netěsnosti ještě před zakrytím. Nehodnotí přímo déšť ani správný průtok větrací jednotky.'],
    'U.S. DOE, pohyb vlhkosti a tlaková zkouška; EPA, vlhkost v konstrukcích.',
    'flow blower wet',
    ['Co tlaková zkouška obálky sama měří?','Množství vzduchu unikajícího při stanoveném tlakovém rozdílu.','Množství vody protékající střechou při dešti.','Koncentraci radonu v podloží.','Ventilátor vytvoří tlakový rozdíl. Měří se průtok potřebný k jeho udržení.'],
    lab('airtight'));

  page('letni-slunce','Proč je večer vedro za západním oknem',
    'Sluneční energie prošlá zasklením ohřívá vnitřní plochy. To, kdy přes den přichází, záleží na orientaci a stínění.',
    ['V modelovém domě sleduj východ ráno, jih kolem poledne a západ později odpoledne. Výška slunce se mění s hodinou i ročním obdobím. Západní slunce nízko nad obzorem může projít i pod vodorovnou stříškou.',
     'Venkovní stínění může omezit přímé slunce, než narazí na zasklení. Vhodnost žaluzie, přesahu, okolního stínu nebo úpravy zasklení ovlivňuje místní orientace, výhled, počasí a možnost obsluhy.',
     'Přehřívání neurčuje jediný parametr. Záleží na velikosti oken, g, tepelné akumulaci, větrání, stínění i teple od lidí a zařízení. Kresba ukazuje princip, ne výpočet teplot v místnosti.'],
    'U.S. DOE, stínění oken a energetické parametry zasklení.',
    'shade windows',
    ['Proč na západě nemusí fungovat krátká vodorovná stříška stejně jako na jihu v poledne?','Pozdní západní slunce může být nízko a svítit pod stříšku.','Protože stříška funguje jen v dešti.','Slunce je v každou hodinu stejně vysoko.','Úhel dopadu je jiný. Vodorovný přesah účinněji odstíní výše položené slunce než nízké západní paprsky.'],
    lab('sun'));

  page('rosny-bod','Kdy se na okně udělají kapky',
    'Rosný bod je teplota, při které vzduch s daným množstvím vodní páry dosáhne nasycení. Povrch okna může být chladnější než vzduch v místnosti.',
    ['Při 21 °C a relativní vlhkosti 60 % je rosný bod přibližně 13 °C. Je-li vnitřní povrch skla chladnější, může se na něm srážet voda. Zkus v modelu měnit vlhkost a teplotu povrchu odděleně.',
     'Kondenzace na vnitřní straně může souviset s místní vlhkostí, teplotou povrchu a prouděním. Kondenzace mezi tabulemi skla je jiný případ. Jedno měření vlhkosti uprostřed místnosti také nemusí vystihnout dlouhodobé poměry v chladném rohu.',
     'Model odhaduje povrchovou kondenzaci v klidovém stavu. Nehodnotí riziko uvnitř skladby ani časový průběh. Při opakované vlhkosti hledej zdroj a ověř současně větrání, vodu a stav detailu.'],
    'NWS, Magnusova aproximace; EPA, povrchová kondenzace a vlhkost.',
    'dew mold flow',
    ['Kdy hrozí povrchová kondenzace?','Když povrch dosáhne rosného bodu nebo je ještě chladnější.','Když je povrch vždy teplejší než rosný bod.','Pouze při 100% vlhkosti v celé místnosti.','Vzduch přímo u chladného povrchu se ochlazuje a lokálně může dosáhnout nasycení.'],
    lab('dew'));

  page('ztrata-tepla','Kolik tepla projde jednou stěnou',
    'Součinitel prostupu tepla U vyjadřuje, kolik tepla prochází jedním metrem čtverečním při rozdílu teplot jeden kelvin. Nižší U znamená menší prostup tepla.',
    ['V učebním modelu násobíš U, plochu a rozdíl teplot. Stěna o ploše 40 m² a U = 0,25 W/(m²·K) při rozdílu 20 K propouští 200 W. Výkon ve wattech udává tok tepla v dané chvíli.',
     'Energie za čas je jiný údaj. Při stálých 200 W po dobu pěti hodin projde 1 kWh. Ve skutečné budově se rozdíl teplot i provoz obvykle mění.',
     'Tento výpočet platí pro zvolený prvek ve zjednodušeném ustáleném stavu. Dimenzování vytápění zahrnuje další konstrukce, ztráty větráním a infiltrací, tepelné mosty a návrhové podmínky.'],
    'U.S. DOE, přenos tepla a ukazatele U/R; Passive House Institute, tepelné mosty.',
    'heat insulation bridge',
    ['Kolik tepla modelově prochází stěnou 40 m² s U 0,25 při rozdílu teplot 20 K?','200 W.','200 kWh za hodinu.','50 W.','Násobíš 40 × 0,25 × 20 a dostaneš okamžitý tok 200 W.'],
    lab('heat'));

  page('voda-odpady','Tlakem voda dovnitř. Samotíží odpad ven.',
    'Vodovod, odpad a dešťová voda mohou jít domem blízko sebe. Každý z nich však řeší jinou cestu a jiné provozní podmínky.',
    ['Vodovod vede vodu k odběrným místům. U něj tě zajímají uzávěry, možnost údržby, izolování a ochrana podle projektu. Odpadní voda se na mnoha úsecích odvádí samospádem. Trasa potřebuje koordinovat sklon, větrání a přístup pro čištění.',
     'Sifon drží vodní uzávěru mezi odpadem a místností. Když vyschne nebo nefunguje větrání části odpadu, může se objevit zápach. Pokud se závada opakuje, je potřeba ověřit příčinu i celý dotčený úsek.',
     'Před zakrytím rozvodů si nech doložit výsledky předepsaných zkoušek podle projektu, zapojení a polohu spojů. Voda pod podlahou či ve stropu se později hledá výrazně hůř.'],
    'EPA, prevence úniků vody a kontroly před zakrytím; projekt a prováděcí dokumentace.',
    'wet water design',
    ['Proč si ještě před zakrytím rozvodů zaznamenat trasu a polohu spojů?','Kvůli kontrole, pozdější údržbě a bezpečným zásahům do konstrukce.','Záznam automaticky nahrazuje zkoušku těsnosti.','Protože zakrytá trasa se po roce sama vyznačí na stěně.','Fotografie a skutečný výkres pomáhají rozvody lokalizovat. Funkční zkoušky mají jinou úlohu.'],
    lab('plumbing'));

  page('elektrika-a-koordinace','Rozvody se mají potkat nejdřív ve výkresu',
    'Stropem může vést elektřina, osvětlení, potrubí i vzduchotechnika. I když každý výkres samostatně sedí, v součtu se trasy mohou křížit.',
    ['Projektant koordinuje zejména stropní prostory, přístup k zařízení, šachty a průchody obálkou. Jestliže je nutné projít nosným prvkem nebo požárně dělící konstrukcí, řeší se přesný detail a návazné požadavky před provedením.',
     'Elektroinstalaci provádí odpovídajícím způsobem kvalifikovaní lidé. Pro předání si nech doložit požadovanou dokumentaci a revizi, popis okruhů v rozvaděči a návody. Konkrétní dimenzování a zásahy patří do odborného návrhu.',
     'Z pohledu uživatele je užitečné vědět, co je na kterém okruhu, kde vypnout přívod a kam v budoucnu nevrtat bez ověření. Ulož si podklady skutečného provedení mimo samotné staveniště.'],
    'Nařízení vlády č. 190/2022 Sb.; vyhláška o dokumentaci staveb; EPA, koordinace rozvodů a přístup k opravám.',
    'electrical design wet',
    ['Co uděláš, když se podle dvou výkresů potrubí a nosník nevejdou do stejného podhledu?','Nechám koordinovat trasy a ověřit změnu dotčenými projektanty.','Na místě vyříznu část nosníku.','Zruším výkres, který byl vytištěn později.','Změna trasy může mít statické, požární i provozní dopady. Je potřeba sjednotit řešení mezi profesemi.'],
    build(12,{site:['Před zaklopením podhledů a šachet','Skutečné trasy souhlasí s poslední koordinovanou revizí výkresů.','Zůstává servisní přístup a potřebné prostupy byly schválené.','Jsou zapsané zkoušky a uložené fotky a kóty pro pozdější zásah.']}));

  page('detail-tras-rozvodu','Detail. Potrubí potkalo nosník',
    'V domě jsou přístupné trasy pod stropem. Překryj je a prohlédni si místo, kde by potrubí a nosník chtěly být ve stejné výšce.',
    ['Před přesunem trasy se kromě půdorysu ověřuje výška, přístup, napojení na další rozvody a vlastnosti prostupu. Pokud kolize zasáhne nosnou konstrukci, změnu posoudí dotčení projektanti.',
     'Zapsaný a schválený kompromis se přenese do výkresu, se kterým pak pracují všechny zúčastněné profese.'],
    'Koordinace profesí v prováděcí dokumentaci.',
    'design electrical',
    ['Znamená místo v půdorysu zároveň dostatek místa pod stropem?','Ne, musí vyjít i výšky a potřebný přístup.','Ano, půdorys popisuje všechny dostupné výšky.','Ano, potrubí lze v místě kolize vždy přitlačit ke stropu.','K ověření prostoru je potřeba půdorys i výškové uspořádání.'],
    lab('coordination'));

  page('vetrani','Kudy jde čerstvý vzduch a kudy odchází',
    'V těsném domě je výměna vzduchu samostatný návrhový úkol. V příkladovém domě ji zajišťuje rovnotlaká větrací jednotka.',
    ['Projektovaný přívod obvykle míří do obývacích pokojů a ložnic. Odvod bývá z koupelny, WC a dalších zvolených místností. Mezi místnostmi musí být cesta pro přestup vzduchu, i když se zavřou dveře.',
     'Plán počítá s přívodem venkovního vzduchu, odvodem z domu, prostorem na filtry a vedením rozvodů. Digestoř se řeší samostatně podle typu systému. Po montáži se větrání nastaví a změří, aby navržené průtoky dávaly smysl i ve skutečných místnostech.',
     'Větrání neřeš improvizovanými netěsnostmi. Při souběhu se spotřebičem závislým na vzduchu z místnosti se musí řešit i tlakové poměry a bezpečnost spalin podle projektu.'],
    'U.S. DOE, způsoby celodomovního větrání; EPA, větrání a kvalita vnitřního vzduchu.',
    'vent ducts wet',
    ['Proč je důležité domyslet průchod vzduchu mezi místnostmi?','Aby se vzduch dostal od přívodu k odvodu i při zavřených dveřích.','Protože by výměník jinak zvyšoval venkovní teplotu.','Pouze kvůli měření elektrického příkonu.','Přívod a odvod mohou být v různých místnostech. Vzduch potřebuje navrženou trasu.'],
    lab('air'));

  page('rekuperace','Co výměník skutečně předává',
    'Výměník odebírá část tepla odcházejícímu vzduchu a přenáší je na přiváděný vzduch. Model předpokládá, že se oba proudy přímo nemíchají.',
    ['Při vyrovnaných průtocích, pokojové teplotě 21 °C, venkovní teplotě 0 °C a zvolené teplotní účinnosti 80 % vyjde v jednoduchém modelu přívod asi 16,8 °C. Rozdíl 21 K se v přívodu využije z osmdesáti procent.',
     'Skutečné hodnoty mění průtoky, stav filtrů, námraza, bypass, ztráty v potrubí a konkrétní zkušební podmínky jednotky. Teplotní účinnost není údaj o procentu úspory energie celého domu.',
     'Při předání si nech ukázat nastavení, přístup k filtrům a způsob záznamu průtoků. Princip pochopíš z modelu, vhodnost a dimenzi určí projekt vzduchotechniky.'],
    'U.S. DOE, celodomovní větrání a definice teplotní účinnosti.',
    'vent recovery',
    ['Znamená teplotní účinnost výměníku 80 %, že dům spotřebuje o 80 % méně energie?','Ne. Je to parametr přenosu tepla za stanovených podmínek větrání.','Ano, platí to pro veškerou energii budovy.','Ano, stačí mít otevřený bypass.','Výměník ovlivňuje část tepelných ztrát větráním. Dům má i jiné ztráty a spotřeby.'],
    lab('recovery'));

  page('tepelne-cerpadlo','Proč má tepelné čerpadlo zvlášť příkon a výkon',
    'Tepelné čerpadlo přesouvá teplo z chladnějšího prostředí do teplejšího. K tomu potřebuje hnací energii, typicky elektřinu.',
    ['V jedné chvíli čerpadlo spotřebovává třeba 2 kW elektrického příkonu a předává do vytápění 6 kW tepelného výkonu. Jeho topný faktor COP je v tomto příkladu 3. Zbytek tepelného toku pochází z okolního zdroje, ve zjednodušeném bilančním modelu.',
     'COP patří ke konkrétním podmínkám. Výsledek se mění s teplotou zdroje, požadovanou teplotou otopné vody a chováním systému za provozu. Sezónní ukazatel popisuje jiné období a má vlastní metodiku.',
     'Před volbou výkonu se stanoví návrhová tepelná ztráta domu. Zároveň se řeší soustava otopných ploch, ohřev vody, hluk, umístění a skutečné provozní podmínky.'],
    'U.S. DOE, princip a provoz tepelných čerpadel; MPO, posuzování energetické náročnosti.',
    'pump penb heat',
    ['Čerpadlo dodává 6 kW tepla při 2 kW elektrického příkonu. Jaký je modelový COP?','3.','4.','12.','Topný faktor je tepelný výkon dělený příkonem ve stejném provozním bodu.'],
    lab('pump'));

  page('podlahove-topeni','Od rozdělovače pod potěr',
    'Každý okruh podlahového topení vede z rozdělovače zpět k rozdělovači. Po zakrytí už nevidíš rozteče, ohyby ani místní křížení.',
    ['Na připravené tepelné a případné kročejové izolaci je systém uchycení potrubí. Používají se například trubky ze zesítěného polyetylenu PE-X nebo vícevrstvé trubky s bariérou proti prostupu kyslíku, vhodné pro danou soustavu. Rozteč, délku okruhů a teplotu vody určuje projekt podle tepelných ztrát i povrchu podlahy.',
     'Rozdělovač rozděluje topnou vodu mezi okruhy. Potrubí se v ploše upevní, aby při ukládání potěru nezměnilo polohu. Obvodový okrajový pásek odděluje potěr od stěn. Dilatace a přechody mezi poli se řeší podle skladby a použitého systému, včetně řešení nezbytných křížení trubkami.',
     'Před zakrytím se provede a zapíše zkouška podle montážního postupu. Zaznamenej skutečné trasy a okruhy, zejména kde se bude později kotvit. Až to typ potěru dovolí, provede se předepsané natápění. Protokol o natápění sám o sobě nepotvrzuje zbytkovou vlhkost pro pokládku konkrétní krytiny.'],
    'Technické informace REHAU pro plošné vytápění a chlazení. Postup u jiného systému se řídí jeho podklady.',
    'heating design wet',
    ['Co má být doloženo před zalitím potrubí potěrem?','Předepsaná zkouška a skutečné trasy a okruhy.','Jenom odstín budoucí podlahy.','Pouze počet rozdělovačů v celém domě.','Kontrola a zkouška před zakrytím mají jiný účel než pozdější natápění a měření vlhkosti.'],
    build(14,{site:['Před zalitím potěrem','Okruhy jsou označené na rozdělovači a jsou zakreslené skutečné trasy.','Dilatace, okraje a přechody odpovídají projektu a systémové skladbě.','Je doložená předepsaná tlaková zkouška a postup pro další práce.']}));

  page('pricky-a-omitky','Příčky, podhled a mokré práce',
    'Rozhodující je chvíle, kdy je ještě přístupná dutina v příčce i podhled. Právě tehdy se řeší budoucí skříňky, sanitární prvky a rozvody.',
    ['V našem domě jsou nosné stěny zděné a lehká příčka koupelny je z kovových profilů se sádrokartonovým opláštěním. Minerální výplň a utěsněné napojení u podlahy, stěn a stropu pomáhají omezit přenos zvuku. Počet vrstev desek, typ desek, výztuhy a kotvení určuje systém podle požárních, akustických a provozních požadavků.',
     'Zárubně, pouzdra posuvných dveří, těžké skříňky a umyvadlo mívají požadavky na výztuhy nebo samostatné konstrukce. Po uzavření druhé strany už jejich polohu nevidíš. Koordinuj rozvody podle místností a měj fotku a kótu od pevné hrany. Každá prostupující instalace má zachovat požadovanou funkci příčky.',
     'Zděné stěny se mohou omítat například sádrovou nebo vápenocementovou omítkou. Výběr závisí na podkladu a místnosti. Mokré procesy a montáž různých typů příček mají předepsanou návaznost. Náš přehled ukazuje princip, konkrétní okamžik uzavření dutiny určuje systém, zkoušky a stupeň vyschnutí stavby.'],
    'Rigips, montáž příček a dělicích stěn a technické listy skladeb.',
    'drywall design wet',
    ['Kdy se nejsnadněji doplní výztuha pro zavěšené umyvadlo?','Při otevřeném roštu, po ověření polohy a typu výztuhy.','Až na hotový obklad, další posouzení není potřeba.','Stačí vyměnit barvu sádrokartonové desky.','Výztuha nebo samostatný stojan přenáší sílu do nosnější části konstrukce.'],
    build(13,{site:['Před zaklopením dutiny','Výztuhy a montážní rámy sedí s plánem vybavení.','Rozvody a jejich návaznosti na příčky jsou vyzkoušené a zdokumentované.','Typ desek, výplň a utěsnění odpovídají projektovanému systému.']}));

  page('vysychani','Potěr a vysychání před pokládkou podlahy',
    'Omítky, beton a potěry vnášejí do stavby vodu. Mohou vypadat suché na povrchu, i když uvnitř stále zbývá vlhkost.',
    ['Po uzavření domu je potřeba plán, jak snížit stavební vlhkost. Uspořádej větrání, vytápění nebo odvlhčování podle měřeného stavu a pokynů pro použité materiály. Důležité je dál chránit dům před srážkami a úniky vody.',
     'Pro pokládku povrchu může výrobce předepsat metodu měření a mezní hodnotu. Různé materiály, metody a jednotky se přímo nesrovnávají. Prověř zejména krytiny nebo nátěry, které výrazně omezí vysychání podkladu.',
     'Harmonogram se aktualizuje podle podmínek na místě. Když se zakryje mokrá nebo provlhlá konstrukce, může se problém projevit až během užívání.'],
    'EPA, Moisture Control Guidance, ochrana materiálů a kontrola stavu před zakrytím.',
    'wet mold screed',
    ['Podklad pod krytinou vypadá suchý. Podle čeho schválíš pokládku?','Podle měření a podmínek pro konkrétní podklad a krytinu.','Podle barvy povrchu za dobrého světla.','Pouze podle počtu dnů v harmonogramu.','Vlhkost uvnitř materiálu se z povrchu nemusí poznat. Rozhoduje vhodná metoda a stanovené podmínky.'],
    build(15));

  page('koupelna-pod-obkladem','Koupelna pod obkladem',
    'Na hotové stěně vidíš dlažbu a spáry. Voda se ale musí zastavit hlouběji, na spojité izolační vrstvě.',
    ['Ve sprchovém koutu modelu je pod dlažbou systémová stěrková hydroizolace. Ještě před ní se ověří soudržnost a rovinnost podkladu a spád sprchové podlahy k odtoku. Podle systému se používá penetrace, stěrka nebo vhodná membrána. Do koutů a kolem trubek a odtoku patří kompatibilní pásky, manžety a těsnicí díly.',
     'Impregnovaná deska pomáhá jako podklad ve vhodném systému. Sama funkci hydroizolačního detailu nepřebírá. Spárovací hmota ani sanitární silikon na viditelné hraně nenahradí souvislou ochranu pod obkladem. U žlabu je důležité, jak je izolační rovina připojená k jeho těsnicí přírubě.',
     'Před lepením obkladu zkontroluj pokrytí, neporušené spoje, kouty a prostupy. Požadovanou tloušťku a počet vrstev sleduj podle návodu. Vyžaduje-li řešení nebo smlouva zkoušku, naplánuj ji před zakrytím. Po montáži prověř odtok a funkci armatur.'],
    'Weber, systémový detail izolace koupelen a sprchových koutů.',
    'bath design wet',
    ['Co tvoří spoj kolem sprchového žlabu?','Napojení systémové hydroizolace na určenou část žlabu podle detailu.','Pouze větší množství silikonu ve viditelné spáře.','Samotný spád dlaždic.','Spád vede vodu k odtoku. Vodotěsné napojení musí fungovat i pod dlažbou.'],
    build(16,{site:['Před položením obkladu','Sprchové pole má ověřený spád a systémový detail u odtoku.','Pásky, manžety a vrstvy izolace jsou převzaté a vyfocené.','Doložila se sjednaná kontrola či zkouška a dodržely se doby pro navazující práci.']}));

  page('detail-koupelny','Detail. Páska v koutě a napojení žlabu',
    'Přibliž si sprchový kout v okamžiku, kdy je hydroizolace vidět. Dlažba na něj přijde v dalším kroku.',
    ['Systémová páska spojuje rovinou podél podlahy se svislou vrstvou na stěně. Prostupy se utěsní kompatibilními manžetami, spoj u odtoku řeší jeho určená příruba a hydroizolační systém.',
     'V řezu si můžeš porovnat podklad a odkrytou hydroizolaci. Na stavbě se před lepením obkladu kontroluje pokrytí i stav detailů.'],
    'Weber, systémová izolace koupelen a sprchových koutů.',
    'bath wet',
    ['Kdy si prohlédneš systémovou pásku v koutě?','Po provedení hydroizolace a před obkladem.','Až po položení hotového obkladu.','Až během první sprchy.','Před obkladem je ještě přístupný celý spoj.'],
    {...lab('bathroom'),visualState:{layer:1}});

  page('detail-topnych-okruhu','Detail. Rozdělovač a okruhy před zalitím',
    'Ještě vidíš okruhy, jejich vývody a oddělení od stěn. Přibliž si rozdělovač, odkud voda do podlahy odchází a kam se vrací.',
    ['Každý okruh má přívod a zpátečku. Před zalitím se značí a zkouší podle použitého systému. Trasy v knize jsou pro čitelnost zjednodušené.',
     'Potěr se položí podle návazného kroku. Později jeho stav rozhoduje o pokládce nášlapné vrstvy.'],
    'REHAU, technické podklady pro plošné vytápění a chlazení.',
    'heating design',
    ['K čemu slouží značení okruhů v rozdělovači?','Pomůže určit, který okruh vede do konkrétní části domu.','Slouží k určení odstínu krytiny.','Nahrazuje předepsanou zkoušku potrubí.','Při zkoušce a nastavení je potřeba okruh jednoznačně poznat.'],
    lab('floorheat'));

  page('podlahy-a-dvere','Potěr, krytina a výška dveří',
    'Jedna výšková chyba se může projevit na třech místech. Na schodu, pod dveřním křídlem a v přechodu mezi dvěma povrchy.',
    ['V domě s teplovodním vytápěním přenáší potěr teplo a tvoří podklad krytiny. Cementový potěr a potěr na bázi síranu vápenatého mají vlastní podmínky zpracování, vysychání a ochrany proti vlhkosti. Suchá podlahová skladba s deskami přidává méně stavební vlhkosti. Její použití závisí na únosnosti, akustice, topení a pokynech systému.',
     'V obýváku modelu je dřevěná vícevrstvá podlaha, v koupelně keramická dlažba. Dřevo se vybere i podle požadovaných podmínek pro podlahové vytápění. Dlažba potřebuje kompatibilní podklad a lepidlo, v mokrém provozu také navrženou hydroizolaci a vhodný povrch. Prahy se řeší podle vrstev, dilatací, požadavků na bezbariérovost a větrání.',
     'Změř stav podkladu metodou a s mezí pro konkrétní krytinu. Průchod při otevření dveří a napojení schodu kontroluj od budoucí hotové podlahy. Než se zakryjí okraje, zakresli spáry, polohu rozvodů i místa, kde se později budou kotvit zárubně, dorazy a nábytek.'],
    'Technické podklady potěru, krytiny a podlahového vytápění. Vyhláška o požadavcích na výstavbu.',
    'wet heating screed building',
    ['Podle které výšky ověříš navazující podlahy pod dveřmi?','Podle hotových povrchů včetně všech vrstev v obou místnostech.','Podle úrovně betonové desky bez dalších vrstev.','Podle dohodnuté barvy podlah.','Výšku hotové podlahy tvoří součet konkrétních vrstev.'],
    build(17,{site:['Před pokládkou a definitivním osazením dveří','Výšky od hotové podlahy sedí na prahy, schody a výšky dveřních otvorů.','Stav podkladu je doložený a vyhovuje konkrétnímu povrchu.','Dilatace a rozmístění vedení jsou známé pro další montáž.']}));

  page('teren-a-sokl','Sokl, chodník a voda po dokončení',
    'Fasáda končí u terénu, ale ochrana domu tam pokračuje. Změna výšky chodníku může zhoršit právě dokončený detail.',
    ['Sokl dostává více vody a mechanického namáhání než omítka výš na stěně. Podle návrhu se tu používají druhy tepelné izolace určené pro sokl nebo styk se zeminou, například vhodná perimeterová deska nebo XPS. Navazující povrch, hydroizolace, práh a terén tvoří jeden detail.',
     'Prohlédni si dům i za deště. V modelu stéká voda z krytiny do žlabu, odtud svodem do řešeného hospodaření se srážkovou vodou. Povrchy u domu mají směr podle projektu a nesmějí samovolně přivádět vodu k nechráněnému prahu. Vsakování i možnost odtoku se posuzují pro konkrétní pozemek a pravidla místa.',
     'Na směr odtoku má vliv i poslední vrstva dlažby a zeminy. Ověř, že po dokončení zůstaly přístupné revizní a čisticí body. Pokud se po dešti objevuje voda u domu, zjisti nejdřív její zdroj a ověř výšky a odtoky. Přidání drenáže vyžaduje návrh a místo, kam bude voda odváděna.'],
    'Vyhláška o požadavcích na výstavbu a vodní zákon. Cech pro zateplování budov, detaily ETICS.',
    'building water etics rain',
    ['Může firma při pokládce zvednout dlažbu k prahu bez kontroly detailu?','Změna výšky se musí ověřit vůči prahu, soklu, hydroizolaci a odvodu vody.','Ano, pokud je dlažba o něco tmavší.','Ano, k tomu stačí sokl přetřít.','Rozhodující jsou výšky a návaznosti celého detailu.'],
    build(18,{site:['Po konečné úpravě terénu','Výška povrchu a směr odtoku sedí u prahů, soklu a svodů.','Revizní prvky zůstaly přístupné.','Při dešti se voda nechová jinak, než předpokládá řešení pozemku.']}));

  page('predani-a-kolaudace','Převzetí od firmy a povolené užívání',
    'Předávací protokol řeší, co předává dodavatel, co bylo vyzkoušeno a co ještě zbývá. Kolaudace řeší povolení užívání v procesu podle stavebního zákona.',
    ['Při převzetí projdi stav na místě se seznamem dokumentů a zařízení. Přijmi návody, výsledky potřebných zkoušek a revizí, skutečné provedení a přehled schválených změn. Vady popiš konkrétně a zapiš termín a odpovědnost.',
     'Pro běžnou modelovou novostavbu rodinného domu počítej s kolaudačním rozhodnutím. Žádost a potřebné přílohy ověř podle účinného znění a podmínek svého záměru. Při zvláštním režimu nebo přechodných ustanoveních se může postup lišit.',
     'Pro život v domě se hodí jednoduchý seznam: kde vypnout vodu a elektřinu, jak obsloužit topení a větrání, kde jsou filtry, kdy kontrolovat odvod vody a koho volat při závadě.'],
    'Stavební zákon, § 230 a následující; Portál veřejné správy, žádost o kolaudaci; MPO, PENB.',
    'law amendment approval penb',
    ['Nahradí protokol o předání stavby od dodavatele potřebné kolaudační rozhodnutí?','Nenahradí. Jde o odlišné kroky.','Ano, pokud je podepsaný oběma stranami.','Ano, pokud dodavatel předal klíče.','Předávací protokol zachycuje plnění mezi stranami. Řízení o užívání vychází ze stavebního zákona.'],
    build(19,{...notes(['Při předání','Funkce, zkoušky, revize, vady a termíny.'],['Pro užívání','Potřebné rozhodnutí a doklady podle konkrétního záměru.'],['Pro provoz','Skutečné trasy, nastavení, návody a kontakty.']),site:['Při převzetí domu','Zařízení jsou předvedená, doklady, revize a skutečné provedení jsou převzaté.','Vady, odpovědná osoba a termín odstranění jsou v protokolu.','Je ověřeno, jaké rozhodnutí a doklady jsou potřeba před užíváním.']}));

  page('penb-a-ucty','Co vyčteš z energetického průkazu',
    'PENB je průkaz energetické náročnosti budovy. Hodnotí ji podle dané metodiky. Účet za energii sleduje skutečný provoz a cenu.',
    ['Ve výpočtu se používají sjednocené předpoklady o typickém užívání, vlastnostech obálky a technických systémech. Průkaz vystavuje kvalifikovaný energetický specialista. U novostavby řeš energetiku už v projektu.',
     'Dva stejné domy mohou mít různé skutečné účty podle počtu obyvatel, teploty, ohřevu vody, provozu, počasí a tarifu. Pro rozhovor s dodavatelem si nech vedle třídy vysvětlit, které ukazatele se mění s jeho výbavou.',
     'Při provozní kontrole sleduj hodnoty za srovnatelná období. Měsíční účet bez údajů o počasí nebo změně obsluhy nedovoluje připsat rozdíl jednomu opatření.'],
    'Ministerstvo průmyslu a obchodu, Průkaz energetické náročnosti budovy; zákon č. 406/2000 Sb.',
    'penb heat',
    ['Je roční účet za elektřinu možné určit přesně jen z třídy PENB?','Ne. Účet ovlivňuje skutečné užívání a ceny.','Ano, dvě budovy stejné třídy mají stejný účet.','Ano, PENB zahrnuje reálnou cenu všech budoucích tarifů.','Průkaz hodnotí budovu stanovenou metodikou. Skutečné účty zahrnují ceny i chování obyvatel.']);

  page('prvni-rok','První rok bydlení je další kontrola domu',
    'Hotový dům je potřeba nastavit a pozorovat. Závada se může projevit jen při silném dešti, na začátku topné sezóny nebo v prvních letních vedrech.',
    ['Ulož si záznamy o nastavení techniky a pravidelném servisu. Po silném dešti zkontroluj dostupné části odvodu vody bez riskování práce ve výškách. Při opakovaných mapách nebo zápachu vlhkosti zaznamenej, kdy a za jakých podmínek se jev objevil.',
     'Všímej si teplot, relativní vlhkosti, chování stínění a toho, zda větrání funguje v běžném provozu domácnosti. Užitečnější než náhodné přepínání je jedna změna a porovnání za podobných podmínek.',
     'Při opakovaném problému řeš příčinu společně s projektem a odborníkem. Jasný popis místa a okolností je rychlejší než přemalování skvrny bez zjištění, odkud se bere voda.'],
    'EPA, údržba, voda a vlhkost; U.S. DOE, provoz a údržba větrání.',
    'wet mold vent',
    ['Jaký záznam pomůže při opakovaném vlhnutí v rohu?','Fotka místa, čas, počasí a údaje o teplotě a vlhkosti během výskytu.','Pouze značka barvy na stěně.','Pouze roční průměr venkovní teploty.','Důležité je odlišit vazbu na déšť, chladný povrch nebo provoz. K tomu pomáhají srovnatelné záznamy.'],
    photo('interior','Obytná místnost v modelovém domě s velkým oknem a venkovním stíněním.','Během prvního léta si ověř, kdy a odkud přichází slunce a jak funguje stínění.'));

  page('dispozice-interieru','Obývák, ve kterém se dá projít',
    'Začni tím, co se v místnosti běžně děje. U našeho domu vede cesta od dveří k terase přes obývák. Pohovka, stůl i koberec se musí vejít vedle téhle cesty.',
    ['Nejdřív zakresli otvírání dveří, okna a cesty. Až potom rozmísti velký nábytek. Vedle počtu míst k sezení sleduj, jestli se člověk dostane k oknu, ke knihovně a k úložným věcem, aniž pořád posouval židli. Zkus na skutečné podlaze páskou vyznačit půdorys pohovky včetně přesahu područek.',
     'Seskup sezení kolem funkce, třeba rozhovoru, čtení nebo výhledu. Koberec může vymezit skupinu, otevřený pás podlahy zase ukáže kudy projít. Při pohledu od vstupu si vyber, co bude místnosti dominovat. Může to být okno, obraz nebo knihovna. Vedlejší prvky ji nemusí velikostí ani barvou přebíjet.',
     'V modelu porovnej dva návrhy. Za dobrého dne obývák vyzkoušej se světlem z oken a večer jen s lampami. Požadavky na přístupnost a průchozí prostor přizpůsob tomu, kdo v domě žije. Pohyb s chodítkem, kočárkem nebo velkým tácem potřebuje víc místa než prázdný půdorys napovídá.'],
    'Funkční návrh dispozice a modelové porovnání. Zákonné požadavky viz vyhláška č. 146/2024 Sb.',
    'building living lighting',
    ['Co porovnáš dřív než barvu velké pohovky?','Její půdorys, využití a skutečnou cestu od vstupu k dalším místům.','Jenom to, zda ladí s vázou.','Pouze to, jestli se vejde na jednu stěnu.','Kus nábytku může rozměrově sedět u stěny a přitom zablokovat běžný pohyb.'],
    room(0));

  page('kuchyn-a-jidelna','Kuchyň od nákupu po mytí nádobí',
    'Vyzkoušej v návrhu celý průběh večeře. Vejdeš s nákupem, vyndáš suroviny, omyješ je, připravíš, uvaříš, naservíruješ a nakonec uklidíš.',
    ['Pracovní sled vychází ze skutečných návyků. V našem půdorysu navazuje lednice, odkládací plocha, dřez, hlavní přípravná plocha a vaření. Pomůcka zvaná pracovní trojúhelník spojuje lednici, dřez a varnou plochu. U lineární kuchyně může fungovat přehledná posloupnost v jedné linii. Důležité je, kudy se chodí a které dvířko zrovna může být otevřené.',
     'V jídelně zakresli odsunutou židli i lidi za ní. Stůl, kolem kterého se dá obejít prázdná místnost, se může při stolování stát překážkou. Před objednáním nábytku koordinuj skutečné rozměry přístrojů a servisní mezery, přívody vody, odpad, větrání a umístění světel a zásuvek podle návrhu.',
     'Na pracovní desku má dopadat světlo tak, abys ji při krájení vlastním tělem nezastínil. Závěsné světlo nad jídelním stolem zvol vzhledem k výhledu a poloze stolu. Než definitivně rozhodneš o vývodech, postav si z kartonu obrys skříněk nebo stolu a zkus otevřít dveře i cestu na terasu.'],
    'Podklady pro plánování kuchyně a jídelny, uspořádání pracovišť a pracovní osvětlení.',
    'kitchen dining kitchenlight',
    ['Proč je dobré si do půdorysu zakreslit otevřená dvířka myčky?','Ukážou, zda bude mít člověk přístup a jestli myčka nezablokuje hlavní cestu.','Jen kvůli budoucímu odstínu pracovní desky.','Dvířka na půdorysu nijak neovlivní pohyb.','Stejná kuchyň se v provozu mění podle toho, co je právě otevřené a kde někdo stojí.'],
    room(1));

  page('loznice-a-pracovna','Ložnice, zázemí a místo na práci',
    'V podkroví rozhoduje i výška nad hlavou. Kus nábytku se může vejít v půdorysu a přitom překážet vstávání pod šikminou.',
    ['U postele prověř přístup z potřebných stran a otevření zásuvek nebo skříně. Nízký nábytek může pomoci využít místo pod šikminou. Místa, kde se oblékáš nebo zvedáš z postele, ověř také ve svislém řezu. Pro pokoj v podkroví kontroluj s projektantem dostatečné denní osvětlení, větrání a podmínky předpisů.',
     'Pracovní stůl může být bokem k oknu, aby se zdroj světla neodrážel přímo v monitoru ani nesvítil do očí. Vyzkoušej si skutečnou polohu monitoru a stínění během dne. Mezi stolem a postelí pomůže čitelná hranice, třeba nízká knihovna, jiná poloha světla nebo rozvržení nábytku.',
     'Při výběru pokoje pro spaní zvaž hluk z ulice, techniky i domu. Přes noc se hodí možnost zatemnění a regulace čtecího světla. Skříň s plnými zásuvkami nemusí být v ložnici na druhém konci domu od místa, kde se prádlo pere a skládá. Ověř si rutinu v celém půdorysu.'],
    'Vyhláška o požadavcích na výstavbu. Principy vrstveného osvětlení a modelový návrh zařízení.',
    'building lighting',
    ['Kde v podkroví zkontroluješ místo pro vstávání z postele?','V půdorysu i svislém řezu v místě, kde člověk vstává.','V půdorysu bez výšek.','Na fotce postele z katalogu.','Důležitá je volná plocha i okamžitá výška pod šikminou.'],
    room(2));

  page('svetlo-materialy-a-vaza','Poslední vrstva pokoje. Světlo, povrchy a váza',
    'Hotový pokoj funguje přes den, večer i po příchodu návštěvy. Poslední rozhodnutí patří věcem, které užívání vylepšují i bez přestavby.',
    ['Jednu centrální lampu doplň podle skutečných činností. Celkové světlo usnadní pohyb a úklid. Lokální světlo pomůže u čtení, stolu a pracovní plochy. Měkčí nepřímé světlo může večer zvýraznit stěnu nebo uklidnit kontrast kolem televize. Z místa na pohovce a posteli zkontroluj, zda vidíš přímo do oslňujícího zdroje.',
     'Velké plochy si vyzkoušej na vzorcích při denním i večerním světle. Matný povrch obvykle vytváří méně ostré odlesky. Textilie mohou ztlumit část odrazů zvuku, pocit v místnosti ale ovlivňuje i konstrukční akustika. Materiál posuzuj i podle údržby u vstupu, kuchyně a v mokrých místech.',
     'Vázu zkus na stabilní komodu mimo místo, kudy se nosí nákup nebo kde se otevírají dveře. Kolem ní nech volnou plochu. Vyšší siluetou oživíš nízkou sestavu, blízkou lampou ji můžeš večer nechat vystoupit. Stejnou logiku můžeš použít na obraz či květinu. Jeden večer si projdi všechny pokojové činnosti a oprav to, co tě při běžném používání ruší.'],
    'Vrstvené osvětlení a praktická zkouška dispozice v modelové místnosti.',
    'lighting living',
    ['Co nejlépe ukáže, jestli je čtecí lampa dobře umístěná?','Zkouška z obvyklé polohy s otevřenou knihou a se zhasnutým hlavním světlem.','Pozorování z dveří v poledne.','Počet svítidel na výkrese bez ohledu na jejich směr.','Různé světelné vrstvy plní různé funkce. Ověř je ze skutečné polohy uživatele.'],
    room(0,1,1));

  const terms = {
    'Pozednice':'Dřevěný prvek, přes který se síly z krokví přenášejí do navržené podpory.',
    'Potěr':'Vrstva rozvádějící zatížení nebo vytvářející podklad pro krytinu. Může obklopovat podlahové topení.',
    'Krytí':'Tloušťka krycí vrstvy betonu od povrchu k nejbližší výztuži.',
    'PVC-U':'Neměkčený polyvinylchlorid. Z konkrétního výrobku se ověřuje vhodnost použití.',
    'PE-X':'Zesítěný polyetylen, jeden z materiálů používaných pro potrubí.',
    'EPS':'Expandovaný polystyren. Pro fasádu a podlahu se vybírají odlišné vhodné výrobky podle systému a zatížení.',
    'XPS':'Extrudovaný polystyren. Pro styk se zeminou nebo sokl se volí výrobek odpovídající návrhu a namáhání.',
    'ETICS':'Vnější kontaktní zateplovací systém z navržených a vzájemně kompatibilních vrstev.',
    'Obálka':'Soubor konstrukcí, které oddělují vnitřek od vnějšího prostředí a navazujících zón.',
    'PENB':'Průkaz energetické náročnosti budovy. Používá stanovenou metodiku a předpoklady.',
    'COP':'Topný faktor tepelného čerpadla, poměr tepelného výkonu k příkonu v daném bodě.',
    'Uw':'Součinitel prostupu tepla celým oknem.',
    'Ug':'Součinitel prostupu tepla zasklením.',
    'Sokl':'Spodní část fasády u terénu, výrazně vystavená vodě a mechanickému namáhání.',
    'Překlad':'Nosný prvek převádějící zatížení nad otvorem do podpěr.',
    'Krov':'Nosná konstrukce šikmé střechy.',
    'Ostění':'Boční plochy stavebního otvoru.',
    'Nadpraží':'Horní část stavebního otvoru.',
    'Parapet':'Dolní část stavebního otvoru či související vnitřní nebo vnější prvek.',
    'Prostup':'Místo, kudy potrubí, kabel nebo jiný prvek projde konstrukcí.',
    'Radon':'Přírodní radioaktivní plyn, který může vstupovat do budovy z podloží.',
    'Rosný bod':'Teplota, při které vzduch o daném obsahu vodní páry dosáhne nasycení.',
    'Tlaková zkouška':'Měření průtoku při rozdílu tlaků pro posouzení vzduchotěsnosti obálky.',
    'Rekuperace':'Zpětné získávání části tepla z odpadního vzduchu.',
    'Sifon':'Vodní uzávěra, která brání prostupu plynů z kanalizace do místnosti.',
  };
  lessons.push(
    {chapter:7,id:'slovnicek',title:'Slovníček k příručce',intro:'Rychlé vysvětlení pojmů z výkresů a stavby.',body:[]},
    {chapter:7,id:'pracovni-list',title:'Pracovní list pro plán stavby',intro:'Stáhni si stručný plán etap a vezmi si ho k rozhovoru s projektantem nebo stavbyvedoucím.',
      body:['Ke každé etapě patří předpoklad zahájení, kontrola před pokračováním a místo pro vlastní poznámky. Pořadí kontrol v listu odpovídá postupu stavby v knize.',
        'Pracovní list slouží k plánování a výuce. Rozměry, bezpečnost, skladby a provedení pro skutečnou stavbu určí projekt a odpovídající odborníci.'],
      download:['house/plan-stavby.pdf','Stáhnout pracovní plán stavby (PDF)'],sources:cite('law design wet')},
    {chapter:7,id:'zdroje',title:'Předpisy a technické zdroje',intro:'České stavební postupy ověř podle aktuálního znění předpisů a přechodných ustanovení.',
      body:['Odkazy na zahraniční stavebně-fyzikální materiály v knize vysvětlují fyziku či ověřování. Požadavky na stavbu v ČR určuje české právo, příslušné technické podklady a dokumentace konkrétního záměru.',
        'Výpočty v knize jsou záměrně zjednodušené. U každého modelu je uvedeno, co vstupy a výsledek znamenají. Výukové kresby nemají stavební měřítko.'],
      sources:cite('law amendment design building permit approval radon penb heat flow wet bridge vent recovery')},
    {chapter:7,id:'procvicovani',title:'Procvičování k příručce',intro:'Ověř si výkresy, fyziku i návaznosti prací na příkladech z knihy.',
      body:['Otázky navazují na výukové lekce a mají vysvětlené odpovědi. Můžeš si vybrat test, dril nebo banku otázek.'],showPractice:true}
  );
  const track = [
    ['plan-stavby','pozemek','projekt-a-urad'],
    ['vytyceni-domu','vytyceni-a-vykop','zaklady','prostupy-pod-deskou','betonaz-desky','ulozeni-betonu','hydroizolace-desky'],
    ['prvni-rada-zdiva','zdivo-a-strop','strecha'],
    ['okno-a-napojeni','skladba-steny'],
    ['elektrika-a-koordinace','pricky-a-omitky','podlahove-topeni','vysychani','koupelna-pod-obkladem','podlahy-a-dvere','teren-a-sokl'],
    ['predani-a-kolaudace'],
    ['dispozice-interieru','kuchyn-a-jidelna','loznice-a-pracovna','svetlo-materialy-a-vaza'],
  ];
  const details = {
    'plan-stavby':['navaznosti','kontroly-pred-zakrytim'],
    'projekt-a-urad':['pudorys-a-rez','svepomoci','drevena-dilna'],
    'zaklady':['zaklady-varianty'],
    'hydroizolace-desky':['radon'],
    'strecha':['co-drzi-dum'],
    'okno-a-napojeni':['detail-okna'],
    'skladba-steny':['detail-skladby-steny','tepelny-most','tesnost-a-vlhkost','ztrata-tepla'],
    'elektrika-a-koordinace':['detail-tras-rozvodu','voda-odpady','vetrani','rekuperace','tepelne-cerpadlo'],
    'podlahove-topeni':['detail-topnych-okruhu'],
    'koupelna-pod-obkladem':['detail-koupelny'],
    'teren-a-sokl':['voda-pod-domem'],
    'predani-a-kolaudace':['prohlidka-domu','penb-a-ucty','prvni-rok'],
    'svetlo-materialy-a-vaza':['letni-slunce','rosny-bod'],
  };
  const path=track.flat();
  const byId=new Map(lessons.map(lesson=>[lesson.id,lesson]));
  track.forEach((group,chapter)=>{
    for(const id of group){
      byId.get(id).chapter=chapter;
      for(const child of details[id]??[]){
        const detail=byId.get(child);
        detail.chapter=chapter;
        detail.parent=id;
      }
    }
  });
  for(const entry of quiz){
    const lesson=byId.get(entry.id.slice('house-'.length));
    entry.topic=sections[lesson.chapter];
  }
  return {
    id:'dum-v-rezu',title:'Dům v řezu',subtitle:'Obrazová příručka stavby rodinného domu',
    description:'Sleduj jeden zděný dům od prvního výkopu až po vybavené pokoje. Odkryj materiály v řezu a zjisti, co ověřit, dokud jsou vidět.',
    cover:'house/cover.webp',coverAlt:'Architektonický řez rodinným domem s obytným podkrovím a odkrytými místnostmi.',
    sections,lessons,quiz,terms,stages,path,details,overviewLink:['Začít od přípravy','plan-stavby'],practiceId:'dum-v-rezu-test',practiceHeading:'Procvičování k Domu v řezu',
    featured:[],
  };
})();
