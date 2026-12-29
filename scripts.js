/* =========================================================
   Acadium — landing page scripts (vanilla JS, kutubxonasiz)
   ========================================================= */
(function () {
  "use strict";

  // Scroll-reveal CSS faqat JS ishlaganda yoqiladi (JS o'chiq bo'lsa kontent ko'rinib turadi)
  document.documentElement.classList.add("js");

  // i18n.js yuklanmasa ham sahifa ishlashi uchun zaxira
  const t = (key, vars) => (window.I18N ? window.I18N.t(key, vars) : key);

  const header = document.querySelector(".site-header");
  const burger = document.getElementById("burger");
  const nav = document.getElementById("mainNav");

  /* ---------- 1. Header: scroll qilganda soya ---------- */
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- 2. Mobil menyu (hamburger) ---------- */
  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", t(open ? "nav.ariaMenuClose" : "nav.ariaMenuOpen"));
  }
  burger.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  window.addEventListener("resize", () => { if (window.innerWidth > 860) setMenu(false); });
  // Til almashganda burger yorlig'i to'g'ri holatda qolsin
  document.addEventListener("languagechange", () => setMenu(nav.classList.contains("is-open")));

  /* ---------- 3. Smooth scroll (anchor linklar) ---------- */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (id.length < 2) return;               // href="#" — placeholder linklar
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset = header.offsetHeight + 12;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
      setMenu(false);
    });
  });

  /* ---------- 4. Scroll animatsiyalar (Intersection Observer) ---------- */
  // Bir guruhdagi elementlarga kichik kechikish (stagger) beramiz
  document.querySelectorAll(".problem-grid, .features-grid, .timeline, .stats-grid").forEach((group) => {
    group.querySelectorAll(".reveal").forEach((el, i) => el.style.setProperty("--stagger", `${i * 80}ms`));
  });

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- 5. Statistika raqamlarini sanash ---------- */
  function countUp(el) {
    const target = Number(el.dataset.target) || 0;
    const suffix = el.dataset.suffix || "";
    if (reduceMotion) { el.textContent = target + suffix; return; }
    const duration = 1400;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);   // easeOutCubic
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  const counters = document.querySelectorAll("[data-target]");
  if ("IntersectionObserver" in window) {
    const cio = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        countUp(entry.target);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.5 });
    counters.forEach((el) => cio.observe(el));
  } else {
    counters.forEach(countUp);
  }

  /* ---------- 6. Rollar bo'limi — tablar ---------- */
  const tabs = Array.from(document.querySelectorAll(".tab"));
  // Faol tab ortidagi shisha tomchini joyiga suradi
  const tabList = document.querySelector(".tab-list");
  function moveThumb() {
    const active = tabs.find((btn) => btn.classList.contains("is-active"));
    tabList.style.setProperty("--tx", `${active.offsetLeft}px`);
    tabList.style.setProperty("--tw", `${active.offsetWidth}px`);
  }
  function activateTab(tab) {
    tabs.forEach((btn) => {
      const active = btn === tab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
      btn.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(btn.getAttribute("aria-controls"));
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
    });
    moveThumb();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => activateTab(tab));
    // Klaviatura: chap/o'ng strelka bilan tablar orasida yurish
    tab.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const next = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
      activateTab(next);
      next.focus();
    });
  });

  // Ekran o'lchami, shrift yoki til o'zgarsa ham tomchi joyida qoladi
  if ("ResizeObserver" in window) {
    const tro = new ResizeObserver(moveThumb);
    tabs.forEach((tab) => tro.observe(tab));
  }
  moveThumb();

  /* ---------- 7. Forma submit (FormSubmit orqali emailga yuboriladi) ---------- */
  const form = document.getElementById("leadForm");
  const msg = document.getElementById("formMsg");
  const submitBtn = form.querySelector('button[type="submit"]');

  // Oxirgi xabarni eslab qolamiz — til almashsa, o'sha tilda qayta chizamiz
  let lastMsg = null;                       // { key, vars }
  function showMsg(key, vars) {
    lastMsg = key ? { key, vars } : null;
    msg.textContent = key ? t(key, vars) : "";
  }
  document.addEventListener("languagechange", () => {
    if (lastMsg) msg.textContent = t(lastMsg.key, lastMsg.vars);
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());

    // Oddiy validatsiya
    let valid = true;
    form.querySelectorAll("input:not([type=hidden]):not([name=_honey])").forEach((input) => {
      const value = input.value.trim();
      const bad = input.name === "phone" ? value.replace(/\D/g, "").length < 9 : value.length < 2;
      input.classList.toggle("is-invalid", bad);
      if (bad) valid = false;
    });

    if (!valid) {
      showMsg("cta.invalid");
      return;
    }

    const btnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = t("cta.sending");
    showMsg(null);

    try {
      // FormSubmit AJAX endpoint — forma action\u2019idagi email manzilga yuboradi
      const endpoint = form.action.replace("formsubmit.co/", "formsubmit.co/ajax/");
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json().catch(() => ({}));

      if (!res.ok || String(result.success) !== "true") throw new Error(result.message || "Form submit failed");

      showMsg("cta.success", { name: data.name });
      form.reset();
      // reset yashirin maydonlarni ham tozalaydi — joriy tilga qayta to'ldiramiz
      const subject = form.querySelector('input[name="_subject"]');
      if (subject) subject.value = t("cta.subject");
      const leadLang = document.getElementById("leadLang");
      if (leadLang && window.I18N) leadLang.value = window.I18N.lang;
    } catch (err) {
      console.error("Acadium \u2014 forma yuborilmadi:", err);
      showMsg("cta.error");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = btnText;
    }
  });

  form.addEventListener("input", (e) => e.target.classList.remove("is-invalid"));

  /* ---------- 8. APK uchun QR-kod (kompyuterdan kirganlar telefonda skanerlaydi) ---------- */
  const apkLink = document.getElementById("apkLink");
  const qrBox = document.getElementById("dlQr");
  // Faqat sayt hostingda ochilganda (file:// da QR ma'nosiz) va kutubxona yuklangan bo'lsa
  if (apkLink && qrBox && /^https?:$/.test(location.protocol) && typeof window.qrcode === "function") {
    const qr = window.qrcode(0, "M");
    qr.addData(apkLink.href);                  // to'liq manzil: https://sayt/downloads/Acadium-1.0.0.apk
    qr.make();
    document.getElementById("dlQrCode").innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
    qrBox.hidden = false;
  }

  /* ---------- 9. iPhone'dan kirganlarga "faqat Android" eslatmasini ajratib ko'rsatish ---------- */
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);   // iPadOS
  if (isIOS) document.documentElement.classList.add("is-ios");

  /* ---------- 10. Suzuvchi ilova banneri: hero'dan keyin chiqadi, yuklab olish/forma bo'limida yashirinadi ---------- */
  const dlFloat = document.getElementById("dlFloat");
  if (dlFloat) {
    const hideZones = ["download", "contact"].map((id) => document.getElementById(id)).filter(Boolean);
    const focusables = dlFloat.querySelectorAll("a, button");
    // Yopilgan bo'lsa shu sessiyada qayta chiqmaydi (storage bloklangan bo'lsa ham ishlayveradi)
    let closed = false;
    try { closed = sessionStorage.getItem("dlFloatClosed") === "1"; } catch (e) {}
    // Bo'lim ekranda ko'rinib turibdimi (qisman bo'lsa ham)
    const visible = (el) => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight && r.bottom > 0;
    };
    const update = () => {
      const show = !closed && window.scrollY > 480 && !hideZones.some(visible);
      dlFloat.classList.toggle("is-shown", show);
      dlFloat.setAttribute("aria-hidden", String(!show));
      focusables.forEach((el) => { el.tabIndex = show ? 0 : -1; });
    };
    document.getElementById("dlFloatClose").addEventListener("click", () => {
      closed = true;
      try { sessionStorage.setItem("dlFloatClosed", "1"); } catch (e) {}
      update();
    });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------- 11. Liquid glass ---------- */
  const hasMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Kartochka qirrasidagi yorug'lik kursor ortidan yuradi
  if (hasMouse) {
    document.querySelectorAll(".problem-card, .feature, .tab-panel, .dl-box, .cta-box").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
        el.classList.add("is-lit");
      });
      el.addEventListener("pointerleave", () => el.classList.remove("is-lit"));
    });
  }

  // Scroll jonli qilsin: nur kartochka ustidan o'tadi, tomchilar sekinroq suzadi, menyu cho'ziladi
  const squish = { nav: document.querySelector(".nav-wrap"), float: dlFloat };
  const bendMaps = [];                       // tezlikka qarab kuchayadigan linzalar
  if (!reduceMotion) {
    const panes = Array.from(document.querySelectorAll(".problem-card, .feature, .tab-panel, .dl-box, .cta-box"));
    const glares = panes.map((pane) => {
      const g = document.createElement("span");
      g.className = "glare";
      g.setAttribute("aria-hidden", "true");
      pane.prepend(g);
      return g;
    });
    const drops = Array.from(document.querySelectorAll(".drop"));
    let lastY = window.scrollY, target = 0, pos = 0, vel = 0, running = false;

    const frame = () => {
      const y = window.scrollY, vh = window.innerHeight;
      target = Math.max(-1, Math.min(1, (y - lastY) / 55));
      lastY = y;
      // Prujina: to'xtaganda bir-ikki tebranib joyiga qaytadi
      vel = (vel + (target - pos) * 0.16) * 0.78;
      pos += vel;

      // Avval hammasini o'lchaymiz, keyin yozamiz (layout qayta-qayta hisoblanmasin)
      const paneRects = panes.map((el) => el.getBoundingClientRect());
      const dropRects = drops.map((el) => el.parentElement.getBoundingClientRect());
      paneRects.forEach((r, i) => {
        if (r.height && r.bottom > -40 && r.top < vh + 40) {
          // Yonma-yon kartochkalarda nur ketma-ket o'tsin
          const p = (vh - r.top) / (vh + r.height) - r.left / window.innerWidth * 0.18;
          glares[i].style.setProperty("--p", p.toFixed(4));
        }
      });
      dropRects.forEach((r, i) => {
        if (r.bottom > -400 && r.top < vh + 400) {
          const fromCenter = r.top + r.height / 2 - vh / 2;
          drops[i].style.setProperty("--dy", `${(-fromCenter * (0.22 + (i % 2) * 0.12)).toFixed(1)}px`);
        }
      });
      const amount = Math.min(Math.abs(pos), 1);
      [squish.nav, squish.float].forEach((el) => {
        if (!el) return;
        el.style.setProperty("--sq", pos.toFixed(3));
        el.style.setProperty("--sqa", amount.toFixed(3));
      });
      bendMaps.forEach((bend) => bend(amount));

      if (Math.abs(pos) > 0.002 || Math.abs(vel) > 0.002 || target !== 0) requestAnimationFrame(frame);
      else running = false;
    };
    const wake = () => { if (!running) { running = true; requestAnimationFrame(frame); } };
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    wake();
  }

  // Haqiqiy sinish: shisha qirrasi ortidagi tasvirni linza kabi egadi.
  // backdrop-filter ichida SVG filtrni faqat Chromium chizadi; Safari/Firefox'da oddiy blur qoladi.
  const isChromium = !!(navigator.userAgentData && navigator.userAgentData.brands.some((b) => b.brand === "Chromium"));
  const lessGlass = window.matchMedia("(prefers-reduced-transparency: reduce)").matches;
  if (isChromium && hasMouse && !lessGlass && "ResizeObserver" in window) {
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.style.cssText = "position:absolute;width:0;height:0";
    document.body.appendChild(svg);

    // Siljish xaritasi: R/G kanallari har nuqtada tasvir qayerga surilishini aytadi (128 = joyida)
    const displacementMap = (w, h, radius, bezel) => {
      const canvas = document.createElement("canvas");
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext("2d");
      const img = ctx.createImageData(w, h);
      const hw = w / 2, hh = h / 2;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const px = x + 0.5 - hw, py = y + 0.5 - hh;
          const qx = Math.abs(px) - (hw - radius), qy = Math.abs(py) - (hh - radius);
          const ox = Math.max(qx, 0), oy = Math.max(qy, 0);
          const corner = Math.hypot(ox, oy);
          const depth = radius - corner - Math.min(Math.max(qx, qy), 0);   // qirragacha masofa
          let nx = 0, ny = 0;
          if (corner > 0) { nx = (ox / corner) * Math.sign(px); ny = (oy / corner) * Math.sign(py); }
          else if (qx > qy) nx = Math.sign(px);
          else ny = Math.sign(py);
          const k = Math.min(Math.max(depth / bezel, 0), 1);
          const bend = 1 - Math.sqrt(1 - (1 - k) * (1 - k));               // yumaloq qirra profili
          const i = (y * w + x) * 4;
          img.data[i] = 128 - nx * bend * 127;
          img.data[i + 1] = 128 - ny * bend * 127;
          img.data[i + 2] = 128;
          img.data[i + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      return canvas.toDataURL();
    };

    const lens = (el, id, { inset = 0, radius, bezel, scale, blur, prism = 0 }) => {
      let last = "", nodes = [], lastBoost = 0;
      const build = () => {
        const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight - inset * 2);
        if (!w || !h || last === `${w}x${h}`) return;
        last = `${w}x${h}`;
        const old = document.getElementById(id);
        if (old) old.remove();
        const r = Math.min(radius, h / 2, w / 2);
        svg.insertAdjacentHTML("beforeend",
          `<filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="${blur}" result="b"/>
            <feImage href="${displacementMap(w, h, r, Math.min(bezel, h / 2))}" x="0" y="0" width="${w}" height="${h}" result="m"/>
            ${prism ? `
            <feDisplacementMap data-k="${1 + prism}" in="b" in2="m" scale="${scale * (1 + prism)}" xChannelSelector="R" yChannelSelector="G" result="dr"/>
            <feDisplacementMap data-k="1" in="b" in2="m" scale="${scale}" xChannelSelector="R" yChannelSelector="G" result="dg"/>
            <feDisplacementMap data-k="${1 - prism}" in="b" in2="m" scale="${scale * (1 - prism)}" xChannelSelector="R" yChannelSelector="G" result="db"/>
            <feColorMatrix in="dr" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r"/>
            <feColorMatrix in="dg" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g"/>
            <feColorMatrix in="db" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="bl"/>
            <feBlend in="r" in2="g" mode="screen" result="rg"/>
            <feBlend in="rg" in2="bl" mode="screen" result="d"/>` : `
            <feDisplacementMap in="b" in2="m" scale="${scale}" xChannelSelector="R" yChannelSelector="G" result="d"/>`}
            <feColorMatrix in="d" type="saturate" values="1.6"/>
          </filter>`);
        el.style.setProperty("--lens", `url(#${id})`);
        nodes = Array.from(svg.querySelectorAll(`#${id} feDisplacementMap[data-k]`));
      };
      if (prism) bendMaps.push((amount) => {
        const boost = Math.round(amount * 20) / 20;
        if (boost === lastBoost) return;
        lastBoost = boost;
        nodes.forEach((n) => n.setAttribute("scale", scale * n.dataset.k * (1 + boost * 0.9)));
      });
      new ResizeObserver(build).observe(el);
      build();
    };
    lens(document.querySelector(".nav-wrap"), "lens-nav", { inset: 8, radius: 999, bezel: 26, scale: 70, blur: 5.5, prism: 0.22 });
    lens(document.querySelector(".dash"), "lens-dash", { radius: 30, bezel: 34, scale: 110, blur: 6 });
    if (dlFloat) lens(dlFloat, "lens-float", { radius: 999, bezel: 28, scale: 70, blur: 3.2, prism: 0.22 });
    document.querySelectorAll(".problem-card, .feature").forEach((el, i) => {
      lens(el, `lens-card-${i}`, { radius: 26, bezel: 30, scale: 80, blur: 5 });
    });
    document.documentElement.classList.add("refract");
  }

  /* ---------- 12. Kun / tun rejimi ---------- */
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeBtn");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  function applyTheme(theme) {
    root.dataset.theme = theme;
    themeBtn.setAttribute("aria-pressed", String(theme === "dark"));
    themeMeta.content = theme === "dark" ? "#0b0b0f" : "#f5f6fa";
  }
  applyTheme(root.dataset.theme === "dark" ? "dark" : "light");
  themeBtn.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("acadium-theme", next); } catch (e) {}
    if (!document.startViewTransition || reduceMotion) { applyTheme(next); return; }
    const b = themeBtn.getBoundingClientRect();
    const x = b.left + b.width / 2, y = b.top + b.height / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(() => applyTheme(next)).ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(.4, 0, .2, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    }).catch(() => {});                      // tab yashirin bo'lsa animatsiyasiz almashadi
  });
  // O'zi tanlamagan bo'lsa, tizim rejimiga ergashadi
  systemDark.addEventListener("change", (e) => {
    let saved = null;
    try { saved = localStorage.getItem("acadium-theme"); } catch (err) {}
    if (!saved) applyTheme(e.matches ? "dark" : "light");
  });

  /* ---------- 13. Hero'dagi jonli demo: panelda bosiladi, ota-ona ilovasida ko'rinadi ---------- */
  const demo = document.getElementById("demo");
  if (demo) {
    const $ = (id) => document.getElementById(id);
    const phone = $("demoPhone"), todayCard = $("demoToday"), statusEl = $("demoStatus"), feed = $("demoFeed");
    const spark = $("demoSpark"), tap = $("demoTap");
    const rows = Array.from(demo.querySelectorAll(".row"));
    const BASE = { present: 9, late: 0, absent: 0 };          // guruhdagi qolgan o'quvchilar
    const TIME = { present: "14:02", late: "14:17", absent: "" };
    const ICON = {
      grade: ["ic-lilac", '<path d="m12 3 2.800 5.700 6.200.9-4.500 4.400 1.100 6.200L12 17.300l-5.600 2.900 1.100-6.200L3 9.600l6.200-.9Z"/>', "try.nGrade", "try.subj"],
      hw: ["ic-sky", '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6"/>', "try.nHw", "try.due"],
    };
    let kids = {}, current = "Aziz";
    const reset = () => { rows.forEach((r) => { kids[r.dataset.kid] = { mark: "wait", feed: [] }; }); current = "Aziz"; };

    const render = (fresh) => {
      const kid = kids[current];
      rows.forEach((r) => {
        r.classList.toggle("is-on", r.dataset.kid === current);
        r.querySelectorAll(".mk").forEach((b) => b.setAttribute("aria-pressed", String(kids[r.dataset.kid].mark === b.dataset.mark)));
      });
      Object.keys(BASE).forEach((k) => {
        demo.querySelector(`[data-kpi="${k}"]`).textContent = BASE[k] + Object.values(kids).filter((x) => x.mark === k).length;
      });
      $("demoKid").textContent = current;
      todayCard.dataset.s = kid.mark;
      statusEl.dataset.i18n = `try.${kid.mark}`;               // til almashsa i18n.js o'zi yangilaydi
      statusEl.textContent = t(`try.${kid.mark}`);
      $("demoTime").textContent = TIME[kid.mark] || "";
      feed.innerHTML = kid.feed.length
        ? kid.feed.map((type, i) => {
            const [cls, path, title, sub] = ICON[type];
            return `<div class="notif${fresh && i === 0 ? " is-new" : ""}"><span class="n-ic ${cls}"><svg viewBox="0 0 24 24" aria-hidden="true">${path}</svg></span><div><b data-i18n="${title}">${t(title)}</b><small data-i18n="${sub}">${t(sub)}</small></div></div>`;
          }).join("")
        : `<p class="feed-empty" data-i18n="try.empty">${t("try.empty")}</p>`;
    };

    const centre = (el) => {
      const a = el.getBoundingClientRect(), b = demo.getBoundingClientRect();
      return [a.left - b.left + a.width / 2, a.top - b.top + a.height / 2];
    };
    // Bosilgan joydan telefonga uchqun uchadi: sabab va natija bog'lanadi
    const send = (from, done) => {
      if (reduceMotion || !spark.animate) { done(); return; }
      const [x1, y1] = centre(from), [x2, y2] = centre(todayCard);
      const at = (x, y, s) => `translate(${x}px, ${y}px) scale(${s})`;
      spark.animate([
        { transform: at(x1, y1, .4), opacity: 1 },
        { transform: at((x1 + x2) / 2, Math.min(y1, y2) - 46, 1.15), opacity: 1, offset: .5 },
        { transform: at(x2, y2, .5), opacity: .9 },
      ], { duration: 430, easing: "ease-in-out" });
      setTimeout(done, 400);
    };
    const press = (btn) => {
      const row = btn.closest(".row");
      if (row) { current = row.dataset.kid; kids[current].mark = btn.dataset.mark; }
      const kid = kids[current];
      if (!row) kid.feed = [btn.dataset.act, ...kid.feed.filter((x) => x !== btn.dataset.act)];
      if (row) {                                               // panel darhol o'zgaradi, telefon uchqun yetganda
        row.querySelectorAll(".mk").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      }
      send(btn, () => {
        render(!row);
        phone.classList.remove("is-bump");
        void phone.offsetWidth;
        phone.classList.add("is-bump");
      });
    };

    // O'zi ko'rsatib turadi; odam tegishi bilan boshqaruv unga o'tadi
    let auto = !reduceMotion, seen = true, step = 0, timer = 0;
    const script = ['[data-kid="Aziz"] .mk-present', '[data-act="grade"]', '[data-act="hw"]', '[data-kid="Madina"] .mk-late', '[data-act="hw"]', null];
    const tick = () => {
      if (!auto) return;
      if (!seen || document.hidden) { timer = setTimeout(tick, 800); return; }
      const sel = script[step];
      step = (step + 1) % script.length;
      if (!sel) { tap.style.opacity = 0; timer = setTimeout(() => { if (auto) { reset(); render(); tick(); } }, 1600); return; }
      const btn = demo.querySelector(sel);
      const [x, y] = centre(btn);
      tap.style.opacity = 1;
      tap.style.transform = `translate(${x}px, ${y}px)`;
      timer = setTimeout(() => {
        if (!auto) return;
        tap.style.transform = `translate(${x}px, ${y}px) scale(.72)`;
        btn.classList.add("is-tap");
        press(btn);
        timer = setTimeout(() => { btn.classList.remove("is-tap"); timer = setTimeout(tick, 1150); }, 170);
      }, 800);
    };
    const takeOver = () => {
      if (!auto) return;
      auto = false;
      clearTimeout(timer);
      tap.style.opacity = 0;
      demo.querySelectorAll(".is-tap").forEach((el) => el.classList.remove("is-tap"));
      phone.setAttribute("aria-live", "polite");
    };
    demo.addEventListener("pointerdown", takeOver);
    demo.addEventListener("focusin", takeOver);
    demo.addEventListener("click", (e) => {
      const btn = e.target.closest(".mk, .act");
      if (!btn) return;
      takeOver();
      press(btn);
    });
    if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: .35 }).observe(demo);

    reset();
    if (reduceMotion) { kids.Aziz.mark = "present"; kids.Aziz.feed = ["grade"]; }
    render();
    timer = setTimeout(tick, 900);
  }

  /* ---------- 14. Footer yili ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();