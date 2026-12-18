'use strict';

window.ATLAS_BOOK = {
  "id": "vizualni-atlas-letani",
  "title": "Vizuální atlas létání",
  "subtitle": "Obrazová příručka teorie PPL(A)",
  "cover": "art/cover.webp",
  "sections": [
    "Pravidla letu",
    "Co vnímá pilot",
    "Jak se mění počasí",
    "Jak mluvíme v rádiu",
    "Proč letadlo letí",
    "Pod křídlem a v přístrojích",
    "Co letoun zvládne",
    "Jak najít cestu",
    "Od prohlídky po přistání",
    "Přílohy"
  ],
  "lessons": [
    {
      "id": "ppl-a-ull",
      "chapter": 0,
      "title": "Dva různé průkazy, stejné nebe",
      "intro": "Když se učíš na ultralehkém letounu a zároveň čteš teorii PPL(A), budeš se setkávat se stejnou fyzikou a s různými pravidly pro získání průkazu a vedení letu.",
      "body": [
        "PPL(A), anglicky Private Pilot Licence (Aeroplane), je evropský průkaz soukromého pilota letounů. Pro běžná práva PPL(A) potřebuje platnou odpovídající třídní nebo typovou kvalifikaci a nejméně zdravotní osvědčení 2. třídy. Pro přepravu cestujících se uplatní požadavek nedávné praxe FCL.060. Teoretické předměty stanoví Part-FCL.",
        "ULL je česká zkratka pro ultralehký letoun v režimu sportovních létajících zařízení. Výcvik sleduje osnovu UL 3, provoz předpis UL 1. Lety SLZ se podle UL 1 provádějí ve dne. Kategorii a konfiguraci stroje ověříš v jeho dokladech. Vzhled letounu sám o sobě kategorii neprozradí.",
        "Výpočet větru, vliv těžiště nebo vznik bouřky zůstávají stejné. Naopak u povoleného zatížení stroje, vybavení nebo oprávnění k letu si vždy polož otázku „Podle kterých pravidel dnes letím?“"
      ],
      "caption": "Čtyřmístný školní letoun a dvoumístný ultralehký stroj mohou stát na stejné stojánce. O režimu konkrétního letounu rozhodují jeho doklady.",
      "question": "Kde zjistíš, podle jaké osnovy letíš cvičení v Kunovicích?",
      "answer": "U školy a instruktora. U ULL si ověříš zařazení letu do osnovy UL 3 a použiješ příručku konkrétního stroje.",
      "citation": "Part-FCL FCL.060, FCL.205.A, FCL.215 a Part-MED MED.A.030; UL 3, hl. 1 a 3; UL 1 bod 4.2",
      "sources": [
        {
          "label": "EASA Aircrew",
          "url": "https://www.easa.europa.eu/en/document-library/easy-access-rules/easy-access-rules-aircrew-regulation-eu-no-11782011"
        },
        {
          "label": "LAA ČR UL 3",
          "url": "https://www.laacr.cz/tml/files/2023/05/2012-04-UL3-ULL.pdf"
        },
        {
          "label": "LAA ČR UL 1",
          "url": "https://www.laacr.cz/tml/files/2026/09/2026-09-02_UL-1.pdf"
        }
      ],
      "photo": "art/standards.webp",
      "photoAlt": "Dva jednomotorové výcvikové letouny stojí vedle sebe na travnatém letišti."
    },
    {
      "id": "vmc",
      "chapter": 0,
      "title": "VMC znamená, že venku vidíš",
      "intro": "VMC je zkratka pro Visual Meteorological Conditions, česky meteorologické podmínky pro let za viditelnosti. Při určování VMC posuzuješ letovou dohlednost a odstup od oblaků. Při běžném vzletu nebo přistání v řízeném okrsku platí i letištní minima, včetně výšky základny oblačnosti. VFR je zkratka pro pravidla letu za viditelnosti, tedy soubor pravidel, podle kterých právě letíš.",
      "body": [
        "Představ si, že udržíš letoun podél údolí jen podle obrazu venku. Potřebuješ včas poznat, kde jsi, vidět terén a jiný provoz. Když se před tebou zavře výhled, snadno ztratíš užitečný horizont, i když ještě vidíš kousek země přímo pod sebou.",
        "Za letu posuzuješ letovou dohlednost z kabiny dopředu. Zpráva z letiště popisuje podmínky na letišti. Mezi kopci tě může omezit mlha či déšť, které v letištní zprávě vůbec nejsou. Odhad si opři o známé objekty v různých vzdálenostech.",
        "Odstup od oblaku je další samostatná věc. Můžeš dobře vidět pět kilometrů dopředu, ale nemít dostatečný svislý odstup od základny přímo nad sebou. V další lekci si projdeš dohlednost a oba odstupy v typické české situaci."
      ],
      "caption": "V pohledu z kabiny si všimni, kam ještě vidíš po trati, jak vysoko je základna nad letounem a kudy se můžeš vrátit do lepších podmínek.",
      "question": "Letiště hlásí dobrou dohlednost. Znamená to dobrý výhled v celé délce údolí?",
      "answer": "Podmínky na trati se mohou lišit. Porovnej skutečný výhled, terén a vývoj počasí s plánem.",
      "citation": "AIP ENR 1.2 tab. 1; VFR ENR 2 body 2.2.1.1–2.2.1.4; SERA.5001/5005/5010; UL 1 hl. 4",
      "sources": [
        {
          "label": "AIP ENR 1.2",
          "url": "https://aim.rlp.cz/eaip/html/eAIP/LK-ENR-1.2-cz-CZ.html"
        },
        {
          "label": "ŘLP ENR 2",
          "url": "https://aim.rlp.cz/vfrmanual/actual/enr_2_cz.html"
        },
        {
          "label": "EASA SERA",
          "url": "https://www.easa.europa.eu/en/document-library/easy-access-rules/easy-access-rules-standardised-european-rules-air"
        },
        {
          "label": "LAA ČR UL 1",
          "url": "https://www.laacr.cz/tml/files/2026/09/2026-09-02_UL-1.pdf"
        }
      ],
      "interactive": "vmc"
    },
    {
      "id": "minima-vmc",
      "chapter": 0,
      "title": "Jak najít správné minimum",
      "intro": "Letíš ve dne do prostoru třídy D pod FL 100. Zkratka FL znamená letovou hladinu. FL 100 odpovídá údaji 10 000 ft při nastavení výškoměru na standardní tlak. Teď ověř dvě podmínky, jednu dopředu a druhou vůči oblakům.",
      "body": [
        "V české VFR příručce jsou minima dohlednosti a vzdálenosti od oblaků uvedena podle třídy a výšky. V prostorech C a D uvádí 5 km pod FL 100 a 8 km od FL 100. Odstup je v obou případech 1 500 m vodorovně a 1 000 ft svisle.",
        "V běžném českém prostoru E počítej s 5 km a stejným odstupem od oblaků. V nízké části třídy G se uplatní odlišné podmínky, včetně letu mimo oblaka za dohlednosti země. Případné snížení dohlednosti pod 5 km čti v AIP ENR 1.2 a VFR ENR 2.",
        "Pro běžný VFR vzlet nebo přistání na letišti v CTR posuzuj také hlášené podmínky na letišti. Přízemní dohlednost musí být alespoň 5 km a základna nejnižší význačné oblačné vrstvy alespoň 1 500 ft. Zvláštní let VFR má samostatná minima a vyžaduje povolení řízení letového provozu."
      ],
      "interactive": "vmc-minima",
      "citation": "AIP ENR 1.2 tab. 1; VFR ENR 2 body 2.2.1.1–2.2.1.4; SERA.5001/5005/5010; UL 1 hl. 4",
      "sources": [
        {
          "label": "AIP ENR 1.2",
          "url": "https://aim.rlp.cz/eaip/html/eAIP/LK-ENR-1.2-cz-CZ.html"
        },
        {
          "label": "ŘLP ENR 2",
          "url": "https://aim.rlp.cz/vfrmanual/actual/enr_2_cz.html"
        },
        {
          "label": "EASA SERA",
          "url": "https://www.easa.europa.eu/en/document-library/easy-access-rules/easy-access-rules-standardised-european-rules-air"
        },
        {
          "label": "LAA ČR UL 1",
          "url": "https://www.laacr.cz/tml/files/2026/09/2026-09-02_UL-1.pdf"
        }
      ]
    },
    {
      "id": "vzdusny-prostor",
      "chapter": 0,
      "title": "Jak jsou třídy rozmístěné nad Českem",
      "intro": "Vzdušný prostor má hranice jako místnost, jenom nejsou vidět. Třída prostoru určuje, jakou službu tam dostaneš a co potřebuješ ke vstupu. Na mapě čteš hranici shora, při letu tě zajímá také její výška.",
      "body": [
        "Představ si letiště s věží a dráhou. Nad dráhou a před ní potřebují přilétající a odlétající letadla chráněný prostor od země. Tomu se říká CTR, řízený okrsek letiště. V Česku má třídu D. Před vstupem při letu VFR potřebuješ povolení a rádiové spojení.",
        "Nad částí krajiny začíná TMA, koncová řízená oblast. Mívá různě vysoké spodní hranice, aby chránila přílety směrem k letišti a nechala pod sebou místo pro jiný provoz. V Česku má TMA obvykle třídu D, oblast TMA Praha třídu C. Pro VFR v C i D musíš mít letové povolení a stálé obousměrné spojení. V C se VFR odděluje od IFR. V D dostáváš informace o provozu, na vyžádání i radu k vyhnutí.",
        "Mimo CTR je při zemi typicky třída G do 1 000 ft nad terénem (AGL). Nad ní je mimo TMA obvykle E. Nad FL 95 do FL 660 je v CTA 2 Praha třída C. Třída E je řízená pro lety podle přístrojů. Pilot VFR v ní za běžných podmínek z titulu třídy nepotřebuje povolení ani stálé spojení. Zvlášť ověř místní požadavky na rádio, odpovídač a dočasná omezení."
      ],
      "caption": "Model české krajiny. Výška spodní hranice každého konkrétního prostoru se čte z mapy a z letecké informační publikace. V obrázku jsou kvůli čitelnosti objemy výškově zvětšené.",
      "question": "Letíš pod TMA, které je na mapě zakreslené přes celou šířku trati. Jsi už uvnitř?",
      "answer": "Rozhoduje i výška. Ověř dolní hranici a její referenci. Průnik čar na mapě sám k určení vstupu nestačí.",
      "citation": "SERA.6001 a 6005; ŘLP ENR 1 body 1.1.1.1–1.1.1.7",
      "sources": [
        {
          "label": "EASA SERA",
          "url": "https://www.easa.europa.eu/en/document-library/easy-access-rules/easy-access-rules-standardised-european-rules-air"
        },
        {
          "label": "ŘLP ENR 1",
          "url": "https://aim.rlp.cz/vfrmanual/actual/enr_1_cz.html"
        }
      ],
      "interactive": "airspace"
    },
    {
      "id": "pod-tma-a-do-ctr",
      "chapter": 0,
      "title": "Letím k letišti. Co právě protínám?",
      "intro": "Tři body na jedné trati ukazují, jak se mění situace po příletu k řízenému letišti. Výšky jsou smyšlené. Trasa může ležet pod vyznačenou TMA a nakonec přesto protne prostor od země.",
      "body": [
        "Model letí ve 2 200 ft AMSL. Pod TMA s dolní hranicí 2 500 ft AMSL je geometrická rezerva 300 ft. Jestli je použitelná, záleží i na QNH, odchylce v pilotáži a provozních podmínkách.",
        "Hranice CTR sahá až k zemi. Ten samý vodorovný let může být nejprve pod TMA, a po průletu boční hranicí už uvnitř řízeného okrsku. Povolení řešíš před hranicí."
      ],
      "interactive": "airspace-route",
      "citation": "SERA.6001 a 6005; ŘLP ENR 1 body 1.1.1.1–1.1.1.7",
      "sources": [
        {
          "label": "EASA SERA",
          "url": "https://www.easa.europa.eu/en/document-library/easy-access-rules/easy-access-rules-standardised-european-rules-air"
        },
        {
          "label": "ŘLP ENR 1",
          "url": "https://aim.rlp.cz/vfrmanual/actual/enr_1_cz.html"
        }
      ]
    },
    {
      "id": "kdyz-se-nase-trate-krizi",
      "chapter": 0,
      "title": "Když se naše tratě kříží",
      "intro": "Předpis o přednosti řeší, kdo má změnit směr. Nejprve potřebuješ zjistit, jak vůči sobě opravdu letíte.",
      "body": [
        "Při čelním přiblížení jsou přídě namířené skoro proti sobě. Oba piloti se vyhnou vpravo. Když se tratě v přibližně stejné výšce sbíhají, zpravidla dává přednost ten, kdo vidí druhého zprava. Motorový letoun dává přednost vzducholodím, kluzákům, balonům a letadlům s vlekem. Předlétající letoun vybočí vpravo a zůstane mimo až do bezpečného minutí. Pro dva kluzáky platí výjimka.",
        "V praxi si všimni, jestli se druhý letoun posouvá podél rámu okna. Pokud zůstává na téměř stejném místě a roste, rozestup se může zmenšovat po kolizní trati. Přitom ani jeden z vás nemusí mířit přídí přímo na toho druhého.",
        "Pilot s předností má být předvídatelný a udržovat směr a rychlost podle pravidel, pokud není nutný zásah k odvrácení srážky. Přistávající letadlo má přednost před provozem ve vzduchu i na zemi. Sleduj druhé letadlo, dokud není bezpečně mimo."
      ],
      "caption": "Pohled shora. Hrot malého letounu ukazuje jeho směr. Šipka ukazuje očekávaný vyhýbací pohyb. Při sbíhání sleduj pozici druhého stroje z kabiny zeleného letounu.",
      "question": "Letoun přilétá ze stejné výšky zprava. Kdo obecně dává přednost?",
      "answer": "Ty, pokud se neuplatní výjimka pro druh letadla. Po celou dobu sleduješ, jestli se rozestup bezpečně zvětšuje.",
      "citation": "SERA.3210; ŘLP ENR 2 body 2.1.7–2.1.10",
      "sources": [
        {
          "label": "EASA SERA",
          "url": "https://www.easa.europa.eu/en/document-library/easy-access-rules/easy-access-rules-standardised-european-rules-air"
        },
        {
          "label": "ŘLP ENR 2",
          "url": "https://aim.rlp.cz/vfrmanual/actual/enr_2_cz.html"
        }
      ],
      "diagram": "figures/7.webp",
      "diagramAlt": "Tři příklady při pohledu shora ukazují, kudy letadla uhýbají při čelním přiblížení, sbíhání a předlétání."
    },
    {
      "id": "stejna-mapa-jine-podminky-dnes",
      "chapter": 0,
      "title": "Stejná mapa, jiné podmínky dnes",
      "intro": "Dráha může být na mapě zakreslená správně a přesto dnes nejde použít. K letové mapě proto patří aktuální informace s datem a hodinou.",
      "body": [
        "AIP, oficiálně letecká informační publikace, je základ pro dlouhodobé údaje o letišti, prostoru a postupech. V přehledu místního letiště můžeš najít dráhy, provozní informace a způsob příletu. Ke změnám s delším trváním slouží také doplňky AIP SUP.",
        "NOTAM je časově citlivé oznámení pro provoz. Když hlásí „dráha uzavřena“, ověř identifikaci letiště, termín, denní interval a případné výjimky. Časy se obvykle uvádějí v UTC, tedy v koordinovaném světovém čase. V českém zimním čase je 10:00 UTC 11:00 místního času, v letním 12:00.",
        "AUP je plán využití vzdušného prostoru a UUP jeho aktualizace. Pro let u dočasných prostorů zjisti skutečnou aktivaci podle typu prostoru. U TSA a TRA má informace o stavu od ATS podle české VFR příručky platnost 15 minut. U změněné trasy projdi informace i pro odklon a náhradní letiště."
      ],
      "caption": "Při plánování skládej podklady v tomto pořadí. Poslední položka odpovídá na otázku, co se stane právě ve tvém časovém okně.",
      "question": "Máš offline mapu z minulého týdne. Co ověříš, než se spolehneš na vyznačenou dráhu?",
      "answer": "Datum účinnosti mapy, dnešní informace o letišti a omezení platná pro čas odletu i návratu.",
      "citation": "ŘLP AIM, AIP GEN 3.1; VFR ENR 1 body 1.1.2.5–1.1.2.6 a 1.2",
      "sources": [
        {
          "label": "ŘLP AIM",
          "url": "https://aim.rlp.cz/"
        },
        {
          "label": "ŘLP ENR 1",
          "url": "https://aim.rlp.cz/vfrmanual/actual/enr_1_cz.html"
        }
      ],
      "example": [
        [
          "Stálý stav",
          "AIP a letecká mapa"
        ],
        [
          "Změny platné dnes",
          "NOTAM a doplňky AIP"
        ],
        [
          "Plán a skutečná aktivace",
          "AUP, UUP a ověření podle postupu pro daný prostor"
        ]
      ]
    },
    {
      "id": "tri-vysky-pro-jeden-letoun",
      "chapter": 0,
      "title": "Tři výšky pro jeden letoun",
      "intro": "Představ si letoun nad kopcem. Nad mořem je pořád stejně vysoko, ale kopec se blíží. Už to stačí k pochopení, proč na mapě záleží na zkratce za výškou.",
      "body": [
        "AMSL znamená nad střední hladinou moře. AGL znamená nad zemí přímo pod tebou. Let ve 2 000 ft AMSL nad terénem 900 ft AMSL má přibližně 1 100 ft AGL. Nad kopcem 1 700 ft AMSL by ve stejné nadmořské výšce zbývalo jen asi 300 ft. Ft jsou stopy, jedna stopa je 0,3048 m.",
        "QNH je nastavení, při němž výškoměr na zemi ukáže přibližně nadmořskou výšku letiště. FL používá standard 1013,25 hPa. V české letové informační oblasti Praha je převodní výška obvykle 5 000 ft AMSL. Výjimky a převodní hladinu čti v AIP ENR 1.7. FL 65 je označení plochy odpovídající indikaci 6 500 ft na standardním tlaku. Geometrická výška nad mořem se může lišit.",
        "Minima VFR se měří vůči terénu a překážkám. Nad hustě zastavěnou oblastí nebo shromážděním stanoví SERA obecně těsnější ochranu, 1 000 ft nad nejvyšší překážkou v okruhu 600 m. Jinde je minimum 500 ft nad povrchem i s ohledem na nejvyšší překážku v okruhu 150 m. Obecné výjimky platí pro vzlet, přistání a povolení úřadu. UL 1 navíc vyžaduje možnost nouzově přistát při ztrátě výkonu."
      ],
      "caption": "Zelená šipka začíná na kopci, modrá u hladiny moře. Stejná výška letounu v obrázku tak dává dvě různé délky.",
      "question": "Terén se přede mnou zvedne o 600 ft. Výškoměr s QNH ukazuje stejně. Jak se změní mezera pod letounem?",
      "answer": "Přibližně se zmenší o 600 ft, pokud letíš ve stejné nadmořské výšce.",
      "citation": "AIP ČR ENR 1.7; SERA.3105, 5005(f); UL 1 bod 4.4",
      "sources": [
        {
          "label": "AIP ENR 1.7",
          "url": "https://aim.rlp.cz/eaip/html/eAIP/LK-ENR-1.7-cz-CZ.html"
        },
        {
          "label": "EASA SERA",
          "url": "https://www.easa.europa.eu/en/document-library/easy-access-rules/easy-access-rules-standardised-european-rules-air"
        },
        {
          "label": "LAA ČR UL 1",
          "url": "https://www.laacr.cz/tml/files/2026/09/2026-09-02_UL-1.pdf"
        }
      ],
      "diagram": "figures/9.webp",
      "diagramAlt": "Dvě šipky od stejného letadla měří výšku vůči terénu a hladině moře."
    },
    {
      "id": "jak-poznas-ze-ti-chybi-kyslik",
      "chapter": 1,
      "title": "Jak poznáš, že ti chybí kyslík",
      "intro": "Hypoxie je nedostatek kyslíku v tkáních. Při letu je zrádná tím, že může zhoršit úsudek dřív, než sám rozpoznáš, že s tebou něco není v pořádku.",
      "body": [
        "Ve vyšší hladině zůstává podíl kyslíku ve vzduchu přibližně stejný, ale celkový tlak je menší. Každý nádech tak dodá méně kyslíku. Projevy mohou připomínat únavu, bolest hlavy nebo nepřirozeně dobrý pocit. Někdo hůř vidí a začne pomalu řešit jednoduché věci.",
        "Oxid uhelnatý působí jinak. Může unikat například z poškozeného výfuku přes topení. Nemá zápach a krev pak přenáší méně kyslíku. Současná nevolnost nebo bolest hlavy u více lidí a výstraha detektoru jsou důležité signály. Běžný prstový oxymetr může v případě otravy ukazovat zavádějící hodnotu.",
        "Při podezření na výškovou hypoxii použij dostupný kyslík a bezpečně sestup podle výcviku. Při podezření na oxid uhelnatý má přednost nouzový postup konkrétního stroje, přívod čerstvého vzduchu, včasné přistání a zdravotnická pomoc. NCO.OP.190 ukládá posoudit riziko. Pokud je nelze určit, stanoví náhradní pravidla pro členy posádky nezbytné pro let mezi 10 000 a 13 000 ft nad 30 minut a pro všechny osoby nad 13 000 ft. Jde o tlakovou výšku v kabině."
      ],
      "caption": "Příznaky může první zpozorovat druhý člověk v kabině. Pomalá odpověď na jednoduchou otázku je důvod zkontrolovat situaci.",
      "question": "Dvěma lidem v kabině začne bolet hlava v malé výšce. Co tě má napadnout?",
      "answer": "Mimo jiné oxid uhelnatý. Zkontroluj výstrahy a použij nouzový postup typu.",
      "citation": "FAA PHAK kap. 17 „Hypoxia“ a „Carbon Monoxide Poisoning“; NCO.OP.190; CDC „Confirmation of Diagnosis“",
      "sources": [
        {
          "label": "FAA PHAK kap. 17",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-17-aeromedical-factors"
        },
        {
          "label": "EASA NCO.OP.190",
          "url": "https://www.easa.europa.eu/en/document-library/easy-access-rules/online-publications/easy-access-rules-air-operations?erules-id=ERULES-1963177438-18537"
        },
        {
          "label": "CDC CO Guidance",
          "url": "https://www.cdc.gov/carbon-monoxide/hcp/clinical-guidance/"
        }
      ],
      "photo": "art/human.webp",
      "photoAlt": "Pilot s náhlavní soupravou sedí v kabině lehkého letadla."
    },
    {
      "id": "predletova-prohlidka-vlastniho-pilota",
      "chapter": 1,
      "title": "Předletová prohlídka vlastního pilota",
      "intro": "Na letadle si všimneš volného víčka nádrže. K vlastnímu stavu se stejnou pozorností přistupuje pomůcka IMSAFE. Její anglická písmena si můžeš pamatovat jako šest otázek.",
      "body": [
        "I, Illness, znamená nemoc. M, Medication, jsou léky. I obyčejné nachlazení může komplikovat vyrovnání tlaku v uších a některé léky tlumí pozornost. Pokud váháš nad slučitelností s létáním, prober ji s leteckým lékařem.",
        "S, Stress, znamená stres. A, Alcohol, připomíná alkohol včetně doznívajících účinků. F, Fatigue, je únava. E, Emotion, označuje emoce. Před letem posuď také jídlo a hydrataci. Zvlášť si všímej kombinací. Špatný spánek, spěch a náročný boční vítr tě zatíží současně.",
        "Řekni si předem, co uděláš, když některá odpověď vyjde špatně. Místní lekci můžeš přeložit nebo s instruktorem změnit na pozemní přípravu. Záložní varianta se rozhoduje lépe bez čekajících cestujících."
      ],
      "caption": "Projdi všech šest otázek před odletem a znovu po významné změně plánu. Rozhodnutí dává smysl teprve s konkrétním letadlem, podmínkami a úkolem.",
      "question": "Spal jsi jen několik hodin a dnešní let má víc úkolů než obvykle. Jak omezíš zatížení?",
      "answer": "Spolu s instruktorem zvaž změnu úkolu nebo termínu. Únavu řeš ještě před vstupem do kabiny.",
      "citation": "FAA PHAK kap. 2 „I’M SAFE Checklist“; EASA MED.A.020",
      "sources": [
        {
          "label": "FAA PHAK kap. 2",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-2-aeronautical-decision-making"
        },
        {
          "label": "EASA Aircrew",
          "url": "https://www.easa.europa.eu/en/document-library/easy-access-rules/easy-access-rules-aircrew-regulation-eu-no-11782011"
        }
      ],
      "photo": "art/cockpit.webp",
      "photoAlt": "Posádka před odletem probírá mapu a plán letu.",
      "example": [
        [
          "I – Illness",
          "Nemoc"
        ],
        [
          "M – Medication",
          "Léky"
        ],
        [
          "S – Stress",
          "Stres"
        ],
        [
          "A – Alcohol",
          "Alkohol"
        ],
        [
          "F – Fatigue",
          "Únava"
        ],
        [
          "E – Emotion",
          "Emoce"
        ]
      ]
    },
    {
      "id": "prostorova-dezorientace",
      "chapter": 1,
      "title": "Proč tělo v oblaku klame",
      "intro": "Prostorová dezorientace znamená, že špatně vnímáš náklon, sklon nebo pohyb letadla. Můžeš mít silný pocit, že letíš rovně, i když se letadlo naklání. Problém nastává, když pocit pokládáš za informaci o skutečné poloze letounu.",
      "body": [
        "Za jasného dne vidíš obzor, hranici země a oblohy. Když nakloníš letadlo, horizont se v okně nakloní vůči palubní desce. Hned máš vnější srovnání. V mraku jsou všechna okna stejná, takže tuhle kontrolu ztratíš.",
        "V hlubší části ucha jsou tři malé, tekutinou vyplněné kanálky, které reagují na změny otáčení hlavy. Fungují podobně jako tekutina ve sklenici. Při změně otáčení se tekutina vůči kanálku krátce pohne. Velmi pomalý začátek může uniknout vnímání a při ustáleném otáčení signál postupně zeslábne. Další části vnitřního ucha vnímají společný účinek tíhy a zrychlení. Mozek jejich signál obvykle ověřuje očima.",
        "Když vnější horizont zmizí, stejný pocit může odpovídat několika různým pohybům. Umělý horizont, pokud je k dispozici a pracuje správně, ukazuje postoj letounu nezávisle na tom, co cítíš. Další lekce ukazuje klam při srovnání náklonu v konkrétním sledu."
      ],
      "caption": "Při pohledu z kabiny v oblaku můžeš rozeznat palubní desku, ale venku nemáš žádný pevný horizont, podle kterého se dá změřit náklon.",
      "question": "V kabině se cítíš zcela rovně, venku nic nerozeznáš. Co ti ten pocit sám o sobě potvrdí?",
      "answer": "Jen to, jak vnímáš pohyb. Ke zjištění skutečné polohy potřebuješ spolehlivou referenci a nácvik jejího používání.",
      "citation": "FAA Airman Education, „Vestibular Illusions“, „The Leans“; FAA PHAK kap. 17",
      "sources": [
        {
          "label": "FAA Spatial Disorientation",
          "url": "https://www.faa.gov/pilots/training/airman_education/topics_of_interest/spatial_disorientation"
        },
        {
          "label": "FAA PHAK kap. 17",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-17-aeromedical-factors"
        }
      ],
      "interactive": "disorientation"
    },
    {
      "id": "klam-naklonu",
      "chapter": 1,
      "title": "Jak vzniká falešný pocit náklonu",
      "intro": "Stejný výcvikový letoun ve třech okamžicích. Kresby ukazují skutečný údaj umělého horizontu. Text pod nimi popisuje, co může pilot v oblaku pociťovat.",
      "body": [
        "Při pozvolném náklonu může změna zůstat pod prahem vnímání. V ustáleném pohybu pak signál vnitřního ucha zeslábne.",
        "Při rychlejším návratu do vodorovna dostane mozek silnější signál o pohybu opačným směrem. Proto může pilot po srovnání letounu pociťovat falešný náklon. Tomuto klamu se říká the leans.",
        "Při výcviku se uč včas rozpoznat ztrátu vizuálního horizontu. Při nečekané ztrátě vnějšího obrazu se drž spolehlivých přístrojů a nacvičeného postupu a požádej včas o pomoc."
      ],
      "interactive": "disorientation-steps",
      "citation": "FAA Airman Education, „Vestibular Illusions“, „The Leans“; FAA PHAK kap. 17",
      "sources": [
        {
          "label": "FAA Spatial Disorientation",
          "url": "https://www.faa.gov/pilots/training/airman_education/topics_of_interest/spatial_disorientation"
        },
        {
          "label": "FAA PHAK kap. 17",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-17-aeromedical-factors"
        }
      ]
    },
    {
      "id": "jak-najdes-male-letadlo-na-velke-obloze",
      "chapter": 1,
      "title": "Jak najdeš malé letadlo na velké obloze",
      "intro": "Jiný letoun nejdřív vypadá jako tečka. Pokud očima plynule přejedeš celou oblohu, může zapadnout mezi odlesky, sloupky a oblaky.",
      "body": [
        "Přesouvej pohled v krátkých úsecích. V každém směru krátce zastav, aby měl zrak čas detaily zachytit a zaostřit ven. Vyplatí se znovu přehlédnout sektor, který zakryl sloupek. Před zatáčkou ověř oblast, do níž letoun namíří a kterou může při náklonu skrýt křídlo.",
        "Když část oka přesuneš dovnitř na přístroje, po návratu si znovu uvědom nejpravděpodobnější směry přiblížení. Při příletu k letišti se podívej po provozu na finále a na větvích okruhu. Hlášení v rádiu pomůže se směrem, ale jeho původce je potřeba skutečně najít.",
        "Poznáš-li tečku na téměř stejném místě vůči oknu, která se zvětšuje, prověř možnost střetu. Samotný relativní směr může zůstat stálý i při velmi různých kurzech obou letadel."
      ],
      "caption": "Letadlo blízko sloupku okna může být chvíli skryté. V bezpečném okamžiku posuň hlavu a znovu prověř zakrytý sektor.",
      "question": "Provoz hlásí finále a ty jsi na základní větvi okruhu. Co hledáš?",
      "answer": "Trať jiného letounu směrem k prahu, jeho skutečný rozestup a to, zda ti výhled některým směrem blokuje křídlo nebo sloupek.",
      "citation": "FAA AIM 8-1-6 „Vision in Flight“; SERA.3201 a 3210",
      "sources": [
        {
          "label": "FAA AIM 8-1-6",
          "url": "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap8_section_1.html"
        },
        {
          "label": "EASA SERA",
          "url": "https://www.easa.europa.eu/en/document-library/easy-access-rules/easy-access-rules-standardised-european-rules-air"
        }
      ],
      "photo": "art/watch.webp",
      "photoAlt": "Sloupek kabiny zčásti zakrývá výhled na sektor oblohy."
    },
    {
      "id": "jak-zastavit-retezec-chyb",
      "chapter": 1,
      "title": "Jak zastavit řetězec chyb",
      "intro": "TEM znamená Threat and Error Management, řízení hrozeb a chyb. Při rozboru sleduješ také nežádoucí stav letadla, který z nich může vzniknout. Nejlépe je to vidět na příběhu jednoho přiblížení.",
      "body": [
        "Na finále narazíš na silnější poryvy, než jsi čekal. To je hrozba, protože zvyšuje náročnost úkolu. Část hrozby lze předvídat z počasí, větru a délky dráhy. Ve vzletovém nebo příletovém briefingu si řekni, jak na ni budeš reagovat.",
        "Poryv posune letoun stranou. Zkoriguješ ho pozdě a místo bezpečného opakování okruhu zkoušíš dohnat osu velkým náklonem. Pozdní reakce je chyba. Velký náklon a proměnlivá rychlost při malé výšce spolu tvoří nežádoucí stav.",
        "Obranou může být předem dohodnutý bod, pod kterým pokračuješ jen se stabilním přiblížením. Když v tom bodě podmínky nesplníš, provedeš go-around, tedy přerušení přiblížení a odlet podle nácviku. Při rozboru události hledej první bod, kde šlo odchylku zachytit."
      ],
      "caption": "Jedna hrozba může vyvolat několik chyb. Obranu lze vložit před první odchylku i později, dokud zůstává dost času a prostoru.",
      "question": "Instruktor na poslední chvíli mění cvičnou trasu. Co můžeš ověřit na zemi?",
      "answer": "Palivo, aktuální prostor, počasí a chvíli, kdy se rozhodneš o případném návratu nebo odklonu.",
      "citation": "ICAO Doc 9868, PANS-TRG, přehled TEM; FAA AFH kap. 9 „Stabilized Approach“",
      "sources": [
        {
          "label": "ICAO Doc 9868 TEM",
          "url": "https://www.icao.int/APAC/RASG/SafetyTools/19%20%20Procedures%20for%20Air%20Navigation%20Services%20Training-PANS-TRG%20Doc%209868.pdf#page=117"
        },
        {
          "label": "FAA AFH kap. 9",
          "url": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/airplane_handbook/10_afh_ch9.pdf"
        }
      ],
      "photo": "art/approach.webp",
      "photoAlt": "Pohled z kabiny po ose dráhy během přiblížení.",
      "example": [
        [
          "Poryv na finále – Hrozba",
          "Vnější situace zvyšuje náročnost."
        ],
        [
          "Pozdní korekce – Chyba",
          "Zásah nenastane včas nebo má nepřiměřený rozsah."
        ],
        [
          "Rozjeté přiblížení – Nežádoucí stav",
          "Osa, rychlost a náklon přestanou současně vycházet."
        ],
        [
          "Včasný odlet – Obrana",
          "Přerušení přiblížení vrátí prostor k rozhodnutí."
        ]
      ]
    },
    {
      "id": "jak-poznas-ze-prisel-cas-zmenit-plan",
      "chapter": 1,
      "title": "Jak poznáš, že přišel čas změnit plán",
      "intro": "Rozhodnutí bývá snazší, když si před vzletem určíš pozorovatelnou podmínku pro odklon. V letu pak porovnáš vývoj s připravenou dohodou.",
      "body": [
        "Můžeš si říct například „Než vletím do zužujícího se údolí, z ověřeného bodu zkontroluju výhled na připravenou únikovou trasu. Pokud ho ztrácím, změním plán ještě v prostoru s bezpečnou možností obratu.“ Konkrétní hranice vybírej podle terénu, tvé zkušenosti, použitelného minima a rezervy pro obrat.",
        "Stejně postupuj s palivem. Scházející čas na jednom úseku se přičte k plánovanému příletu a ubere palivo v nádrži. Stanov si předem bod, kdy přestaneš spoléhat na přílet do původního cíle.",
        "Obava z toho, že zklameš cestující nebo zkrátíš lekci, je skutečná forma tlaku. Před startem s ostatními prober, jaká změna plánu je běžná a co budeš dělat, když podmínky klesnou."
      ],
      "caption": "Vlevo je čitelný průlet údolím a vpravo se zavírá dohlednost. Uvažuj i místo, kde máš ještě prostor v klidu zpomalit nebo se otočit.",
      "question": "U druhého bodu jsi o 15 minut později. Co zkontroluješ?",
      "answer": "Nový odhad příletu, využitelné palivo, podmínky v cíli i na odklonu a čas, kdy se musíš rozhodnout.",
      "citation": "FAA PHAK kap. 2 „Risk Management“ a „Aeronautical Decision-Making“; NCO.OP.125 a 185",
      "sources": [
        {
          "label": "FAA PHAK kap. 2",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-2-aeronautical-decision-making"
        },
        {
          "label": "EASA Part-NCO",
          "url": "https://www.easa.europa.eu/en/document-library/easy-access-rules/online-publications/easy-access-rules-air-operations?erules-id=ERULES-1963177438-13596"
        }
      ],
      "photo": "art/reroute.webp",
      "photoAlt": "Širší část údolí je dobře viditelná, další větev mizí pod nízkými oblaky."
    },
    {
      "id": "kolik-vzduchu-je-kolem-kridla",
      "chapter": 2,
      "title": "Kolik vzduchu je kolem křídla",
      "intro": "Ve vyšší poloze tlačí na letadlo menší sloupec vzduchu. Tlak tedy s výškou klesá. Ve stejně vysoké poloze může být vzduch teplejší nebo chladnější, a tím také různě hustý.",
      "body": [
        "Mezinárodní standardní atmosféra, ISA, je společný výchozí model pro přístroje a údaje o výkonech. U hladiny moře má 1013,25 hPa a 15 °C. V modelové troposféře klesá teplota o 6,5 °C na kilometr, přibližně 2 °C na 1 000 ft. V pěti tisících stopách tak vychází asi 5 °C.",
        "Představ si stejný vzlet ráno a za horkého odpoledne. Při podobném tlaku má teplý vzduch nižší hustotu. Ke stejné indikované rychlosti po rozjezdu potřebuješ větší skutečnou rychlost vůči vzduchu a vrtule i motor mohou mít horší výkon.",
        "Skutečný průběh teploty se od modelu liší. Když v určité vrstvě s výškou roste, říká se tomu inverze. Stabilní vrstva může zadržet mlhu a znečištění nízko nad zemí. Záznam profilu větru a teplot může ukázat něco jiného než jediná zpráva z dráhy."
      ],
      "caption": "S každou tisícovkou stop vynes asi o 2 °C nižší teplotu. Tenká čára je ideální model, skutečnou teplotu zjišťuješ pro daný den.",
      "question": "Na letišti ve 2 000 ft je 29 °C. O kolik je tepleji vůči modelu?",
      "answer": "ISA v této výšce dává zhruba 11 °C, tedy asi o 18 °C méně než skutečnost.",
      "citation": "FAA PHAK kap. 4 „Structure of the Atmosphere“ a kap. 12 „Temperature“; FAA IFH kap. 5",
      "sources": [
        {
          "label": "FAA PHAK kap. 4",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-4-principles-flight"
        },
        {
          "label": "FAA PHAK kap. 12",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-12-weather-theory"
        },
        {
          "label": "FAA IFH str. 5-2 a 5-3",
          "url": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/FAA-H-8083-15B.pdf#page=83"
        }
      ],
      "diagram": "figures/16.webp",
      "diagramAlt": "Profil ISA má u moře 15 °C, v 5 000 ft asi 5 °C a v 10 000 ft asi −5 °C."
    },
    {
      "id": "proc-v-udoli-vznikne-mlha",
      "chapter": 2,
      "title": "Proč v údolí vznikne mlha",
      "intro": "Ve vzduchu je vodní pára. Když se vzduch ochladí natolik, že už ji nedokáže všechnu udržet, začne se srážet v drobné kapky. Při zemi je vidíš jako mlhu, výš jako oblak.",
      "body": [
        "Rosný bod je teplota, při níž se vzduch za daného tlaku nasytí. Představ si teplotu 12 °C a rosný bod 11 °C v chladném údolí. Stačí další malé ochlazení a dohlednost může rychle klesnout. Teče-li do údolí chladnější vzduch ze svahů, podmínky se mění nerovnoměrně.",
        "Za jasné slabě větrné noci půda vyzařuje teplo a ochlazuje vzduch těsně nad sebou. Pokud je vlhký, vzniká radiační mlha. Po východu slunce se může rozpadat od okrajů, ale průběh závisí na větru, slunci a hloubce vrstvy.",
        "Vystupující vzduch se rozpíná a ochlazuje. Je-li při stejném mechanismu rozdíl teploty a rosného bodu větší, musí vzduch zpravidla stoupat déle, než se nasytí. Vrstvy a místní vlhkost tento obraz mění. Pro let vycházej z pozorované a předpovězené základny a z rezervy nad terénem."
      ],
      "caption": "Hřebeny mohou být na slunci, zatímco údolí vyplňuje mělká mlha. Dobré pozorování na jednom letišti ti samo neřekne, jestli je čitelná sousední trasa.",
      "question": "Teplota a rosný bod se v údolí přiblížily na 1 °C. Co to říká?",
      "answer": "Vzduch má malou rezervu do nasycení. Pro skutečný výhled sleduj ochlazování, pozorování mlhy a předpověď.",
      "citation": "FAA PHAK kap. 12 „Moisture and Temperature“, „Fog“, „Clouds“; NOAA/NWS „Dry Adiabatic Lapse Rate“",
      "sources": [
        {
          "label": "FAA PHAK kap. 12",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-12-weather-theory"
        },
        {
          "label": "NOAA/NWS Adiabatic Lapse Rate",
          "url": "https://forecast.weather.gov/glossary.php?word=adiabat"
        }
      ],
      "photo": "art/fog.webp",
      "photoAlt": "Mlha se drží u dna údolí a některé hřebeny zůstávají volné."
    },
    {
      "id": "tepla-fronta",
      "chapter": 2,
      "title": "Teplá fronta. Vlhký vzduch vystupuje pomalu",
      "intro": "Fronta je přechod mezi dvěma velkými oblastmi vzduchu s odlišnou teplotou a hustotou. Chladnější vzduch je při srovnatelném tlaku zpravidla hustší. V učebnicovém řezu tvoří při zemi klín, nad kterým teplejší vzduch stoupá. Když k němu přichází teplejší vzduch, začne po něm vystupovat.",
      "body": [
        "U teplé fronty nahrazuje teplejší vzduch chladnější. Zvedá se přes jeho pozvolný klín. Vystupující vzduch se rozpíná a chladne. Pokud obsahuje dost vodní páry, část zkondenzuje do oblaku. Zdvižená oblast tak bývá široká a oblaky se mohou objevit dlouho před přechodem fronty u letiště.",
        "S přibližující se frontou často vidíš postupně vyšší oblačnost, její houstnutí, pak nižší vrstevnaté oblaky a souvislejší srážky. Pro let VFR je podstatné, že výhled nad terénem může mizet postupně. Cíl má teď třeba dobré podmínky, ale za hodinu už může být přílet horší.",
        "Při plánování použij pozorování i předpověď základny, dohlednosti a srážek pro odlet, trať, návrat a odklon. Samotný symbol teplé fronty v mapě nedává spolehlivý čas pro konkrétní údolí."
      ],
      "caption": "Barevný řez ukazuje vzduch a jeho pohyb. Letecká ilustrace nahoře ukazuje, jak může široká vrstvená oblačnost a vytrvalejší déšť vypadat v krajině.",
      "question": "Po celé trase je pomalu nižší základna a přibývá déšť. Co ověříš před odletem?",
      "answer": "Časový vývoj pro trať i cíl, možnost cestou bezpečně zůstat pod oblaky a včasnou únikovou trasu.",
      "citation": "FAA Aviation Weather Handbook FAA-H-8083-28B, kap. 11, „Warm Fronts“ a „Cold Fronts“; NOAA/NWS",
      "sources": [
        {
          "label": "FAA Weather Handbook 28B",
          "url": "https://www.faa.gov/sites/faa.gov/files/FAA-H-8083-28B.pdf#page=138"
        },
        {
          "label": "NOAA/NWS Fronts",
          "url": "https://www.weather.gov/crp/weather_education"
        }
      ],
      "interactive": "front-warm"
    },
    {
      "id": "studena-fronta",
      "chapter": 2,
      "title": "Studená fronta. Studený vzduch tlačí zespodu",
      "intro": "Když naopak postupuje chladný vzduch, jeho hutnější vrstva se nasune pod teplou. Teplejší vzduch je nucen vystoupat rychleji a v užším pásu než u typické teplé fronty.",
      "body": [
        "V běžném modelu přichází chladnější vzduch zleva a tlačí se při zemi doprava. Před čelem je teplejší vzduch vytlačen nahoru. Pokud je teplý vzduch vlhký a nestabilní, může v úzkém pásu vzniknout pás mohutných oblaků, přeháněk nebo bouřek.",
        "Mění se také vítr, teplota a dohlednost. Pod přeháňkou může dohlednost prudce klesnout, i když je za ní obloha světlejší. Síla i rozložení srážek závisí na rychlosti fronty, terénu, obsahu vlhkosti a stabilitě vzduchu.",
        "Rozlišuj příčinu od typického vzhledu. U teplé fronty vystupuje teplý vzduch po vzdálené šikmé vrstvě. U studené vystupuje před čelem chladné hmoty. Obě mohou přinést nebezpečné počasí a ani jedna z nich nevypadá pokaždé stejně."
      ],
      "interactive": "front-cold",
      "citation": "FAA Aviation Weather Handbook FAA-H-8083-28B, kap. 11, „Warm Fronts“ a „Cold Fronts“; NOAA/NWS",
      "sources": [
        {
          "label": "FAA Weather Handbook 28B",
          "url": "https://www.faa.gov/sites/faa.gov/files/FAA-H-8083-28B.pdf#page=138"
        },
        {
          "label": "NOAA/NWS Fronts",
          "url": "https://www.weather.gov/crp/weather_education"
        }
      ],
      "question": "V dálce se zformoval rychle rostoucí pás přeháněk. Proč nestačí, že je přímo nad letištěm ještě jasno?",
      "answer": "Podmínky na trase a v očekávaném čase příletu závisejí na pohybu i vývoji pásu. Zkontroluj časové snímky a připrav odklon včas."
    },
    {
      "id": "co-se-deje-na-zavetrne-strane-kopce",
      "chapter": 2,
      "title": "Co se děje na závětrné straně kopce",
      "intro": "Vítr se kvůli hřebeni musí zvednout, obejít jej nebo se v něm stočit. Pohled na vítr na stojánce často neprozradí, co se děje o pár kilometrů dál nad kopcem.",
      "body": [
        "Na návětrné straně proud často vystupuje po svahu. Nad hřebenem může zrychlovat. Za hřebenem se za vhodných podmínek objeví rychlý sestup, vlnění a rotor, tedy oblast vířivého proudění. Hladce vypadající oblak ve tvaru čočky může signalizovat vlnové proudění.",
        "Střih větru je rychlá prostorová změna jeho směru nebo síly. Když do jiné vrstvy vletíš, rychlost vůči vzduchu se může změnit dřív, než letoun stihne přizpůsobit pohyb vůči zemi. Na přiblížení tak může náhle ubýt rychlost nebo se změnit dráha letu.",
        "Předem posuď směr větru vzhledem k hřebeni, předpověď turbulence a výškový profil. Rozhodnutí přidat odstup od terénu nebo změnit trasu dělej ještě tam, kde máš bezpečnou možnost otočit."
      ],
      "caption": "Šipky se čtou ve směru větru. Na jedné straně proud stoupá, na závětrné straně může klesat a rozvířit se. Průběh závisí na síle větru a vrstvení vzduchu.",
      "question": "Na letišti v údolí je slabý vítr. Nahoře vane přes hřeben silně. Který údaj rozhoduje o riziku turbulence u hřebene?",
      "answer": "Proudění kolem hřebene, včetně větru ve výšce a stability vrstev. Přízemní údaj letiště je jen místní měření.",
      "citation": "FAA PHAK kap. 12 „Mountain Wave“ a „Low-Level Wind Shear“; ČHMÚ SWL",
      "sources": [
        {
          "label": "FAA PHAK kap. 12",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-12-weather-theory"
        },
        {
          "label": "ČHMÚ mapa SWL",
          "url": "https://www.chmi.cz/letectvi/predpovedi-pro-letani/swl-mapa"
        }
      ],
      "photo": "art/mountain.webp",
      "photoAlt": "Oblak ve tvaru čočky nad závětrnou stranou lesnatého hřebene."
    },
    {
      "id": "bourka-ma-nekolik-nebezpecnych-casti",
      "chapter": 2,
      "title": "Bouřka má několik nebezpečných částí",
      "intro": "Bouřka vzniká, když má vlhký vzduch podmínky vystupovat a dostane podnět k výstupu, například prohřátí povrchu nebo frontu. Mohutný bouřkový oblak se označuje CB, cumulonimbus.",
      "body": [
        "V počáteční fázi převládá výstup. Vzduch při výstupu chladne a pára kondenzuje. U zralé buňky už vedle stoupavého proudu padají srážky, které napomáhají vzniku klesavého proudu. Po dosažení země se může klesavý proud rozbíhat do stran jako nárazový výtok. Prudký lokální sestup se nazývá downburst.",
        "Kovadlina nahoře vzniká rozbíháním horní části oblaku do stran. Kroupy, turbulence, blesky nebo nárazy větru nemusí být omezené na nejtmavší srážkové jádro. Ani zdánlivá mezera mezi dvěma buňkami nemusí vydržet do chvíle, kdy tam doletíš.",
        "Na meteorologickém radaru sleduj čas snímků, směr pohybu, rychlost růstu a celou oblast. Radar zobrazuje hlavně srážkové odrazy. Pro plánování letu použij i oblastní předpověď a výstrahy. Rozhodni s rezervou, dokud je bezpečná obletová nebo návratová možnost čitelná."
      ],
      "caption": "Vzestupný proud živí věž oblaku, srážky a ochlazený vzduch padají jinou částí. U země může sestup vyvolat poryv i stranou od srážek.",
      "question": "Na starším radarovém snímku je mezi buňkami mezera. Jak ji ověříš?",
      "answer": "Porovnáš vývoj snímků a aktuální podmínky, plán upravíš s rezervou. Obraz na displeji nemusí ukazovat nejnovější polohu hran.",
      "citation": "FAA PHAK kap. 12 „Thunderstorms“, kap. 13 „Radar“; ČHMÚ SWL a platné výstrahy",
      "sources": [
        {
          "label": "FAA PHAK kap. 12",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-12-weather-theory"
        },
        {
          "label": "FAA PHAK kap. 13",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-13-aviation-weather-services"
        },
        {
          "label": "ČHMÚ mapa SWL",
          "url": "https://www.chmi.cz/letectvi/predpovedi-pro-letani/swl-mapa"
        }
      ],
      "photo": "art/weather.webp",
      "photoAlt": "Bouřkový oblak s rozložitou kovadlinou a zřetelným pásem srážek."
    },
    {
      "id": "metar-taf",
      "chapter": 2,
      "title": "Letištní počasí bez luštění",
      "intro": "METAR je standardizované hlášení naměřeného počasí na letišti. TAF je předpověď pro letiště na určené období. V prvním hledáš „jak je teď“, ve druhém „jak se to může změnit do příletu“.",
      "body": [
        "Fiktivní zprávu v obrázku čti jako krátkou větu. Dvanáctého ve 12:30 UTC vane vítr ze zeměpisného směru 240° rychlostí 12 kt, s nárazy 22 kt. Při porovnání s magnetickým směrem dráhy sjednoť reference. Dohlednost je osm kilometrů a pozorují se slabé dešťové přeháňky.",
        "BKN018 znamená, že vrstva zakrývá pět až sedm osmin oblohy a její základna je 1 800 ft nad úrovní letiště. Věnuj pozornost jednotkám. Výška vrstvy nad letištěm ti ještě neříká, kolik by bylo místa nad hřebenem na trase. 17/13 je teplota a rosný bod ve °C, Q1007 je nastavení QNH v hPa.",
        "V TAFu si najdi dobu platnosti. FM uvádí začátek nové převládající situace, BECMG označuje změnu během daného období a TEMPO dočasné výkyvy, každý kratší než hodinu a dohromady méně než polovinu uvedeného období. Údaj TEMPO 1214/1217 znamená možnost dočasných podmínek dvanáctého mezi 14. a 17. hodinou UTC."
      ],
      "caption": "Za kódem je jedna pozorovaná situace. Kód ve zprávě čti zleva doprava.",
      "question": "TAF má TEMPO 1214/1217 3000 SHRA BKN008 a přiletíš asi v 15:10 UTC. Co to znamená?",
      "answer": "Počítej s dočasnou dohledností 3 km, dešťovými přeháňkami a základnou BKN asi 800 ft nad letištěm. Zvaž terén a jiný přílet nebo čas.",
      "citation": "ČHMÚ „Co je to METAR, TAF?“; ŘLP L 3 a L 10157, tabulky METAR/SPECI a TAF",
      "sources": [
        {
          "label": "ČHMÚ METAR a TAF",
          "url": "https://www.chmi.cz/-/co-je-to-metar-taf"
        },
        {
          "label": "Předpis L 3",
          "url": "https://aim.rlp.cz/predpisy/predpisy/dokumenty/L/L-3/data/print/L3_cely.pdf#page=95"
        },
        {
          "label": "Předpis L 10157",
          "url": "https://aim.rlp.cz/predpisy/predpisy/dokumenty/L/L-10157/data/print/L10157_cely.pdf#page=84"
        }
      ],
      "interactive": "metar"
    },
    {
      "id": "radio-kunovice",
      "chapter": 3,
      "title": "První hovor s věží v Kunovicích",
      "intro": "Řídící musí nejdřív vědět, komu odpovídá. Potom potřebuje z tvých několika slov pochopit, kde je letadlo a co se chystá udělat.",
      "body": [
        "K 17. 12. 2026 je pro Kunovice VĚŽ publikován kanál 120,105. Před letem ověř kanál, provozní dobu a hlásný bod z účinných údajů. Chvíli poslouchej, abys nevstoupil do probíhajícího hovoru. Při prvním kontaktu uveď stanici a svůj úplný volací znak. Další obsah závisí na situaci a místních postupech.",
        "Při vstupu z G nebo E do aktivního CTR LKKU navaž spojení 3 minuty před vstupem. AIP AD 2.22.4.1 uvádí identifikaci, typ, vstupní a výstupní bod, vypočítaný čas vstupu a letiště přistání. V ukázce jde o průlet. Polohu, výšku a skutečný záměr sděl podle situace a pokynů.",
        "CTR je řízený okrsek začínající u země. Čekání na odpověď, potvrzení že tě stanice slyší ani informace o dráze samy o sobě nedávají povolení k jeho vstupu. Sleduj hranici a vyžádej upřesnění. Mimo provoz TWR se ověřuje odlišný postup pro AFIS v letištní provozní zóně (ATZ)."
      ],
      "caption": "Stanici na zemi nejvíc pomáhá krátká zpráva s údaji, podle kterých umístí tvůj letoun mezi ostatní provoz.",
      "question": "Slyšíš „OK-ABC, vyčkávejte“. Můžeš vstoupit do řízeného okrsku?",
      "answer": "Vyčkej mimo podle situace a místního postupu. „Vyčkávejte“ je výzva počkat na další zprávu.",
      "citation": "AIP ČR LKKU AD 2.18 a 2.22.4.1; ŘLP LKKU 1.9.5–1.9.7 a ENR 6 bod 6.2.3",
      "sources": [
        {
          "label": "AIP AD 2 LKKU",
          "url": "https://aim.rlp.cz/eaip/html/eAIP/LK-AD-2.LKKU-cz-CZ.html"
        },
        {
          "label": "ŘLP VFR LKKU",
          "url": "https://aim.rlp.cz/vfrmanual/actual/lkku_text_cz.html"
        },
        {
          "label": "ŘLP ENR 6",
          "url": "https://aim.rlp.cz/vfrmanual/actual/enr_6_cz.html"
        }
      ],
      "photo": "art/radio.webp",
      "photoAlt": "Ilustrace k tématu „První hovor s věží v Kunovicích“.",
      "example": [
        [
          "Pilot",
          "Kunovice věž, Oskar Kilo Alfa Bravo Charlie."
        ],
        [
          "Věž",
          "OK-ABC, Kunovice věž, vysílejte."
        ],
        [
          "Pilot",
          "OK-ABC, Cessna 172, vstup ECHO v [čas UTC], výstup SIERRA, přistání Kyjov, žádám průlet CTR."
        ]
      ]
    },
    {
      "id": "jak-zpetne-cteni-zachyti-chybu",
      "chapter": 3,
      "title": "Jak zpětné čtení zachytí chybu",
      "intro": "Ve sluchátkách může „dva čtyry“ a „dva nula“ znít podobně. Zpětné čtení znamená, že zopakuješ kritickou část zprávy, aby vysílající slyšel, co jsi opravdu přijal.",
      "body": [
        "Představ si výcvik na letišti s více dráhami. Věž řekne „OK-ABC, vyčkávejte před dráhou tři nula“. Ty zopakuješ pokyn, označení dráhy a volací znak. Pokud omylem vyslovíš „dva nula“, řídící může chybu opravit ještě před pohybem letadla.",
        "Podle SERA.8015(e) se čtou zpět mimo jiné traťová povolení, vstup na dráhu, vzlet, přistání, vyčkávání před dráhou, křížení a pojíždění na dráze. Dále dráha v používání, výškoměr, kód SSR, nový kanál, pokyny k hladině, kurzu a rychlosti a převodní hladina. Použij slova a čísla, která potvrzují skutečný obsah.",
        "Pokud údaj nedává smysl nebo přesně nevíš, kde jsi, ponech si bezpečnou rezervu a vyžádej upřesnění. Obecné „rozumím“ vysílajícímu neřekne, jestli jsi správně pochopil rozhodující číslo."
      ],
      "caption": "V ukázce spolu mluví věž a jeden letoun. Zopakováním celé dráhové instrukce si obě strany zkontrolují stejný význam.",
      "question": "Věž ti předá nový kanál a QNH. Které údaje jí sdělíš zpět?",
      "answer": "Oba údaje a volací znak. Když část zprávy nezachytíš, nejdřív si ji nech zopakovat.",
      "citation": "SERA.8015(e)(1)–(3); ŘLP ENR 6 bod 6.1",
      "sources": [
        {
          "label": "EASA SERA.8015",
          "url": "https://www.easa.europa.eu/sites/default/files/dfu/Easy_Access_Rules_for_Standardised_European_Rules_of_the_Air__SERA_.pdf#page=91"
        },
        {
          "label": "ŘLP ENR 6",
          "url": "https://aim.rlp.cz/vfrmanual/actual/enr_6_cz.html"
        }
      ],
      "photo": "art/radiohands.webp",
      "photoAlt": "Ilustrace k tématu „Jak zpětné čtení zachytí chybu“.",
      "example": [
        [
          "Pokyn věže",
          "OK-ABC, vyčkávejte před dráhou tři nula."
        ],
        [
          "Zpětné čtení",
          "Vyčkávám před dráhou tři nula, OK-ABC."
        ]
      ]
    },
    {
      "id": "tri-hlasy-z-letiste",
      "chapter": 3,
      "title": "Tři hlasy z letiště",
      "intro": "Z volacího znaku poznáš, jestli stanice řídí provoz nebo s tebou sdílí informace. Podobná věta může mít podle druhu služby jiný význam.",
      "body": [
        "VĚŽ je stanoviště řízení letového provozu. Na řízeném letišti dává mimo jiné povolení a vydává pokyny pro pohyb po dráze, vzlet a přistání. Poslech a správné zpětné čtení chrání i provoz, který z kabiny nemůžeš zkontrolovat.",
        "INFORMATION může označovat letištní letovou informační službu AFIS. Předává údaje důležité pro bezpečný let a poskytuje pohotovostní službu. RADIO na českém neřízeném letišti poskytuje informace známému provozu podle zveřejněných postupů. Pilot používá informace, vlastní výhled a místní pravidla pro bezpečné zařazení.",
        "V Kunovicích se mimo provoz věže AFIS zřizuje na vyžádání. Pokud v té době AFIS není, letiště je zavřené pro vzlet, přistání a pojíždění. Ověř také předchozí souhlas provozovatele. U neřízeného okruhu je důležité hlásit polohu a záměr podle místních pravidel. Ticho v rádiu nevylučuje provoz bez spojení nebo letadlo, které jsi právě přeslechl."
      ],
      "caption": "Stejná věta „dráha dva čtyry“ může být součást informace, pokynu nebo povolení. Vždy poslouchej celý význam zprávy a kdo ji vyslal.",
      "question": "Stanice RADIO hlásí dráhu v používání. Kdo zkontroluje, že je tvé zařazení do okruhu bezpečné?",
      "answer": "Ty jako pilot. Zohledníš hlášení, vlastní výhled, ostatní provoz a místní postup.",
      "citation": "ŘLP L Frazeologie část III; ENR 6 bod 6.2.2; ŘLP LKKU body 1.1, 1.7",
      "sources": [
        {
          "label": "Předpis L Frazeologie",
          "url": "https://aim.rlp.cz/predpisy/predpisy/dokumenty/L/L-Frazeologie/index.htm"
        },
        {
          "label": "ŘLP ENR 6",
          "url": "https://aim.rlp.cz/vfrmanual/actual/enr_6_cz.html"
        },
        {
          "label": "ŘLP VFR LKKU",
          "url": "https://aim.rlp.cz/vfrmanual/actual/lkku_text_cz.html"
        }
      ],
      "photo": "art/radio.webp",
      "photoAlt": "Ilustrace k tématu „Tři hlasy z letiště“.",
      "example": [
        [
          "Věž",
          "Povolení a pokyny pro řízený provoz."
        ],
        [
          "INFORMATION",
          "Letištní letová informační a pohotovostní služba."
        ],
        [
          "RADIO",
          "Informace známému provozu podle místních postupů."
        ]
      ]
    },
    {
      "id": "kdyz-potrebujes-prednostni-pomoc",
      "chapter": 3,
      "title": "Když potřebuješ přednostní pomoc",
      "intro": "MAYDAY je signál tísně. Oznamuje vážné nebo bezprostřední nebezpečí s potřebou okamžité pomoci. PAN PAN oznamuje naléhavou věc týkající se bezpečnosti, při níž okamžitou pomoc zatím nepotřebuješ.",
      "body": [
        "Představ si, že motor přestal dávat výkon a vybral sis pole pro přistání. Nejdřív letadlo řiď. Podle dostupného času přidej zprávu. V situaci, která se zhoršuje, může i stručné „MAYDAY, OK-ABC, ztráta výkonu, přistávám do pole jižně od letiště“ rychle dát stanici využitelné informace.",
        "Signál se přednostně vysílá třikrát. Potom podle možností uveď stanici, identifikaci, problém, záměr, polohu, výšku a kurz. První tísňové volání směřuj zpravidla na právě používaný kanál. Frekvence 121,500 MHz je k dispozici například při chybějícím spojení, podle okolností.",
        "Pomoc si vyžádej včas i při nejistotě, například když se zhoršuje výkon motoru. Druh zprávy vychází z nebezpečí. Kód odpovídače a další kroky vol podle příslušného postupu a dostupného času."
      ],
      "caption": "Ruční stisk tlačítka umožní mluvit do rádia. Procvič si krátké pořadí slov na zemi se zajištěným nevysíláním.",
      "question": "Máš bezpečný let, ale cestující má zdravotní problém a chceš přednostní přílet. Co ohlásíš?",
      "answer": "Podle naléhavosti použiješ PAN PAN. Když je potřebná okamžitá pomoc nebo hrozí vážné či bezprostřední nebezpečí, vyhlásíš tíseň.",
      "citation": "SERA.14095(a)–(c) a AMC1; ŘLP L Frazeologie",
      "sources": [
        {
          "label": "EASA SERA.14095",
          "url": "https://www.easa.europa.eu/sites/default/files/dfu/Easy_Access_Rules_for_Standardised_European_Rules_of_the_Air__SERA_.pdf#page=208"
        },
        {
          "label": "Předpis L Frazeologie",
          "url": "https://aim.rlp.cz/predpisy/predpisy/dokumenty/L/L-Frazeologie/index.htm"
        }
      ],
      "photo": "art/radiohands.webp",
      "photoAlt": "Ilustrace k tématu „Když potřebuješ přednostní pomoc“.",
      "example": [
        [
          "Tíseň",
          "MAYDAY, MAYDAY, MAYDAY. Podle možností doplň identitu, povahu tísně, záměr a polohu."
        ],
        [
          "Naléhavost",
          "PAN PAN, PAN PAN, PAN PAN. Uveď svou situaci a potřebnou pomoc."
        ]
      ]
    },
    {
      "id": "co-vidi-ridici-kdyz-nastavis-kod",
      "chapter": 3,
      "title": "Co vidí řídící, když nastavíš kód",
      "intro": "Odpovídač přijme dotaz nebo pracuje s přehledovým systémem a vysílá údaje o letadle. Kód je jen jedna položka, kterou může systém získat.",
      "body": [
        "U sekundárního přehledového radaru (SSR) režim A odpovídá čtyřmístným kódem. Každá číslice je od 0 do 7. Při přidělení kódu ho zopakuješ a ověříš nastavenou hodnotu. Na přehledovém pracovišti pomáhá správný kód spojit radiovou komunikaci s konkrétním cílem.",
        "Režim C přidává tlakovou výšku vztaženou ke standardnímu tlaku. Řídící může používat její přepočet podle provozní situace. Režim S umožňuje adresnou komunikaci a další identifikační údaje. Funkce IDENT zvýrazní odpověď, použij ji na žádost řídícího.",
        "Kódy 7700, 7600 a 7500 označují nouzi, poruchu rádiového spojení a protiprávní zásah. Použití má podmínky podle SERA.13005. České ENR 4 vysvětluje i použití kódu A7000. TMZ je prostor s povinným odpovídačem. Podmínky vybavení ověř pro trasu a výšku."
      ],
      "caption": "Systém doplňuje do obrazu provozu údaje o letadle. Konkrétní zobrazení a rozsah služby závisejí na pracovišti.",
      "question": "Řídící žádá IDENT. Znamená to zvolit jiný čtyřmístný kód?",
      "answer": "IDENT je samostatná funkce zvýraznění. Přidělený kód měníš podle odpovídajícího pokynu.",
      "citation": "SERA.13001, 13005, 13015, 6005; ŘLP ENR 4 body 4.1–4.2 a AIP ENR 1.6",
      "sources": [
        {
          "label": "EASA SERA.13005",
          "url": "https://www.easa.europa.eu/sites/default/files/dfu/Easy_Access_Rules_for_Standardised_European_Rules_of_the_Air__SERA_.pdf#page=130"
        },
        {
          "label": "ŘLP ENR 4",
          "url": "https://aim.rlp.cz/vfrmanual/actual/enr_4_cz.html"
        },
        {
          "label": "EASA SERA",
          "url": "https://www.easa.europa.eu/en/document-library/easy-access-rules/easy-access-rules-standardised-european-rules-air"
        }
      ],
      "photo": "art/radar.webp",
      "photoAlt": "Ilustrace k tématu „Co vidí řídící, když nastavíš kód“."
    },
    {
      "id": "co-zkusit-kdyz-radio-ztichne",
      "chapter": 3,
      "title": "Co zkusit, když rádio ztichne",
      "intro": "Ticho může znamenat chybný kanál nebo vypnutý příjem stejně jako skutečnou poruchu. Nejprve udrž let a prověř jednoduché příčiny.",
      "body": [
        "Zkontroluj aktivní, nikoli čekající kanál, hlasitost, audio panel, připojení sluchátek a tlačítko vysílání. Je-li to bezpečné a vybavení dovolí, zkus druhou soupravu. Zkus předchozí pracovní kanál a další vhodný kanál, stanici nebo letadlo podle SERA.14083.",
        "Při potvrzené poruše se podle vybavení používá kód 7600 a/nebo odpovídající indikace ADS-B, tedy přehledového vysílání letadla. Let VFR dále pokračuje v meteorologických podmínkách za viditelnosti k nejbližšímu vhodnému letišti a posádka co nejdříve oznámí přílet příslušnému stanovišti.",
        "Na řízeném letišti sleduj vizuální signály. Pro SLZ projdi také UL 1, bod 3.16.4. Jestliže ATS nepotvrdilo opuštění řízeného prostoru, UL 1 vyžaduje přistání na nejbližším letišti nebo ploše SLZ a telefonické oznámení opuštění. Když spojení selže před plánovaným vstupem do řízeného okrsku, nepokládej mlčení za povolení."
      ],
      "caption": "Dobrý nácvik spojuje tři různé věci: kontrolu soupravy, záchranu spojení a postup pro potvrzenou poruchu.",
      "question": "Neslyšíš nic hned po přeladění. Co je jednoduchá první kontrola?",
      "answer": "Podívej se, zda jsi zvolil správný aktivní kanál a správnou soupravu na audio panelu, pokud to fáze letu dovoluje.",
      "citation": "SERA.14083(a), (c)(1)–(3); UL 1 bod 3.16.4; ŘLP LKKU 1.5 a 1.7",
      "sources": [
        {
          "label": "EASA SERA.14083",
          "url": "https://www.easa.europa.eu/sites/default/files/dfu/Easy_Access_Rules_for_Standardised_European_Rules_of_the_Air__SERA_.pdf#page=198"
        },
        {
          "label": "LAA ČR UL 1",
          "url": "https://www.laacr.cz/tml/files/2026/09/2026-09-02_UL-1.pdf"
        },
        {
          "label": "ŘLP VFR LKKU",
          "url": "https://aim.rlp.cz/vfrmanual/actual/lkku_text_cz.html"
        }
      ],
      "example": [
        [
          "Přijímáš? – Zkontroluj soupravu",
          "Kanál, hlasitost, sluchátka, panel a tlačítko."
        ],
        [
          "Můžeš navázat spojení? – Zkus další možnosti",
          "Předchozí nebo vhodný další kanál, stanice nebo jiné letadlo."
        ],
        [
          "Porucha trvá? – Použij zveřejněný postup",
          "Označ poruchu podle pravidel, udrž podmínky VMC, přistaň na vhodném letišti a oznam přílet."
        ]
      ]
    },
    {
      "id": "ctyri-sily-a-proc-letoun-drzi-vysku",
      "chapter": 4,
      "title": "Čtyři síly a proč letoun drží výšku",
      "intro": "Letoun letí po přímce stálou rychlostí. Přitom na něj stále působí několik velkých sil. Let je rovnoměrný, protože se síly ve výsledku vzájemně vyrovnají.",
      "body": [
        "Tíha působí svisle k Zemi přes těžiště, bod, kde si pro výpočet představujeme soustředěnou hmotnost stroje. Vztlak je část působení vzduchu kolmá ke směru proudění kolem letounu. V jednoduchém vodorovném letu míří přibližně vzhůru a vyrovnává tíhu.",
        "Tah vrtule pomáhá letoun táhnout vpřed. Odpor vzduchu působí proti jeho pohybu vůči vzduchu. V rovnoměrném přímém letu vyjadřuje stejně dlouhá dvojice protilehlých šipek rovnováhu mezi tahem a odporem v našem zjednodušeném obrázku.",
        "Co se stane, když přidáš výkon? V prvním okamžiku může tah převýšit odpor a letoun začne zrychlovat. S vyšší rychlostí se změní odpor i vztlak. O výsledném vývoji pak rozhodne i to, jak řídíš sklon a kterou rychlost držíš."
      ],
      "caption": "Šipka ukazuje směr a velikost. Její začátek v obrázku označuje místo kolem letounu pro přehlednost, nikoli přesný působištní bod každé síly.",
      "question": "Proč letoun při stálé rychlosti stále potřebuje výkon motoru?",
      "answer": "Vodorovná složka tahu vyrovnává odpor. Bez tahu by se letoun v tomto režimu začal zpomalovat nebo by musel změnit trajektorii.",
      "citation": "FAA PHAK kap. 4 „Principles of Flight“, kap. 5 „Forces Acting on the Aircraft“",
      "sources": [
        {
          "label": "FAA PHAK kap. 4",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-4-principles-flight"
        },
        {
          "label": "FAA PHAK kap. 5",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-5-aerodynamics-flight"
        }
      ],
      "diagram": "figures/28.webp",
      "diagramAlt": "Při ustáleném vodorovném letu působí vztlak nahoru, tíha dolů, tah dopředu a odpor dozadu.",
      "photo": "art/controls.webp",
      "photoAlt": "Ilustrace k tématu „Čtyři síly a proč letoun drží výšku“."
    },
    {
      "id": "co-presne-znamena-ze-kridlo-spadlo",
      "chapter": 4,
      "title": "Co přesně znamená, že křídlo spadlo",
      "intro": "Pád je ztráta části vztlaku, když křídlo překročí svůj kritický úhel náběhu. Slovo „úhel“ tady popisuje, jak křídlo nastavíš přitékajícímu vzduchu.",
      "body": [
        "Představ si čáru od přední hrany křídla k zadní. Říká se jí tětiva. Úhel mezi ní a přitékajícím proudem je úhel náběhu. I při klesání může mít křídlo velký úhel náběhu, podle směru pohybu a polohy přídě.",
        "Při malém až středním úhlu obvykle vztlak roste. Při dalším zvětšování se proudění u horního povrchu přestává držet tvaru profilu. Za kritickým úhlem se značná část proudění odtrhne, vztlak klesne a odpor výrazně roste. Na grafu je vidět zlom.",
        "V ustáleném pomalém letu při držení výšky se kritickému úhlu můžeš přiblížit. V prudké zatáčce však můžeš potřebovat větší vztlak a dosáhnout kritického úhlu i při vyšší rychlosti. Základ vybrání je snížit úhel náběhu a provést nacvičený postup konkrétního typu."
      ],
      "caption": "Na grafu je vodorovně úhel náběhu a svisle součinitel vztlaku. Rostoucí část ukazuje vztah pro jednu konfiguraci. Graf nestanoví kritický úhel konkrétního letounu.",
      "question": "Může letoun překročit kritický úhel i nad běžně udávanou pádovou rychlostí v přímém letu?",
      "answer": "Ano. Například při zatáčce s vyšším zatížením křídlo potřebuje větší vztlak.",
      "citation": "FAA PHAK kap. 5 „Stalls“; FAA AFH kap. 5 „Maintaining Aircraft Control“",
      "sources": [
        {
          "label": "FAA PHAK kap. 5",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-5-aerodynamics-flight"
        },
        {
          "label": "FAA Airplane Flying Handbook",
          "url": "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
        }
      ],
      "diagram": "figures/29.webp",
      "diagramAlt": "Křivka součinitele vztlaku roste s úhlem náběhu. Za kritickým úhlem se obrací dolů.",
      "photo": "art/airfoil.webp",
      "photoAlt": "Ilustrace k tématu „Co přesně znamená, že křídlo spadlo“."
    },
    {
      "id": "proc-je-tezke-letet-pomalu-i-rychle",
      "chapter": 4,
      "title": "Proč je těžké letět pomalu i rychle",
      "intro": "Motor musí za letu překonávat odpor. Při pomalém letu je velká část odporu spojená s tvorbou vztlaku. Při rychlém letu více záleží na tvaru stroje a odporu z rychlého obtékání.",
      "body": [
        "V pomalém vodorovném letu letoun nese stejnou tíhu, i když se křídlo pohybuje vzduchem pomaleji. K vytvoření dostatečného vztlaku zpravidla potřebuje větší úhel náběhu. S tím roste indukovaný odpor, tedy odpor spojený s tvorbou vztlaku.",
        "Při rychlém letu narůstá parazitní odpor, do něhož patří odpor tvaru, tření povrchu a vzájemné ovlivnění proudění kolem součástí. Na grafu okrová stoupající čára patří parazitnímu odporu, modrá klesající indukovanému. Zelená je součet.",
        "Sečti obě hodnoty ve stejné rychlosti. Vznikne křivka celkového odporu tvaru U. Její nejnižší bod dává v tomto modelu nejlepší poměr vztlaku k odporu. Minimální výkon a minimální odpor jsou různé režimy. Pro plánování letu používej údaje výrobce."
      ],
      "caption": "Čti tři křivky při stejném vodorovném místě. Součet v bodě minima říká, kde je celkový odpor nejmenší.",
      "question": "Která část odporu při výrazném zrychlování nakonec převažuje?",
      "answer": "Parazitní odpor, který při stejném uspořádání roste s rychlostí.",
      "citation": "FAA PHAK kap. 5 „Drag“, „Lift/Drag Ratio“",
      "sources": [
        {
          "label": "FAA PHAK kap. 5",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-5-aerodynamics-flight"
        }
      ],
      "diagram": "figures/30.webp",
      "diagramAlt": "Parazitní odpor s rychlostí roste, indukovaný klesá a jejich součet má minimum."
    },
    {
      "id": "proc-se-v-naklonu-zdanlive-zvysi-vaha",
      "chapter": 4,
      "title": "Proč se v náklonu zdánlivě zvýší váha",
      "intro": "Když se při zatáčce nakloní křídla, nakloní se i vztlak. Část šikmé šipky táhne letoun do zatáčky. Zbývající svislá část musí dál držet výšku.",
      "body": [
        "Ve vodorovné koordinované zatáčce, tedy bez výrazného skluzu nebo smyku, vyrovnává tíhu jen svislá část vztlaku. Když se náklon zvětší, musí vzrůst celkový vztlak. V sedačce cítíš větší zdánlivou váhu a křídlo nese vyšší násobek zatížení.",
        "V tomto zjednodušeném režimu platí násobek n = 1 / cos φ, kde φ je náklon křídel. Při 60° má svislá složka přesně polovinu celkové šipky, takže celkový vztlak musí být dvojnásobný. Bezrozměrný násobek n je 2, posádka jej v tomto modelu vnímá jako zatížení 2 g.",
        "Při stejné hmotnosti a konfiguraci roste pádová rychlost přibližně s odmocninou násobku. Z 45 kt v přímém letu vychází při 60° kolem 64 kt. Těsný návrat na osu dráhy je proto zrádný, když pilot současně zpomaluje."
      ],
      "caption": "U každého letounu sleduj stejnou výšku svislé složky a stále delší šipku celkového vztlaku. Vedle obrázku jsou přiřazené skutečné hodnoty pro ideální model.",
      "question": "Vzroste násobek stejně i v klesající nebo nestálé zatáčce?",
      "answer": "Uvedený vztah platí za stanovených podmínek. V jiném režimu se zatížení mění podle skutečných sil a trajektorie.",
      "citation": "FAA PHAK kap. 5 „Load Factors in Steep Turns“, obr. 5-39 a 5-53; vlastní trigonometrický přepočet",
      "sources": [
        {
          "label": "FAA PHAK str. 5-34",
          "url": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/phak/07_phak_ch5.pdf#page=34"
        },
        {
          "label": "FAA PHAK kap. 5",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-5-aerodynamics-flight"
        }
      ],
      "diagram": "figures/31.webp",
      "diagramAlt": "Při náklonu 30°, 45° a 60° se zelená šipka vztlaku prodlužuje. Její svislá složka zůstává stejná."
    },
    {
      "id": "po-poryvu-vrati-se-letoun-sam",
      "chapter": 4,
      "title": "Po poryvu. Vrátí se letoun sám?",
      "intro": "Malý poryv vychýlí příď z dosavadní polohy. Stabilita popisuje, co letoun udělá po tomto vychýlení, pokud ho dále aktivně neopravuješ.",
      "body": [
        "Statická stabilita znamená první reakci. Když po vychýlení příď zprvu míří zpátky, je tato reakce stabilizující. Letoun ale může původní polohu přejet a začít kolem ní kmitat.",
        "Dynamická stabilita sleduje celý děj. Jestliže jsou další výkyvy menší, kmity se tlumí. Při stejné amplitudě, tedy stejné velikosti výchylky, přetrvávají. Při růstu kmitů se letoun od rovnováhy postupně vzdaluje.",
        "Stabilitu ovlivní poloha těžiště, konfigurace a konstrukce. Zadní těžiště zpravidla snižuje podélnou statickou rezervu. Trim je vyvažovací prvek, který pomáhá uvolnit trvalou sílu na řízení při ustálené rychlosti a konfiguraci. Při změně výkonu či rychlosti podmínky znovu nastavíš podle nácviku."
      ],
      "caption": "Graf zobrazuje výchylku kolem stejné ustálené polohy v průběhu času. Porovnej velikost prvního a každého dalšího výkyvu.",
      "question": "Letoun po prvním návratu překmitne, ale postupně se zklidní. Jaká je jeho dynamická reakce?",
      "answer": "Tlumená. První překmit sám o sobě neznamená, že se výchylky budou zvětšovat.",
      "citation": "FAA PHAK kap. 5 „Aircraft Design Characteristics“; kap. 6 „Trim Systems“",
      "sources": [
        {
          "label": "FAA PHAK kap. 5",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-5-aerodynamics-flight"
        },
        {
          "label": "FAA PHAK kap. 6",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-6-flight-controls"
        }
      ],
      "diagram": "figures/32.webp",
      "diagramAlt": "Tři časové průběhy ukazují zmenšující se, neměnné a narůstající oscilace."
    },
    {
      "id": "neviditelna-stopa-za-tezsim-letadlem",
      "chapter": 4,
      "title": "Neviditelná stopa za těžším letadlem",
      "intro": "Vztlak způsobuje na koncích křídla víření. Dvojice silných vírů zůstává za letadlem jako úplav. Malý letoun v úplavu může náhle dostat náklon, který obtížně koriguje.",
      "body": [
        "Vzduch má pod křídlem zpravidla vyšší tlak než nahoře. Okolo konců křídla se proto stáčí zespodu nahoru. Víry mají opačný směr otáčení a za letadlem postupně klesají. Bývají výrazné za těžkým, pomalým letadlem v čisté konfiguraci.",
        "Vítr posouvá víry po zemi jinam, než by naznačovala samotná stopa letounu. Slabý boční vítr může jeden vír udržet u dráhy a druhý odnést. Úplav běžně nevidíš. Křivky v obrázku znázorňují celkový snos schematicky, jejich poloha není odhad pro konkrétní vzlet.",
        "Při vzletu nebo přiblížení zvaž hmotnost a trajektorii předchozího letounu, aktuální vítr a předepsaný rozstup. Pokud potřebuješ větší odstup, vyžádej ho dřív, než se dostaneš do kritické části letu."
      ],
      "caption": "Za dopravním letounem se modelové víry rozvíjejí až za odlepením. Konkrétní průběh je závislý na větru, letadle a poloze vůči dráze.",
      "question": "Vidíš před sebou odlepit těžký stroj. Která další informace je pro posouzení úplavu důležitá?",
      "answer": "Kde se odlepil, jak letí dál, kam vane vítr a jaký rozstup je předepsaný a bezpečný pro tvůj stroj.",
      "citation": "FAA AIM 7-4 „Wake Turbulence“; FAA PHAK kap. 5 „Wingtip Vortices“",
      "sources": [
        {
          "label": "FAA AIM 7-4",
          "url": "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap7_section_4.html"
        },
        {
          "label": "FAA PHAK kap. 5",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-5-aerodynamics-flight"
        }
      ],
      "photo": "art/wake.webp",
      "photoAlt": "Větší letadlo stoupá po vzletu, zatímco menší čeká mimo dráhu."
    },
    {
      "id": "jak-letadlem-pohne-kazda-ridici-plocha",
      "chapter": 5,
      "title": "Jak letadlem pohne každá řídicí plocha",
      "intro": "Představ si tři osy procházející letounem. Podél trupu, napříč od křídla ke křídlu a svisle. Každý základní pohyb je otočení kolem jiné osy.",
      "body": [
        "Křidélka mění vztlak levého a pravého křídla, a tím náklon kolem podélné osy. Rozdílný odpor obou křídel může krátce vychýlit příď opačným směrem, než je zamýšlený náklon. Koordinaci pomáhá směrovka.",
        "Výškové řízení mění sklon přídě kolem příčné osy. Podle konstrukce jde o výškovku, celý pohyblivý stabilizátor nebo jiné uspořádání. Směrovka působí kolem svislé osy a vychyluje příď doleva nebo doprava. Při některých manévrech pracují všechny plochy současně.",
        "Klapky se používají ke změně aerodynamických vlastností křídla v daném režimu. Při vysunutí mění vztlak, odpor i potřebné řízení. V letové příručce ověř rozsah rychlostí, konfiguraci a postup vysouvání."
      ],
      "caption": "Polohy ovládacích ploch sleduj na skutečném stroji nebo v jeho příručce. Obrázek zahrnuje běžné uspořádání lehkého letounu.",
      "question": "Kterým ovládáním působíš přímo na vybočení přídě kolem svislé osy?",
      "answer": "Směrovým řízením, obvykle pedály ovládajícími směrovku.",
      "citation": "FAA PHAK kap. 6 „Primary Flight Controls“ a „Secondary Flight Controls“",
      "sources": [
        {
          "label": "FAA PHAK kap. 6",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-6-flight-controls"
        }
      ],
      "photo": "art/controls.webp",
      "photoAlt": "Ilustrace k tématu „Jak letadlem pohne každá řídicí plocha“."
    },
    {
      "id": "co-se-deje-uvnitr-motoru",
      "chapter": 5,
      "title": "Co se děje uvnitř motoru",
      "intro": "Čtyřdobý zážehový pístový motor převádí tlak spalin na otáčení hřídele. Jeden cyklus má čtyři zdvihy pístu a dvě otáčky klikové hřídele.",
      "body": [
        "Během sání otevřený ventil pustí do válce náplň. Při kompresi jsou ventily zavřené a píst náplň stlačí. Jiskra v blízkosti konce komprese zahájí hoření a tlak vzroste. Plyn pak tlačí píst dolů a vzniká práce, která pohání hřídel.",
        "Při výfuku se otevře výfukový ventil a píst vytlačí spaliny. Cyklus probíhá ve válcích v různých fázích, aby měl motor plynulejší chod. Vrtule otáčivý pohyb hřídele využije ke zrychlení vzduchu dozadu a vytvoří tah.",
        "Ovládání závisí na motoru i vrtuli. Pevná vrtule může měnit otáčky s výkonem a rychlostí. U stavitelné se mění úhel listů podle konstrukce. Nastavení směsi či vyhřívání sání hledej v příručce, protože instalace mezi letadly nejsou stejné."
      ],
      "caption": "V řezu hledej píst, prostor nad ním, ventily nahoře a ojnici vedoucí k hřídeli. Pořadí čtyř dob je pod obrázkem.",
      "question": "Při které době motor přímo získává práci potřebnou k pohybu hřídele?",
      "answer": "Při expanzi, kdy tlak spalin tlačí píst směrem dolů.",
      "citation": "FAA PHAK kap. 7 „Reciprocating Engines“ a „Propeller“",
      "sources": [
        {
          "label": "FAA PHAK kap. 7",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-7-aircraft-systems"
        }
      ],
      "photo": "art/power.webp",
      "photoAlt": "Řez pístového motoru ukazuje válec, píst, ventily a ojnici.",
      "example": [
        [
          "Sání",
          "Náplň vstupuje."
        ],
        [
          "Komprese",
          "Náplň se stlačí."
        ],
        [
          "Expanze",
          "Hoření tlačí píst dolů."
        ],
        [
          "Výfuk",
          "Spaliny opouštějí válec."
        ]
      ]
    },
    {
      "id": "dve-cesty-kterymi-muze-motor-prijit-o-vykon",
      "chapter": 5,
      "title": "Dvě cesty, kterými může motor přijít o výkon",
      "intro": "K běhu motoru musí přijít správné palivo a potřebný vzduch. Příznaky omezeného přívodu paliva a vzduchu mohou začít podobně, například nepravidelným chodem nebo poklesem otáček.",
      "body": [
        "Palivo putuje z nádrže přes součásti stanovené výrobcem, například volič, filtr a čerpadlo. Před letem ověříš druh paliva, množství, čistotu vzorku, stav uzávěru a kontroly předepsané pro svůj letoun. Vzorek z odkalovacího místa může ukázat vodu nebo nečistoty.",
        "V karburátoru při proudění klesne tlak a odpařování paliva vzduch dál ochlazuje. Je-li vzduch vlhký, může led zužovat průchod i při venkovní teplotě nad nulou. Podle konfigurace na něj upozorní pokles otáček nebo změna plnicího tlaku. Vstřikování a různé druhy sání mají vlastní podmínky a postupy.",
        "Při ztrátě výkonu udrž bezpečnou trajektorii a rychlost. Pak použij postup konkrétního stroje, pokud to umožní čas a výška. Poloha palivového voliče, pomocné čerpadlo a ovládání vyhřívání sání se prověřují podle příručky a výcviku."
      ],
      "caption": "Odkalení je předletová kontrola. Představ si nádrž, cestu paliva a motor jako tři místa, kde lze před letem zachytit rozdílné závady.",
      "question": "Může karburátor namrzat při +12 °C?",
      "answer": "Ano. V karburátoru může být kvůli poklesu tlaku a odpařování paliva výrazně chladněji než venku.",
      "citation": "FAA PHAK kap. 7 „Fuel Systems“ a „Carburetor Icing“; FAA AFH kap. 18",
      "sources": [
        {
          "label": "FAA PHAK kap. 7",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-7-aircraft-systems"
        },
        {
          "label": "FAA AFH kap. 18",
          "url": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/airplane_handbook/19_afh_ch18.pdf"
        }
      ],
      "photo": "art/fuel.webp",
      "photoAlt": "Předletová kontrola vzorku paliva z odkalovacího místa."
    },
    {
      "id": "jak-se-tlak-dostane-do-tri-pristroju",
      "chapter": 5,
      "title": "Jak se tlak dostane do tří přístrojů",
      "intro": "Jedno malé otevřené místo na boku kabiny může ovlivnit tři různé ukazatele. Je to otvor statického tlaku, kterým přístroje dostávají informaci o tlaku okolního vzduchu.",
      "body": [
        "Pitotova trubice je otevřená proti proudění. Pohyb vzduchu se v ní zabrzdí a naměří se celkový tlak. Odečtením statického tlaku získá rychloměr rozdíl přibližně odpovídající účinku dopředného proudění. Výsledný údaj rychloměru se označuje IAS, indikovaná rychlost. TAS je skutečná rychlost vůči vzduchu a u stejné IAS v řidším vzduchu bývá vyšší.",
        "Výškoměr dostává statický tlak. Při stoupání je okolní tlak menší a přístroj zobrazí vyšší výšku podle nastavené reference. Variometr, jinak ukazatel svislé rychlosti, sleduje, jak rychle se statický tlak mění. Mechanická verze může reagovat se zpožděním.",
        "Zablokuje-li se statická soustava, výškoměr může zůstat na poslední hodnotě a variometr se ustálí na nule. Rychloměr také reaguje chybně, protože mu chybí správný tlak pro odečtení. U poruchy samotného pitotu záleží i na tom, zda je volný odtokový otvor."
      ],
      "caption": "Modré vedení je statika, zelené představuje celkový tlak z pitotu. Sleduj, že jen rychloměr přijímá oba vstupy.",
      "question": "Které přístroje mohou současně zlobit při ucpané statice?",
      "answer": "Výškoměr, variometr i rychloměr, pokud uvedenou statickou soustavu všechny používají.",
      "citation": "FAA PHAK kap. 8 „Pitot-Static Flight Instruments“ a „Blocked Static System“",
      "sources": [
        {
          "label": "FAA PHAK kap. 8",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-8-flight-instruments"
        },
        {
          "label": "FAA PHAK str. 8-11",
          "url": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/phak/10_phak_ch8.pdf#page=11"
        }
      ],
      "diagram": "figures/37.webp",
      "diagramAlt": "Statický tlak je společný všem třem přístrojům. Celkový tlak z pitotu vede jen k rychloměru."
    },
    {
      "id": "vyskomer-qnh",
      "chapter": 5,
      "title": "Proč staré QNH ubírá výšku nad terénem",
      "intro": "QNH je tlak, který nastavíš na výškoměru, aby na letišti ukazoval přibližně jeho nadmořskou výšku. Když se letoun přesune do oblasti s nižším tlakem a ty nastavení neopravíš, můžeš letět níž, než si myslíš.",
      "body": [
        "Na počátku je na přístroji 1013 hPa. V novém místě je odpovídající QNH 1003 hPa. Přístroj s příliš vysokým nastavením ukazuje přibližně o 10 × 28 = 280 ft více. Indikace 1 500 ft po správném nastavení ve stejné poloze klesne asi na 1 220 ft.",
        "Představ si, že podél trasy opravdu držíš na přístroji stále stejných 1 500 ft. Bez změny nastavení kopíruješ jednu tlakovou plochu. V oblasti s nižším okolním tlakem je tato plocha níž vůči moři, a tím může ubýt odstup od překážek.",
        "Odhad 27 až 30 ft na hPa se hodí k pochopení směru a velikosti chyby v nízkých výškách. Při výrazném chladu může být skutečná výška vůči moři ještě nižší, než ukazuje výškoměr s platným QNH. Teplotní opravy se řídí publikovaným postupem. V letu přebírej a kontroluj platné QNH a nezaměňuj indikaci za přesné měření vzdálenosti od terénu."
      ],
      "caption": "Jeden tlakový rozdíl, jedna poloha letounu a dvě možné indikace. Po přenastavení se změní údaj přístroje, letoun v tom okamžiku zůstává na místě.",
      "question": "Kdo je po přenastavení níž, pilot nebo číslo na výškoměru?",
      "answer": "V okamžiku přenastavení klesne číslo. Ukáže, že pilotův původní výškový odhad byl příliš vysoký.",
      "citation": "AIP ČR ENR 1.7; FAA PHAK kap. 8 „Altimeter“ a „Effect of Nonstandard Pressure“",
      "sources": [
        {
          "label": "AIP ENR 1.7",
          "url": "https://aim.rlp.cz/eaip/html/eAIP/LK-ENR-1.7-cz-CZ.html"
        },
        {
          "label": "FAA PHAK kap. 8",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-8-flight-instruments"
        }
      ],
      "interactive": "qnh"
    },
    {
      "id": "co-vydrzi-po-vypadku-elektriky",
      "chapter": 5,
      "title": "Co vydrží po výpadku elektriky",
      "intro": "Dva displeje mohou působit jako dvě zálohy. Pokud oba napájí stejná sběrnice a snímají stejné čidlo, jedna porucha je může vyřadit současně.",
      "body": [
        "Sběrnice je společný rozvod, který napájí jednotlivé elektrické větve. Při normálním chodu dodává energii alternátor nebo generátor a současně dobíjí baterii. Když dobíjení vypadne, soustava ještě může fungovat z baterie a závadu zpočátku prozradí jen výstraha.",
        "Při přechodu na baterii záleží na jejím stavu a okamžitém odběru. Letová příručka může předepsat odpojení vybraných spotřebičů. Zachování rádia, navigačního vybavení nebo osvětlení se posuzuje podle typu a situace.",
        "U každého důležitého ukazatele zjisti, čím se napájí a z jakého čidla čte. Mechanický přístroj, samostatná baterie nebo nezávislé čidlo řeší odlišné druhy poruch. Pro svůj stroj si nakresli tři čáry od zdroje, přes sběrnici a čidlo až k ukazateli."
      ],
      "caption": "Sleduj společný bod hlavního zdroje a samostatnou záložní větev. Na konkrétním stroji se připojení může lišit.",
      "question": "Vypadne jediná sběrnice pro dva displeje. Jakou skutečnou zálohu máš?",
      "answer": "Záleží na instalaci. Hledej přístroj s nezávislým napájením a případně i vlastním čidlem.",
      "citation": "FAA PHAK kap. 7 „Electrical System“ a kap. 8 „Electronic Flight Display“",
      "sources": [
        {
          "label": "FAA PHAK kap. 7",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-7-aircraft-systems"
        },
        {
          "label": "FAA PHAK kap. 8",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-8-flight-instruments"
        }
      ],
      "diagram": "figures/39.webp",
      "diagramAlt": "Hlavní displeje sdílejí sběrnici. Záložní přístroj dostává energii ze samostatné baterie."
    },
    {
      "id": "jak-zjistis-kde-letoun-zatezujes",
      "chapter": 6,
      "title": "Jak zjistíš, kde letoun zatěžuješ",
      "intro": "Dva stejně těžké batohy ovlivní letoun jinak, když dáš jeden pod sedadlo a druhý co nejdál dozadu. Poloha hmotnosti rozhoduje o těžišti.",
      "body": [
        "Výrobce zvolí referenční rovinu. Vzdálenost položky od této roviny se nazývá rameno. Hmotnost krát rameno dává hmotnostní moment. Ramena přebírej se znaménkem podle reference. Batoh 12 kg uložený 0,95 m za referencí má moment 11,4 kg·m. Když rameno zkrátíš, klesne jeho účinek na polohu těžiště.",
        "Podobně spočítej prázdný letoun, osoby a využitelné palivo. V modelu sečteš 530 kg a 260,8 kg·m. K výpočtu skutečné hmotnosti patří položky podle vážního protokolu, bez dvojího započítání paliva již zahrnutého v základní hmotnosti. Moment dělíš hmotností a dostaneš 0,492 m. Potom najdeš tuto dvojici v obálce povolených hmotností a těžišť.",
        "Místo nádrže ovlivňuje, kam se těžiště posouvá při spotřebě. Počítej odlet i přílet a podle potřeby kritické mezistavy. Modelová čísla nejsou limity pro Alto, Bristell ani žádný jiný typ."
      ],
      "caption": "Sedadla a zavazadla sedí v různých vzdálenostech od zvolené reference. Směr jejich ramen v tabulce musí odpovídat údajům výrobce.",
      "question": "Proč stejné zavazadlo přesunuté dozadu působí větší změnu?",
      "answer": "Při stejné hmotnosti naroste rameno vůči referenci, a tedy také moment.",
      "citation": "FAA PHAK kap. 10 „Weight and Balance Computations“; vlastní přepočet příkladu",
      "sources": [
        {
          "label": "FAA PHAK kap. 10",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-10-weight-and-balance"
        }
      ],
      "photo": "art/balance.webp",
      "photoAlt": "Pohled shora na sedadla a zavazadla v různých částech trupu.",
      "example": [
        [
          "Prázdný letoun",
          "330 × 0,38 = 125,4 kg·m"
        ],
        [
          "Posádka",
          "150 × 0,70 = 105,0 kg·m"
        ],
        [
          "Palivo",
          "38 × 0,50 = 19,0 kg·m"
        ],
        [
          "Zavazadla",
          "12 × 0,95 = 11,4 kg·m"
        ],
        [
          "Modelová poloha těžiště",
          "260,8 ÷ 530 = 0,492 m"
        ]
      ]
    },
    {
      "id": "proc-se-v-letnim-horku-protahne-vzlet",
      "chapter": 6,
      "title": "Proč se v letním horku protáhne vzlet",
      "intro": "Hustotní výška říká, jaké výšce ve standardní atmosféře odpovídá hustota vzduchu právě tady. Ve 2 000 ft se podle ní může letoun chovat, jako by byl výrazně výš.",
      "body": [
        "Při normálním tlaku odpovídá 2 000 ft ve standardní atmosféře přibližně 11 °C. Skutečná odpolední teplota je 29 °C. Do hrubého odhadu dosadíš rozdíl 18 °C a počítáš kolem 120 ft na stupeň. Dostaneš 2 000 + 2 160, tedy asi 4 200 ft hustotní výšky.",
        "Vzduch o menší hustotě potřebuje větší skutečnou rychlost k dosažení stejné indikace rychloměru. Rozjezd se může prodloužit, vrtule a motor mohou mít horší výkon a po odlepení se pomaleji zvyšuje výška.",
        "Pro skutečný vzlet kombinuj tlak a teplotu s hmotností, povrchem, sklonem, větrem a překážkami podle metody z příručky. Hrubý odhad vysvětluje důvod, proč při ranním a odpoledním letu otevřeš výkonnostní tabulku znovu."
      ],
      "caption": "Krátká travnatá plocha a horký den se mohou projevit současně. Před startem posuď rozjezd i výšku nad překážkami za koncem plochy.",
      "question": "Jak se za stejného tlaku změní odhad hustotní výšky, když je ráno o 15 °C chladněji?",
      "answer": "V tomto přiblížení klesne asi o 1 800 ft.",
      "citation": "FAA PHAK kap. 11 „Density Altitude“; FAA IFH kap. 5, orientační korekce",
      "sources": [
        {
          "label": "FAA PHAK kap. 11",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-11-aircraft-performance"
        },
        {
          "label": "FAA IFH str. 5-2 a 5-3",
          "url": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/FAA-H-8083-15B.pdf#page=83"
        }
      ],
      "photo": "art/takeoff.webp",
      "photoAlt": "Lehký letoun krátce po odlepení nad travnatou dráhou.",
      "example": [
        [
          "Tlaková výška",
          "2 000 ft"
        ],
        [
          "Nad standardem",
          "29 − 11 = 18 °C"
        ],
        [
          "Přibližná korekce",
          "120 × 18 = 2 160 ft"
        ],
        [
          "Hustotní výška",
          "2 000 + 2 160 ≈ 4 200 ft"
        ]
      ]
    },
    {
      "id": "draha-ma-nekolik-ruznych-delek",
      "chapter": 6,
      "title": "Dráha má několik různých délek",
      "intro": "Když plánuješ vzlet, musí se letoun rozjet, odlepit a bezpečně vystoupat. V případě zrušení vzletu potřebuje zastavit. Každý úkol má vlastní deklarovanou vzdálenost.",
      "body": [
        "TORA je délka použitelná pro rozjezd. TODA je vzdálenost použitelná pro vzlet, která může zahrnout předpolí za dráhou. Jeho úlohou je poskytnout prostor pro počáteční stoupání. Letoun po něm běžně nepojíždí.",
        "ASDA je vzdálenost pro rozjezd a zastavení při přerušení vzletu. K TORA může přidat dojezdové pásmo. LDA je délka použitelná pro přistání od příslušného prahu. Když je práh posunutý, zbývající délka se může zkrátit.",
        "V letové příručce rozlišuj samotný rozjezd, dráhu přes překážku a pozemní dojezd po dosednutí. Každý údaj porovnej se správnou dostupnou délkou pro směr, který skutečně použiješ. Zohledni i aktuální stav povrchu a potřebnou rezervu."
      ],
      "caption": "Všechny šipky odkazují k jedné zobrazené dráze. Jejich levé a pravé konce ukazují, proč délky nemusejí být stejné.",
      "question": "Zkrácený použitelný úsek začíná kvůli posunutému prahu až dále uvnitř dráhy. Který údaj tě nejvíc zajímá pro přistání?",
      "answer": "LDA ve zvoleném směru, spolu s potřebnou přistávací vzdáleností pro podmínky a stroj.",
      "citation": "EASA CS ADR-DSN, definice a „Declared Distances“; AIP ČR LKKU AD 2.13",
      "sources": [
        {
          "label": "EASA CS ADR-DSN",
          "url": "https://www.easa.europa.eu/en/document-library/easy-access-rules/online-publications/easy-access-rules-aerodromes-regulation-eu?erules-id=ERULES-1963177438-18441"
        },
        {
          "label": "AIP AD 2 LKKU",
          "url": "https://aim.rlp.cz/eaip/html/eAIP/LK-AD-2.LKKU-cz-CZ.html"
        }
      ],
      "diagram": "figures/42.webp",
      "diagramAlt": "Šipky čtyř deklarovaných délek mají různé konce podle použitelné části dráhy, předpolí a dojezdového pásma."
    },
    {
      "id": "bocni-vitr",
      "chapter": 6,
      "title": "Kolik větru fouká z boku a kolik proti",
      "intro": "Vítr hlášený zešikma si představ jako dvě šipky. Jedna ukazuje napříč dráhou a ovlivňuje držení směru. Druhá vede podél dráhy a mění potřebný rozjezd nebo dojezd.",
      "body": [
        "Ve výpočtu použij stejnou směrovou referenci pro obě čísla. Pokud je směr dráhy 270° a vítr vane od 240°, rozdíl je 30°. Údaj „od 240°“ říká, odkud vítr přichází, skutečný pohyb vzduchu míří opačně. Pro pilotovu levou a pravou stranu se dívej ve směru vzletu nebo přistání.",
        "Při 20 uzlech vychází složka zleva 20 × sin 30° = 10 kt. Podélná složka je 20 × cos 30°, přibližně 17 kt proti. Úhel 90° dává celý vítr z boku a žádnou podélnou složku. Za 90° začíná zadní složka.",
        "Pro rozhodnutí zohledni i nárazy a aktuální povrch dráhy. V příručce rozliš maximální prokázanou boční složku a závazný limit, pokud jej výrobce stanovil. Stejné číslo může být pro žáka, zkušeného pilota nebo vlhkou dráhu jinak náročné."
      ],
      "caption": "Pohled shora je otočený tak, aby letoun po dráze směřoval doprava. Šipka větru znamená pohyb vzduchu. Dvě kratší šipky dohromady dají původní vítr.",
      "question": "Dráha 180°, vítr od 210° při 16 kt. Odkud jde boční složka a jak je velká?",
      "answer": "Zprava, 16 × sin 30° = 8 kt. Podélná složka činí asi 14 kt proti.",
      "citation": "FAA PHAK kap. 11 „Crosswind Component“; Předpis L 3, doplněk 3, hlášení směru větru; vlastní přepočet",
      "sources": [
        {
          "label": "FAA PHAK kap. 11",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-11-aircraft-performance"
        },
        {
          "label": "Předpis L 3",
          "url": "https://aim.rlp.cz/predpisy/predpisy/dokumenty/L/L-3/data/print/L3_cely.pdf#page=95"
        }
      ],
      "interactive": "crosswind"
    },
    {
      "id": "ktere-pole-je-jeste-v-dosahu",
      "chapter": 6,
      "title": "Které pole je ještě v dosahu",
      "intro": "Klouzavost 9 : 1 znamená, že letoun v modelových podmínkách uletí devět jednotek dopředu na jednu ztracenou jednotku výšky. Poměr počítáš vůči vzduchu.",
      "body": [
        "Máš-li 3 000 ft nad vybraným místem, v bezvětří vychází 27 000 ft vodorovně, asi 4,4 námořní míle. Použij výšku nad plochou, odvozenou z rozdílu nadmořských výšek. Odečti prostor pro zatáčku, stabilní přílet a překážky.",
        "Protivítr zkrátí vzdálenost vůči zemi. Zadní vítr ji může prodloužit, ale může být nevhodný pro samotné přistání. Posuď i rychlost podle příručky, vliv zatáček, konfiguraci a klesavé proudění.",
        "Ideální plocha není automaticky ta nejbližší ani největší. Sleduj využitelný směr, sklon, povrch, člověka či zvíře, vedení a stromy. Cvičná volba se v reálném letu průběžně mění s výškou a polohou."
      ],
      "caption": "Pole vypadají ze vzduchu podobně. Při výběru si všimni, kam míří řádky, kde vede cesta či vedení a co je na začátku plochy.",
      "question": "Dvě pole jsou stejně daleko. Jedno je po větru a druhé proti. Kam modelově dosáhneš s větší zásobou výšky?",
      "answer": "Ve směru po větru. Při rozhodnutí o přistání musíš ještě posoudit vítr vůči samotnému směru dosednutí a bezpečnost plochy.",
      "citation": "FAA PHAK kap. 11 „Glide Performance“; FAA AFH kap. 18",
      "sources": [
        {
          "label": "FAA PHAK kap. 11",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-11-aircraft-performance"
        },
        {
          "label": "FAA AFH kap. 18",
          "url": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/airplane_handbook/19_afh_ch18.pdf"
        }
      ],
      "photo": "art/glide.webp",
      "photoAlt": "Z kabiny jsou patrná pole různých tvarů, terén a okolní překážky.",
      "example": [
        [
          "Výška nad plochou",
          "3 000 ft"
        ],
        [
          "Klouzavost letounu",
          "9 dílů dopředu na 1 dolů"
        ],
        [
          "Bez větru",
          "9 × 3 000 = 27 000 ft"
        ],
        [
          "Ideální dosah",
          "27 000 ft ≈ 4,4 NM"
        ]
      ]
    },
    {
      "id": "dva-zpusoby-jak-rychle-nabrat-vysku",
      "chapter": 6,
      "title": "Dva způsoby, jak rychle nabrat výšku",
      "intro": "Za koncem dráhy stojí překážka. Jindy chceš nabrat výšku co nejdřív v čase. Pro první úkol je důležitý úhel stoupání, pro druhý výškový zisk za minutu.",
      "body": [
        "Vx je rychlost nejlepšího úhlu stoupání vůči vzduchu. V modelu vystoupáš do zadané výšky za nejkratší vodorovnou vzdálenost ve vzduchu. Při silném protivětru je vodorovná vzdálenost po zemi menší než ve stojícím vzduchu.",
        "Vy je rychlost nejlepší stoupavosti. Do stejné výšky se dostaneš v nejkratším čase. Ilustrace používá dvě trasy se stejnou cílovou výškou. Jedna může být vodorovně delší i v případě, že se po ní letí kratší dobu.",
        "Použij rychlost pro daný typ a podmínky podle příručky. Vx a Vy se s výškou mění. Skutečný terén porovnáváš s výškou na vzdálenost vůči zemi, takže při stejné stoupavosti zhorší zadní vítr výškový přírůstek na míli."
      ],
      "caption": "Svislá osa je výška, vodorovná vzdálenost. Čas ve druhém případu ani nejlepší rychlost se z vodorovné osy samotné neodečítají.",
      "question": "Stoupáš 500 ft/min při traťové rychlosti 75 kt. Jaký je přibližný přírůstek na námořní míli?",
      "answer": "75 kt je 1,25 námořní míle za minutu. Výsledek je přibližně 400 ft na míli.",
      "citation": "FAA PHAK kap. 11 „Climb Performance“; FAA AFH kap. 6",
      "sources": [
        {
          "label": "FAA PHAK kap. 11",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-11-aircraft-performance"
        },
        {
          "label": "FAA Airplane Flying Handbook",
          "url": "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
        }
      ],
      "diagram": "figures/45.webp",
      "diagramAlt": "Křivka Vx dosáhne stejné výšky na kratší vodorovné vzdálenosti než křivka Vy."
    },
    {
      "id": "od-cary-na-mape-k-rece-pod-kridlem",
      "chapter": 7,
      "title": "Od čáry na mapě k řece pod křídlem",
      "intro": "Dobře vybraný kontrolní bod poznáš za letu i bez přesného přístrojového údaje. Ideální je jeden nápadný tvar doplněný druhým, nezávislým znakem terénu.",
      "body": [
        "Místo samotné „velké vesnice“ si hledej například ostrou zatáčku řeky s mostem a silnicí, která pokračuje k železnici. Z obrázku zkus odhadnout, z jakého směru přijedeš a co bys uviděl v kabině jako první.",
        "Měřítko mapy 1 : 500 000 znamená 1 cm na mapě a 5 km ve skutečnosti. Na digitální mapě záleží na aktuálním přiblížení. Vrstevnice spojují místa stejné nadmořské výšky. V malém rozestupu ukazují strmý svah.",
        "Pro trasu potřebuješ současně rozpoznatelné body, bezpečný odstup od terénu a kontrolu výšek prostorů. Nad krajinou nemusí být vodorovné hranice vidět, proto je porovnávej s celou šířkou plánované trati i záložních variant."
      ],
      "caption": "Na ilustraci si najdi ohyb řeky, most a výraznou křižovatku. V provozu použij platnou leteckou mapu, která doplní prostory a překážky.",
      "question": "Proč je osamělý rybník horší bod než rybník u význačného železničního oblouku?",
      "answer": "Podobných rybníků může být více. Druhý znak pomůže s potvrzením polohy a směru příletu.",
      "citation": "FAA PHAK kap. 16 „Aeronautical Charts“, „Pilotage“; ŘLP AIM, letecké mapy",
      "sources": [
        {
          "label": "FAA PHAK kap. 16",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-16-navigation"
        },
        {
          "label": "ŘLP AIM",
          "url": "https://aim.rlp.cz/"
        }
      ],
      "photo": "art/map.webp",
      "photoAlt": "Výrazný ohyb řeky a síť silnic vytvářejí rozpoznatelné orientační body."
    },
    {
      "id": "tri-severni-smery-a-jeden-kurz",
      "chapter": 7,
      "title": "Tři severní směry a jeden kurz",
      "intro": "Mapa měří směr vůči zeměpisnému severu. Magnetický kompas se řídí magnetickým polem a jeho údaj může navíc ovlivnit vybavení letounu.",
      "body": [
        "Trať je pohyb nad zemí. Kurz říká, kam míří příď. Při bočním větru je potřeba natočit příď proti větru, aby letoun skutečně pokračoval po plánované trati. Nejprve spočítej tento zeměpisný kurz.",
        "Variace, také magnetická deklinace, je rozdíl mezi zeměpisným a magnetickým severem. V ukázce je zeměpisný kurz 090° a východní variace 5°. Magnetický kurz vychází 085°, protože nula magnetického kompasu směřuje o 5° východněji.",
        "Deviace značí odchylku způsobenou magnetickými vlivy v konkrétním letadle. Údaj pro příslušný směr najdeš na kompasové kartě. Při východní deviaci 2° vychází kompasový kurz 083°. Pokud karta rovnou uvádí korekci nebo příkaz „steer“, použij jej v uvedené podobě. Hodnotu variace ber z aktuálních podkladů."
      ],
      "caption": "Malé úhly jsou v kresbě zvětšené, aby byly vidět. Sleduj vždy značku T pro zeměpisný směr a M pro magnetický.",
      "question": "Platí stejná kompasová korekce na jiném letounu?",
      "answer": "Variace závisí na místě a čase. Deviaci stanovuje konkrétní letoun a může se lišit i mezi směry.",
      "citation": "FAA PHAK kap. 16 „Magnetic Variation“ a „Magnetic Deviation“",
      "sources": [
        {
          "label": "FAA PHAK kap. 16 / kompas",
          "url": "https://www.faa.gov/sites/faa.gov/files/18_phak_ch16.pdf#page=8"
        },
        {
          "label": "FAA PHAK kap. 16",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-16-navigation"
        }
      ],
      "diagram": "figures/47.webp",
      "diagramAlt": "Směr podle zeměpisného severu se upraví o variaci a pak o deviaci z kompasové karty."
    },
    {
      "id": "trojuhelnik-rychlosti",
      "chapter": 7,
      "title": "Proč při trati na sever míříš trochu vlevo",
      "intro": "Letoun letí svou rychlostí ve vzduchu, jenže vzduch sám cestuje nad zemí. Trojúhelník rychlostí skládá oba pohyby do skutečné trati a její rychlosti.",
      "body": [
        "Chceš letět nad zemí na sever, tedy po trati 360°. Vítr od 270° přichází ze západu, takže posouvá vše doprava. Kdybys přídí mířil rovnou na sever, po zemi bys zahýbal východně od plánované čáry.",
        "Při rychlosti vůči vzduchu, zkráceně TAS, 100 kt potřebuješ západní složku 20 kt. Úhel nápravy vychází arcsin(20/100), tedy asi 11,5°. Příď míří na 348,5°. Západní pohyb vůči vzduchu vyrovná východní posun větrem.",
        "Zbytek vektoru míří čistě na sever. Rychlost vůči zemi, GS, vychází asi 98 kt, protože √(100² − 20²) ≈ 98. Při letu ověř skutečný pohyb podle terénu nebo navigačního zařízení a aktualizuj čas příletu."
      ],
      "caption": "Začni v bodě A a sleduj modrou šipku k B. Připoj vítr od B k C. Přímá šipka z A do C dává výslednou trať a rychlost vůči zemi.",
      "question": "Co se změní, když stejnou silou fouká čistě zprava?",
      "answer": "Natočíš příď doprava proti větru. Výsledná traťová rychlost je v tomto zrcadlovém příkladu stejná.",
      "citation": "FAA PHAK kap. 16 „Effect of Wind“, „Wind Triangle“; vlastní vektorový přepočet",
      "sources": [
        {
          "label": "FAA PHAK kap. 16",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-16-navigation"
        }
      ],
      "diagram": "figures/48.webp",
      "diagramAlt": "Z bodu A vede šipka kurzu a rychlosti vůči vzduchu do B. Od B vede vítr do C. A až C je výsledná trať."
    },
    {
      "id": "z-kazde-mile-ziskas-cas-a-spotrebu",
      "chapter": 7,
      "title": "Z každé míle získáš čas a spotřebu",
      "intro": "Palivo ubývá v čase. Když se zpomalí pohyb nad zemí, stejná vzdálenost zabere víc času a obvykle spálíš víc paliva.",
      "body": [
        "Námořní míle je 1 852 m. Uzel znamená námořní míli za hodinu. Vzdálenost 72 NM při traťové rychlosti 90 kt proto zabere 72 ÷ 90 = 0,8 hodiny, tedy 48 minut. Při 18 litrech za hodinu spotřebuje tento modelový úsek 14,4 litru.",
        "Pokud klesne rychlost vůči zemi na 80 kt, stejný úsek potrvá 54 minut a při stejném průtoku spotřebuje 16,2 litru. Za stejných otáček tak můžeš přiletět později i s menším množstvím paliva, přestože motor funguje stejně.",
        "Do celku zahrň pojíždění, stoupání, očekávaný průběh, možnost odklonu a konečnou rezervu. AMC1 NCO.OP.125(b) pro běžný denní přelet letounu počítá s konečnou rezervou na nejméně 30 minut při vyčkávací rychlosti 1 500 ft nad cílem. Pro denní let se vzletem a přistáním na stejném letišti ve stálém dohledu je to nejméně 10 minut při nejvyšším trvalém cestovním výkonu 1 500 ft nad cílem. ULL posuzuj v jeho režimu. Průběžným výpočtem si urči, kdy ještě máš rozumnou možnost odklonu."
      ],
      "caption": "Ve dvou řádcích zůstala stejná vzdálenost i hodinová spotřeba. Porovnej rozdíl ve výsledném čase a v litrech.",
      "question": "Zhorší se předpověď na letišti příletu a čelní vítr naroste. Které dva odhady měníš okamžitě?",
      "answer": "Čas a palivo do cíle a do záložní varianty. Z toho vychází nový nejpozdější bod rozhodnutí.",
      "citation": "FAA PHAK kap. 16 „Flight Planning“; NCO.OP.125 a aktuální AMC1(b), ED 2025/023/R",
      "sources": [
        {
          "label": "FAA PHAK kap. 16",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-16-navigation"
        },
        {
          "label": "EASA NCO.OP.125",
          "url": "https://www.easa.europa.eu/en/document-library/easy-access-rules/online-publications/easy-access-rules-air-operations?erules-id=ERULES-1963177438-13596"
        }
      ],
      "example": [
        [
          "Při 90 kt",
          "72 NM ÷ 90 kt = 48 min. Při 18 l/h spotřebuješ 14,4 l."
        ],
        [
          "Při 80 kt",
          "72 NM ÷ 80 kt = 54 min. Při stejném průtoku spotřebuješ 16,2 l."
        ]
      ]
    },
    {
      "id": "cteni-zaznamu-letu",
      "chapter": 7,
      "title": "Jak číst záznam letu",
      "intro": "Poloha i výška zaznamenaná během letu dávají dva různé pohledy na stejnou situaci.",
      "body": [
        "Na mapě sleduješ tvar trati. Na časovém profilu sleduješ údaje o výšce. Kliknutím na bod A, B nebo C najdeš stejný okamžik v obou pohledech.",
        "Výšky v ukázce jsou modelové. U souboru GPX ověř, odkud export převzal výšku a k jaké referenci se vztahuje. Samotné pole ele nedokládá nastavení tlakového výškoměru ani výšku nad terénem.",
        "Ze záznamu lze odhadnout průběh letu, nikoli odvodit pokyn z věže nebo bezpečnost trati. Pro let použij aktuální mapu, omezení a platné postupy."
      ],
      "caption": "Syntetická data. Body na mapě odpovídají bodům časového profilu.",
      "question": "Lze z pouhé stopy GPX potvrdit výšku nad terénem?",
      "answer": "K tomu potřebuješ znát referenci výšky a výšku terénu na stejném místě.",
      "citation": "GPX 1.1 • pole ele a time. Zobrazená data jsou výukový model.",
      "sources": [
        {
          "label": "Specifikace GPX 1.1",
          "url": "https://www.topografix.com/GPX/1/1/"
        }
      ],
      "interactive": "flight-log"
    },
    {
      "id": "kdyz-mapa-na-displeji-nesouhlasi-s-vyhledem",
      "chapter": 7,
      "title": "Když mapa na displeji nesouhlasí s výhledem",
      "intro": "Satelitní navigace může dobře vědět, kde je přijímač. Přesto můžeš mít vypnutou vrstvu prostoru, starou mapu nebo špatně rozpoznaný bod za oknem.",
      "body": [
        "Začni poslední polohou, kterou opravdu znáš. Jak dlouho odtud letíš, přibližně kterým směrem a jak rychle? Pak hledej dva výrazné znaky, například ohyb řeky a směr hlavní silnice. Na displeji současně zkontroluj orientaci, přiblížení a případná varování o poloze.",
        "Pokud se neshoda nepodaří rychle vyřešit, udrž výšku a místo s rezervou od terénu a známých hranic. Včas požádej stanoviště letových provozních služeb o pomoc a oznam, že si polohou nejsi jistý. V klidu nepokračuj do prostoru jen podle jedné čáry na displeji.",
        "Záložní mapu a plán s kontrolními body si připrav tak, aby byly okamžitě použitelné. Dva displeje napájené jediným kabelem mohou oba zhasnout ve stejný okamžik."
      ],
      "caption": "Z okna vidíš skutečnou řeku. Na displeji máš její zobrazení a plánovanou trať. Tři údaje porovnávej dřív, než jejich rozpor začne tlačit čas.",
      "question": "Mapa ukazuje blízkou hranici CTR, ale řeka neodpovídá. Co řešíš jako první?",
      "answer": "Udržíš se bezpečně na známé straně a zjistíš poslední spolehlivou polohu. Podle situace požádáš stanoviště o pomoc.",
      "citation": "FAA PHAK kap. 16 „Lost Procedures“ a „Global Positioning System“; AIP ČR GEN 3.3, letová informační služba",
      "sources": [
        {
          "label": "FAA PHAK kap. 16",
          "url": "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-16-navigation"
        },
        {
          "label": "AIP GEN 3.3",
          "url": "https://aim.rlp.cz/eaip/html/eAIP/LK-GEN-3.3-cz-CZ.html"
        }
      ],
      "photo": "art/lost.webp",
      "photoAlt": "Ilustrace k tématu „Když mapa na displeji nesouhlasí s výhledem“."
    },
    {
      "id": "co-patri-do-prohlidky-a-co-do-briefingu",
      "chapter": 8,
      "title": "Co patří do prohlídky a co do briefingu",
      "intro": "Předletová prohlídka prověřuje letoun. Briefing, krátká předletová domluva, prověřuje, jestli všichni vědí, jak bude let probíhat a co udělají při změně.",
      "body": [
        "Obejdi stroj po stejném sledu a používej kontrolní seznam typu. Kontroluj stav a předepsané části, množství a využitelnost paliva, volný pohyb řízení a dokumentaci. V kabině upevni volné předměty a ověř, že nic nepřekáží řízení nebo nouzovému výstupu.",
        "Pro vzlet si řekni dráhu, vítr, konfiguraci, použitelné délky, překážky a konkrétní podmínku pro přerušení vzletu. Při výcviku musí být jasné, kdo ovládá letoun. Dohodněte výzvu i potvrzení při předávání řízení.",
        "Údaje pro Alto nebo Bristell vezmi z příručky a kontrolního seznamu skutečného stroje. Instruktor do přípravy přidá místní možnosti po vzletu, podle větru, terénu a denních podmínek."
      ],
      "caption": "Rozhovor u letounu dává smysl tam, kde můžeš na kontrolovanou součást ukázat a ihned ověřit správný typový postup.",
      "question": "Jak se během výcviku jednoznačně předá řízení?",
      "answer": "Výslovnou výzvou a potvrzením podle domluvy s instruktorem. Oba musejí vědět, kdo v danou chvíli letoun řídí.",
      "citation": "NCO.GEN.105 a NCO.OP.135; FAA AFH kap. 2 „Ground Operations“; UL 1 hl. 3",
      "sources": [
        {
          "label": "EASA Part-NCO",
          "url": "https://www.easa.europa.eu/en/document-library/easy-access-rules/online-publications/easy-access-rules-air-operations?erules-id=ERULES-1963177438-13596"
        },
        {
          "label": "FAA Airplane Flying Handbook",
          "url": "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
        },
        {
          "label": "LAA ČR UL 1",
          "url": "https://www.laacr.cz/tml/files/2026/09/2026-09-02_UL-1.pdf"
        }
      ],
      "photo": "art/briefing.webp",
      "photoAlt": "Instruktor a žák procházejí předletovou prohlídku u křídla.",
      "example": [
        [
          "Prohlídka stroje – Co letí",
          "Stav, palivo, řízení, vybavení a dokumentace."
        ],
        [
          "Plán letu – Kam a za jakých podmínek",
          "Počasí, prostory, výkony, čas a palivo."
        ],
        [
          "Briefing – Co uděláme při změně",
          "Kdo řídí, kdy vzlet přerušíme a kam bezpečně pokračujeme."
        ]
      ]
    },
    {
      "id": "kde-konci-pojizdeni-a-zacina-draha",
      "chapter": 8,
      "title": "Kde končí pojíždění a začíná dráha",
      "intro": "Pojezdová trasa k dráze prochází přes hranici, kde se liší oprávnění k pohybu. Vyčkávací místo chrání právě tento přechod.",
      "body": [
        "Před rozjezdem si otevři letištní plánek a představ si zatáčky i místa, kde zastavíš. Na cestě spojuj značení, názvy pojezdových drah a skutečný pohled z kabiny. Při delším čtení nebo opravě mapy zastav tam, kde nepřekážíš a nevstoupíš do konfliktního místa.",
        "Vyčkávací značení typu A má dvě plné žluté čáry z příjezdové strany a dvě přerušované směrem k dráze. Jiné publikované druhy značení mají odlišný účel. Z první strany drž polohu před čárami, dokud nemáš správně potvrzený další postup a při řízeném provozu odpovídající povolení.",
        "Vstup, přejezd, přistání a vzlet na stejné dráze si vyžadují přesnou identifikaci povolení. Poslouchej svůj vlastní volací znak. Pokud nevíš, zda přijatá zpráva patří tobě, vyžádej ověření dřív, než pojedeš dál."
      ],
      "caption": "Na modelovém pohledu vidíš pojezdovou dráhu, vyčkávací místo a příčně položenou vzletovou a přistávací dráhu. Typová grafika pod obrázkem ukazuje přesnou orientaci čar.",
      "question": "K čemu tě opravňuje pokyn pojíždět k vyčkávacímu místu?",
      "answer": "Dostaneš se k vyčkávacímu místu. Vjezd na řízenou dráhu se řeší samostatným odpovídajícím povolením.",
      "citation": "EASA CS ADR-DSN.L.575 a obr. L-7, vzor A; SERA.8015(e); ŘLP ENR 6",
      "sources": [
        {
          "label": "EASA CS ADR-DSN.L.575",
          "url": "https://www.easa.europa.eu/en/document-library/easy-access-rules/online-publications/easy-access-rules-aerodromes-regulation-eu?erules-id=ERULES-1963177438-2468"
        },
        {
          "label": "EASA SERA.8015",
          "url": "https://www.easa.europa.eu/sites/default/files/dfu/Easy_Access_Rules_for_Standardised_European_Rules_of_the_Air__SERA_.pdf#page=91"
        },
        {
          "label": "ŘLP ENR 6",
          "url": "https://aim.rlp.cz/vfrmanual/actual/enr_6_cz.html"
        }
      ],
      "diagram": "figures/53.webp",
      "diagramAlt": "Dvě plné žluté čáry leží blíž přijíždějícímu pilotovi, dvě přerušované čáry směrem k dráze.",
      "photo": "art/taxi.webp",
      "photoAlt": "Ilustrace k tématu „Kde končí pojíždění a začíná dráha“."
    },
    {
      "id": "jak-cist-provoz-na-letistnim-okruhu",
      "chapter": 8,
      "title": "Jak číst provoz na letištním okruhu",
      "intro": "Letištní okruh vede provoz v předvídatelných větvích kolem dráhy. Když znáš jeho tvar, rádiové hlášení obvykle přeložíš na jeden sektor, ve kterém má smysl hledat letadlo.",
      "body": [
        "Po vzletu letíš zpočátku ve směru dráhy. Po boční větvi se dostaneš do části „po větru“, která vede rovnoběžně s dráhou opačným směrem než vzlet. Z ní zatočíš na základní větev zhruba napříč k ose a následnou zatáčkou na finále přímo proti prahu.",
        "Na nákresu je typický levý okruh. Skutečný tvar, výška a směr se liší podle letiště, okolních obcí, terénu a pokynů. Ověř místní postup. SERA.3225 požaduje zatáčky vlevo při příletu a po vzletu, pokud místní podmínky nestanoví jinak nebo ATC neurčí jiný postup. Sleduj provoz i vlastní rozestup.",
        "Na základní větvi se podívej po finále dřív, než zatočíš na osu. Může tam být letoun, který se do okruhu zařadil jinak. Pokud úsek nebo rozestup přestane vycházet, přizpůsob let a komunikuj včas."
      ],
      "caption": "Šipky a pořadí větví čti po obvodu. Dráha uprostřed spojuje poslední část přiblížení s prvním úsekem po vzletu.",
      "question": "Jsi na větvi po větru. Kudy se běžně dostaneš na osu v modelovém okruhu?",
      "answer": "Přes základní větev a následnou zatáčku na finále. Skutečný tvar okruhu určuje místní postup.",
      "citation": "SERA.3225 a 3210; ŘLP ENR 2 letový provoz na letišti a LKKU AD 2.22",
      "sources": [
        {
          "label": "EASA SERA",
          "url": "https://www.easa.europa.eu/en/document-library/easy-access-rules/easy-access-rules-standardised-european-rules-air"
        },
        {
          "label": "ŘLP ENR 2",
          "url": "https://aim.rlp.cz/vfrmanual/actual/enr_2_cz.html"
        },
        {
          "label": "AIP AD 2 LKKU",
          "url": "https://aim.rlp.cz/eaip/html/eAIP/LK-AD-2.LKKU-cz-CZ.html"
        }
      ],
      "diagram": "figures/54.webp",
      "diagramAlt": "Levý letištní okruh vede po vzletu přes boční větev, polohu po větru a základní větev na finále.",
      "photo": "art/learndash.webp",
      "photoAlt": "Ilustrace k tématu „Jak číst provoz na letištním okruhu“."
    },
    {
      "id": "kdy-prestat-zachranovat-priblizeni",
      "chapter": 8,
      "title": "Kdy přestat zachraňovat přiblížení",
      "intro": "Stabilizované přiblížení je stav, kdy správná dráha, osa, dráha sestupu, rychlost a konfigurace vycházejí současně. Jedna z těchto věcí může být zdánlivě správně, zatímco zbytek už nevychází.",
      "body": [
        "Kritéria a bod, kde přiblížení vyhodnotíš, si vezmi z postupů školy nebo provozovatele pro daný letoun a situaci. Sleduj zamýšlený bod dosednutí, rezervu na dráze, rychlost, vítr a dokončení kontrol. Ve správném režimu nejsou k udržení osy a sestupu potřeba velké pozdní korekce.",
        "Když v dohodnutém bodě podmínky nesplníš nebo se zhorší později, proveď go-around. Je to přechod do bezpečného odletu podle konkrétního stroje a situace. Jde o výběr připravené možnosti, při níž zůstává prostor i výška na další pokus.",
        "Po rozhodnutí řiď letoun, uprav výkon a konfiguraci podle příručky a sleduj provoz a překážky. Přerušení oznam, jakmile je to praktické. Druhé přiblížení se plánuje znovu podle aktuálních podmínek."
      ],
      "caption": "Na dobře srovnaném finále míří obraz dráhy tam, kam očekáváš. Vedle výhledu sleduj rychlost a konfiguraci. Přibližná osa sama o sobě nestačí.",
      "question": "Krátce před prahem máš velkou rychlost, vítr mění bod dosednutí a zbývá málo dráhy. Co uděláš?",
      "answer": "Provedeš včas dohodnuté přerušení přiblížení podle typu, terénu a aktuálního provozu.",
      "citation": "FAA AFH kap. 9 „Stabilized Approach“ a „Go-Around“; typová AFM/POH",
      "sources": [
        {
          "label": "FAA AFH kap. 9",
          "url": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/airplane_handbook/10_afh_ch9.pdf"
        },
        {
          "label": "FAA Airplane Flying Handbook",
          "url": "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
        }
      ],
      "photo": "art/approach.webp",
      "photoAlt": "Pohled z kabiny při přiblížení na osu dráhy."
    },
    {
      "id": "co-se-meni-pri-ztrate-vykonu-po-vzletu",
      "chapter": 8,
      "title": "Co se mění při ztrátě výkonu po vzletu",
      "intro": "Motor vynechá na zemi, těsně po vzletu nebo vysoko na trati. Princip řízení zůstává stejný. Zcela se však změní počet dostupných možností a čas na další úkony.",
      "body": [
        "Před odlepením může být k dispozici dráha pro přerušení vzletu. Těsně po vzletu tě limitují rychlost, výška a terén. Před prvním pokusem něco opravit musí letoun pokračovat po bezpečně řiditelné trajektorii a v rychlosti podle typu.",
        "Na trati máš zpravidla více času na výběr plochy, postup pro obnovení výkonu, rádiovou zprávu a přípravu cestujících. Odhadni dosažitelnost a všímej si, jestli se vítr a terén shodují s odhadem.",
        "Univerzální výška pro návrat na dráhu nedává bezpečnou odpověď. Výsledek závisí na rychlosti reakce, stoupání, větru, poloměru zatáčky a vlastnostech letounu. Před vzletem prober místní možnosti a za výcviku je nacvičuj jen způsobem stanoveným instruktorem."
      ],
      "caption": "Na obrázku sleduj, jak blízko terénu je letoun po odlepení. Možnost udržet kontrolu a přistát bezpečně má přednost před pokusem splnit další úkoly.",
      "question": "Co řešíš před rádiovou zprávou při náhlé ztrátě výkonu po vzletu?",
      "answer": "Ovládání letounu, bezpečnou rychlost, dráhu letu a dosažitelné místo podle nácviku.",
      "citation": "FAA AFH kap. 18 „Emergency Landings“ a „Engine Failure After Takeoff“; typová AFM/POH",
      "sources": [
        {
          "label": "FAA AFH kap. 18",
          "url": "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/airplane_handbook/19_afh_ch18.pdf"
        },
        {
          "label": "FAA Airplane Flying Handbook",
          "url": "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook"
        }
      ],
      "photo": "art/takeoff.webp",
      "photoAlt": "Ilustrace k tématu „Co se mění při ztrátě výkonu po vzletu“.",
      "example": [
        [
          "Před odlepením – Zbývající dráha",
          "Postup pro přerušení vzletu podle typu."
        ],
        [
          "Hned po odlepení – Omezený čas a výška",
          "Řízení, bezpečná rychlost a dosažitelný prostor."
        ],
        [
          "Na trati – Více prostoru na výběr",
          "Práce s rychlostí, volba plochy, postup a spojení, dovolí-li čas."
        ]
      ]
    },
    {
      "id": "cvicny-let-kunovice",
      "chapter": 8,
      "title": "Cvičný let z Kunovic od začátku do konce",
      "intro": "Představ si krátký výcvikový let z LKKU do okolí a zpět. Zvol trasu, která zůstává proveditelná i po drobné změně větru nebo dohlednosti.",
      "body": [
        "V AIP a VFR příručce ověř provoz TWR nebo objednaný AFIS a předchozí souhlas letiště. Zjisti použitelnost dráhy, kanál a body podle aktuální služby. Na skutečném stroji ověř hmotnost, těžiště a potřebnou délku. Nejprve použij aktuální letištní informace, mapu, počasí a výkonnostní tabulky.",
        "Naproti výchozímu plánu fouká větší zadní složka a jeden úsek trati zakrývá oblačnost. Řekni, kterou část úkolu odložíš, kdy o tom rozhodneš a jak se tím mění plánované palivo. Zkus navázat spojení, přečíst zpět kritické pokyny a říct záměr pro případ přerušení přiblížení.",
        "Po simulaci si vyber dvě chvíle. Jednu, v níž sis nechal dost času na rozmyšlenou, a druhou, kde by dřívější informace změnila rozhodnutí. K příštímu letu přidej jeden konkrétní bod briefingu, který dokážeš zkontrolovat."
      ],
      "caption": "Cvičný scénář. Zkušenosti z dřívějšího letu pomáhají s rozborem, pro nový let používej aktuální podklady.",
      "question": "Nech druhého pilota změnit jednu podmínku po dokončení plánu. Jak na ni odpovíš?",
      "answer": "Výpočtem nebo ověřením, krátkým rozhodnutím a jedním pozorovatelným signálem, který by tě přiměl volbu znovu posoudit.",
      "citation": "AIP LKKU AD 2.13, 2.17, 2.18, 2.20 a 2.22; VFR příručka LKKU; NCO.OP.125 a 135",
      "sources": [
        {
          "label": "AIP AD 2 LKKU",
          "url": "https://aim.rlp.cz/eaip/html/eAIP/LK-AD-2.LKKU-cz-CZ.html"
        },
        {
          "label": "ŘLP VFR LKKU",
          "url": "https://aim.rlp.cz/vfrmanual/actual/lkku_text_cz.html"
        },
        {
          "label": "EASA Part-NCO",
          "url": "https://www.easa.europa.eu/en/document-library/easy-access-rules/online-publications/easy-access-rules-air-operations?erules-id=ERULES-1963177438-13596"
        }
      ],
      "photo": "art/decision.webp",
      "photoAlt": "Ilustrace k tématu „Cvičný let z Kunovic od začátku do konce“.",
      "example": [
        [
          "Odlet – Prostor a výkony",
          "Jakou dráhu a konfiguraci dnes skutečně použiju?"
        ],
        [
          "Na trati – Počasí a rezerva",
          "Který další bod potvrdí, že můžu pokračovat?"
        ],
        [
          "Přílet – Spojení a rozhodnutí",
          "Jestli se podmínky zhorší, kdy přeruším nebo změním přílet?"
        ]
      ]
    },
    {
      "id": "slovnicek",
      "chapter": 9,
      "title": "Slovníček k příručce",
      "intro": "Rychlé vysvětlení zkratek, se kterými se v knize potkáš.",
      "example": [
        [
          "VFR",
          "Pravidla letu za viditelnosti."
        ],
        [
          "VMC",
          "Meteorologické podmínky pro let za viditelnosti."
        ],
        [
          "CTR",
          "Řízený okrsek od země."
        ],
        [
          "TMA",
          "Koncová řízená oblast. Dolní hranice se liší podle sektoru."
        ],
        [
          "AGL",
          "Výška nad zemí."
        ],
        [
          "AMSL",
          "Výška nad střední hladinou moře."
        ],
        [
          "FL",
          "Letová hladina na standardní tlakové referenci."
        ],
        [
          "QNH",
          "Nastavení tlakového výškoměru, s nímž na letišti ukazuje přibližnou nadmořskou výšku."
        ],
        [
          "IAS",
          "Indikovaná rychlost."
        ],
        [
          "TAS",
          "Pravá rychlost vůči vzduchu."
        ],
        [
          "GS",
          "Rychlost vůči zemi."
        ],
        [
          "AFM / POH",
          "Letová nebo pilotní provozní příručka konkrétního letounu."
        ],
        [
          "AIP",
          "Letecká informační publikace."
        ],
        [
          "NOTAM",
          "Časově citlivé provozní oznámení."
        ],
        [
          "UTC",
          "Koordinovaný světový čas."
        ]
      ],
      "body": []
    },
    {
      "id": "rozsah-a-zdroje",
      "chapter": 9,
      "title": "Rozsah atlasu a oficiální zdroje",
      "intro": "Příručka pokrývá výběr témat z devíti předmětů teorie PPL(A).",
      "body": [
        "V každé lekci najdeš podklad k jejímu výkladu. Pro úplnou přípravu ke zkoušce pracuj s osnovou a podklady svého výcviku a s oficiálními materiály ÚCL. Pro skutečný let platí aktuální předpisy, letové informace a příručka konkrétního letounu."
      ],
      "sources": [
        {
          "label": "EASA Aircrew",
          "url": "https://www.easa.europa.eu/en/document-library/easy-access-rules/easy-access-rules-aircrew-regulation-eu-no-11782011"
        },
        {
          "label": "ÚCL teorie PPL",
          "url": "https://www.caa.gov.cz/zkusebni-otazky-pro-zkousky-teoretickych-znalosti-ppl-lapl/"
        },
        {
          "label": "ŘLP ENR 1",
          "url": "https://aim.rlp.cz/vfrmanual/actual/enr_1_cz.html"
        },
        {
          "label": "LAA ČR UL 3",
          "url": "https://www.laacr.cz/tml/files/2023/05/2012-04-UL3-ULL.pdf"
        }
      ]
    }
  ],
  "quiz": [
    {
      "id": "atlas-1",
      "text": "Kde ověříš oprávnění pilota českého ultralehkého letounu?",
      "options": [
        "V pravidlech SLZ a předpisech LAA ČR.",
        "Pouze ve FCL.215.",
        "Ve zveřejněném METARu."
      ],
      "correct": [
        0
      ],
      "explanation": "Pro ULL je rozhodující příslušný národní režim SLZ.",
      "topic": "Pravidla letu"
    },
    {
      "id": "atlas-2",
      "text": "Trať v konstantní nadmořské výšce vede přes stoupající terén. Co se mění?",
      "options": [
        "Výška AMSL se zvyšuje.",
        "Výška AGL se snižuje.",
        "Výška AGL se nemění."
      ],
      "correct": [
        1
      ],
      "explanation": "Při stejné AMSL je nad vyšším terénem menší AGL.",
      "topic": "Pravidla letu"
    },
    {
      "id": "atlas-3",
      "text": "Co pro VFR v běžné aktivní třídě D potřebuješ ke vstupu?",
      "options": [
        "Pouze nastavit vysílačku.",
        "Automaticky vstoupit s odpovídačem.",
        "Letové povolení a obousměrné rádiové spojení."
      ],
      "correct": [
        2
      ],
      "explanation": "Podmínky vyplývají z klasifikace SERA.6001 a místního postupu.",
      "topic": "Pravidla letu"
    },
    {
      "id": "atlas-4",
      "text": "Dvě letadla se v podobné výšce sbíhají. Druhé máš zprava. Kdo obecně uhýbá?",
      "options": [
        "Já, pokud se neuplatní výjimka pro dané druhy letadel.",
        "Vždy druhé letadlo.",
        "Vždy letadlo s vyšší traťovou rychlostí."
      ],
      "correct": [
        0
      ],
      "explanation": "Při sbíhání dává přednost ten, kdo má druhého po pravici.",
      "topic": "Pravidla letu"
    },
    {
      "id": "atlas-5",
      "text": "Kde hledáš dočasné uzavření dráhy kvůli neplánované závadě?",
      "options": [
        "V teoretické osnově PPL.",
        "V aktuálních NOTAM a dalších příslušných provozních informacích.",
        "V letové příručce letounu."
      ],
      "correct": [
        1
      ],
      "explanation": "NOTAM slouží mimo jiné k časově omezeným změnám dostupnosti a provozu.",
      "topic": "Pravidla letu"
    },
    {
      "id": "atlas-6",
      "text": "Jak se může zpočátku projevit hypoxie?",
      "options": [
        "Spolehlivě jen ostrou bolestí uší.",
        "Euforií, únavou nebo zhoršením úsudku.",
        "Vždy okamžitou ztrátou vědomí."
      ],
      "correct": [
        1
      ],
      "explanation": "Příznaky se mezi lidmi liší a mohou zhoršit vlastní sebehodnocení.",
      "topic": "Co vnímá pilot"
    },
    {
      "id": "atlas-7",
      "text": "Více osob má v kabině současně bolest hlavy a nevolnost. Co zvážíš?",
      "options": [
        "Pouze zpoždění variometru.",
        "Výhradně špatně nastavený trim.",
        "Podezření na oxid uhelnatý a typový nouzový postup."
      ],
      "correct": [
        2
      ],
      "explanation": "CO omezuje přenos kyslíku a nemusí být cítit.",
      "topic": "Co vnímá pilot"
    },
    {
      "id": "atlas-8",
      "text": "Při pomalém náklonu vnitřní ucho náklon nezaznamená. Co může vyvolat srovnání?",
      "options": [
        "Chybný pocit náklonu na opačnou stranu.",
        "Přesné určení aktuálního náklonu bez přístrojů.",
        "Zlepšení vizuálního horizontu."
      ],
      "correct": [
        0
      ],
      "explanation": "Vestibulární vjem může být po delší zatáčce zavádějící.",
      "topic": "Co vnímá pilot"
    },
    {
      "id": "atlas-9",
      "text": "Jiný letoun zůstává na téměř stejném relativním směru a rychle roste. Co to signalizuje?",
      "options": [
        "Spolehlivě se vzdaluje.",
        "Možnou kolizní trajektorii.",
        "Oba letouny mají shodnou rychlost."
      ],
      "correct": [
        1
      ],
      "explanation": "Stálý směr a rostoucí velikost značí zmenšující se rozestup po konfliktní trati.",
      "topic": "Co vnímá pilot"
    },
    {
      "id": "atlas-10",
      "text": "Co je v modelu TEM příkladem nežádoucího stavu?",
      "options": [
        "Zpráva o možných poryvech dvě hodiny před letem.",
        "Poznámka instruktora k plánování.",
        "Nestabilní finále s nedostatečnou rezervou."
      ],
      "correct": [
        2
      ],
      "explanation": "Nežádoucí stav vyžaduje návrat ke stabilnímu bezpečnému letu.",
      "topic": "Co vnímá pilot"
    },
    {
      "id": "atlas-11",
      "text": "Jaká je přibližná teplota ISA v 5 000 ft?",
      "options": [
        "5 °C.",
        "15 °C.",
        "25 °C."
      ],
      "correct": [
        0
      ],
      "explanation": "Od 15 °C na hladině moře odečteš asi 2 °C za tisíc stop.",
      "topic": "Jak se mění počasí"
    },
    {
      "id": "atlas-12",
      "text": "Při stejné vlhkosti se vzduch ochlazuje k rosnému bodu. Co se blíží?",
      "options": [
        "Maximální traťová rychlost.",
        "Podmínky pro nasycení a kondenzaci.",
        "Nejvyšší tlak ISA."
      ],
      "correct": [
        1
      ],
      "explanation": "Při rosném bodu se vzduch při daném tlaku nasytí.",
      "topic": "Jak se mění počasí"
    },
    {
      "id": "atlas-13",
      "text": "Co může pilot čekat v závětří hřebene při silném větru?",
      "options": [
        "Vždy hladké proudění.",
        "Pevnou vazbu dohlednosti na hodnotu v METARu.",
        "Sestup, střih a rotor."
      ],
      "correct": [
        2
      ],
      "explanation": "Proudění kolem reliéfu může být výrazně turbulentní.",
      "topic": "Jak se mění počasí"
    },
    {
      "id": "atlas-14",
      "text": "Co znamená BKN018 v METARu?",
      "options": [
        "5 až 7 osmin se základnou přibližně 1 800 ft nad letištěm.",
        "1 až 2 osminy ve výšce 180 ft AMSL.",
        "RVR 1 800 m."
      ],
      "correct": [
        0
      ],
      "explanation": "Výška dané vrstvy je v násobcích 100 ft nad úrovní letiště.",
      "topic": "Jak se mění počasí"
    },
    {
      "id": "atlas-15",
      "text": "Který údaj potřebuješ k časovému čtení meteorologického radaru?",
      "options": [
        "Jen typ družice.",
        "Čas snímku, pohyb a vývoj odrazů.",
        "Nastavení QFE na palubě."
      ],
      "correct": [
        1
      ],
      "explanation": "Při rychlém vývoji může i nedávný snímek zobrazovat starý stav.",
      "topic": "Jak se mění počasí"
    },
    {
      "id": "atlas-16",
      "text": "Co obvykle tvoří základ počátečního volání na věž?",
      "options": [
        "Pouze typ letounu.",
        "Pouze žádost o přistání.",
        "Volací znak stanice a úplný vlastní volací znak."
      ],
      "correct": [
        2
      ],
      "explanation": "Při navázání spojení musí být jasné, kdo koho volá.",
      "topic": "Jak mluvíme v rádiu"
    },
    {
      "id": "atlas-17",
      "text": "Který příklad vyžaduje zpětné čtení kritického údaje?",
      "options": [
        "Povel vyčkávat před konkrétní dráhou.",
        "Překontrolovaný čas snímku radaru.",
        "Poděkování za servis."
      ],
      "correct": [
        0
      ],
      "explanation": "Dráhové pokyny se čtou zpět včetně označení dráhy.",
      "topic": "Jak mluvíme v rádiu"
    },
    {
      "id": "atlas-18",
      "text": "Jaký signál zahajuje tísňovou zprávu při vážném a bezprostředním nebezpečí?",
      "options": [
        "PAN PAN.",
        "MAYDAY.",
        "WILCO."
      ],
      "correct": [
        1
      ],
      "explanation": "MAYDAY oznamuje tíseň, PAN PAN naléhavost.",
      "topic": "Jak mluvíme v rádiu"
    },
    {
      "id": "atlas-19",
      "text": "Co obecně označuje kód odpovídače 7600?",
      "options": [
        "Změnu QNH.",
        "Protiprávní zásah.",
        "Poruchu rádiového spojení."
      ],
      "correct": [
        2
      ],
      "explanation": "7700 označuje nouzi, 7600 poruchu spojení a 7500 protiprávní zásah.",
      "topic": "Jak mluvíme v rádiu"
    },
    {
      "id": "atlas-20",
      "text": "Co uděláš jako jeden z prvních kroků, když se stanice náhle neozývá?",
      "options": [
        "V bezpečné fázi ověř kanál, hlasitost a volbu audio panelu.",
        "Okamžitě vletíš do CTR bez povolení.",
        "Přeladíš bez dalšího na náhodný kanál."
      ],
      "correct": [
        0
      ],
      "explanation": "Nejprve může jít o prostou chybu konfigurace, příjmu nebo vysílání.",
      "topic": "Jak mluvíme v rádiu"
    },
    {
      "id": "atlas-21",
      "text": "K čemu je v jednoduchém modelu kolmý vztlak?",
      "options": [
        "Ke směru relativního proudění.",
        "Vždy k vodorovné rovině země.",
        "K příčné ose letounu za všech režimů."
      ],
      "correct": [
        0
      ],
      "explanation": "Směr vztlaku je vztažený k proudění.",
      "topic": "Proč letadlo letí"
    },
    {
      "id": "atlas-22",
      "text": "Co přímo způsobuje aerodynamický pád?",
      "options": [
        "Překročení určité nadmořské výšky.",
        "Překročení kritického úhlu náběhu.",
        "Zapnutí vyhřívání pitotu."
      ],
      "correct": [
        1
      ],
      "explanation": "Kritický úhel souvisí s výrazným odtržením proudění.",
      "topic": "Proč letadlo letí"
    },
    {
      "id": "atlas-23",
      "text": "Jaký je násobek zatížení při ustálené koordinované vodorovné zatáčce s náklonem 60°?",
      "options": [
        "0,5 g.",
        "1,41 g.",
        "2 g."
      ],
      "correct": [
        2
      ],
      "explanation": "Pro daný model platí n = 1 / cos 60° = 2.",
      "topic": "Proč letadlo letí"
    },
    {
      "id": "atlas-24",
      "text": "Co při zvýšení rychlosti v ustáleném horizontálním letu typicky roste?",
      "options": [
        "Parazitní odpor.",
        "Potřebný součinitel vztlaku při stejné hmotnosti.",
        "Kritický úhel náběhu přímo úměrně TAS."
      ],
      "correct": [
        0
      ],
      "explanation": "Parazitní odpor v tomto režimu roste s rychlostí.",
      "topic": "Proč letadlo letí"
    },
    {
      "id": "atlas-25",
      "text": "Co se může stát s úplavem při slabém bočním větru?",
      "options": [
        "Okamžitě zmizí.",
        "Jeden z vírů se může zdržet v oblasti dráhy.",
        "Zůstane trvale nad drahou předchozího letadla."
      ],
      "correct": [
        1
      ],
      "explanation": "Víry klesají, snášejí se a v blízkosti země se mohou šířit do stran.",
      "topic": "Proč letadlo letí"
    },
    {
      "id": "atlas-26",
      "text": "Který přístroj v běžné soustavě využívá současně pitot a statiku?",
      "options": [
        "Mechanický výškoměr.",
        "Mechanický variometr.",
        "Rychloměr."
      ],
      "correct": [
        2
      ],
      "explanation": "Rychloměr pracuje s rozdílem celkového a statického tlaku.",
      "topic": "Pod křídlem a v přístrojích"
    },
    {
      "id": "atlas-27",
      "text": "Nastavení je 1013 hPa při místním QNH 1003 hPa. Jaká je chyba indikace?",
      "options": [
        "Přibližně o 280 ft příliš vysoká.",
        "Přibližně o 280 ft příliš nízká.",
        "Přesně nulová do 2 000 ft."
      ],
      "correct": [
        0
      ],
      "explanation": "Vyšší nastavené QNH zvyšuje indikovanou výšku.",
      "topic": "Pod křídlem a v přístrojích"
    },
    {
      "id": "atlas-28",
      "text": "Která plocha zejména řídí klopení?",
      "options": [
        "Směrovka.",
        "Výškovka nebo její konstrukční ekvivalent.",
        "Křidélka."
      ],
      "correct": [
        1
      ],
      "explanation": "Klopení probíhá kolem příčné osy.",
      "topic": "Pod křídlem a v přístrojích"
    },
    {
      "id": "atlas-29",
      "text": "Kdy může vzniknout karburátorová námraza?",
      "options": [
        "Jen při silném dešti.",
        "Pouze v teplotách pod 0 °C.",
        "I při venkovní teplotě nad 0 °C."
      ],
      "correct": [
        2
      ],
      "explanation": "V karburátoru dochází k ochlazování proudění.",
      "topic": "Pod křídlem a v přístrojích"
    },
    {
      "id": "atlas-30",
      "text": "Jak se projeví výpadek dobíjení, pokud je baterie zatím funkční?",
      "options": [
        "Přístroje mohou ještě nějakou dobu fungovat z baterie.",
        "Potřebná doba letu už nezávisí na zatížení.",
        "Vypadnou automaticky všechny elektrické systémy zároveň."
      ],
      "correct": [
        0
      ],
      "explanation": "Kapacita baterie a odběr určují dobu zbývajícího napájení.",
      "topic": "Pod křídlem a v přístrojích"
    },
    {
      "id": "atlas-31",
      "text": "Součet momentů je 240 kg·m a hmotnost 500 kg. Kde leží těžiště?",
      "options": [
        "0,48 m od referenční roviny.",
        "2,08 m od referenční roviny.",
        "740 m od referenční roviny."
      ],
      "correct": [
        0
      ],
      "explanation": "Poloha těžiště je součet momentů dělený součtem hmotností.",
      "topic": "Co letoun zvládne"
    },
    {
      "id": "atlas-32",
      "text": "Co se při stejné tlakové výšce stane s hustotní výškou, když se oteplí?",
      "options": [
        "Klesne.",
        "Stoupne.",
        "Zůstane přesně stejná."
      ],
      "correct": [
        1
      ],
      "explanation": "Teplý vzduch je při daném tlaku řidší.",
      "topic": "Co letoun zvládne"
    },
    {
      "id": "atlas-33",
      "text": "Při úhlu větru 30° k ose dráhy a síle 20 kt má boční složka velikost kolik?",
      "options": [
        "30 kt.",
        "Přibližně 17 kt.",
        "10 kt."
      ],
      "correct": [
        2
      ],
      "explanation": "20 × sin 30° = 10 kt.",
      "topic": "Co letoun zvládne"
    },
    {
      "id": "atlas-34",
      "text": "Při klouzavosti 9 : 1 a výšce 3 000 ft nad plochou je modelový bezvětrný dosah?",
      "options": [
        "Asi 4,4 NM.",
        "Asi 9 NM.",
        "Přesně 27 NM."
      ],
      "correct": [
        0
      ],
      "explanation": "27 000 ft děleno zhruba 6 076 ft/NM dává 4,4 NM.",
      "topic": "Co letoun zvládne"
    },
    {
      "id": "atlas-35",
      "text": "Co odpovídá Vy?",
      "options": [
        "Maximální úhel stoupání ve vzduchu.",
        "Nejlepší získávání výšky za jednotku času v daných podmínkách.",
        "Nejdelší dolet při klouzání."
      ],
      "correct": [
        1
      ],
      "explanation": "Vy optimalizuje stoupavost, kdežto Vx úhel stoupání ve vzduchu.",
      "topic": "Co letoun zvládne"
    },
    {
      "id": "atlas-36",
      "text": "Jaká vzdálenost odpovídá 4 cm v měřítku 1 : 500 000?",
      "options": [
        "2 km.",
        "8 km.",
        "20 km."
      ],
      "correct": [
        2
      ],
      "explanation": "Jeden centimetr představuje pět kilometrů.",
      "topic": "Jak najít cestu"
    },
    {
      "id": "atlas-37",
      "text": "Vítr od západu při plánované trati na sever. Jak opravit kurz pro zachování trati?",
      "options": [
        "Mířit mírně západně od severu.",
        "Mířit mírně východně od severu.",
        "Mířit přesně na sever."
      ],
      "correct": [
        0
      ],
      "explanation": "Kurz proti větru vytvoří západní složku TAS.",
      "topic": "Jak najít cestu"
    },
    {
      "id": "atlas-38",
      "text": "72 NM při 90 kt. Kolik minut trvá modelový úsek?",
      "options": [
        "80 min.",
        "48 min.",
        "54 min."
      ],
      "correct": [
        1
      ],
      "explanation": "72/90 = 0,8 hodiny, tedy 48 minut.",
      "topic": "Jak najít cestu"
    },
    {
      "id": "atlas-39",
      "text": "Co znamená výška v modelovém profilu letu ze záznamu GPX?",
      "options": [
        "Jako výšku obnovenou z povolení věže.",
        "Jako zaručenou výšku AGL nad terénem.",
        "Jako uložený údaj ze záznamu GPX převedený na ft."
      ],
      "correct": [
        2
      ],
      "explanation": "Samotný záznam GPX nedokládá výšku nad terénem ani použitou tlakovou referenci.",
      "topic": "Jak najít cestu"
    },
    {
      "id": "atlas-40",
      "text": "Trasa na displeji nesouhlasí s jasným znakem terénu. Jak reaguješ?",
      "options": [
        "Ověříš poslední jistou polohu a nezávislé znaky a udržíš bezpečnou trajektorii.",
        "Vypneš vyhledávání provozu až do dalšího letiště.",
        "Budeš sledovat pouze magentovou čáru."
      ],
      "correct": [
        0
      ],
      "explanation": "Rozpor je důvodem k ověření dat, polohy a hranic prostoru.",
      "topic": "Jak najít cestu"
    },
    {
      "id": "atlas-41",
      "text": "K čemu slouží vzletový briefing?",
      "options": [
        "Jenom k potvrzení volacího znaku.",
        "K dohodě konfigurace, přerušení vzletu a činností při závadě.",
        "Pouze k výpočtu letištních poplatků."
      ],
      "correct": [
        1
      ],
      "explanation": "Briefing sjednocuje očekávání před časově kritickou fází letu.",
      "topic": "Od prohlídky po přistání"
    },
    {
      "id": "atlas-42",
      "text": "Při pojíždění si nejsi jistý polohou letounu vůči dráze. Jak postupuješ?",
      "options": [
        "Pokračuješ k nejbližší čáře bez ověření.",
        "Sleduješ letadlo před sebou, i když má jiné povolení.",
        "Bezpečně zastavíš mimo dráhu a necháš si polohu nebo pokyn upřesnit."
      ],
      "correct": [
        2
      ],
      "explanation": "Nejasnost je třeba vyřešit před možným vstupem na dráhu.",
      "topic": "Od prohlídky po přistání"
    },
    {
      "id": "atlas-43",
      "text": "Co rozhoduje o směru a výšce okruhu pro skutečný let?",
      "options": [
        "Publikovaný místní postup a použitelné povolení nebo instrukce ATS.",
        "Obecná ilustrace levého okruhu z učebnice.",
        "Směr nejbližšího dálničního úseku."
      ],
      "correct": [
        0
      ],
      "explanation": "Okruhy se mezi letišti liší tvarem, směrem, výškou i omezeními.",
      "topic": "Od prohlídky po přistání"
    },
    {
      "id": "atlas-44",
      "text": "Po překročení dohodnutého bodu rozhodnutí je letoun stále nestabilní. Jaká je připravená reakce?",
      "options": [
        "Pokračovat bez ohledu na odchylku.",
        "Přerušit přiblížení podle postupu pro typ a situaci.",
        "Vysunout klapky bez ohledu na mezní rychlost."
      ],
      "correct": [
        1
      ],
      "explanation": "Go-around je plánovaná možnost při nestabilním přiblížení.",
      "topic": "Od prohlídky po přistání"
    },
    {
      "id": "atlas-45",
      "text": "Co má bezprostředně po ztrátě výkonu přednost?",
      "options": [
        "Podrobný rádiový popis závady.",
        "Vyplnění záznamu.",
        "Řízení letounu a bezpečná trajektorie a rychlost podle typu."
      ],
      "correct": [
        2
      ],
      "explanation": "Po zajištění letu a dosažitelné plochy provádíš další úkony podle času.",
      "topic": "Od prohlídky po přistání"
    }
  ]
};
