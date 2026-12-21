// Hand-drawn SVG art for Panja: the two characters and the eight scenes.
// Every scene uses viewBox 0 0 1600 1000. Cats stand on y=758, dogs on y=850 (see ANCHOR in app.js).
(() => {
  const INK = '#3a2c25';

  /* ---------------- characters ---------------- */
  const GINGER = '#d98a3d', GINGER_D = '#b86a28', CREAM = '#fbeedd', PINK = '#e9a3a0';

  const catSit = `
  <g class="pose-sit">
    <path class="tail" d="M150 222 C 205 222, 214 178, 200 150 C 192 134, 204 122, 214 128" fill="none" stroke="${GINGER}" stroke-width="16" stroke-linecap="round"/>
    <g class="body">
      <path d="M120 96 C 74 100 60 176 68 224 Q 120 238 172 224 C 180 176 166 100 120 96Z" fill="${GINGER}"/>
      <path d="M74 170 q14 4 22 -2 M70 196 q14 4 24 -2 M166 170 q-14 4 -22 -2 M170 196 q-14 4 -24 -2" stroke="${GINGER_D}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <ellipse cx="120" cy="186" rx="27" ry="36" fill="${CREAM}"/>
      <ellipse cx="102" cy="226" rx="15" ry="9" fill="${CREAM}"/><ellipse cx="138" cy="226" rx="15" ry="9" fill="${CREAM}"/>
    </g>
    <g class="head">
      <path d="M76 66 L82 18 L114 46Z" fill="${GINGER}"/><path d="M164 66 L158 18 L126 46Z" fill="${GINGER}"/>
      <path d="M86 56 L88 32 L104 47Z" fill="${PINK}"/><path d="M154 56 L152 32 L136 47Z" fill="${PINK}"/>
      <ellipse cx="120" cy="80" rx="52" ry="44" fill="${GINGER}"/>
      <path d="M120 40 v12 M108 42 l3 10 M132 42 l-3 10" stroke="${GINGER_D}" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="88" cy="97" rx="10" ry="6" fill="${PINK}" opacity=".55"/><ellipse cx="152" cy="97" rx="10" ry="6" fill="${PINK}" opacity=".55"/>
      <ellipse cx="120" cy="99" rx="22" ry="15" fill="${CREAM}"/>
      <g class="eyes">
        <ellipse cx="100" cy="78" rx="6.5" ry="8.5" fill="${INK}"/><ellipse cx="140" cy="78" rx="6.5" ry="8.5" fill="${INK}"/>
        <circle cx="102" cy="75" r="2.2" fill="#fff"/><circle cx="142" cy="75" r="2.2" fill="#fff"/>
      </g>
      <path d="M114 90 h12 l-6 7z" fill="#c2663f"/>
      <path d="M120 97 q-6 8 -12 3 M120 97 q6 8 12 3" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M96 98 l-34 -6 M96 104 l-34 4 M144 98 l34 -6 M144 104 l34 4" stroke="${INK}" stroke-width="2.5" opacity=".55" stroke-linecap="round"/>
    </g>
  </g>`;

  const catSleep = `
  <g class="pose-sleep">
    <g class="breath">
      <ellipse cx="138" cy="202" rx="80" ry="36" fill="${GINGER}"/>
      <path d="M120 170 q6 14 0 26 M146 168 q6 14 0 28 M172 172 q6 14 0 24" stroke="${GINGER_D}" stroke-width="5" fill="none" stroke-linecap="round"/>
    </g>
    <path d="M206 206 C 208 240, 100 242, 78 228" fill="none" stroke="${GINGER}" stroke-width="16" stroke-linecap="round"/>
    <path d="M48 180 L46 146 L74 164Z" fill="${GINGER}"/><path d="M92 170 L104 140 L114 170Z" fill="${GINGER}"/>
    <ellipse cx="80" cy="196" rx="38" ry="32" fill="${GINGER}"/>
    <ellipse cx="76" cy="210" rx="16" ry="10" fill="${CREAM}"/>
    <path d="M60 194 q7 6 14 0 M88 192 q7 6 14 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M72 203 h8 l-4 5z" fill="#c2663f"/>
    <g class="zzz" font-family="Caveat, cursive" font-weight="700" fill="${INK}">
      <text x="52" y="142" font-size="36">z</text><text x="76" y="110" font-size="46">z</text><text x="104" y="72" font-size="56">z</text>
    </g>
  </g>`;

  const TAN = '#c98d52', TAN_D = '#a8703e', BROWN = '#7a4a2a', WHITE = '#fffaf0';
  const leg = (cls, x, fill) => `<g class="leg ${cls}"><rect x="${x}" y="158" width="18" height="76" rx="9" fill="${fill}"/><ellipse cx="${x + 11}" cy="232" rx="13" ry="6" fill="${WHITE}"/></g>`;

  const dogRun = `
  <g class="pose-run">
    <g class="bob">
      <path class="tail" d="M78 128 C 56 118, 46 96, 50 74" fill="none" stroke="${TAN}" stroke-width="14" stroke-linecap="round"/>
      ${leg('leg-b2', 98, TAN_D)}${leg('leg-f2', 198, TAN_D)}
      <rect x="68" y="108" width="172" height="72" rx="36" fill="${TAN}"/>
      <ellipse cx="122" cy="120" rx="32" ry="14" fill="${TAN_D}"/>
      <path d="M198 122 C 230 120, 242 160, 226 180 L 190 180 C 200 160, 194 136, 198 122Z" fill="${WHITE}"/>
      ${leg('leg-b1', 80, TAN)}${leg('leg-f1', 216, TAN)}
      <path d="M222 114 l28 -11 l6 14 l-28 11z" fill="#c9483b"/><circle cx="242" cy="132" r="6.5" fill="#f2c230"/>
      <g class="head">
        <ellipse cx="252" cy="86" rx="42" ry="38" fill="${TAN}"/>
        <ellipse cx="288" cy="102" rx="24" ry="17" fill="${WHITE}"/>
        <path class="tongue" d="M284 112 q1 16 10 12 q5 -6 0 -13z" fill="#e57a7a"/>
        <ellipse cx="306" cy="94" rx="8" ry="6.5" fill="${INK}"/>
        <path d="M298 110 q-8 6 -16 2" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>
        <g class="eyes"><ellipse cx="264" cy="78" rx="5.5" ry="6.5" fill="${INK}"/><circle cx="266" cy="75.5" r="1.8" fill="#fff"/></g>
        <path d="M255 65 q8 -5 17 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path class="ear" d="M226 60 C 208 62, 204 108, 218 124 C 232 120, 240 92, 244 68 Z" fill="${BROWN}"/>
      </g>
    </g>
  </g>`;

  const dogSleep = `
  <g class="pose-sleep">
    <path d="M70 214 C 38 214, 30 194, 46 184" fill="none" stroke="${TAN}" stroke-width="14" stroke-linecap="round"/>
    <g class="breath">
      <rect x="60" y="172" width="190" height="60" rx="30" fill="${TAN}"/>
      <ellipse cx="132" cy="180" rx="34" ry="12" fill="${TAN_D}"/>
    </g>
    <ellipse cx="98" cy="220" rx="34" ry="15" fill="${TAN_D}"/>
    <rect x="206" y="216" width="94" height="18" rx="9" fill="${TAN}"/><ellipse cx="296" cy="226" rx="10" ry="7" fill="${WHITE}"/>
    <path d="M218 178 l26 -6 l4 14 l-26 6z" fill="#c9483b"/>
    <ellipse cx="262" cy="196" rx="38" ry="30" fill="${TAN}"/>
    <ellipse cx="292" cy="208" rx="20" ry="14" fill="${WHITE}"/>
    <ellipse cx="308" cy="202" rx="7" ry="5.5" fill="${INK}"/>
    <path d="M258 190 q8 6 16 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M238 174 C 222 176, 220 214, 232 224 C 246 218, 250 196, 252 180Z" fill="${BROWN}"/>
    <g class="zzz" font-family="Caveat, cursive" font-weight="700" fill="${INK}">
      <text x="200" y="150" font-size="30">z</text><text x="222" y="124" font-size="38">z</text><text x="248" y="94" font-size="46">z</text>
    </g>
  </g>`;

  const pet = (kind, extraClass = '') => kind === 'cat'
    ? `<svg class="pet pet-cat ${extraClass}" viewBox="0 0 240 240" aria-hidden="true" focusable="false">${catSit}${catSleep}</svg>`
    : `<svg class="pet pet-dog ${extraClass}" viewBox="0 0 320 240" aria-hidden="true" focusable="false">${dogRun}${dogSleep}</svg>`;

  // Small inline icons for buttons
  const icon = {
    paw: `<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><ellipse cx="20" cy="27" rx="9" ry="7.5" fill="currentColor"/><ellipse cx="9" cy="17" rx="4" ry="5" fill="currentColor"/><ellipse cx="16" cy="10" rx="4" ry="5.2" fill="currentColor"/><ellipse cx="24" cy="10" rx="4" ry="5.2" fill="currentColor"/><ellipse cx="31" cy="17" rx="4" ry="5" fill="currentColor"/></svg>`,
    cat: `<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><path d="M8 34 C 6 22, 9 14, 10 6 L 16 13 h8 L 30 6 C 31 14, 34 22, 32 34Z" fill="currentColor"/><circle cx="15" cy="21" r="2" fill="var(--bar-bg, #fff)"/><circle cx="25" cy="21" r="2" fill="var(--bar-bg, #fff)"/></svg>`,
    dog: `<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><path d="M11 12 C 6 12, 3 22, 6 27 L 11 25 C 11 30, 14 35, 20 35 C 26 35, 29 30, 29 25 L 34 27 C 37 22, 34 12, 29 12 C 26 8, 14 8, 11 12Z" fill="currentColor"/><circle cx="16" cy="21" r="2" fill="var(--bar-bg, #fff)"/><circle cx="24" cy="21" r="2" fill="var(--bar-bg, #fff)"/><ellipse cx="20" cy="27" rx="3" ry="2.2" fill="var(--bar-bg, #fff)"/></svg>`,
  };

  /* ---------------- helpers ---------------- */
  const seeded = seed => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const stars = (n, x0, y0, w, h, seed) => {
    const r = seeded(seed); let s = '';
    for (let i = 0; i < n; i++) {
      const x = x0 + r() * w, y = y0 + r() * h, rad = 1.5 + r() * 2.5;
      s += `<circle class="${i % 4 === 0 ? 'twinkle' : ''}" style="animation-delay:${(r() * 3).toFixed(2)}s" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${rad.toFixed(1)}" fill="#fdf6dc"/>`;
    }
    return s;
  };
  const clock = (cx, cy, r, face, rim, hand) => {
    let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${face}" stroke="${rim}" stroke-width="${r * 0.11}"/>`;
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6, r1 = r * (i % 3 ? 0.8 : 0.7), r2 = r * 0.88;
      s += `<line x1="${(cx + Math.sin(a) * r1).toFixed(1)}" y1="${(cy - Math.cos(a) * r1).toFixed(1)}" x2="${(cx + Math.sin(a) * r2).toFixed(1)}" y2="${(cy - Math.cos(a) * r2).toFixed(1)}" stroke="${hand}" stroke-width="${i % 3 ? 3 : 6}" stroke-linecap="round"/>`;
    }
    s += `<line class="clock-h" data-c="${cx},${cy}" x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - r * 0.48}" stroke="${hand}" stroke-width="${r * 0.08}" stroke-linecap="round"/>`;
    s += `<line class="clock-m" data-c="${cx},${cy}" x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - r * 0.72}" stroke="${hand}" stroke-width="${r * 0.05}" stroke-linecap="round"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${r * 0.07}" fill="#c2663f"/>`;
    return s;
  };

  /* ---------------- cat scenes (vertical) ---------------- */
  const C = { wall: '#f3e6d3', wall2: '#ead7bd', wood: '#c98b52', woodD: '#a86b3a', terra: '#c2663f', ochre: '#e0a54a', cream: '#fff8ee', leaf: '#6f8f5a', leafD: '#55764a', blue: '#9cc0d4' };

  const post = (from = 0) => {
    let s = `<rect x="1330" y="${from}" width="70" height="${1000 - from}" fill="#d9b98a"/>`;
    for (let y = from - 10; y < 1000; y += 22) s += `<path d="M1330 ${Math.max(y, from)} q35 14 70 0" stroke="#b8945f" stroke-width="5" fill="none"/>`;
    return s;
  };
  const shelf = (x, y, w) => `
    <path d="M${x + 30} ${y + 24} l0 46 l46 -46z M${x + w - 30} ${y + 24} l0 46 l-46 -46z" fill="${C.woodD}"/>
    <rect x="${x}" y="${y}" width="${w}" height="26" rx="7" fill="${C.wood}"/>
    <rect x="${x}" y="${y + 18}" width="${w}" height="8" rx="4" fill="${C.woodD}" opacity=".5"/>`;
  const pawTrail = (pts) => pts.map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})" fill="${C.wall2}"><ellipse cx="0" cy="8" rx="11" ry="9"/><circle cx="-11" cy="-5" r="4.5"/><circle cx="-4" cy="-12" r="4.5"/><circle cx="4" cy="-12" r="4.5"/><circle cx="11" cy="-5" r="4.5"/></g>`).join('');

  const catScenes = [
    // 0 — room, floor level
    () => {
      let planks = '';
      for (let row = 0; row < 3; row++) for (let x = (row % 2) * 120 - 120; x < 1600; x += 240) planks += `<path d="M${x} ${880 + row * 44} v-20" stroke="${C.woodD}" stroke-width="4"/>`;
      return `
      <rect width="1600" height="1000" fill="${C.wall}"/>
      <rect y="610" width="1600" height="250" fill="${C.wall2}"/>
      <path d="M0 612 H1600" stroke="${C.woodD}" stroke-width="6"/>
      <path d="M110 530 V310 A180 180 0 0 1 470 310 V530Z" fill="#cfe3ea" stroke="${C.wood}" stroke-width="16"/>
      <circle cx="380" cy="250" r="32" fill="#f6d27a"/>
      <path d="M150 520 q60 -90 140 -60 q70 -70 150 10 V530 H150Z" fill="#a9c79a" opacity=".8"/>
      <path d="M290 132 V530 M110 360 H470" stroke="${C.wood}" stroke-width="10"/>
      <path d="M86 118 C 140 220, 120 420, 170 560 L 80 560 Z" fill="${C.ochre}" opacity=".9"/>
      <rect x="565" y="200" width="190" height="150" fill="${C.cream}" stroke="${C.woodD}" stroke-width="10"/>
      <path d="M604 276 q42 -40 92 0 q-50 40 -92 0z M694 276 l26 -18 v36z" fill="${C.blue}"/><circle cx="628" cy="272" r="4" fill="${INK}"/>
      <path d="M1000 0 V112" stroke="${INK}" stroke-width="4"/>
      <polygon points="935,176 1065,176 1190,640 810,640" fill="#fff3c4" opacity=".35"/>
      <path d="M928 174 Q1000 92 1072 174Z" fill="${C.terra}"/><ellipse cx="1000" cy="175" rx="72" ry="10" fill="${C.ochre}"/>
      <rect y="860" width="1600" height="140" fill="${C.wood}"/>
      <path d="M0 860 H1600 M0 904 H1600 M0 948 H1600" stroke="${C.woodD}" stroke-width="4"/>${planks}
      ${post()}
      <rect x="1290" y="842" width="150" height="26" rx="8" fill="${C.woodD}"/>
      <rect x="722" y="748" width="516" height="124" rx="62" fill="${C.terra}"/>
      ${Array.from({ length: 12 }, (_, k) => `<path d="M${770 + k * 38} 776 q-8 44 0 84" stroke="#a8522f" stroke-width="4" fill="none"/>`).join('')}
      <ellipse cx="980" cy="760" rx="236" ry="30" fill="${C.cream}"/>
      <path d="M760 760 q220 30 440 0" stroke="${C.wall2}" stroke-width="4" fill="none"/>
      <path d="M556 828 q12 -12 40 -12 h16 q28 0 40 12 l-8 26 q-40 10 -80 0z" fill="#c98b52"/><path d="M546 830 h112 l-10 30 h-92z" fill="${C.blue}"/>
      <ellipse cx="410" cy="908" rx="28" ry="16" fill="#a7a19a"/><circle cx="392" cy="896" r="7" fill="#c4bdb4"/><circle cx="386" cy="906" r="2.5" fill="${INK}"/>
      <path d="M438 910 q30 4 40 -14" stroke="#a7a19a" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M1468 766 h104 l-14 104 h-76z" fill="${C.terra}"/>
      <path d="M1520 766 C 1490 700, 1450 690, 1440 640 C 1480 650, 1510 690, 1520 740 C 1524 680, 1540 640, 1580 610 C 1576 670, 1550 710, 1522 766Z" fill="${C.leaf}"/>
      <path d="M1520 766 C 1530 720, 1560 700, 1600 690 C 1590 730, 1560 750, 1524 766Z" fill="${C.leafD}"/>
      <text x="980" y="530" text-anchor="middle" font-family="Caveat, cursive" font-size="58" font-weight="700" fill="${C.woodD}" opacity=".8">№ 3</text>
      <path d="M930 548 q50 14 100 0" stroke="${C.woodD}" stroke-width="4" fill="none" opacity=".6"/>`;
    },
    // 1 — heights
    () => `
      <defs><pattern id="dotsC" width="64" height="64" patternUnits="userSpaceOnUse"><circle cx="32" cy="32" r="4" fill="${C.wall2}"/></pattern></defs>
      <rect width="1600" height="1000" fill="${C.wall}"/><rect width="1600" height="1000" fill="url(#dotsC)"/>
      ${pawTrail([[640, 900, -10], [560, 820, 8], [600, 700, -6], [520, 620, 10]])}
      ${shelf(380, 540, 240)}${shelf(1000, 420, 270)}${shelf(560, 230, 250)}
      <path d="M880 0 V300" stroke="${INK}" stroke-width="2.5"/>
      <path d="M880 300 c-24 30 -18 70 0 96 c18 -26 24 -66 0 -96z" fill="${C.terra}"/><path d="M880 312 v80" stroke="${C.cream}" stroke-width="3"/>
      <path d="M1032 0 V150 M1296 0 V150" stroke="${INK}" stroke-width="3"/>
      <path d="M1032 150 Q1164 300 1296 150 L1296 176 Q1164 330 1032 176Z" fill="${C.ochre}"/>
      <path d="M1060 186 Q1164 280 1270 186" stroke="${C.terra}" stroke-width="5" fill="none" stroke-dasharray="14 12"/>
      ${[[120, 650, -6], [270, 690, 5], [170, 820, 3]].map(([x, y, a]) => `<g transform="rotate(${a} ${x + 60} ${y + 70})"><rect x="${x}" y="${y}" width="120" height="140" fill="${C.cream}" stroke="${C.wall2}" stroke-width="3"/><rect x="${x + 12}" y="${y + 12}" width="96" height="92" fill="${C.blue}" opacity=".55"/><path d="M${x + 40} ${y + 104} q20 -50 40 0z M${x + 44} ${y + 64} l4 -12 l8 9 M${x + 76} ${y + 64} l-4 -12 l-8 9" fill="${INK}" stroke="${INK}" stroke-width="3" opacity=".75"/><circle cx="${x + 60}" cy="${y + 4}" r="7" fill="${C.terra}"/></g>`).join('')}
      ${shelf(700, 758, 560)}
      <circle cx="790" cy="742" r="14" fill="${C.terra}"/><path d="M800 734 q24 -20 40 6" stroke="${C.terra}" stroke-width="3" fill="none"/>
      ${post()}`,
    // 2 — day
    () => `
      <rect width="1600" height="1000" fill="#f6e7cf"/>
      <polygon points="1600,0 1240,0 690,1000 1320,1000" fill="#fff4d6" opacity=".6"/>
      ${clock(1060, 280, 128, C.cream, C.woodD, INK)}
      <path d="M470 0 V170" stroke="${INK}" stroke-width="3"/>
      <path d="M430 170 h80 l-10 70 h-60z" fill="${C.terra}"/>
      <path d="M440 236 C 420 300, 450 360, 430 430 M470 240 C 480 320, 460 400, 486 470 M496 236 C 520 290, 506 340, 530 380" stroke="${C.leaf}" stroke-width="7" fill="none" stroke-linecap="round"/>
      ${[[432, 300], [450, 380], [474, 330], [482, 420], [516, 330]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="9" fill="${C.leafD}" transform="rotate(30 ${x} ${y})"/>`).join('')}
      ${shelf(700, 758, 560)}
      <ellipse cx="1010" cy="760" rx="130" ry="8" fill="#fff1b8" opacity=".9"/>
      <path d="M770 758 q40 -36 80 0z" fill="${C.blue}"/><path d="M778 742 q32 -10 64 0" stroke="${C.wood}" stroke-width="8" stroke-linecap="round"/>
      <rect x="1150" y="690" width="70" height="68" rx="16" fill="#e8eef0" stroke="${C.blue}" stroke-width="4"/><path d="M1185 690 q0 -30 14 -36" stroke="${C.blue}" stroke-width="5" fill="none"/>
      <path d="M150 700 h220 v150 h-220z" fill="${INK}" opacity=".9"/><path d="M168 740 h120 M168 780 h160 M168 820 h90" stroke="${C.cream}" stroke-width="5" stroke-linecap="round" opacity=".7"/>
      ${post()}`,
    // 3 — window home, night
    () => `
      <defs><linearGradient id="skyC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#151c38"/><stop offset="1" stop-color="#3b4a7c"/></linearGradient></defs>
      <rect width="1600" height="1000" fill="#2f2b42"/>
      ${(() => { let d = 'M0 100', b = ''; for (let x = 0; x < 1600; x += 200) { d += ` Q${x + 100} 170 ${x + 200} 100`; [0.25, 0.5, 0.75].forEach((t, j) => { const bx = x + 200 * t, by = 100 + 140 * (1 - t) * t; b += `<path d="M${bx} ${by.toFixed(0)} v10" stroke="#6b5a4a" stroke-width="3"/><circle class="bulb" style="animation-delay:${((x / 200 + j) % 5) * 0.4}s" cx="${bx}" cy="${(by + 18).toFixed(0)}" r="9" fill="#f6c86a"/>`; }); } return `<path d="${d}" stroke="#6b5a4a" stroke-width="3" fill="none"/>${b}`; })()}
      <rect x="600" y="110" width="720" height="648" fill="url(#skyC)"/>
      ${stars(46, 610, 120, 700, 360, 7)}
      <circle cx="1180" cy="230" r="46" fill="#f4ecd0"/><circle cx="1166" cy="220" r="8" fill="#e2d7b4"/><circle cx="1196" cy="246" r="6" fill="#e2d7b4"/>
      <path d="M600 758 V600 h70 v-40 h60 v198 M760 758 V640 h80 v118 M1000 758 V610 h90 v148 M1160 758 V650 h70 v-30 h90 v138Z" fill="#1a1f33"/>
      <rect x="838" y="350" width="10" height="408" fill="#1a1f33"/><ellipse cx="843" cy="520" rx="38" ry="12" fill="#1a1f33"/><ellipse cx="843" cy="450" rx="24" ry="9" fill="#1a1f33"/>
      <path d="M843 350 V300" stroke="#1a1f33" stroke-width="4"/><circle class="twinkle" cx="843" cy="298" r="5" fill="#e8574a"/>
      <path d="M1090 758 V700 q55 -80 110 0 V758Z" fill="#1a1f33"/><path d="M1145 640 v-18" stroke="#1a1f33" stroke-width="4"/>
      ${[[620, 620], [640, 660], [700, 590], [785, 670], [810, 700], [1020, 640], [1050, 690], [1180, 680], [1260, 700], [1290, 650]].map(([x, y]) => `<rect x="${x}" y="${y}" width="10" height="12" fill="#f6c86a" opacity=".85"/>`).join('')}
      <path d="M960 110 V758 M600 430 H1320" stroke="#5a4a3a" stroke-width="12"/>
      <rect x="600" y="110" width="720" height="648" fill="none" stroke="#5a4a3a" stroke-width="18"/>
      <path d="M540 96 C 620 300, 560 560, 650 770 L 540 770Z" fill="#8a5a3a"/><path d="M1380 96 C 1300 300, 1360 560, 1270 770 L 1380 770Z" fill="#8a5a3a"/>
      <rect x="560" y="756" width="800" height="34" rx="8" fill="#8a6a4c"/><rect x="560" y="756" width="800" height="9" rx="4" fill="#a88566"/>
      ${post(300)}
      <rect x="1296" y="282" width="138" height="26" rx="8" fill="${C.wood}"/>
      <rect x="1458" y="120" width="20" height="40" fill="#cfc8bd"/>
      <path d="M1430 160 h76 a38 30 0 0 1 -76 0z" fill="#e9e4dc"/><circle cx="1468" cy="176" r="12" fill="#1a1f33"/><circle class="led" cx="1492" cy="166" r="5" fill="#e8574a"/>`,
  ];

  /* ---------------- dog scenes (horizontal) ---------------- */
  const D = { sky1: '#bfe4ef', sky2: '#eaf6f0', grass: '#7cb560', grassD: '#5e9a48', deep: '#23402e', wood: '#b9784a', ball: '#f2c230', red: '#c9483b', white: '#fffaf0', water: '#7cc6d6', sage: '#e7efe2' };

  const chinar = (x, y, s = 1) => `
    <rect x="${x - 18 * s}" y="${y}" width="${36 * s}" height="${330 * s}" rx="${10 * s}" fill="#8b6b4a"/>
    <path d="M${x} ${y + 120 * s} l${-70 * s} ${-70 * s} M${x} ${y + 80 * s} l${60 * s} ${-60 * s}" stroke="#8b6b4a" stroke-width="${14 * s}" stroke-linecap="round"/>
    ${[[-110, -40, 120], [0, -110, 140], [110, -40, 120], [-50, 30, 110], [60, 30, 110]].map(([dx, dy, r]) => `<circle cx="${x + dx * s}" cy="${y + dy * s}" r="${r * s}" fill="${D.grassD}"/>`).join('')}
    ${[[-80, -70, 60], [30, -140, 60], [100, -60, 50]].map(([dx, dy, r]) => `<circle cx="${x + dx * s}" cy="${y + dy * s}" r="${r * s}" fill="${D.grass}" opacity=".8"/>`).join('')}`;
  const fence = (y) => {
    let s = `<rect y="${y + 30}" width="1600" height="14" fill="#e6dac3"/><rect y="${y + 80}" width="1600" height="14" fill="#e6dac3"/>`;
    for (let x = 6; x < 1600; x += 52) s += `<path d="M${x} ${y + 120} V${y + 12} l17 -18 l17 18 V${y + 120}Z" fill="#f3ead8"/>`;
    return s;
  };
  const tufts = (y, seed) => { const r = seeded(seed); let s = ''; for (let i = 0; i < 22; i++) { const x = r() * 1600, yy = y + r() * 120; s += `<path d="M${x.toFixed(0)} ${yy.toFixed(0)} l-8 -18 M${x.toFixed(0)} ${yy.toFixed(0)} l0 -24 M${x.toFixed(0)} ${yy.toFixed(0)} l8 -18" stroke="${D.grassD}" stroke-width="4" stroke-linecap="round"/>`; } return s; };

  const dogScenes = [
    // 0 — room
    () => `
      <rect width="1600" height="1000" fill="${D.sage}"/>
      ${Array.from({ length: 20 }, (_, k) => `<rect x="${k * 80}" y="0" width="38" height="830" fill="#dfe9d8"/>`).join('')}
      <circle cx="270" cy="400" r="150" fill="#bfe3ee" stroke="#8a5a3a" stroke-width="18"/>
      <circle cx="230" cy="470" r="70" fill="${D.grass}"/><circle cx="320" cy="440" r="50" fill="${D.grassD}"/><circle cx="330" cy="330" r="26" fill="#f6d36b"/>
      <path d="M270 250 V550 M120 400 H420" stroke="#8a5a3a" stroke-width="10"/>
      <path d="M980 0 V118" stroke="${INK}" stroke-width="4"/><path d="M920 180 Q980 96 1040 180Z" fill="${D.red}"/><ellipse cx="980" cy="181" rx="62" ry="9" fill="${D.ball}"/>
      <polygon points="925,184 1035,184 1160,700 800,700" fill="#fff8d8" opacity=".35"/>
      <rect x="560" y="220" width="200" height="140" fill="${D.white}" stroke="#8a5a3a" stroke-width="10"/>
      <path d="M610 300 h100 M600 290 a12 12 0 1 1 10 10 a12 12 0 1 1 -10 -10 M720 290 a12 12 0 1 0 -10 10 a12 12 0 1 0 10 -10" stroke="${D.wood}" stroke-width="14" stroke-linecap="round" fill="none"/>
      <rect x="1180" y="300" width="300" height="18" rx="9" fill="#8a5a3a"/>
      ${[1220, 1320, 1420].map(x => `<path d="M${x} 318 v22" stroke="#8a5a3a" stroke-width="8" stroke-linecap="round"/>`).join('')}
      <path d="M1220 340 C 1200 420, 1250 470, 1230 560" stroke="${D.red}" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M1300 340 h44 l40 150 h-124z" fill="${D.ball}"/><path d="M1300 340 l-30 70 M1344 340 l30 70" stroke="#d4a51e" stroke-width="6"/>
      <rect y="830" width="1600" height="22" fill="#f7f3ea"/>
      <rect y="850" width="1600" height="150" fill="#d9b48a"/>
      <path d="M0 900 H1600 M0 950 H1600" stroke="#c49c70" stroke-width="4"/>
      <ellipse cx="920" cy="918" rx="370" ry="52" fill="${D.red}"/><ellipse cx="920" cy="918" rx="300" ry="38" fill="none" stroke="${D.ball}" stroke-width="10"/>
      <rect x="1180" y="770" width="380" height="104" rx="52" fill="#5c8f6a"/><ellipse cx="1370" cy="784" rx="160" ry="24" fill="#f3efe4"/>
      <path d="M596 826 h108 l-10 30 h-88z" fill="#7fa8c2"/><ellipse cx="650" cy="827" rx="50" ry="7" fill="${D.water}"/>
      <path d="M720 952 c30 -20 60 20 100 0 c30 -16 60 16 90 0" stroke="#d9c5a0" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="716" cy="954" r="12" fill="${D.red}"/><circle cx="914" cy="950" r="12" fill="${D.red}"/>`,
    // 1 — yard
    () => `
      <defs><linearGradient id="skyD1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${D.sky1}"/><stop offset="1" stop-color="${D.sky2}"/></linearGradient></defs>
      <rect width="1600" height="1000" fill="url(#skyD1)"/>
      <circle cx="1350" cy="170" r="62" fill="#f6d36b"/>
      <g class="cloud"><ellipse cx="300" cy="170" rx="90" ry="34" fill="#fff"/><ellipse cx="360" cy="150" rx="60" ry="36" fill="#fff"/></g>
      <g class="cloud slow"><ellipse cx="820" cy="110" rx="80" ry="28" fill="#fff"/><ellipse cx="770" cy="96" rx="46" ry="28" fill="#fff"/></g>
      <path d="M0 640 L180 470 L330 560 L520 400 L720 580 L900 470 L1100 590 L1300 430 L1480 560 L1600 500 V700 H0Z" fill="#a9c9d6"/>
      <path d="M520 400 l-40 38 l30 -6 l10 20 l20 -30 l20 14z M1300 430 l-34 32 l26 -4 l10 16 l16 -24 l18 10z" fill="#fff" opacity=".85"/>
      <path d="M0 700 Q400 620 800 690 T1600 670 V760 H0Z" fill="#9cc58a"/>
      ${chinar(200, 380, 1)}${chinar(1440, 400, 0.9)}
      ${fence(640)}
      <rect y="760" width="1600" height="240" fill="${D.grass}"/>
      ${tufts(800, 3)}
      <ellipse cx="330" cy="935" rx="270" ry="58" fill="${D.water}" stroke="${D.white}" stroke-width="14"/>
      <path class="ripple" d="M200 930 q40 -14 80 0 q40 14 80 0" stroke="#fff" stroke-width="5" fill="none" opacity=".8"/>
      <path class="ripple slow" d="M300 960 q30 -10 60 0 q30 10 60 0" stroke="#fff" stroke-width="4" fill="none" opacity=".7"/>
      <rect x="1360" y="770" width="12" height="90" fill="${D.white}"/><rect x="1520" y="770" width="12" height="90" fill="${D.white}"/>
      <rect x="1350" y="790" width="192" height="14" fill="${D.red}"/>${[1380, 1430, 1480].map(x => `<rect x="${x}" y="790" width="24" height="14" fill="${D.white}"/>`).join('')}
      <circle cx="1240" cy="884" r="26" fill="${D.ball}"/><path d="M1218 870 q22 14 44 0 M1218 898 q22 -14 44 0" stroke="#fff" stroke-width="4" fill="none"/>`,
    // 2 — day
    () => `
      <defs><linearGradient id="skyD2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dcae"/><stop offset="1" stop-color="#fdf4e3"/></linearGradient></defs>
      <rect width="1600" height="1000" fill="url(#skyD2)"/>
      <circle cx="260" cy="210" r="74" fill="#f6c45a"/>
      <path d="M0 700 Q200 600 420 690 Q640 610 880 690 Q1120 600 1360 680 Q1500 630 1600 660 V780 H0Z" fill="#6ea85a"/>
      ${chinar(380, 360, 1.15)}
      <rect y="760" width="1600" height="240" fill="${D.grass}"/>
      <ellipse cx="380" cy="840" rx="300" ry="40" fill="${D.grassD}" opacity=".7"/>
      <rect x="220" y="760" width="300" height="20" rx="6" fill="${D.wood}"/><rect x="220" y="730" width="300" height="14" rx="6" fill="${D.wood}"/>
      <path d="M240 780 v60 M500 780 v60" stroke="#8a5a3a" stroke-width="10" stroke-linecap="round"/>
      ${tufts(820, 11)}
      ${[[640, 900], [760, 940], [900, 910], [1060, 950], [1200, 915]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="44" ry="14" fill="#e7dcc4"/>`).join('')}
      <rect x="560" y="780" width="160" height="60" rx="8" fill="${D.wood}"/><path d="M580 780 q30 -26 60 0z M640 780 q30 -26 60 0z" fill="#7fa8c2"/>
      <rect x="1242" y="440" width="18" height="410" fill="#2f4a3a"/><path d="M1220 850 h62 l-10 -30 h-42z" fill="#2f4a3a"/>
      ${clock(1251, 380, 80, D.white, '#2f4a3a', INK)}`,
    // 3 — window home, night
    () => `
      <defs>
        <linearGradient id="skyD3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#111733"/><stop offset="1" stop-color="#2c3a63"/></linearGradient>
        <radialGradient id="glowD3"><stop offset="0" stop-color="#f6c86a" stop-opacity=".55"/><stop offset="1" stop-color="#f6c86a" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="1600" height="1000" fill="url(#skyD3)"/>
      ${stars(60, 0, 0, 1600, 320, 19)}
      <circle cx="260" cy="170" r="50" fill="#f4ecd0"/><circle cx="282" cy="160" r="46" fill="#1a2244"/>
      <path d="M330 340 L880 180 L1430 340Z" fill="#2a3445"/>
      <rect x="380" y="330" width="1000" height="440" fill="#3c4a5e"/>
      ${[[440, 420], [580, 420], [1060, 420], [1200, 420], [440, 580], [1200, 580]].map(([x, y], k) => `<rect x="${x}" y="${y}" width="100" height="110" rx="6" fill="${k % 3 === 1 ? '#27313f' : '#f6c86a'}"/><path d="M${x + 50} ${y} v110 M${x} ${y + 55} h100" stroke="#3c4a5e" stroke-width="6"/>`).join('')}
      <path d="M800 770 V610 a80 80 0 0 1 160 0 V770Z" fill="#f6c86a"/><path d="M880 530 V770" stroke="#d8a64a" stroke-width="5"/>
      <rect x="760" y="360" width="240" height="64" rx="10" fill="${D.red}"/>
      <text x="880" y="405" text-anchor="middle" font-family="Literata, Georgia, serif" font-weight="700" font-size="38" letter-spacing="6" fill="${D.white}">PANJA</text>
      <rect x="1350" y="372" width="16" height="30" fill="#9aa3ad"/>
      <path d="M1326 402 h64 a32 26 0 0 1 -64 0z" fill="#d8dde2"/><circle cx="1358" cy="416" r="10" fill="#111733"/><circle class="led" cx="1380" cy="408" r="5" fill="#e8574a"/>
      <rect y="770" width="1600" height="230" fill="#2d4a33"/>
      <ellipse cx="880" cy="800" rx="170" ry="22" fill="#f6c86a" opacity=".25"/>
      <circle cx="1490" cy="560" r="200" fill="url(#glowD3)"/>
      <rect x="1484" y="560" width="12" height="290" fill="#1c2432"/><path d="M1466 520 h48 l-8 44 h-32z" fill="#f6c86a"/><path d="M1460 520 h60 l-30 -24z" fill="#1c2432"/>
      ${Array.from({ length: 12 }, (_, k) => `<circle class="firefly" style="animation-delay:${(k * 0.37).toFixed(2)}s" cx="${120 + k * 120}" cy="${820 + (k % 3) * 40}" r="4" fill="#f9f1a5"/>`).join('')}`,
  ];

  /* ---------------- webcam mini scenes ---------------- */
  const camScene = (kind, room) => {
    if (room === 1) {
      return `<rect width="400" height="240" fill="#4b4a52"/>
        <path d="M0 240 L150 120 H250 L400 240Z" fill="#6b6870"/>
        <path d="M150 120 V20 H250 V120" fill="#5c5a63"/>
        <rect x="60" y="70" width="60" height="120" fill="#3a3940" transform="skewY(-12)"/>
        <rect x="290" y="40" width="60" height="120" fill="#3a3940" transform="skewY(12)"/>
        <circle cx="200" cy="60" r="10" fill="#fff6c8"/><circle cx="200" cy="60" r="34" fill="#fff6c8" opacity=".25"/>
        <path d="M188 200 l6 -10 l6 10 M204 214 l6 -10 l6 10" stroke="#2c2b30" stroke-width="4" fill="none"/>`;
    }
    const bed = kind === 'cat'
      ? `<rect x="80" y="160" width="250" height="64" rx="32" fill="#8a6a5a"/><ellipse cx="205" cy="166" rx="116" ry="16" fill="#cbbcae"/>`
      : `<rect x="60" y="164" width="290" height="62" rx="30" fill="#5c7a66"/><ellipse cx="205" cy="168" rx="130" ry="16" fill="#cfd8cc"/>`;
    const sleeper = kind === 'cat' ? `<svg x="120" y="60" width="170" height="170" viewBox="0 0 240 240">${catSleep}</svg>` : `<svg x="95" y="76" width="210" height="158" viewBox="0 0 320 240">${dogSleep}</svg>`;
    return `<rect width="400" height="240" fill="#5d5650"/><rect y="200" width="400" height="40" fill="#7a6f66"/>
      <rect x="290" y="30" width="80" height="90" fill="#2a2d3a" stroke="#857a70" stroke-width="6"/><circle cx="345" cy="55" r="9" fill="#d8d4c0"/>
      ${bed}<g class="cam-sleeper">${sleeper}</g>`;
  };

  window.ART = { pet, icon, catScenes, dogScenes, camScene };
})();
