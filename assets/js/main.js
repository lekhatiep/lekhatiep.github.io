(function () {
  "use strict";

  const nav = document.getElementById("site-nav");
  const toggle = document.querySelector(".nav-toggle");
  // Ở trang dự án, menu dẫn về trang chính nên không có section để đánh dấu
  const links = [...nav.querySelectorAll("a")].filter((link) => document.querySelector(link.hash));
  const sections = links.map((link) => document.querySelector(link.hash));

  let lang = "en";

  // Menu trên mobile
  function menuLabel(open) {
    if (lang === "vi") return window.LANG_VI[open ? "menu.close" : "menu.open"];
    return open ? "Close menu" : "Open menu";
  }

  function setMenu(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", menuLabel(open));
    toggle.firstElementChild.className = open ? "bi bi-x" : "bi bi-list";
  }

  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      toggle.focus();
    }
  });

  // Đánh dấu section đang xem
  function markCurrent() {
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    let current = -1;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= 120) current = i;
    });
    if (atBottom) current = sections.length - 1;

    links.forEach((link, i) => {
      if (i === current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  window.addEventListener("scroll", markCurrent, { passive: true });
  window.addEventListener("resize", markCurrent);

  // Chuyển đổi ngôn ngữ: mặc định tiếng Anh, lựa chọn được lưu trong localStorage
  const LANG_KEY = "lang";
  const langToggle = document.querySelector(".lang-toggle");

  // Ghi lại bản tiếng Anh có sẵn trong HTML để chuyển ngược về được
  const texts = [
    ...[...document.querySelectorAll("[data-i18n]")].map((el) => [el, "innerHTML", el.dataset.i18n]),
    ...[...document.querySelectorAll("[data-i18n-label]")].map((el) => [el, "ariaLabel", el.dataset.i18nLabel]),
    ...[...document.querySelectorAll("[data-i18n-alt]")].map((el) => [el, "alt", el.dataset.i18nAlt]),
    ...[...document.querySelectorAll("[data-i18n-content]")].map((el) => [el, "content", el.dataset.i18nContent]),
  ].map(([target, prop, key]) => ({ target, prop, en: target[prop], vi: window.LANG_VI[key] }));

  // Ảnh và video có hai bản, tên file kết thúc bằng -en hoặc -vi
  document.querySelectorAll("[data-lang-asset]").forEach((el) => {
    ["src", "href", "poster"].forEach((attr) => {
      const en = el.getAttribute(attr);
      if (en) texts.push({ target: el, prop: attr, en, vi: en.replace("-en.", "-vi.") });
    });
  });

  function setLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    texts.forEach((t) => {
      if (t.current !== lang && !(lang === "en" && !t.current)) t.target[t.prop] = t[lang];
      t.current = lang;
    });
    langToggle.textContent = lang === "en" ? "Tiếng Việt" : "English";
    langToggle.lang = lang === "en" ? "vi" : "en";
    setMenu(nav.classList.contains("open"));
    markCurrent();
  }

  // localStorage có thể bị trình duyệt chặn, khi đó vẫn đổi được nhưng không lưu
  function readLang() {
    try {
      return localStorage.getItem(LANG_KEY);
    } catch {
      return null;
    }
  }

  function saveLang() {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {}
  }

  langToggle.addEventListener("click", () => {
    setLang(lang === "en" ? "vi" : "en");
    saveLang();
  });

  setLang(readLang() === "vi" ? "vi" : "en");
})();
