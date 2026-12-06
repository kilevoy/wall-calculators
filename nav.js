/* Общее меню сайта wall-calculators.
   Новая страница = одна строка в PAGES (path — папка страницы от корня сайта).
   hideOn — на каких страницах пункт не показывать.
   Подключение в странице (сразу после <body>): <!-- wc-nav:start --><script src="../nav.js"></script><!-- wc-nav:end -->
   Во встроенном режиме (?embed=1 в скрытом iframe) и при печати меню нет. Адрес сайта не зашит.
   Здесь же общая пометка «Предварительный расчёт» (DISCLAIMER): подвал каждой страницы, полоска в блоке результата
   (result — селекторы блоков результата страницы), строка в конце копируемых отчётов и заявок (copy: false — не трогать копирование).
   note — дополнительная оговорка страницы. window.WC_DISCLAIMER — текст для выгрузок (JSON и т. п.). */
(function () {
  var PAGES = [
    { path: "",           title: "Все калькуляторы", icon: "home" },
    { path: "teplo/",     title: "Теплотехника",     icon: "temp",    result: ["#verdictCard"] },
    { path: "gazobeton/", title: "Газобетон",        icon: "block",   result: ["#verdictCard", "#thResult"] },
    { path: "roof/",      title: "Кровля",           icon: "roof",    result: ["#resBox"] },
    { path: "teplo-krovlya/", title: "Теплозащита кровли", icon: "temp", result: ["#resBox"] },
    { path: "universal/", title: "Сравнение стен",   icon: "compare", result: ["#resBody"], hideOn: ["gazobeton/"] },
    { path: "ai/",        title: "Распознавание",    icon: "scan",    result: ["#stepOut"], copy: false, note: "Распознавание приблизительное, проверьте данные." },
    { path: "about/",     title: "О расчётах",       icon: "info", menu: false },  // ссылка в подвале каждой страницы
    { path: "prices/",    title: "Прайс",            icon: "info", menu: false }   // служебная страница прайса: без пункта меню, ссылка не публикуется
  ];
  var DISCLAIMER = "Предварительный расчёт. Не заменяет проект: количества и выводы по теплозащите уточняет проектировщик.";
  window.WC_DISCLAIMER = DISCLAIMER;
  // иконки одной линейки: 24×24, контур 1,75, скругления
  var ICONS = {
    home: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
    temp: '<path d="M10 4.5a2 2 0 0 1 4 0v9.3a4 4 0 1 1-4 0z"/><path d="M12 10v6.5"/>',
    block: '<rect x="3.5" y="5" width="17" height="14" rx="1.5"/><path d="M3.5 12h17M12 5v7M8 12v7M16 12v7"/>',
    roof: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5h4v5"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.6v.01"/>',
    scan: '<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"/><path d="M8 15V9h8v6z"/>',
    compare: '<path d="M12 4v16M7 20h10"/><path d="M5 8h14"/><path d="m5 8-2.5 6a2.5 2.5 0 0 0 5 0z"/><path d="m19 8-2.5 6a2.5 2.5 0 0 0 5 0z"/>'
  };
  var svg = function (k) { return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (ICONS[k] || "") + "</svg>"; };
  if (/[?&]embed=1\b/.test(location.search) && window.parent !== window) return;
  if (document.getElementById("wcNav")) return;
  var me = document.currentScript;
  var root = me && me.src ? me.src.replace(/nav\.js(\?.*)?$/, "") : "";
  if (!root) return;
  // текущая страница: самая длинная совпавшая папка
  var here = location.href.split("#")[0].split("?")[0];
  var cur = "";
  PAGES.forEach(function (p) { if (p.path && here.indexOf(root + p.path) === 0 && p.path.length > cur.length) cur = p.path; });
  var page = PAGES.filter(function (p) { return p.path === cur; })[0] || {};
  var discText = DISCLAIMER + (page.note ? " " + page.note : "");
  /* ---- пометка «Предварительный расчёт»: подвал, полоска в результате, копирование ---- */
  var dcss = ".wc-disc{display:flex;gap:8px;align-items:flex-start;margin:12px 0 0;padding:8px 12px;border-radius:8px;background:var(--surface-sunk,#eef1f4);color:var(--ink-2,#3b424d);font:400 13px/1.45 \"Segoe UI\",system-ui,-apple-system,Roboto,Arial,sans-serif;text-align:left}"
    + ".wc-disc a{color:inherit;text-decoration:underline;text-underline-offset:2px;white-space:nowrap}.wc-disc svg{flex:none;margin-top:1px;color:var(--warn-solid,#b45309)}.wc-disc b{color:var(--ink,#1b1f26);font-weight:600}"
    + ".wc-disc-foot{max-width:1240px;margin:24px auto 16px;padding:0 16px}.wc-disc-foot .wc-disc{margin:0}"
    + "@media (max-width:760px){.wc-disc{font-size:14px}}"
    + "@media print{.wc-disc{background:none!important;border:1px solid #888;color:#000!important;break-inside:avoid}.wc-disc b{color:#000!important}.wc-disc-foot{display:block!important}}";
  var dst = document.createElement("style"); dst.id = "wcDiscCss"; dst.textContent = dcss; document.head.appendChild(dst);
  var ICON_I = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.01"/></svg>';
  var esc = function (t) { return t.replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); };
  var discHtml = ICON_I + "<span><b>Предварительный расчёт.</b> " + esc(discText.replace(/^Предварительный расчёт\.\s*/, "")) + "</span>";
  function addDisc() {
    if (!document.getElementById("wcDiscFoot")) {
      var f = document.createElement("footer"); f.className = "wc-disc-foot"; f.id = "wcDiscFoot";
      f.innerHTML = '<div class="wc-disc" role="note">' + discHtml.replace("</span>", (cur === "about/" ? "" : ' <a href="' + root + 'about/">На чём основаны числа</a>') + "</span>") + "</div>"; document.body.appendChild(f);
    }
    (page.result || []).forEach(function (sel) {
      var el = document.querySelector(sel); if (!el || el.querySelector(":scope > .wc-disc")) return;
      var d = document.createElement("div"); d.className = "wc-disc"; d.setAttribute("role", "note"); d.innerHTML = discHtml; el.appendChild(d);
    });
  }
  // страница может перерисовать блок результата — вернуть полоску
  function watch() { addDisc(); var t = 0; new MutationObserver(function () { clearTimeout(t); t = setTimeout(addDisc, 50); }).observe(document.body, { childList: true, subtree: true }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watch); else watch();
  // копирование отчётов и заявок: оговорка в конце многострочного текста (ссылки и JSON не трогаем)
  var needs = function (t) { t = String(t); return t.indexOf("\n") >= 0 && !/^\s*[\[{]/.test(t) && t.indexOf("Предварительный расчёт") < 0; };
  if (page.copy !== false) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      var w0 = navigator.clipboard.writeText.bind(navigator.clipboard);
      try { navigator.clipboard.writeText = function (t) { return w0(needs(t) ? String(t).replace(/\s+$/, "") + "\n\n" + discText : t); }; } catch (e) {}
    }
    var ex0 = document.execCommand.bind(document);
    document.execCommand = function (cmd) {
      var a = document.activeElement;
      if (String(cmd).toLowerCase() === "copy" && a && a.tagName === "TEXTAREA" && needs(a.value)) { a.value = a.value.replace(/\s+$/, "") + "\n\n" + discText; a.select(); }
      return ex0.apply(document, arguments);
    };
  }
  var css = ".wc-nav{background:var(--surface,#fff);border-bottom:1px solid var(--line,#e1e5ea);font:500 14px/1.2 \"Segoe UI\",system-ui,-apple-system,Roboto,Arial,sans-serif;position:relative;z-index:30}"
    + ".wc-nav-in{max-width:1240px;margin:0 auto;display:flex;align-items:center;gap:12px;padding:8px 16px}"
    + ".wc-nav-links{flex:1 1 auto;min-width:0;display:flex;align-items:center;gap:2px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}"
    + ".wc-nav-links::-webkit-scrollbar{display:none}"
    + ".wc-nav a{flex:none;display:inline-flex;align-items:center;gap:8px;min-height:36px;padding:0 12px;border-radius:8px;color:var(--ink-2,#3b424d);text-decoration:none;white-space:nowrap;transition:background-color .15s,color .15s}"
    + ".wc-nav a svg{flex:none;opacity:.85}"
    + ".wc-nav a:hover{background:var(--surface-sunk,#eef1f4);color:var(--ink,#1b1f26)}"
    + ".wc-nav a[aria-current=page]{background:var(--acc-soft,#eef1f5);color:var(--acc-ink,#1e293b);box-shadow:inset 0 0 0 1px var(--acc-line,#c4ccd8),inset 0 -3px 0 var(--acc,#334155);font-weight:600}"
    + ".wc-nav a[aria-current=page] svg{opacity:1}"
    + ".wc-nav a:focus-visible{outline:3px solid var(--focus,#2f6fed);outline-offset:-1px}"
    + ".wc-nav .wc-nav-home{color:var(--ink,#1b1f26);font-weight:600;margin-right:6px;padding-right:14px;border-radius:8px 0 0 8px;position:relative}"
    + ".wc-nav .wc-nav-home::after{content:\"\";position:absolute;right:0;top:8px;bottom:8px;width:1px;background:var(--line,#e1e5ea)}"
    + ".wc-nav .wc-nav-home[aria-current=page]{border-radius:8px}.wc-nav .wc-nav-home[aria-current=page]::after{display:none}"
    + ".wc-nav .theme-bar{flex:none;margin:0!important}"
    // переключатель темы: два цветных кружка без надписей (голубой — нейтральное, зелёный — газобетон)
    + ".wc-nav .wc-dots{display:inline-flex;align-items:center;gap:2px}"
    + ".wc-nav .wc-dots .wc-dot{position:relative;width:32px;height:32px;min-height:0;padding:0;margin:0;border:0;border-radius:50%;background:transparent;cursor:pointer;color:inherit}"
    + ".wc-nav .wc-dots .wc-dot::before{content:\"\";position:absolute;left:50%;top:50%;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:var(--dot);box-shadow:inset 0 0 0 1px rgba(0,0,0,.18);transition:transform .15s}"
    + ".wc-nav .wc-dots .wc-dot-a{--dot:#3b82c6}.wc-nav .wc-dots .wc-dot-g{--dot:#5f8a2c}"
    + ".wc-nav .wc-dots .wc-dot:hover::before{transform:scale(1.12)}"
    + ".wc-nav .wc-dots .wc-dot[aria-pressed=true]{background:transparent}"
    + ".wc-nav .wc-dots .wc-dot[aria-pressed=true]::after{content:\"\";position:absolute;left:50%;top:50%;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;box-shadow:0 0 0 2px var(--ink,#1b1f26)}"
    + ".wc-nav .wc-dots .wc-dot:focus-visible{outline:3px solid var(--focus,#2f6fed);outline-offset:0}"
    + "@media (max-width:760px){.wc-nav-in{gap:4px;padding:4px 4px 4px 8px}.wc-nav a{min-height:44px;font-size:15px}.wc-nav .theme-bar{padding-left:8px;border-left:1px solid var(--line,#e1e5ea)}.wc-nav .wc-dots .wc-dot{width:44px;height:44px}}"
    + "@media (min-width:761px){.wc-nav-in{max-width:1440px}.wc-nav-in{gap:8px;padding:8px 12px}.wc-nav a{gap:6px;padding:0 9px;font-size:13.5px}.wc-nav .wc-nav-home{padding-right:11px;margin-right:4px}}"
    // лента ссылок прокручивается, кружки темы всегда видны справа; край ленты тает, если есть ещё пункты
    + ".wc-nav-links.wc-more-r{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 32px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 32px),transparent)}"
    + ".wc-nav-links.wc-more-l{-webkit-mask-image:linear-gradient(90deg,transparent,#000 32px);mask-image:linear-gradient(90deg,transparent,#000 32px)}"
    + ".wc-nav-links.wc-more-l.wc-more-r{-webkit-mask-image:linear-gradient(90deg,transparent,#000 32px,#000 calc(100% - 32px),transparent);mask-image:linear-gradient(90deg,transparent,#000 32px,#000 calc(100% - 32px),transparent)}"
    + "@media print{.wc-nav{display:none!important}}";
  var st = document.createElement("style"); st.id = "wcNavCss"; st.textContent = css; document.head.appendChild(st);
  var nav = document.createElement("nav"); nav.className = "wc-nav no-print"; nav.id = "wcNav"; nav.setAttribute("aria-label", "Калькуляторы сайта");
  var html = '<div class="wc-nav-in"><div class="wc-nav-links">';
  PAGES.forEach(function (p) {
    if (p.menu === false || (p.hideOn && p.hideOn.indexOf(cur) >= 0)) return;
    var isCur = p.path === cur;
    var cls = p.path === "" ? ' class="wc-nav-home"' : "";
    html += '<a href="' + root + p.path + '"' + cls + (isCur ? ' aria-current="page"' : "") + ">" + svg(p.icon) + "<span>" + p.title + "</span></a>";
  });
  // место для переключателя оформления: его скрипт найдёт .theme-bar и встроится в меню
  var themed = !!document.getElementById("wc-theme");
  nav.innerHTML = html + "</div>" + (themed ? '<div class="theme-bar no-print"><div class="theme-switch wc-dots" role="group" aria-label="Оформление сайта"><button type="button" class="wc-dot wc-dot-a" data-theme-v="a" title="Оформление: нейтральное" aria-label="Оформление: нейтральное"></button><button type="button" class="wc-dot wc-dot-g" data-theme-v="g" title="Оформление: газобетон" aria-label="Оформление: газобетон"></button></div></div>' : "") + "</div>";
  function put() { document.body.insertBefore(nav, document.body.firstChild);
    // если текущий пункт не виден на узком экране — подвинуть ленту так, чтобы он был виден целиком
    var a = nav.querySelector("[aria-current]");
    [nav.querySelector(".wc-nav-in"), nav.querySelector(".wc-nav-links")].forEach(function (L) {
      if (!a || L.scrollWidth <= L.clientWidth) return;
      var r = a.getBoundingClientRect(), lr = L.getBoundingClientRect();
      if (r.right > lr.right - 24) L.scrollLeft += r.right - lr.right + 48; });
    var LL = nav.querySelector(".wc-nav-links");
    function edges() { var more = LL.scrollWidth - LL.clientWidth;
      LL.classList.toggle("wc-more-r", more > 2 && LL.scrollLeft < more - 2);
      LL.classList.toggle("wc-more-l", more > 2 && LL.scrollLeft > 2); }
    LL.addEventListener("scroll", edges, { passive: true }); window.addEventListener("resize", edges); edges(); }
  if (document.body) put(); else document.addEventListener("DOMContentLoaded", put);
})();
