(function () {
  var KEY = "analytics-consent";
  var banner = document.querySelector(".consent");

  function read() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(value) {
    try { localStorage.setItem(KEY, value); } catch (e) {}
    gtag("consent", "update", { analytics_storage: value });
    banner.hidden = true;
  }

  if (read() === null) banner.hidden = false;
  banner.addEventListener("click", function (e) {
    var b = e.target.closest("[data-consent]");
    if (b) save(b.getAttribute("data-consent"));
  });
  document.querySelector("[data-consent-open]").addEventListener("click", function () {
    banner.hidden = false;
    banner.querySelector("button").focus();
  });

  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-track]");
    if (!a) return;
    var params = { link_url: a.href };
    var target = a.getAttribute("data-target");
    if (target) params.target = target;
    gtag("event", a.getAttribute("data-track"), params);
  });
})();
