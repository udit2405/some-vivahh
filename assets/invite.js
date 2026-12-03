(function () {
  const C = window.COUPLE;
  const book = document.getElementById("book");
  const navEl = document.getElementById("nav");
  const countEl = document.getElementById("count");
  const esc = (s) => String(s).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  document.title = `${C.groom} & ${C.bride} — Wedding Invitation`;

  const pages = [];

  // 1. Cover
  pages.push(`
    ${scene("cover", 3)}
    <div class="kicker">The wedding of</div>
    <h1>${esc(C.groom)} &amp; ${esc(C.bride)}</h1>
    ${sealSVG(esc(C.initials))}
    <div class="hint">Tap the seal to open</div>`);

  // 2. Blessing
  pages.push(`
    <div class="ganesh">॥ ${esc(C.blessing)} ॥</div>
    ${scene("wedding", 11)}
    <p class="meta">${esc(C.invitationLine)}</p>
    <h2>${esc(C.groom)} &amp; ${esc(C.bride)}</h2>
    <p class="small">${esc(C.families.groom)}<br>${esc(C.families.bride)}</p>
    <div class="cd" id="cd"></div>`);

  // 3..n. Events
  C.events.forEach((e, i) => {
    pages.push(`
      ${scene(e.theme, 20 + i * 5)}
      <div class="kicker">${esc(e.date)}</div>
      <h2>${esc(e.name)}</h2>
      <div class="couplet">${esc(e.couplet)}</div>
      <p class="meta"><b>${esc(e.time)}</b><br>${esc(e.venue)}</p>
      <a class="btn" href="${esc(e.map)}" target="_blank" rel="noopener" data-stop>Get directions</a>`);
  });

  // RSVP
  pages.push(`
    <div class="kicker">Will you join us?</div>
    <h2>RSVP</h2>
    <form class="rsvp" id="rsvp" data-stop>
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
    <div class="kicker">With love</div>
    <h2>Our families</h2>
    <p class="small" style="margin-bottom:8px">Call us for anything you need.</p>
    ${C.contacts.map((c) => `<div class="contact" data-stop><div>${esc(c.name)}<small>${esc(c.role)}</small></div><a href="tel:${esc(c.phone.replace(/\s/g, ""))}">${esc(c.phone)}</a></div>`).join("")}
    <p class="couplet" style="margin-top:18px">${esc(C.thanks)}</p>
    <p class="small">#${esc(C.hashtag)}</p>
    <button class="btn ghost" data-stop id="replay">Read again</button>`);

  // Build leaves
  const leaves = pages.map((html, i) => {
    const leaf = document.createElement("div");
    leaf.className = "leaf";
    leaf.style.zIndex = pages.length - i;
    leaf.innerHTML = `<div class="face front">${html}</div><div class="face back"></div>`;
    book.appendChild(leaf);
    return leaf;
  });

  let cur = 0;
  function render() {
    leaves.forEach((l, i) => {
      l.classList.toggle("flipped", i < cur);
      l.classList.toggle("active", i === cur);
    });
    navEl.hidden = cur === 0;
    countEl.textContent = `${cur + 1} / ${leaves.length}`;
  }
  function go(n) {
    cur = Math.max(0, Math.min(leaves.length - 1, n));
    render();
  }
  book.addEventListener("click", (e) => {
    if (e.target.closest("[data-stop]")) return;
    go(cur + 1);
  });
  document.getElementById("next").onclick = () => go(cur + 1);
  document.getElementById("prev").onclick = () => go(cur - 1);
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") go(cur + 1);
    if (e.key === "ArrowLeft") go(cur - 1);
  });
  let sx = null;
  book.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
  book.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1));
    sx = null;
  });
  document.getElementById("replay").onclick = () => go(0);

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
    const data = {
      name: f.get("name"), attending: f.get("attending"), guests: f.get("guests"),
      events: f.getAll("events").join(", "), note: f.get("note"), at: new Date().toISOString()
    };
    const key = "rsvps:" + C.hashtag;
    const all = JSON.parse(localStorage.getItem(key) || "[]");
    all.push(data);
    localStorage.setItem(key, JSON.stringify(all));
    if (C.rsvpEndpoint) {
      try { await fetch(C.rsvpEndpoint, { method: "POST", mode: "no-cors", body: JSON.stringify(data) }); } catch (_) {}
    }
    ev.target.hidden = true;
    document.getElementById("ok").hidden = false;
  });

  // Music
  const mbtn = document.getElementById("music");
  if (C.song) {
    const audio = new Audio(C.song);
    audio.loop = true;
    mbtn.hidden = false;
    mbtn.onclick = () => {
      if (audio.paused) { audio.play(); mbtn.classList.add("on"); } else { audio.pause(); mbtn.classList.remove("on"); }
    };
    book.addEventListener("click", () => { if (cur === 1 && audio.paused) { audio.play().catch(() => {}); mbtn.classList.add("on"); } }, { once: true });
  }

  render();
})();
