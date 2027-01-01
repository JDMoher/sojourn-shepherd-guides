// The moving phone on the home page: four scenes, one after the other. A click on a sentence shows its scene.
(() => {
  const show = document.querySelector('.show'), scenes = [...show.querySelectorAll('.sc')], items = [...show.querySelectorAll('.scenes button')];
  const stop = show.querySelector('.halt'), less = matchMedia('(prefers-reduced-motion: reduce)');
  let at = 0, seen = false, timer = 0, held = less.matches;
  const go = (k) => {
    at = k;
    scenes.forEach((s, i) => s.classList.toggle('on', i === k));
    items.forEach((b, i) => b.setAttribute('aria-pressed', i === k));
  };
  const run = () => { clearInterval(timer); if (seen && !held) timer = setInterval(() => { if (!document.hidden) go((at + 1) % scenes.length); }, 7000); };
  const label = () => { stop.textContent = held ? 'Play' : 'Pause'; show.classList.toggle('paused', held); };
  items.forEach((b, i) => b.addEventListener('click', () => { go(i); run(); }));
  stop.hidden = less.matches;
  stop.addEventListener('click', () => { held = !held; label(); run(); });
  new IntersectionObserver(([e]) => { if (e.isIntersecting !== seen) { seen = e.isIntersecting; if (seen && !held) go(at); run(); } }, { threshold: .35 }).observe(show.querySelector('.ph'));
  show.classList.add('ready');
  go(0);
})();
