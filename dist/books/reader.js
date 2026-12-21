'use strict';

window.BookShelf = (() => {
  const root = '#knihy';
  const aviationTerms = {
    'PPL(A)':'Evropský průkaz soukromého pilota letounů.',
    'ULL':'Ultralehký letoun.',
    'SLZ':'Sportovní létající zařízení.',
    'LAA':'Letecká amatérská asociace České republiky.',
    'FCL':'Pravidla pro vydávání průkazů a kvalifikací letové posádky.',
    'UL 1':'Provozní pravidla pro ultralehké letouny.',
    'UL 3':'Výcviková osnova pilota ultralehkého letounu.',
    'VFR':'Pravidla letu za viditelnosti.',
    'VMC':'Meteorologické podmínky pro let za viditelnosti.',
    'IFR':'Pravidla letu podle přístrojů.',
    'IMC':'Meteorologické podmínky pro let podle přístrojů, tedy horší než stanovená minima VMC.',
    'AIP':'Letecká informační publikace.',
    'ENR':'Traťová část AIP.',
    'AD':'Letištní část AIP.',
    'SUP':'Doplněk k letecké informační publikaci (AIP).',
    'NOTAM':'Oznámení o časově významné provozní informaci.',
    'AUP':'Plán využití vzdušného prostoru.',
    'UUP':'Aktualizace plánu využití vzdušného prostoru.',
    'TSA':'Dočasně vyhrazený prostor.',
    'TRA':'Dočasně rezervovaný prostor.',
    'CTR':'Řízený okrsek, který začíná na zemi.',
    'TMA':'Koncová řízená oblast. Dolní hranice se liší podle sektoru.',
    'CTA':'Řízená oblast.',
    'ATZ':'Letištní provozní zóna.',
    'AGL':'Výška nad zemí přímo pod letounem.',
    'AMSL':'Nadmořská výška vůči střední hladině moře.',
    'FL':'Letová hladina na standardním tlaku 1 013,25 hPa.',
    'QNH':'Nastavení tlakového výškoměru, s nímž na letišti ukazuje přibližnou nadmořskou výšku.',
    'UTC':'Koordinovaný světový čas.',
    'ATS':'Letové provozní služby.',
    'ATC':'Řízení letového provozu.',
    'SERA':'Společná evropská pravidla létání.',
    'NCO':'Evropská provozní pravidla pro neobchodní provoz jiných než složitých motorových letadel.',
    'IMSAFE':'Pomůcka pro kontrolu kondice pilota. Význam písmen rozepisuje příslušná lekce.',
    'TEM':'Rozpoznávání a zvládání hrozeb a chyb.',
    'ISA':'Mezinárodní standardní atmosféra, referenční model tlaku a teploty.',
    'CB':'Cumulonimbus, mohutný bouřkový oblak.',
    'METAR':'Pravidelné hlášení pozorovaného počasí na letišti.',
    'TAF':'Časově vymezená předpověď počasí pro letiště.',
    'BECMG':'Skupina předpovědi, která označuje změnu během daného období.',
    'TEMPO':'Skupina předpovědi, která označuje dočasné výkyvy.',
    'BKN':'Vrstva oblaků pokrývající pět až sedm osmin oblohy.',
    'SHRA':'Dešťové přeháňky.',
    'LKKU':'Mezinárodní kód letiště Kunovice.',
    'TWR':'Letištní řídící věž.',
    'AFIS':'Letištní letová informační služba.',
    'SSR':'Sekundární přehledový radar, který pracuje s odpověďmi odpovídače.',
    'IDENT':'Funkce odpovídače, která na vyžádání zvýrazní letoun na zobrazení řídícího.',
    'TMZ':'Prostor s povinným odpovídačem.',
    'ADS-B':'Systém, kterým letadlo automaticky vysílá údaje, například svoji polohu.',
    'IAS':'Indikovaná rychlost, kterou čteš z rychloměru.',
    'TAS':'Pravá rychlost vůči okolnímu vzduchu.',
    'GS':'Rychlost vůči zemi.',
    'NM':'Námořní míle, přesně 1 852 m.',
    'kt':'Uzel. Jeden uzel je jedna námořní míle za hodinu.',
    'ft':'Stopa, přesně 0,3048 m.',
    'hPa':'Hektopascal, jednotka tlaku.',
    'AFM':'Letová příručka konkrétního letounu.',
    'POH':'Pilotní provozní příručka konkrétního letounu.',
    'TORA':'Použitelná délka pro rozjezd při vzletu.',
    'TODA':'Použitelná délka pro vzlet.',
    'ASDA':'Použitelná délka pro přerušení vzletu.',
    'LDA':'Použitelná délka pro přistání.',
    'GPX':'Soubor pro výměnu údajů o poloze, například záznamu trasy.',
  };
  const aviationFeatured = [
    ['vzdusny-prostor','art/airspace.webp','Prostor nad českou krajinou'],
    ['prostorova-dezorientace','art/disorient.webp','Když v oblaku zmizí horizont'],
    ['tepla-fronta','art/warm.webp','Proč se mění počasí na frontě'],
  ];
  function img(path, alt, options = '') {
    return '<img src="books/' + escapeHtml(path) + '" alt="' + escapeHtml(alt) + '" decoding="async" ' + options + '>';
  }
  function picture(path, alt, caption = '', className = '') {
    return '<figure class="atlas-picture ' + className + '">' + img(path, alt, 'loading="lazy"') +
      (caption ? '<figcaption>' + escapeHtml(caption) + '</figcaption>' : '') + '</figure>';
  }
  function link(label, to, {className = 'text-button', glyph = '', after = false} = {}) {
    return '<a class="' + className + '" href="' + escapeHtml(to) + '">' +
      (glyph && !after ? icon(glyph) : '') + '<span>' + escapeHtml(label) + '</span>' +
      (glyph && after ? icon(glyph) : '') + '</a>';
  }

  function createBook(book, visuals, theme = '') {
    const base = root + '/' + book.id;
    const storageKey = 'kvizovna-book-' + book.id;
    const byId = new Map(book.lessons.map(lesson => [lesson.id, lesson]));
    const guided = Boolean(book.path);
    const sequence = guided ? book.path.map(id => byId.get(id)) : book.lessons;
    const syllabus = book.lessons.filter(lesson => lesson.chapter < book.sections.length - 1);
    const counted = new Set((guided ? sequence : syllabus).map(lesson => lesson.id));
    const topics = book.sections.map((title, index) => ({
      title, index, lessons: (guided && index < book.sections.length - 1 ? sequence : book.lessons)
        .filter(lesson => lesson.chapter === index)
    }));
    const studyIds = new Set(syllabus.map(lesson => lesson.id));
    const terms = new Map(Object.entries(book.terms || aviationTerms));
    const termPatterns = [...terms.keys()].map(term =>
      term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const termPattern = new RegExp('(?<![\\p{L}\\d])(?:' + termPatterns.join('|') + ')(?![\\p{L}\\d])', 'gu');
    const featured = book.featured || aviationFeatured;
    let progress = {read: [], last: null};
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
      if (Array.isArray(saved?.read)) progress.read = [...new Set(saved.read.filter(id => studyIds.has(id)))];
      if (byId.has(saved?.last)) progress.last = saved.last;
    } catch {
      // The reader remains usable when the browser restricts storage.
    }
    function save() {
      try { localStorage.setItem(storageKey, JSON.stringify(progress)); }
      catch { /* Keep progress available for this open page. */ }
    }
    function url(lesson) {
      return base + '/' + lesson.id;
    }
    const practiceId = book.practiceId || 'ppl-atlas';
    function practice() {
      return {
        id: practiceId, title: book.title + ' · otázky',
        heading: book.practiceHeading || 'Procvičování k atlasu létání',
        description: book.quiz.length + ' autorských otázek s vysvětlením odpovědí.',
        cover: 'books/' + book.cover, icon: book === window.ATLAS_BOOK ? 'plane' : 'book',
        questions: book.quiz, bookLink: base,
      };
    }
    function practiceLinks() {
      return '<div class="atlas-actions">' + makeButton('Procvičování k příručce','set',
        {value:practiceId,name:'file'}) + (book.examLinks || []).map(([id,label]) =>
          makeButton(escapeHtml(label),'set',{value:id})).join('') + '</div>';
    }
    function readCount() {
      return progress.read.filter(id => counted.has(id)).length;
    }
    function count() {
      return readCount() + ' / ' + counted.size;
    }
    function chapterItems(topic, current) {
      return topic.lessons.map(lesson =>
        '<li><a href="' + url(lesson) + '"' + (current === lesson ? ' aria-current="page"' : '') + '>' +
        '<span>' + escapeHtml(lesson.title) + '</span>' + (progress.read.includes(lesson.id) ?
          '<span class="atlas-read-mark" aria-label="Přečteno">' + icon('check') + '</span>' : '') + '</a></li>').join('');
    }
    function cover(detail = false) {
      const latest = byId.get(progress.last);
      const start = guided && latest ? (sequence.includes(latest) ? latest : byId.get(latest.parent)) : latest;
      const heading = detail ? 'h1' : 'h2';
      const description = book.description ||
        'Proč se letadlo v oblaku může zdát rovně, kde začíná řízený prostor a co se ve skutečnosti hýbe na frontě.';
      return '<article class="atlas-cover' + (theme ? ' atlas-cover--' + theme : '') +
        '"><div class="atlas-cover-copy"><p class="atlas-kicker">' + escapeHtml(book.subtitle) + '</p><' + heading +
        '>' + escapeHtml(book.title) + '</' + heading + '><p>' + escapeHtml(description) + '</p>' +
        '<div class="atlas-actions">' + link(start ? 'Pokračovat ve čtení' : 'Začít číst', url(start || sequence[0]),
          {className:'button primary',glyph:'next',after:true}) +
        (detail ? (book.overviewLink && (!guided || start && start !== sequence[0]) ? link(book.overviewLink[0],url(byId.get(book.overviewLink[1])),{className:'button'}) : '') : link('Prohlédnout obsah',base,{className:'button'})) + '</div>' +
        '<div class="atlas-cover-meta"><span>' + counted.size + (guided ? ' kroků' : ' výukových lekcí') + '</span><span>' + book.quiz.length + ' otázek</span>' +
        (readCount() ? '<span>' + count() + ' přečteno</span>' : '') + '</div></div>' +
        '<div class="atlas-cover-image">' + img(book.cover, book.coverAlt ||
          'Lehký letoun nad meandrující řekou a českou krajinou.', 'fetchpriority="high"') + '</div></article>';
    }
    function overview() {
      const samples = featured.length ? '<section class="atlas-library-section"><h2>Ukázky z knihy</h2><div class="atlas-featured">' +
        featured.map(([id,path,label]) => '<a href="' + url(byId.get(id)) + '">' + img(path, '', 'loading="lazy"') +
          '<span>' + escapeHtml(label) + icon('next') + '</span></a>').join('') + '</div></section>' : '';
      return '<section class="atlas-library"><div class="atlas-lesson-top">' + link('Všechny knihy',root,{glyph:'back'}) +
        '</div>' + cover(true) + (book.overviewVisual ? visuals.render(book.overviewVisual) : '') + samples +
        '<section class="atlas-library-section"><h2>' + (guided ? 'Postup stavby' : 'Celý obsah') + '</h2><div class="atlas-directory">' +
        topics.map(topic => '<section><h3>' + escapeHtml(topic.title) + '</h3><ul>' + chapterItems(topic) + '</ul></section>').join('') +
        '</div></section><section class="atlas-library-section"><h2>Procvičování</h2>' + practiceLinks() + '</section></section>';
    }
    function contents(lesson) {
      return '<details class="atlas-contents" open><summary>Obsah knihy</summary><nav aria-label="Lekce příručky">' +
        '<div class="atlas-progress"><label for="atlas-progress">' + (guided ? 'Přečtené kroky' : 'Přečtené lekce') + ' <strong>' + count() + '</strong></label>' +
        '<progress id="atlas-progress" value="' + readCount() + '" max="' + counted.size + '"></progress></div>' +
        topics.map(topic => '<details' + (topic.index === lesson.chapter ? ' open' : '') + '><summary>' +
          escapeHtml(topic.title) + '</summary><ul>' + chapterItems(topic, lesson) + '</ul></details>').join('') + '</nav></details>';
    }
    function sources(lesson) {
      if (!lesson.sources?.length) return '';
      return '<details class="atlas-sources"' + (lesson.chapter === topics.length - 1 ? ' open' : '') +
        '><summary>Podklady k lekci</summary>' + (lesson.citation ? '<p>' + escapeHtml(lesson.citation) + '</p>' : '') +
        '<ul>' + lesson.sources.map(source => '<li><a href="' + escapeHtml(source.url) +
          '" target="_blank" rel="noopener">' + escapeHtml(source.label) + ' ' + icon('outward') + '</a></li>').join('') +
        '</ul></details>';
    }
    function definitions(lesson) {
      const words = [lesson.title,lesson.intro,...lesson.body,lesson.caption,lesson.question,lesson.answer,
        ...(lesson.example || []).flat()].join(' ');
      const used = [...new Set(words.match(termPattern) || [])];
      if (!used.length || lesson.id === 'slovnicek') return '';
      return '<details class="atlas-terms"><summary>Zkratky a jednotky v této lekci</summary><dl>' +
        used.map(word => '<div><dt>' + escapeHtml(word) + '</dt><dd>' + escapeHtml(terms.get(word)) + '</dd></div>').join('') +
        '</dl></details>';
    }
    function example(lesson) {
      if (lesson.id === 'slovnicek') {
        return '<dl class="atlas-glossary">' + [...terms].sort(([a],[b]) => a.localeCompare(b,'cs')).map(([word, meaning]) =>
          '<div><dt>' + escapeHtml(word) + '</dt><dd>' + escapeHtml(meaning) + '</dd></div>').join('') + '</dl>';
      }
      if (!lesson.example?.length) return '';
      const radio = lesson.chapter === 3 && ['radio-kunovice','jak-zpetne-cteni-zachyti-chybu'].includes(lesson.id);
      return '<dl class="atlas-example' + (radio ? ' atlas-radio' : '') + '">' + lesson.example.map(([label,desc]) =>
        '<div><dt>' + escapeHtml(label) + '</dt><dd>' + escapeHtml(desc) + '</dd></div>').join('') + '</dl>';
    }
    function readingBar(lesson, index) {
      const parent = byId.get(lesson.parent);
      const turn = (item,offset,direction,label) => item ?
        '<a class="icon-button" href="' + url(item) + '" aria-label="' + label + '" data-book-turn="' +
        offset + '" title="' + label + '">' + icon(direction) + '</a>' :
        '<button class="icon-button" type="button" disabled aria-label="' + label + '">' + icon(direction) + '</button>';
      const label = guided ? 'Přejít na krok' : 'Přejít na stranu';
      const previous = index < 0 ? parent : sequence[index - 1];
      const next = index < 0 ? undefined : sequence[index + 1];
      const options = topics.map(topic => '<optgroup label="' + escapeHtml(topic.title) + '">' + topic.lessons.map(item => {
        const position = sequence.indexOf(item);
        return '<option value="' + url(item) + '"' + (item === lesson ? ' selected' : '') + '>' +
          (position < 0 ? '' : (position + 1) + '. ') + escapeHtml(item.title) + '</option>';
      }).join('') + '</optgroup>').join('');
      const current = parent ? '<option value="' + url(lesson) + '" selected>' + escapeHtml(lesson.title) + '</option>' : '';
      const progressLabel = index < 0 ? (parent ? 'Detail' : 'Příloha') : (index + 1) + ' / ' + sequence.length;
      const progressName = index < 0 ? progressLabel : (guided ? 'Krok ' : 'Strana ') + (index + 1) + ' z ' + sequence.length;
      return '<nav class="atlas-reading-bar" aria-label="Listování v knize">' +
        turn(previous,-1,'back',parent ? 'Zpět ke kroku' : guided ? 'Předchozí krok' : 'Předchozí strana') +
        '<label class="atlas-jump"><span>' + label + '</span><select data-book-jump aria-label="' + label + '">' + current + options +
        '</select></label><small class="atlas-page-count" aria-label="' + progressName + '">' + progressLabel + '</small>' +
        turn(next,1,'next',guided ? 'Další krok' : 'Další strana') + '</nav>';
    }
    function footer(lesson, index) {
      const parent = byId.get(lesson.parent);
      const next = index >= 0 ? sequence[index + 1] : undefined;
      const previous = index >= 0 ? sequence[index - 1] : parent;
      return '<footer class="atlas-lesson-footer">' + (studyIds.has(lesson.id) ?
        '<button type="button" class="button ghost" data-book-read="' + lesson.id + '" aria-pressed="' +
        progress.read.includes(lesson.id) + '">' + icon('check') + '<span>' +
        (progress.read.includes(lesson.id) ? 'Přečteno' : 'Označit za přečtené') + '</span></button>' : '') +
        '<div class="atlas-page-turn">' +
        (previous ? link(parent ? 'Zpět ke kroku' : guided ? 'Předchozí krok' : 'Předchozí', url(previous),{glyph:'back'}) : '<span></span>') +
        (next ? '<a href="' + url(next) + '" class="atlas-next"><small>' + (guided ? 'Další krok' : 'Další lekce') + '</small><span>' +
          escapeHtml(next.title) + icon('next') + '</span></a>' : index >= 0 ? link(guided ? 'Zpět k přehledu knihy' : 'Zpět do knihovny',guided ? base : root,{glyph:'book'}) : '') +
        '</div></footer>';
    }
    function related(lesson) {
      const details = book.details?.[lesson.id];
      if (!details?.length) return '';
      return '<details class="house-reading-details"><summary>Podrobnosti k tomuto kroku</summary><ul>' +
        details.map(id => {
          const detail = byId.get(id);
          return '<li><a href="' + url(detail) + '">' + escapeHtml(detail.title) + '</a></li>';
        }).join('') + '</ul></details>';
    }
    function reader(lesson) {
      const index = sequence.indexOf(lesson);
      const parent = byId.get(lesson.parent);
      const context = parent ? '<p class="house-context"><small>Podrobnost ke kroku</small><a href="' + url(parent) +
        '">' + escapeHtml(parent.title) + '</a></p>' : '';
      const lab = lesson.interactive && visuals.render(lesson.interactive,lesson);
      const visual = lab || (lesson.diagram ?
        picture(lesson.diagram, lesson.diagramAlt, lesson.caption,'atlas-technical') :
        (lesson.photo ? picture(lesson.photo,lesson.photoAlt,lesson.caption) : ''));
      const photoAfter = (lab || lesson.diagram) && lesson.photo ? picture(lesson.photo,lesson.photoAlt,lab ? lesson.caption : '') : '';
      return '<div class="atlas-reader">' + contents(lesson) + '<article class="atlas-lesson">' +
        '<div class="atlas-lesson-top">' + link(book.title, base, {glyph:'back'}) +
        '</div>' + readingBar(lesson,index) +
        '<header class="atlas-lesson-head"><p class="atlas-kicker">' + escapeHtml(book.sections[lesson.chapter]) + '</p>' +
        '<h1>' + escapeHtml(lesson.title) + '</h1><p class="atlas-intro">' + escapeHtml(lesson.intro) + '</p></header>' +
        context + definitions(lesson) + visual + '<div class="atlas-prose">' +
        lesson.body.map(text => '<p>' + escapeHtml(text) + '</p>').join('') + '</div>' +
        photoAfter + example(lesson) + (theme === 'house' ? window.HouseGuide.inspect(lesson) : '') + (lesson.download ? '<p class="atlas-actions"><a class="button" href="books/' + escapeHtml(lesson.download[0]) + '" download>' + icon('file') + ' ' + escapeHtml(lesson.download[1]) + '</a></p>' : '') +
        (lesson.showPractice ? practiceLinks() : '') +
        (lesson.question ? '<details class="atlas-question"><summary><span>Vyzkoušej si</span><strong>' +
          escapeHtml(lesson.question) + '</strong></summary><p>' + escapeHtml(lesson.answer) + '</p></details>' : '') +
        sources(lesson) + related(lesson) + footer(lesson,index) + '</article></div>';
    }
    function afterRender(lesson) {
      if (lesson && progress.last !== lesson.id) {
        progress.last = lesson.id;
        save();
      }
      const panel = document.querySelector('.atlas-contents');
      if (panel && matchMedia('(max-width: 930px)').matches) panel.open = false;
    }
    function markRead(button) {
      const {bookRead:id} = button.dataset;
      const read = !progress.read.includes(id);
      progress.read = read ? [...progress.read,id] : progress.read.filter(item => item !== id);
      save();
      button.setAttribute('aria-pressed',String(read));
      button.querySelector('span').textContent = read ? 'Přečteno' : 'Označit za přečtené';
      const meter = document.querySelector('#atlas-progress');
      meter.value = readCount();
      meter.labels[0].querySelector('strong').textContent = count();
      const current = document.querySelector('.atlas-contents a[aria-current="page"]');
      current?.querySelector('.atlas-read-mark')?.remove();
      if (read) current?.insertAdjacentHTML('beforeend','<span class="atlas-read-mark" aria-label="Přečteno">' + icon('check') + '</span>');
    }
    return {id:book.id,byId,cover,overview,reader,afterRender,markRead,practice};
  }

  const books = [
    createBook(window.ATLAS_BOOK, window.AtlasLab),
    createBook(window.WATER_BOOK, window.WaterVisuals, 'water'),
    createBook(window.HOUSE_BOOK, window.HouseVisuals, 'house'),
  ];
  function route(hash = location.hash) {
    if (hash === root || hash === root + '/') return {};
    if (!hash.startsWith(root + '/')) return null;
    const [, id, lessonId, ...rest] = hash.slice(1).split('/');
    const book = books.find(item => item.id === id);
    if (!book || rest.length || (lessonId && !book.byId.has(lessonId))) return {missing:true};
    return {book,lesson:book.byId.get(lessonId)};
  }
  function render() {
    const state = route();
    if (state?.missing) return '<div class="page-header"><div><h1>Tahle stránka tu není</h1><p>Otevři knihu a vyber si z obsahu.</p></div>' +
      link('Zpět do knihovny',root,{className:'button primary',glyph:'book'}) + '</div>';
    if (state?.lesson) return state.book.reader(state.lesson);
    if (state?.book) return state.book.overview();
    return '<section class="atlas-library"><header class="atlas-library-title"><h1>Knihy</h1></header>' +
      '<div class="book-shelf">' + [...books].reverse().map(book => book.cover()).join('') + '</div></section>';
  }
  function afterRender() {
    const state = route();
    state?.book?.afterRender(state.lesson);
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-book-read]');
    if (button) route()?.book?.markRead(button);
  });
  document.addEventListener('change', event => {
    if (event.target.matches('[data-book-jump]')) location.hash = event.target.value;
  });
  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      !['ArrowLeft','ArrowRight'].includes(event.key) || !route()?.lesson ||
      document.querySelector('dialog[open]') ||
      event.target.closest?.('button,input,textarea,select,summary,[contenteditable],[role="slider"],.atlas-lab')) return;
    const link = document.querySelector('[data-book-turn="' + (event.key === 'ArrowLeft' ? -1 : 1) + '"]');
    if (!link) return;
    event.preventDefault();
    location.hash = link.hash;
  });
  return {route,render,afterRender,practiceSets:() => books.map(book => book.practice())};
})();
