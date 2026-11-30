// Language toggle (PT/EN). Content lives in index.html as pairs of
// <span lang="pt">…</span><span lang="en">…</span>; CSS hides the inactive one.
(function () {
  var root = document.documentElement;
  var KEY = "site-lang";

  function getSaved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
  }
  function apply(lang) {
    root.setAttribute("lang", lang === "en" ? "en" : "pt-BR");
    var t = document.querySelector('meta[name="title-' + (lang === "en" ? "en" : "pt") + '"]');
    if (t) document.title = t.content;
  }

  var initial = getSaved() ||
    (/^pt/i.test(navigator.language || "") ? "pt" : "en");
  apply(initial);

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("lang-toggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var next = root.getAttribute("lang") === "en" ? "pt" : "en";
      apply(next);
      save(next);
    });
  });
})();
