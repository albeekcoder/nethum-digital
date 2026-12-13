/* Nethum Digital · site behaviour: language, theme, navigation, content rendering. */
(function () {
  "use strict";

  var WHATSAPP = "972598694945";
  var DEFAULT_TEXT_AR = "مرحباً Nethum Digital، أريد الاستفسار عن خدماتكم الرقمية.";
  var DEFAULT_TEXT_EN = "Hello Nethum Digital, I would like to ask about your digital services.";

  var ICONS = {
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    sparkles: '<path d="M12 3l1.8 4.6L18.5 9.4l-4.7 1.8L12 15.8l-1.8-4.6L5.5 9.4l4.7-1.8L12 3z"/><path d="M18 15l.9 2.2 2.2.9-2.2.9L18 21l-.9-2-2.1-.9 2.1-.9L18 15z"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="10" y="10" width="4" height="4"/><line x1="9" y1="2" x2="9" y2="6"/><line x1="15" y1="2" x2="15" y2="6"/><line x1="9" y1="18" x2="9" y2="22"/><line x1="15" y1="18" x2="15" y2="22"/><line x1="2" y1="9" x2="6" y2="9"/><line x1="2" y1="15" x2="6" y2="15"/><line x1="18" y1="9" x2="22" y2="9"/><line x1="18" y1="15" x2="22" y2="15"/>',
    pen: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.6 7.6"/><circle cx="11" cy="11" r="2"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    globe: '<circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z"/>',
    game: '<rect x="2" y="7" width="20" height="10" rx="4"/><line x1="7" y1="10" x2="7" y2="14"/><line x1="5" y1="12" x2="9" y2="12"/><circle cx="16" cy="11" r="1"/><circle cx="18.5" cy="13.5" r="1"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>',
    search: '<circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/>',
    sun: '<circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/><line x1="4.9" y1="4.9" x2="7" y2="7"/><line x1="17" y1="17" x2="19.1" y2="19.1"/><line x1="4.9" y1="19.1" x2="7" y2="17"/><line x1="17" y1="7" x2="19.1" y2="4.9"/>',
    moon: '<path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.6 6.6 0 0 0 9.8 9.8z"/>',
    menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3 7 12 13 21 7"/>',
    phone: '<path d="M6 3h3l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4 5.2 2 2 0 0 1 6 3z"/>',
    message: '<path d="M21 12a8 8 0 0 1-8 8H8l-5 3 1.5-5A8 8 0 1 1 21 12z"/>',
    arrow: '<line x1="4" y1="12" x2="20" y2="12"/><polyline points="14 6 20 12 14 18"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
    external: '<path d="M14 4h6v6"/><line x1="20" y1="4" x2="10" y2="14"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',
    whatsapp: '<path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4 14.9l-.6-.3-2.4.7.7-2.3-.3-.6A8 8 0 0 1 12 4zm-3 4c-.3 0-.7.1-1 .4-.4.4-.9 1-.9 1.9 0 1 .7 2 1 2.3.3.4 1.6 2.4 4 3.3 1.9.7 2.3.6 2.7.6.4 0 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1 0-.1-.2-.2-.4-.3l-1.5-.7c-.2-.1-.4-.1-.5.1l-.6.8c-.1.1-.3.2-.5.1a6.6 6.6 0 0 1-3.2-2.8c-.1-.2 0-.3.1-.4l.5-.6c.1-.2.1-.3 0-.5l-.6-1.5c-.2-.4-.3-.4-.5-.4z"/>'
  };

  function icon(name, cls) {
    var body = ICONS[name] || ICONS.check;
    return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + "</svg>";
  }

  function wa(text) {
    return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text);
  }

  var lang = "ar";
  var filterCat = "all";
  var query = "";

  function t(obj) { return lang === "ar" ? obj.ar : obj.en; }
  function d(obj, suffix) {
    var key = suffix ? suffix + (lang === "ar" ? "Ar" : "En") : (lang === "ar" ? "ar" : "en");
    return obj[key] || "";
  }

  function applyLang(l) {
    lang = l === "en" ? "en" : "ar";
    var html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    try { localStorage.setItem("nethum.lang", lang); } catch (e) {}

    document.querySelectorAll("[data-ar]").forEach(function (el) {
      var v = el.getAttribute("data-" + lang);
      if (v !== null) el.textContent = v;
    });
    document.querySelectorAll("[data-ar-ph]").forEach(function (el) {
      var v = el.getAttribute("data-" + lang + "-ph");
      if (v !== null) el.setAttribute("placeholder", v);
    });

    var titleAr = document.body.getAttribute("data-title-ar");
    var titleEn = document.body.getAttribute("data-title-en");
    if (titleAr && titleEn) document.title = lang === "ar" ? titleAr : titleEn;

    var langBtn = document.getElementById("langBtn");
    if (langBtn) langBtn.querySelector(".lang-label").textContent = lang === "ar" ? "EN" : "ع";

    document.querySelectorAll("[data-wa]").forEach(function (el) {
      el.setAttribute("href", wa(lang === "ar" ? DEFAULT_TEXT_AR : DEFAULT_TEXT_EN));
    });
    var floatBtn = document.getElementById("waFloat");
    if (floatBtn) floatBtn.setAttribute("href", wa(lang === "ar" ? DEFAULT_TEXT_AR : DEFAULT_TEXT_EN));

    renderAll();
  }

  function renderAll() {
    renderCategories();
    renderServices();
    renderSpecs();
    renderChips();
    renderTech();
    renderProcess();
    renderFaq();
    renderPortfolio();
  }

  function renderCategories() {
    var el = document.getElementById("categoriesGrid");
    if (!el || !window.NETHUM) return;
    el.innerHTML = window.NETHUM.categories.map(function (c) {
      return '<article class="card"><div class="badge-icon">' + icon(c.icon) + "</div><h3>" + t(c) + "</h3>" +
        '<p>' + (lang === "ar" ? "اضغط لعرض تخصصات هذا المجال" : "Open the specializations in this area") + "</p>" +
        '<a class="card-link" href="specializations.html#' + c.id + '">' + (lang === "ar" ? "عرض التخصصات" : "View specializations") + "</a></article>";
    }).join("");
  }

  function renderServices() {
    var el = document.getElementById("servicesGrid");
    if (!el || !window.NETHUM) return;
    el.innerHTML = window.NETHUM.services.map(function (s) {
      return '<article class="card"><div class="badge-icon">' + icon(s.icon) + "</div><h3>" + t(s) + "</h3><p>" + d(s, "Desc") + "</p></article>";
    }).join("");
  }

  function specMatches(item, q) {
    if (!q) return true;
    return (item.ar + " " + item.en).toLowerCase().indexOf(q) !== -1;
  }

  function renderSpecs() {
    var el = document.getElementById("specList");
    if (!el || !window.NETHUM) return;
    var q = query.trim().toLowerCase();
    var list = window.NETHUM.specs.filter(function (s) {
      return (filterCat === "all" || s.cat === filterCat) && specMatches(s, q);
    });
    if (!list.length) {
      el.innerHTML = '<p class="empty">' + (lang === "ar" ? "ما في نتائج مطابقة. جرّب كلمة ثانية أو غيّر التصنيف." : "No matches. Try another word or category.") + "</p>";
    } else {
      el.innerHTML = list.map(function (s, i) {
        return '<div class="spec"><span class="num">' + String(window.NETHUM.specs.indexOf(s) + 1).padStart(3, "0") + "</span><span>" + t(s) + "</span></div>";
      }).join("");
    }
    var countEl = document.getElementById("specCount");
    if (countEl) countEl.textContent = lang === "ar"
      ? list.length + " تخصص من أصل " + window.NETHUM.specs.length
      : list.length + " of " + window.NETHUM.specs.length + " specializations";
  }

  function renderChips() {
    var el = document.getElementById("specChips");
    if (!el || !window.NETHUM) return;
    var all = '<button class="chip' + (filterCat === "all" ? " active" : "") + '" data-cat="all">' + (lang === "ar" ? "الكل" : "All") + "</button>";
    el.innerHTML = all + window.NETHUM.categories.map(function (c) {
      return '<button class="chip' + (filterCat === c.id ? " active" : "") + '" data-cat="' + c.id + '">' + t(c) + "</button>";
    }).join("");
  }

  function renderTech() {
    var el = document.getElementById("techGrid");
    if (!el || !window.NETHUM) return;
    el.innerHTML = window.NETHUM.technologies.map(function (g) {
      return '<article class="card"><h3>' + (lang === "ar" ? g.groupAr : g.groupEn) + '</h3><div class="chips" style="margin-top:12px">' +
        g.items.map(function (i) { return '<span class="chip">' + i + "</span>"; }).join("") + "</div></article>";
    }).join("");
  }

  function renderProcess() {
    var el = document.getElementById("processGrid");
    if (!el || !window.NETHUM) return;
    el.innerHTML = window.NETHUM.process.map(function (p) {
      return '<article class="card step"><h3 style="margin-top:0">' + t(p) + "</h3><p>" + d(p, "Desc") + "</p></article>";
    }).join("");
  }

  function renderFaq() {
    var el = document.getElementById("faqList");
    if (!el || !window.NETHUM) return;
    el.innerHTML = window.NETHUM.faq.map(function (f) {
      return "<details class=\"faq-item\"><summary>" + t(f) + "</summary><p>" + (lang === "ar" ? f.arA : f.enA) + "</p></details>";
    }).join("");
  }

  function renderPortfolio() {
    var el = document.getElementById("portfolioGrid");
    if (!el || !window.NETHUM) return;
    var items = window.NETHUM.portfolio || [];
    if (!items.length) {
      el.innerHTML = '<div class="callout">' + (lang === "ar"
        ? "ما في أعمال منشورة بعد. كل عمل يُضاف من ملف <code>js/data.js</code> بعد موافقة العميل على نشره، وما بنعرض أسماء عملاء أو نتائج غير مؤكدة."
        : "No published work yet. Each project is added in <code>js/data.js</code> once the client agrees to publish it, and no client names or unverified results are shown.") + "</div>";
      return;
    }
    el.innerHTML = items.map(function (p) {
      return '<article class="card"><h3>' + t(p) + "</h3><p>" + d(p, "Desc") + "</p>" +
        (p.url ? '<p style="margin-top:10px"><a class="card-link" href="' + p.url + '">' + (lang === "ar" ? "زيارة المشروع" : "Visit project") + "</a></p>" : "") + "</article>";
    }).join("");
  }

  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem("nethum.theme"); } catch (e) {}
    var theme = saved || "dark";
    document.documentElement.setAttribute("data-theme", theme);
    var btn = document.getElementById("themeBtn");
    if (btn) btn.innerHTML = icon(theme === "dark" ? "sun" : "moon");
  }

  function toggleTheme() {
    var cur = document.documentElement.getAttribute("data-theme");
    var next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("nethum.theme", next); } catch (e) {}
    var btn = document.getElementById("themeBtn");
    if (btn) btn.innerHTML = icon(next === "dark" ? "sun" : "moon");
  }

  function initNav() {
    var path = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("nav.main-nav a").forEach(function (a) {
      var href = a.getAttribute("href");
      if (href === path || (path === "" && href === "index.html")) a.classList.add("active");
    });
    var menuBtn = document.getElementById("menuBtn");
    var nav = document.getElementById("mainNav");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", function () { nav.classList.toggle("open"); });
      nav.addEventListener("click", function (e) {
        if (e.target.tagName === "A") nav.classList.remove("open");
      });
    }
  }

  function initSpecControls() {
    var input = document.getElementById("specSearch");
    if (input) {
      input.addEventListener("input", function () {
        query = input.value;
        renderSpecs();
      });
    }
    var chips = document.getElementById("specChips");
    if (chips) {
      chips.addEventListener("click", function (e) {
        var b = e.target.closest("[data-cat]");
        if (!b) return;
        filterCat = b.getAttribute("data-cat");
        renderChips();
        renderSpecs();
      });
    }
    if (location.hash) {
      var id = location.hash.slice(1);
      if (window.NETHUM && window.NETHUM.categories.some(function (c) { return c.id === id; })) {
        filterCat = id;
      }
    }
  }

  function initContactForm() {
    var form = document.getElementById("contactForm");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (form.elements.name.value || "").trim();
      var project = (form.elements.project.value || "").trim();
      var details = (form.elements.details.value || "").trim();
      var intro = lang === "ar" ? "مرحباً Nethum Digital،" : "Hello Nethum Digital,";
      var body = intro + "\n" +
        (lang === "ar" ? "الاسم: " : "Name: ") + name + "\n" +
        (lang === "ar" ? "نوع المشروع: " : "Project type: ") + project + "\n" +
        (lang === "ar" ? "التفاصيل: " : "Details: ") + details;
      window.open(wa(body), "_blank", "noopener");
    });
  }

  function initCopy() {
    document.querySelectorAll("[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var v = btn.getAttribute("data-copy");
        if (navigator.clipboard) navigator.clipboard.writeText(v);
        var old = btn.textContent;
        btn.textContent = lang === "ar" ? "تم النسخ" : "Copied";
        setTimeout(function () { btn.textContent = old; }, 1600);
      });
    });
  }

  function initWhatsapp() {
    var el = document.getElementById("waFloat");
    if (el) {
      el.innerHTML = icon("whatsapp");
      el.setAttribute("href", wa(lang === "ar" ? DEFAULT_TEXT_AR : DEFAULT_TEXT_EN));
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    try {
      var saved = localStorage.getItem("nethum.lang");
      if (saved) lang = saved;
    } catch (e) {}
    initTheme();
    initNav();
    initSpecControls();
    initContactForm();
    initWhatsapp();
    applyLang(lang);
    initCopy();

    var themeBtn = document.getElementById("themeBtn");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);
    var langBtn = document.getElementById("langBtn");
    if (langBtn) langBtn.addEventListener("click", function () { applyLang(lang === "ar" ? "en" : "ar"); });
    var year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
  });

  window.NETHUM_UI = { applyLang: applyLang, wa: wa };
})();
