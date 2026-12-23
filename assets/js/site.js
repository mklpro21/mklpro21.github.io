/* mklpro21.com — meni na telefonu in gibanje. Brez knjižnic, brez zunanjih zahtevkov.
   Vsebina je vedno v HTML; skript jo le razporedi v čas. Opis: README.md, »Gibanje«. */
(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------------- meni --- */

  const btn = $(".menu-btn");
  const menu = $(".menu");
  if (btn && menu) {
    const set = (open) => {
      menu.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
    };
    btn.addEventListener("click", () => set(!menu.classList.contains("open")));
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    document.addEventListener("click", (e) => { if (!e.target.closest(".nav")) set(false); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("open")) { set(false); btn.focus(); }
    });
  }

  if (!("IntersectionObserver" in window)) return;

  /* Enkrat, ko element pride v spodnji del zaslona. */
  const once = (el, margin, fn) => {
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      fn();
    }, { rootMargin: `0px 0px -${margin}% 0px` });
    io.observe(el);
  };

  /* ---------------------------------------------------------------- zoom ---
     data-zoom="x y širina višina" — izrez posnetka v odstotkih. */

  $$(".device[data-zoom]").forEach((device) => {
    const screen = $(".device-screen", device);
    const shot = $("img", screen);
    const [x, y, w, h] = device.dataset.zoom.split(" ").map((n) => n / 100);
    const loupe = document.createElement("div");
    const img = shot.cloneNode();
    img.alt = "";
    loupe.className = "loupe";
    loupe.setAttribute("aria-hidden", "true");
    loupe.append(img);

    const place = () => {
      const sw = screen.clientWidth;
      const sh = screen.clientHeight;
      if (!sw) return;
      const view = document.documentElement.clientWidth;
      const k = Math.min(sw < 200 ? 1.75 : 1.36, (view - 24) / (w * sw));
      const width = w * sw * k;
      const height = h * sh * k;
      const left = screen.offsetLeft + (x + w / 2) * sw - width / 2;
      /* offsetLeft ne pozna transform, zato animacija prihoda položaja ne pokvari */
      let page = 0;
      for (let n = device; n; n = n.offsetParent) page += n.offsetLeft;
      const shift = Math.max(12 - page - left, 0) + Math.min(view - 12 - page - left - width, 0);
      Object.assign(loupe.style, {
        left: `${left + shift}px`,
        top: `${screen.offsetTop + (y + h / 2) * sh - height / 2}px`,
        width: `${width}px`,
        height: `${height}px`,
      });
      loupe.style.setProperty("--from", 1 / k);
      loupe.style.setProperty("--back", `${-shift}px`);
      Object.assign(img.style, {
        width: `${sw * k}px`,
        height: `${sh * k}px`,
        left: `${-x * sw * k}px`,
        top: `${-y * sh * k}px`,
      });
    };

    device.append(loupe);
    place();
    addEventListener("resize", place);
    if (calm) device.classList.add("zoomed");
    else once(loupe, 28, () => device.classList.add("zoomed"));
  });

  if (calm) return;

  /* ---------------------------------------------------------------- prihod ---
     Skrije se samo tisto, kar je ob nalaganju pod robom zaslona. */

  const slide = (trigger, items, side, step = 80, start = 0) => {
    if (!trigger || trigger.getBoundingClientRect().top < innerHeight) return;
    const list = items.filter(Boolean);
    list.forEach((el, i) => {
      el.dataset.r = side;
      el.style.setProperty("--d", `${start + i * step}ms`);
    });
    once(trigger, 14, () => {
      list.forEach((el) => el.classList.add("in"));
      setTimeout(() => list.forEach((el) => {
        el.removeAttribute("data-r");
        el.classList.remove("in");
        el.style.removeProperty("--d");
      }), start + list.length * step + 1100);
    });
  };

  $$(".section-head").forEach((el) => slide(el, [...el.children], "l", 90));

  $$(".feature").forEach((el) => {
    const rev = el.classList.contains("rev");
    const text = $(".ftext", el) || el.firstElementChild;
    const parts = [...text.children].flatMap((c) => (c.matches(".ticks") ? [...c.children] : [c]));
    slide(text, parts, rev ? "r" : "l", 90);
    const media = [...el.children].find((c) => c !== text);
    if (media) slide(media, media.matches(".two-up") ? [...media.children] : [media], rev ? "l" : "r", 140, 120);
  });

  /* celice mreže imajo podlago v barvi črt, zato se premika vsebina, ne celica */
  $$(".steps, .cards, .platforms").forEach((el) =>
    [...el.children].forEach((cell, i) => slide(cell, [...cell.children], "u", 70, i * 160)));

  $$(".trio").forEach((el) => slide(el, [...el.children], "u", 150));
  $$(".films").forEach((el) => {
    slide(el, [el.firstElementChild], "l");
    slide(el, [el.lastElementChild], "r");
  });
  $$(".split").forEach((el) => {
    slide(el.firstElementChild, [...el.firstElementChild.children], "l");
    $$(".stack > div", el).forEach((row) => slide(row, [row], "r"));
  });
  $$(".note").forEach((el) => slide(el, [el], "l"));
  $$(".crossapp, .report").forEach((el) => slide(el, [el], "u"));
  $$(".cta").forEach((el) => slide(el, [...el.children].filter((c) => !c.matches(".platforms")), "u"));

  /* ---------------------------------------------------------------- števec --- */

  $$(".odo").forEach((odo) => {
    const value = odo.textContent.trim();
    if (odo.getBoundingClientRect().top < innerHeight) return;

    const spoken = document.createElement("span");
    spoken.className = "vh";
    spoken.textContent = value;
    const face = document.createElement("span");
    face.setAttribute("aria-hidden", "true");

    const reels = [];
    [...value].forEach((ch) => {
      if (!/\d/.test(ch)) { face.append(ch); return; }
      const digit = document.createElement("span");
      const reel = document.createElement("span");
      const turns = reels.length + 1;
      digit.className = "odo-digit";
      digit.innerHTML = `<b>${ch}</b>`;
      for (let n = 0; n <= turns * 10 + Number(ch); n += 1) {
        reel.insertAdjacentHTML("beforeend", `<i>${n % 10}</i>`);
      }
      reel.style.setProperty("--t", `${1300 + reels.length * 450}ms`);
      digit.append(reel);
      face.append(digit);
      reels.push([reel, turns * 10 + Number(ch)]);
    });
    odo.replaceChildren(spoken, face);

    once(odo, 20, () => setTimeout(() => {
      reels.forEach(([reel, n]) => { reel.style.transform = `translateY(${-n}em)`; });
      setTimeout(() => { odo.textContent = value; }, 1400 + reels.length * 450);
    }, 350));
  });

  /* ---------------------------------------------------------------- pot ---
     Konica črte sledi točki na treh četrtinah zaslona: ob nalaganju se zapelje do nje,
     naprej jo riše drsenje. Telefon se približa z isto mero. */

  const hero = $(".hero");
  const trace = hero && $(".hero-trace", hero);
  if (!trace) return;

  const path = $("#trace", trace);
  const [glow, line, marks] = $$("use", trace);
  const nodes = $$("circle", trace);
  const phone = $(".device-lg", hero);
  const total = path.getTotalLength();
  const NS = "http://www.w3.org/2000/svg";
  const dot = (cls, r) => {
    const c = document.createElementNS(NS, "circle");
    c.setAttribute("class", cls);
    c.setAttribute("r", r);
    trace.append(c);
    return c;
  };
  const tips = [dot("tip-halo", 20), dot("tip", 7)];
  nodes.forEach((n) => n.classList.add("node"));

  let intro = 0;
  let drawn = -1;

  const draw = () => {
    const box = trace.getBoundingClientRect();
    const p = intro * Math.min(Math.max((innerHeight * 0.75 - box.top) / box.height, 0), 1);
    if (Math.abs(p - drawn) < 0.0015) return;
    drawn = p;
    const len = total * p;
    const solid = `${len} ${total}`;
    glow.setAttribute("stroke-dasharray", solid);
    line.setAttribute("stroke-dasharray", solid);
    const pairs = Math.floor(len / 36);
    marks.setAttribute("stroke-dasharray", pairs ? `${"16 20 ".repeat(pairs)}0 ${total}` : `0 ${total}`);
    const at = path.getPointAtLength(len);
    tips.forEach((c) => { c.setAttribute("cx", at.x); c.setAttribute("cy", at.y); });
    nodes.forEach((n) => n.classList.toggle("on", Number(n.getAttribute("cy")) <= at.y));
    if (phone) phone.style.setProperty("--z", (0.95 + 0.1 * p).toFixed(4));
  };

  const began = performance.now();
  const drive = (now) => {
    const t = Math.min(Math.max((now - began) / 2200, 0), 1);
    intro = 1 - (1 - t) ** 3;
    draw();
    if (t < 1) requestAnimationFrame(drive);
  };
  draw();
  requestAnimationFrame(drive);

  let queued = false;
  addEventListener("scroll", () => {
    if (queued || scrollY > hero.offsetHeight) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; draw(); });
  }, { passive: true });
})();
