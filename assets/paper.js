/* Some Vivahh — paper-craft invitation designs, drawn in SVG (original artwork).
   Paper.card(design, couple) returns a 180×380 phone-shaped invitation. */
(function () {
  const defs = `<defs>
    <filter id="pc" x="-15%" y="-15%" width="130%" height="140%"><feDropShadow dx="0" dy="2" stdDeviation="1.4" flood-color="#3a1a10" flood-opacity=".28"/></filter>
    <filter id="pc2" x="-15%" y="-15%" width="130%" height="140%"><feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#2a1008" flood-opacity=".3"/></filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .35 0 0 0 0 .25 0 0 0 0 .15 0 0 0 .09 0"/></filter>
    <linearGradient id="foil" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a97a2c"/><stop offset=".3" stop-color="#f1d690"/><stop offset=".55" stop-color="#b8893a"/><stop offset=".8" stop-color="#ecca74"/><stop offset="1" stop-color="#a97a2c"/></linearGradient>
    <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9cc7c9"/><stop offset="1" stop-color="#5e9aa0"/></linearGradient>
  </defs>`;

  /* ---------- small helpers ---------- */
  const g = (inner, f = "pc", extra = "") => `<g filter="url(#${f})" ${extra}>${inner}</g>`;
  const petals = (cx, cy, n, r, rx, ry, fill, rot = 0) => Array.from({ length: n }, (_, i) => {
    const a = rot + i * 360 / n, rad = a * Math.PI / 180, px = cx + Math.cos(rad) * r, py = cy + Math.sin(rad) * r;
    return `<ellipse cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" rx="${rx}" ry="${ry}" transform="rotate(${a.toFixed(0)} ${px.toFixed(1)} ${py.toFixed(1)})" fill="${fill}"/>`;
  }).join("");
  const marigold = (x, y, r, c = "#f29a1d") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r * .55}" fill="#e7781a"/>`;

  /* ---------- motifs ---------- */
  const M = {};

  M.lights = (y, c = "#d7b46a") => {
    let s = `<path d="M-5 ${y} Q45 ${y + 26} 90 ${y + 6} Q135 ${y + 26} 185 ${y}" fill="none" stroke="#6b5a3a" stroke-width=".8"/>`;
    for (let i = 0; i <= 18; i++) { const t = i / 18, x = -5 + t * 190, yy = y + Math.sin(t * Math.PI * 2) ** 2 * 18 + 3; s += `<circle cx="${x.toFixed(1)}" cy="${yy.toFixed(1)}" r="1.9" fill="${c}"/>`; }
    return s;
  };

  M.toran = (y, n = 9) => {
    let s = `<path d="M0 ${y} H180" stroke="#4a7a3f" stroke-width="1.2"/>`;
    for (let i = 0; i < n; i++) {
      const x = 10 + i * (160 / (n - 1)), len = 18 + (i % 2) * 10;
      s += `<path d="M${x - 5} ${y} L${x} ${y + 12} L${x + 5} ${y}Z" fill="#3f7a3a"/>`;
      for (let k = 0; k < len; k += 6) s += marigold(x, y + 6 + k, 3.2, k % 12 ? "#f2a900" : "#f29a1d");
    }
    return g(s);
  };

  M.drapes = (c1, c2) => {
    const side = (L) => {
      const x0 = L ? 0 : 180, d = L ? 1 : -1;
      let p = `<path d="M${x0} 0 H${x0 + d * 62} Q${x0 + d * 40} 120 ${x0 + d * 24} 170 Q${x0 + d * 46} 260 ${x0 + d * 30} 380 H${x0}Z" fill="${c1}"/>`;
      for (let i = 1; i < 5; i++) p += `<path d="M${x0 + d * i * 12} 0 Q${x0 + d * (i * 9)} 110 ${x0 + d * (i * 4 + 4)} 170 Q${x0 + d * (i * 7)} 260 ${x0 + d * i * 6} 380" fill="none" stroke="${c2}" stroke-width="1.2" opacity=".7"/>`;
      p += `<path d="M${x0 + d * 10} 168 Q${x0 + d * 30} 176 ${x0 + d * 44} 164" stroke="url(#foil)" stroke-width="4" fill="none"/><circle cx="${x0 + d * 44}" cy="172" r="4" fill="url(#foil)"/><path d="M${x0 + d * 44} 176 l-3 16 h6z" fill="url(#foil)"/>`;
      return p;
    };
    return g(side(true) + side(false), "pc2") + `<path d="M0 0 H180 V14 Q150 26 120 14 Q90 26 60 14 Q30 26 0 14Z" fill="${c1}" filter="url(#pc)"/>`;
  };

  M.chandelier = (cx, y) => {
    let s = `<line x1="${cx}" y1="0" x2="${cx}" y2="${y}" stroke="url(#foil)" stroke-width="1.5"/>`;
    [[46, 0], [34, 20], [20, 38]].forEach(([w, dy], t) => {
      s += `<path d="M${cx - w} ${y + dy} Q${cx} ${y + dy + 16} ${cx + w} ${y + dy}" fill="none" stroke="url(#foil)" stroke-width="2"/>`;
      for (let i = 0; i <= 8; i++) { const x = cx - w + i * (2 * w / 8); s += `<line x1="${x}" y1="${y + dy + 5}" x2="${x}" y2="${y + dy + 18 + (i % 2) * 6}" stroke="#efe6d2" stroke-width=".8"/><circle cx="${x}" cy="${y + dy + 19 + (i % 2) * 6}" r="1.8" fill="#fff8e6"/>`; }
      if (t === 0) for (let i = 0; i < 5; i++) { const x = cx - 36 + i * 18; s += `<rect x="${x - 1.5}" y="${y - 10}" width="3" height="10" fill="#fffaf0"/><path d="M${x} ${y - 16} q-3 4 0 6 q3 -2 0 -6" fill="#ffc94a"/>`; }
    });
    return g(s);
  };

  M.chhatri = (cx, base, s = 1, wall = "#f6ecdf", trim = "#c79b8a") => {
    const w = 46 * s, h = 54 * s;
    return g(`<rect x="${cx - w - 6 * s}" y="${base - 8 * s}" width="${2 * w + 12 * s}" height="${8 * s}" fill="${trim}"/>
      <rect x="${cx - w}" y="${base - h - 8 * s}" width="${2 * w}" height="${h}" fill="${wall}"/>
      ${[-1, -.33, .33, 1].map((k) => `<rect x="${cx + k * (w - 4 * s) - 3 * s}" y="${base - h - 8 * s}" width="${6 * s}" height="${h}" fill="${trim}"/>`).join("")}
      ${[-.66, 0, .66].map((k) => `<path d="M${cx + k * w - 10 * s} ${base - 8 * s} V${base - h + 10 * s} Q${cx + k * w} ${base - h - 2 * s} ${cx + k * w + 10 * s} ${base - h + 10 * s} V${base - 8 * s}Z" fill="#5d3b33" opacity=".75"/>`).join("")}
      <rect x="${cx - w - 6 * s}" y="${base - h - 16 * s}" width="${2 * w + 12 * s}" height="${8 * s}" fill="${trim}"/>
      <path d="M${cx - w + 2 * s} ${base - h - 16 * s} Q${cx - w + 4 * s} ${base - h - 70 * s} ${cx} ${base - h - 78 * s} Q${cx + w - 4 * s} ${base - h - 70 * s} ${cx + w - 2 * s} ${base - h - 16 * s}Z" fill="${wall}"/>
      <path d="M${cx - w + 14 * s} ${base - h - 18 * s} Q${cx - 6 * s} ${base - h - 60 * s} ${cx} ${base - h - 76 * s}" stroke="${trim}" stroke-width="${1.2 * s}" fill="none"/>
      <path d="M${cx + w - 14 * s} ${base - h - 18 * s} Q${cx + 6 * s} ${base - h - 60 * s} ${cx} ${base - h - 76 * s}" stroke="${trim}" stroke-width="${1.2 * s}" fill="none"/>
      <line x1="${cx}" y1="${base - h - 78 * s}" x2="${cx}" y2="${base - h - 94 * s}" stroke="url(#foil)" stroke-width="${2 * s}"/><circle cx="${cx}" cy="${base - h - 96 * s}" r="${3 * s}" fill="url(#foil)"/>`, "pc2");
  };

  M.trees = (y, L = true, R = true) => {
    const t = (x, d) => `<rect x="${x - 2}" y="${y - 30}" width="4" height="34" fill="#6b4a2f"/>` +
      [[0, -46, 22], [d * 14, -36, 18], [-d * 12, -30, 16], [d * 4, -62, 15]].map(([dx, dy, r], i) => `<circle cx="${x + dx}" cy="${y + dy}" r="${r}" fill="${["#5f8a4a", "#7aa35a", "#4c7a3e", "#8db86a"][i]}"/>`).join("");
    return g((L ? t(22, 1) : "") + (R ? t(158, -1) : ""));
  };

  M.lotusPond = (y) => {
    let s = `<rect x="0" y="${y}" width="180" height="${380 - y}" fill="url(#water)"/>`;
    for (let i = 0; i < 6; i++) s += `<path d="M${10 + i * 30} ${y + 18 + (i % 2) * 22} q8 -4 16 0" stroke="#e6f3f2" stroke-width="1" fill="none"/>`;
    [[40, y + 40, 20], [128, y + 70, 24], [70, y + 100, 18]].forEach(([x, yy, r]) => s += `<ellipse cx="${x}" cy="${yy}" rx="${r}" ry="${r * .38}" fill="#4f8a4a"/><path d="M${x} ${yy} l${r} -2" stroke="#3a6a37"/>`);
    const lotus = (x, yy, k) => `<g transform="translate(${x} ${yy}) scale(${k})">${[-34, -17, 0, 17, 34].map((a) => `<path d="M0 0 Q-7 -14 0 -26 Q7 -14 0 0Z" transform="rotate(${a})" fill="${a === 0 ? "#f7c6d0" : "#ee9fb2"}"/>`).join("")}<ellipse cx="0" cy="0" rx="10" ry="3" fill="#d7728c"/></g>`;
    s += lotus(48, y + 34, 1) + lotus(132, y + 62, 1.2) + lotus(86, y + 96, .9);
    return g(s);
  };

  M.peacock = (cx, by) => {
    let s = "";
    for (let i = 0; i < 13; i++) {
      const a = -165 + i * 12.5, r = a * Math.PI / 180, x = cx + Math.cos(r) * 70, y = by + Math.sin(r) * 70;
      s += `<line x1="${cx}" y1="${by}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#3f7a52" stroke-width="1"/>
        <ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="9" ry="12" transform="rotate(${a + 90} ${x.toFixed(1)} ${y.toFixed(1)})" fill="#2f8a6e"/>
        <ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="5.5" ry="7.5" transform="rotate(${a + 90} ${x.toFixed(1)} ${y.toFixed(1)})" fill="#e0b84a"/>
        <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" fill="#1f4e8a"/>`;
    }
    s += `<path d="M${cx - 10} ${by + 4} Q${cx - 14} ${by - 22} ${cx - 2} ${by - 34} Q${cx + 2} ${by - 48} ${cx + 8} ${by - 50} Q${cx + 12} ${by - 46} ${cx + 6} ${by - 40} Q${cx + 2} ${by - 22} ${cx + 12} ${by + 4}Z" fill="#1f5a9a"/>
      <circle cx="${cx + 8}" cy="${by - 47}" r="1.2" fill="#fff"/><path d="M${cx + 10} ${by - 46} l6 1 l-6 2z" fill="#c99a3a"/>
      ${[-4, 0, 4].map((dx) => `<line x1="${cx + 6}" y1="${by - 50}" x2="${cx + 6 + dx}" y2="${by - 60}" stroke="#1f5a9a"/><circle cx="${cx + 6 + dx}" cy="${by - 61}" r="1.6" fill="#2f8a6e"/>`).join("")}`;
    return g(s, "pc2");
  };

  M.elephant = (cx, by, c = "#9a8f9e", cloth = "#b3283c") => g(`
    <ellipse cx="${cx}" cy="${by - 34}" rx="38" ry="26" fill="${c}"/>
    ${[-26, -10, 12, 28].map((dx) => `<rect x="${cx + dx - 6}" y="${by - 20}" width="12" height="22" rx="3" fill="${c}"/>`).join("")}
    <circle cx="${cx + 36}" cy="${by - 44}" r="18" fill="${c}"/>
    <path d="M${cx + 48} ${by - 36} Q${cx + 58} ${by - 14} ${cx + 50} ${by} q-4 2 -5 -2 Q${cx + 50} ${by - 16} ${cx + 40} ${by - 30}Z" fill="${c}"/>
    <path d="M${cx + 30} ${by - 56} q-14 8 -8 26 q10 -4 14 -10z" fill="#857a8a"/>
    <circle cx="${cx + 42}" cy="${by - 48}" r="1.6" fill="#2a1a1a"/>
    <path d="M${cx + 26} ${by - 60} l10 -4 l8 6 l-4 12z" fill="url(#foil)"/>
    <path d="M${cx - 26} ${by - 56} H${cx + 20} V${by - 30} Q${cx - 3} ${by - 20} ${cx - 26} ${by - 30}Z" fill="${cloth}"/>
    <path d="M${cx - 26} ${by - 30} Q${cx - 3} ${by - 20} ${cx + 20} ${by - 30}" stroke="url(#foil)" stroke-width="2" fill="none"/>
    <rect x="${cx - 18}" y="${by - 76}" width="30" height="20" fill="url(#foil)"/>
    <path d="M${cx - 22} ${by - 76} Q${cx - 3} ${by - 96} ${cx + 16} ${by - 76}Z" fill="${cloth}"/>`, "pc2");

  M.mandala = (cx, cy, s, cols) => g(
    petals(cx, cy, 16, 46 * s, 10 * s, 5 * s, cols[0]) + petals(cx, cy, 12, 32 * s, 9 * s, 5 * s, cols[1], 15) +
    petals(cx, cy, 8, 18 * s, 8 * s, 4.5 * s, cols[2]) + `<circle cx="${cx}" cy="${cy}" r="${9 * s}" fill="url(#foil)"/><circle cx="${cx}" cy="${cy}" r="${56 * s}" fill="none" stroke="url(#foil)" stroke-width="1.2" stroke-dasharray="2 3"/>`);

  M.zariFrame = () => {
    const corner = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0 Q20 2 26 20 M0 0 Q2 20 20 26" stroke="url(#foil)" stroke-width="2" fill="none"/>${petals(10, 10, 6, 5, 4, 2, "url(#foil)")}</g>`;
    return `<rect x="10" y="10" width="160" height="360" rx="10" fill="none" stroke="url(#foil)" stroke-width="2.4"/>
      <rect x="16" y="16" width="148" height="348" rx="8" fill="none" stroke="url(#foil)" stroke-width=".8"/>` +
      corner(16, 16, 0) + corner(164, 16, 90) + corner(164, 364, 180) + corner(16, 364, 270);
  };

  M.gulmohar = (y) => {
    let s = `<path d="M84 ${y} Q86 ${y - 50} 70 ${y - 90} M86 ${y - 40} Q100 ${y - 70} 120 ${y - 86}" stroke="#6b4a2f" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    const blob = (x, yy, r) => `<circle cx="${x}" cy="${yy}" r="${r}" fill="#5f8a4a"/>`;
    s += blob(60, y - 100, 30) + blob(100, y - 112, 34) + blob(132, y - 92, 26) + blob(84, y - 80, 26);
    let k = 7; for (let i = 0; i < 46; i++) { k = (k * 9301 + 49297) % 233280; const a = k / 233280; k = (k * 9301 + 49297) % 233280; const b = k / 233280; s += `<circle cx="${(34 + a * 120).toFixed(0)}" cy="${(y - 136 + b * 80).toFixed(0)}" r="${2 + (i % 3)}" fill="${i % 4 ? "#e0412c" : "#f29a1d"}"/>`; }
    for (let i = 0; i < 10; i++) s += `<ellipse cx="${20 + i * 15}" cy="${y + 6 + (i % 3) * 4}" rx="3" ry="1.6" fill="#e0412c"/>`;
    return g(s, "pc2");
  };

  M.lakePalace = (y) => {
    let pal = `<rect x="30" y="${y - 40}" width="120" height="40" fill="#f6ecdf"/>`;
    [44, 72, 108, 136].forEach((x, i) => pal += `<path d="M${x - 10} ${y - 40} Q${x} ${y - (i % 3 ? 62 : 70)} ${x + 10} ${y - 40}Z" fill="#f6ecdf"/><circle cx="${x}" cy="${y - (i % 3 ? 63 : 71)}" r="1.6" fill="url(#foil)"/>`);
    for (let i = 0; i < 8; i++) pal += `<path d="M${36 + i * 14} ${y - 6} V${y - 24} Q${40 + i * 14} ${y - 30} ${44 + i * 14} ${y - 24} V${y - 6}Z" fill="#8a6b5e" opacity=".6"/>`;
    let s = `<rect x="0" y="${y}" width="180" height="${380 - y}" fill="url(#water)"/>` + g(pal) + `<g transform="translate(0 ${2 * y}) scale(1 -1)" opacity=".25">${pal}</g>`;
    for (let i = 0; i < 7; i++) s += `<path d="M${8 + i * 26} ${y + 24 + (i % 3) * 18} q8 -3 16 0" stroke="#e6f3f2" stroke-width="1" fill="none"/>`;
    s += g(`<path d="M56 ${y + 68} h52 l-8 10 h-36z" fill="#7a3a2a"/><path d="M72 ${y + 68} V${y + 52} h18 v16" fill="#b3283c"/>`);
    return s;
  };

  M.monogram = (cx, cy, ini, ink) => `<g filter="url(#pc)"><circle cx="${cx}" cy="${cy}" r="24" fill="#fffaf1"/><circle cx="${cx}" cy="${cy}" r="24" fill="none" stroke="url(#foil)" stroke-width="2"/>
    <circle cx="${cx}" cy="${cy}" r="19" fill="none" stroke="url(#foil)" stroke-width=".7"/></g>
    <path d="M${cx - 30} ${cy + 10} Q${cx - 40} ${cy - 8} ${cx - 26} ${cy - 24} M${cx + 30} ${cy + 10} Q${cx + 40} ${cy - 8} ${cx + 26} ${cy - 24}" stroke="#7a8a5a" stroke-width="1" fill="none"/>
    ${[0, 1, 2, 3].map((i) => `<ellipse cx="${cx - 33 + i * 1.5}" cy="${cy + 4 - i * 8}" rx="3.4" ry="1.5" fill="#7a8a5a" transform="rotate(-50 ${cx - 33 + i * 1.5} ${cy + 4 - i * 8})"/><ellipse cx="${cx + 33 - i * 1.5}" cy="${cy + 4 - i * 8}" rx="3.4" ry="1.5" fill="#7a8a5a" transform="rotate(50 ${cx + 33 - i * 1.5} ${cy + 4 - i * 8})"/>`).join("")}
    <text x="${cx}" y="${cy + 7}" text-anchor="middle" font-family="'Great Vibes',cursive" font-size="21" fill="${ink}">${ini}</text>`;

  M.bow = (cx, cy, c = "#f7efe4") => g(`<path d="M${cx} ${cy} q-22 -16 -26 -2 q4 12 26 2z" fill="${c}"/><path d="M${cx} ${cy} q22 -16 26 -2 q-4 12 -26 2z" fill="${c}"/>
    <path d="M${cx - 2} ${cy + 2} q-8 18 -14 30 l8 -2 q6 -14 10 -26z" fill="${c}"/><path d="M${cx + 2} ${cy + 2} q8 18 14 30 l-8 -2 q-6 -14 -10 -26z" fill="${c}"/><circle cx="${cx}" cy="${cy}" r="4" fill="${c}" stroke="#d9cbb5" stroke-width=".6"/>`);

  /* ---------- text block ---------- */
  function words(d, c, y0, std) {
    const ink = d.ink;
    return `<text x="90" y="${y0}" text-anchor="middle" font-family="Poppins,sans-serif" font-size="6.2" letter-spacing="2.2" fill="${ink}" opacity=".8">${std ? "SAVE THE DATE" : "WE'RE GETTING MARRIED"}</text>
      <text x="90" y="${y0 + 30}" text-anchor="middle" font-family="'Great Vibes',cursive" font-size="27" fill="${ink}">${c.a} &amp; ${c.b}</text>
      <text x="90" y="${y0 + 46}" text-anchor="middle" font-family="Playfair Display,serif" font-style="italic" font-size="8.5" fill="${ink}" opacity=".85">${c.date}</text>`;
  }

  /* ---------- the collection ---------- */
  const D = [
    { name: "Mehfil", tag: "Sangeet · Chandelier & drapes", bg: "#f1e6da", ink: "#6b2a2a", draw: (d, c) => M.drapes("#e8d6c4", "#c9b29a") + M.chandelier(90, 34) + words(d, c, 150) + M.monogram(90, 238, c.ini, d.ink) + `<rect x="0" y="330" width="180" height="50" fill="#e2cdb6"/>` + M.toran(318, 9) },
    { name: "Chhatri", tag: "Palace pavilion in a garden", bg: "#f4efe4", ink: "#4a5a3a", draw: (d, c) => M.lights(20) + words(d, c, 66) + M.monogram(90, 148, c.ini, d.ink) + `<rect x="0" y="330" width="180" height="50" fill="#a9c08a"/>` + M.chhatri(90, 336, .9) + M.trees(340) },
    { name: "Kamal", tag: "Lotus pond at dawn", bg: "#fbeef0", ink: "#8a3a5a", draw: (d, c) => M.lights(18, "#e9a8b8") + words(d, c, 70) + M.monogram(90, 160, c.ini, d.ink) + M.lotusPond(236) },
    { name: "Mor", tag: "Peacock in full bloom", bg: "#eef4ef", ink: "#1f4e5a", draw: (d, c) => M.zariFrame() + words(d, c, 62) + M.peacock(90, 300) + `<rect x="20" y="300" width="140" height="64" fill="#e3ecdf"/>` + M.monogram(90, 330, c.ini, d.ink) },
    { name: "Gajraj", tag: "Royal elephant procession", bg: "#f6e9d6", ink: "#7a1f2b", draw: (d, c) => M.toran(0, 10) + words(d, c, 86) + M.monogram(90, 176, c.ini, d.ink) + `<rect x="0" y="318" width="180" height="62" fill="#e9cf9e"/>` + M.elephant(76, 324) },
    { name: "Rangoli", tag: "Festive mandala", bg: "#fff6ea", ink: "#7a1f2b", draw: (d, c) => M.mandala(90, 96, 1, ["#e0412c", "#f2a900", "#2f8a6e"]) + words(d, c, 200) + M.mandala(90, 330, .55, ["#f2a900", "#e0412c", "#2f8a6e"]) },
    { name: "Zari", tag: "Gold foil on ivory", bg: "#fbf6ec", ink: "#7a5a2a", draw: (d, c) => M.zariFrame() + M.monogram(90, 96, c.ini, d.ink) + words(d, c, 168) + `<path d="M60 240 H120" stroke="url(#foil)"/>` + petals(90, 290, 8, 16, 10, 4, "url(#foil)") + `<circle cx="90" cy="290" r="6" fill="#fbf6ec" stroke="url(#foil)"/>` },
    { name: "Gulmohar", tag: "Summer tree in flower", bg: "#fdf1e4", ink: "#8a2a1a", draw: (d, c) => words(d, c, 52) + M.monogram(90, 132, c.ini, d.ink) + `<rect x="0" y="338" width="180" height="42" fill="#d9c49a"/>` + M.gulmohar(340) },
    { name: "Jheel", tag: "Lake palace at dusk", bg: "#f7e6dc", ink: "#5a3a4a", draw: (d, c) => M.lights(16, "#f0c27a") + words(d, c, 62) + M.monogram(90, 146, c.ini, d.ink) + M.lakePalace(262) },
    { name: "Phoolon", tag: "Marigold toran & bow", bg: "#fff3dc", ink: "#8a3a10", draw: (d, c) => M.toran(0, 10) + M.toran(10, 7) + M.bow(90, 74, "#fffaf0") + words(d, c, 140) + M.monogram(90, 236, c.ini, d.ink) + `<rect x="0" y="320" width="180" height="60" fill="#f6d79a"/>` + Array.from({ length: 12 }, (_, i) => `<g filter="url(#pc)">${marigold(10 + i * 15, 322 + (i % 2) * 8, 6)}</g>`).join("") },
    { name: "Shaam", tag: "Evening drapes & diyas", bg: "#3a1f3f", ink: "#f3d58a", draw: (d, c) => M.drapes("#5a2f60", "#7a4a80") + M.lights(30, "#f3d58a") + words(d, c, 150) + M.monogram(90, 240, c.ini, "#6b2a5a") + Array.from({ length: 7 }, (_, i) => `<g filter="url(#pc)"><path d="M${22 + i * 23} 352 q8 8 16 0z" fill="#b5652a"/><path d="M${30 + i * 23} 350 q-4 -7 0 -13 q4 6 0 13z" fill="#ffc94a"/></g>`).join("") },
    { name: "Haveli", tag: "Courtyard of the family home", bg: "#f6ece4", ink: "#7a1f2b", draw: (d, c) => M.lights(14) + words(d, c, 62) + M.monogram(90, 144, c.ini, d.ink) + M.chhatri(48, 346, .52, "#f3e3d6", "#c9a0a6") + M.chhatri(132, 346, .52, "#f3e3d6", "#c9a0a6") + M.chhatri(90, 352, .7, "#f6ecdf", "#c9a0a6") + `<rect x="0" y="350" width="180" height="30" fill="#c9a0a6"/>` }
  ];
  const STD = [
    { name: "Suraj", tag: "Save the Date · Haldi sun", bg: "#fbe3a0", ink: "#8a4a10", draw: (d, c) => `<g filter="url(#pc2)"><circle cx="90" cy="120" r="54" fill="#f29a1d"/>${petals(90, 120, 16, 64, 10, 4, "#f2b84a")}</g>` + words(d, c, 230, true) + M.toran(360, 9) },
    { name: "Chand", tag: "Save the Date · Moonlit", bg: "#2d1b4e", ink: "#f3d58a", draw: (d, c) => Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 37) % 180}" cy="${(i * 53) % 200}" r="${i % 3 ? .8 : 1.4}" fill="#fff"/>`).join("") + `<g filter="url(#pc2)"><circle cx="90" cy="110" r="46" fill="#f6ebd0"/><circle cx="108" cy="98" r="42" fill="#2d1b4e"/></g>` + words(d, c, 220, true) + M.lakePalace(318) },
    { name: "Patang", tag: "Save the Date · Kites", bg: "#e6f1f6", ink: "#1f4e7a", draw: (d, c) => [[50, 70, "#e0412c"], [128, 110, "#f2a900"], [80, 150, "#2f8a6e"]].map(([x, y, col]) => g(`<path d="M${x} ${y - 22} L${x + 18} ${y} L${x} ${y + 22} L${x - 18} ${y}Z" fill="${col}"/><path d="M${x} ${y - 22} V${y + 22} M${x - 18} ${y} H${x + 18}" stroke="#fff" stroke-width=".8"/><path d="M${x} ${y + 22} q-10 30 6 60 q12 30 -4 60" stroke="#8a7a6a" stroke-width=".6" fill="none"/>`)).join("") + words(d, c, 250, true) },
    { name: "Mehendi", tag: "Save the Date · Henna hands", bg: "#f6efe2", ink: "#6b3a1f", draw: (d, c) => M.mandala(90, 120, .9, ["#a8541e", "#c97a3a", "#8a3a10"]) + words(d, c, 240, true) + M.zariFrame() }
  ];

  const sample = { a: "Aarav", b: "Diya", ini: "A&amp;D", date: "14 February 2027 · Udaipur" };
  function card(d, c = sample) {
    return `<svg viewBox="0 0 180 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${d.name} invitation design">${defs}
      <rect width="180" height="380" fill="${d.bg}"/>${d.draw(d, c)}
      <rect width="180" height="380" filter="url(#grain)" opacity=".9"/></svg>`;
  }
  window.Paper = { defs, card, designs: D, saveTheDates: STD, motifs: M };
})();
