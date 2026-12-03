(function () {
  const C = window.COUPLE;
  const book = document.getElementById("book");
  const navEl = document.getElementById("nav");
  const countEl = document.getElementById("count");
  const esc = (s) => String(s).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  document.title = `${C.groom} & ${C.bride} — Wedding Invitation`;

  const pages = [];

  // 1. Cover (seal cracks open on tap)
  pages.push(`
    ${scene("cover", 3)}
    <div class="kicker w">The wedding of</div>
    <h1 class="w">${esc(C.groom)} &amp; ${esc(C.bride)}</h1>
    ${sealSVG(esc(C.initials))}
    <div class="hint">Tap the seal to open</div>`);

  // 2. Blessing
  pages.push(`
    <div class="ganesh w">॥ ${esc(C.blessing)} ॥</div>
    ${scene("wedding", 11)}
    <p class="meta w">${esc(C.invitationLine)}</p>
    <h2 class="w">${esc(C.groom)} &amp; ${esc(C.bride)}</h2>
    <p class="small w">${esc(C.families.groom)}<br>${esc(C.families.bride)}</p>
    <div class="cd w" id="cd"></div>`);

  // Events, one page each
  C.events.forEach((e, i) => {
    pages.push(`
      ${scene(e.theme, 20 + i * 5)}
      <div class="kicker w">${esc(e.date)}</div>
      <h2 class="w">${esc(e.name)}</h2>
      <div class="couplet w">${esc(e.couplet)}</div>
      <p class="meta w"><b>${esc(e.time)}</b><br>${esc(e.venue)}</p>
      <a class="btn w" href="${esc(e.map)}" target="_blank" rel="noopener" data-stop>Get directions</a>`);
  });

  // RSVP
  pages.push(`
    <div class="kicker w">Will you join us?</div>
    <h2 class="w">RSVP</h2>
    <form class="rsvp w" id="rsvp" data-stop>
      <input name="name" placeholder="Your name" required>
      <div class="row">
        <select name="attending"><option value="yes">Joyfully accepts</option><option value="no">Regretfully declines</option></select>
        <select name="guests"><option>1 guest</option><option>2 guests</option><option>3 guests</option><option>4 guests</option><option>5 guests</option></select>
      </div>
      <select name="events" multiple size="3" title="Events attending">${C.events.map((e) => `<option selected>${esc(e.name)}</option>`).join("")}</select>
      <input name="note" placeholder="Allergies or a message (optional)">
      <button class="btn" type="submit">Send reply</button>
    </form>
    <div class="ok" id="ok" hidden>Thank you! Your reply is saved.</div>`);

  // Family + thanks
  pages.push(`
    <div class="kicker w">With love</div>
    <h2 class="w">Our families</h2>
    <p class="small w" style="margin-bottom:8px">Call us for anything you need.</p>
    ${C.contacts.map((c) => `<div class="contact w" data-stop><div>${esc(c.name)}<small>${esc(c.role)}</small></div><a href="tel:${esc(c.phone.replace(/\s/g, ""))}">${esc(c.phone)}</a></div>`).join("")}
    <p class="couplet w" style="margin-top:18px">${esc(C.thanks)}</p>
    <p class="small w">#${esc(C.hashtag)}</p>
    <button class="btn ghost w" data-stop id="replay">Read again</button>`);

  const leaves = pages.map((html, i) => {
    const leaf = document.createElement("div");
    leaf.className = "leaf";
    leaf.style.zIndex = pages.length - i;
    leaf.innerHTML = `<div class="face front">${html}<div class="shade"></div></div><div class="face back"></div>`;
    book.appendChild(leaf);
    // stagger the "writing" of each text line
    leaf.querySelectorAll(".w").forEach((el, n) => el.style.setProperty("--i", n));
    return leaf;
  });

  let cur = 0, busy = false;
  function render() {
    leaves.forEach((l, i) => {
      l.classList.toggle("flipped", i < cur);
      l.classList.toggle("active", i === cur);
    });
    navEl.hidden = cur === 0;
    countEl.textContent = `${cur + 1} / ${leaves.length}`;
  }
  function go(n) {
    n = Math.max(0, Math.min(leaves.length - 1, n));
    if (n === cur) return;
    // pages that are re-entered replay their painting from scratch
    leaves[n].classList.remove("active"); void leaves[n].offsetWidth;
    cur = n; render();
  }
  function openCover() {
    const seal = document.getElementById("seal");
    if (busy) return; busy = true;
    seal.classList.add("broken");
    setTimeout(() => { go(1); busy = false; }, 750);
  }
  book.addEventListener("click", (e) => {
    if (e.target.closest("[data-stop]")) return;
    if (cur === 0) return openCover();
    go(cur + 1);
  });
  document.getElementById("next").onclick = () => (cur === 0 ? openCover() : go(cur + 1));
  document.getElementById("prev").onclick = () => go(cur - 1);
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") cur === 0 ? openCover() : go(cur + 1);
    if (e.key === "ArrowLeft") go(cur - 1);
  });
  let sx = null;
  book.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
  book.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) { if (dx < 0) { cur === 0 ? openCover() : go(cur + 1); } else go(cur - 1); }
    sx = null;
  });
  document.getElementById("replay").onclick = () => {
    const seal = document.getElementById("seal"); seal.classList.remove("broken");
    go(0);
  };

  // Countdown
  const cd = document.getElementById("cd");
  function tick() {
    const ms = new Date(C.weddingDate) - Date.now();
    if (ms <= 0) { cd.innerHTML = "<b>Today is the day</b>"; return; }
    const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60;
    cd.innerHTML = [["Days", d], ["Hours", h], ["Mins", m]].map(([l, v]) => `<div><b>${v}</b><span>${l}</span></div>`).join("");
  }
  tick(); setInterval(tick, 30000);

  // RSVP
  document.getElementById("rsvp").addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const f = new FormData(ev.target);
    const data = { name: f.get("name"), attending: f.get("attending"), guests: f.get("guests"), events: f.getAll("events").join(", "), note: f.get("note"), at: new Date().toISOString() };
    const key = "rsvps:" + C.hashtag;
    const all = JSON.parse(localStorage.getItem(key) || "[]");
    all.push(data);
    localStorage.setItem(key, JSON.stringify(all));
    if (C.rsvpEndpoint) { try { await fetch(C.rsvpEndpoint, { method: "POST", mode: "no-cors", body: JSON.stringify(data) }); } catch (_) {} }
    ev.target.hidden = true;
    document.getElementById("ok").hidden = false;
  });

  // Music
  const mbtn = document.getElementById("music");
  if (C.song) {
    const audio = new Audio(C.song);
    audio.loop = true;
    mbtn.hidden = false;
    mbtn.onclick = () => { if (audio.paused) { audio.play(); mbtn.classList.add("on"); } else { audio.pause(); mbtn.classList.remove("on"); } };
    book.addEventListener("click", () => { if (audio.paused) { audio.play().catch(() => {}); mbtn.classList.add("on"); } }, { once: true });
  }

  // Ambient marigold petals drifting over everything
  const cv = document.getElementById("petals");
  if (cv && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const x = cv.getContext("2d");
    let W, H, P = [];
    const cols = ["#f2a900", "#e8751a", "#c2185b", "#f6c453"];
    const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
    size(); addEventListener("resize", size);
    for (let i = 0; i < 26; i++) P.push({ x: Math.random() * W, y: Math.random() * H, r: 3 + Math.random() * 4, vy: .4 + Math.random() * .8, vx: -.3 + Math.random() * .6, a: Math.random() * 6, va: (Math.random() - .5) * .05, c: cols[i % cols.length] });
    (function loop() {
      x.clearRect(0, 0, W, H);
      P.forEach((p) => {
        p.y += p.vy; p.x += p.vx + Math.sin(p.a) * .4; p.a += p.va;
        if (p.y > H + 10) { p.y = -10; p.x = Math.random() * W; }
        x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c;
        x.beginPath(); x.ellipse(0, 0, p.r, p.r * .55, 0, 0, 6.3); x.fill(); x.restore();
      });
      requestAnimationFrame(loop);
    })();
  }

  render();
})();
