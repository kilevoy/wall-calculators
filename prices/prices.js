/* Общий прайс сайта wall-calculators: откуда калькуляторы берут цены.
   1) Копия в этом браузере (localStorage "wc-prices-v1") — её создаёт служебная страница prices/ при загрузке или правке прайса.
   2) Если копии нет — файл prices/prices.json рядом с этим скриптом (общий для всех посетителей сайта).
   Формат: { format: "wc-prices", version: 1, title, date, note, items: [{ id, group, name, variant, unit, price, use, src, flag, note }] }
   use — код позиции калькулятора (например sheets_tile, ridge, gut), по нему калькулятор предлагает цены. Адрес сайта не зашит. */
(function () {
  var KEY = "wc-prices-v1";
  var me = document.currentScript;
  var base = me && me.src ? me.src.replace(/prices\.js(\?.*)?$/, "") : "";
  function valid(d) { return !!(d && d.format === "wc-prices" && Object.prototype.toString.call(d.items) === "[object Array]"); }
  function local() { try { var d = JSON.parse(localStorage.getItem(KEY) || "null"); return valid(d) ? d : null; } catch (e) { return null; } }
  function site() {
    if (!base || !window.fetch) return Promise.resolve(null);
    return fetch(base + "prices.json", { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { return valid(d) ? d : null; }).catch(function () { return null; });
  }
  // калькуляторам: сначала копия браузера, затем общий файл (если в нём есть позиции)
  function load() {
    var l = local();
    if (l) return Promise.resolve({ doc: l, from: "local" });
    return site().then(function (d) { return d && d.items.length ? { doc: d, from: "site" } : null; });
  }
  function save(d) { localStorage.setItem(KEY, JSON.stringify(d)); }
  function clear() { localStorage.removeItem(KEY); }
  // позиции для кода калькулятора, только с ценой
  function forUse(doc, use) { return doc ? doc.items.filter(function (i) { return i.use === use && typeof i.price === "number" && i.price > 0; }) : []; }
  function byId(doc, id) { if (!doc || !id) return null; for (var i = 0; i < doc.items.length; i++) if (doc.items[i].id === id) return doc.items[i]; return null; }
  window.WCPrices = { KEY: KEY, base: base, valid: valid, local: local, site: site, load: load, save: save, clear: clear, forUse: forUse, byId: byId };
})();
