(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');

  const qs = new URLSearchParams(location.search);
  let lang = qs.get('lang');
  if (!L[lang]) { const n = (navigator.language || 'ru').toLowerCase(); lang = n.startsWith('uz') ? 'uz' : n.startsWith('en') ? 'en' : 'ru'; }
  let mode = qs.get('pet') === 'dog' ? 'dog' : 'cat';
  const T = () => L[lang];
  const locale = () => ({ ru: 'ru-RU', uz: 'uz-Latn-UZ', en: 'en-GB' }[lang]);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  const N = 4;
  const RATES = { cat: [150000], dog: [180000, 230000, 280000] };
  const THEME = { cat: '#f6efe4', dog: '#eef4ea' };

  const world = $('#world'), stage = $('#stage'), track = $('#track'), stepsEl = $('#steps'), hintEl = $('#hint');
  let W = 0, H = 0, worldTop = 0, range = 1, lastPos = -1, active = -1, camRoom = 0;

  /* ---------- Tashkent time ---------- */
  const tf = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tashkent', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
  const tashNow = () => { const p = tf.formatToParts(new Date()); const g = t => +p.find(x => x.type === t).value; return { h: g('hour') % 24, m: g('minute'), s: g('second') }; };
  const pad = n => String(n).padStart(2, '0');
  const todayISO = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };

  /* ---------- passport state ---------- */
  const pp = { name: '', size: 0, age: 1, traits: { cat: new Set(), dog: new Set() }, in: '', out: '', phone: '', touched: {}, booked: false, sending: false };
  const petName = () => pp.name.trim() || T().defaultName[mode];

  /* ---------- static text ---------- */
  function applyStatic() {
    const t = T();
    document.documentElement.lang = lang;
    document.title = t.title;
    $$('[data-i18n]').forEach(el => { el.textContent = t[el.dataset.i18n]; });
    $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    $$('.modes [data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
    world.setAttribute('aria-label', t.worldLabel);
    stepsEl.setAttribute('aria-label', t.stepsLabel);
    document.body.dataset.mode = mode;
    $('meta[name="theme-color"]').setAttribute('content', THEME[mode]);
  }

  /* ---------- the walk ---------- */
  function camLabel() { const t = T(); return `CAM 0${camRoom + 3} · ${camRoom === 0 ? `${t.camRooms[mode][0]}: ${petName()}` : t.camRooms[mode][1]}`; }

  const IMG = 'img/';
  // object-position per scene, so the pet stays in view when the photo is cropped
  // where the pet's head is in each photo (fraction of width, height); used to aim the crop
  const FOCUS = { cat: [[0.65, 0.22], [0.68, 0.32], [0.68, 0.6], [0.75, 0.66]], dog: [[0.68, 0.3], [0.7, 0.32], [0.42, 0.36], [0.57, 0.7]] };
  const aim = ([fx, fy]) => {
    const ar = 1.5, va = W / H;
    const x = va < ar ? clamp((fx - va / ar / 2) / (1 - va / ar), 0, 1) : 0.5;
    const y = va > ar ? clamp((fy - ar / va / 2) / (1 - ar / va), 0, 1) : 0.5;
    return `${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%`;
  };

  function sceneExtra(i) {
    const t = T();
    if (i === 2) {
      return `<ol class="sched" aria-label="${esc(t.scheduleLabel)}">${t.schedule[mode].map(([tm, txt]) =>
        `<li data-t="${tm}"><time>${tm}</time><span>${esc(txt)}</span><em class="now-badge" hidden>${esc(t.now)}</em></li>`).join('')}</ol>`;
    }
    if (i === 3) {
      return `<figure class="cam">
        <div class="cam-screen">
          <video class="cam-view cam-live" src="${IMG}${mode}-cam.mp4" poster="${IMG}${mode}-cam.jpg" width="1536" height="1024" muted loop playsinline preload="auto" ${reduce.matches ? '' : 'autoplay'} aria-hidden="true"${camRoom ? ' hidden' : ''}></video><img class="cam-view cam-still" src="${IMG}${mode}-2.jpg" alt="" width="1536" height="1024"${camRoom ? '' : ' hidden'}>
          <div class="cam-hud" aria-hidden="true"><span class="rec">● REC</span><span class="cam-time"></span><span class="cam-label">${esc(camLabel())}</span></div>
        </div>
        <div class="cam-tabs" role="group" aria-label="${esc(t.camGroup)}">${t.camRooms[mode].map((r, k) =>
          `<button type="button" data-cam="${k}" aria-pressed="${k === camRoom}">${esc(r)}</button>`).join('')}</div>
        <figcaption>${esc(t.camNote)}</figcaption>
      </figure>`;
    }
    return '';
  }

  function renderWorld() {
    const t = T(), sc = t.scenes[mode];
    track.innerHTML = sc.map((s, i) => `
      <section class="scene scene-${i}${FOCUS[mode][i][1] < 0.5 ? ' card-low' : ''}" data-i="${i}" aria-labelledby="sc${i}">
        <img class="scene-photo" src="${IMG}${mode}-${i + 1}.jpg" alt="" width="1536" height="1024" ${i ? 'loading="lazy"' : ''} decoding="async">
        <div class="card">
          <p class="kicker"><span class="num">0${i + 1}</span>${esc(s[0])}</p>
          ${i === 2 ? `<p class="clock-line">${esc(t.nowIn)} <time class="tash-time"></time></p>` : ''}
          <h2 id="sc${i}">${esc(s[1])}</h2>
          <p class="card-text">${esc(s[2])}</p>
          ${sceneExtra(i)}
        </div>
      </section>`).join('');
    stepsEl.innerHTML = `<ol>${t.steps[mode].map((s, i) =>
      `<li><button type="button" data-step="${i}"><span class="step-paw">${ART.icon.paw}</span><span class="step-label">${esc(s)}</span></button></li>`).join('')}</ol>`;
    hintEl.textContent = t.hint[mode];
    active = -1; lastPos = -1;
  }

  function measure() {
    W = stage.clientWidth; H = stage.clientHeight;
    const root = document.documentElement.style;
    root.setProperty('--sw', W + 'px'); root.setProperty('--sh', H + 'px');
    $$('.scene-photo', track).forEach((im, k) => { im.style.objectPosition = aim(FOCUS[mode][k]); });
    worldTop = world.getBoundingClientRect().top + scrollY;
    range = Math.max(1, world.offsetHeight - H);
  }

  function update() {
    const raw = clamp((scrollY - worldTop) / range, 0, 1);
    const tt = raw * (N - 1), i = Math.min(Math.floor(tt), N - 2), pos = i + smooth(0.18, 0.82, tt - i);
    track.style.transform = mode === 'cat'
      ? `translate3d(0, ${-(N - 1 - pos) * H}px, 0)`
      : `translate3d(${-pos * W}px, 0, 0)`;

    $$('.scene', track).forEach((sc, k) => sc.style.setProperty('--d', clamp(pos - k, -1, 1).toFixed(3)));
    track.classList.toggle('in-motion', Math.abs(pos - Math.round(pos)) > 0.01);
    lastPos = pos;

    const now = Math.round(pos);
    if (now !== active) {
      active = now;
      $$('button', stepsEl).forEach((b, k) => { if (k === now) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
      $$('.scene', track).forEach((sc, k) => { sc.classList.toggle('is-on', k === now); sc.inert = k !== now; });
    }
    hintEl.classList.toggle('gone', raw > 0.02);
  }

  let ticking = false;
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; update(); }); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { measure(); lastPos = -1; update(); });

  const goTo = top => scrollTo({ top, behavior: reduce.matches ? 'auto' : 'smooth' });
  stepsEl.addEventListener('click', e => {
    const b = e.target.closest('[data-step]'); if (!b) return;
    goTo(worldTop + (+b.dataset.step / (N - 1)) * range);
  });
  track.addEventListener('click', e => {
    const b = e.target.closest('[data-cam]'); if (!b) return;
    camRoom = +b.dataset.cam;
    const fig = b.closest('.cam');
    const live = $('.cam-live', fig);
    live.hidden = camRoom !== 0; $('.cam-still', fig).hidden = camRoom === 0;
    if (camRoom === 0 && !reduce.matches) live.play().catch(() => {}); else live.pause();
    $('.cam-label', fig).textContent = camLabel();
    $$('[data-cam]', fig).forEach(x => x.setAttribute('aria-pressed', String(+x.dataset.cam === camRoom)));
  });

  /* ---------- clocks, webcam time, "now" in schedule ---------- */
  function tick() {
    const n = tashNow();
    $$('.cam-time').forEach(e => { e.textContent = `${pad(n.h)}:${pad(n.m)}:${pad(n.s)}`; });
    $$('.tash-time').forEach(e => { e.textContent = `${pad(n.h)}:${pad(n.m)}`; });
    $$('.clock-h').forEach(l => { const [cx, cy] = l.dataset.c.split(','); l.setAttribute('transform', `rotate(${(n.h % 12) * 30 + n.m * 0.5} ${cx} ${cy})`); });
    $$('.clock-m').forEach(l => { const [cx, cy] = l.dataset.c.split(','); l.setAttribute('transform', `rotate(${n.m * 6 + n.s * 0.1} ${cx} ${cy})`); });
    const mins = n.h * 60 + n.m, rows = $$('.sched li');
    let cur = rows.length - 1;
    rows.forEach((li, k) => { const [h, m] = li.dataset.t.split(':'); if (+h * 60 + +m <= mins) cur = k; });
    if (rows.length && mins < (() => { const [h, m] = rows[0].dataset.t.split(':'); return +h * 60 + +m; })()) cur = rows.length - 1;
    rows.forEach((li, k) => { li.classList.toggle('is-now', k === cur); $('.now-badge', li).hidden = k !== cur; });
  }
  setInterval(tick, 1000);

  /* ---------- passport ---------- */
  const pass = $('#passport');
  const nightsBetween = (a, b) => (a && b && b > a) ? Math.round((new Date(b) - new Date(a)) / 864e5) : 0;
  const plural = (n, f) => {
    if (lang === 'ru') { const m10 = n % 10, m100 = n % 100; return f[m10 === 1 && m100 !== 11 ? 0 : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? 1 : 2]; }
    return n === 1 ? f[0] : f[1];
  };
  const fmtDate = iso => new Date(iso + 'T12:00:00').toLocaleDateString(locale(), { day: 'numeric', month: 'short' });

  function validate() {
    const t = T(), e = {}, today = todayISO();
    if (!pp.name.trim()) e.name = t.err.name;
    if (!pp.in || pp.in < today) e.in = t.err.in;
    if (!pp.out || (pp.in && pp.out <= pp.in)) e.out = t.err.out;
    const d = pp.phone.replace(/\D/g, '');
    if (!(d.length === 12 && d.startsWith('998'))) e.phone = t.err.phone;
    return e;
  }
  const FIELDS = [['name', 'fName', 'eName'], ['in', 'fIn', 'eIn'], ['out', 'fOut', 'eOut'], ['phone', 'fPhone', 'ePhone']];
  function showErrors() {
    const e = validate();
    FIELDS.forEach(([k, id, eid]) => {
      const show = pp.touched[k] && e[k];
      const inp = $('#' + id), msg = $('#' + eid);
      if (!inp) return;
      inp.setAttribute('aria-invalid', show ? 'true' : 'false');
      msg.textContent = show ? e[k] : '';
    });
    return e;
  }

  function radios(name, labels, cur) {
    return `<div class="seg-row">${labels.map((s, k) => `<label class="seg-opt"><input type="radio" name="${name}" value="${k}" ${cur === k ? 'checked' : ''}><span>${esc(s)}</span></label>`).join('')}</div>`;
  }

  function renderPassport() {
    const t = T(), today = todayISO();
    pass.innerHTML = `
      <div class="pp-wrap">
        <div class="pp-intro">
          <p class="kicker">${esc(t.ppKicker)}</p>
          <h2 id="ppH2">${esc(t.ppH2)}</h2>
          <p class="lead">${esc(t.ppLead)}</p>
        </div>
        <form class="pp-form" id="ppForm" novalidate>
          <div class="field">
            <label for="fName">${esc(t.fName)}</label>
            <input id="fName" name="name" type="text" autocomplete="off" maxlength="24" placeholder="${esc(t.fNamePh.replace(t.defaultName.cat, t.defaultName[mode]))}" value="${esc(pp.name)}" aria-describedby="eName">
            <p class="err" id="eName"></p>
          </div>
          <fieldset class="field">
            <legend>${esc(t.fSpecies)}</legend>
            <div class="seg-row">${['cat', 'dog'].map(k => `<label class="seg-opt"><input type="radio" name="species" value="${k}" ${mode === k ? 'checked' : ''}><span>${esc(t[k])}</span></label>`).join('')}</div>
          </fieldset>
          ${mode === 'dog' ? `<fieldset class="field"><legend>${esc(t.fSize)}</legend>${radios('size', t.sizes, pp.size)}</fieldset>` : ''}
          <fieldset class="field"><legend>${esc(t.fAge)}</legend>${radios('age', t.ages, pp.age)}</fieldset>
          <fieldset class="field">
            <legend>${esc(t.fTraits)} <span class="muted">· ${esc(t.fTraitsHint)}</span></legend>
            <div class="chip-row">${Object.entries(t.traits[mode]).map(([k, v]) => `<label class="chip"><input type="checkbox" name="trait" value="${k}" ${pp.traits[mode].has(k) ? 'checked' : ''}><span>${esc(v)}</span></label>`).join('')}</div>
          </fieldset>
          <div class="row2">
            <div class="field">
              <label for="fIn">${esc(t.fIn)}</label>
              <input id="fIn" name="in" type="date" min="${today}" value="${pp.in}" aria-describedby="eIn">
              <p class="err" id="eIn"></p>
            </div>
            <div class="field">
              <label for="fOut">${esc(t.fOut)}</label>
              <input id="fOut" name="out" type="date" min="${pp.in || today}" value="${pp.out}" aria-describedby="eOut">
              <p class="err" id="eOut"></p>
            </div>
          </div>
          <div class="field">
            <label for="fPhone">${esc(t.fPhone)}</label>
            <input id="fPhone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="${esc(t.fPhonePh)}" value="${esc(pp.phone)}" aria-describedby="ePhone">
            <p class="err" id="ePhone"></p>
          </div>
          <p class="err summary" id="eSummary" role="alert"></p>
          <button class="btn" type="submit" id="ppSubmit" ${pp.sending ? 'disabled aria-busy="true"' : ''}>${esc(pp.sending ? t.sending : t.submit)}</button>
          <p class="status" id="ppStatus" role="status"></p>
        </form>
        <aside class="pcard" id="pcard" aria-labelledby="pcTitle"></aside>
      </div>`;
    showErrors();
    renderCard();
  }

  function renderCard() {
    const t = T(), c = t.card, tr = pp.traits[mode], name = pp.name.trim();
    const room = mode === 'cat' ? (tr.has('high') ? 'high' : tr.has('quiet') ? 'quiet' : 'std') : (tr.has('water') ? 'water' : tr.has('storm') ? 'quiet' : 'std');
    const lines = (mode === 'cat'
      ? [tr.has('chicken') ? 'chicken' : 'food', 'high', 'vac', 'quiet', 'hunter', 'meds'].filter((k, n) => n === 0 || tr.has(k))
      : ['walks', tr.has('chicken') ? 'chicken' : 'food', 'water', 'storm', 'leash', 'friends', 'meds'].filter((k, n) => n < 2 || tr.has(k))).concat('photo');
    const nights = nightsBetween(pp.in, pp.out);
    const rate = RATES[mode][mode === 'cat' ? 0 : pp.size];
    const stay = nights ? `${fmtDate(pp.in)} – ${fmtDate(pp.out)} · ${nights} ${plural(nights, t.nights)}` : c.noDates;
    let h = 7; for (const ch of (name || 'panja')) h = (h * 31 + ch.charCodeAt(0)) % 9973;
    const meta = [t[mode], t.ages[pp.age]].concat(mode === 'dog' ? [t.sizes[pp.size]] : []).join(' · ');
    $('#pcard').innerHTML = `
      <div class="pc-head"><span class="pc-title" id="pcTitle">${esc(c.title)}</span><span class="pc-no">№ PJ-${100 + (h % 900)}</span></div>
      <div class="pc-top">
        <div class="pc-photo"><img src="${IMG}${mode}-portrait.jpg" alt="" width="900" height="900"></div>
        <div class="pc-who">
          <p class="pc-label">${esc(c.emptyName)}</p>
          <p class="pc-name${name ? '' : ' is-empty'}">${name ? esc(name) : '— — —'}</p>
          <p class="pc-meta">${esc(meta)}</p>
        </div>
      </div>
      <dl class="pc-grid">
        <div><dt>${esc(c.room)}</dt><dd>${esc(t.rooms[mode][room])}</dd></div>
        <div><dt>${esc(c.keeper)}</dt><dd>${esc(t.keepers[mode])}</dd></div>
        <div><dt>${esc(c.stay)}</dt><dd>${esc(stay)}</dd></div>
        <div><dt>${esc(c.total)}</dt><dd class="pc-total">${nights ? `${fmt(nights * rate)} ${esc(t.sum)}` : '—'}</dd></div>
      </dl>
      <p class="pc-label">${esc(c.day)}</p>
      <ul class="pc-day">${lines.map(l => `<li>${esc(t.day[mode][l])}</li>`).join('')}</ul>
      ${name ? '' : `<p class="pc-empty">${esc(c.empty)}</p>`}
      <div class="stamp${pp.booked ? ' on' : ''}" aria-hidden="true">${esc(c.stamp)}</div>`;
  }

  pass.addEventListener('input', e => {
    const el = e.target, n = el.name;
    if (!n) return;
    if (n === 'species') { const v = el.value; setMode(v); $(`#ppForm input[name="species"][value="${v}"]`)?.focus(); return; }
    if (n === 'name') pp.name = el.value;
    else if (n === 'size') pp.size = +el.value;
    else if (n === 'age') pp.age = +el.value;
    else if (n === 'trait') { const s = pp.traits[mode]; el.checked ? s.add(el.value) : s.delete(el.value); }
    else if (n === 'in') { pp.in = el.value; const o = $('#fOut'); if (o) o.min = pp.in || todayISO(); }
    else if (n === 'out') pp.out = el.value;
    else if (n === 'phone') pp.phone = el.value;
    if (pp.booked) { pp.booked = false; $('#ppStatus').textContent = ''; }
    renderCard();
    if (pp.touched[n]) showErrors();
    if (n === 'name') $$('.cam-label').forEach(x => { x.textContent = camLabel(); });
  });
  pass.addEventListener('change', e => { if (['in', 'out'].includes(e.target.name)) { pp.touched[e.target.name] = true; showErrors(); } });
  pass.addEventListener('focusout', e => { const n = e.target.name; if (['name', 'in', 'out', 'phone'].includes(n)) { pp.touched[n] = true; showErrors(); } });
  pass.addEventListener('submit', e => {
    e.preventDefault();
    const t = T();
    FIELDS.forEach(([k]) => { pp.touched[k] = true; });
    const errs = showErrors(), bad = FIELDS.filter(([k]) => errs[k]);
    const sum = $('#eSummary');
    if (bad.length) {
      const labels = { name: t.fName, in: t.fIn, out: t.fOut, phone: t.fPhone };
      sum.textContent = t.err.summary.replace('{n}', bad.map(([k]) => labels[k]).join(', '));
      $('#' + bad[0][1]).focus();
      return;
    }
    sum.textContent = '';
    pp.sending = true;
    const btn = $('#ppSubmit');
    btn.disabled = true; btn.setAttribute('aria-busy', 'true'); btn.textContent = t.sending;
    setTimeout(() => {
      pp.sending = false; pp.booked = true;
      btn.disabled = false; btn.removeAttribute('aria-busy'); btn.textContent = T().submit;
      const n = nightsBetween(pp.in, pp.out);
      $('#ppStatus').textContent = T().success.replace('{name}', pp.name.trim()).replace('{dates}', `${fmtDate(pp.in)} – ${fmtDate(pp.out)} (${n} ${plural(n, T().nights)})`);
      renderCard();
    }, 900);
  });

  /* ---------- prices ---------- */
  function renderPrices() {
    const t = T();
    const rows = ['cat', 'dog'].flatMap(k => t.priceRows[k].map(([n, v]) =>
      `<li class="${k === mode ? 'is-mode' : ''}"><span class="pr-name">${esc(n)}</span><span class="pr-dots" aria-hidden="true"></span><span class="pr-val"><b>${fmt(v)}</b> <small>${esc(t.perNight)}</small></span></li>`)).join('');
    const list = a => `<ul class="ticks">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
    $('#prices').innerHTML = `
      <div class="pr-wrap">
        <div class="pr-head"><p class="kicker">${esc(t.prKicker)}</p><h2 id="prH2">${esc(t.prH2)}</h2></div>
        <ul class="pr-list">${rows}</ul>
        <div class="pr-cols">
          <div class="pr-col"><h3>${esc(t.incH)}</h3>${list(t.inc)}</div>
          <div class="pr-col"><h3>${esc(t.bringH)}</h3>${list(t.bring)}</div>
          <div class="pr-col pr-where"><h3>${esc(t.whereH)}</h3><p>${esc(t.address)}</p><p>${esc(t.hours)}</p><p><a href="tel:+998712001414">${esc(t.phone)}</a></p></div>
        </div>
      </div>`;
  }

  /* ---------- mode & language ---------- */
  function renderAll() {
    applyStatic();
    renderWorld(); renderPassport(); renderPrices();
    measure(); update(); tick();
  }
  function setUrl() {
    const u = new URL(location); u.searchParams.set('lang', lang); u.searchParams.set('pet', mode);
    history.replaceState(null, '', u);
  }
  function setMode(m) { if (m !== 'cat' && m !== 'dog') return; mode = m; camRoom = 0; setUrl(); renderAll(); }
  function setLang(l) { lang = l; setUrl(); renderAll(); }

  $$('.modes [data-mode]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
  $$('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  $$('[data-pick]').forEach(b => b.addEventListener('click', () => { setMode(b.dataset.pick); goTo(worldTop); }));

  // live portraits: a calm loop always, a short reaction on hover or focus (skipped with reduced motion)
  if (!reduce.matches) $$('[data-pick]').forEach(b => {
    const pet = b.dataset.pick;
    const mk = (cls, name, loop) => {
      const v = document.createElement('video');
      v.className = `pick-photo pick-video ${cls}`;
      Object.assign(v, { muted: true, loop, playsInline: true, preload: loop ? 'auto' : 'metadata' });
      v.setAttribute('aria-hidden', 'true'); v.setAttribute('muted', '');
      v.poster = `${IMG}${pet}-idle.jpg`; v.src = `${IMG}${pet}-${name}.mp4`;
      return v;
    };
    const idle = mk('pick-idle', 'idle', true), play = mk('pick-play', 'play', false);
    b.querySelector('.pick-photo').after(idle, play);
    idle.addEventListener('playing', () => b.classList.add('is-live'), { once: true });
    idle.play().catch(() => {});
    const react = () => {
      if (b.classList.contains('is-playing')) return;
      play.preload = 'auto'; play.currentTime = 0;
      play.play().then(() => b.classList.add('is-playing')).catch(() => {});
    };
    play.addEventListener('ended', () => b.classList.remove('is-playing'));
    b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') react(); });
    b.addEventListener('focus', react);
  });

  $$('[data-icon]').forEach(el => { el.innerHTML = ART.icon[el.dataset.icon]; });

  renderAll();
  addEventListener('load', () => { measure(); update(); });
  document.fonts?.ready.then(() => { measure(); update(); });
})();

// paw-print trail behind the mouse: a print every step, alternating left/right, toes along the movement
(() => {
  if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layer = document.createElement('div');
  layer.className = 'paw-trail'; layer.setAttribute('aria-hidden', 'true');
  document.body.append(layer);
  const POOL = 24, STEP = 44, prints = [];
  for (let i = 0; i < POOL; i++) { const p = document.createElement('i'); layer.append(p); prints.push(p); }
  let n = 0, lx = null, ly = null, side = 1;
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    if (lx === null) { lx = e.clientX; ly = e.clientY; return; }
    const dx = e.clientX - lx, dy = e.clientY - ly, d = Math.hypot(dx, dy);
    if (d < STEP) return;
    const a = Math.atan2(dy, dx), off = 7 * side;
    const x = e.clientX - Math.sin(a) * off - Math.cos(a) * 18, y = e.clientY + Math.cos(a) * off - Math.sin(a) * 18;
    const p = prints[n++ % POOL];
    p.style.transform = `translate(${x - 11}px, ${y - 11}px) rotate(${a + Math.PI / 2}rad)`;
    p.classList.remove('on'); void p.offsetWidth; p.classList.add('on');
    side = -side; lx = e.clientX; ly = e.clientY;
  }, { passive: true });
  addEventListener('pointerleave', () => { lx = null; });
})();
