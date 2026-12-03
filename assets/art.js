/* Original, code-drawn scenes. Every piece carries a delay (--d) so the picture builds itself in stages
   when its page becomes active (see invite.css). */
(function () {
  const rnd = (seed) => { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
  const d = (t) => `style="--d:${t.toFixed(2)}s"`;

  const themes = {
    haldi:   { sky: "#fbe3a0", far: "#f1c96a", mid: "#e5b44c", arch: "#fff4cf", line: "#b87a10", f1: "#f2a900", f2: "#fff", c1: "#f2c230", c2: "#fff3c7", lant: "#f2a900", ground: "#e2b550", orb: "#f08a1c", orbY: 120 },
    sangeet: { sky: "#2d1b4e", far: "#4a2c78", mid: "#5f3b94", arch: "#f6ebfa", line: "#d9a441", f1: "#e0559f", f2: "#ffe4f2", c1: "#6b2f86", c2: "#e0559f", lant: "#e0559f", ground: "#3a2362", orb: "#f6ebd0", orbY: 90 },
    wedding: { sky: "#f4c2b8", far: "#e59c92", mid: "#cf7d73", arch: "#fdeeea", line: "#7a1f2b", f1: "#b3283c", f2: "#ffe9c2", c1: "#b3283c", c2: "#d9a441", lant: "#b3283c", ground: "#c98c3a", orb: "#f6b24a", orbY: 130 },
    cover:   { sky: "#f3eadb", far: "#e6d6b8", mid: "#d9c39a", arch: "#fff", line: "#b88a3e", f1: "#7a1f2b", f2: "#e9c35d", c1: "#7a1f2b", c2: "#e9c35d", lant: "#7a1f2b", ground: "#d8c9a8", orb: "#e9c35d", orbY: 125 }
  };

  function flower(cx, cy, r, c1, c2, t) {
    let petals = "";
    for (let i = 0; i < 6; i++) {
      const a = i * 60 * Math.PI / 180, px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r;
      petals += `<ellipse cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" rx="${r * .85}" ry="${r * .5}" transform="rotate(${i * 60} ${px.toFixed(1)} ${py.toFixed(1)})" fill="${c1}"/>`;
    }
    return `<g class="pop" ${d(t)}>${petals}<circle cx="${cx}" cy="${cy}" r="${r * .55}" fill="${c2}"/></g>`;
  }

  function vine(side, t0, color) {
    // a vine that draws itself down the side of the arch, with flowers popping along it
    const x = side === "L" ? 20 : 300, dir = side === "L" ? 1 : -1;
    const path = `M${x} 0 C${x + dir * 34} 50, ${x - dir * 6} 100, ${x + dir * 28} 160 S${x + dir * 6} 230, ${x + dir * 30} 290`;
    return `<path class="draw" style="--len:340;--d:${t0}s" d="${path}" fill="none" stroke="#3f6b3a" stroke-width="2.5" stroke-linecap="round"/>`;
  }

  function lantern(x, len, color, t) {
    return `<g class="dropin" ${d(t)}><g class="swing" style="--s:${(x % 5) * .3}s">
      <line x1="${x}" y1="-300" x2="${x}" y2="${len}" stroke="#7a5a2a" stroke-width="1.5"/>
      <rect x="${x - 10}" y="${len}" width="20" height="5" fill="#7a5a2a"/>
      <path d="M${x - 11} ${len + 5} Q${x - 16} ${len + 22} ${x - 8} ${len + 40} L${x + 8} ${len + 40} Q${x + 16} ${len + 22} ${x + 11} ${len + 5}Z" fill="${color}"/>
      <path d="M${x - 5} ${len + 8} Q${x - 8} ${len + 22} ${x - 4} ${len + 38}" stroke="#ffffff55" stroke-width="2" fill="none"/>
      <rect x="${x - 8}" y="${len + 40}" width="16" height="4" fill="#7a5a2a"/>
    </g></g>`;
  }

  function garland(x, len, t, color) {
    let beads = "";
    for (let i = 0; i < len; i += 11) beads += `<circle cx="${x}" cy="${i + 6}" r="5" fill="${color}"/>`;
    return `<g class="dropin" ${d(t)}><g class="swing" style="--s:${(x % 7) * .25}s"><line x1="${x}" y1="-300" x2="${x}" y2="${len}" stroke="#3f6b3a" stroke-width="1"/>${beads}</g></g>`;
  }

  function person(x, y, cloth, accent, skin, hair, fromLeft, t, female) {
    const body = female
      ? `<path d="M-20 -50 Q0 -58 20 -50 L36 22 L-36 22Z" fill="${cloth}"/><path d="M-20 -50 Q0 -58 20 -50 L24 -30 L-24 -30Z" fill="${accent}"/><path d="M-6 -52 Q18 -40 30 6" stroke="${accent}" stroke-width="5" fill="none"/>`
      : `<path d="M-22 -52 Q0 -60 22 -52 L26 22 L-26 22Z" fill="${cloth}"/><rect x="-3" y="-50" width="6" height="70" fill="${accent}"/>`;
    const hairShape = female
      ? `<path d="M-15 -72 Q0 -96 15 -72 L16 -54 Q10 -66 0 -66 Q-10 -66 -16 -54Z" fill="${hair}"/><circle cx="0" cy="-78" r="3" fill="${accent}"/>`
      : `<path d="M-14 -72 Q0 -92 14 -72 Q10 -80 0 -80 Q-10 -80 -14 -72Z" fill="${hair}"/>`;
    return `<g transform="translate(${x} ${y})"><g class="${fromLeft ? "walkL" : "walkR"}" ${d(t)}><g class="bob" style="--s:${female ? .2 : 0}s">
      <circle cx="0" cy="-70" r="14" fill="${skin}"/>${hairShape}${body}
      <rect x="-12" y="22" width="9" height="30" fill="${skin}"/><rect x="3" y="22" width="9" height="30" fill="${skin}"/>
    </g></g></g>`;
  }

  function diya(x, y, t) {
    return `<g class="pop" ${d(t)}><path d="M${x - 9} ${y} Q${x} ${y + 9} ${x + 9} ${y}Z" fill="#a8541e"/>
      <path class="flame" style="--s:${(x % 4) * .15}s" d="M${x} ${y - 3} Q${x - 5} ${y - 11} ${x} ${y - 18} Q${x + 5} ${y - 11} ${x} ${y - 3}Z" fill="#ffb02e"/></g>`;
  }

  function palace(t, c) {
    // layered silhouette skyline: chhatris, domes, towers
    return `<g class="rise" ${d(t)}>
      <rect x="0" y="236" width="320" height="120" fill="${c.far}"/>
      <path d="M10 236 V204 H28 V236Z M40 236 V196 Q40 180 54 180 Q68 180 68 196 V236Z M80 236 V210 H110 V236Z M120 236 V190 L132 170 L144 190 V236Z M176 236 V190 L188 170 L200 190 V236Z M210 236 V210 H240 V236Z M252 236 V196 Q252 180 266 180 Q280 180 280 196 V236Z M292 236 V204 H310 V236Z" fill="${c.mid}"/>
      <circle cx="54" cy="178" r="3" fill="${c.line}"/><circle cx="266" cy="178" r="3" fill="${c.line}"/>
    </g>`;
  }

  function butterflies(c) {
    return [0, 1, 2].map((i) => `<g class="flutter f${i}"><g class="wing"><path d="M0 0 Q-9 -8 -11 0 Q-9 7 0 2Z" fill="${i % 2 ? c.f1 : c.f2}"/><path d="M0 0 Q9 -8 11 0 Q9 7 0 2Z" fill="${i % 2 ? c.f1 : c.f2}"/></g></g>`).join("");
  }

  window.scene = function (key, seed) {
    const c = themes[key] || themes.wedding;
    const r = rnd(seed || 7);
    let flowers = "";
    for (let i = 0; i < 10; i++) {
      const left = i % 2 === 0;
      flowers += flower(left ? 14 + r() * 44 : 262 + r() * 44, 16 + r() * 190, 6 + r() * 6, c.f1, c.f2, 1.5 + i * .12);
    }
    const star = key === "sangeet"
      ? Array.from({ length: 14 }, () => `<circle class="twinkle" style="--s:${(r() * 2).toFixed(1)}s" cx="${(r() * 320).toFixed(0)}" cy="${(r() * 120).toFixed(0)}" r="1.4" fill="#fff"/>`).join("")
      : "";
    return `<svg viewBox="0 0 320 380" xmlns="http://www.w3.org/2000/svg" class="scene" role="img" aria-hidden="true">
      <defs><filter id="pcs" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="2.4" stdDeviation="1.8" flood-color="#3a1a10" flood-opacity=".3"/></filter>
      <filter id="grs" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .35 0 0 0 0 .25 0 0 0 0 .15 0 0 0 .1 0"/></filter></defs>
      <rect width="320" height="380" fill="${c.sky}"/>
      ${star}
      <circle class="sunrise" ${d(.1)} cx="160" cy="${c.orbY}" r="44" fill="${c.orb}"/>
      ${palace(.35, c)}
      <g class="fade" ${d(.7)}>
        <path d="M40 360 V170 Q40 60 160 60 Q280 60 280 170 V360Z" fill="${c.arch}"/></g>
      <path class="draw" style="--len:760;--d:.6s" d="M40 360 V170 Q40 60 160 60 Q280 60 280 170 V360" fill="none" stroke="${c.line}" stroke-width="3"/>
      <path class="draw" style="--len:700;--d:1s" d="M62 360 V176 Q62 84 160 84 Q258 84 258 176 V360" fill="none" stroke="${c.line}" stroke-width="1.5"/>
      <rect class="rise" ${d(.5)} x="0" y="350" width="320" height="30" fill="${c.ground}"/>
      ${vine("L", 1.1)}${vine("R", 1.3)}
      ${flowers}
      ${garland(80, 70, 1.6, c.f1)}${garland(240, 70, 1.75, c.f1)}
      ${lantern(120, 36, c.lant, 1.9)}${lantern(160, 56, c.lant, 2.0)}${lantern(200, 36, c.lant, 2.1)}
      ${person(112, 306, c.c1, c.c2, "#c8946a", "#2a1a12", true, 2.2, false)}
      ${person(208, 306, c.c2 === c.c1 ? "#d9a441" : c.c2, c.c1, "#c8946a", "#2a1a12", false, 2.4, true)}
      ${diya(70, 346, 3.0)}${diya(250, 346, 3.1)}${diya(160, 350, 3.2)}
      ${butterflies(c)}
      <rect class="grain" width="320" height="380" filter="url(#grs)"/>
    </svg>`;
  };

  window.sealSVG = function (initials) {
    const body = (cls, clip) => `<svg viewBox="0 0 120 120" class="seal ${cls}" xmlns="http://www.w3.org/2000/svg" ${clip ? `style="clip-path:${clip}"` : ""}>
      <circle cx="60" cy="60" r="54" fill="#8a1c2c"/><circle cx="60" cy="60" r="46" fill="none" stroke="#d9a441" stroke-width="2"/>
      <circle cx="60" cy="60" r="40" fill="none" stroke="#d9a441" stroke-width="1" stroke-dasharray="2 4"/>
      <text x="60" y="68" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="26" font-weight="700" fill="#f3d58a">${initials}</text></svg>`;
    return `<div class="seal-wrap" id="seal"><span class="ring"></span><span class="ring r2"></span>
      ${body("half l", "polygon(0 0,52% 0,46% 22%,56% 40%,48% 62%,57% 82%,50% 100%,0 100%)")}
      ${body("half r", "polygon(52% 0,100% 0,100% 100%,50% 100%,57% 82%,48% 62%,56% 40%,46% 22%)")}</div>`;
  };
})();
