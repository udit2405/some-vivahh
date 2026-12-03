/* Original, code-drawn scenes (flat shapes). Each element has class "p" so it can "paint in" one by one. */
(function () {
  const rnd = (seed) => { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };

  function flower(cx, cy, r, c1, c2) {
    let petals = "";
    for (let i = 0; i < 6; i++) {
      const a = (i * 60) * Math.PI / 180;
      petals += `<ellipse cx="${cx + Math.cos(a) * r}" cy="${cy + Math.sin(a) * r}" rx="${r * .85}" ry="${r * .5}" transform="rotate(${i * 60} ${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r})" fill="${c1}"/>`;
    }
    return `<g class="p">${petals}<circle cx="${cx}" cy="${cy}" r="${r * .55}" fill="${c2}"/></g>`;
  }

  function lantern(x, y, color) {
    return `<g class="p drop">
      <line x1="${x}" y1="0" x2="${x}" y2="${y}" stroke="#7a5a2a" stroke-width="1.5"/>
      <rect x="${x - 10}" y="${y}" width="20" height="5" fill="#7a5a2a"/>
      <path d="M${x - 11} ${y + 5} Q${x - 15} ${y + 22} ${x - 8} ${y + 40} L${x + 8} ${y + 40} Q${x + 15} ${y + 22} ${x + 11} ${y + 5}Z" fill="${color}"/>
      <rect x="${x - 8}" y="${y + 40}" width="16" height="4" fill="#7a5a2a"/>
    </g>`;
  }

  function arch(fill, stroke) {
    return `<g class="p"><path d="M40 360 V170 Q40 60 160 60 Q280 60 280 170 V360Z" fill="${fill}" stroke="${stroke}" stroke-width="3"/>
      <path d="M62 360 V176 Q62 84 160 84 Q258 84 258 176 V360Z" fill="none" stroke="${stroke}" stroke-width="1.5"/></g>`;
  }

  function person(x, y, s, cloth, skin, hair) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><g class="p rise">
      <circle cx="0" cy="-70" r="14" fill="${skin}"/>
      <path d="M-14 -72 Q0 -92 14 -72 Q10 -80 0 -80 Q-10 -80 -14 -72Z" fill="${hair}"/>
      <path d="M-22 -52 Q0 -60 22 -52 L30 20 L-30 20Z" fill="${cloth}"/>
      <rect x="-12" y="20" width="9" height="34" fill="${skin}"/><rect x="3" y="20" width="9" height="34" fill="${skin}"/>
    </g></g>`;
  }

  const themes = {
    haldi:   { sky: "#fbe9a6", arch: "#fff4cf", line: "#c78b18", flowers: ["#f2a900", "#fff"], cloth: ["#f2c230", "#fff3c7"], lant: "#f2a900", ground: "#e9c35d" },
    sangeet: { sky: "#e7d3f0", arch: "#f6ebfa", line: "#6b2f86", flowers: ["#d6479a", "#ffe4f2"], cloth: ["#6b2f86", "#d6479a"], lant: "#d6479a", ground: "#b98bd0" },
    wedding: { sky: "#f4c9c2", arch: "#fdeeea", line: "#7a1f2b", flowers: ["#b3283c", "#ffe9c2"], cloth: ["#b3283c", "#d9a441"], lant: "#b3283c", ground: "#d9a441" },
    cover:   { sky: "#f3eadb", arch: "#fff", line: "#b88a3e", flowers: ["#7a1f2b", "#e9c35d"], cloth: ["#7a1f2b", "#e9c35d"], lant: "#7a1f2b", ground: "#e2d6c1" }
  };

  window.scene = function (key, seed) {
    const t = themes[key] || themes.wedding;
    const r = rnd(seed || 7);
    let flowers = "";
    for (let i = 0; i < 9; i++) {
      const left = i % 2 === 0;
      flowers += flower(left ? 18 + r() * 40 : 262 + r() * 40, 20 + r() * 150, 7 + r() * 6, t.flowers[0], t.flowers[1]);
    }
    return `<svg viewBox="0 0 320 380" xmlns="http://www.w3.org/2000/svg" class="scene" role="img" aria-hidden="true">
      <rect width="320" height="380" fill="${t.sky}"/>
      ${arch(t.arch, t.line)}
      <rect class="p" x="0" y="350" width="320" height="30" fill="${t.ground}"/>
      ${lantern(95, 0, t.lant)}${lantern(160, 0, t.lant).replace('y1="0"', 'y1="0"')}${lantern(225, 0, t.lant)}
      ${person(125, 300, 1, t.cloth[0], "#c8946a", "#2a1a12")}
      ${person(195, 300, 1, t.cloth[1], "#c8946a", "#2a1a12")}
      ${flowers}
    </svg>`;
  };

  window.sealSVG = function (initials) {
    return `<svg viewBox="0 0 120 120" class="seal" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="54" fill="#8a1c2c"/><circle cx="60" cy="60" r="46" fill="none" stroke="#d9a441" stroke-width="2"/>
      <circle cx="60" cy="60" r="40" fill="none" stroke="#d9a441" stroke-width="1" stroke-dasharray="2 4"/>
      <text x="60" y="68" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="26" font-weight="700" fill="#f3d58a">${initials}</text></svg>`;
  };
})();
