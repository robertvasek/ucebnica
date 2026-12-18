'use strict';

window.BookShelf = (() => {
  const book = window.ATLAS_BOOK;
  const root = '#knihy';
  const base = root + '/' + book.id;
  const storageKey = 'kvizovna-book-' + book.id;
  const byId = new Map(book.lessons.map(lesson => [lesson.id, lesson]));
  const topics = book.sections.map((title, index) => ({
    title, lessons: book.lessons.filter(lesson => lesson.chapter === index)
  }));
  const syllabus = book.lessons.filter(lesson => lesson.chapter < book.sections.length - 1);
  const studyIds = new Set(syllabus.map(lesson => lesson.id));
  const terms = new Map(Object.entries({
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
  }));
  const termPatterns = [...terms.keys()].map(term =>
    term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const termPattern = new RegExp('(?<![\\p{L}\\d])(?:' + termPatterns.join('|') + ')(?![\\p{L}\\d])', 'gu');
  const featured = [
    ['vzdusny-prostor','art/airspace.webp','Prostor nad českou krajinou'],
    ['prostorova-dezorientace','art/disorient.webp','Když v oblaku zmizí horizont'],
    ['tepla-fronta','art/warm.webp','Proč se mění počasí na frontě'],
  ];
  let progress = {read: [], last: null};
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
    if (Array.isArray(saved?.read)) progress.read = [...new Set(saved.read.filter(id => studyIds.has(id)))];
    if (studyIds.has(saved?.last)) progress.last = saved.last;
  } catch {
    // The reader remains usable when the browser restricts storage.
  }
  function save() {
    try { localStorage.setItem(storageKey, JSON.stringify(progress)); }
    catch { /* Keep progress available for this open page. */ }
  }
  function route(hash = location.hash) {
    if (hash === root || hash === root + '/') return {lesson: null};
    if (!hash.startsWith(root + '/')) return null;
    const [, id, lessonId, extra] = hash.slice(1).split('/');
    if (id !== book.id || extra || (lessonId && !byId.has(lessonId))) return {missing: true};
    return {lesson: byId.get(lessonId) || null};
  }
  function url(lesson) {
    return base + '/' + lesson.id;
  }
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
  function practice() {
    return {
      id: 'ppl-atlas', title: 'Vizuální atlas létání · otázky', heading: 'Procvičování k atlasu létání',
      description: '45 autorských otázek s vysvětlením odpovědí.',
      cover: 'books/' + book.cover, icon: 'plane', questions: book.quiz,
    };
  }
  function count() {
    return progress.read.length + ' / ' + syllabus.length;
  }
  function chapterItems(topic, current) {
    return topic.lessons.map(lesson =>
      '<li><a href="' + url(lesson) + '"' + (current === lesson ? ' aria-current="page"' : '') + '>' +
      '<span>' + escapeHtml(lesson.title) + '</span>' + (progress.read.includes(lesson.id) ?
        '<span class="atlas-read-mark" aria-label="Přečteno">' + icon('check') + '</span>' : '') + '</a></li>').join('');
  }
  function library() {
    const start = byId.get(progress.last);
    return '<section class="atlas-library"><header class="atlas-library-title"><h1>Knihy</h1></header>' +
      '<div class="atlas-cover"><div class="atlas-cover-copy"><p class="atlas-kicker">Obrazová příručka teorie PPL(A)</p>' +
      '<h2>' + escapeHtml(book.title) + '</h2><p>Proč se letadlo v oblaku může zdát rovně, kde začíná řízený prostor ' +
      'a co se ve skutečnosti hýbe na frontě. Vezmi to od první lekce nebo otevři téma, které právě potřebuješ.</p>' +
      '<div class="atlas-actions">' + link(start ? 'Pokračovat ve čtení' : 'Začít číst', url(start || syllabus[0]),
        {className:'button primary',glyph:'next',after:true}) + makeButton('Procvičování','set',{value:'ppl-atlas',name:'file'}) + '</div>' +
      '<div class="atlas-cover-meta"><span>' + syllabus.length + ' výukových lekcí</span><span>' + book.quiz.length + ' otázek</span>' +
      (progress.read.length ? '<span>' + count() + ' přečteno</span>' : '') + '</div></div>' +
      '<div class="atlas-cover-image">' + img(book.cover, 'Lehký letoun nad meandrující řekou a českou krajinou.', 'fetchpriority="high"') + '</div></div>' +
      '<section class="atlas-library-section"><h2>Ukázky z knihy</h2><div class="atlas-featured">' + featured.map(([id,path,label]) =>
        '<a href="' + url(byId.get(id)) + '">' + img(path, '', 'loading="lazy"') +
        '<span>' + escapeHtml(label) + icon('next') + '</span></a>').join('') + '</div></section>' +
      '<section class="atlas-library-section"><h2>Celý obsah</h2><div class="atlas-directory">' +
      topics.map(topic => '<section><h3>' + escapeHtml(topic.title) + '</h3><ul>' + chapterItems(topic) + '</ul></section>').join('') +
      '</div></section></section>';
  }
  function contents(lesson) {
    return '<details class="atlas-contents" open><summary>Obsah knihy</summary><nav aria-label="Lekce příručky">' +
      '<div class="atlas-progress"><label for="atlas-progress">Přečtené lekce <strong>' + count() + '</strong></label>' +
      '<progress id="atlas-progress" value="' + progress.read.length + '" max="' + syllabus.length + '"></progress></div>' +
      topics.map((topic, index) => '<details' + (index === lesson.chapter ? ' open' : '') + '><summary>' +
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
  function footer(lesson, index) {
    const next = book.lessons[index + 1], previous = book.lessons[index - 1];
    return '<footer class="atlas-lesson-footer">' + (studyIds.has(lesson.id) ?
      '<button type="button" class="button" data-book-read="' + lesson.id + '" aria-pressed="' +
      progress.read.includes(lesson.id) + '">' + icon('check') + '<span>' +
      (progress.read.includes(lesson.id) ? 'Přečteno' : 'Označit za přečtené') + '</span></button>' : '') +
      '<div class="atlas-page-turn">' +
      (previous ? link('Předchozí', url(previous),{glyph:'back'}) : '<span></span>') +
      (next ? '<a href="' + url(next) + '" class="atlas-next"><small>Další lekce</small><span>' +
        escapeHtml(next.title) + icon('next') + '</span></a>' : link('Zpět do knihovny',root,{glyph:'book'})) +
      '</div></footer>';
  }
  function reader(lesson) {
    const index = book.lessons.indexOf(lesson);
    const lab = lesson.interactive && window.AtlasLab.render(lesson.interactive);
    const visual = lab || (lesson.diagram ?
      picture(lesson.diagram, lesson.diagramAlt, lesson.caption,'atlas-technical') :
      (lesson.photo ? picture(lesson.photo,lesson.photoAlt,lesson.caption) : ''));
    const photoAfter = lesson.diagram && lesson.photo ? picture(lesson.photo,lesson.photoAlt) : '';
    return '<div class="atlas-reader">' + contents(lesson) + '<article class="atlas-lesson">' +
      '<div class="atlas-lesson-top">' + link('Vizuální atlas létání', root, {glyph:'back'}) +
      '<small>' + (studyIds.has(lesson.id) ? (index + 1) + ' / ' + syllabus.length : 'Přílohy') + '</small></div>' +
      '<header class="atlas-lesson-head"><p class="atlas-kicker">' + escapeHtml(book.sections[lesson.chapter]) + '</p>' +
      '<h1>' + escapeHtml(lesson.title) + '</h1><p class="atlas-intro">' + escapeHtml(lesson.intro) + '</p></header>' +
      definitions(lesson) + visual + '<div class="atlas-prose">' +
      lesson.body.map(text => '<p>' + escapeHtml(text) + '</p>').join('') + '</div>' +
      photoAfter + example(lesson) +
      (lesson.question ? '<details class="atlas-question"><summary><span>Vyzkoušej si</span><strong>' +
        escapeHtml(lesson.question) + '</strong></summary><p>' + escapeHtml(lesson.answer) + '</p></details>' : '') +
      sources(lesson) + footer(lesson,index) + '</article></div>';
  }
  function render() {
    const state = route();
    if (state?.missing) return '<div class="page-header"><div><h1>Tahle lekce tu není</h1><p>Otevři knihu a vyber si z obsahu.</p></div>' +
      link('Zpět do knihovny',root,{className:'button primary',glyph:'book'}) + '</div>';
    return state?.lesson ? reader(state.lesson) : library();
  }
  function afterRender() {
    const lesson = route()?.lesson;
    if (lesson && studyIds.has(lesson.id) && progress.last !== lesson.id) {
      progress.last = lesson.id;
      save();
    }
    const panel = document.querySelector('.atlas-contents');
    if (panel && matchMedia('(max-width: 930px)').matches) panel.open = false;
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-book-read]');
    if (!button) return;
    const {bookRead:id} = button.dataset;
    const read = !progress.read.includes(id);
    progress.read = read ? [...progress.read,id] : progress.read.filter(item => item !== id);
    save();
    button.setAttribute('aria-pressed',String(read));
    button.querySelector('span').textContent = read ? 'Přečteno' : 'Označit za přečtené';
    const meter = document.querySelector('#atlas-progress');
    meter.value = progress.read.length;
    meter.labels[0].querySelector('strong').textContent = count();
    const current = document.querySelector('.atlas-contents a[aria-current="page"]');
    current.querySelector('.atlas-read-mark')?.remove();
    if (read) current.insertAdjacentHTML('beforeend','<span class="atlas-read-mark" aria-label="Přečteno">' + icon('check') + '</span>');
  });
  return {route,render,afterRender,practice};
})();
