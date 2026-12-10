// The demos page: a gallery of cards, and a stage that runs one demo at a time with its controls beside it.
// A demo runs in an iframe (frame.html) and describes its own controls; this page draws them, shows which keys
// and gestures do what, and passes changes back. The address names the demo on the stage, #/msc_fresnel, or a
// group of the gallery to scroll to, #group-msc.
(() => {
  'use strict';

  const TEXT = {
    en: {
      title: 'Graphics demos',
      lead: 'Graphics programs of mine from 2006 until today, built for WebAssembly so they run right here in the ' +
        'browser. Pick one: its controls sit beside the picture and work with a mouse, a keyboard or a touch screen.',
      all: 'All demos',
      sourceAll: 'Source on GitHub',
      description: 'Graphics programs by Marek Kijo from 2006 to today, running in the browser through WebAssembly: ' +
        'GPU effects, OpenGL classics, a chess game and a raycaster.',
      source: 'Source code',
      video: 'Video of the original',
      how: 'How it works',
      footer: 'All demos are built from the sandbox repository on GitHub.',
      previous: 'Previous demo',
      next: 'Next demo',
      full: 'Full screen',
      controls: 'Controls',
      loading: 'Loading',
      starting: 'Starting',
      failed: 'The demo stopped.',
      noWebgl: 'This browser does not offer WebGL 2, which the demos need.',
      mouse: 'Mouse',
      touch: 'Touch',
      keyboard: 'Keyboard',
      boardNote: 'The lit keys work in this demo. Point at one to see what it does, or press it right here.',
      move: 'Move',
      look: 'Look around',
      'mouse.drag': 'drag',
      'mouse.drag2': 'drag with the right button',
      'mouse.drag3': 'drag with both buttons',
      'mouse.zoom': 'scroll',
      'mouse.tap': 'click',
      'touch.drag': 'drag with one finger',
      'touch.drag2': 'drag with two fingers',
      'touch.drag3': 'drag with three fingers',
      'touch.zoom': 'pinch',
      'touch.tap': 'tap',
      'touch.stick': 'thumb on the left half',
      'touch.look': 'drag on the right half',
      less: 'less',
      more: 'more',
    },
    pl: {
      title: 'Dema graficzne',
      lead: 'Moje programy graficzne od 2006 roku do dziś, zbudowane dla WebAssembly, więc działają od razu ' +
        'w przeglądarce. Wybierz jedno: sterowanie jest obok obrazu i działa myszą, klawiaturą albo dotykiem.',
      all: 'Wszystkie dema',
      sourceAll: 'Kod na GitHubie',
      description: 'Programy graficzne Marka Kijo od 2006 roku do dziś, działające w przeglądarce dzięki WebAssembly: ' +
        'efekty GPU, klasyki OpenGL, gra w szachy i raycaster.',
      source: 'Kod źródłowy',
      video: 'Film z oryginału',
      how: 'Jak to działa',
      footer: 'Wszystkie dema są budowane z repozytorium sandbox na GitHubie.',
      previous: 'Poprzednie demo',
      next: 'Następne demo',
      full: 'Pełny ekran',
      controls: 'Sterowanie',
      loading: 'Wczytywanie',
      starting: 'Uruchamianie',
      failed: 'Demo się zatrzymało.',
      noWebgl: 'Ta przeglądarka nie udostępnia WebGL 2, którego dema potrzebują.',
      mouse: 'Mysz',
      touch: 'Dotyk',
      keyboard: 'Klawiatura',
      boardNote: 'Podświetlone klawisze działają w tym demie. Wskaż klawisz, aby zobaczyć, co robi, albo naciśnij go tutaj.',
      move: 'Ruch',
      look: 'Rozglądanie się',
      'mouse.drag': 'przeciąganie',
      'mouse.drag2': 'przeciąganie prawym przyciskiem',
      'mouse.drag3': 'przeciąganie oboma przyciskami',
      'mouse.zoom': 'kółko',
      'mouse.tap': 'kliknięcie',
      'touch.drag': 'przeciąganie jednym palcem',
      'touch.drag2': 'przeciąganie dwoma palcami',
      'touch.drag3': 'przeciąganie trzema palcami',
      'touch.zoom': 'szczypanie',
      'touch.tap': 'dotknięcie',
      'touch.stick': 'kciuk na lewej połowie',
      'touch.look': 'przeciąganie po prawej połowie',
      less: 'mniej',
      more: 'więcej',
    },
  };

  // Small pictures for the legend. Drawn here, so they follow the text colour.
  const MOUSE = '<rect x="6" y="2.5" width="12" height="19" rx="6"/><path d="M6 10h12M12 2.5V10"/>';
  const ICONS = {
    'mouse.drag': `${MOUSE}<path d="M12 3a5.5 5.5 0 0 0-5.5 5.5V10H12z" fill="currentColor"/>`,
    'mouse.tap': `${MOUSE}<path d="M12 3a5.5 5.5 0 0 0-5.5 5.5V10H12z" fill="currentColor"/>`,
    'mouse.drag2': `${MOUSE}<path d="M12 3a5.5 5.5 0 0 1 5.5 5.5V10H12z" fill="currentColor"/>`,
    'mouse.drag3': `${MOUSE}<path d="M12 3a5.5 5.5 0 0 0-5.5 5.5V10h11V8.5A5.5 5.5 0 0 0 12 3z" fill="currentColor"/>`,
    'mouse.zoom': '<rect x="6" y="2.5" width="12" height="19" rx="6"/><rect x="10.6" y="5.5" width="2.8" height="6" rx="1.4" fill="currentColor"/>',
    'touch.drag': '<circle cx="12" cy="12" r="3.5" fill="currentColor"/><path d="M3 12h3M18 12h3M12 3v3M12 18v3"/>',
    'touch.drag2': '<circle cx="8" cy="13" r="3.2" fill="currentColor"/><circle cx="16" cy="11" r="3.2" fill="currentColor"/><path d="M4 5h16M17 2.5L20 5l-3 2.5M7 2.5L4 5l3 2.5"/>',
    'touch.drag3': '<circle cx="6" cy="13" r="2.8" fill="currentColor"/><circle cx="12" cy="11" r="2.8" fill="currentColor"/><circle cx="18" cy="13" r="2.8" fill="currentColor"/><path d="M4 5h16M17 2.5L20 5l-3 2.5M7 2.5L4 5l3 2.5"/>',
    'touch.zoom': '<circle cx="8" cy="16" r="3" fill="currentColor"/><circle cx="16" cy="8" r="3" fill="currentColor"/><path d="M3 21l2.5-2.5M21 3l-2.5 2.5M3 17v4h4M21 7V3h-4"/>',
    'touch.tap': '<circle cx="12" cy="12" r="3.2" fill="currentColor"/><circle cx="12" cy="12" r="8"/>',
    'touch.stick': '<circle cx="12" cy="12" r="9"/><circle cx="9.5" cy="10" r="3.6" fill="currentColor"/>',
    'touch.look': '<circle cx="12" cy="12" r="3.5" fill="currentColor"/><path d="M2.5 12h4M17.5 12h4M5 9.5L2.5 12 5 14.5M19 9.5l2.500 2.5-2.500 2.5"/>',
  };
  const icon = (name) => `<svg viewBox="0 0 24 24">${ICONS[name] || ''}</svg>`;
  const PLAY = '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.500z"/></svg>';

  // The keyboard as drawn in the panel, and how the names a demo uses for keys map to key codes.
  const BOARD = [
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='],
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', '\''],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/'],
    ['Space', null, '←', '↑', '↓', '→'],
  ];
  const CODES = {
    '-': 'Minus', '=': 'Equal', '[': 'BracketLeft', ']': 'BracketRight', ';': 'Semicolon', '\'': 'Quote',
    ',': 'Comma', '.': 'Period', '/': 'Slash', 'Space': 'Space', 'Enter': 'Enter', 'Esc': 'Escape',
    'Backspace': 'Backspace', '←': 'ArrowLeft', '→': 'ArrowRight', '↑': 'ArrowUp', '↓': 'ArrowDown',
  };
  const LEGACY_KEY_CODES = {
    Minus: 189, Equal: 187, BracketLeft: 219, BracketRight: 221, Semicolon: 186, Quote: 222, Comma: 188,
    Period: 190, Slash: 191, Space: 32, Enter: 13, Escape: 27, Backspace: 8, ArrowLeft: 37, ArrowUp: 38,
    ArrowRight: 39, ArrowDown: 40,
  };
  const codeOf = (name) => CODES[name] ||
    (/^[A-Z]$/.test(name) ? `Key${name}` : /^[0-9]$/.test(name) ? `Digit${name}` : name);
  const WALK_KEYS = ['W', 'A', 'S', 'D', '←', '↑', '↓', '→'];

  const $ = (id) => document.getElementById(id);
  // Builds an element. 'html' is used only with the pictures defined above, never with text from elsewhere.
  const h = (tag, attributes = {}, ...children) => {
    const element = document.createElement(tag);
    for (const [name, value] of Object.entries(attributes)) {
      if (value === false || value === null || value === undefined) continue;
      if (name === 'class') element.className = value;
      else if (name === 'text') element.textContent = value;
      else if (name === 'html') element.innerHTML = value;
      else if (name.startsWith('on')) element.addEventListener(name.slice(2), value);
      else element.setAttribute(name, value === true ? '' : value);
    }
    element.append(...children.flat().filter((child) => child !== null && child !== undefined && child !== false));
    return element;
  };

  const demos = DEMO_GROUPS.flatMap((group) => group.demos.map((demo) => ({ ...demo, group })));
  const supported = Object.keys(TEXT);
  let language = initialLanguage();
  let touch = matchMedia('(hover: none) and (pointer: coarse)').matches;
  let current = null;       // the demo on the stage
  let frame = null;         // its iframe
  let description = null;   // what it said about its controls
  let rows = [];            // one entry per control: how to show a value and whether it is visible
  let keyUses = new Map();  // key code -> what the key does, for the keyboard picture
  let lastState = null;     // the values it last reported
  let loadTimer = 0;

  const t = (key) => TEXT[language][key] ?? TEXT.en[key] ?? key;
  const pick = (value) => (typeof value === 'string' ? value : value[language] ?? value.en);
  const named = (name) => (language === 'pl' && CONTROL_NAMES_PL[name]) || name;

  function initialLanguage() {
    const asked = new URLSearchParams(location.search).get('lang');
    if (supported.includes(asked)) return asked;
    try {
      const saved = localStorage.getItem('lang');
      if (supported.includes(saved)) return saved;
    } catch (error) { /* storage blocked */ }
    const preferred = (navigator.languages || [navigator.language || 'en']).map((tag) => tag.slice(0, 2).toLowerCase());
    return preferred.find((tag) => supported.includes(tag)) || 'en';
  }

  // ---- Talking to the demo ----

  const send = (message) => { if (frame && frame.contentWindow) frame.contentWindow.postMessage(message, location.origin); };

  function sendKey(name, down) {
    const code = codeOf(name);
    const key = code.startsWith('Key') ? name.toLowerCase() : code === 'Space' ? ' ' : code.startsWith('Arrow') ? code : name;
    const keyCode = LEGACY_KEY_CODES[code] || (name.length === 1 ? name.toUpperCase().charCodeAt(0) : 0);
    send({ type: 'key', code, key, keyCode, down });
  }

  // A key drawn on the page: pressing it is the same as pressing the key.
  function holdable(element, name) {
    let held = false;
    const release = () => { if (held) { held = false; sendKey(name, false); } };
    element.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      held = true;
      sendKey(name, true);
      try { element.setPointerCapture(event.pointerId); } catch (error) { /* the pointer is already gone */ }
    });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) element.addEventListener(type, release);
    element.addEventListener('contextmenu', (event) => event.preventDefault());
    return element;
  }
  const keyCap = (name, title) => holdable(h('kbd', { text: name, title, 'data-code': codeOf(name) }), name);

  window.addEventListener('message', (event) => {
    if (!frame || event.source !== frame.contentWindow || event.origin !== location.origin || !event.data) return;
    const message = event.data;
    if (message.type === 'progress') {
      showProgress(message.text);
    } else if (message.type === 'describe') {
      description = JSON.parse(message.json);
      buildPanel();
      finishLoading();
    } else if (message.type === 'state') {
      applyState(JSON.parse(message.json));
    } else if (message.type === 'key') {
      for (const key of document.querySelectorAll(`[data-code="${CSS.escape(message.code)}"]`)) {
        key.classList.toggle('down', message.down);
      }
    } else if (message.type === 'used') {
      setTouch(message.pointer === 'touch');
      $('hint').classList.add('gone');
    } else if (message.type === 'error') {
      fail(message.text);
    }
  });

  // Keys pressed while this page, not the demo, has the focus still belong to the demo.
  for (const type of ['keydown', 'keyup']) {
    window.addEventListener(type, (event) => {
      if (!current || event.metaKey || event.ctrlKey || event.altKey) return;
      const focused = document.activeElement;
      if (focused && /^(INPUT|SELECT|TEXTAREA)$/.test(focused.tagName)) return;
      if (description ? !keyUses.has(event.code) : /^(Tab|F\d+)$/.test(event.code)) return;
      if (event.code === 'Space' || event.code === 'Enter') {
        if (focused && /^(BUTTON|A)$/.test(focused.tagName)) return;
      }
      event.preventDefault();
      send({ type: 'key', code: event.code, key: event.key, keyCode: event.keyCode, down: type === 'keydown' });
    });
  }

  // ---- The panel ----

  function decimals(control) {
    if (control.integer) return 0;
    const span = control.max - control.min;
    return span >= 100 ? 0 : span >= 10 ? 1 : 2;
  }

  function buildControl(control, index) {
    const label = named(control.label);
    const set = (value) => send({ type: 'set', index, value });
    const caps = control.keys.map((name) => keyCap(name, label));
    const row = { element: null, show: () => {} };

    if (control.kind === 'range') {
      const digits = decimals(control);
      const output = h('output');
      const slider = h('input', {
        type: 'range', min: control.min, max: control.max, 'aria-label': label,
        step: control.integer ? 1 : (control.max - control.min) / 500,
        oninput: () => { set(Number(slider.value)); paint(Number(slider.value)); },
        onchange: () => slider.blur(),
      });
      const paint = (value) => {
        output.textContent = value.toFixed(digits);
        slider.style.setProperty('--fill', `${(100 * (value - control.min)) / (control.max - control.min)}%`);
      };
      row.show = (value) => { if (!slider.matches(':active')) slider.value = value; paint(value); };
      row.element = h('div', { class: 'control' },
        h('div', { class: 'control-head' }, h('span', { class: 'name', text: label }), output),
        h('div', { class: 'control-row' }, caps[0], slider, caps[1]));
    } else if (control.kind === 'toggle') {
      const box = h('input', { type: 'checkbox', 'aria-label': label, onchange: () => { set(box.checked ? 1 : 0); box.blur(); } });
      row.show = (value) => { box.checked = value !== 0; };
      row.element = h('div', { class: 'control' },
        h('div', { class: 'control-head' }, h('span', { class: 'name', text: label }), caps,
          h('span', { class: 'switch' }, box, h('i'))));
    } else if (control.kind === 'choice') {
      let widget;
      let output = null;
      if (control.options.length <= 4) {
        const buttons = control.options.map((option, value) => h('button', {
          type: 'button', text: named(option), 'aria-pressed': 'false',
          onclick: (event) => { set(value); event.currentTarget.blur(); },
        }));
        widget = h('div', { class: 'options', role: 'group', 'aria-label': label }, buttons);
        row.show = (value) => buttons.forEach((button, at) => button.setAttribute('aria-pressed', String(at === value)));
      } else {
        // Too many for buttons: a slider with a stop for each option, and the option's name as the value.
        output = h('output');
        const slider = h('input', {
          type: 'range', min: 0, max: control.options.length - 1, step: 1, 'aria-label': label,
          oninput: () => { set(Number(slider.value)); paint(Number(slider.value)); },
          onchange: () => slider.blur(),
        });
        const paint = (value) => {
          output.textContent = named(control.options[value] ?? '');
          slider.style.setProperty('--fill', `${(100 * value) / (control.options.length - 1)}%`);
        };
        widget = slider;
        row.show = (value) => { if (!slider.matches(':active')) slider.value = value; paint(value); };
      }
      // Buttons need the whole width for their names, so their keys go up beside the label.
      const beside = caps.length === 2 && output;
      row.element = h('div', { class: 'control' },
        h('div', { class: 'control-head' }, h('span', { class: 'name', text: label }), !beside && caps, output),
        h('div', { class: 'control-row' }, beside && caps[0], widget, beside && caps[1]));
    } else {
      const button = h('button', {
        type: 'button', class: 'action',
        onclick: (event) => { send({ type: 'trigger', index }); event.currentTarget.blur(); },
      }, h('span', { text: label }));
      // The key is part of the button here, so it is only a picture of the key.
      if (control.keys.length) button.append(h('kbd', { text: control.keys[0], 'data-code': codeOf(control.keys[0]) }));
      row.element = h('div', { class: 'control' }, button);
    }
    row.element.addEventListener('pointerenter', () => lightKeys(control.keys, true));
    row.element.addEventListener('pointerleave', () => lightKeys(control.keys, false));
    return row;
  }

  function lightKeys(names, on) {
    for (const name of names) {
      const key = document.querySelector(`.board [data-code="${CSS.escape(codeOf(name))}"]`);
      if (key) key.classList.toggle('hot', on);
    }
  }

  // The rows of the legend for the device in use: what to do, and what it does.
  function pointerRows() {
    const kind = touch ? 'touch' : 'mouse';
    const out = [];
    for (const entry of description ? description.pointer : []) {
      const label = named(entry.label);
      if (entry.input === 'walk') {
        if (touch) {
          out.push({ icon: 'touch.stick', label: t('move'), how: t('touch.stick') });
          out.push({ icon: 'touch.look', label: t('look'), how: t('touch.look') });
        } else {
          out.push({ keys: ['W', 'A', 'S', 'D'], label: t('move'), how: '← ↑ ↓ →' });
          out.push({ icon: 'mouse.drag', label: t('look'), how: t('mouse.drag') });
        }
      } else if (entry.input === 'keys') {
        if (!touch) out.push({ keys: entry.keys, label });
      } else {
        const name = `${kind}.${entry.input}`;
        out.push({ icon: name, label, how: t(name) });
      }
    }
    return out;
  }

  function buildLegend() {
    const list = pointerRows();
    const legend = $('legend');
    const hint = $('hint');
    legend.replaceChildren();
    hint.replaceChildren();
    if (!list.length) return;
    legend.append(
      h('h2', { text: t(touch ? 'touch' : 'mouse') }),
      h('ul', { class: 'legend' }, list.map((entry) => h('li', {},
        entry.icon ? h('span', { html: icon(entry.icon) }) : h('span', { class: 'keys' }, entry.keys.map((name) => keyCap(name, entry.label))),
        h('span', { text: entry.label }),
        entry.how && h('span', { class: 'how', text: entry.how })))));

    hint.replaceChildren(...list.filter((entry) => entry.icon).slice(0, 3).map((entry) =>
      h('span', {}, h('span', { html: icon(entry.icon) }), `${entry.label}: ${entry.how}`)));
  }

  function buildBoard() {
    const holder = $('keyboard');
    holder.replaceChildren();
    keyUses = new Map();
    if (!description) return;
    const use = (name, text) => {
      const code = codeOf(name);
      keyUses.set(code, keyUses.has(code) ? `${keyUses.get(code)}, ${text}` : text);
    };
    for (const control of description.controls) {
      const label = named(control.label);
      const pair = control.keys.length === 2 && control.kind !== 'action';
      control.keys.forEach((name, at) => use(name, pair ? `${label} (${t(at === 0 ? 'less' : 'more')})` : label));
    }
    for (const entry of description.pointer) {
      if (entry.input === 'walk') WALK_KEYS.forEach((name) => use(name, t('move')));
      for (const name of entry.keys) use(name, named(entry.label));
    }
    if (!keyUses.size) return;

    const note = h('p', { class: 'board-note', text: t('boardNote') });
    const board = h('div', { class: 'board' }, BOARD.map((names) => h('div', { class: 'row' }, names.map((name) => {
      if (name === null) return h('span', { class: 'gap' });
      const code = codeOf(name);
      const uses = keyUses.get(code);
      const key = h('span', { class: `key${name === 'Space' ? ' wide' : ''}${uses ? ' used' : ''}`, text: name === 'Space' ? '' : name, 'data-code': code });
      if (!uses) return key;
      key.addEventListener('pointerenter', () => note.replaceChildren(h('b', { text: name }), ` ${uses}`));
      key.addEventListener('pointerleave', () => { note.textContent = t('boardNote'); });
      return holdable(key, name);
    }))));
    holder.append(h('h2', { text: t('keyboard') }), board, note);
  }

  function buildPanel() {
    const holder = $('controls');
    holder.replaceChildren();
    rows = description ? description.controls.map(buildControl) : [];
    holder.append(...rows.map((row) => row.element));
    buildLegend();
    buildBoard();
  }

  function applyState(state) {
    lastState = state;
    rows.forEach((row, index) => {
      row.element.hidden = !state.visible[index];
      row.show(state.values[index]);
    });
  }

  // ---- Loading ----

  function showProgress(text) {
    const match = /\((\d+(?:\.\d+)?)\/(\d+)\)/.exec(text || '');
    $('loading-bar').style.width = match ? `${(100 * Number(match[1])) / Number(match[2])}%` : text ? '8%' : '100%';
    $('loading-text').textContent = t(match || text ? 'loading' : 'starting');
    // A demo that does not describe its controls is ready once nothing is left to load.
    if (!text) loadTimer = setTimeout(finishLoading, 1200);
  }

  function finishLoading() {
    clearTimeout(loadTimer);
    $('loading').classList.add('done');
  }

  function fail(text) {
    clearTimeout(loadTimer);
    const loading = $('loading');
    loading.classList.remove('done');
    loading.classList.add('failed');
    $('loading-text').textContent = `${t('failed')} ${text || ''}`;
  }

  // ---- The stage ----

  function open(demo) {
    close();
    current = demo;
    document.body.classList.add('playing');
    $('stage').hidden = false;
    const loading = $('loading');
    loading.className = 'loading';
    loading.style.backgroundImage = `url("shots/${demo.name}.jpg")`;
    $('loading-bar').style.width = '0';
    $('loading-text').textContent = t('loading');
    $('hint').className = 'hint';
    showTexts();
    buildPanel();

    if (!document.createElement('canvas').getContext('webgl2')) {
      fail(t('noWebgl'));
    } else {
      frame = h('iframe', { src: `frame.html?d=${demo.name}`, title: pick(demo.title), allow: 'fullscreen; gamepad', allowfullscreen: true });
      $('screen').prepend(frame);
    }
    for (const link of document.querySelectorAll('[data-demo]')) {
      link.classList.toggle('current', link.dataset.demo === demo.name);
    }
    const thumb = document.querySelector(`.strip [data-demo="${demo.name}"]`);
    if (thumb) $('strip').scrollLeft = thumb.offsetLeft - ($('strip').clientWidth - thumb.clientWidth) / 2;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function close() {
    clearTimeout(loadTimer);
    if (frame) frame.remove();
    frame = null;
    current = null;
    description = null;
    lastState = null;
    rows = [];
    keyUses = new Map();
  }

  function showTexts() {
    document.documentElement.lang = language;
    for (const element of document.querySelectorAll('[data-text]')) element.textContent = t(element.dataset.text);
    for (const button of document.querySelectorAll('.lang button')) {
      button.setAttribute('aria-pressed', String(button.dataset.lang === language));
    }
    for (const [id, key] of [['previous', 'previous'], ['next', 'next'], ['toggle-full', 'full'], ['toggle-panel', 'controls']]) {
      $(id).title = t(key);
      $(id).setAttribute('aria-label', t(key));
    }
    document.querySelector('meta[name="description"]').content = t('description');
    document.title = `${current ? `${pick(current.title)} · ` : ''}${t('title')} · Marek Kijo`;
    if (!current) return;
    const at = demos.indexOf(current);
    $('demo-title').textContent = pick(current.title);
    $('demo-group').textContent = pick(current.group.title);
    $('demo-text').textContent = pick(current.text);
    $('demo-how').hidden = !current.about;
    $('demo-about').textContent = current.about ? pick(current.about) : '';
    $('demo-source').href = current.group.source;
    const video = current.video || current.group.video;
    $('demo-video').hidden = !video;
    if (video) $('demo-video').href = video;
    $('position').textContent = `${at + 1} / ${demos.length}`;
    $('previous').href = `#/${demos[(at + demos.length - 1) % demos.length].name}`;
    $('next').href = `#/${demos[(at + 1) % demos.length].name}`;
  }

  function shot(demo) {
    const image = h('img', { src: `shots/${demo.name}.jpg`, alt: '', loading: 'lazy' });
    image.addEventListener('error', () => image.remove());
    return image;
  }

  function buildGallery() {
    $('gallery').replaceChildren(...DEMO_GROUPS.map((group) => h('section', { class: `group${group.demos.length === 1 ? ' single' : ''}`, id: `group-${group.id}` },
      h('h2', { text: pick(group.title) }),
      h('p', { class: 'intro', text: pick(group.intro) }),
      h('div', { class: 'cards' }, group.demos.map((demo) => h('a', { class: 'card', href: `#/${demo.name}`, 'data-demo': demo.name },
        h('span', { class: 'shot' }, shot(demo), h('span', { class: 'play', html: PLAY })),
        h('div', { class: 'body' }, h('h3', { text: pick(demo.title) }), h('p', { text: pick(demo.text) }))))))));
    $('strip').replaceChildren(...demos.map((demo) => h('a', { href: `#/${demo.name}`, 'data-demo': demo.name },
      h('span', { class: 'shot' }, shot(demo)), h('span', { text: pick(demo.title) }))));
    for (const link of document.querySelectorAll('[data-demo]')) {
      link.classList.toggle('current', Boolean(current) && link.dataset.demo === current.name);
    }
  }

  function route() {
    const name = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    const demo = demos.find((candidate) => candidate.name === name);
    if (demo === current) return;
    setFull(false);
    if (demo) {
      open(demo);
    } else {
      close();
      $('stage').hidden = true;
      document.body.classList.remove('playing');
      showTexts();
      for (const link of document.querySelectorAll('[data-demo]')) link.classList.remove('current');
      // The address can also name a group of the gallery, as in #group-msc.
      const group = /^group-\w+$/.test(name) && document.getElementById(name);
      if (group) group.scrollIntoView();
    }
  }

  // ---- Full screen ----

  // Phones without the full screen interface get the next best thing: the stage over the whole page.
  const body = $('stage-body');
  const isFull = () => body.classList.contains('full');
  function setFull(on) {
    if (on === isFull()) return;
    body.classList.toggle('full', on);
    body.classList.remove('panel-open');
    document.body.classList.toggle('locked', on);
    if (on && body.requestFullscreen) {
      body.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
    } else if (!on && document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  }
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) setFull(false); });
  $('toggle-full').addEventListener('click', (event) => { setFull(!isFull()); event.currentTarget.blur(); });
  $('toggle-panel').addEventListener('click', (event) => { body.classList.toggle('panel-open'); event.currentTarget.blur(); });
  window.addEventListener('keydown', (event) => { if (event.code === 'Escape' && isFull()) setFull(false); });

  // ---- Mouse or finger ----

  function setTouch(on) {
    if (on === touch) return;
    touch = on;
    document.body.classList.toggle('touch', touch);
    if (description) buildLegend();
  }
  window.addEventListener('pointerdown', (event) => setTouch(event.pointerType === 'touch'), true);
  document.body.classList.toggle('touch', touch);

  for (const button of document.querySelectorAll('.lang button')) {
    button.addEventListener('click', () => {
      language = button.dataset.lang;
      try { localStorage.setItem('lang', language); } catch (error) { /* storage blocked */ }
      const url = new URL(location.href);
      url.searchParams.delete('lang');
      history.replaceState(null, '', url);
      showTexts();
      buildGallery();
      if (current) {
        buildPanel();
        if (lastState) applyState(lastState);
      }
    });
  }

  window.addEventListener('hashchange', route);
  showTexts();
  buildGallery();
  route();
})();
