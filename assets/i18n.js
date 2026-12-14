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
      'hero.summary': 'Ponad 20 lat programowania, z czego około 18 zawodowo, głównie C++ wokół grafiki 3D czasu rzeczywistego: sterowniki GPU i WebGL w Samsungu, renderowanie map w TomTomie oraz wizualizacja, symulacja i narzędzia dla jazdy autonomicznej w AID (Audi), Argo AI i CARIAD. Ostatnio wiele z tego działa w przeglądarce dzięki WebAssembly, a po godzinach tworzę <a href="7zip-mac/">7-Zip dla macOS</a>, natywną aplikację open source na Maca. Łatwo przechodzę między domenami i technologiami, samodzielnie prowadzę projekty od prototypu do narzędzia używanego na co dzień, automatyzuję powtarzalną pracę i dbam o jakość oraz wygodę użycia.',
      'hero.where': 'Monachium, Niemcy',
      'hero.demos': 'Dema graficzne',
      'hero.cv': 'Pobierz CV (PDF)',
      'hero.cvnote': 'CV udostępniam wyłącznie na potrzeby rekrutacji.',
      'stats.cpp': 'lat programowania',
      'stats.graphics': 'grafika zawodowo od',
      'stats.ad': 'lat w jeździe autonomicznej',
      'stats.demos': 'dem działających w przeglądarce',
      'h.experience': 'Doświadczenie',
      'job.cariad2.meta': 'Monachium · paź 2023 – obecnie',
      'job.cariad2.body':
        '<li>Wizualizacja i symulacja dla jazdy autonomicznej.</li>' +
        '<li>Zdalne renderowanie strumieniowane do przeglądarki przez WebRTC.</li>' +
        '<li>Przeglądarka i edytor map HD Lanelet2 w przeglądarce (Dear ImGui, Magnum, WebAssembly).</li>' +
        '<li>Edytor scenariuszy ASAM OpenSCENARIO DSL w Unity.</li>' +
        '<li>Implementacja i rozwój rozszerzenia VS Code do pracy ze scenariuszami symulacji zapisanymi w DSL.</li>',
      'job.cariad2.more': '<p class="lead">Projekty wizualizacji i symulacji dla rozwoju pojazdów autonomicznych.</p><ul><li>Prototyp systemu zdalnego renderowania: renderowanie po stronie serwera z kodowaniem klatek w FFmpeg, strumieniowanie do klientów przez WebRTC i przekazywanie sterowania w czasie rzeczywistym.</li><li>Projekt i implementacja lekkiej przeglądarki i edytora map HD w formacie Lanelet2 (Dear ImGui, Magnum, WebAssembly/Emscripten), działających w przeglądarce.</li><li>Wizualny edytor scenariuszy symulacji w ASAM OpenSCENARIO DSL z podglądem sceny 3D na żywo i wizualizacją odtwarzania symulacji, zbudowany w Unity i C#.</li><li>Rozszerzenie VS Code do pracy ze scenariuszami symulacji zapisanymi w DSL.</li></ul>',
      'job.argo.meta': 'Monachium · sty 2022 – paź 2023',
      'job.argo.body':
        '<li>Wizualizacja diagnostyczna systemu jazdy autonomicznej w C++, Dear ImGui i Magnum.</li>' +
        '<li>Kierowanie jej przeniesieniem do przeglądarki z użyciem WebAssembly i WebRTC.</li>',
      'job.argo.more': '<p class="lead">Wewnętrzne narzędzia wizualizacji do diagnostyki i rozwoju systemu jazdy autonomicznej (przeniesione do CARIAD w paź 2023).</p><ul><li>Rozbudowa wizualizacji diagnostycznej: wykryte obiekty, stan pojazdu i parametry czujników (Dear ImGui, C++17, OpenGL/Magnum, Bazel).</li><li>Kierowanie przeniesieniem systemu wizualizacji do przeglądarki z użyciem WebAssembly (Emscripten) i WebRTC: strumieniowanie danych z czujników i predykcji w czasie rzeczywistym, w piaskownicy przeglądarki.</li></ul>',
      'job.cariad1.meta': 'Monachium · wrz 2020 – gru 2021',
      'job.cariad1.body':
        '<li>Transport i przechowywanie danych map HD dla systemów wspomagania kierowcy.</li>' +
        '<li>Warstwa transportowa oparta na Protocol Buffers i hybrydowy magazyn danych do szybkiego dostępu do mapy.</li>',
      'job.cariad1.more': '<p class="lead">Główny zespół odpowiedzialny za transport danych map HD, fuzję danych z czujników i przechowywanie danych dla systemów ADAS.</p><ul><li>Projekt warstwy transportu danych opartej na wewnętrznym protokole Protocol Buffers.</li><li>Hybrydowy magazyn danych łączący bazy danych z natywnymi strukturami danych dla szybkiego dostępu do mapy; utrzymanie komponentów w C++ i Pythonie z testami GoogleTest.</li></ul>',
      'job.aid.meta': 'Monachium · lip 2019 – cze 2020',
      'job.aid.body':
        '<li>Model mapy w systemie jazdy autonomicznej: wersjonowana serializacja binarna.</li>' +
        '<li>Narzędzia do cech lokalizacyjnych i potok przetwarzania map.</li>',
      'job.aid.more': '<p class="lead">Zespół Autonomous Map Subsystem: własny model mapy dla wewnętrznego systemu jazdy autonomicznej.</p><ul><li>Serializacja binarna modelu mapy z wersjonowaniem i walidacją typów.</li><li>Narzędzia do przetwarzania cech lokalizacyjnych: klasteryzacja, wskaźniki KPI, eksport do formatów wymiany i zarządzanie danymi lokalizacyjnymi.</li><li>Udział w narzędziach potoku map (kompilatory, walidatory, automatyzacja wydań), bibliotekach C++14/Python do próbkowania i edycji map oraz generowaniu sztucznych map do testów.</li></ul>',
      'job.tomtom.meta': 'Łódź / zdalnie · sie 2016 – cze 2019',
      'job.tomtom.body':
        '<li>Wieloplatformowe renderowanie map w C++ i OpenGL ES 3.0 na Androida, iOS i desktop.</li>' +
        '<li>Usługa w chmurze składająca kafelki map w locie.</li>' +
        '<li>Projekt renderowania zdobył później <a href="https://www.tiobe.com/news/item/qa-award-2021-q4/">nagrodę jakości oprogramowania TIOBE</a> dla projektów średniej wielkości (Q4 2021).</li>',
      'job.tomtom.more': '<p class="lead">Projekt wysokiej jakości renderowania map (nagroda TIOBE dla najlepszego projektu średniej wielkości, Q4 2021) i dostarczanie map z chmury.</p><ul><li>Wieloplatformowe renderowanie w C++11 z Boost i OpenGL ES 3.0; aplikacje klienckie na Androida, iOS i desktop (Qt); testy GoogleTest.</li><li>Wydajna usługa w chmurze (C++) dostarczająca kafelki map: dynamiczne style dzień/noc, zdjęcia satelitarne, ruch drogowy na żywo i składanie kafelków rastrowych i wektorowych w locie przez HTTP.</li></ul>',
      'job.samsung.meta': 'Łódź · wrz 2013 – lip 2016',
      'job.samsung.body':
        '<li>OpenGL ES 3.x w symulatorze GPU i sterowniku trybu użytkownika.</li>' +
        '<li>Liczniki wydajności GPU.</li>' +
        '<li>Funkcje WebGL 2.0 w WebKit.</li>',
      'job.samsung.more': '<p class="lead">Funkcjonalny symulator GPU, sterownik OpenGL trybu użytkownika i rozwój silnika WebKit.</p><ul><li>Implementacja i poprawki funkcji OpenGL ES 3.x w symulatorze i sterowniku na podstawie testów zgodności; liczniki wydajności GPU i symulacja sprzętowej kompresji obrazów.</li><li>Funkcje WebGL 2.0 w WebKit; profilowanie i optymalizacja pamięci i wydajności renderowania.</li><li>Demo webowe oparte na czujnikach orientacji: serwer WebSocket (POSIX/Android NDK), usługa rozgłaszająca dane z Android Sensor API i wizualizacja telefonu w WebGL.</li></ul>',
      'job.earlier.title': 'Wcześniej',
      'job.earlier.meta': 'Łódź · 2010 – 2013',
      'job.earlier.body':
        '<li>ACCESS Europe: lider zespołu, multimedia DLNA dla systemów infotainment w samochodach.</li>' +
        '<li>Fluid-Desk: narzędzia produkcyjne w C++ i .NET.</li>' +
        '<li>Comarch: komunikatory mobilne i automatyzacja testów.</li>',
      'job.earlier.more': '<div class="role"><h4>Senior Software Engineer / Team Leader · ACCESS Europe (przez Abastra)<span class="dates">cze 2012 – sie 2013</span></h4><p>Wieloplatformowe rozwiązanie multimedialne DLNA dla systemów infotainment w samochodach: wrappery JNI/NDK (Android), przykładowe aplikacje w Objective-C (iOS), warstwy przenośności w C/POSIX (Linux/Windows), wrappery API DLNA w C++/C# (Windows).</p></div><div class="role"><h4>Senior Software Developer · Fluid-Desk<span class="dates">lis 2011 – maj 2012</span></h4><p>Narzędzia produkcyjne w C++/.NET dla maszyn do obróbki blachy Salvagnini: śledzenie podzespołów, parametryzacja, optymalizacja rozkładu arkuszy i konfigurowalne raporty poprodukcyjne (CSV/XML).</p></div><div class="role"><h4>Software Developer / Tester · Comarch<span class="dates">maj 2010 – wrz 2011</span></h4><p>Dostosowanie testów automatycznych dla urządzeń Nokia; mobilny komunikator XMPP; warsztaty techniczne na lokalnych uczelniach.</p></div>',
      'job.more': 'Szczegóły',
      'h.skills': 'Umiejętności',
      'sk.lang': 'Języki programowania',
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
      'sk.ai': 'Programowanie wspomagane AI',
      'sk.rust': 'Rust (podstawy)',
      'sk.platforms': 'Platformy',
      'sk.browser': 'Przeglądarka',
      'sk.spoken': 'Języki',
      'sk.polish': 'polski (ojczysty)',
      'sk.english': 'angielski (swobodny w pracy)',
      'sk.german': 'niemiecki (podstawowy)',
      'h.projects': 'Projekty',
      'zip.tag': 'Open source · aplikacja na macOS · beta',
      'zip.text': 'Menedżer plików 7-Zip w natywnej wersji na Maca. Kliknij dwukrotnie archiwum i zajrzyj do środka, zanim cokolwiek rozpakujesz: przeglądaj je jak folder, podglądaj spacją (Quick Look), przeciągaj pliki do i z Findera, edytuj plik w dowolnej aplikacji, a ⌘S zapisze go z powrotem do archiwum. Znane okna dialogowe 7-Zip, menu 7-Zip w Finderze, sumy kontrolne i wszystkie formaty, które czyta silnik 7-Zip.',
      'zip.note': 'Niezależny, nieoficjalny projekt: całą pracę na archiwach wykonuje silnik 7-Zip autorstwa Igora Pavlova.',
      'zip.engine': 'silnik 7-Zip',
      'zip.universal': 'Apple silicon + Intel',
      'zip.download': 'Pobierz betę',
      'zip.more': 'Strona projektu',
      'pr.demos.title': 'Dema graficzne w przeglądarce',
      'pr.demos.text': 'Grafika była moim hobby na długo przed tym, zanim stała się pracą. Wszystko tutaj to C++ zbudowany dla WebAssembly, więc działa na tej stronie: efekty GPU z mojej pracy magisterskiej, programy OpenGL z 2006 roku, szachy z 2010 roku, raycaster i nowsze eksperymenty.',
      'pr.all': 'Wszystkie dema',
      'pr.source': 'Kod źródłowy',
      'pr.videos': 'Nagrania oryginalnych programów',
      'h.education': 'Wykształcenie',
      'edu.degree': 'Magister informatyki stosowanej · Uniwersytet Łódzki · 2009',
      'edu.thesis': 'Praca magisterska: <em>Programowanie procesora graficznego w celu uzyskania zaawansowanych efektów wizualnych</em> (C++, OpenGL, nVidia Cg). Dema z niej <a href="demos/">działają w przeglądarce</a>.',
      'edu.hobbies': 'Poza klawiaturą: fotografia, demoscena, wydajność sprzętu i retro konsole przenośne.',
      'footer.source': 'Kod źródłowy dem',
      'footer.cv': 'CV (PDF)',
      'footer.legal': 'Dane osobowe na tej stronie i w CV (PDF) udostępniam wyłącznie w celach rekrutacyjnych, zgodnie z rozporządzeniem (UE) 2016/679 (RODO). Proszę nie rozpowszechniać ich ani nie przechowywać po zakończeniu rekrutacji bez mojej zgody.',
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
    if (window.renderProjects) window.renderProjects(lang);
    for (const a of document.querySelectorAll('a[data-cv-pdf]')) {
      a.href = lang === 'pl' ? 'assets/Marek_Kijo_CV_PL.pdf' : 'assets/Marek_Kijo_CV.pdf';
    }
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
