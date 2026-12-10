// Language switcher. English lives in the HTML; other languages replace the
// content of every [data-i18n] element. The choice is kept in localStorage
// and can be forced with ?lang=xx.
(function () {
  const STRINGS = {
    pl: {
      'meta.title': 'Marek Kijo · inżynier C++ i grafiki czasu rzeczywistego',
      'meta.description': 'Marek Kijo, staff software engineer w Monachium: C++, grafika 3D czasu rzeczywistego i wizualizacja dla jazdy autonomicznej. Dema graficzne działające w przeglądarce.',
      'nav.experience': 'Doświadczenie',
      'nav.skills': 'Umiejętności',
      'nav.projects': 'Projekty',
      'nav.education': 'Wykształcenie',
      'nav.archive': 'Archiwum',
      'pr.archive.title': 'Archiwum',
      'pr.archive.text': 'Filmy z moich programów, rendery z 3ds Max z 2002 roku, mapy do Half-Life i moja strona z 2005 roku.',
      'hero.eyebrow': 'Staff Software Engineer',
      'hero.title': 'C++ i grafika czasu rzeczywistego',
      'hero.summary': 'Ponad 17 lat z C++, głównie wokół grafiki 3D czasu rzeczywistego: sterowniki GPU i WebGL w Samsungu, renderowanie map w TomTomie oraz wizualizacja, symulacja i narzędzia dla jazdy autonomicznej w AID (Audi), Argo AI i CARIAD. Ostatnio wiele z tego działa w przeglądarce dzięki WebAssembly.',
      'hero.where': 'Monachium, Niemcy',
      'hero.demos': 'Dema graficzne',
      'stats.cpp': 'lat z C++',
      'stats.graphics': 'grafika zawodowo od',
      'stats.ad': 'lat w jeździe autonomicznej',
      'stats.demos': 'dem działających w przeglądarce',
      'h.experience': 'Doświadczenie',
      'job.cariad2.meta': 'Monachium · od 2022',
      'job.cariad2.body':
        '<li>Wizualizacja i symulacja dla jazdy autonomicznej.</li>' +
        '<li>Zdalne renderowanie strumieniowane do przeglądarki przez WebRTC.</li>' +
        '<li>Przeglądarka i edytor map HD Lanelet2 w przeglądarce (Dear ImGui, Magnum, WebAssembly).</li>' +
        '<li>Edytor scenariuszy ASAM OpenSCENARIO DSL w Unity.</li>' +
        '<li>Implementacja i rozwój rozszerzenia VS Code do pracy ze scenariuszami symulacji zapisanymi w DSL.</li>',
      'job.argo.meta': 'Monachium · 2022',
      'job.argo.body':
        '<li>Wizualizacja diagnostyczna systemu jazdy autonomicznej w C++, Dear ImGui i Magnum.</li>' +
        '<li>Kierowanie jej przeniesieniem do przeglądarki z użyciem WebAssembly i WebRTC.</li>',
      'job.cariad1.meta': 'Monachium · 2020 – 2021',
      'job.cariad1.body':
        '<li>Transport i przechowywanie danych map HD dla systemów wspomagania kierowcy.</li>' +
        '<li>Warstwa transportowa oparta na Protocol Buffers i hybrydowy magazyn danych do szybkiego dostępu do mapy.</li>',
      'job.aid.meta': 'Monachium · 2019 – 2020',
      'job.aid.body':
        '<li>Model mapy w systemie jazdy autonomicznej: wersjonowana serializacja binarna.</li>' +
        '<li>Narzędzia do cech lokalizacyjnych i potok przetwarzania map.</li>',
      'job.tomtom.meta': 'Łódź · 2016 – 2019',
      'job.tomtom.body':
        '<li>Wieloplatformowe renderowanie map w C++ i OpenGL ES 3.0 na Androida, iOS i desktop.</li>' +
        '<li>Usługa w chmurze składająca kafelki map w locie.</li>',
      'job.samsung.meta': 'Łódź · 2013 – 2016',
      'job.samsung.body':
        '<li>OpenGL ES 3.x w symulatorze GPU i sterowniku trybu użytkownika.</li>' +
        '<li>Liczniki wydajności GPU.</li>' +
        '<li>Funkcje WebGL 2.0 w WebKit.</li>',
      'job.earlier.title': 'Wcześniej',
      'job.earlier.meta': 'Łódź · 2010 – 2013',
      'job.earlier.body':
        '<li>ACCESS Europe: lider zespołu, multimedia DLNA dla systemów infotainment w samochodach.</li>' +
        '<li>Fluid-Desk: narzędzia produkcyjne w C++ i .NET.</li>' +
        '<li>Comarch: komunikatory mobilne i automatyzacja testów.</li>',
      'h.skills': 'Umiejętności',
      'sk.lang': 'Języki',
      'sk.mt': 'Wielowątkowość',
      'sk.ood': 'Projektowanie obiektowe',
      'sk.gpu': 'Grafika i GPU',
      'sk.rt': 'Renderowanie czasu rzeczywistego',
      'sk.prof': 'Profilowanie i optymalizacja GPU',
      'sk.ui': 'UI i wizualizacja',
      'sk.web': 'Web i streaming',
      'sk.maps': 'Dane, mapy i scenariusze',
      'sk.tiles': 'Kafelki rastrowe i wektorowe',
      'sk.tools': 'Budowanie i narzędzia',
      'sk.vscode': 'Rozszerzenia VS Code',
      'sk.platforms': 'Platformy',
      'sk.browser': 'Przeglądarka',
      'h.projects': 'Projekty',
      'pr.demos.title': 'Dema graficzne w przeglądarce',
      'pr.demos.text': 'Grafika była moim hobby na długo przed tym, zanim stała się pracą. Efekty GPU z mojej pracy magisterskiej, programy OpenGL z 2006 roku, szachy z 2010 roku i raycaster, wszystko przeniesione do WebAssembly, więc działa właśnie tutaj.',
      'pr.ray.title': 'Raycaster',
      'pr.ray.text': 'Raycaster w stylu strzelanek z początku lat 90., napisany od zera w C++.',
      'pr.chess.text': 'Szachy z 2010 roku z moim własnym silnikiem i biblioteką animacji.',
      'pr.sandbox.text': 'Kod źródłowy C++ wszystkich dem, budowany na desktop i WebAssembly z CMake i vcpkg.',
      'pr.videos': 'Starsze projekty graficzne i symulacje na YouTube',
      'video.yHDxmXjkPzA': 'Głębia ostrości',
      'video.dIpI1zB4uWA': 'Kółko i krzyżyk 3D',
      'video.2GSG4ZeNZnM': 'Symulacja chmur',
      'video.L7lmUd2WyWg': 'Problem komiwojażera z siecią neuronową',
      'h.education': 'Wykształcenie',
      'edu.degree': 'Magister informatyki stosowanej · Uniwersytet Łódzki · 2009',
      'edu.thesis': 'Praca magisterska: <em>Programowanie procesora graficznego do zaawansowanych efektów wizualnych</em> (C++, OpenGL, nVidia Cg). Dema z niej <a href="demos/">działają w przeglądarce</a>.',
      'edu.hobbies': 'Poza klawiaturą: fotografia, demoscena, wydajność sprzętu i retro konsole przenośne.',
      'footer.source': 'Kod źródłowy dem',
    },
  };
  const SUPPORTED = ['en', 'pl'];
  const KEY = 'lang';

  const nodes = Array.from(document.querySelectorAll('[data-i18n]'));
  const original = new Map(nodes.map((n) => [n, n.innerHTML]));
  const meta = document.querySelector('meta[name="description"]');
  const originalMeta = { title: document.title, description: meta.content };

  function apply(lang) {
    // A page may add its own strings (window.PAGE_STRINGS, set before this script).
    const dict = Object.assign({}, STRINGS[lang], (window.PAGE_STRINGS || {})[lang]);
    for (const n of nodes) {
      const s = dict[n.dataset.i18n];
      n.innerHTML = s !== undefined ? s : original.get(n);
    }
    document.title = dict['meta.title'] || originalMeta.title;
    meta.content = dict['meta.description'] || originalMeta.description;
    document.documentElement.lang = lang;
    for (const b of document.querySelectorAll('.lang button')) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    }
  }

  function initial() {
    const q = new URLSearchParams(location.search).get('lang');
    if (SUPPORTED.includes(q)) return q;
    try {
      const saved = localStorage.getItem(KEY);
      if (SUPPORTED.includes(saved)) return saved;
    } catch (e) { /* storage blocked */ }
    const nav = (navigator.languages || [navigator.language || 'en'])
      .map((l) => l.slice(0, 2).toLowerCase());
    return nav.find((l) => SUPPORTED.includes(l)) || 'en';
  }

  for (const b of document.querySelectorAll('.lang button')) {
    b.addEventListener('click', () => {
      const lang = b.dataset.lang;
      try { localStorage.setItem(KEY, lang); } catch (e) { /* storage blocked */ }
      const url = new URL(location.href);
      url.searchParams.delete('lang');
      history.replaceState(null, '', url);
      apply(lang);
    });
  }

  apply(initial());
})();
