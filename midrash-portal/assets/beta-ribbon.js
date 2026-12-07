/* Small fixed "beta" badge injected into every embedded tool page (portal-beta-ribbon).
   Click to dismiss for this page view. Safe to delete together with the injected <script> tags. */
(function () {
  try {
    var d = document.createElement("div");
    d.setAttribute("role", "note");
    d.style.cssText = "position:fixed;left:8px;bottom:8px;z-index:2147483000;max-width:min(92vw,420px);" +
      "background:#fff4d6;color:#4a3500;border:1px solid #e0b84a;border-radius:8px;padding:5px 10px;" +
      "font:12px/1.35 system-ui,-apple-system,'Segoe UI',sans-serif;box-shadow:0 1px 4px rgba(0,0,0,.25);" +
      "cursor:pointer;direction:ltr;text-align:left";
    d.innerHTML = "<b>Beta</b> · preliminary version for first feedback &nbsp;|&nbsp; " +
      "<span dir='rtl'><b>בטא</b> · גרסה פרה-לימינארית לפידבק ראשוני</span> <span style='opacity:.6'>✕</span>";
    d.title = "click to hide / לחיצה להסתרה";
    d.onclick = function () { d.remove(); };
    (document.body || document.documentElement).appendChild(d);
  } catch (e) {}
})();
