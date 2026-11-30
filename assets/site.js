/* Price estimate and menu. Prices come from site.config.json through the page. */
(function () {
  var menu = document.querySelector(".menu");
  if (menu) document.addEventListener("click", function (e) { if (!menu.contains(e.target)) menu.removeAttribute("open"); });

  var sheet = document.querySelector("[data-estimate]");
  if (!sheet) return;
  var first = Number(sheet.getAttribute("data-first")) || 0;
  var additional = Number(sheet.getAttribute("data-additional")) || 0;
  var translation = Number(sheet.getAttribute("data-translation-price")) || 0;
  var money = function (n) { return "$" + Number(n).toLocaleString("en-US"); };
  var el = function (id) { return document.getElementById(id); };
  var count = 1;
  var box = el("est-translate");
  function render() {
    var wants = !!(box && box.checked);
    var quoted = wants && !translation;
    var extra = wants ? count * translation : 0;
    el("qty-value").textContent = count;
    el("add-count").textContent = count - 1;
    el("line-additional").textContent = money((count - 1) * additional);
    el("line-total").textContent = money(first + (count - 1) * additional + extra);
    if (el("row-translation")) {
      el("row-translation").hidden = !wants;
      el("line-translation").textContent = quoted ? "Quoted" : money(extra);
      el("est-note").hidden = !quoted;
    }
  }
  function set(n) { count = Math.min(20, Math.max(1, n)); render(); }
  el("qty-minus").addEventListener("click", function () { set(count - 1); });
  el("qty-plus").addEventListener("click", function () { set(count + 1); });
  if (box) box.addEventListener("change", render);
  render();
})();
