// The traveler on the home page's map. Each guide is a stop, 24 points apart on the route.
(() => {
  const root = document.documentElement, motion = document.getElementById('motion');
  const less = matchMedia('(prefers-reduced-motion: reduce)');
  const save = (v) => { try { localStorage.setItem('still', v); } catch (e) { /* private window: the choice lasts for this page only */ } };
  const still = () => less.matches || root.classList.contains('still');
  const showMotion = () => { motion.textContent = root.classList.contains('still') ? 'Play motion' : 'Pause motion'; };
  motion.hidden = less.matches;
  showMotion();

  const map = document.getElementById('map');
  const walker = document.getElementById('walker'), card = document.getElementById('card');
  const pins = [...document.querySelectorAll('.pin')], scroller = map.parentElement;
  const route = [[520,590],[525,586],[529,581],[533,576],[537,571],[541,564],[545,558],[549,551],[553,544],[557,537],[561,529],[566,522],[571,514],[577,506],[583,498],[590,490],[597,483],[605,475],[614,468],[624,461],[635,454],[647,447],[660,441],[674,435],[690,430],[705,426],[720,424],[732,424],[744,426],[754,429],[764,433],[772,439],[780,445],[787,453],[794,461],[800,469],[806,478],[812,487],[818,496],[824,505],[830,513],[836,521],[843,528],[851,534],[859,539],[868,543],[877,545],[888,546],[900,545],[912,543],[923,540],[933,536],[943,532],[951,527],[959,521],[967,515],[974,509],[980,502],[986,494],[992,487],[998,479],[1004,471],[1010,462],[1015,453],[1021,445],[1028,436],[1034,427],[1041,418],[1049,409],[1057,400],[1065,392],[1075,383],[1085,375],[1100,377],[1113,379],[1126,378],[1138,377],[1148,375],[1158,371],[1167,366],[1175,361],[1183,355],[1189,348],[1194,340],[1199,332],[1203,323],[1205,313],[1207,303],[1208,293],[1208,283],[1208,272],[1206,261],[1204,251],[1201,240],[1197,229],[1192,218],[1186,208],[1175,196],[1162,186],[1149,176],[1135,168],[1120,160],[1104,153],[1088,147],[1071,143],[1054,139],[1036,137],[1018,135],[1000,135],[982,135],[964,137],[946,140],[928,145],[910,150],[893,157],[876,164],[859,173],[843,184],[828,195],[814,208],[800,222]];
  const step = 24;
  let at = 0, pos = 0, tour = true, frame = 0;

  const place = () => {
    const i = Math.min(route.length - 2, Math.floor(pos)), f = pos - i, a = route[i], b = route[i + 1];
    walker.setAttribute('transform', `translate(${(a[0] + (b[0] - a[0]) * f).toFixed(1)} ${(a[1] + (b[1] - a[1]) * f).toFixed(1)})`);
  };
  const go = (k) => {
    at = k;
    const pin = pins[k], goal = k * step;
    pins.forEach((p, i) => p.setAttribute('aria-pressed', i === k));
    card.querySelector('h2').textContent = pin.dataset.title;
    card.querySelector('p').textContent = pin.dataset.about;
    card.querySelector('a').href = pin.dataset.url;
    card.querySelector('a').textContent = pin.dataset.go || 'Read this guide';
    if (scroller.scrollWidth > scroller.clientWidth) {
      const x = pin.getBoundingClientRect(), s = scroller.getBoundingClientRect();
      scroller.scrollTo({ left: scroller.scrollLeft + x.left + x.width / 2 - s.left - s.width / 2, behavior: still() ? 'auto' : 'smooth' });
    }
    cancelAnimationFrame(frame);
    if (still()) { pos = goal; place(); return; }
    const speed = Math.max(12, Math.abs(goal - pos) / 2.4);
    let last = 0;
    const tick = (t) => {
      const d = last ? Math.min(0.05, (t - last) / 1000) * speed : 0, left = goal - pos;
      last = t;
      pos = Math.abs(left) <= d ? goal : pos + Math.sign(left) * d;
      place();
      if (pos !== goal) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  };

  const stopTour = () => { tour = false; };
  pins.forEach((p, k) => p.addEventListener('click', () => { stopTour(); card.setAttribute('aria-live', 'polite'); go(k); }));
  ['pointerdown', 'wheel'].forEach((e) => scroller.addEventListener(e, stopTour, { passive: true }));
  card.addEventListener('pointerenter', stopTour);
  card.addEventListener('focusin', stopTour);
  motion.addEventListener('click', () => {
    save(root.classList.toggle('still') ? '1' : '0');
    showMotion();
    if (still()) go(at);
  });
  setInterval(() => {
    const seen = scroller.getBoundingClientRect();
    if (tour && !still() && !document.hidden && seen.bottom > 150) go((at + 1) % pins.length);
  }, 5500);
  go(0);
})();
