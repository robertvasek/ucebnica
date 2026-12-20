'use strict';

window.HOUSE_BOOK = (() => {
  const sources = {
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
  const sections = ['Čteme dům','Pozemek a příprava','Základy a nosná konstrukce','Obálka a vnitřní klima','Technika domu','Stavba krok za krokem','Předání a provoz','Přílohy'];
  const lessons = [];
  const quiz = [];
  function cite(keys) {
    return keys.split(' ').map(key => {
      const [label,url] = sources[key];
      return {label,url};
    });
  }
  function page(chapter,id,title,intro,body,reference,keys,check,figure = {}) {
    const [question,correct,wrongA,wrongB,answer] = check;
    lessons.push({chapter,id,title,intro,body,citation:reference,sources:cite(keys),question,answer,...figure});
    quiz.push({id:'house-'+id,text:question,topic:sections[chapter],options:[correct,wrongA,wrongB],correct:[0],explanation:answer});
  }
  const lab = interactive => ({interactive});
  const photo = (name,photoAlt,caption) => ({photo:'house/'+name+'.webp',photoAlt,caption});
  const notes = (...example) => ({example});

  page(0,'prohlidka-domu','Co je schované za povrchem domu',
    'Představ si stejný dům pětkrát. Jednou sleduješ, kudy nese tíhu. Podruhé tě zajímá déšť, potom teplo, vzduch a nakonec instalace.',
    ['Obálka odděluje vytápěný vnitřek od venkovního prostředí, zeminy a případných nevytápěných prostor. V řezu sleduj její uzavřený obvod. V domě s nevytápěnou půdou může vést stropem přízemí, v domě s obytným podkrovím střechou.',
     'Jedna součást může plnit víc úloh. Stěna přenáší zatížení, obvykle také omezuje únik tepla a společně s navazujícími detaily pomáhá chránit před deštěm. Na každou úlohu se dívej samostatně. V místě okna nebo prostupu se materiál změní, funkce však musí pokračovat.',
     'V průvodci používáme modelový český rodinný dům bez suterénu s obytným podkrovím. Otoč si ho a vyber systém. Číslem pod modelem přiblížíš místo v konstrukci. Prosvícením si zobrazíš i vedení za povrchem. Model je výukový, skutečné dimenze, skladby a provedení řeší projekt pro konkrétní místo.'],
    'U.S. DOE, přenos tepla a vlhkosti obálkou; příloha k vyhlášce o dokumentaci staveb pro konkrétní výkresy.',
    'heat flow design',
    ['Kde vede tepelná obálka nad nevytápěnou půdou, když je izolace v nejvyšším stropu?','Po stropu mezi vytápěnými místnostmi a půdou.','Vždy po vnější krytině střechy.','Pouze po vnějším líci fasády.','Tepelná hranice sleduje vytápěný objem. Pokud je půda mimo něj, prochází nejvyšším stropem.'],
    lab('systems'));

  page(0,'pudorys-a-rez','Jeden dům, půdorys a dva odlišné pohledy',
    'Půdorys je vodorovný řez. Ukáže uspořádání na podlaží. Svislý řez podél označené linie ukáže výšky a návaznosti.',
    ['Nejdřív se podívej po řezové čáře A–A a jejích šipkách. Říkají, kudy prochází rovina řezu a ze které strany se díváš. Silněji kreslené části zpravidla označují konstrukce, které řez protíná. Další obrysy mohou být až v pohledu za nimi.',
     'Výška ±0,000 se v příkladu vztahuje k dokončené podlaze přízemí. Když porovnáváš kóty, vyhledej, zda platí k hotovému povrchu nebo k nosné konstrukci. To umí změnit výšku prahu i prostor pro podlahové vrstvy.',
     'Ve schématu přepni podlaží a sleduj, která stěna, schodiště nebo instalační prostor leží nad stejným místem. Koordinaci je levnější udělat na dvou výkresech než po betonáži.'],
    'Vyhláška o dokumentaci staveb, výkresová část pro pozemní stavby.',
    'design law',
    ['Na kterém výkresu nejlíp ověříš výškový rozdíl mezi podlahou přízemí a podlahou podkroví?','Ve svislém řezu procházejícím oběma podlažími.','Pouze v půdorysu přízemí.','Výhradně v mapě katastru.','Svislý řez ukazuje výšky ve stejné referenci. Půdorys ukazuje především dispozici podlaží.'],
    lab('plans'));

  page(0,'co-drzi-dum','Kam jde tíha střechy',
    'Střecha, sníh, lidé i nábytek zatěžují konstrukci. Tíha se musí přenést po spojité cestě až do zeminy.',
    ['V nejjednodušším modelu se zatížení střechy přenáší z krokví přes uložení do stěn nebo nosníků. Nosné prvky předávají zatížení základům a základy podloží. Odlišný krov může mít odlišné uložení a jiné vodorovné síly.',
     'Příčka dělí místnosti, nosná stěna přenáší zatížení. Vizuálně mohou vypadat podobně. Před bouráním, vyřezáním otvoru nebo drážkou v nosném prvku je rozhodující výkres, ověření skutečného stavu a posouzení statika.',
     'Vítr přidává vodorovné síly a může střechu nadzvedávat. Ztužení a kotvení musí fungovat i v etapě, kdy ještě nejsou dokončené všechny prvky. O pořadí montáže rozhoduje konstrukční řešení.'],
    'Technické požadavky na mechanickou odolnost a stabilitu ve stavebním zákoně a prováděcím předpisu; stavebně konstrukční dokumentace.',
    'law building design',
    ['Proč nelze podle tloušťky samotné poznat, zda lze stěnu vybourat?','O její úloze rozhoduje skutečná nosná soustava a posouzení.','Každá tenká stěna je automaticky nenosná.','O bourání rozhoduje barva omítky.','Přenos zatížení závisí na uložení a návaznostech. Potřebuješ ověření skutečného stavu a statické posouzení.'],
    lab('structure'));

  page(1,'pozemek','První výkres začíná mimo dům',
    'Než vybereš půdorys, projdi si pozemek. Důležité jsou přístup, terén, sítě a pravidla místa.',
    ['V katastru ověř parcelu a práva, která mohou mít vliv na stavbu. U obce nebo stavebního úřadu ověř platnou územně plánovací dokumentaci a místní podmínky. Vyznač si právně zajištěný přístup i prostor pro samotnou stavbu.',
     'Vyjádření k sítím řeší s jejich správci projektant nebo stavebník podle dohody. Orientační mapa nenahrazuje vytyčení před výkopy. Podklad pro založení vychází z průzkumu podloží, vody a historie místa.',
     'Pozoruj, kam teče voda po dešti, kudy se dostane technika a co sousední stavba stíní. Jednoduchá dispozice na papíře může vyžadovat složité opěrné konstrukce, pokud ji zasadíš do svahu bez přípravy.'],
    'ČÚZK, poskytování údajů z katastru; stavební zákon a Portál stavebníka.',
    'cadastre law permit',
    ['Stačí k bezpečnému výkopu čára sítě v obecné mapě?','Ne, ověřím podklady správce a potřebné vytyčení.','Ano, každá mapa garantuje centimetrovou přesnost.','Ano, pokud výkop povede jen na vlastní parcele.','Mapa pomáhá s orientací. Přesná poloha a podmínky práce se ověřují se správci a podle podkladů pro konkrétní staveniště.'],
    notes(['Ověřit na mapě','Parcela, orientace, přístup, širší vztahy.'],['Ověřit na místě','Terén, voda, příjezd, okolní stavby.'],['Před návrhem','Územní podmínky, správci sítí a průzkumy.']));

  page(1,'radon','Podloží pouští do domu víc než vodu',
    'Radon je neviditelný radioaktivní plyn. Ze zeminy může do domu pronikat zejména netěsnostmi konstrukcí v kontaktu s podložím.',
    ['Radonová mapa má informační hodnotu pro oblast. Radonový index vlastního stavebního pozemku se zjišťuje měřením v místě. Posuzuje se koncentrace v půdním vzduchu i propustnost zeminy pro plyny.',
     'Projektant z výsledku a koncepce domu vybere vhodná opatření. Závisí také na skladbě, prostupech, případném podlahovém vytápění a podmínkách pod budovou. Kritický je souvislý detail tam, kde z podloží vstupují potrubí.',
     'Před zakrytím si podle projektu nech zkontrolovat spojitost vrstvy a prostupy. Ve stávajícím nebo hotovém domě je informací o skutečné expozici měření radonu ve vnitřním vzduchu.'],
    'SÚJB, radonový index a opatření; SÚRO, měření pozemku.',
    'radon',
    ['Potvrdí barva oblasti na mapě radonový index konkrétní parcely?','Nepotvrdí. Index konkrétního stavebního pozemku se zjišťuje měřením.','Ano, každá parcela v oblasti má stejný index.','Ano, radon zjistíš podle vlhké omítky.','Regionální mapa je orientační. Podmínky pro návrh opatření se určují pro konkrétní pozemek.'],
    lab('ground'));

  page(1,'projekt-a-urad','Povolení a výkres pro stavbu mají jiný úkol',
    'Modelový případ je nový běžný rodinný dům v Česku. Podmínky konkrétního záměru ověř podle účinného znění a s projektantem nebo stavebním úřadem.',
    ['Před podáním projdi požadavky území, doklady k pozemku, sítě a dotčené zájmy. Pro běžný nový rodinný dům řešíš povolení záměru. Žádosti a podklady lze podat prostřednictvím Portálu stavebníka.',
     'Dokumentace pro povolení a dokumentace pro provádění stavby mají různé účely. Pro stavbu jsou zásadní prováděcí detaily: uložení nosníků, spáry, prostupy, osazení oken a křížení rozvodů. Povinný rozsah a výjimky si ověř pro vlastní záměr.',
     'Při dohodě o dodávce si ujasni, kdo odpovídá za odborné vedení a kdo kontroluje práci pro stavebníka. U stavby pro bydlení prováděné svépomocí vyžaduje stavební zákon odborné vedení stavby stavbyvedoucím. Po zahájení eviduj schválené změny a verze výkresů.'],
    'Stavební zákon, zejména § 159 a § 160, povolování záměrů a příloha č. 2; 131/2024 Sb.; novela a přechodná ustanovení.',
    'law amendment design permit',
    ['Proč si ještě před realizací vyžádat detail izolace a prostupů?','Aby měly navazující profese společně ověřené řešení, dokud jde věc změnit na výkrese.','Protože všechny domy používají stejný detail.','Protože detail slouží pouze jako obrázek k inzerátu.','Jednotlivý detail řeší místo, kde se stýká více vrstev, materiálů a odpovědností.'],
    notes(['Povolení','Posouzení a povolení konkrétního záměru.'],['Prováděcí dokumentace','Podklady pro provedení a koordinaci profesí.'],['Změnový list','Co se mění, kdo změnu odsouhlasil a které výkresy platí.']));

  page(2,'zaklady','Základy se vybírají podle podloží a domu',
    'Základová deska v řeči stavebníků může znamenat různá řešení. Deska nad základovými pásy a skutečná nosná základová deska mají odlišnou úlohu.',
    ['Pásy obvykle vedou pod liniovými nosnými prvky a přenášejí jejich zatížení do zeminy. Samostatná podlaha na terénu vedle nich může mít jinou funkci. Nosná základová deska roznáší zatížení přes plošný prvek, pokud je na to navržená.',
     'Návrh potřebuje zatížení, vrstvy zeminy, podzemní vodu, podmínky mrazu a vliv okolních staveb. Nerovnoměrné sedání je důležité i tehdy, když samotná zemina unese průměrné zatížení.',
     'Před betonáží se podle dokumentace kontroluje například podklad, výztuž, uložení, krytí, poloha prostupů a koordinace s odbornými profesemi. Po zakrytí už mnoho z toho nejde ověřit bez zásahu.'],
    'Stavební zákon, mechanická odolnost a stabilita; stavebně konstrukční řešení v dokumentaci.',
    'design building law',
    ['Proč nestačí okopírovat základy ze sousední stavby?','Zatížení, voda a vlastnosti podloží se mohou lišit.','Protože všechny domy mají shodnou únosnost.','Výběr základu závisí jen na půdorysné ploše.','Návrh založení spojuje chování konkrétní konstrukce a podloží, včetně sedání a vody.'],
    lab('foundation'));

  page(2,'voda-pod-domem','Čtyři cesty, kterými se voda dostane dolů',
    'Vedle vody padající ze střechy řeší dům srážkovou vodu po povrchu terénu, vzlínání a případný tlak podzemní vody.',
    ['Dešťová voda se má zachytit a odvézt do místa řešeného projektem. Pro vodu v okolí základů se nejdřív řeší uspořádání povrchu a odtok, potom ochrana konstrukce podle průzkumu.',
     'Kapilární vzlínání je nasávání vody drobnými póry. Kapilárně přerušující vrstva je jiný princip než vodotěsná izolace proti tlaku vody. U skutečné stavby je důležitá spojitost a vhodnost pro konkrétní namáhání.',
     'Drenáž kolem základů dává smysl jen tam, kde je navržená pro dané podmínky, má funkční a dovolený odtok a dá se udržovat. V úvahu patří také ochrana sousedních pozemků a staveb.'],
    'U.S. DOE, pohyb vlhkosti a kapilární přerušení; vodní zákon a místní požadavky.',
    'capillary flow water building',
    ['Může samotný hrubý podsyp nahradit navrženou vodotěsnou ochranu proti tlakové vodě?','Ne. Omezení vzlínání a ochrana proti tlakové vodě jsou různé úlohy.','Ano, každý štěrk je vodotěsný.','Ano, pokud je půda suchá v den betonáže.','Podsyp může omezit kapilární přenos. Vodotěsnost při tlaku vody řeší vhodný systém podle skutečného namáhání.'],
    {...lab('rain'),...photo('rain','Malý dům v dešti, se svodem a terénem u fasády.','Sleduj celou trasu vody od krytiny až po místo, kde se bezpečně vsakne nebo odvede.')});

  page(2,'zdivo-a-strop','Strop stojí na tom, co je pod ním',
    'V hrubé stavbě začnou být vidět otvory, nosníky a budoucí schodiště. Některé detaily se zakryjí už při další betonáži.',
    ['Překlad přenáší zatížení nad otvorem do podpěr po stranách. Strop přenáší jiné síly podle své konstrukce a směru uložení. Uložení prvků, otvory a podporování během stavby patří do prováděcí dokumentace.',
     'Než se osadí strop, porovnej pozice šachet, schodiště a větších prostupů s půdorysem obou podlaží. Pokud něco nevychází, nesnaž se to napravit drážkou v nosném prvku bez posouzení.',
     'Před pokračováním nech ověřit rozměry otvorů pro okna a dveře, úrovně podlah a detaily styku nosných prvků s obálkou. Změnu proti výkresu zaznamenej s důvodem, autorem a datem.'],
    'Stavebně konstrukční řešení v prováděcí dokumentaci; požadavky na stabilitu a provádění stavby.',
    'design building law',
    ['Kdy se má ověřit, že šachta opravdu projde oběma podlažími?','Než se zakryje nebo dokončí konstrukce, do které má být prostup vložen.','Po namontování finální podlahy.','Stačí v den objednávky sanity.','Kontrola mezi profesemi a podlažími má proběhnout před zásahem do nosné konstrukce.'],
    photo('build','Rozestavěný rodinný dům se zděnými konstrukcemi a připravovanou střechou.','V hrubé stavbě se kontrolují návaznosti, které po zakrytí přestanou být vidět.'));

  page(2,'strecha','Střecha musí unést, ochránit a odvést',
    'Krov nebo jiná nosná soustava drží střechu. Krytina odvádí déšť. V obytném podkroví střecha zároveň tvoří tepelnou část obálky.',
    ['U šikmé střechy čti skladbu od interiéru až ke krytině. Samostatně vyhledej nosnou konstrukci, tepelnou izolaci, vzduchotěsnou a vlhkostní koncepci, odvod případné vody pod krytinou a detaily větrání skladby, jsou-li navržené.',
     'Úžlabí, prostupy, napojení na stěnu a okap jsou místa, kde se geometrie změní a voda se soustředí. Správný detail zajistí návrat vody ven i pod vnějším povrchem. U jiné střechy platí jiná skladba a způsob odvodnění.',
     'Po zhotovení se snadno vidí vnější krytina. Napojení pod ní kontroluj v době, kdy je přístupné. I dobrý návrh selže, když jedna profese rozpojí vrstvu, na kterou má navázat druhá.'],
    'Building Science Corporation, odvod vody v obálce; EPA, střechy a vlhkost při provádění.',
    'rain wet design',
    ['Proč si při stavbě vyfotit detail napojení pod krytinou?','Po zakrytí je špatně přístupný a ovlivňuje, kudy voda odteče.','Krytina vždy zachytí všechnu vodu bez ohledu na detaily.','Fotografie nahradí kontrolu únosnosti krovu.','Oplechování, membrány a prostupy se mají zkontrolovat před zakrytím. Fotka je užitečný záznam, nikoli náhrada kontroly.'],
    photo('roof','Šikmá střecha s plechovou krytinou, okapem a návazností na fasádu.','Na hotovém povrchu nevidíš, jak je pod ním vyřešená voda u okapu a prostupů.'));

  page(3,'skladba-steny','Stěna jako soubor vrstev',
    'Výukový detail ukazuje jednu příkladovou zděnou stěnu s vnějším zateplením. Každou vrstvu můžeš samostatně zvýraznit a přečíst si, za co odpovídá.',
    ['Vnitřní omítka může u vhodné skladby tvořit součást vzduchotěsné roviny. Nosné zdivo přenáší zatížení. Zateplení omezuje tok tepla. Vnější souvrství chrání fasádu před počasím podle konkrétního systému.',
     'Tloušťka vrstvy a tepelná vodivost určují její tepelný odpor. U stejného materiálu vyšší tloušťka znamená větší odpor. V celé skladbě záleží také na povrchových odporech, jiných vrstvách a detailech.',
     'Vlhkostní návrh závisí na materiálech, podmínkách a schopnosti vysychat. U lehké dřevostavby mohou stejné funkce zajišťovat jiné vrstvy, v jiném pořadí a s jinou cestou odvodu deště.'],
    'U.S. DOE, tepelná izolace a tepelný odpor; EPA, řízení vlhkosti v konstrukcích.',
    'insulation heat wet',
    ['Co se stane s tepelným odporem stejné vrstvy izolace, když její tloušťku zdvojnásobíš?','Přibližně se zdvojnásobí, pokud zůstává stejná tepelná vodivost.','Přibližně klesne na polovinu.','Zůstane stejný, protože název výrobku se nezměnil.','Pro homogenní vrstvu je tepelný odpor tloušťka dělená tepelnou vodivostí. Výsledek platí pro tuto vrstvu, ne automaticky pro celý dům.'],
    lab('wall'));

  page(3,'ztrata-tepla','Kolik tepla projde jednou stěnou',
    'Součinitel prostupu tepla U vyjadřuje, kolik tepla prochází jedním metrem čtverečním při rozdílu teplot jeden kelvin. Nižší U znamená menší prostup tepla.',
    ['V učebním modelu násobíš U, plochu a rozdíl teplot. Stěna o ploše 40 m² a U = 0,25 W/(m²·K) při rozdílu 20 K propouští 200 W. Výkon ve wattech udává tok tepla v dané chvíli.',
     'Energie za čas je jiný údaj. Při stálých 200 W po dobu pěti hodin projde 1 kWh. Ve skutečné budově se rozdíl teplot i provoz obvykle mění.',
     'Tento výpočet platí pro zvolený prvek ve zjednodušeném ustáleném stavu. Dimenzování vytápění zahrnuje další konstrukce, ztráty větráním a infiltrací, tepelné mosty a návrhové podmínky.'],
    'U.S. DOE, přenos tepla a ukazatele U/R; Passive House Institute, tepelné mosty.',
    'heat insulation bridge',
    ['Kolik tepla modelově prochází stěnou 40 m² s U 0,25 při rozdílu teplot 20 K?','200 W.','200 kWh za hodinu.','50 W.','Násobíš 40 × 0,25 × 20 a dostaneš okamžitý tok 200 W.'],
    lab('heat'));

  page(3,'tepelny-most','Slabé místo bývá v napojení',
    'Tepelný most je místo, kde teplo proudí ve větší míře než okolní konstrukcí, například kvůli tvaru nebo materiálu. V zimě se tam může ochladit vnitřní povrch.',
    ['Obvyklá místa k prověření jsou sokl, okolí okna, hrana stropu a kontakt střechy se stěnou. U některých detailů určuje problém přerušení izolace. U jiných mění tok tepla geometrie, i když účinnou vrstvu nepřerušíš.',
     'Ve dvojici modelů vyhledej místo, kudy izolace přestala navazovat. Barevné čáry jen ilustrují princip. Skutečné teploty, vliv na energii a vhodnost detailu vyžadují výpočet s konkrétní geometrií a materiály.',
     'Při návrhu se zkoumá i minimální teplota vnitřního povrchu. Plísně mohou vznikat při dlouhodobě zvýšené povrchové vlhkosti ještě předtím, než uvidíš kapky.'],
    'Passive House Institute, výpočet tepelných mostů; EPA, vlhkost a plísně.',
    'bridge heat mold',
    ['Kde se vyplatí hledat tepelný most?','V napojeních, například u hrany stropu a kolem oken.','Výhradně uprostřed homogenní plochy bez změn.','Pouze v místě, kde praskla vodovodní trubka.','Napojení mění tvar nebo materiály a může vytvořit místo se zvýšeným tokem tepla.'],
    lab('bridge'));

  page(3,'rosny-bod','Kdy se na okně udělají kapky',
    'Rosný bod je teplota, při které vzduch s daným množstvím vodní páry dosáhne nasycení. Povrch okna může být chladnější než vzduch v místnosti.',
    ['Při 21 °C a relativní vlhkosti 60 % je rosný bod přibližně 13 °C. Je-li vnitřní povrch skla chladnější, může se na něm srážet voda. Zkus v modelu měnit vlhkost a teplotu povrchu odděleně.',
     'Kondenzace na vnitřní straně může souviset s místní vlhkostí, teplotou povrchu a prouděním. Kondenzace mezi tabulemi skla je jiný případ. Jedno měření vlhkosti uprostřed místnosti také nemusí vystihnout dlouhodobé poměry v chladném rohu.',
     'Model odhaduje povrchovou kondenzaci v klidovém stavu. Nehodnotí riziko uvnitř skladby ani časový průběh. Při opakované vlhkosti hledej zdroj a ověř současně větrání, vodu a stav detailu.'],
    'NWS, Magnusova aproximace; EPA, povrchová kondenzace a vlhkost.',
    'dew mold flow',
    ['Kdy hrozí povrchová kondenzace?','Když povrch dosáhne rosného bodu nebo je ještě chladnější.','Když je povrch vždy teplejší než rosný bod.','Pouze při 100% vlhkosti v celé místnosti.','Vzduch přímo u chladného povrchu se ochlazuje a lokálně může dosáhnout nasycení.'],
    lab('dew'));

  page(3,'okno-a-napojeni','Okno má čtyři styky, které musí fungovat',
    'Okno řeší světlo, teplo, hluk, větrání i déšť. Výsledek ovlivňuje vedle výrobku spára a její napojení na stěnu.',
    ['U okna si všimni hodnoty celého výrobku a hodnot samotného zasklení. V katalogu může být Uw pro celé okno, Ug pro zasklení a g pro celkový prostup sluneční energie zasklením. Ověř, ke kterému výrobku, rozměru a konfiguraci se deklarace vztahuje.',
     'Připojovací spára má umožnit navázat vzduchotěsnou rovinu, tepelně izolovat místo a chránit ho před počasím. Vnější parapet a jeho konce musí odvádět vodu způsobem navrženým pro konkrétní systém.',
     'Před zakrytím spáry si nech ukázat spojení u prahu, ostění a nadpraží. Zároveň ověř, zda připravené venkovní stínění nenaruší izolaci, těsnění nebo přístup k opravě.'],
    'U.S. DOE, energetické parametry oken a vzduchotěsnost otvorů; BSC, odvod vody.',
    'windows opening rain',
    ['Který údaj se vztahuje k prostupu tepla celým oknem?','Uw.','Ug, který patří zasklení.','g, tedy prostup sluneční energie.','Uw zahrnuje celek okna v příslušné deklarované konfiguraci. Ug označuje zasklení.'],
    {...lab('window'),...photo('window','Hotové ostění dřevěného okna v omítané fasádě.','Připojovací spára je po dokončení schovaná. Kontroluj ji v průběhu osazení.')});

  page(3,'letni-slunce','Proč je večer vedro za západním oknem',
    'Sluneční energie prošlá zasklením ohřívá vnitřní plochy. To, kdy přes den přichází, záleží na orientaci a stínění.',
    ['V modelovém domě sleduj východ ráno, jih kolem poledne a západ později odpoledne. Výška slunce se mění s hodinou i ročním obdobím. Západní slunce nízko nad obzorem může projít i pod vodorovnou stříškou.',
     'Venkovní stínění může omezit přímé slunce, než narazí na zasklení. Vhodnost žaluzie, přesahu, okolního stínu nebo úpravy zasklení ovlivňuje místní orientace, výhled, počasí a možnost obsluhy.',
     'Přehřívání neurčuje jediný parametr. Záleží na velikosti oken, g, tepelné akumulaci, větrání, stínění i teple od lidí a zařízení. Kresba ukazuje princip, ne výpočet teplot v místnosti.'],
    'U.S. DOE, stínění oken a energetické parametry zasklení.',
    'shade windows',
    ['Proč na západě nemusí fungovat krátká vodorovná stříška stejně jako na jihu v poledne?','Pozdní západní slunce může být nízko a svítit pod stříšku.','Protože stříška funguje jen v dešti.','Slunce je v každou hodinu stejně vysoko.','Úhel dopadu je jiný. Vodorovný přesah účinněji odstíní výše položené slunce než nízké západní paprsky.'],
    lab('sun'));

  page(3,'tesnost-a-vlhkost','Vzduchotěsnost se kreslí jednou souvislou čarou',
    'Najdi na řezu domu čáru, po které probíhá vzduchotěsná rovina. Sleduj ji přes střechu, okna a konstrukce u země. Kudy bezpečně přejde přes každý spoj?',
    ['Vzduchová netěsnost a difuze vodní páry jsou různé mechanismy. Proud vzduchu může nést vlhkost skrz spáru. Pára může procházet vhodným materiálem i bez přímého proudění. Způsob omezení difuze závisí na skladbě, klimatu a možnostech vysychání.',
     'Řeš především prostupy a místa, kde se materiály mění. Rozvody navrhuj tak, aby zbytečně neprocházely kritickou rovinou. Napojení musí být přístupné ve správné fázi stavby.',
     'Tlaková zkouška měří únik vzduchu při řízeném rozdílu tlaků. S doplňkovou diagnostikou pomůže najít netěsnosti ještě před zakrytím. Nehodnotí přímo déšť ani správný průtok větrací jednotky.'],
    'U.S. DOE, pohyb vlhkosti a tlaková zkouška; EPA, vlhkost v konstrukcích.',
    'flow blower wet',
    ['Co tlaková zkouška obálky sama měří?','Množství vzduchu unikajícího při stanoveném tlakovém rozdílu.','Množství vody protékající střechou při dešti.','Koncentraci radonu v podloží.','Ventilátor vytvoří tlakový rozdíl. Měří se průtok potřebný k jeho udržení.'],
    lab('airtight'));

  page(4,'vetrani','Kudy jde čerstvý vzduch a kudy odchází',
    'V těsném domě je výměna vzduchu samostatný návrhový úkol. V příkladovém domě ji zajišťuje rovnotlaká větrací jednotka.',
    ['Projektovaný přívod obvykle míří do obývacích pokojů a ložnic. Odvod bývá z koupelny, WC a dalších zvolených místností. Mezi místnostmi musí být cesta pro přestup vzduchu, i když se zavřou dveře.',
     'Plán počítá s přívodem venkovního vzduchu, odvodem z domu, prostorem na filtry a vedením rozvodů. Digestoř se řeší samostatně podle typu systému. Po montáži se větrání nastaví a změří, aby navržené průtoky dávaly smysl i ve skutečných místnostech.',
     'Větrání neřeš improvizovanými netěsnostmi. Při souběhu se spotřebičem závislým na vzduchu z místnosti se musí řešit i tlakové poměry a bezpečnost spalin podle projektu.'],
    'U.S. DOE, způsoby celodomovního větrání; EPA, větrání a kvalita vnitřního vzduchu.',
    'vent ducts wet',
    ['Proč je důležité domyslet průchod vzduchu mezi místnostmi?','Aby se vzduch dostal od přívodu k odvodu i při zavřených dveřích.','Protože by výměník jinak zvyšoval venkovní teplotu.','Pouze kvůli měření elektrického příkonu.','Přívod a odvod mohou být v různých místnostech. Vzduch potřebuje navrženou trasu.'],
    lab('air'));

  page(4,'rekuperace','Co výměník skutečně předává',
    'Výměník odebírá část tepla odcházejícímu vzduchu a přenáší je na přiváděný vzduch. Model předpokládá, že se oba proudy přímo nemíchají.',
    ['Při vyrovnaných průtocích, pokojové teplotě 21 °C, venkovní teplotě 0 °C a zvolené teplotní účinnosti 80 % vyjde v jednoduchém modelu přívod asi 16,8 °C. Rozdíl 21 K se v přívodu využije z osmdesáti procent.',
     'Skutečné hodnoty mění průtoky, stav filtrů, námraza, bypass, ztráty v potrubí a konkrétní zkušební podmínky jednotky. Teplotní účinnost není údaj o procentu úspory energie celého domu.',
     'Při předání si nech ukázat nastavení, přístup k filtrům a způsob záznamu průtoků. Princip pochopíš z modelu, vhodnost a dimenzi určí projekt vzduchotechniky.'],
    'U.S. DOE, celodomovní větrání a definice teplotní účinnosti.',
    'vent recovery',
    ['Znamená teplotní účinnost výměníku 80 %, že dům spotřebuje o 80 % méně energie?','Ne. Je to parametr přenosu tepla za stanovených podmínek větrání.','Ano, platí to pro veškerou energii budovy.','Ano, stačí mít otevřený bypass.','Výměník ovlivňuje část tepelných ztrát větráním. Dům má i jiné ztráty a spotřeby.'],
    lab('recovery'));

  page(4,'tepelne-cerpadlo','Proč má tepelné čerpadlo zvlášť příkon a výkon',
    'Tepelné čerpadlo přesouvá teplo z chladnějšího prostředí do teplejšího. K tomu potřebuje hnací energii, typicky elektřinu.',
    ['V jedné chvíli čerpadlo spotřebovává třeba 2 kW elektrického příkonu a předává do vytápění 6 kW tepelného výkonu. Jeho topný faktor COP je v tomto příkladu 3. Zbytek tepelného toku pochází z okolního zdroje, ve zjednodušeném bilančním modelu.',
     'COP patří ke konkrétním podmínkám. Výsledek se mění s teplotou zdroje, požadovanou teplotou otopné vody a chováním systému za provozu. Sezónní ukazatel popisuje jiné období a má vlastní metodiku.',
     'Před volbou výkonu se stanoví návrhová tepelná ztráta domu. Zároveň se řeší soustava otopných ploch, ohřev vody, hluk, umístění a skutečné provozní podmínky.'],
    'U.S. DOE, princip a provoz tepelných čerpadel; MPO, posuzování energetické náročnosti.',
    'pump penb heat',
    ['Čerpadlo dodává 6 kW tepla při 2 kW elektrického příkonu. Jaký je modelový COP?','3.','4.','12.','Topný faktor je tepelný výkon dělený příkonem ve stejném provozním bodu.'],
    lab('pump'));

  page(4,'voda-odpady','Tlakem voda dovnitř. Samotíží odpad ven.',
    'Vodovod, odpad a dešťová voda mohou jít domem blízko sebe. Každý z nich však řeší jinou cestu a jiné provozní podmínky.',
    ['Vodovod vede vodu k odběrným místům. U něj tě zajímají uzávěry, možnost údržby, izolování a ochrana podle projektu. Odpadní voda se na mnoha úsecích odvádí samospádem. Trasa potřebuje koordinovat sklon, větrání a přístup pro čištění.',
     'Sifon drží vodní uzávěru mezi odpadem a místností. Když vyschne nebo nefunguje větrání části odpadu, může se objevit zápach. Pokud se závada opakuje, je potřeba ověřit příčinu i celý dotčený úsek.',
     'Před zakrytím rozvodů si nech doložit výsledky předepsaných zkoušek podle projektu, zapojení a polohu spojů. Voda pod podlahou či ve stropu se později hledá výrazně hůř.'],
    'EPA, prevence úniků vody a kontroly před zakrytím; projekt a prováděcí dokumentace.',
    'wet water design',
    ['Proč si ještě před zakrytím rozvodů zaznamenat trasu a polohu spojů?','Kvůli kontrole, pozdější údržbě a bezpečným zásahům do konstrukce.','Záznam automaticky nahrazuje zkoušku těsnosti.','Protože zakrytá trasa se po roce sama vyznačí na stěně.','Fotografie a skutečný výkres pomáhají rozvody lokalizovat. Funkční zkoušky mají jinou úlohu.'],
    lab('plumbing'));

  page(4,'elektrika-a-koordinace','Rozvody se mají potkat nejdřív ve výkresu',
    'Stropem může vést elektřina, osvětlení, potrubí i vzduchotechnika. I když každý výkres samostatně sedí, v součtu se trasy mohou křížit.',
    ['Projektant koordinuje zejména stropní prostory, přístup k zařízení, šachty a průchody obálkou. Jestliže je nutné projít nosným prvkem nebo požárně dělící konstrukcí, řeší se přesný detail a návazné požadavky před provedením.',
     'Elektroinstalaci provádí odpovídajícím způsobem kvalifikovaní lidé. Pro předání si nech doložit požadovanou dokumentaci a revizi, popis okruhů v rozvaděči a návody. Konkrétní dimenzování a zásahy patří do odborného návrhu.',
     'Z pohledu uživatele je užitečné vědět, co je na kterém okruhu, kde vypnout přívod a kam v budoucnu nevrtat bez ověření. Ulož si podklady skutečného provedení mimo samotné staveniště.'],
    'Nařízení vlády č. 190/2022 Sb.; vyhláška o dokumentaci staveb; EPA, koordinace rozvodů a přístup k opravám.',
    'electrical design wet',
    ['Co uděláš, když se podle dvou výkresů potrubí a nosník nevejdou do stejného podhledu?','Nechám koordinovat trasy a ověřit změnu dotčenými projektanty.','Na místě vyříznu část nosníku.','Zruším výkres, který byl vytištěn později.','Změna trasy může mít statické, požární i provozní dopady. Je potřeba sjednotit řešení mezi profesemi.'],
    lab('coordination'));

  const stages = [
    {name:'Zadání a pozemek',shape:0,needs:'Cíl, rozpočet včetně rezervy, pozemek a přístup.',
      work:'Prověř omezení území, sítě, terén, vodu a průzkumy. Rozhodni, jaký prostor a standard chceš postavit.',
      gate:'Projektant má aktuální podklady. Nejasný přístup, podloží nebo způsob odvodu vody má vlastní úkol a odpovědnost.',lesson:'pozemek'},
    {name:'Návrh a povolení',shape:0,needs:'Prověřený pozemek a domluvené zadání.',
      work:'Koordinuj dispozici, konstrukci, techniku, energetiku a potřebné souhlasy a povolení.',
      gate:'Platné podklady odpovídají řešení, které bude provedeno. Ověř podmínky pro zahájení.',lesson:'projekt-a-urad'},
    {name:'Prováděcí příprava',shape:0,needs:'Zvolená koncepce a splněné podmínky pro zahájení.',
      work:'Připrav detaily, výkaz rozsahu, harmonogram, způsob odborného vedení stavby a kontrolní body.',
      gate:'Profese pracují ze stejné revize a vědí, kdo převezme jejich zakrývanou práci.',lesson:'kontroly-pred-zakrytim'},
    {name:'Výkopy a založení',shape:1,needs:'Vytyčení, bezpečné staveniště a prováděcí projekt.',
      work:'Připrav staveniště, řeš vodu a zemní práce, založ stavbu podle projektu.',
      gate:'Před betonáží je podle projektu ověřené podloží, rozměry, uložení, výztuž a vynechání prostupů.',lesson:'zaklady'},
    {name:'Deska a prostupy',shape:2,needs:'Převzaté založení a koordinované trasy pod stavbou.',
      work:'Proveď podklad, rozvody a vrstvy u terénu ve správné skladbě a pořadí podle projektu.',
      gate:'Prostupy a izolace u země zkontroluj a zdokumentuj, dokud jsou vidět. Přesné pořadí záleží na skladbě.',lesson:'radon'},
    {name:'Nosná hrubá stavba',shape:3,needs:'Převzatý podklad a splněné technologické podmínky.',
      work:'Vystav nosné stěny, strop a další prvky. Ověř otvory, výšky a vazby mezi podlažími.',
      gate:'Před zakrytím zkontroluj uložení, překlady, styky a schválené prostupy se zodpovědnými lidmi.',lesson:'zdivo-a-strop'},
    {name:'Střecha a uzavření',shape:4,needs:'Připravená a ztužená nosná konstrukce.',
      work:'Zrealizuj střechu, okna a prvky ochrany stavby proti počasí. Koordinuj napojení obálky.',
      gate:'Ověř odvod vody, ochranu vnitřku a spáry oken dřív, než je zakryje navazující vrstva.',lesson:'okno-a-napojeni'},
    {name:'Rozvody a obálka',shape:5,needs:'Koordinované trasy a přístupné kritické detaily.',
      work:'Osazuj rozvody, dokončuj vrstvy obálky a připrav mokré procesy podle harmonogramu.',
      gate:'Před zakrytím proveď dohodnuté zkoušky, kontroly spojů, prostupů a dokumentaci skutečných tras.',lesson:'elektrika-a-koordinace'},
    {name:'Vyschnutí a dokončení',shape:6,needs:'Úspěšné kontroly a dokončené potřebné mokré práce.',
      work:'Vytvoř podmínky pro vysychání. Dokonči povrchy a osazení techniky až při vhodném stavu podkladů.',
      gate:'Změř nebo dolož stav podkladů metodou požadovanou pro konkrétní materiál a povrch.',lesson:'vysychani'},
    {name:'Zkoušky a převzetí',shape:6,needs:'Dokončená zařízení a dohledatelné změny projektu.',
      work:'Ověř funkci techniky, zaznamenej vady, převezmi návody, zkoušky, revize a skutečné provedení.',
      gate:'Před užíváním vyřeš potřebné rozhodnutí a odpovídající doklady pro konkrétní dům.',lesson:'predani-a-kolaudace'},
  ];
  page(5,'plan-stavby','Plán stavby po etapách',
    'Posouvej se po modelové stavbě od pozemku až po převzetí. U každé etapy se mění řez domu a uvidíš, co potřebuješ mít hotové předem a co zkontrolovat potom.',
    ['Tento model předpokládá novostavbu samostatného rodinného domu bez suterénu. Skutečné pořadí a překryvy etap určuje projekt, způsob výstavby, počasí, doba dodávek a technologické podmínky.',
     'U každé etapy si polož tři otázky. Co potřebuje tato parta před nástupem? Co už po ní nepůjde vidět? Co následující parta potřebuje převzít? Tyto odpovědi jsou důležitější než univerzální tabulka týdnů.',
     'Plánek v příloze je pracovní list pro rozhovor s projektantem nebo se stavbyvedoucím. Má místo pro termín, odpovědnou osobu a doklad pro každý přechod.'],
    'Stavební zákon a prováděcí dokumentace pro role a kontroly; EPA, postup stavebních prací a řízení vlhkosti.',
    'law design wet',
    ['Co má kromě data obsahovat důležitý předávací bod v harmonogramu?','Podmínku, odpovědnost a doklad, že se může pokračovat.','Pouze pořadové číslo týdne.','Jenom jméno dodavatele oken.','Předávací bod spojuje hotový stav, kontrolu a předání další profesi.'],
    {...lab('build'),download:['house/plan-stavby.pdf','Stáhnout pracovní plán stavby (PDF)']});

  page(5,'kontroly-pred-zakrytim','Na stavbě jsou věci na několik hodin vidět naposledy',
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

  page(5,'navaznosti','Čekání, dodávky a kritická cesta',
    'Harmonogram není jen seznam činností za sebou. Práce se překrývají, ale některé mohou začít až po splnění konkrétní podmínky.',
    ['Začni seznamem návazností. V modelu se nosná stavba opírá o dokončené založení. Střecha potřebuje připravenou nosnou konstrukci. Dokončení podlah čeká na podklady a jejich stav, i když se mezitím mohou dělat jiné činnosti.',
     'Kritická cesta v jednoduchém síťovém plánu je nejdelší sled závislých prací a určuje nejdřívější dokončení. Zpoždění na větvi s rezervou nemusí pohnout s koncem projektu. Zpoždění na kritické cestě ho při stejných ostatních podmínkách posune.',
     'Model nezohledňuje kapacity part, kalendář práce, počasí, nákupní smlouvy ani skutečné časy zrání. Slouží k otázkám pro plánování, například co vyvolá pozdě objednané okno.'],
    'Model síťového plánování s výslovnými návaznostmi; EPA, pořadí dodávek a podmínky mokrých prací.',
    'wet design scheduling',
    ['Kdy zpoždění jedné souběžné činnosti skutečně posune konec modelové stavby?','Když překročí časovou rezervu své větve nebo nastane na kritické cestě.','Pokaždé o stejný počet dnů.','Nikdy, protože práce probíhají souběžně.','Termín určuje nejpozdější z potřebných souběžných větví. Kratší větev může mít určitou rezervu.'],
    lab('schedule'));

  page(5,'vysychani','Mokrý podklad a termín v kalendáři',
    'Omítky, beton a potěry vnášejí do stavby vodu. Mohou vypadat suché na povrchu, i když uvnitř stále zbývá vlhkost.',
    ['Po uzavření domu je potřeba plán, jak snížit stavební vlhkost. Uspořádej větrání, vytápění nebo odvlhčování podle měřeného stavu a pokynů pro použité materiály. Důležité je dál chránit dům před srážkami a úniky vody.',
     'Pro pokládku povrchu může výrobce předepsat metodu měření a mezní hodnotu. Různé materiály, metody a jednotky se přímo nesrovnávají. Prověř zejména krytiny nebo nátěry, které výrazně omezí vysychání podkladu.',
     'Harmonogram se aktualizuje podle podmínek na místě. Když se zakryje mokrá nebo provlhlá konstrukce, může se problém projevit až během užívání.'],
    'EPA, Moisture Control Guidance, ochrana materiálů a kontrola stavu před zakrytím.',
    'wet mold',
    ['Podklad pod krytinou vypadá suchý. Podle čeho schválíš pokládku?','Podle měření a podmínek pro konkrétní podklad a krytinu.','Podle barvy povrchu za dobrého světla.','Pouze podle počtu dnů v harmonogramu.','Vlhkost uvnitř materiálu se z povrchu nemusí poznat. Rozhoduje vhodná metoda a stanovené podmínky.']);

  page(6,'predani-a-kolaudace','Převzetí od firmy a povolené užívání',
    'Předávací protokol řeší, co předává dodavatel, co bylo vyzkoušeno a co ještě zbývá. Kolaudace řeší povolení užívání v procesu podle stavebního zákona.',
    ['Při převzetí projdi stav na místě se seznamem dokumentů a zařízení. Přijmi návody, výsledky potřebných zkoušek a revizí, skutečné provedení a přehled schválených změn. Vady popiš konkrétně a zapiš termín a odpovědnost.',
     'Pro běžnou modelovou novostavbu rodinného domu počítej s kolaudačním rozhodnutím. Žádost a potřebné přílohy ověř podle účinného znění a podmínek svého záměru. Při zvláštním režimu nebo přechodných ustanoveních se může postup lišit.',
     'Pro život v domě se hodí jednoduchý seznam: kde vypnout vodu a elektřinu, jak obsloužit topení a větrání, kde jsou filtry, kdy kontrolovat odvod vody a koho volat při závadě.'],
    'Stavební zákon, § 230 a následující; Portál veřejné správy, žádost o kolaudaci; MPO, PENB.',
    'law amendment approval penb',
    ['Nahradí protokol o předání stavby od dodavatele potřebné kolaudační rozhodnutí?','Nenahradí. Jde o odlišné kroky.','Ano, pokud je podepsaný oběma stranami.','Ano, pokud dodavatel předal klíče.','Předávací protokol zachycuje plnění mezi stranami. Řízení o užívání vychází ze stavebního zákona.'],
    notes(['Při předání','Funkce, zkoušky, revize, vady a termíny.'],['Pro užívání','Potřebné rozhodnutí a doklady podle konkrétního záměru.'],['Pro provoz','Skutečné trasy, nastavení, návody a kontakty.']));

  page(6,'penb-a-ucty','Co vyčteš z energetického průkazu',
    'PENB je průkaz energetické náročnosti budovy. Hodnotí ji podle dané metodiky. Účet za energii sleduje skutečný provoz a cenu.',
    ['Ve výpočtu se používají sjednocené předpoklady o typickém užívání, vlastnostech obálky a technických systémech. Průkaz vystavuje kvalifikovaný energetický specialista. U novostavby řeš energetiku už v projektu.',
     'Dva stejné domy mohou mít různé skutečné účty podle počtu obyvatel, teploty, ohřevu vody, provozu, počasí a tarifu. Pro rozhovor s dodavatelem si nech vedle třídy vysvětlit, které ukazatele se mění s jeho výbavou.',
     'Při provozní kontrole sleduj hodnoty za srovnatelná období. Měsíční účet bez údajů o počasí nebo změně obsluhy nedovoluje připsat rozdíl jednomu opatření.'],
    'Ministerstvo průmyslu a obchodu, Průkaz energetické náročnosti budovy; zákon č. 406/2000 Sb.',
    'penb heat',
    ['Je roční účet za elektřinu možné určit přesně jen z třídy PENB?','Ne. Účet ovlivňuje skutečné užívání a ceny.','Ano, dvě budovy stejné třídy mají stejný účet.','Ano, PENB zahrnuje reálnou cenu všech budoucích tarifů.','Průkaz hodnotí budovu stanovenou metodikou. Skutečné účty zahrnují ceny i chování obyvatel.']);

  page(6,'prvni-rok','První rok bydlení je další kontrola domu',
    'Hotový dům je potřeba nastavit a pozorovat. Závada se může projevit jen při silném dešti, na začátku topné sezóny nebo v prvních letních vedrech.',
    ['Ulož si záznamy o nastavení techniky a pravidelném servisu. Po silném dešti zkontroluj dostupné části odvodu vody bez riskování práce ve výškách. Při opakovaných mapách nebo zápachu vlhkosti zaznamenej, kdy a za jakých podmínek se jev objevil.',
     'Všímej si teplot, relativní vlhkosti, chování stínění a toho, zda větrání funguje v běžném provozu domácnosti. Užitečnější než náhodné přepínání je jedna změna a porovnání za podobných podmínek.',
     'Při opakovaném problému řeš příčinu společně s projektem a odborníkem. Jasný popis místa a okolností je rychlejší než přemalování skvrny bez zjištění, odkud se bere voda.'],
    'EPA, údržba, voda a vlhkost; U.S. DOE, provoz a údržba větrání.',
    'wet mold vent',
    ['Jaký záznam pomůže při opakovaném vlhnutí v rohu?','Fotka místa, čas, počasí a údaje o teplotě a vlhkosti během výskytu.','Pouze značka barvy na stěně.','Pouze roční průměr venkovní teploty.','Důležité je odlišit vazbu na déšť, chladný povrch nebo provoz. K tomu pomáhají srovnatelné záznamy.'],
    photo('interior','Obytná místnost v modelovém domě s velkým oknem a venkovním stíněním.','Během prvního léta si ověř, kdy a odkud přichází slunce a jak funguje stínění.'));

  const terms = {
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
      body:['Ke každé etapě patří předpoklad zahájení, kontrola před pokračováním a místo pro vlastní poznámky. Schémata půdorysu a řezu pomáhají domluvit se o tom, kudy dům plánuješ číst.',
        'Pracovní list slouží k plánování a výuce. Rozměry, bezpečnost, skladby a provedení pro skutečnou stavbu určí projekt a odpovídající odborníci.'],
      interactive:'build',download:['house/plan-stavby.pdf','Stáhnout pracovní plán stavby (PDF)'],sources:cite('law design wet')},
    {chapter:7,id:'zdroje',title:'Předpisy a technické zdroje',intro:'České stavební postupy ověř podle aktuálního znění předpisů a přechodných ustanovení.',
      body:['Odkazy na zahraniční stavebně-fyzikální materiály v knize vysvětlují fyziku či ověřování. Požadavky na stavbu v ČR určuje české právo, příslušné technické podklady a dokumentace konkrétního záměru.',
        'Výpočty v knize jsou záměrně zjednodušené. U každého modelu je uvedeno, co vstupy a výsledek znamenají. Výukové kresby nemají stavební měřítko.'],
      sources:cite('law amendment design building permit approval radon penb heat flow wet bridge vent recovery')},
    {chapter:7,id:'procvicovani',title:'Procvičování k příručce',intro:'Ověř si výkresy, fyziku i návaznosti prací na příkladech z knihy.',
      body:['Otázky navazují na výukové lekce a mají vysvětlené odpovědi. Můžeš si vybrat test, dril nebo banku otázek.'],showPractice:true}
  );
  return {
    id:'dum-v-rezu',title:'Dům v řezu',subtitle:'Obrazová příručka stavby rodinného domu',
    description:'Odkryj vrstvy domu, sleduj kudy jde teplo, vzduch a voda a projdi si stavbu od výběru pozemku až po předání.',
    cover:'house/cover.webp',coverAlt:'Architektonický řez rodinným domem s obytným podkrovím a odkrytými místnostmi.',
    sections,lessons,quiz,terms,stages,overviewVisual:'explorer',overviewLink:['Plán stavby','plan-stavby'],practiceId:'dum-v-rezu-test',practiceHeading:'Procvičování k Domu v řezu',
    featured:[
      ['pudorys-a-rez','house/interior.webp','Půdorys a řez stejným domem'],
      ['rosny-bod','house/window.webp','Kdy se okno orosí'],
      ['plan-stavby','house/build.webp','Pracovní plán a deset etap stavby']
    ],
  };
})();
