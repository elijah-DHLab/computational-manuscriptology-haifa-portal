/* eLijah-Lab posters — gallery + poster viewer (pan, zoom, guided walk-through). No dependencies. */
(function () {
  "use strict";
  var P = window.POSTERS, C = window.CONFERENCE, PEOPLE = window.PEOPLE;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(s, r) { return (r || document).querySelector(s); }
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    });
    (kids || []).forEach(function (c) {
      if (c === null || c === undefined) return;
      n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return n;
  }
  var SVG_NS = "http://www.w3.org/2000/svg";
  function icon(d, cls) {
    var s = document.createElementNS(SVG_NS, "svg");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
    if (cls) s.setAttribute("class", cls);
    var p = document.createElementNS(SVG_NS, "path"); p.setAttribute("d", d); s.appendChild(p);
    return s;
  }
  var ICON_EXPAND = "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5";
  var ICON_PLAY = "M7 4.5v15l12-7.5z";
  var ICON_PAUSE = "M8 5v14M16 5v14";
  var ICON_LEFT = "M15 5l-7 7 7 7";
  var ICON_RIGHT = "M9 5l7 7-7 7";
  var ICON_EXT = "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5";

  /* ---------- lab links ---------- */
  document.querySelectorAll(".lab-site").forEach(function (a) { a.href = window.LAB.url; });
  document.querySelectorAll(".lab-mail").forEach(function (a) { a.href = "mailto:" + window.LAB.email; });

  /* ---------- conference links ---------- */
  ["nav-conf", "hero-conf"].forEach(function (id) { var a = $("#" + id); if (a) a.href = C.url; });
  [["conf-register", C.register], ["conf-program", C.program], ["conf-committee", C.committee], ["conf-contact", C.contact]]
    .forEach(function (x) { var a = $("#" + x[0]); if (a) a.href = x[1]; });

  /* ---------- gallery ---------- */
  function thumb(p) {
    if (p.kind === "image") {
      return el("img", { src: p.thumb, alt: p.alt, loading: "lazy", width: 1100, height: Math.round(1100 * p.h / p.w) });
    }
    // live HTML poster: a scaled, non-interactive iframe
    var box = el("div", { class: "live-thumb", role: "img", "aria-label": p.alt });
    box.style.aspectRatio = p.w + " / " + p.h;
    var fr = el("iframe", { src: p.src, title: p.alt, loading: "lazy", tabindex: "-1", "aria-hidden": "true", width: p.w, height: p.h });
    fr.style.width = p.w + "px"; fr.style.height = p.h + "px";
    box.appendChild(fr);
    var fit = function () { fr.style.transform = "scale(" + (box.clientWidth / p.w) + ")"; };
    if (window.ResizeObserver) new ResizeObserver(fit).observe(box); else window.addEventListener("resize", fit);
    fit();
    return box;
  }

  function renderRows() {
    var host = $("#poster-rows");
    P.forEach(function (p, i) {
      var frame = el("button", { class: "pframe", type: "button", "aria-label": "Enlarge poster: " + p.title, onclick: function () { openViewer(i, null); } },
        [thumb(p), el("span", { class: "pframe-hint" }, [icon(ICON_EXPAND), "Enlarge"])]);
      var media = el("div", { class: "pmedia" }, [el("span", { class: "pnum", "aria-hidden": "true", text: p.num }), frame]);

      var chips = el("ul", { class: "chips" }, p.steps.map(function (s, j) {
        return el("li", {}, [el("button", { class: "chip", type: "button", onclick: function () { openViewer(i, j); } },
          [el("b", { text: String(j + 1) }), s.short])]);
      }));

      var sys = p.system;
      var sysLink = el("a", { class: "btn hot", href: sys.url, target: sys.external ? "_blank" : null, rel: sys.external ? "noopener" : null }, [sys.cta + (sys.external ? " " : ""), sys.external ? icon(ICON_EXT) : icon(ICON_RIGHT)]);
      var system = el("div", { class: "psystem" }, [
        el("div", { class: "psystem-top" }, [el("span", { class: "psystem-lab", text: "The system behind this poster" }), el("span", { class: "psystem-status", text: sys.status })]),
        el("h4", { text: sys.name }),
        el("p", { text: sys.desc }),
        sysLink
      ]);

      var text = el("div", { class: "ptext" }, [
        el("ul", { class: "ptags" }, p.tags.map(function (t) { return el("li", { text: t }); })),
        el("h3", { text: p.title }),
        el("p", { class: "psub", text: p.subtitle }),
        el("p", { class: "pauthors", "aria-label": "Authors" }, p.authors.map(function (a) { return el("span", { text: a }); })),
        el("p", { class: "paffil", text: "eLijah-Lab, University of Haifa" }),
        el("p", { class: "psummary", text: p.summary }),
        el("div", { class: "pcomp" }, [el("p", { class: "pcomp-h", text: "Explore by component" }), chips]),
        el("div", { class: "pbtns" }, [
          el("button", { class: "btn hot", type: "button", onclick: function () { openViewer(i, null); } }, [icon(ICON_EXPAND), "Enlarge poster"]),
          el("button", { class: "btn onDark", type: "button", onclick: function () { openViewer(i, 0, true); } }, [icon(ICON_PLAY), "Walk through it"])
        ]),
        system
      ]);

      host.appendChild(el("article", { class: "prow", id: "poster-" + p.id, "aria-label": p.title }, [media, text]));
    });

    var ul = $("#people-list");
    PEOPLE.forEach(function (m) {
      ul.appendChild(el("li", {}, [el("span", { text: m.name }),
        el("span", { class: "pmarks" }, m.posters.map(function (n) {
          var pi = P.findIndex(function (p) { return p.num === n; });
          return el("a", { class: "pmark", href: "#poster-" + P[pi].id, title: "Poster " + n + ": " + P[pi].title, text: n });
        }))]));
    });
  }

  /* ---------- viewer ---------- */
  var V = $("#viewer"), stage = $("#v-stage"), plane = $("#v-plane"), loadingEl = $("#v-loading");
  var st = { open: false, i: -1, step: -1, s: 1, x: 0, y: 0, fit: 1, W: 0, H: 0, boxes: [], hl: null, timer: null, playing: false, lastFocus: null, token: 0 };

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function maxScale() { return 1.4; }

  function applyT(animate) {
    var dur = (animate && !reduceMotion) ? ".95s cubic-bezier(.22,.7,.2,1)" : "none";
    plane.style.transition = dur === "none" ? "none" : "transform " + dur;
    plane.style.transform = "translate3d(" + st.x + "px," + st.y + "px,0) scale(" + st.s + ")";
    plane.style.setProperty("--s", st.s);
  }
  function stageSize() { return { w: stage.clientWidth, h: stage.clientHeight }; }

  function constrain() {
    var z = stageSize(), pad = 80;
    var pw = st.W * st.s, ph = st.H * st.s;
    st.x = pw <= z.w ? (z.w - pw) / 2 : clamp(st.x, z.w - pw - pad, pad);
    st.y = ph <= z.h ? (z.h - ph) / 2 : clamp(st.y, z.h - ph - pad, pad);
  }

  function computeFit() {
    var z = stageSize(), m = 28;
    st.fit = Math.min((z.w - m * 2) / st.W, (z.h - m * 2) / st.H);
  }

  function showAll(animate) {
    computeFit();
    st.s = st.fit; st.x = 0; st.y = 0; constrain(); applyT(animate);
    setHighlight(null);
  }

  function zoomAt(factor, cx, cy, animate) {
    var ns = clamp(st.s * factor, st.fit * 0.9, maxScale());
    var r = ns / st.s;
    st.x = cx - (cx - st.x) * r; st.y = cy - (cy - st.y) * r; st.s = ns;
    constrain(); applyT(animate);
  }

  function setHighlight(box) {
    if (!st.hl) return;
    if (!box) { st.hl.classList.remove("on"); return; }
    var pad = 14;
    st.hl.style.left = (box[0] * st.W - pad) + "px";
    st.hl.style.top = (box[1] * st.H - pad) + "px";
    st.hl.style.width = (box[2] * st.W + pad * 2) + "px";
    st.hl.style.height = (box[3] * st.H + pad * 2) + "px";
    st.hl.classList.add("on");
  }

  function flyTo(box, animate) {
    computeFit();
    var z = stageSize(), m = Math.min(48, z.w * 0.06);
    var bw = box[2] * st.W, bh = box[3] * st.H;
    var s = Math.min((z.w - m * 2) / (bw + 28), (z.h - m * 2) / (bh + 28));
    s = clamp(s, st.fit, maxScale());
    st.s = s;
    st.x = z.w / 2 - (box[0] + box[2] / 2) * st.W * s;
    st.y = z.h / 2 - (box[1] + box[3] / 2) * st.H * s;
    constrain(); applyT(animate);
    setHighlight(box);
  }

  /* live (HTML) poster: re-measure step boxes from the poster's own DOM when allowed */
  function measureLive(p, iframe) {
    var out = p.steps.map(function (s) { return s.box.slice(); });
    try {
      var d = iframe.contentDocument; if (!d) return out;
      var sy = (d.scrollingElement || d.documentElement).scrollTop || 0;
      p.steps.forEach(function (s, j) {
        if (!s.dom) return;
        var nodes = d.querySelectorAll('[data-step="' + s.dom + '"]');
        if (!nodes.length) return;
        var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
        nodes.forEach(function (n) {
          var r = n.getBoundingClientRect();
          x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top + sy);
          x1 = Math.max(x1, r.right); y1 = Math.max(y1, r.bottom + sy);
        });
        if (x1 > x0 && y1 > y0) out[j] = [x0 / p.w, y0 / p.h, (x1 - x0) / p.w, (y1 - y0) / p.h];
      });
    } catch (e) { /* cross-origin (file://): keep the fractional fallback */ }
    return out;
  }

  function buildPlane(p) {
    plane.innerHTML = "";
    plane.style.width = p.w + "px"; plane.style.height = p.h + "px";
    st.W = p.w; st.H = p.h; st.boxes = p.steps.map(function (s) { return s.box.slice(); });
    var tok = ++st.token;
    loadingEl.classList.remove("done");
    if (p.kind === "image") {
      plane.appendChild(el("img", { class: "poster-img", src: p.thumb, alt: "", draggable: "false" }));
      var hi = el("img", { class: "poster-hi", alt: p.alt, draggable: "false" });
      hi.addEventListener("load", function () { if (tok !== st.token) return; hi.classList.add("on"); loadingEl.classList.add("done"); });
      hi.src = p.src;
      plane.appendChild(hi);
      loadingEl.classList.add("done");   // the thumbnail is already there; hi-res fades in over it
    } else {
      var fr = el("iframe", { src: p.src, title: p.alt, width: p.w, height: p.h, tabindex: "-1" });
      fr.style.width = p.w + "px"; fr.style.height = p.h + "px";
      fr.addEventListener("load", function () {
        if (tok !== st.token) return;
        st.boxes = measureLive(p, fr);
        loadingEl.classList.add("done");
        if (st.step >= 0) setHighlight(st.boxes[st.step]);
      });
      plane.appendChild(fr);
    }
    st.hl = el("div", { class: "v-hl", "aria-hidden": "true" });
    plane.appendChild(st.hl);
  }

  /* panel */
  function renderPanel() {
    var p = P[st.i];
    $("#v-num").textContent = p.num;
    $("#v-title").textContent = p.title;
    $("#v-kicker").textContent = "Poster " + p.num + " of " + P.length;
    $("#v-ptitle").textContent = p.title;
    $("#v-psub").textContent = p.subtitle;
    $("#v-pauthors").textContent = p.authors.join(" · ") + " — eLijah-Lab, University of Haifa";
    var ol = $("#v-steps"); ol.innerHTML = "";
    p.steps.forEach(function (s, j) {
      ol.appendChild(el("li", {}, [el("button", { class: "v-step", type: "button", "data-j": j, onclick: function () { stopPlay(); goStep(j, true); } }, [el("b", { text: String(j + 1) }), s.short])]));
    });
    var sys = $("#v-system"); sys.innerHTML = "";
    sys.href = p.system.url;
    if (p.system.external) { sys.target = "_blank"; sys.rel = "noopener"; } else { sys.removeAttribute("target"); sys.removeAttribute("rel"); }
    sys.appendChild(el("small", { text: "The system behind this poster" }));
    sys.appendChild(el("span", { text: p.system.name + (p.system.external ? " ↗" : " →") }));
    sys.appendChild(el("em", { text: p.system.status }));
    $("#v-prevposter").disabled = st.i === 0;
    $("#v-nextposter").disabled = st.i === P.length - 1;
    renderCaption();
  }

  function renderCaption() {
    var p = P[st.i], cap = $("#v-caption"); cap.innerHTML = "";
    var ctrls = el("div", { class: "v-ctrls" });
    if (st.step < 0) {
      cap.appendChild(el("p", { class: "v-cap-step", text: "Overview" }));
      cap.appendChild(el("h3", { class: "v-cap-title", text: "Take the walk-through" }));
      cap.appendChild(el("p", { class: "v-cap-text", text: "Step through the poster one component at a time: the view moves to each section and highlights it." }));
      ctrls.appendChild(el("button", { class: "v-cbtn hot", type: "button", onclick: function () { goStep(0, true); } }, [icon(ICON_PLAY, "fill"), "Start"]));
      ctrls.appendChild(el("button", { class: "v-cbtn", type: "button", onclick: function () { startPlay(); } }, [icon(ICON_PLAY, "fill"), "Play automatically"]));
      cap.appendChild(ctrls);
      cap.appendChild(el("p", { class: "v-cap-hint", text: "Or drag to pan and scroll or pinch to zoom." }));
    } else {
      var s = p.steps[st.step];
      cap.appendChild(el("p", { class: "v-cap-step", text: "Component " + (st.step + 1) + " of " + p.steps.length }));
      cap.appendChild(el("h3", { class: "v-cap-title", text: s.title }));
      cap.appendChild(el("p", { class: "v-cap-text", text: s.text }));
      var prev = el("button", { class: "v-cbtn", type: "button", "aria-label": "Previous component", onclick: function () { stopPlay(); goStep(st.step - 1, true); } }, [icon(ICON_LEFT), "Back"]);
      var next = el("button", { class: "v-cbtn hot", type: "button", "aria-label": "Next component", onclick: function () { stopPlay(); goStep(st.step + 1, true); } }, ["Next", icon(ICON_RIGHT)]);
      var play = el("button", { class: "v-cbtn", type: "button", onclick: function () { st.playing ? stopPlay() : startPlay(); } },
        [st.playing ? icon(ICON_PAUSE) : icon(ICON_PLAY, "fill"), st.playing ? "Pause" : "Play"]);
      prev.disabled = st.step === 0; next.disabled = st.step === p.steps.length - 1;
      ctrls.appendChild(prev); ctrls.appendChild(next); ctrls.appendChild(play);
      cap.appendChild(ctrls);
    }
    var btns = $("#v-steps").querySelectorAll(".v-step");
    btns.forEach(function (b) {
      var on = Number(b.getAttribute("data-j")) === st.step;
      b.classList.toggle("on", on);
      if (on) { b.setAttribute("aria-current", "step"); if (b.scrollIntoView) b.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" }); }
      else b.removeAttribute("aria-current");
    });
  }

  function goStep(j, animate) {
    var p = P[st.i];
    if (j < 0) { st.step = -1; renderCaption(); showAll(animate); syncHash(); return; }
    if (j >= p.steps.length) { stopPlay(); return; }
    st.step = j;
    flyTo(st.boxes[j], animate);
    renderCaption(); syncHash();
  }

  function startPlay() {
    stopPlay();
    st.playing = true;
    if (st.step < 0 || st.step >= P[st.i].steps.length - 1) goStep(0, true); else renderCaption();
    st.timer = setInterval(function () {
      if (st.step >= P[st.i].steps.length - 1) { stopPlay(); return; }
      goStep(st.step + 1, true);
    }, 8000);
    renderCaption();
  }
  function stopPlay() {
    if (st.timer) clearInterval(st.timer);
    st.timer = null;
    if (st.playing) { st.playing = false; if (st.open) renderCaption(); }
  }

  /* history / hash */
  function hashFor(i, step) { return "#poster=" + P[i].id + (step >= 0 ? "&step=" + (step + 1) : ""); }
  function syncHash() { if (st.open) history.replaceState({ viewer: 1 }, "", hashFor(st.i, st.step)); }

  function showViewer(i, step, play) {
    var first = !st.open;
    if (first) st.lastFocus = document.activeElement;
    stopPlay();
    st.open = true; st.i = i; st.step = -1;
    V.hidden = false; document.body.classList.add("v-open");
    buildPlane(P[i]);
    renderPanel();
    // layout is now measurable
    requestAnimationFrame(function () {
      showAll(false);
      if (typeof step === "number" && step >= 0) goStep(Math.min(step, P[i].steps.length - 1), false);
      if (play) startPlay();
    });
    if (first) { V.tabIndex = -1; V.focus({ preventScroll: true }); }
  }

  function openViewer(i, step, play) {
    var first = !st.open;
    showViewer(i, step, play);
    var h = hashFor(i, typeof step === "number" ? step : -1);
    if (first) history.pushState({ viewer: 1 }, "", h); else history.replaceState({ viewer: 1 }, "", h);
  }

  function hideViewer() {
    stopPlay();
    st.open = false; st.token++;
    V.hidden = true; document.body.classList.remove("v-open");
    plane.innerHTML = "";
    if (st.lastFocus && st.lastFocus.focus) { try { st.lastFocus.focus({ preventScroll: true }); } catch (e) {} }
  }
  function closeViewer() {
    if (history.state && history.state.viewer) history.back();
    else { hideViewer(); history.replaceState(null, "", location.pathname + location.search); }
  }

  function route() {
    var m = /[#&]poster=([a-z0-9-]+)/.exec(location.hash);
    if (!m) { if (st.open) hideViewer(); return; }
    var i = P.findIndex(function (p) { return p.id === m[1]; });
    if (i < 0) { if (st.open) hideViewer(); return; }
    var sm = /[#&]step=(\d+)/.exec(location.hash);
    var step = sm ? Number(sm[1]) - 1 : -1;
    if (st.open && st.i === i) { if (step !== st.step) goStep(step, true); return; }
    showViewer(i, step);
  }
  window.addEventListener("popstate", route);
  window.addEventListener("hashchange", route);

  /* controls */
  $("#v-close").addEventListener("click", closeViewer);
  $("#v-prevposter").addEventListener("click", function () { if (st.i > 0) openViewer(st.i - 1, null); });
  $("#v-nextposter").addEventListener("click", function () { if (st.i < P.length - 1) openViewer(st.i + 1, null); });
  function centerZoom(f) { stopPlay(); var z = stageSize(); zoomAt(f, z.w / 2, z.h / 2, true); if (st.step >= 0) { st.step = -1; setHighlight(null); renderCaption(); syncHash(); } }
  $("#v-zoomin").addEventListener("click", function () { centerZoom(1.5); });
  $("#v-zoomout").addEventListener("click", function () { centerZoom(1 / 1.5); });
  $("#v-fit").addEventListener("click", function () { stopPlay(); st.step = -1; renderCaption(); showAll(true); syncHash(); });

  /* pan + pinch + wheel */
  var ptrs = new Map(), pinch0 = null, dragMoved = false;
  function stagePoint(e) { var r = stage.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  function userMoved() {
    stopPlay();
    if (st.step >= 0) { st.step = -1; setHighlight(null); renderCaption(); syncHash(); }
  }
  stage.addEventListener("pointerdown", function (e) {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
    stage.setPointerCapture(e.pointerId);
    ptrs.set(e.pointerId, stagePoint(e)); dragMoved = false;
    plane.style.transition = "none";
    if (ptrs.size === 2) {
      var a = Array.from(ptrs.values());
      pinch0 = { d: Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y), s: st.s, cx: (a[0].x + a[1].x) / 2, cy: (a[0].y + a[1].y) / 2, x: st.x, y: st.y };
    }
    stage.classList.add("drag");
  });
  stage.addEventListener("pointermove", function (e) {
    if (!ptrs.has(e.pointerId)) return;
    var prev = ptrs.get(e.pointerId), cur = stagePoint(e);
    ptrs.set(e.pointerId, cur);
    if (ptrs.size === 1) {
      var dx = cur.x - prev.x, dy = cur.y - prev.y;
      if (!dragMoved && Math.abs(dx) + Math.abs(dy) < 2) return;
      if (!dragMoved) { dragMoved = true; userMoved(); }
      st.x += dx; st.y += dy; constrain(); applyT(false);
    } else if (ptrs.size === 2 && pinch0) {
      if (!dragMoved) { dragMoved = true; userMoved(); }
      var a = Array.from(ptrs.values());
      var d = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y);
      var cx = (a[0].x + a[1].x) / 2, cy = (a[0].y + a[1].y) / 2;
      var ns = clamp(pinch0.s * d / pinch0.d, st.fit * 0.9, maxScale());
      var r = ns / pinch0.s;
      st.s = ns; st.x = cx - (pinch0.cx - pinch0.x) * r; st.y = cy - (pinch0.cy - pinch0.y) * r;
      constrain(); applyT(false);
    }
  });
  function endPtr(e) {
    ptrs.delete(e.pointerId);
    if (ptrs.size < 2) pinch0 = null;
    if (ptrs.size === 0) stage.classList.remove("drag");
  }
  stage.addEventListener("pointerup", endPtr);
  stage.addEventListener("pointercancel", endPtr);
  stage.addEventListener("wheel", function (e) {
    e.preventDefault();
    userMoved();
    var pt = stagePoint(e);
    var dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    var f = Math.exp(-dy * (e.ctrlKey ? 0.012 : 0.0016));
    plane.style.transition = "none";
    zoomAt(f, pt.x, pt.y, false);
  }, { passive: false });
  stage.addEventListener("dblclick", function (e) {
    var pt = stagePoint(e);
    userMoved();
    if (st.s > st.fit * 1.6) { showAll(true); }
    else { zoomAt(Math.min(maxScale(), Math.max(st.fit * 3, 0.5)) / st.s, pt.x, pt.y, true); }
  });

  /* keyboard */
  document.addEventListener("keydown", function (e) {
    if (!st.open) return;
    if (e.key === "Escape") { e.preventDefault(); closeViewer(); return; }
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    var mod = e.ctrlKey || e.metaKey || e.altKey;
    if (mod) return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "PageDown") { e.preventDefault(); stopPlay(); goStep(st.step + 1, true); }
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); stopPlay(); goStep(st.step - 1, true); }
    else if (e.key === "+" || e.key === "=") { e.preventDefault(); centerZoom(1.5); }
    else if (e.key === "-" || e.key === "_") { e.preventDefault(); centerZoom(1 / 1.5); }
    else if (e.key === "0") { e.preventDefault(); $("#v-fit").click(); }
    else if (e.key === " " && e.target === stage) { e.preventDefault(); st.playing ? stopPlay() : startPlay(); }
    else if (e.key === "Tab") {
      // keep focus inside the dialog
      var f = V.querySelectorAll('button:not([disabled]),a[href],[tabindex="0"]');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  var rt;
  window.addEventListener("resize", function () {
    if (!st.open) return;
    clearTimeout(rt);
    rt = setTimeout(function () {
      if (st.step >= 0) flyTo(st.boxes[st.step], false);
      else { var wasFit = Math.abs(st.s - st.fit) < 1e-6; computeFit(); if (wasFit) showAll(false); else { constrain(); applyT(false); } }
    }, 120);
  });

  renderRows();
  route();
})();
