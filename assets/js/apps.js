/* Files, settings and the certificate viewer: three small windows of the desktop.
   desktop.js fetches this file the first time one of them is asked for, and each window
   is built when it is first opened. They only read what the page already holds
   (window.SITE, the terminal's file tree) and press the page's own controls; what the
   settings remember stays in this browser. */
(function () {
  "use strict";
  var SITE = window.SITE, set = window.deskSet, root = document.documentElement;
  if (!SITE || !set || !window.deskWindow || window.deskApps) return;
  var ui = set.ui, made = {};
  var phone = window.matchMedia("(max-width: 759.98px), (max-height: 520px) and (pointer: coarse)");

  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; }
  function lang() { return SITE.ui[root.lang] ? root.lang : "en"; }
  function L(v) { return v && typeof v === "object" && !Array.isArray(v) ? (v[lang()] || v.en || "") : (v || ""); }
  function button(cls, text, act) { var b = el("button", cls, text); b.type = "button"; if (act) b.addEventListener("click", act); return b; }
  function icon(d) {
    var NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg"), path = document.createElementNS(NS, "path");
    svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("fill", "none"); svg.setAttribute("stroke", "currentColor"); svg.setAttribute("stroke-width", "1.8");
    svg.setAttribute("stroke-linecap", "round"); svg.setAttribute("stroke-linejoin", "round"); svg.setAttribute("aria-hidden", "true"); svg.setAttribute("focusable", "false");
    path.setAttribute("d", d); svg.appendChild(path);
    return svg;
  }
  var ICON = {
    dir: "M3 7a2 2 0 0 1 2-2h4.2a2 2 0 0 1 1.5.7L12.4 8H19a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
    file: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4",
    exe: "M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM8 10l3 2.5L8 15M13 15h3"
  };

  /* A window like the others: the title bar is copied from one of them, so its buttons
     already speak the page language and follow it. */
  function frame(id, name, cls, btn, onOpen, passing) {
    var model = document.querySelector("#gameWin .win-bar"), term = document.getElementById("term");
    if (!model || !term) return null;
    var win = el("div", "win win-app " + cls), bar = model.cloneNode(true), title = bar.querySelector(".win-title"), max = bar.querySelector(".win-max");
    win.id = id; win.hidden = true; win.setAttribute("role", "dialog");
    title.id = id + "Title"; title.textContent = "manuel@SWE: ~ — " + name; win.setAttribute("aria-labelledby", title.id);
    if (max) max.setAttribute("aria-pressed", "false");
    var body = el("div", "win-body");
    win.appendChild(bar); win.appendChild(body);
    ["l", "r"].forEach(function (d) { var e = el("span", "win-edge win-edge-" + d); e.setAttribute("data-edge", d); e.setAttribute("aria-hidden", "true"); win.appendChild(e); });
    term.parentNode.insertBefore(win, term);
    // A window without an icon gives the focus back to whatever opened it.
    var f = { win: win, body: body, opener: null };
    if (!btn) { btn = button(""); btn.focus = function () { if (f.opener && f.opener.isConnected) f.opener.focus({ preventScroll: true }); }; }
    f.api = window.deskWindow(win, btn, onOpen, passing);
    return f;
  }

  /* ---------------- Files: the terminal's tree, with the mouse ---------------- */
  function files() {
    var fs = window.deskFs, path = [], picked = null, f;
    if (!fs) return null;
    function node(parts) { var n = fs.tree(); for (var i = 0; i < parts.length && n; i++) n = n.dir && Object.prototype.hasOwnProperty.call(n.dir, parts[i]) ? n.dir[parts[i]] : null; return n; }
    function draw() {
      var here = node(path);
      if (!here || !here.dir) { path = []; picked = null; here = node(path); }
      var body = f.body; body.textContent = "";
      var crumbs = el("nav", "fx-path"); crumbs.setAttribute("aria-label", ui("files_path"));
      [["~", []]].concat(path.map(function (p, i) { return [p, path.slice(0, i + 1)]; })).forEach(function (c, i, all) {
        if (i) crumbs.appendChild(el("span", "", "/"));
        var b = button("", c[0], function () { path = c[1]; picked = null; draw(); });
        if (i === all.length - 1) b.setAttribute("aria-current", "location");
        crumbs.appendChild(b);
      });
      var cols = el("div", "fx-cols"), list = el("ul", "fx-list");
      fs.names(here).forEach(function (name) {
        var child = here.dir[name], kind = child.dir ? "dir" : child.exe ? "exe" : "file", li = el("li");
        var b = button("fx-item is-" + kind, "", function () {
          if (child.dir) { path = path.concat([name]); picked = null; } else picked = name;
          draw();
          var again = f.body.querySelector(child.dir ? ".fx-item" : '.fx-item[aria-current="true"]'); if (again) again.focus({ preventScroll: true });
        });
        b.appendChild(icon(ICON[kind])); b.appendChild(el("span", "", name + (child.dir ? "/" : "")));
        if (picked === name) b.setAttribute("aria-current", "true");
        li.appendChild(b); list.appendChild(li);
      });
      var view = el("div", "fx-view"), file = picked && here.dir[picked];
      if (!file) view.appendChild(el("p", "fx-hint", ui("files_pick")));
      else {
        var text = el("pre", "fx-text"), acts = el("div", "fx-acts");
        if (file.exe) text.textContent = "#!/bin/sh — ./" + picked; else text.innerHTML = fs.linkify(file.lines.join("\n"));
        view.appendChild(text);
        if (file.exe) acts.appendChild(button("btn btn-primary", ui("files_run"), function () { fs.launch(file); }));
        if (file.target) acts.appendChild(button("btn btn-ghost", ui("files_open"), function () { if (phone.matches) f.api.close(true); fs.go(file.target); }));
        if (file.href) { var a = el("a", "btn btn-ghost", ui("files_link")); a.href = file.href; a.target = "_blank"; a.rel = "noopener"; acts.appendChild(a); }
        if (acts.firstChild) view.appendChild(acts);
      }
      cols.appendChild(list); cols.appendChild(view);
      body.appendChild(crumbs); body.appendChild(cols);
    }
    f = frame("filesWin", "files", "win-files", document.getElementById("dockFiles"), function () { draw(); });
    if (f) f.draw = draw;
    return f;
  }

  /* ---------------- Settings: the page's own controls, in one place ---------------- */
  function settings() {
    var f, rows = [];
    function row(label, options, current, choose) {
      var r = el("div", "set-row"), seg = el("div", "set-seg");
      r.appendChild(el("span", "", ui(label)));
      seg.setAttribute("role", "group"); seg.setAttribute("aria-label", ui(label));
      options.forEach(function (o) { var b = button("", o[1], function () { choose(o[0]); sync(); }); b.setAttribute("data-v", o[0]); seg.appendChild(b); });
      r.appendChild(seg); rows.push({ seg: seg, current: current });
      return r;
    }
    function sync() {
      rows.forEach(function (r) {
        var now = String(r.current());
        Array.prototype.forEach.call(r.seg.children, function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-v") === now ? "true" : "false"); });
      });
      var back = f.body.querySelector(".set-back"); if (back) back.disabled = !set.stickersMoved();
    }
    function sound() { try { return localStorage.getItem("bs48Sound") === "1"; } catch (e) { return false; } }
    function draw() {
      var body = f.body; body.textContent = ""; rows = [];
      body.appendChild(row("set_wallpaper", [[3, ui("set_wp3")], [1, ui("set_wp1")], [2, ui("set_wp2")]], function () { return set.wallpaper(); }, function (v) { set.wallpaper(+v); }));
      body.appendChild(row("set_theme", [["light", ui("set_light")], ["dark", ui("set_dark")]], function () { return root.getAttribute("data-theme"); }, function (v) {
        var t = document.getElementById("themeToggle"); if (t && root.getAttribute("data-theme") !== v) t.click();
      }));
      body.appendChild(row("set_lang", [["es", "Español"], ["en", "English"], ["fr", "Français"]], function () { return root.lang; }, function (v) {
        var b = document.querySelector('.lang-switch [data-lang="' + v + '"]'); if (b) b.click();
      }));
      if (!phone.matches) body.appendChild(row("set_bar", [["0", ui("set_shown")], ["1", ui("set_hidden")]], function () { return set.bar() ? "1" : "0"; }, function (v) { set.bar(v === "1"); }));
      body.appendChild(row("set_sound", [["0", ui("set_off")], ["1", ui("set_on")]], function () { return sound() ? "1" : "0"; }, function (v) {
        try { localStorage.setItem("bs48Sound", v); } catch (e) { /* private mode */ }
        if (window.bsSound) window.bsSound(v === "1");
      }));
      var st = el("div", "set-row"); st.appendChild(el("span", "", "Stickers"));
      var seg = el("div", "set-seg"); seg.appendChild(button("set-back", ui("desk_stickers_reset"), function () { set.resetStickers(); sync(); })); st.appendChild(seg);
      body.appendChild(st);
      if (!phone.matches) {
        body.appendChild(el("p", "set-head", ui("set_keys")));
        var keys = el("ul", "set-keys");
        ["key_snap", "key_max", "key_min", "key_next", "key_term", "key_set"].forEach(function (k) { keys.appendChild(el("li", "", ui(k))); });
        body.appendChild(keys);
      }
      body.appendChild(el("p", "set-note", ui("set_local")));
      sync();
    }
    f = frame("setWin", "settings", "win-set", null, function () { draw(); });
    if (f) { f.draw = draw; f.sync = sync; }
    return f;
  }

  /* ---------------- Certificate: the badge of a sticker, with its details ---------------- */
  var CERT = { "cert-azure": "7876D68B7A1A1662", "cert-databricks": "23f548a6-b452-408d-8073-2356ef1a4813" };
  function findCert(id) {
    var hit = null;
    SITE.certifications.groups.forEach(function (g) { g.items.forEach(function (i) { if (i.id === id) hit = { item: i, issuer: g.issuer }; }); });
    return hit;
  }
  function day(d) {
    if (!d) return "";
    try { return new Intl.DateTimeFormat(lang(), d.d ? { year: "numeric", month: "long", day: "numeric" } : { year: "numeric", month: "long" }).format(new Date(d.y, d.m - 1, d.d || 1)); }
    catch (e) { return d.y + "-" + d.m; }
  }
  function cert() {
    var f, shown = null;
    function draw() {
      var c = shown && findCert(shown), body = f.body; body.textContent = "";
      if (!c) return;
      var view = el("div", "cert-view"), img = el("img");
      img.src = c.item.image; img.alt = ""; img.width = 220; img.height = 220; img.decoding = "async";
      view.appendChild(img);
      view.appendChild(el("h3", "", L(c.item.title)));
      view.appendChild(el("p", "", c.issuer));
      view.appendChild(el("p", "", ui("certs_issued") + " " + day(c.item.date) + (c.item.expires ? " · " + ui("certs_expires") + " " + day(c.item.expires) : "")));
      if (c.item.skills && c.item.skills.length) view.appendChild(el("p", "cert-skills", c.item.skills.join(" · ")));
      if (c.item.url) { var a = el("a", "btn btn-primary", ui("cert_verify")); a.href = c.item.url; a.target = "_blank"; a.rel = "noopener"; view.appendChild(a); }
      body.appendChild(view);
    }
    f = frame("certWin", "certificate", "win-cert", null, function () { draw(); }, true);
    if (f) { f.draw = draw; f.show = function (id) { shown = CERT[id] || id; }; }
    return f;
  }

  var MAKE = { files: files, settings: settings, cert: cert };
  window.deskApps = function (name, arg) {
    if (!MAKE[name]) return;
    var f = made[name] || (made[name] = MAKE[name]());
    if (!f) return;
    if (f.show) f.show(arg);
    if (f.win.hidden && document.activeElement && document.activeElement !== document.body) f.opener = document.activeElement;
    f.lang = root.lang;
    f.api.open();
    var first = f.body.querySelector("button, a"); if (first && !phone.matches) first.focus({ preventScroll: true });
  };
  // The page language and theme can change while a window is open: redraw what is shown.
  if (window.MutationObserver) new MutationObserver(function () {
    Object.keys(made).forEach(function (k) {
      var f = made[k];
      if (!f || f.win.hidden) return;
      if (f.lang !== root.lang) {
        // Redrawn in the new language: the focus goes back to the same control.
        var all = function () { return Array.prototype.slice.call(f.body.querySelectorAll("button, a")); }, at = all().indexOf(document.activeElement);
        f.lang = root.lang; f.draw();
        if (at >= 0 && all()[at]) all()[at].focus({ preventScroll: true });
      } else if (f.sync) f.sync();
    });
  }).observe(root, { attributes: true, attributeFilter: ["class", "data-theme", "lang"] });
  set.take().forEach(function (q) { window.deskApps(q[0], q[1]); });
})();
