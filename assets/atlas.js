// The Shepherd Map page: one place at a time, drawn on a canvas. The panel beside it says everything in words too.
(() => {
  const $ = (id) => document.getElementById(id);
  const box = $('atlas'), canvas = $('chart'), ctx = canvas.getContext('2d'), base = box.dataset.maps;
  const tabs = [...box.querySelectorAll('[data-zone]')], pick = $('pick');
  const SIDE = { n: [0, -1], e: [1, 0], s: [0, 1], w: [-1, 0], ne: [1, -1], se: [1, 1], sw: [-1, 1], nw: [-1, -1] };
  const WORD = { n: 'north', e: 'east', s: 'south', w: 'west', u: 'up', d: 'down', ne: 'northeast', se: 'southeast', sw: 'southwest', nw: 'northwest' };
  const MARK = { inn: 'Inn', shop: 'Shop', bank: 'Bank' };
  const FILL = { street: '#f4e6bf', green: '#7fae5b', water: '#2b94a0', rock: '#a9a894', cave: '#8d8577', house: '#fff3d6', snow: '#eef5f6', fire: '#e08a4a' };
  const ROOF = ['#c8523c', '#3f5fa8', '#b97a2c', '#8c4a66'];
  const less = matchMedia('(prefers-reduced-motion: reduce)');
  const C = 40; // size of one square at zoom 1
  const loaded = {};
  const wizard = new Image(); wizard.onload = () => { if (zone) ask(); }; wizard.src = base.replace(/maps$/, 'wizard.svg');
  let now, zone, rooms = [], ways = [], labels = [], level = 0, here = 0, goal = -1, path = [], view = { x: 0, y: 0, k: 1 }, W = 0, H = 0, glide = 0, asked = 0;

  const names = new Map([...pick.options].map((o) => [+o.value, o.dataset.name || o.textContent]));

  const px = (i) => rooms[i][1] * C, py = (i) => rooms[i][2] * C;
  const opposite = { n: 's', s: 'n', e: 'w', w: 'e', ne: 'sw', sw: 'ne', nw: 'se', se: 'nw' };

  // Shortest way, counted in steps.
  const findWay = (from, to) => {
    const back = new Map([[from, null]]), queue = [from];
    for (let q = 0; q < queue.length && !back.has(to); q++) {
      const a = queue[q];
      for (const k in ways[a]) if (!back.has(ways[a][k])) { back.set(ways[a][k], [a, k]); queue.push(ways[a][k]); }
    }
    if (!back.has(to)) return null;
    const steps = [];
    for (let at = to; back.get(at); at = back.get(at)[0]) steps.unshift([back.get(at)[0], back.get(at)[1], at]);
    return steps;
  };

  // Street names: one label along the longest straight run of rooms that share a name.
  const nameStreets = () => {
    const best = {};
    rooms.forEach((r, i) => {
      if (r[4] !== 'street') return;
      for (const k of ['e', 's']) {
        let n = 1, at = i;
        while (ways[at][k] !== undefined && rooms[ways[at][k]][0] === r[0] && rooms[ways[at][k]][3] === r[3] && n < 40) { at = ways[at][k]; n++; }
        const len = Math.abs(rooms[at][1] - r[1]) + Math.abs(rooms[at][2] - r[2]), key = r[0] + r[3];
        if (n > 1 && (!best[key] || len > best[key].len)) best[key] = { len, a: i, b: at, flat: k === 'e' };
      }
    });
    labels = Object.values(best).sort((a, b) => b.len - a.len);
  };

  const draw = () => {
    if (!zone) { asked = 0; return; }
    asked = 0;
    const dpr = Math.min(2, devicePixelRatio || 1);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#cfdb98'; ctx.fillRect(0, 0, W, H);
    ctx.translate(W / 2 - view.x * view.k, H / 2 - view.y * view.k); ctx.scale(view.k, view.k);
    const k = view.k, pad = C / k + C, seen = (i) => Math.abs(px(i) - view.x) < W / 2 / k + pad && Math.abs(py(i) - view.y) < H / 2 / k + pad;
    const line = (a, b) => { ctx.beginPath(); ctx.moveTo(px(a), py(a)); ctx.lineTo(px(b), py(b)); ctx.stroke(); };
    ctx.lineCap = 'round';
    // ways: a dark edge first, then the road on it, so crossings stay readable
    const roads = [];
    ways.forEach((w, a) => { for (const d in w) { const b = w[d]; if (SIDE[d] && rooms[a][3] === level && rooms[b][3] === level && (a < b || ways[b][opposite[d]] !== a)) {
      const straight = Math.sign(px(b) - px(a)) === SIDE[d][0] && Math.sign(py(b) - py(a)) === SIDE[d][1];
      roads.push([a, b, straight]); } } });
    for (const [w, c] of [[11, '#8a7a4c'], [7, '#f4e6bf']]) { ctx.lineWidth = w; ctx.strokeStyle = c; roads.forEach(([a, b, s]) => s && line(a, b)); }
    ctx.lineWidth = 3; ctx.strokeStyle = '#8a7a4c'; ctx.setLineDash([2, 8]); roads.forEach(([a, b, s]) => s || line(a, b)); ctx.setLineDash([]);
    ctx.lineWidth = 7; ctx.strokeStyle = '#0d5c69';
    zone.out.forEach(([a, d]) => { if (rooms[a][3] === level && SIDE[d]) { const [x, y] = SIDE[d]; ctx.beginPath(); ctx.moveTo(px(a) + x * 14, py(a) + y * 14); ctx.lineTo(px(a) + x * 26, py(a) + y * 26); ctx.stroke(); } });

    rooms.forEach((r, i) => {
      if (r[3] !== level || !seen(i)) return;
      const x = px(i), y = py(i);
      ctx.lineWidth = 2; ctx.strokeStyle = '#17352f'; ctx.fillStyle = FILL[r[4]];
      if (r[4] === 'house') {
        ctx.beginPath(); ctx.rect(x - 10, y - 3, 20, 14); ctx.fill(); ctx.stroke();
        ctx.fillStyle = r[5] ? '#ffd257' : ROOF[[...r[0]].reduce((s, c) => s + c.charCodeAt(0), 0) % 4];
        ctx.beginPath(); ctx.moveTo(x - 14, y - 2); ctx.lineTo(x, y - 14); ctx.lineTo(x + 14, y - 2); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#5a3a26'; ctx.fillRect(x - 3, y + 3, 6, 8);
      } else {
        ctx.beginPath(); ctx.roundRect(x - 12, y - 12, 24, 24, r[4] === 'street' ? 4 : 9); ctx.fill(); ctx.stroke();
        if (r[4] === 'green') { ctx.fillStyle = '#2c6244'; ctx.beginPath(); ctx.moveTo(x, y - 9); ctx.lineTo(x + 7, y + 6); ctx.lineTo(x - 7, y + 6); ctx.closePath(); ctx.fill(); }
        if (r[4] === 'water') { ctx.strokeStyle = '#d4f2ea'; ctx.beginPath(); ctx.moveTo(x - 7, y); ctx.quadraticCurveTo(x - 3, y - 5, x, y); ctx.quadraticCurveTo(x + 3, y + 5, x + 7, y); ctx.stroke(); }
      }
      // steps up or down: a small triangle at the corner
      ctx.fillStyle = '#17352f';
      if (ways[i].u !== undefined) { ctx.beginPath(); ctx.moveTo(x + 10, y - 8); ctx.lineTo(x + 20, y - 8); ctx.lineTo(x + 15, y - 17); ctx.fill(); }
      if (ways[i].d !== undefined) { ctx.beginPath(); ctx.moveTo(x + 10, y + 8); ctx.lineTo(x + 20, y + 8); ctx.lineTo(x + 15, y + 17); ctx.fill(); }
    });

    if (path.length) {
      ctx.lineJoin = 'round';
      for (const [w, c, dash] of [[11, '#fffdf0', []], [6, '#a5321f', [1, 11]]]) {
        ctx.lineWidth = w; ctx.strokeStyle = c; ctx.setLineDash(dash); ctx.beginPath();
        path.forEach(([a, , b]) => { if (rooms[a][3] === level && rooms[b][3] === level) { ctx.moveTo(px(a), py(a)); ctx.lineTo(px(b), py(b)); } });
        ctx.stroke();
      }
      ctx.setLineDash([]);
    }
    const spot = (i, c) => { if (i < 0 || rooms[i][3] !== level) return; ctx.lineWidth = Math.max(4, 3 / k); ctx.strokeStyle = '#fffdf0'; ctx.beginPath(); ctx.arc(px(i), py(i), 21, 0, 7); ctx.stroke(); ctx.lineWidth = Math.max(3, 2 / k); ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(px(i), py(i), 24, 0, 7); ctx.stroke(); };
    spot(goal, '#a5321f');
    if (rooms[here][3] === level) { // the Wizard
      const s = Math.max(1, 0.75 / k); ctx.save(); ctx.translate(px(here), py(here) + 4); ctx.scale(s, s);
      ctx.fillStyle = 'rgba(23,53,47,.35)'; ctx.beginPath(); ctx.ellipse(0, 12, 17, 5, 0, 0, 7); ctx.fill();
      if (wizard.complete && wizard.naturalWidth) ctx.drawImage(wizard, -21, -38, 42, 50);
      ctx.restore();
    }

    // words, always the same size on the screen, never on top of each other
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const taken = [], sx = (x) => W / 2 + (x - view.x) * k, sy = (y) => H / 2 + (y - view.y) * k;
    const write = (text, x, y, up, font, color) => {
      ctx.font = font; const w = ctx.measureText(text).width / 2 + 4, a = up ? [x - 11, y - w, x + 11, y + w] : [x - w, y - 11, x + w, y + 11];
      if (a[2] < 0 || a[0] > W || a[3] < 0 || a[1] > H || taken.some((t) => a[0] < t[2] && a[2] > t[0] && a[1] < t[3] && a[3] > t[1])) return;
      taken.push(a); ctx.save(); ctx.translate(x, y); if (up) ctx.rotate(-Math.PI / 2);
      ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.strokeStyle = '#fffdf0'; ctx.strokeText(text, 0, 0); ctx.fillStyle = color; ctx.fillText(text, 0, 0); ctx.restore();
    };
    const bold = '600 16px Vollkorn,Georgia,serif', plain = '400 15px Vollkorn,Georgia,serif';
    for (const i of [here, goal]) if (i >= 0 && rooms[i][3] === level) write(rooms[i][0], sx(px(i)), sy(py(i)) + Math.max(26 * k, 18) + 8, false, bold, '#7e2415');
    zone.out.forEach(([i, d, to]) => { if (rooms[i][3] === level) { const [x, y] = SIDE[d] || [0, d === 'u' ? -1 : 1]; write(`To ${names.get(to)}`, sx(px(i) + x * 30) + x * ctx.measureText(`To ${names.get(to)}`).width * 0.6, sy(py(i) + y * 30) + y * 12, false, bold, '#0b4650'); } });
    if (k > 0.3) rooms.forEach((r, i) => { if (r[5] && r[3] === level) write(MARK[r[5]], sx(px(i)), sy(py(i)) - Math.max(20 * k, 12) - 6, false, bold, '#0b4650'); });
    labels.forEach((l) => { if (rooms[l.a][3] === level && l.len * C * k > 70) write(rooms[l.a][0], sx((px(l.a) + px(l.b)) / 2), sy((py(l.a) + py(l.b)) / 2), !l.flat, plain, '#4b3d17'); });
    if (k > 1.15) rooms.forEach((r, i) => { if (r[3] === level && r[4] !== 'street' && !r[5] && i !== here && i !== goal && seen(i)) write(r[0], sx(px(i)), sy(py(i)) + 20 * k, false, plain, '#17352f'); });
  };
  const ask = () => { if (!asked) asked = requestAnimationFrame(draw); };

  const limit = () => { view.k = Math.min(2.2, Math.max(0.12, view.k)); };
  const fly = (x, y, k = view.k) => {
    cancelAnimationFrame(glide);
    const from = { ...view }, began = performance.now();
    if (less.matches || document.documentElement.classList.contains('still')) { view = { x, y, k }; limit(); ask(); return; }
    const tick = (t) => {
      const p = Math.min(1, Math.max(0, (t - began) / 450)), e = 1 - (1 - p) ** 3;
      view = { x: from.x + (x - from.x) * e, y: from.y + (y - from.y) * e, k: from.k + (k - from.k) * e }; limit(); ask();
      if (p < 1) glide = requestAnimationFrame(tick);
    };
    glide = requestAnimationFrame(tick);
  };
  const frame = (list) => {
    const xs = list.map(px), ys = list.map(py), w = Math.max(...xs) - Math.min(...xs) + C * 3, h = Math.max(...ys) - Math.min(...ys) + C * 4;
    fly((Math.max(...xs) + Math.min(...xs)) / 2, (Math.max(...ys) + Math.min(...ys)) / 2, Math.min(1.2, W / w, H / h));
  };
  const onLevel = () => rooms.map((_, i) => i).filter((i) => rooms[i][3] === level);
  const zoom = (by, x = W / 2, y = H / 2) => {
    cancelAnimationFrame(glide);
    const k0 = view.k; view.k *= by; limit();
    view.x += (x - W / 2) * (1 / k0 - 1 / view.k); view.y += (y - H / 2) * (1 / k0 - 1 / view.k); ask();
  };

  const levels = () => {
    const all = [...new Set(rooms.map((r) => r[3]))].sort((a, b) => b - a), at = $('level');
    $('levels').hidden = all.length < 2;
    at.replaceChildren(...all.map((z) => new Option(z === 0 ? 'Main level' : z > 0 ? `Up ${z}` : `Down ${-z}`, z, false, z === level)));
  };

  const leaves = (i, d) => zone && zone.out.find((o) => o[0] === i && o[1] === d);

  const say = () => {
    const r = rooms[here];
    $('place').textContent = r[0];
    $('kind').textContent = r[5] ? MARK[r[5]] : '';
    for (const b of box.querySelectorAll('[data-way]')) {
      const d = b.dataset.way, to = ways[here][d], off = leaves(here, d); b.disabled = to === undefined && !off;
      b.title = to !== undefined ? `${WORD[d]}: ${rooms[to][0]}` : off ? `${WORD[d]}: to ${names.get(off[2])}` : `No way ${WORD[d]}`;
    }
    const trip = $('trip'); trip.hidden = goal < 0;
    if (goal < 0) return;
    $('goal').textContent = rooms[goal][0];
    const list = $('steps'); list.replaceChildren();
    const add = (t) => { const li = document.createElement('li'); li.textContent = t; list.append(li); };
    if (here === goal) { $('count').textContent = 'You are there.'; $('typed').textContent = ''; $('typedline').hidden = true; return; }
    const found = findWay(here, goal);
    if (!found) { $('count').textContent = 'The map knows no way there from here.'; $('typedline').hidden = true; return; }
    $('count').textContent = found.length === 1 ? '1 step' : `${found.length} steps`;
    for (let i = 0; i < found.length;) {
      let n = i; while (n < found.length && found[n][1] === found[i][1]) n++;
      add(`${n - i > 1 ? `${n - i} times ` : ''}${WORD[found[i][1]]}, to ${rooms[found[n - 1][2]][0]}`); i = n;
    }
    $('typedline').hidden = false;
    $('typed').textContent = found.map((s) => s[1]).join(' ');
  };

  const show = (i) => { if (rooms[i][3] !== level) { level = rooms[i][3]; levels(); } };
  const keepInView = () => { const x = (px(here) - view.x) * view.k, y = (py(here) - view.y) * view.k; if (Math.abs(x) > W / 2 - 70 || Math.abs(y) > H / 2 - 70) fly(px(here), py(here)); else ask(); };
  const refresh = () => { path = goal < 0 || here === goal ? [] : findWay(here, goal) || []; say(); ask(); };
  const walk = (d) => { const to = ways[here][d], off = leaves(here, d); if (to === undefined) { if (off) open(off[2], off[3]); return; } here = to; show(here); refresh(); keepInView(); };
  const choose = (i, whole) => {
    if (i === here && goal < 0) return;
    goal = i; refresh();
    if (whole) { show(here); const on = path.flatMap(([a, , b]) => [a, b]).filter((r) => rooms[r][3] === level); frame(on.length ? on : [here, goal]); }
  };

  // The ways out of this place, one line for each place they lead to, nearest first.
  const borders = () => {
    const near = new Map();
    zone.out.forEach(([i, d, to]) => { const way = i === zone.home ? [] : findWay(zone.home, i), n = way ? way.length : 1e6; if (!near.has(to) || near.get(to)[1] > n) near.set(to, [i, n, d]); });
    $('borders').hidden = !near.size;
    $('beyond').replaceChildren(...[...near].sort((a, b) => a[1][1] - b[1][1]).map(([to, [i, , d]]) => {
      const li = document.createElement('li'), b = document.createElement('button'), s = document.createElement('span'); b.type = 'button';
      b.textContent = names.get(to); s.textContent = `Go ${WORD[d]} from ${rooms[i][0]}`; b.append(s);
      b.addEventListener('click', () => { choose(i, true); $('trip').scrollIntoView({ block: 'nearest' }); }); li.append(b); return li;
    }));
  };

  const open = async (id, at) => {
    now = id; pick.value = id; $('failed').hidden = true;
    tabs.forEach((t) => t.setAttribute('aria-pressed', +t.dataset.zone === id));
    try { loaded[id] ??= await fetch(`${base}/${id}.json`).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }); }
    catch (e) { if (now === id) $('failed').hidden = false; return; }
    if (now !== id) return; // another place was chosen while this one loaded
    zone = loaded[id]; rooms = zone.rooms; ways = zone.ways; here = at ?? zone.home; goal = -1; path = []; level = rooms[here][3];
    $('find').value = ''; results(); nameStreets(); levels(); borders(); refresh(); size();
    frame(onLevel());
    // a place too large for the screen opens closer, around the traveler
    const wide = (n) => Math.max(...rooms.map((r) => r[n])) - Math.min(...rooms.map((r) => r[n])) + 3;
    if (at !== undefined || Math.min(W / (wide(1) * C), H / (wide(2) * C)) < 0.35) fly(px(here), py(here), W < 600 ? 0.8 : 0.7);
    history.replaceState(null, '', `#${id}`);
  };

  const results = () => {
    const q = $('find').value.trim().toLowerCase(), at = $('found'); at.replaceChildren();
    if (q.length < 2) { $('none').hidden = true; return; }
    const hit = new Map();
    rooms.forEach((r, i) => { if (`${r[0]} ${MARK[r[5]] || ''}`.toLowerCase().includes(q)) { const way = i === here ? [] : findWay(here, i); const n = way ? way.length : 1e6; if (!hit.has(r[0]) || hit.get(r[0])[1] > n) hit.set(r[0], [i, n]); } });
    $('none').hidden = hit.size > 0;
    [...hit.entries()].sort((a, b) => a[1][1] - b[1][1]).slice(0, 8).forEach(([name, [i, n]]) => {
      const li = document.createElement('li'), b = document.createElement('button'), s = document.createElement('span'); b.type = 'button';
      b.textContent = name; s.textContent = `${rooms[i][5] ? `${MARK[rooms[i][5]]}, ` : ''}${n === 0 ? 'you are here' : n === 1 ? '1 step' : n > 9e5 ? 'no known way' : `${n} steps`}`;
      b.append(s); b.addEventListener('click', () => { $('find').value = ''; results(); choose(i, true); $('trip').focus({ preventScroll: true }); }); li.append(b); at.append(li);
    });
  };

  const size = () => {
    const r = canvas.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height; canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); if (zone) ask();
  };

  const touch = new Map(); let moved = 0, gap = 0;
  const at = (e) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  canvas.addEventListener('pointerdown', (e) => { canvas.setPointerCapture(e.pointerId); cancelAnimationFrame(glide); if (!touch.size) moved = 0; touch.set(e.pointerId, at(e)); gap = 0; });
  canvas.addEventListener('pointermove', (e) => {
    if (!zone || !touch.has(e.pointerId)) return;
    const was = touch.get(e.pointerId), now = at(e); touch.set(e.pointerId, now);
    if (touch.size === 1) { const dx = now[0] - was[0], dy = now[1] - was[1]; moved += Math.abs(dx) + Math.abs(dy); view.x -= dx / view.k; view.y -= dy / view.k; ask(); return; }
    moved = 99; const [a, b] = [...touch.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
    if (gap) zoom(d / gap, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); gap = d;
  });
  const lift = (e) => { touch.delete(e.pointerId); gap = 0; };
  canvas.addEventListener('pointercancel', lift);
  canvas.addEventListener('pointerup', (e) => {
    lift(e); if (!zone || moved > 8 || touch.size) return;
    const [x, y] = at(e), wx = view.x + (x - W / 2) / view.k, wy = view.y + (y - H / 2) / view.k;
    let best = -1, near = Math.max(20, 24 / view.k);
    rooms.forEach((r, i) => { if (r[3] === level) { const d = Math.hypot(px(i) - wx, py(i) - wy); if (d < near) { near = d; best = i; } } });
    if (best >= 0) choose(best);
  });
  canvas.addEventListener('wheel', (e) => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); const [x, y] = at(e); zoom(Math.exp(-e.deltaY / 300), x, y); }, { passive: false });
  canvas.addEventListener('keydown', (e) => {
    const d = { ArrowUp: 'n', ArrowDown: 's', ArrowLeft: 'w', ArrowRight: 'e', PageUp: 'u', PageDown: 'd' }[e.key];
    if (d && zone) { e.preventDefault(); walk(d); } else if (e.key === '+' || e.key === '=') zoom(1.3); else if (e.key === '-') zoom(1 / 1.3);
  });

  box.querySelectorAll('[data-way]').forEach((b) => b.addEventListener('click', () => walk(b.dataset.way)));
  $('in').addEventListener('click', () => zoom(1.4)); $('out').addEventListener('click', () => zoom(1 / 1.4)); $('all').addEventListener('click', () => frame(onLevel()));
  $('begin').addEventListener('click', () => { here = goal; goal = -1; refresh(); keepInView(); });
  $('clear').addEventListener('click', () => { goal = -1; refresh(); });
  $('step').addEventListener('click', () => { if (path.length) walk(path[0][1]); });
  $('find').addEventListener('input', results);
  $('level').addEventListener('change', (e) => { level = +e.target.value; frame(onLevel()); });
  tabs.forEach((t) => t.addEventListener('click', () => open(+t.dataset.zone)));
  pick.addEventListener('change', () => open(+pick.value));
  new ResizeObserver(size).observe(canvas);
  document.fonts?.ready.then(ask);
  const first = +location.hash.slice(1);
  open(names.has(first) ? first : +tabs[0].dataset.zone);
})();
