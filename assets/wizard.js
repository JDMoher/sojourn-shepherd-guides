// The Wizard dresses for the season. A page can also choose his clothes with data-wear. Outfits: _tools/wizards.py.
(() => {
  const now = new Date(), day = (now.getMonth() + 1) * 100 + now.getDate();
  const season = [['new-year', 1230, 1231], ['new-year', 101, 106], ['spring', 320, 430], ['summer', 621, 831], ['halloween', 1015, 1031], ['winter', 1201, 1229]].find(([, a, b]) => day >= a && day <= b);
  const base = document.currentScript.src.replace(/wizard\.js.*$/, 'wizards/');
  document.querySelectorAll('.wz').forEach((old) => {
    const wear = old.closest('[data-wear]')?.dataset.wear || (season && season[0]);
    if (!wear || wear === 'classic') return;
    fetch(`${base}${wear}.svg`).then((r) => r.ok ? r.text() : '').then((text) => {
      const svg = text && new DOMParser().parseFromString(text, 'image/svg+xml').documentElement;
      if (svg && svg.nodeName === 'svg') old.replaceWith(document.importNode(svg, true));
    }).catch(() => { /* he keeps his usual hat */ });
  });
})();
