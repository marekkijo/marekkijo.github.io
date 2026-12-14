// Page view statistics through GoatCounter (https://marekkijo.goatcounter.com), shared by every page.
// Only the published site counts: local copies, previews and the CV PDF build do not.
// A page whose script tag has data-hash-routes counts each #/name route as a page of its own,
// as the demos page does with /demos/#/name. Pages inside frames are not counted.
(() => {
  if (location.hostname !== 'marekkijo.github.io' || window.top !== window) return;

  const tag = document.currentScript;
  const hashRoutes = tag && tag.hasAttribute('data-hash-routes');
  let last = '';

  // The demos page: the gallery counts as the page itself, an open demo as /demos/#/name.
  function countRoute() {
    const name = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    const demo = /^[\w-]+$/.test(name) && !name.startsWith('group-') ? name : '';
    const path = demo ? `${location.pathname}#/${demo}` : '';
    const key = path || 'gallery';
    if (key === last) return;
    last = key;
    // The page sets its title for the route after the hash changes, so count a moment later.
    setTimeout(() => {
      const options = { title: document.title };
      if (path) options.path = path;
      window.goatcounter.count(options);
    }, 0);
  }

  if (hashRoutes) window.goatcounter = { no_onload: true };

  const script = document.createElement('script');
  script.async = true;
  // A copy of GoatCounter's count.js on this site: browser tracking protection blocks gc.zgo.at.
  script.src = new URL('gc.js', tag ? tag.src : location.href).href;
  script.dataset.goatcounter = 'https://marekkijo.goatcounter.com/count';
  if (hashRoutes) {
    script.addEventListener('load', () => {
      countRoute();
      window.addEventListener('hashchange', countRoute);
    });
  }
  document.head.appendChild(script);
})();
