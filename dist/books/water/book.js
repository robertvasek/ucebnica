'use strict';

window.WATER_BOOK = (() => {
  const sources = {
    vmp: ['SPS · Oprávnění vůdce malého plavidla','https://sps.gov.cz/doklady-osob/druhy-prukazu-a-opravneni/vudce-maleho-plavidla'],
    law: ['e-Sbírka · Zákon č. 114/1995 Sb., o vnitrozemské plavbě','https://e-sbirka.gov.cz/sb/1995/114'],
    rules: ['e-Sbírka · Vyhláška č. 67/2015 Sb., pravidla plavebního provozu','https://e-sbirka.gov.cz/sb/2015/67'],
    readable: ['Vyhláška č. 67/2015 Sb. · znění s obsahem a přílohami','https://www.zakonyprolidi.cz/cs/2015-67'],
    exam: ['SPS · Oficiální otázky pro M/M20, S/S20 a oblast C','https://sps.gov.cz/doklady-osob/zkousky-zpusobilosti/soubory-otazek'],
    skills: ['SPS · Osnova praktických dovedností','https://sps.gov.cz/doklady-osob/zkousky-zpusobilosti/osnova-overeni-praktickych-dovednosti'],
    vessel: ['SPS · Malá a rekreační plavidla a jejich evidence','https://sps.gov.cz/doklady-plavidel/co-je-male-a-rekreacni-plavidlo'],
    kit: ['SPS · Povinná výbava malých plavidel','https://sps.gov.cz/files/media/doklady-plavidel/povinna-vybava-MP.pdf'],
    lockDesign: ['US Army Corps of Engineers · Princip plnění a vypouštění komory','https://www.swt.usace.army.mil/Missions/Navigation/Locking.aspx'],
    ris: ['SPS · LAVDIS a provozní informace','https://sps.gov.cz/ris/lavdis-mobile'],
    nav: ['LAVDIS · Říční informační služby','https://www.lavdis.cz/'],
    wake: ['SPS · Výtlačný režim a rychlost','https://sps.gov.cz/index.php?qs=doz-pl%2Fplavba-ve-vytlacnem-rezimu'],
    wx: ['ČHMÚ · Předpovědi počasí, stavů a průtoků','https://www.chmi.cz/predpovedi-rozcestnik'],
    alerts: ['ČHMÚ · Aktuální výstrahy','https://vystrahy-cr.chmi.cz/'],
    boat: ['RNLI · Příprava plavby a péče o loď','https://rnli.org/water-safety/choose-your-activity/yacht-sailing-and-motorboating/enjoy-the-sea-trouble-free'],
    jacket: ['RNLI · Výběr a používání záchranných vest','https://rnli.org/water-safety/lifejackets'],
    engine: ['US Coast Guard · Nouzové vypnutí pohonu a bezpečnost vrtule','https://www.uscgboating.org/recreational-boaters/engine-cut-off-devices.php'],
    co: ['US Coast Guard · Jak předcházet otravě oxidem uhelnatým','https://www.uscgboating.org/recreational-boaters/carbon-monoxide-protect.php'],
    accident: ['SPS · Plavební překážky a nehody','https://sps.gov.cz/doz-pl/plavebni-prekazky-a-nehody'],
    fire: ['HZS ČR · Komunikace s tísňovou linkou','https://hzscr.gov.cz/jak-komunikovat-s-tisnovou-linkou-2'],
    rescue: ['RNLI · Maritime Search and Rescue, kapitola 10','https://rnli.org/-/media/rnli/downloads/maritime-sar-2017.pdf#page=71'],
    aid: ['ERC · Doporučení 2025, tonutí a podchlazení','https://www.erc.edu/media/ad5dtph1/gl2025-01-exec-e.pdf#page=78'],
    sail: ['Royal Yachting Association · Kurzy vzhledem k větru','https://www.rya.org.uk/training/do-you-know-your-points-of-sail/'],
    trim: ['Royal Yachting Association · Výuková příručka k plachtění','https://www.rya.org.uk/media/sqqls32n/29d_sailfoil_instructor_guide.pdf#page=25'],
    seaLaw: ['e-Sbírka · Zákon č. 61/2000 Sb., o námořní plavbě','https://e-sbirka.gov.cz/sb/2000/61'],
    imo: ['IMO · Mezinárodní pravidla COLREG','https://www.imo.org/en/ourwork/safety/pages/preventing-collisions.aspx'],
    colreg: ['US Coast Guard · Text mezinárodních pravidel ve sloupci International','https://www.navcen.uscg.gov/navigation-rules-amalgamated'],
    iala: ['IALA · Námořní systém značení R1001','https://www.iala.int/product/r1001/'],
    chart: ['NOAA · Čísla a hloubky v námořních mapách','https://oceanservice.noaa.gov/facts/sounding.html'],
    tides: ['NOAA · Základy přílivu, odlivu a proudů','https://tidesandcurrents.noaa.gov/glossary.html'],
    marine: ['National Weather Service · Počasí a malé lodě','https://www.weather.gov/safety/safeboating-during'],
    radio: ['US Coast Guard NAVCEN · GMDSS a tísňové volání','https://navcen.uscg.gov/gmdss-frequently-asked-questions'],
  };
  const sections = ['Před vyplutím','Jak se loď pohybuje','Pravidla českých vodních cest','U mola, v komoře a na kotvě',
    'Nouze a první pomoc','Pod plachtami','Pobřežní plavba v oblasti C','Přílohy'];
  const lessons = [];
  const quiz = [];
  const cite = keys => keys.split(' ').map(key => {
    const [label,url] = sources[key];
    return {label,url};
  });
  function add(chapter,id,title,intro,body,reference,keys,check,visual = {}) {
    const [question,correct,wrongA,wrongB,answer] = check;
    lessons.push({chapter,id,title,intro,body,citation:reference,sources:cite(keys),question,answer,...visual});
    quiz.push({id:'water-'+id,text:question,topic:sections[chapter],options:[correct,wrongA,wrongB],correct:[0],explanation:answer});
  }
  const photograph = (name,photoAlt,caption) => ({photo:'water/'+name+'.webp',photoAlt,caption});
  const visual = interactive => ({interactive});
  const example = (...entries) => ({example:entries});

  add(0,'prukaz-a-kategorie','Co smíš vést s průkazem VMP',
    'Vůdce malého plavidla je člověk, který odpovídá za jeho vedení. Nejdřív zjisti, jakou loď chceš vést a kde s ní popluješ. Jde o dvě různé části oprávnění.',
    ['Na motoru se ptej na výkon v kilowattech. Kategorie M20 je pro vlastní strojní pohon do 20 kW včetně. Kategorie M je bez omezení výkonu v rámci této kategorie. U plachetnic je obdobná dvojice S20 pro celkovou plochu plachet do 20 m² včetně a S bez tohoto omezení.',
     'SPS u M a S požaduje ověření praktických dovedností. Teoretické okruhy jsou rozdělené na základ, plachty a samostatný doplněk pro oblast C. Zvláštní kategorie M24 má vlastní podmínky.',
     'Oprávnění kapitána, evidence lodi a pravidla místa jsou tři různé kontroly. Výjimky pro vedení bez průkazu mají podmínky. Před vypůjčením si je nech doložit pro konkrétní plavidlo a úsek.'],
    'SPS, části „Průkaz nemusí být opatřen“ a „Kategorie“; zákon č. 114/1995 Sb.; vyhláška č. 42/2015 Sb.',
    'vmp law exam',
    ['Stačí kategorie M20 pro malé motorové plavidlo s motorem 25 kW, pokud se na plavbu nevztahuje výjimka?','Nestačí. M20 končí na 20 kW.','Ano, pokud je loď kratší než 20 m.','Ano, pokud použiju méně plynu.','Rozhoduje výkon pohonného zařízení, nikoli poloha páky. M20 má limit 20 kW.'],
    photograph('cover','Malý kajutový člun při pomalé plavbě mezi zalesněnými říčními břehy.','K průkazu si vždy přiřaď konkrétní typ lodi a oblast plavby.'));

  add(0,'doklady-a-vybava','Co má být na palubě',
    'Z papíru si přečteš, jaké má loď limity. Prohlídkou si ověříš, že se na ni můžeš spolehnout.',
    ['U plavidla podléhajícího evidenci ověř jeho doklady a platnost technické způsobilosti. Povinnost evidence určují údaje jako hmotnost včetně zatížení, výkon pohonu a plocha plachet. Vycházej z údajů konkrétního plavidla a podmínek SPS.',
     'Výbava se mění s typem, rozměry a provozem. Porovnej skutečný stav s tabulkou SPS a s doklady. Před odjezdem vyzkoušej dosažitelnost záchranných prostředků, lan, lékárničky a výbavy, kterou tvoje loď vyžaduje.',
     'Ať si posádka zkusí správně zapnout vhodnou vestu ještě u mola. Vybírej ji podle velikosti, podmínek a činnosti. Vestu uzpůsobenou pro konkrétní osobu je potřeba nosit, aby pomáhala bezprostředně po pádu do vody.'],
    'SPS, „Co je malé a rekreační plavidlo“ a tabulka povinné výbavy; RNLI, výběr a nošení vesty.',
    'vessel kit jacket',
    ['Podle čeho určíš povinnou výbavu člunu, který přebíráš?','Podle konkrétního člunu, jeho dokladů a příslušných požadavků SPS.','Podle počtu úložných schránek.','Vždy podle jednoho univerzálního seznamu.','Kritéria výbavy se liší podle konstrukce a způsobu provozu. Ověř také, kde jsou věci uložené a zda fungují.'],
    photograph('cockpit','Paluba malého člunu s připravenou vestou a vyvazovacím lanem.','Vestu a záchranné prostředky potřebuje posádka najít rychle.'));

  add(0,'plan-plavby','Dnešní trasa se čte ze tří zdrojů',
    'Plavební mapa ukáže kudy. Provozní zpráva ukáže, co dnes platí. Počasí a voda rozhodnou, jestli je pro tvoji posádku rozumné vyrazit.',
    ['Na mapě najdi trasu, komory, mosty, vývaziště a místo, kde se dá plavba přerušit. Plavební dráha je část vodní cesty určená pro plavbu. Přímá čára k cíli může vést přes mělčinu nebo mimo tuto dráhu.',
     'V LAVDIS zkontroluj aktuální omezení, provozní dobu a kontakt komory, vodní stav a jeho trend. Vodní stav je údaj v referenci vodočtu. Pro hloubku a průjezdnou výšku ho musíš použít ve smyslu místních plavebních údajů.',
     'Doplň předpověď, výstrahy, rezervu času, paliva či energie a způsob spojení. Až vypluješ, průběžně kontroluj, zda se skutečný čas a stav vody shodují s plánem. Posádce řekni, kde jsou vesty, kdo obsluhuje lano a kdo sleduje provoz. Dej člověku na břehu vědět, kam jedeš a kdy se ozveš.'],
    'LAVDIS, plavební mapy a zprávy vůdcům plavidel; ČHMÚ, předpovědi a výstrahy; RNLI, plán plavby.',
    'ris nav wx alerts boat',
    ['Mapa ukazuje plavební komoru. Znamená to, že jí dnes určitě projedeš?','Ne. Ověřím provozní dobu, omezení a podmínky proplavení.','Ano, pokud je její symbol zelený.','Ano, jestliže tam projela loď minulý týden.','Mapa popisuje infrastrukturu. Dnešní provoz a případná omezení ověř v provozních informacích.'],
    example(['Mapa','Kudy vede cesta a kde můžeme bezpečně zastavit.'],['LAVDIS','Co je průjezdné a za jakých podmínek.'],['ČHMÚ','Počasí, výstrahy a vývoj stavů.']));

  add(0,'hladina-a-most','Když voda stoupá, most se přibližuje',
    'Ponor se měří od hladiny dolů. Výška lodi nad vodou se měří od hladiny nahoru. Na trase potřebuješ znát oba rozměry.',
    ['V modelu je hloubka 1,8 m a ponor 0,7 m. Hrubý geometrický rozdíl je 1,1 m. Skutečná rezerva závisí i na měření, proměnlivém dně, zatížení, pohybu lodi a požadavcích pro dané místo.',
     'V modelovém mostním poli je od aktuální hladiny ke konstrukci 3,2 m. Loď má nad hladinou 2,8 m včetně všeho na střeše. Rozdíl je 0,4 m. Pokud hladina v daném místě stoupne o 0,3 m, zůstane za jinak stejných podmínek 0,1 m.',
     'Rozdíl z učebního příkladu není doporučená rezerva. Před mostem ověř správné pole, aktuální podjezdnou výšku a skutečnou výšku lodi včetně antény nebo stěžně. Pokud to nedokážeš bezpečně potvrdit, nepokračuj.'],
    'LAVDIS, údaje o mostech, hloubkách a vodních stavech; vyhláška č. 67/2015 Sb., pravidla pro mosty.',
    'ris rules readable',
    ['Když pod pevným mostem stoupne hladina o 30 cm, co se stane s podjezdnou výškou?','Zmenší se o 30 cm.','Zvětší se o 30 cm.','Zůstane stejná, protože most se nehýbe.','Výšku měříš od hladiny ke konstrukci. Rostoucí hladina zmenšuje vzdálenost nahoru.'],
    visual('bridge'));

  add(1,'casti-lodi','Příď, záď a místa, za která se loď váže',
    'Příď je předek lodi, záď zadní část. Levý a pravý bok určuje pohled k přídi, i když se kormidelník právě otáčí nebo couvá.',
    ['Ponor udává, kam nejnižší část lodi sahá pod hladinu. Může to být kýl, kormidlo i pohon. Volný bok je vzdálenost od hladiny k příslušné horní hraně boku. Po naložení se hladina posune na trupu výš a volného boku ubývá.',
     'Vazák je pevný bod určený pro vázání lana. Odrazník je měkký nárazník mezi lodí a molem nebo sousední lodí. Zjisti, které body výrobce dovoluje zatěžovat. Madla či sloupky zábradlí nemusejí být určené k vyvazování.',
     'Před odplutím ukaž posádce ovládání pohonu a bezpečná místa k sezení a pohybu. Když budeš později chtít lano z levé přídě, posádka musí bez váhání vědět, kam sáhnout.'],
    'SPS, praktická osnova, příprava a manipulace s vyvazovacími prostředky; pokyny výrobce plavidla.',
    'skills boat',
    ['Který bok je levý, když při couvání hledíš přes záď?','Ten, který je vlevo při pohledu k přídi.','Ten, který mám právě po levé ruce.','Ten, na kterém je molo.','Boky lodi jsou stálé. Určují se při pohledu dopředu.'],
    visual('boat-parts'));

  add(1,'proud-a-snoseni','Proč loď míří jinam, než kam jede',
    'Příď ukazuje, kam je loď natočená. Stopa ukazuje, kam postupuje vůči břehu. Proud může rozdíl mezi nimi změnit během několika vteřin.',
    ['Představ si loď natočenou napříč řekou. Vůči vodě ubíhá ke druhému břehu. Současně se celá masa vody pohybuje po proudu. Loď proto může z pohledu člověka na břehu opisovat šikmou stopu.',
     'V jednoduchém náčrtu se obě rychlosti sčítají jako šipky. Na skutečné řece proud kolísá napříč tokem, za překážkou může vznikat vracák a vítr působí zejména na část lodi nad vodou. Sleduj pevné body na břehu a změnu vlastní stopy.',
     'Rozdíl je důležitý i před molem či mostem. I když vůči břehu skoro stojíš, vůči vodě se můžeš pohybovat a kormidlo může zabírat. Neutrál naopak nezaručuje stání tam, kde právě jsi.'],
    'SPS, praktická osnova, manévrování s ohledem na vnější podmínky; NOAA, definice proudu.',
    'skills tides',
    ['Člun míří napříč řekou a bez korekce jej unáší proud. Kde bude jeho stopa?','Šikmo napříč řekou s posunem po proudu.','Přesně ve směru přídě.','Šikmo vždy proti proudu.','Vůči břehu se sečte příčný pohyb člunu vůči vodě a pohyb vody po proudu.'],
    visual('current'));

  add(1,'kormidlo-a-pohon','Proč se při zatáčení pohne i záď',
    'Loď se může natáčet, zároveň klouže a dojíždí. Při malých rychlostech je důležité pozorovat oba konce trupu.',
    ['Tradiční kormidlo mění směr obtékající vody. Jeho účinek závisí na proudění od pohybu lodi nebo od vrtule. U některých závěsných motorů natáčíš samotný tah. U vodního skútru s tryskovým pohonem je řízení rovněž závislé na konstrukci a tahu.',
     'Při zahájení obratu může záď vybočit opačně než příď. Při plavbě vzad může být reakce pomalá nebo jiná než vpřed. Příčný účinek vrtule, vítr a tvar trupu ovlivňují, jak se záď skutečně chová.',
     'S instruktorem vyzkoušej reakci v otevřeném prostoru. Pozoruj směr prvního pohybu zádě, délku dojezdu a jak se účinek mění mezi záběrem a neutrálem. Tím si připravíš konkrétní loď na práci u mola.'],
    'SPS, praktická osnova, obrat, zastavení a plavba vzad; příručka výrobce pohonu.',
    'skills engine boat',
    ['Při pomalém obratu u mola sleduješ hlavně co?','Příď i záď a volný prostor kolem celé lodi.','Jen příď, protože záď jede vždy stejnou stopou.','Jen otáčky motoru.','Při natáčení může záď vybočit a zasáhnout molo, i když se příď od něj vzdaluje.'],
    visual('turn'));

  add(1,'stabilita-a-zatizeni','Když si všichni sednou na stejný bok',
    'Posádka je součást zatížení lodi. Podle toho, kde sedí nebo stojí, změní ponor, příčný náklon i schopnost člunu se narovnat.',
    ['Přesun hmotnosti ke straně vyvolá náklon. Hmotnost vysoko může snížit stabilitu. Volná voda uvnitř se může přelévat na nižší stranu a potíže zhoršit.',
     'Naložená loď obvykle sedí hlouběji, volného boku zbývá méně a dojezd může být delší. Celkový limit hmotnosti a osob jsou různé údaje. Zavazadla ulož nízko a zajisti proti pohybu podle pokynů výrobce.',
     'Pokud lidé při vyplouvání přecházejí na bok nebo je loď nezvykle nakloněná už u mola, vyřeš rozložení ještě před odplutím. Voda v lodi je důvod zjistit její původ.'],
    'SPS, technická způsobilost a otázky M/M20, základy techniky; RNLI, kontrola stavu lodi.',
    'vessel exam boat',
    ['Co udělá přesun několika osob na stejný bok malé lodi?','Loď se k tomuto boku může naklonit.','Loď se automaticky nakloní k opačnému boku.','Poloha osob nemění nic, pokud se celková hmotnost nezměnila.','Rozložení hmotnosti ovlivňuje polohu i stabilitu lodi. Na nízké straně může ubýt volného boku.'],
    visual('heel'));

  add(1,'motor-a-chlazeni','Co ti motor říká po nastartování',
    'První chvíle po startu je kontrola. Poznáš při ní, jestli má pohon chlazení, jestli přístroje hlásí závadu a jestli je kolem zádi volno.',
    ['Před startem zkontroluj volný prostor kolem vrtule, upevnění pohonu, palivo a ovládání. Má-li člun nouzový vypínač s pojistnou šňůrou, nauč se jej připojit a používat podle návodu. Vypne pohon, když se obsluha nečekaně vzdálí z dosahu ovládání.',
     'U mnoha závěsných motorů sleduješ po startu kontrolní proud chladicí vody. Konstrukce se liší. Pokud proud, který má podle návodu vytékat, zmizí nebo se ozve varování přehřátí, řeš situaci podle návodu, jakmile je to bezpečné.',
     'U zabudovaného benzínového motoru dodrž pokyny pro větrání motorového prostoru. Spaliny mohou obsahovat oxid uhelnatý, který neucítíš. Omez pobyt u výfuku a na zádi za chodu motoru.'],
    'SPS, otázky M/M20, základy techniky; US Coast Guard, nouzové vypínání a oxid uhelnatý.',
    'exam engine co',
    ['Je to, že v kabině nic necítíš, spolehlivá kontrola oxidu uhelnatého?','Ne. Oxid uhelnatý čichem nepoznám.','Ano, vždy výrazně zapáchá.','Ano, pokud není vidět kouř.','Oxid uhelnatý je bez zápachu. Podstatné jsou podmínky kolem výfuku, větrání a způsob detekce.'],
    example(['Před startem','Prostor u vrtule, palivo, ovládání, nouzové vypnutí.'],['Po startu','Indikace podle návodu, chlazení a neobvyklý zvuk.'],['Před zařazením','Posádka připravená, lana mimo vodu, volný prostor.']));

  add(1,'rychlost-a-vlneni','Kdy tvoje loď zvedá nejhorší vlnu',
    'Vlnění od lodi dorazí k druhým až za chvíli. Kolem mola, stojící lodě nebo koupajících se musíš o rychlosti rozhodnout dřív, než je mineš.',
    ['Ve výtlačném režimu loď vodu vytlačuje. Při přechodu ke kluzu může některý trup vytvářet výrazné vlny ještě předtím, než se dostane do kluzu. Pocit, že jedeš „jen trochu rychleji“, tedy moc neříká o účinku na okolí.',
     'Vyhláška stanoví do 25 m od břehu nejvýše 10 km/h. Na vodních nádržích a jiných rozlehlých vodních cestách platí limit 10 km/h do 50 m od břehu nebo vyznačeného prostoru pro koupání. V konkrétním místě platí i další omezení a pravidla výtlačného režimu.',
     'U vyvázané lodě se vlna projeví v zatížení lan a pohybu trupu. Používej bezpečnou rychlost i tam, kde číselný limit sám o sobě umožní rychlejší plavbu.'],
    'Vyhláška č. 67/2015 Sb., § 7 a pravidla omezování vlnobití; SPS, výtlačný režim.',
    'rules readable wake',
    ['Podle čeho se kromě číselného limitu rozhoduješ, když míjíš vyvázané lodě?','Podle bezpečné rychlosti a vlnění, které k nim dorazí.','Výhradně podle výkonu motoru.','Podle toho, jak rychle jedou ostatní.','Přípustný strop rychlosti sám o sobě nezaručuje přiměřený účinek vlnění na okolí.'],
    visual('wake'));

  add(2,'ricni-brehy-a-boje','Pravý břeh zůstává pravý i cestou zpátky',
    'Pravý a levý břeh řeky se pojmenovávají při pohledu po proudu. Pravý bok lodi se naopak určuje při pohledu k přídi.',
    ['Když vypluješ proti proudu, stejný pravý břeh můžeš vidět po levé ruce. To je důvod, proč hlášení „pravý břeh“ a „po pravoboku“ neznamenají totéž. Říční kilometr navíc čti podle konkrétní mapy.',
     'V českém vnitrozemí vyznačuje pravou stranu plavební dráhy červené a levou zelené značení. Pokud mají příslušné bóje vrcholové znaky, červená má válec a zelená kužel hrotem vzhůru. Překážky mohou mít vlastní značení.',
     'Na neznámém úseku ověř referenci v plavební mapě. Námořní značení IALA používá svůj konvenční směr a v regionu A barví strany opačně vzhledem k tomuto směru.'],
    'Vyhláška č. 67/2015 Sb., příloha č. 8, vyznačení stran plavební dráhy; IALA R1001.',
    'rules readable nav iala',
    ['Když otočíš loď proti proudu, změní se označení pravého břehu?','Ne, určuje se při pohledu po proudu.','Ano, pravý je vždy napravo od přídě.','Ano, mění se pokaždé u mostu.','Pravý břeh má stálé označení. Velí-li někdo „pravý bok“, vztahuje to k přídi plavidla.'],
    visual('banks'));

  add(2,'velka-lod','Velká loď potřebuje prostor dřív, než je vedle tebe',
    'Z malého člunu vidíš nákladní loď už z dálky. Z jejího kormidelního místa může malý člun před přídí zmizet ve slepém prostoru.',
    ['Na české vodní cestě má malé plavidlo obecně uvolnit dráhu ostatním plavidlům. Při křížení směru plavidla, které není malé, dodrž podle § 59 odst. 5 bezpečnou vzdálenost nejméně dvojnásobku jeho délky. Velké plavidlo může mít manévrování omezené hloubkou, šířkou a zatáčkou. Jeho zastavovací prostor se zásadně liší od člunu.',
     'Udržuj přehled o tom, kam velká loď skutečně zatáčí a kolik šířky zabírá. Počítej s vlnou, prouděním kolem trupu a účinkem vrtule. Poloha přímo před přídí nebo blízko za zádí ti nechává malou rezervu.',
     'Před zatáčkou nebo úžinou si najdi místo, kde můžeš bezpečně vyčkat mimo dráhu. Ani viditelný volný kus vody vedle lodi nemusí mít dostatečný ponor.'],
    'Zákon č. 114/1995 Sb. a vyhláška č. 67/2015 Sb., obecná pravidla, křížení a potkávání.',
    'law rules readable exam',
    ['Co uděláš, když se velká loď blíží k úžině a ještě máš bezpečné místo k vyčkání?','Uvolním jí dráhu včas a vyčkám na vhodném místě.','Pojedu těsně před její přídí.','Zastavím uprostřed plavební dráhy.','Velká loď potřebuje čas a prostor. Vyčkání mimo dráhu je čitelné pro oba vůdce.'],
    visual('large-vessel'));

  add(2,'potkani-krizeni-predjeti','Potkání, křížení a předjíždění vypadají jinak',
    'Nejdřív urči geometrii situace. Jdete proti sobě, sbíháte se z různých stran, nebo rychlejší loď dohání pomalejší zezadu?',
    ['Při běžném potkání dvou malých lodí v modelu má každý prostor po své pravé straně a plavidla se minou levými boky. Výjimky, pokyny, značení, úžiny a rozdíly mezi pravidly pro malé a ostatní lodě zkontroluj v předpisu.',
     'Při křížení dvou malých motorových plavidel v běžném přehledném modelu uvolníš dráhu lodi, kterou máš zprava. Pro rozdílné druhy pohonu platí zvláštní pravidla. Uvolni dráhu včas a čitelně.',
     'Předjetí má smysl jen při dostatečném rozhledu a prostoru. Vyhláška uvádí jako obvyklé předjetí po levém boku předjížděného. Vhodnost strany a případné signály závisejí na situaci a použitelnosti daného ustanovení.'],
    'Vyhláška č. 67/2015 Sb., § 59 (křížení), §§ 60–64 (potkávání) a §§ 65–67 (předjíždění).',
    'rules readable exam',
    ['Dvě malá motorová plavidla kříží kurz v běžné situaci a druhé máš po pravoboku. Kdo uvolní dráhu?','Já uvolním dráhu plavidlu zprava.','Druhé plavidlo musí ustoupit vždy.','Obě musí automaticky zatočit doleva.','Pro dva malé motorové čluny v uvedeném modelu platí pravidlo křížení s plavidlem zprava.'],
    visual('encounter'));

  add(2,'plachty-padlo-motor','Když se potká motor, pádlo a plachta',
    'Při křížení malých plavidel rozliš, jak se právě pohybují. Plavidlo, které pluje na plachty a současně používá motor, má za dne černý kužel vrcholem dolů.',
    ['Při křížení se vznikajícím nebezpečím kolize uvolňuje podle českého pravidla malé motorové plavidlo dráhu ostatním malým plavidlům. Malé plavidlo bez motorového pohonu, které nepluje na plachty, uvolní dráhu plavidlu plujícímu na plachty.',
     'U dvou plachetnic se nejdřív řeší strana větru. Při větru z různých boků uvolní plachetnice s větrem zleva dráhu té s větrem zprava. Mají-li vítr ze stejného boku, uvolní návětrná loď dráhu závětrné. Návětrná je v dané dvojici blíž ke zdroji větru.',
     'Při předjíždění nebo místní zvláštní situaci se nejdřív ujisti, která pravidla se použijí. Sleduj skutečnou stopu a nenech situaci dojít až k tomu, že už žádná bezpečná změna nezbývá.'],
    'Vyhláška č. 67/2015 Sb., § 59 odst. 2 a 3 a § 21 odst. 3, denní signalizace při použití plachet a motoru.',
    'rules readable exam',
    ['Při běžném křížení na české vodní cestě hrozí kolize motorového člunu s kajakem. Kdo z nich uvolňuje dráhu?','Motorový člun.','Kajak, protože je menší.','Oba udržují kurz až do poslední chvíle.','Malé plavidlo s vlastním pohonem při takovém křížení uvolní dráhu ostatním malým plavidlům.']);

  add(2,'znaky-na-brehu','Co ti říká značka na břehu',
    'Znak na břehu může zastavit plavbu, stanovit nejvyšší rychlost nebo vymezit místo a způsob manévru. Sleduj jej v souvislosti s vodním úsekem, k němuž patří.',
    ['V příloze 7 k české vyhlášce jsou znaky rozdělené například na zákazy, příkazy, omezení, doporučení a informativní znaky. Pod značkou může být dodatková tabulka, která určuje vzdálenost, směr, rozsah nebo důvod opatření.',
     'Znak B.6 označuje povinnost nepřekročit uvedenou rychlost v kilometrech za hodinu. Znak B.5 znamená zastavit za podmínek stanovených pravidly. Znak A.1 označuje zákaz proplutí v příslušné podobě.',
     'Zkus nejdřív určit skupinu, potom symbol, nakonec vztah k místu. U mostů a komor spojuj znak se správným průjezdem a s případným světelným signálem.'],
    'Vyhláška č. 67/2015 Sb., příloha č. 7, znaky A.1, B.5 a B.6 a doplňkové znaky.',
    'rules readable exam',
    ['V jaké jednotce čteš hodnotu na českém říčním znaku B.6 pro nejvyšší rychlost?','V kilometrech za hodinu.','V uzlech.','V metrech za sekundu.','Český znak B.6 uvádí nejvyšší rychlost v km/h.']);

  add(2,'svetla-a-zvuk','Co v noci poznáš z pouhé barvy světla',
    'Zelené boční světlo patří na pravobok. Červené patří na levobok. Pozorovateli napoví, kterou stranu lodi vidí.',
    ['Vidíš-li červené boční světlo, vidíš levý bok druhé lodi v příslušném sektoru. Bílé světlo může podle umístění a sektoru představovat různé věci. Samo o sobě nemusí jednoznačně určit typ lodi ani směr.',
     'Kombinace světel se liší podle druhu plavidla, délky, pohonu a situace. Česká vnitrozemská vyhláška má samostatná ustanovení pro malá plavidla i přílohu s příklady. Pro moře pracuj s COLREG.',
     'Stejně pečlivě čti zvukové signály. Jejich význam závisí na situaci a předpisu. Například v české příloze je mezi obecnými signály jeden krátký zvuk pro změnu směru doprava a dva pro změnu doleva. Pro konkrétní potkávání jsou uvedené další případy.'],
    'Vyhláška č. 67/2015 Sb., světelná signalizace a přílohy č. 5 a 6; pro srovnání COLREG, pravidla 20–25, 34–35.',
    'rules readable colreg',
    ['Jaký bok lodi označuje červené boční návěstní světlo?','Levý bok.','Pravý bok.','Záď.','Červené je levé boční světlo. Zelené patří na pravý bok.'],
    visual('lights'));

  add(3,'privazani-u-mola','Proud a vítr u mola',
    'U mola je důležitá skutečná stopa vůči pevnému břehu. Dva stejné příjezdy s jiným větrem můžou skončit na úplně jiném místě.',
    ['Napřed si vyber, kde je na přiblížení prostor a kam můžeš bezpečně odjet při neúspěšném manévru. Odrazníky a lana připrav stranou podle plánovaného výstupu, dřív než dojdeš k molu.',
     'V proudu je podle místních podmínek obvykle snazší udržet kontrolu s přídí proti proudu. Příčný vítr může přitlačovat bok k molu nebo odnášet loď od něj. Převládající vliv posuzuj podle skutečné stopy, ne jen podle vlajky.',
     'Měj čitelný pokyn pro obsluhu lana, nepokoušej se zastavit loď rukou nebo nohou mezi trupem a molem a nenuť nikoho doskakovat. Když přiblížení nevychází, přeruš je, dokud ještě máš volný prostor.'],
    'SPS, praktická osnova, přistávání a odplouvání s ohledem na vnější podmínky; RNLI, bezpečnost plavby.',
    'skills boat',
    ['Vítr tě u mola odnáší a člen posádky už na břeh bezpečně nedosáhne. Jak reaguješ?','Přeruším přiblížení a zopakuji ho z bezpečné polohy.','Požádám ho, aby zkusil doskočit.','Zrychlím, aby se mohl odrazit.','Předem připravený prostor pro přerušení manévru je bezpečnější než improvizace při pohybu lodi.'],
    visual('dock'));

  add(3,'vyvazovaci-lana','Které lano brzdí jaký pohyb',
    'Příďové lano, záďové lano a podélně vedené lano mají různé směry tahu. Na pohledu shora si všimni, kam každé lano vede.',
    ['Příďové a záďové lano pomáhají držet polohu konců lodi. Šikmé podélné vyvazovací lano zvané spring omezuje posun po délce mola. V praxi se účinek jednotlivých lan překrývá podle vedení a úhlu.',
     'Když loď zatěžuje lano, nestůj ve smyčce ani v dráze lana. Nepokládej ruku mezi lano a vazák. Pokud vedeš lano ven z lodi, udrž jeho volný konec dál od pohonu.',
     'Pro delší stání počítej se změnou hladiny, vlnami, větrem a proudem. Správný uzel, vedení a délku nacvič na konkrétním vazáku. Odrazníky dej tam, kde trup skutečně může přijít do styku s molem.'],
    'SPS, praktická osnova, uzly, lana a vyvazování; podmínky konkrétního přístavu.',
    'skills boat',
    ['K čemu slouží spring vedený šikmo podél mola?','Omezuje posun lodi po délce mola.','Nahrazuje odrazníky mezi lodí a molem.','Zajišťuje loď proti převrácení.','Různé směry lan omezují různé pohyby. Spring pomáhá bránit podélnému posunu.'],
    visual('lines'));

  add(3,'plavebni-komora','Komora mění hladinu pod lodí',
    'Plavební komora je uzavíratelný úsek vody mezi dvěma vraty. Změnou hladiny převede loď mezi dvěma různými výškami řeky. V modelu voda proudí samospádem z vyšší hladiny k nižší.',
    ['Před příjezdem zjisti provoz a způsob domluvy. Vyčkej mimo cestu ostatních. Při vjezdu jedno zelené nebo dvě zelená světla vedle sebe umožňují vplutí. Červené se zeleným je ještě příprava na otevření, takže čekáš.',
     'Po vplutí postupuj podle pokynů obsluhy a vyvaž se na určeném místě. Při společném proplavení vplouvají malá plavidla po plavidlech, která nejsou malými. Odrazníky snižují nárazy. Během plnění či vypouštění se staráš o lana tak, aby s proměnou hladiny loď nezavěsila, netrhla nebo nenarazila.',
     'Při vyplouvání sleduj výjezdový signál a pokyny obsluhy. Připrav si směr plavby ještě před uvolněním lan a hlídej prostor před vraty.'],
    'Vyhláška č. 67/2015 Sb., §§ 82–85, čekání, stání a světelná signalizace komor; LAVDIS, provozní informace.',
    'rules readable ris lockDesign',
    ['Komora má při vjezdu červené a zelené světlo vedle sebe. Smíš vplout?','Ne. Otevření se teprve připravuje.','Ano, stačí jedno rozsvícené zelené.','Ano, pro malé lodě tento signál neplatí.','Přechodový signál s červeným a zeleným světlem znamená čekat.'],
    {...visual('lock'),...photograph('lock','Malá loď uvnitř betonové plavební komory.','Stěna komory stojí, loď se pohybuje s hladinou.')});

  add(3,'kotveni','Kotva drží loď jen za určitých podmínek',
    'Ukotvená loď může opisovat oblouk. Při výběru místa pracuješ s prostorem pro celý pohyb lodi a s tím, co se stane, když kotva přestane držet.',
    ['Z mapy a značení nejdřív zjisti, zda na místě smíš kotvit a zda nepřekážíš provozu. Ověř hloubku, dno, překážky, sousedy, změnu větru či proudu a místo, kam se můžeš bezpečně přesunout.',
     'Délku vypuštěného lana nebo řetězu zvol podle hloubky, výšky úvazu nad hladinou, podmínek a vybavení. Čím plošeji tah obvykle působí na kotvu, tím lépe se vhodný typ v odpovídajícím dně drží. Podmínky a návod výrobce jsou důležitější než jedno univerzální číslo.',
     'Po zakotvení sleduj pevné body na břehu nebo polohu jako doplněk. Loď se kolem kotvy může pohybovat, ale soustavné posouvání kotviště je signál k prověření. Správnou signalizaci ověř podle pravidel příslušné vody.'],
    'Vyhláška č. 67/2015 Sb., pravidla stání a kotvení; SPS, praktická osnova; COLREG 30 na moři.',
    'rules readable skills colreg',
    ['Co je potřeba posoudit kromě hloubky přímo nad kotvou?','Prostor, kam se loď může otočit nebo posunout.','Jenom barvu dna na mapě.','Jenom vzdálenost kotvy od přídi v okamžiku spuštění.','Vítr a proud mohou otočit loď kolem kotvy. V prostoru může být mělčina, jiná loď nebo plavební dráha.'],
    visual('anchor'));

  add(4,'clovek-pres-palubu','Člověk přes palubu. Kdo ho drží v dohledu?',
    'První úkol posádky je nepřijít o polohu člověka. Za vlnou nebo v protisvětle může zmizet, i když ještě před chvílí byl kousek od lodi.',
    ['Okamžitě upozorni posádku, ukaž na člověka a pokud můžeš bezpečně, hoď mu plovoucí záchranný prostředek. Jedna osoba ho nepřetržitě sleduje. Bod uložený v navigaci pomůže dohledat místo pádu, člověka ale mezitím mohou nést vítr a proud.',
     'Vůdce zvolí návrat podle lodi, větru, proudu a provozu. Hlídej bezpečnou vzdálenost od vrtule. Při vyzvednutí zajisti pohon proti roztočení vrtule podle situace a konstrukce. Způsob vytažení člověka přes bok nebo záď si připrav předem.',
     'Pomoc přivolej včas, když bezpečné vyzvednutí není jisté nebo je člověk v tísni. Neskákej za ním bez výcviku a zabezpečení. Na skutečné lodi si natrénuj návrat a vytažení s instruktorem a výcvikovým předmětem.'],
    'RNLI, Maritime Search and Rescue, kap. 10; ERC 2025, bezpečná záchrana při tonutí; SPS, praktická osnova.',
    'rescue aid skills engine',
    ['Co zajišťuje člověk, který je určený jako pozorovatel po pádu přes palubu?','Nepřetržitě sleduje osobu a ukazuje na ni.','Sleduje pouze bod v navigaci.','Jde okamžitě do vody za ní.','Stálý vizuální kontakt pomáhá kormidelníkovi udržet přehled o skutečné poloze osoby.'],
    visual('mob'));

  add(4,'tonuti-a-prvni-pomoc','Co se děje po vytažení z vody',
    'Nejdřív zajisti bezpečné místo a přivolej pomoc. U člověka po tonutí je důležité rychle poznat, zda reaguje a dýchá normálně.',
    ['V České republice při zdravotní tísni volej 155 nebo 112. Řekni polohu, co se stalo a kolik lidí je postiženo. Pokud je přístup obtížný, uveď břeh, říční kilometr, most nebo vhodné místo setkání a řiď se operátorem.',
     'Evropská resuscitační rada doporučuje po tonutí u osoby, která nereaguje a nedýchá normálně, podle možností a bezpečnosti pět úvodních záchranných vdechů a pokračování standardní resuscitací. Je-li dostupný AED, tedy automatizovaný externí defibrilátor, osuš hrudník a následuj jeho pokyny a instrukce dispečera.',
     'Chraň postiženého před dalším prochlazením a jeho stav průběžně kontroluj. Praktický nácvik první pomoci tě připraví na to, jak volat, kontrolovat dýchání a resuscitovat v reálné situaci.'],
    'ERC Guidelines 2025, Executive Summary, „Drowning“ a „Prevention of hypothermia“; HZS ČR, tísňová komunikace.',
    'aid fire',
    ['Který údaj pomůže záchranářům najít loď na dlouhém říčním úseku?','Poloha, blízký most nebo říční kilometr a dostupný břeh.','Jen cíl plavby.','Jméno nejbližšího kraje bez dalšího upřesnění.','Přesná poloha a přístup pomáhají nasměrovat správnou pomoc na místo.'],
    example(['Ohlásit','Kde jste, co se stalo, kolik lidí je postiženo.'],['Vyhodnotit','Reakce a normální dýchání, podle instrukcí operátora.'],['Pokračovat','Pomoc, sledování stavu a ochrana před chladem.']));

  add(4,'motor-zhasne','Když při plavbě ztratíš pohon',
    'V proudu se člun se zastaveným motorem dál pohybuje. Nejdřív si ujasni, kam tě voda a vítr nesou a kolik času zbývá.',
    ['Upozorni posádku, zajisti její bezpečí a sleduj překážky, lodě i možnost dostat se mimo plavební dráhu. K přesunu ke břehu lze podle lodi a podmínek využít záložní pohon. Kotva může pomoci jen tam, kde její použití odpovídá situaci i pravidlům.',
     'Kontrolu jednoduchých příčin, jako je stav paliva, poloha ovládání a pojistná šňůra, dělej jen tehdy, když ti to okamžitá situace dovoluje. Porucha někde nad jezem nebo u velké lodi je hlavně nouzová plavební situace.',
     'Při hrozícím nebezpečí přivolej pomoc včas a uveď polohu, směr snosu a počet osob. Praxí si vyzkoušej, co máš na konkrétní lodi k dispozici a jak rychle to posádka zvládne použít.'],
    'SPS, praktická osnova, nouzové situace a bezpečnost; RNLI, příprava na poruchu; HZS ČR, hlášení.',
    'skills boat fire',
    ['Motor selže a proud tě nese k překážce. Čemu věnuješ první pozornost?','Poloze, směru snosu, bezpečí osob a včasné pomoci.','Dlouhé diagnostice motoru bez sledování okolí.','Výpočtu celkové spotřeby paliva za plavbu.','Unášená loď má omezený čas. Před opravou vyřeš bezprostřední nebezpečí.']);

  add(4,'voda-pozar-nehoda','Voda v lodi, požár nebo náraz',
    'Po nárazu může část závady zůstat pod hladinou. Kouř může zablokovat přístup k vybavení. V obou případech rozhoduje čas a stav posádky.',
    ['Po nárazu zkontroluj lidi a známky pronikání vody. Pokud je důvodné podezření na poškození pod ponorem, řiď se povinností dopravit plavidlo neprodleně na nejbližší mělčinu nebo jiné bezpečné místo podle okolností. Při ohrožení života zavolej tísňovou pomoc.',
     'Při požáru varuj posádku, přivolej pomoc, omez zdroj podle návodu a jen pokud je to bezpečné, použij určené hasicí vybavení. Systémy pro zabudovaný motor mají vlastní postupy. Měj připravenou únikovou cestu.',
     'Povinnost oznámit plavební nehodu má vlastní podmínky. Pokud se vztahuje na tvůj případ, hlásí se neprodleně SPS prostřednictvím střediska říčních informačních služeb. Tísňové volání k okamžité záchraně je samostatný krok.'],
    'Zákon č. 114/1995 Sb., plavební nehody; SPS, postup oznámení; HZS ČR, tísňová komunikace.',
    'law accident fire kit',
    ['Kam se hlásí nehoda na české vodní cestě, pokud podléhá ohlašovací povinnosti vůči plavebnímu úřadu?','Státní plavební správě prostřednictvím střediska RIS.','Pouze výdejně paliva v nejbližším přístavu.','Až při příští technické prohlídce.','Při ohlašovací povinnosti se nehoda hlásí SPS neprodleně přes RIS. Záchranu osob v tísni řeš okamžitě.']);

  add(4,'bourka-a-mlha','Když se počasí zhorší dřív, než čekáš',
    'Na vodě se vzdálenost k bezpečnému místu počítá v čase. Malá bouřka na obzoru může postupovat rychleji, než se dostaneš do úkrytu.',
    ['Před cestou porovnej předpověď, výstrahy a možnosti ukončení plavby. Během plavby si všímej změny směru větru, nárazů, zhoršené dohlednosti a toho, kde je další bezpečné místo ke stání.',
     'Mlha omezuje rozhled a zhoršuje odhad pohybu jiných lodí. Na české vodní cestě ověř pravidla pro sníženou viditelnost a podle podmínek řeš bezpečné ukončení plavby. Na moři se v podmínkách omezené viditelnosti uplatní pravidlo COLREG 19, když se plavidla navzájem nevidí.',
     'Bouřka může přinést prudkou změnu větru, výrazné vlny, blesky a déšť. Rozhodnutí vrátit se nebo nevyplout se nejlépe dělá dřív, než přestane být bezpečný přístup do přístavu.'],
    'ČHMÚ, výstrahy; NWS, bouřky a mlha při plavbě; vyhláška 67/2015 Sb., snížená viditelnost; COLREG 19.',
    'alerts marine rules colreg',
    ['Proč si ještě před vyplutím volíš místa, kde můžeš cestu přerušit?','Když se podmínky zhorší, odbočení může být možné jen do určitého okamžiku.','Abych se při bouřce mohl držet bez ohledu na vývoj původního cíle.','Protože výstraha zaručuje počasí přesně v minutách.','Připravená alternativa zkracuje rozhodování, když se zvedne vítr nebo přestane být dobře vidět.']);

  add(5,'oplachteni-a-ovladani','Co drží a co nastavuje plachtu',
    'Stěžeň nese oplachtění. Výtahem plachtu vytáhneš, otěží nastavíš její úhel a ráhno se při změně kurzu může přehoupnout přes loď.',
    ['Hlavní plachta bývá za stěžněm, přídavná přední plachta například kosatka před ním. Pevné součásti držící stěžeň se označují jako pevné lanoví. Pohyblivá lana slouží k práci s plachtami.',
     'Kýl nebo ploutev pod vodou omezuje boční snos. Kormidlo mění směr. Plachta a trup působí společně: část síly pomáhá posouvat plavidlo dopředu, část ho naklání nebo snáší bokem.',
     'Na palubě nejdřív najdi dráhu ráhna a prostor, kudy vedou lana při zatížení. Před manévrem nahlas řekni, co se změní.'],
    'SPS, otázky S/S20, konstrukce a technika plachtění; RYA, kurzy vzhledem k větru.',
    'exam skills sail',
    ['Kterým lanem běžně nastavuješ postavení plachty vůči větru?','Otěží.','Vyvazovacím lanem.','Vázáním kotvy.','Výtahem plachtu vytahuješ. Otěž mění její nastavení za plavby.'],
    photograph('sail','Kajutová plachetnice pod hlavní plachtou a přední plachtou.','Přední plachta je před stěžněm. Sleduj i prostor kolem ráhna hlavní plachty.'));

  add(5,'kurzy-vzhledem-k-vetru','Proč plachetnice křižuje proti větru',
    'Plachetnice může plout šikmo proti větru. Přímo do větru její běžné plachty trvale nezaberou, takže se proti němu postupuje střídáním šikmých úseků.',
    ['Když loď zatáčí přídí od větru, odpadá. Když zatáčí přídí k větru, vyostřuje. Při bočním větru je vítr zhruba z boku a při zadním přichází přibližně zezadu.',
     'Na obrazci je úhel k větru zjednodušený. Hranice, pod kterou loď nepluje účinně, se mění s typem, plachtami, vlnami, nastavením a zkušeností posádky.',
     'Posádka na pohybující se lodi vnímá zdánlivý vítr. Vzniká kombinací skutečného větru a pohybu lodi vůči vzduchu. Podle něj se v daném okamžiku nastavuje plachta.'],
    'RYA, Points of Sail a práce se zdánlivým větrem; SPS, otázky S/S20.',
    'sail trim exam',
    ['Jak se běžná plachetnice dostane k cíli přímo proti větru?','Střídá šikmé kurzy na obě strany od směru, odkud fouká.','Nastaví příď přímo proti větru a drží ji tam.','Rozvine plachty, protože směr větru potom nehraje roli.','Střídání šikmých úseků umožní postup proti směru, odkud fouká.'],
    visual('sail-points'));

  add(5,'obrat-a-halsa','Jednou přejde vítr přes příď, podruhé přes záď',
    'Při obratu proti větru příď projde směrem, odkud fouká. Při halze projde tímto směrem záď. V obou případech plachta změní stranu.',
    ['Při obratu proti větru může posádka na chvíli ztratit tah plachet. Vhodně vedená loď manévr dokončí díky pohybu a správné souhře řízení s otěžemi.',
     'Při halze může ráhno přejít rychle a s velkou silou. Oznam manévr s předstihem, zkontroluj prostor kolem ráhna a proveď ho řízeně podle postupu pro danou loď. Nečekaná halza je jedním z důvodů k opatrnosti na zadní vítr.',
     'Při výcviku si rozdíl ověř podle toho, který konec lodi přejde přes osu větru. Stabilní podmínky a dohled instruktora pomáhají osvojit si práci s otěžemi i komunikaci.'],
    'SPS, praktická osnova pro plachetnice; RYA, Points of Sail, chování na zadní vítr.',
    'skills sail',
    ['Který konec lodi přechází přes směr větru při halze?','Záď.','Příď.','Ani jeden.','Halza je obrat po větru. Záď přechází přes osu větru a ráhno změní stranu.'],
    visual('tack'));

  add(5,'refovani','Menší plachta může být rychlejší i bezpečnější',
    'Když plachetnice nese v nárazech moc plachet, víc se naklání a může být obtížnější ji vést. Refování zmenší účinnou plochu plachty.',
    ['U přetížené lodi se často zhorší ovladatelnost a přibude boční snos. Náklon ani pocit rychlosti v kokpitu sám o sobě neznamená, že se po plánované trase pohybuješ účinněji.',
     'Zvol vhodnou velikost plachet včas, podle návodu a posádky. Refuje se podle vybavení lodi. Pro jedno oplachtění může jít o zkrácení hlavní plachty, pro jiné o využití odlišného systému nebo výměnu plachty.',
     'Když se vítr zvedá, spolu s plachtami znovu posuď trasu a místo bezpečného přistání. Na napjatých lanech a u ráhna pracuj podle nacvičeného postupu.'],
    'SPS, S/S20 a praktická osnova; RYA, ovládání plachet; NWS, nárazy a změny počasí.',
    'exam skills trim marine',
    ['Co je hlavním smyslem refování?','Zmenšit účinnou plochu plachty a udržet ovladatelnost.','Přidat plochu plachty při silnějším větru.','Změnit směr větru vůči Zemi.','Menší plocha snižuje zatížení od větru. Výběr postupu záleží na konkrétní lodi.']);

  add(6,'opravneni-c','Co znamená oblast C',
    'České oprávnění pro oblast C se týká příbřežních mořských vod, kde je uznáváno. Před pronájmem ověř místní požadavky zvlášť.',
    ['Státní plavební správa uvádí rozsah do jedné námořní míle od pevniny nebo pobřežních ostrovů a do 4 stupňů Beaufortovy stupnice. Jedna námořní míle je 1 852 m. Beaufortova stupnice vyjadřuje sílu větru, nikoli výšku vln.',
     'Oblast C není profesní námořní kvalifikace. Pro plán trasy zohledni zároveň místní pravidla, doklady, oprávnění pro konkrétní loď, počasí a výbavu. Uznávání ověř u příslušného zahraničního úřadu.',
     'Při přípravě odděl fráze a pravidla mořské plavby od českých říčních postupů. Zkouška C zahrnuje námořní předpisy, navigaci a značení, meteorologii i bezpečnost.'],
    'SPS, část „Oprávnění v zahraničí“, „Oblast C“ a zkouška C; zákon č. 61/2000 Sb.',
    'vmp exam seaLaw',
    ['Z čeho zjistíš, jestli je české oprávnění C uznávané v zemi, kde chceš plout?','Z aktuálních podmínek místního úřadu a údajů o rozsahu oprávnění.','Z pouhé vzdálenosti od břehu.','Stačí, že plavidlo provozuje půjčovna.','Rozsah uvedený SPS platí ve vodách, kde je oprávnění uznávané. Uznání a místní podmínky ověř před cestou.'],
    photograph('coast','Pobřežní plachetnice mezi mysem a blízkým ostrovem v Jadranu.','Vzdálenost od pobřeží je jen jednou z kontrol.'));

  add(6,'mapa-kurz-hloubka','Námořní mapa, kurz a voda pod kýlem',
    'Mapa vyjadřuje hloubku vůči mapové nule. Skutečná hladina se vůči ní může měnit. Nad dnem potřebuješ dost prostoru i v nejhorším místě trasy.',
    ['Přepočet je jednoduchý jen tehdy, když mají oba údaje shodnou referenci. V modelu je mapovaná hloubka 2,4 m a hladina o 0,7 m výš než mapová nula. Geometricky je tam 3,1 m vody. Při ponoru 1,3 m je hrubý rozdíl 1,8 m.',
     'Zohledni měřítko, kvalitu měření, změnu hladiny, vlnění, možné změny dna a bezpečnostní rezervu. Ověř referenci přístroje: hloubkoměr může podle nastavení ukazovat vzdálenost od sondy, od hladiny nebo pod kýlem.',
     'Kurz je směr přídě. Skutečná stopa se mění větrem a proudem. Rychlost v uzlech je počet námořních mil za hodinu. Například 6 námořních mil při 4 uzlech vůči dnu vychází na 1 hodinu a 30 minut, pokud rychlost vydrží.'],
    'NOAA, mapová hloubka a přílivová reference; SPS, otázky C, navigace.',
    'chart tides exam',
    ['Při mapované hloubce 2,4 m a hladině 0,7 m nad stejnou mapovou nulou je modelová hloubka kolik?','3,1 m.','1,7 m.','2,4 m bez ohledu na výšku hladiny.','Hloubka a výška mají v modelu společnou referenci. Sečtou se, teprve potom se porovnávají s ponorem.'],
    visual('depth'));

  add(6,'iala-a-namorni-boje','Před přístavem si nejdřív ověř, kam vede značení',
    'Bóje je informace o vodní cestě, ne univerzální pokyn „obepluj mě z této strany“. Nejdřív urči typ značky a referenční směr.',
    ['V námořním systému IALA region A má levá strana v konvenčním směru červenou a pravá zelenou barvu. Levá bývá válcového tvaru nebo má válcový vrcholový znak, pravá kuželového. Konvenční směr bývá do přístavu od moře, ale skutečný směr si ověř v mapě.',
     'Kardinální značky ukazují, na které světové straně leží bezpečnější voda ve vztahu ke značce. Například severní má dva černé kužely hroty vzhůru a černou část nad žlutou. Proplutí na příslušné straně ještě musí zapadat do celé bezpečné trasy.',
     'V noci čti barvu a rytmus světla z aktuální mapy nebo seznamu světel. V IALA mohou existovat další typy a varianty, například znak preferovaného kanálu v rozvětvení.'],
    'IALA R1001, laterální a kardinální značky; SPS, oblast C, značení vodních cest.',
    'iala exam chart',
    ['Ve směru konvenčního značení v regionu IALA A máš červenou laterální značku na které straně kanálu?','Na levé straně.','Na pravé straně.','Vždy přesně uprostřed.','V regionu A v konvenčním směru vyznačuje červená levou a zelená pravou stranu.'],
    visual('iala'));

  add(6,'colreg','Na moři má každá situace svá pravidla COLREG',
    'COLREG jsou mezinárodní pravidla pro zabránění srážkám na moři. Nejdřív se dívej, poslouchej a pozoruj změnu vzájemné polohy.',
    ['Pravidla 5 až 8 řeší rozhled, bezpečnou rychlost, nebezpečí srážky a manévr k jejímu odvrácení. Pokud se směr k druhé lodi podstatně nemění a vzdálenost klesá, počítej s nebezpečím srážky. Nebezpečí může vzniknout i při pozorované změně náměru.',
     'Model pro dvě motorová plavidla ve vzájemném dohledu: při čelním potkání oba mění směr doprava. Při křížení uvolňuje dráhu ten, kdo má druhého po pravoboku. Při předjíždění se drží v bezpečné vzdálenosti předjíždějící.',
     'Plavidlo, které má zachovat kurz a rychlost, stále sleduje vývoj. Pravidlo 17 popisuje, kdy může a kdy musí zasáhnout. Pro úžiny, omezenou viditelnost a zvláštní postavení různých plavidel ověř příslušné pravidlo zvlášť.'],
    'COLREG, pravidla 5–9 a 11–19. V paralelním textu USCG čti sloupec International.',
    'imo colreg exam',
    ['Dvě motorová plavidla se na širší mořské vodě potkávají čelně a navzájem se vidí. Jak manévrují v základním modelu?','Každé změní kurz doprava.','Každé změní kurz doleva.','Manévruje vždy jen menší plavidlo.','Pravidlo 14 pro tuto základní situaci stanoví změnu kurzu doprava u obou.'],
    visual('bearing'));

  add(6,'pocasi-more','Na moři si přečti i vlny a proud',
    'Předpověď větru je jen část rozhodnutí. Stejný vítr se na třech místech může projevit klidnou hladinou, strmými krátkými vlnami nebo obtížným přistáním.',
    ['Vedle počasí sleduj směr a sílu větru, nárazy, vlny, dohlednost, stav vody a předpověď přílivu a proudů tam, kde jsou relevantní. Vítr proti silnému proudu může vytvářet strmější vlny.',
     'U závětrného břehu, ke kterému vítr žene loď, může ubývat prostor k bezpečnému odplutí. Ověř, kde jsou použitelné úkryty a jaký bude přístup k nim v čase, kdy dorazíš.',
     'Do konkrétního rozhodnutí patří schopnosti posádky, omezení lodi i oprávnění. Zvol si bod a čas, kdy se otočíš, pokud se podmínky vyvíjejí hůř, než jsi čekal.'],
    'NWS, bezpečnost plavby a předpovědi; NOAA, příliv a proudy; SPS, rozsah oblasti C.',
    'marine tides vmp',
    ['Co může udělat silný proud proti směru větru?','Vytvořit strmější a nepříjemnější vlny.','Odstranit všechny vlny.','Zaručit dobrý přístup do přístavu.','Působení větru proti proudu může zhoršit tvar vln i v krátkém úseku.']);

  add(6,'tisen-na-mori','Jak připravit volání o pomoc na moři',
    'Ve stresu se poloha hledá hůř než při klidné plavbě. Předem nauč posádku, kde zjistí souřadnice a jak obslouží spojení.',
    ['Při vážném a bezprostředním nebezpečí se používá námořní tísňový signál MAYDAY. Na námořní radiostanici VHF je kanál 16 určený mimo jiné pro tísňové hlasové volání. Zařízení s digitálním selektivním voláním, označeným DSC, může vyslat poplach podle svého nastavení a postupu.',
     'Připrav název nebo identifikaci lodi, polohu, povahu tísně, potřebnou pomoc a počet osob. Pokud máš souřadnice, ověř jejich formát a případně doplň vizuální orientační bod.',
     'Ověř, která záchranná služba má tvůj úsek na starost a jaké spojení je k dispozici. Čísla a postupy pro českou řeku nejsou univerzální náhradou za námořní spojení.'],
    'US Coast Guard NAVCEN, postup VHF MAYDAY v rámci GMDSS; SPS, zkouška C, bezpečnost a záchrana.',
    'radio exam',
    ['Jaký údaj je zásadní v tísňovém volání z neznámého místa na moři?','Přesná poloha a povaha tísně.','Pouze cíl dnešní plavby.','Jenom typ ubytování na lodi.','Záchranná služba musí vědět, kde tě najde, jakou pomoc potřebuješ a kolik lidí je ohroženo.'],
    example(['Poloha','Souřadnice a případně zřejmý orientační bod.'],['Tíseň','Co se děje, jaká pomoc je potřeba a počet osob.'],['Plavidlo','Identifikace, popis a informace důležité pro nalezení.']));

  add(6,'modelova-plavba','Jedna plavba od převzetí lodi po návrat',
    'Posádka si půjčila malou motorovou loď a plánuje pobřežní výlet. V modelu se střídají tři informace, které mohou změnit rozhodnutí, i když původní trasa vypadá jednoduše.',
    ['Před převzetím ověř oprávnění a místní pravidla. U mola zkontroluj stav lodi, vesty, ovládání pohonu, spojení a mapy. Potom najdi použitelný přístav pro případ odklonu.',
     'Na trati se proti předpovědi objevují nárazy a vlna zhoršuje přehled u vjezdu do malé zátoky. Rozhodni, při jakém pozorování trasu zkrátíš. Krátká vzdálenost na mapě sama o sobě neříká, že se bezpečně dostaneš do úkrytu.',
     'Před vjezdem zpět ověř značky a provoz. Připrav lana a odrazníky, sděl posádce plán a místo, kde se manévr dá přerušit. Po přistání si projdi jednu věc, kterou jsi zjistil včas, a jednu, kterou příště ověříš ještě u mola.'],
    'SPS, podmínky oblasti C; RNLI, plánování a briefing posádky; IALA, navigační značení.',
    'vmp boat iala marine',
    ['Kdy si vybíráš použitelné místo pro odklon?','Při plánování a znovu je ověřím podle počasí a situace.','Až ve chvíli, kdy se hlavní cíl stane nedostupným.','Až po návratu podle záznamu trasy.','Předem připravená alternativa dává posádce možnost změnit plán, dokud je odklon proveditelný.']);

  const terms = {
    'AED':'Automatizovaný externí defibrilátor. Vede obsluhu hlasovými pokyny.',
    'COLREG':'Mezinárodní pravidla pro zabránění srážkám na moři.',
    'DSC':'Digitální selektivní volání prostřednictvím radiostanice s touto funkcí.',
    'IALA':'Organizace vydávající mezinárodní systém značení mořských vodních cest.',
    'LAVDIS':'Labsko-vltavský dopravní informační systém s plavebními údaji a mapami.',
    'MAYDAY':'Mezinárodní hlasový signál tísně.',
    'NM':'Námořní míle. Jedna NM odpovídá 1 852 m.',
    'RIS':'Říční informační služby.',
    'SPS':'Státní plavební správa.',
    'VHF':'Námořní radiové spojení v pásmu velmi krátkých vln.',
    'VMP':'Vůdce malého plavidla.',
    'kt':'Uzel. Jedna námořní míle za hodinu.',
    'Ponor':'Vzdálenost od hladiny k nejnižší části lodi pod vodou.',
    'Pravobok':'Pravý bok lodi při pohledu směrem k přídi.',
    'Levobok':'Levý bok lodi při pohledu směrem k přídi.',
    'Výtlak':'Množství vody vytlačené trupem. Hmotnost vytlačené vody při plování odpovídá hmotnosti lodi.',
    'Spring':'Šikmé vyvazovací lano omezující pohyb podél mola.',
    'Otěž':'Lano, kterým se nastavuje úhel plachty.',
    'Halza':'Obrat po větru, při kterém záď prochází přes směr větru.',
  };

  lessons.push(
    {chapter:7,id:'slovnicek',title:'Slovníček k příručce',intro:'Rychlá vysvětlení pojmů od přídě až po námořní mapu.',body:[]},
    {chapter:7,id:'zdroje',title:'Oficiální zdroje a rozsah knihy',
      intro:'Příručka pokrývá hlavní tematické okruhy rekreační zkoušky M/M20 a S/S20 a doplněk pro oblast C.',
      body:['V kapitolách o českém vnitrozemí vycházej z účinného znění zákona a vyhlášky v e-Sbírce. Podklady SPS rozvádějí podmínky oprávnění, praktické zkoušky a výbavu. Před vyplutím ověř aktuální provoz a stav vodní cesty.',
        'Pro mezinárodní plavbu příručka odkazuje na IMO, IALA a příslušné technické či zdravotnické zdroje. Pokyny zahraničních institucí jsou podklad pro principy a nácvik. Právní podmínky použij podle státu a konkrétní vodní cesty.',
        'Scény a čísla v simulacích jsou výukové modely. Skutečné manévry, plavbu v nouzi a první pomoc si nacvič pod vedením instruktora.'],
      sources:cite('law rules readable vmp exam skills nav imo iala aid')},
    {chapter:7,id:'cviceni-vmp',title:'Procvičování k průkazu',
      intro:'Vyber si vlastní otázky k příručce nebo oficiální zkušební sadu SPS.',
      body:['Motorová část M/M20 zahrnuje plavební provoz, základy techniky a první pomoc. Doplněk S/S20 se věnuje plachetnicím. Oblast C přidává pobřežní plavbu, navigaci, meteorologii, COLREG, značení a bezpečnost.'],
      sources:cite('vmp exam'),showPractice:true}
  );

  return {
    id:'na-vode', title:'Na vodě', subtitle:'Obrazová kapitánská příručka',
    description:'Od první kontroly lodi po plavební komoru, plachtění a pobřežní plavbu. Projdi si situace krok za krokem a ověř si pravidla na vlastním rozhodnutí.',
    cover:'water/cover.webp', coverAlt:'Malý kajutový člun na široké české řece v lesnatém údolí.',
    sections, lessons, terms, quiz, practiceId:'vmp-na-vode', practiceHeading:'Procvičování k příručce Na vodě',
    featured:[
      ['privazani-u-mola','water/river.webp','Přistání ve větru a proudu'],
      ['plavebni-komora','water/lock.webp','Jak funguje plavební komora'],
      ['kurzy-vzhledem-k-vetru','water/sail.webp','Plavba pod plachtami'],
    ],
    examLinks:[['vmp-m','SPS · M / M20'],['vmp-s','SPS · S / S20'],['vmp-c','SPS · Oblast C']],
  };
})();
