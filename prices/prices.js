/* Общий прайс сайта wall-calculators: откуда калькуляторы берут цены.
   1) Копия в этом браузере (localStorage "wc-prices-v1") — её создаёт служебная страница prices/ при загрузке или правке прайса.
   2) Файл prices/prices.json рядом с этим скриптом (общий для всех посетителей сайта) — если копии нет или дата файла сайта новее копии.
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
  // дата прайса как строка ГГГГ-ММ-ДД: true, если a новее b
  function newer(a, b) { return String((a && a.date) || "") > String((b && b.date) || ""); }
  // калькуляторам: копия браузера, если она не старее общего файла сайта; иначе общий файл (если в нём есть позиции).
  // Так после замены prices.json на сайте новый прайс доходит и до тех, у кого в браузере осталась старая копия.
  function load() {
    var l = local();
    return site().then(function (d) {
      var s = d && d.items.length ? d : null;
      if (l && !(s && newer(s, l))) return { doc: l, from: "local" };
      if (s) return { doc: s, from: "site", localOlder: !!l };
      return null;
    });
  }
  function save(d) { localStorage.setItem(KEY, JSON.stringify(d)); }
  function clear() { localStorage.removeItem(KEY); }
  // позиции для кода калькулятора, только с ценой
  function forUse(doc, use) { return doc ? doc.items.filter(function (i) { return i.use === use && typeof i.price === "number" && i.price > 0; }) : []; }
  function byId(doc, id) { if (!doc || !id) return null; for (var i = 0; i < doc.items.length; i++) if (doc.items[i].id === id) return doc.items[i]; return null; }
  window.WCPrices = { KEY: KEY, base: base, valid: valid, local: local, site: site, newer: newer, load: load, save: save, clear: clear, forUse: forUse, byId: byId };
})();
