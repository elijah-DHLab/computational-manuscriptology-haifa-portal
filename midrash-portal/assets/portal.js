/* Shared helpers for index.html and viewer.html. No dependencies. */
(function () {
  var P = window.PORTAL;
  var lang = "he";
  try {
    var saved = localStorage.getItem("portal-lang");
    if (saved === "he" || saved === "en") lang = saved;
    else if (navigator.language && !/^he|^iw/i.test(navigator.language)) lang = "en";
  } catch (e) {
    if (navigator.language && !/^he|^iw/i.test(navigator.language)) lang = "en";
  }
  var q = new URLSearchParams(location.search);
  if (q.get("lang") === "he" || q.get("lang") === "en") lang = q.get("lang");

  function t(o) { return o == null ? "" : (typeof o === "string" ? o : (o[lang] || o.en || o.he || "")); }
  function el(tag, attrs, kids) {
    var e = document.createElement(tag);
    for (var k in (attrs || {})) {
      if (k === "text") e.textContent = attrs[k];
      else if (k === "class") e.className = attrs[k];
      else e.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  }
  function isExternal(path) { return /^https?:\/\//i.test(path); }
  function setLang(l) {
    lang = l;
    try { localStorage.setItem("portal-lang", l); } catch (e) {}
    document.documentElement.lang = l;
    document.documentElement.dir = l === "he" ? "rtl" : "ltr";
    if (window.renderPortal) window.renderPortal();
  }
  function langSwitch() {
    var box = el("div", { class: "lang", role: "group", "aria-label": "Language / שפה" });
    [["he", "עברית"], ["en", "English"]].forEach(function (p) {
      var b = el("button", { type: "button", text: p[1], "aria-pressed": String(lang === p[0]) });
      b.onclick = function () { setLang(p[0]); };
      box.appendChild(b);
    });
    return box;
  }
  window.PU = { P: P, t: t, el: el, isExternal: isExternal, setLang: setLang, langSwitch: langSwitch, getLang: function () { return lang; } };
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "he" ? "rtl" : "ltr";
})();
