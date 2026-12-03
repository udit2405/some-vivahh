(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- haveli hero illustration (original, flat shapes) ---------- */
  const H = $("#haveli");
  if (H) {
    const wall = "#f4e6dc", trim = "#c9a0a6", gold = "url(#foil)", dark = "#3a1722", warm = "#ffd98a";
    let s = "";
    // roof with scalloped tiles + three chhatris
    s += `<g class="build" style="animation-delay:.2s">
      <rect x="40" y="70" width="280" height="52" fill="#f8efe2" stroke="${gold}" stroke-width="1.5"/>
      ${Array.from({ length: 14 }, (_, i) => `<path d="M${40 + i * 20} 70 q10 16 20 0 M${50 + i * 20} 86 q10 16 20 0 M${40 + i * 20} 102 q10 16 20 0" fill="none" stroke="${gold}" stroke-width="1"/>`).join("")}
      ${[80, 180, 280].map((x) => `<path d="M${x - 24} 70 V48 Q${x - 24} 20 ${x} 20 Q${x + 24} 20 ${x + 24} 48 V70Z" fill="${wall}" stroke="${trim}" stroke-width="2"/><circle cx="${x}" cy="14" r="4" fill="${gold}"/><path d="M${x - 12} 70 V50 Q${x - 12} 36 ${x} 36 Q${x + 12} 36 ${x + 12} 50 V70Z" fill="${dark}"/>`).join("")}
    </g>`;
    // body floors
    [0, 1, 2].forEach((f) => {
      const y = 124 + f * 118, d0 = 0.5 + f * 0.25;
      s += `<g class="build" style="animation-delay:${d0}s">
        <rect x="36" y="${y}" width="288" height="118" fill="${wall}" stroke="${trim}" stroke-width="2"/>
        <rect x="30" y="${y}" width="300" height="10" fill="${trim}"/>
        ${[36, 124, 212, 316].map((x) => `<rect x="${x - 4}" y="${y + 10}" width="8" height="108" fill="${trim}"/>`).join("")}
      </g>`;
      [0, 1, 2].forEach((c) => {
        const x = 54 + c * 88, wy = y + 22, delay = 1.4 + (f * 3 + c) * 0.22;
        const fly = (f * 3 + c) % 2 === 0;
        s += `<g class="build" style="animation-delay:${d0 + .2}s">
          <path d="M${x} ${wy + 78} V${wy + 26} Q${x} ${wy} ${x + 30} ${wy} Q${x + 60} ${wy} ${x + 60} ${wy + 26} V${wy + 78}Z" fill="${dark}"/>
          <path class="win-glow" style="animation-delay:${delay}s" d="M${x + 4} ${wy + 76} V${wy + 27} Q${x + 4} ${wy + 5} ${x + 30} ${wy + 5} Q${x + 56} ${wy + 5} ${x + 56} ${wy + 27} V${wy + 76}Z" fill="${warm}"/>
          <g class="env" style="animation-delay:${delay + .3}s"><rect x="${x + 14}" y="${wy + 40}" width="32" height="22" rx="2" fill="#fff"/><path d="M${x + 14} ${wy + 40} L${x + 30} ${wy + 54} L${x + 46} ${wy + 40}" fill="none" stroke="#b3283c" stroke-width="1.5"/><circle cx="${x + 30}" cy="${wy + 52}" r="4" fill="#b3283c"/></g>
          <g transform="translate(${x + 30} ${wy + 4}) scale(.55) translate(${-(x + 30)} ${-(wy + 4)})">${window.Paper ? Paper.motifs.bow(x + 30, wy + 4, "#fbf4ea") : ""}</g>
          <rect x="${x - 6}" y="${wy + 78}" width="72" height="6" fill="${gold}"/>
          ${[0, 1, 2, 3, 4, 5, 6].map((r) => `<rect x="${x - 4 + r * 10}" y="${wy + 84}" width="2" height="8" fill="${gold}"/>`).join("")}
        </g>`;
        if (fly) s += `<g class="fly" style="animation-delay:${3.5 + (f * 3 + c) * .9}s;--x:${(c - 1) * 60}px;--r:${(c - 1) * 40}deg"><rect x="${x + 18}" y="${wy + 34}" width="24" height="16" rx="2" fill="#fff"/><circle cx="${x + 30}" cy="${wy + 42}" r="3" fill="#b3283c"/></g>`;
      });
    });
    // door + plate
    s += `<g class="build" style="animation-delay:1.3s">
      <rect x="120" y="445" width="120" height="34" rx="4" fill="#f8efe2" stroke="${gold}"/>
      <text x="180" y="467" text-anchor="middle" font-family="Playfair Display,serif" font-style="italic" font-size="15" fill="#7a1f2b">Some Vivahh</text>
    </g>
    <g class="build" style="animation-delay:1.5s"><path d="M152 482 V455 Q152 420 180 420 Q208 420 208 455 V482Z" fill="#7a1f2b" stroke="${gold}" stroke-width="2"/><circle cx="180" cy="449" r="4" fill="${gold}"/></g>`;
    // marigold garlands swinging across the front
    [[48, 150], [312, 150], [48, 268], [312, 268]].forEach(([x, y], i) => {
      s += `<g class="sway" style="--s:${i * .4}s"><line x1="${x}" y1="${y}" x2="${x}" y2="${y + 78}" stroke="#4a7a3f" stroke-width="1.2"/>${Array.from({ length: 7 }, (_, k) => `<circle cx="${x}" cy="${y + 8 + k * 11}" r="5" fill="${k % 2 ? "#f2a900" : "#e8751a"}"/>`).join("")}</g>`;
    });
    H.innerHTML = (window.Paper ? Paper.defs : "") + s + `<rect x="10" y="480" width="340" height="8" fill="url(#foil)"/>`;
  }

  /* ---------- design strip (flat mini arches) ---------- */
  const designs = [
    ["Kitab", "3D book · Hindu", "#f4c2b8", "#b3283c", "#7a1f2b"],
    ["Mehrab", "Palace arch · Soon", "#2d1b4e", "#e0559f", "#d9a441"],
    ["Suraj", "Haldi sun · Soon", "#fbe3a0", "#f08a1c", "#b87a10"],
    ["Gulab", "Rose garden · Soon", "#f6d6dd", "#c2185b", "#7a1f2b"],
    ["Rangoli", "Festive · Soon", "#d9efe2", "#2d7a47", "#c9a24f"],
    ["Zari", "Gold & ivory · Soon", "#f3eadb", "#c9a24f", "#7a1f2b"]
  ];
  const card = ([n, sub, bg, a, b]) => `<a class="dcard" href="${n === "Kitab" ? "invite.html" : "#request"}" ${n === "Kitab" ? 'target="_blank" rel="noopener"' : ""}>
    <div class="pic"><svg viewBox="0 0 210 280" width="100%"><rect width="210" height="280" fill="${bg}"/>
      <circle cx="105" cy="120" r="34" fill="${a}"/>
      <path d="M30 280 V120 Q30 40 105 40 Q180 40 180 120 V280Z" fill="none" stroke="${b}" stroke-width="3"/>
      <path d="M48 280 V124 Q48 58 105 58 Q162 58 162 124 V280Z" fill="none" stroke="${b}" stroke-width="1.5"/>
      <rect y="250" width="210" height="30" fill="${b}" opacity=".35"/>
      <circle cx="88" cy="232" r="9" fill="${a}"/><rect x="80" y="241" width="16" height="30" fill="${a}"/>
      <circle cx="122" cy="232" r="9" fill="${b}"/><rect x="114" y="241" width="16" height="30" fill="${b}"/></svg></div>
    <b>${n}</b><small>${sub}</small></a>`;
  const track = $("#track");
  if (track) track.innerHTML = designs.concat(designs).map(card).join("");

  /* ---------- collection coverflow (paper-craft designs + video designs) ---------- */
  const cf = $("#cf");
  if (cf && window.Paper) {
    // Video designs: a card is dropped automatically if its file is missing.
    const VIDEO_DESIGNS = [{ name: "Gulabi Dwaar", tag: "Embossed ivory doors open onto a garden of carnations", video: "assets/designs/gulabi-dwaar.mp4?v=2", set: "inv" }];
    const sets = {
      inv: VIDEO_DESIGNS.filter((v) => v.set === "inv").concat(Paper.designs),
      std: Paper.saveTheDates
    };
    let curSet = "inv", timer = null, userTouched = false;
    const label = $("#cf-label"), count = $("#col-count");
    count.textContent = `${sets.inv.length} invitations · ${sets.std.length} save the dates`;
    function build(k) {
      curSet = k;
      cf.innerHTML = sets[k].map((d, i) => `<div class="cf-item${d.video ? " vid" : ""}" data-i="${i}">${d.video ? '<em class="badge">MOTION</em>' : ""}<div class="ph">${d.video
        ? `<video src="${d.video}" muted loop playsinline autoplay preload="metadata"></video>`
        : Paper.card(d)}</div><span>${d.name}</span></div>`).join("");
      cf.querySelectorAll("video").forEach((v) => v.addEventListener("error", () => { v.closest(".cf-item").remove(); update(); }, { once: true }));
      cf.querySelectorAll(".cf-item").forEach((el) => el.onclick = () => { userTouched = true; el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); });
      requestAnimationFrame(() => { const items = cf.querySelectorAll(".cf-item"); const mid = items[Math.min(2, items.length - 1)]; cf.scrollLeft = mid.offsetLeft - (cf.clientWidth - mid.offsetWidth) / 2; update(); });
    }
    function update() {
      const c = cf.scrollLeft + cf.clientWidth / 2; let best = null, bd = 1e9;
      cf.querySelectorAll(".cf-item").forEach((el) => {
        const d = (el.offsetLeft + el.offsetWidth / 2 - c) / (el.offsetWidth + 26), a = Math.min(Math.abs(d), 2.2);
        el.style.transform = `translateY(${a * 34}px) scale(${1 - a * .1})`;
        el.style.opacity = 1 - a * .18;
        el.classList.remove("on");
        if (Math.abs(d) < bd) { bd = Math.abs(d); best = el; }
      });
      if (best) { best.classList.add("on"); const d = sets[curSet][+best.dataset.i]; label.textContent = d ? d.tag : ""; }
    }
    cf.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    ["pointerdown", "wheel", "touchstart"].forEach((ev) => cf.addEventListener(ev, () => (userTouched = true), { passive: true }));
    document.querySelectorAll(".collection .tabs button").forEach((b) => b.onclick = () => {
      document.querySelectorAll(".collection .tabs button").forEach((x) => x.classList.toggle("on", x === b)); build(b.dataset.set);
    });
    build("inv");
    addEventListener("resize", update);
    if (!reduce) timer = setInterval(() => {
      if (userTouched) return;
      const on = cf.querySelector(".cf-item.on"), next = on && (on.nextElementSibling || cf.firstElementChild);
      if (next) cf.scrollTo({ left: next.offsetLeft - (cf.clientWidth - next.offsetWidth) / 2, behavior: "smooth" });
    }, 3200);
  }

  /* ---------- envelope demos ---------- */
  const env = $("#env"), tabs = document.querySelectorAll(".tabs button");
  if (env) {
    const info = { Kitab: ["Kitab", "A 3D book. Pages turn, scenes paint in.", "invite.html"], Mehrab: ["Mehrab", "A palace arch with a gate that opens. Coming soon.", "#request"], Suraj: ["Suraj", "A one-screen Save the Date. Coming soon.", "#request"] };
    const set = (k) => {
      const [t, d, h] = info[k];
      env.classList.remove("open");
      setTimeout(() => { $("#env-title").textContent = t; $("#env-desc").textContent = d; const a = $("#env-link"); a.href = h; a.textContent = h === "invite.html" ? "Open live demo" : "Join waitlist"; }, 250);
      tabs.forEach((b) => b.classList.toggle("on", b.dataset.k === k));
    };
    tabs.forEach((b) => (b.onclick = () => set(b.dataset.k)));
    env.onclick = (e) => { if (!e.target.closest("a")) env.classList.toggle("open"); };
    set("Kitab");
    new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { setTimeout(() => env.classList.add("open"), 700); o.disconnect(); } }, { threshold: .6 }).observe(env);
  }

  /* ---------- how-it-works mocks (play when visible) ---------- */
  function typeInto(el, text, speed = 55) {
    return new Promise((res) => { let i = 0; el.classList.add("caret"); const t = setInterval(() => { el.textContent = text.slice(0, ++i); if (i >= text.length) { clearInterval(t); el.classList.remove("caret"); res(); } }, speed); });
  }
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const how = $("#how");
  if (how) new IntersectionObserver(async (es, o) => {
    if (!es[0].isIntersecting) return; o.disconnect();
    if (reduce) { $("#m-names").textContent = "Vivaan & Kavya"; $("#m-date").textContent = "14 Feb 2027"; $("#m-venue").textContent = "Jai Mahal Palace, Jaipur"; document.querySelectorAll(".rsvp-row").forEach((r) => r.classList.add("in")); return; }
    await typeInto($("#m-names"), "Vivaan & Kavya"); await sleep(250);
    await typeInto($("#m-date"), "14 Feb 2027"); await sleep(250);
    await typeInto($("#m-venue"), "Jai Mahal Palace, Jaipur"); $("#m-saved").hidden = false;
    const rows = document.querySelectorAll(".rsvp-row"), cnt = $("#m-count"); let n = 0;
    for (const r of rows) { await sleep(900); r.classList.add("in"); n += +r.dataset.g; cnt.textContent = n; }
  }, { threshold: .35 }).observe(how);

  /* ---------- counters ---------- */
  document.querySelectorAll("[data-count]").forEach((el) => {
    new IntersectionObserver((es, o) => {
      if (!es[0].isIntersecting) return; o.disconnect();
      const to = +el.dataset.count; if (reduce) { el.textContent = to; return; }
      const t0 = performance.now();
      (function f(t) { const k = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); })(t0);
    }, { threshold: .6 }).observe(el);
  });

  /* ---------- scroll reveal + header + parallax ---------- */
  document.querySelectorAll(".sec-head,.feat>div,.plan,.addon,details,.stat,.step").forEach((el, i) => { el.classList.add("reveal"); el.style.setProperty("--rd", (i % 4) * .09 + "s"); });
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  const hdr = $("header.site"), hv = $(".haveli-wrap");
  addEventListener("scroll", () => {
    hdr.classList.toggle("solid", scrollY > 80);
    if (hv && !reduce && scrollY < 900) hv.style.transform = `translateY(${scrollY * .12}px)`;
  }, { passive: true });

  /* ---------- request form ---------- */
  const WHATSAPP_NUMBER = "910000000000"; // replace with your number (country code, no +)
  $("#req").addEventListener("submit", (e) => {
    e.preventDefault(); const f = new FormData(e.target);
    const msg = `Hi Some Vivahh, I would like to request a slot.\nNames: ${f.get("names")}\nWedding date: ${f.get("date")}\nPlan: ${f.get("plan")}\n\nWhen is the next slot you can give me?`;
    open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg), "_blank");
  });

  /* ---------- drifting petals ---------- */
  const cv = $("#petals");
  if (cv && !reduce) {
    const x = cv.getContext("2d"); let W, H2; const cols = ["#f2a900", "#e8751a", "#c2185b", "#f6c453"];
    const size = () => { W = cv.width = innerWidth; H2 = cv.height = innerHeight; }; size(); addEventListener("resize", size);
    const P = Array.from({ length: 22 }, (_, i) => ({ x: Math.random() * W, y: Math.random() * H2, r: 3 + Math.random() * 3, vy: .35 + Math.random() * .6, vx: -.2 + Math.random() * .4, a: Math.random() * 6, va: (Math.random() - .5) * .04, c: cols[i % 4] }));
    (function loop() { x.clearRect(0, 0, W, H2); P.forEach((p) => { p.y += p.vy; p.x += p.vx + Math.sin(p.a) * .4; p.a += p.va; if (p.y > H2 + 10) { p.y = -10; p.x = Math.random() * W; } x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.beginPath(); x.ellipse(0, 0, p.r, p.r * .55, 0, 0, 6.3); x.fill(); x.restore(); }); requestAnimationFrame(loop); })();
  }
})();
