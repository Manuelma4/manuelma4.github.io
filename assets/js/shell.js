/* Terminal: the site as a small file tree in its own desktop window (window
   handling: desktop.js). The tree is built from window.SITE. The terminal itself speaks
   English in every language of the page: commands, file names and messages; what a file
   holds is the profile's own text, in the page language. Nothing is executed: the
   commands only read that tree, open a section or a link, or switch a setting. */
(function () {
  "use strict";
  var SITE = window.SITE;
  var win = document.getElementById("shellWin");
  var out = document.getElementById("shellOut");
  var input = document.getElementById("shellInput");
  var form = document.getElementById("shellForm");
  var dockBtn = document.getElementById("dockShell");
  if (!SITE || !win || !out || !input || !form || !dockBtn || !window.deskWindow) return;

  var cwd = [], history = [], cursor = 0, greeted = false, born = Date.now();
  var COMMANDS = ["help", "ls", "cd", "cat", "open", "tree", "grep", "man", "neofetch", "files", "settings", "pwd", "whoami", "date", "history", "clear", "git", "lang", "theme", "echo", "exit"];
  // man: how each command is written, and what it does.
  var MAN = {
    help: ["help", "List the commands."],
    ls: ["ls [path]", "List what a folder holds. Folders end with a slash; programs are in colour."],
    cd: ["cd [folder]", "Enter a folder. cd .. goes up one level, cd alone goes back to ~."],
    cat: ["cat <file>", "Print a file. Headings, keys and links are coloured."],
    open: ["open <file>", "Show the file in the profile, open its link, or start the program."],
    tree: ["tree [folder]", "Print a folder and everything under it."],
    grep: ["grep <text> [path]", "Search the files under a path, the current folder by default. Case is ignored."],
    man: ["man <command>", "Explain a command."],
    neofetch: ["neofetch", "A summary of this site and of the screen it is shown on."],
    files: ["files", "Open the file explorer: the same tree, with the mouse."],
    settings: ["settings", "Open the settings: wallpaper, theme, language, top bar, sound."],
    pwd: ["pwd", "Print the current folder."],
    whoami: ["whoami", "Print whose site this is."],
    date: ["date", "Print the date and time in Paris."],
    history: ["history", "List the commands typed in this terminal."],
    clear: ["clear", "Empty the screen. Ctrl + L does the same."],
    git: ["git remote -v | git status", "Show where the source of this site lives."],
    lang: ["lang es|en|fr", "Switch the language of the page. The terminal itself stays in English."],
    theme: ["theme", "Switch between the light and the dark theme."],
    echo: ["echo <text>", "Print the text back."],
    exit: ["exit", "Close the terminal."]
  };

  function lang() { var l = document.documentElement.lang; return SITE.ui[l] ? l : "en"; }
  function t(key) { return SITE.ui.en[key] || key; }
  function L(v) { return v && typeof v === "object" && !Array.isArray(v) ? (v[lang()] || v.en || "") : (v || ""); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  // File names follow the commands shown in the English profile: "cat about.md" -> about.md.
  // The names the Spanish and French profiles show ("sobre-mi.md") still lead to the same file.
  function lastWord(s) { var p = String(s).split(/[\s\/]+/); return p[p.length - 1]; }
  function nameOf(key) { return lastWord(t(key)); }
  var ALIAS = {};
  ["es", "fr"].forEach(function (l) {
    Object.keys(SITE.ui[l] || {}).forEach(function (k) { if (k.indexOf("cmd_") === 0 && SITE.ui.en[k]) ALIAS[lastWord(SITE.ui[l][k])] = lastWord(SITE.ui.en[k]); });
  });

  function file(lines, target, href) { return { lines: lines, target: target, href: href }; }
  function folder(children, target) { return { dir: children, target: target }; }
  function linksIn(value, acc) {
    if (typeof value === "string") { if (/^(https?:\/\/|assets\/files\/)/.test(value) && acc.indexOf(value) < 0) acc.push(value); }
    else if (value && typeof value === "object") Object.keys(value).forEach(function (k) { linksIn(value[k], acc); });
    return acc;
  }

  function build() {
    var m = SITE.meta, root = {}, arch = {}, projects = {}, certs = {};
    root["README.md"] = file([m.name, L(m.role), "", t("shell_welcome")]);
    root[nameOf("cmd_about")] = file((L(SITE.about.paragraphs) || []).join("\n\n").split("\n"), "#about");
    SITE.work.forEach(function (w) {
      arch[w.id + ".md"] = file(["# " + L(w.title), L(w.tagline), w.org + " · " + w.year, "", L(w.summary), "", "stack: " + w.stack.join(", ")], "#work-" + w.id);
    });
    root[nameOf("cmd_work")] = folder(arch, "#work");
    var exp = [];
    SITE.experience.forEach(function (e) { exp.push(L(e.dateLabel) + "  " + e.title + " @ " + e.org, "    " + L(e.place), ""); });
    root[nameOf("cmd_experience")] = file(exp, "#experience");
    SITE.projectCatalog.forEach(function (group) {
      var items = {};
      group.courses.forEach(function (course) {
        (course.items || []).forEach(function (it) {
          var links = linksIn(it, []);
          var lines = ["# " + L(it.title), [L(it.kind), L(it.dateLabel), course.name].filter(Boolean).join(" · "), "", L(it.intro)];
          if (links.length) lines = lines.concat([""], links);
          items[it.id + ".md"] = file(lines, "#projects", links[0]);
        });
      });
      projects[group.id] = folder(items, "#projects");
    });
    root[nameOf("cmd_projects")] = folder(projects, "#projects");
    var edu = [];
    SITE.education.forEach(function (e) { edu.push(L(e.dateLabel) + "  " + L(e.degree), "    " + e.org + " · " + L(e.place), ""); });
    root[nameOf("cmd_education")] = file(edu, "#education");
    root[nameOf("cmd_skills")] = file(SITE.skills.map(function (s) { return L(s.name) + ": " + s.items.join(", "); }), "#skills");
    SITE.certifications.groups.forEach(function (g) {
      var lines = [];
      g.items.forEach(function (i) { lines.push(L(i.title)); if (i.url) lines.push("    " + i.url); });
      certs[slug(g.issuer) + ".txt"] = file(lines, "#certifications");
    });
    root[nameOf("cmd_certifications")] = folder(certs, "#certifications");
    root[nameOf("cmd_contact")] = file([m.email, m.phoneDisplay, L(m.location), m.linkedinUrl, m.githubUrl], "#contact");
    var cv = m.cvFiles[lang()] || m.cvFiles.en;
    root["cv.pdf"] = file([cv], null, cv);
    root["pipeline.sh"] = { exe: "dockGame" };
    root["bs48.sh"] = { exe: "dockBs" };
    return folder(root);
  }

  function resolve(path) {
    var parts = /^[~\/]/.test(path) ? [] : cwd.slice();
    path.replace(/^~/, "").split("/").forEach(function (p) {
      if (!p || p === ".") return;
      if (p === "..") parts.pop(); else parts.push(p);
    });
    var node = build();
    for (var i = 0; i < parts.length; i++) {
      if (!node.dir) return null;
      if (!Object.prototype.hasOwnProperty.call(node.dir, parts[i])) {
        if (!Object.prototype.hasOwnProperty.call(ALIAS, parts[i]) || !Object.prototype.hasOwnProperty.call(node.dir, ALIAS[parts[i]])) return null;
        parts[i] = ALIAS[parts[i]];
      }
      node = node.dir[parts[i]];
    }
    return { node: node, parts: parts };
  }
  function names(node) {
    return Object.keys(node.dir).sort(function (a, b) { return (node.dir[b].dir ? 1 : 0) - (node.dir[a].dir ? 1 : 0) || a.localeCompare(b); });
  }
  function label(name, node) {
    if (node.dir) return '<span class="sh-dir">' + esc(name) + "/</span>";
    if (node.exe) return '<span class="sh-exe">' + esc(name) + "</span>";
    return esc(name);
  }
  function linkify(text) {
    return esc(text).replace(/(https?:\/\/[^\s]+|assets\/files\/[^\s]+|[\w.+-]+@[\w-]+\.[\w.]+)/g, function (m) {
      var href = m.indexOf("@") > 0 && m.indexOf("/") < 0 ? "mailto:" + m : m;
      return '<a href="' + href + '"' + (/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : "") + ">" + m + "</a>";
    });
  }

  // cat in colour: headings, "key: value" lines and links.
  function colour(lines) {
    return lines.map(function (line) {
      if (/^#+ /.test(line)) return '<span class="sh-h">' + esc(line) + "</span>";
      var key = /^([a-z][a-z ]{1,14}): (.*)$/.exec(line);
      if (key && !/^https?$/.test(key[1])) return '<span class="sh-key">' + esc(key[1]) + ":</span> " + linkify(key[2]);
      return linkify(line);
    }).join("\n");
  }
  function walk(node, path, each) {
    names(node).forEach(function (name) {
      var child = node.dir[name], here = path.concat([name]);
      if (child.dir) walk(child, here, each); else each(child, here);
    });
  }
  function grep(text, from) {
    var found = resolve(from || "."), needle = text.toLowerCase(), hits = 0, shown = 0, MAX = 30;
    if (!found) { err("grep", from, "shell_nofile"); return; }
    function scan(node, path) {
      (node.lines || []).forEach(function (line) {
        var at = line.toLowerCase().indexOf(needle);
        if (at < 0) return;
        hits++;
        if (shown >= MAX) return;
        shown++;
        print('<span class="sh-dir">' + esc(path.join("/")) + '</span><span class="sh-dim">:</span> ' + esc(line.slice(0, at)) + '<mark class="sh-hit">' + esc(line.slice(at, at + needle.length)) + "</mark>" + esc(line.slice(at + needle.length)));
      });
    }
    var under = found.parts.slice(0, cwd.length).join("/") === cwd.join("/"); // below the current folder: paths from here; else from ~
    if (found.node.dir) walk(found.node, under ? found.parts.slice(cwd.length) : ["~"].concat(found.parts), scan); else scan(found.node, [from]);
    if (!hits) print('<span class="sh-dim">no match for "' + esc(text) + '"</span>');
    else if (hits > shown) print('<span class="sh-dim">… and ' + (hits - shown) + " more lines</span>");
  }
  function neofetch() {
    var files = 0, folders = 0, root = document.documentElement, wp = /\bwp-(\d)\b/.exec(root.className);
    (function count(node) { names(node).forEach(function (n) { if (node.dir[n].dir) { folders++; count(node.dir[n]); } else files++; }); })(build());
    var up = Math.max(0, Math.round((Date.now() - born) / 60000));
    var info = [
      '<span class="sh-ps">manuel@SWE</span>',
      '<span class="sh-dim">----------</span>',
      "<b>Name</b>       " + esc(SITE.meta.name),
      "<b>Role</b>       " + esc(L(SITE.meta.role)),
      "<b>Location</b>   " + esc(L(SITE.meta.location)),
      "<b>Site</b>       HTML, CSS and JavaScript, no build step",
      "<b>Shell</b>      shell.js (it only reads; nothing is executed)",
      "<b>Files</b>      " + files + " in " + folders + " folders",
      "<b>Languages</b>  es · en · fr (now " + lang() + ")",
      "<b>Look</b>       " + (root.getAttribute("data-theme") || "light") + " theme, " + (["", "azufral", "sky", "circuit"][wp ? +wp[1] : 3] || "circuit") + " wallpaper",
      "<b>Screen</b>     " + window.innerWidth + "×" + window.innerHeight,
      "<b>Uptime</b>     " + (up < 1 ? "less than a minute" : up + " min") + " in this tab",
      '<span class="sh-sw sh-sw1"></span><span class="sh-sw sh-sw2"></span><span class="sh-sw sh-sw3"></span><span class="sh-sw sh-sw4"></span><span class="sh-sw sh-sw5"></span>'
    ];
    var art = ["  __  __ ", " |  \\/  |", " | \\  / |", " | |\\/| |", " | |  | |", " |_|  |_|", "         "];
    print(info.map(function (line, i) { return '<span class="sh-art">' + (art[i] || art[6]) + "</span>   " + line; }).join("\n"));
  }

  function prompt() { return "manuel@SWE:~" + (cwd.length ? "/" + cwd.join("/") : "") + "$"; }
  function refreshPrompt() {
    document.getElementById("shellPs").textContent = prompt();
    document.getElementById("shellWinTitle").textContent = "manuel@SWE: ~" + (cwd.length ? "/" + cwd.join("/") : "");
  }
  function print(html) { var d = document.createElement("div"); d.innerHTML = html || "&nbsp;"; out.appendChild(d); }
  function err(cmd, what, key) { print('<span class="sh-err">' + esc(cmd + ": " + (what ? what + ": " : "") + t(key)) + "</span>"); }
  function goTo(hash) { // same path as a click on a link of the page: app.js opens and scrolls
    var a = document.createElement("a"); a.href = hash; a.hidden = true;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  }
  function launch(node) { var b = document.getElementById(node.exe); if (b && !b.classList.contains("is-running")) b.click(); }
  function tree(node, indent) {
    var list = names(node);
    list.forEach(function (name, i) {
      var last = i === list.length - 1, child = node.dir[name];
      print('<span class="sh-dim">' + indent + (last ? "└── " : "├── ") + "</span>" + label(name, child));
      if (child.dir) tree(child, indent + (last ? "    " : "│   "));
    });
  }

  function run(line) {
    var args = line.trim().split(/\s+/), cmd = args.shift(), rest = args.filter(function (a) { return a.charAt(0) !== "-"; });
    var found, node;
    if (!cmd) return;
    if (cmd.indexOf("./") === 0 || /\.sh$/.test(cmd)) {
      found = resolve(cmd);
      if (found && found.node.exe) { print(esc(t("shell_opening") + " " + cmd.replace(/^\.\//, "") + "…")); launch(found.node); }
      else err(cmd, "", "shell_notfound");
      return;
    }
    switch (cmd) {
      case "help": print(esc(t("shell_help"))); break;
      case "man":
        if (!rest[0]) print(esc(t("shell_usage") + ": man <command>") + '\n<span class="sh-dim">' + esc(COMMANDS.join("  ")) + "</span>");
        else if (!Object.prototype.hasOwnProperty.call(MAN, rest[0])) err("man", rest[0], "shell_notfound");
        else print('<span class="sh-h">' + esc(rest[0].toUpperCase()) + "</span>\n    " + esc(MAN[rest[0]][0]) + "\n\n    " + esc(MAN[rest[0]][1]));
        break;
      case "grep":
        if (!rest[0]) print(esc(t("shell_usage") + ": grep <text> [path]")); else grep(rest[0], rest[1]);
        break;
      case "neofetch": neofetch(); break;
      case "files": case "settings":
        if (window.deskApp) { print(esc(t("shell_opening") + " " + cmd + "…")); window.deskApp(cmd); } else err(cmd, "", "shell_notfound");
        break;
      case "pwd": print("~" + (cwd.length ? "/" + esc(cwd.join("/")) : "")); break;
      case "whoami": print(esc(SITE.meta.name) + "\n" + esc(L(SITE.meta.role))); break;
      case "date": print(esc(new Date().toLocaleString("en", { timeZone: "Europe/Paris", dateStyle: "full", timeStyle: "short" }) + " (Paris)")); break;
      case "echo": print(esc(args.join(" "))); break;
      case "history": print(esc(history.map(function (h, i) { return (i + 1) + "  " + h; }).join("\n"))); break;
      case "clear": out.innerHTML = ""; break;
      case "exit": win.querySelector(".win-close").click(); break;
      case "sudo": print('<span class="sh-err">' + esc(t("shell_denied")) + "</span>"); break;
      case "theme": var tb = document.getElementById("themeToggle"); if (tb) tb.click(); break;
      case "lang":
        var lb = /^(es|en|fr)$/.test(rest[0] || "") && document.querySelector('.lang-switch [data-lang="' + rest[0] + '"]');
        if (lb) lb.click(); else print(esc(t("shell_usage") + ": lang es|en|fr"));
        break;
      case "git":
        if (args[0] === "remote") { var src = document.querySelector(".footer-links a"); print("origin  " + linkify(src ? src.href : SITE.meta.githubUrl) + " (fetch)"); }
        else if (args[0] === "status") print("On branch main\nnothing to commit, working tree clean");
        else print(esc(t("shell_usage") + ": git remote -v | git status"));
        break;
      case "ls":
        found = resolve(rest[0] || ".");
        if (!found) err("ls", rest[0], "shell_nofile");
        else if (!found.node.dir) print(label(found.parts[found.parts.length - 1], found.node));
        else print(names(found.node).map(function (n) { return label(n, found.node.dir[n]); }).join("   "));
        break;
      case "tree":
        found = resolve(rest[0] || ".");
        if (!found || !found.node.dir) err("tree", rest[0], found ? "shell_notdir" : "shell_nofile");
        else { print('<span class="sh-dir">' + (found.parts.length ? esc(found.parts[found.parts.length - 1]) : "~") + "</span>"); tree(found.node, ""); }
        break;
      case "cd":
        found = resolve(rest[0] || "~");
        if (!found) err("cd", rest[0], "shell_nofile");
        else if (!found.node.dir) { err("cd", rest[0], "shell_notdir"); print('<span class="sh-dim">' + esc(found.node.exe ? "it is a program: ./" + found.parts.join("/") : "it is a file: cat " + found.parts.join("/") + "  ·  open " + found.parts.join("/")) + "</span>"); }
        else { cwd = found.parts; refreshPrompt(); }
        break;
      case "cat":
        if (!rest[0]) { print(esc(t("shell_usage") + ": cat <" + nameOf("cmd_about") + ">")); break; }
        found = resolve(rest[0]); node = found && found.node;
        if (!node) err("cat", rest[0], "shell_nofile");
        else if (node.dir) err("cat", rest[0], "shell_isdir");
        else if (node.exe) print('<span class="sh-dim">#!/bin/sh — ./' + esc(found.parts[found.parts.length - 1]) + "</span>");
        else {
          print(colour(node.lines));
          if (node.target) print('<span class="sh-dim">→ ' + esc(t("shell_more") + " " + rest[0]) + "</span>");
        }
        break;
      case "open":
        if (!rest[0]) { print(esc(t("shell_usage") + ": open <" + nameOf("cmd_contact") + ">")); break; }
        found = resolve(rest[0]); node = found && found.node;
        if (!node) err("open", rest[0], "shell_nofile");
        else if (node.exe) launch(node);
        else if (node.href) { print(esc(t("shell_opening")) + " " + linkify(node.href)); window.open(node.href, "_blank", "noopener"); }
        else if (node.target) { print(esc(t("shell_opening") + " " + rest[0] + "…")); goTo(node.target); }
        else if (node.lines) print(linkify(node.lines.join("\n")));
        else err("open", rest[0], "shell_isdir");
        break;
      default: err(cmd, "", "shell_notfound");
    }
  }

  // What could follow the last word: commands for the first one, names of the tree after it.
  function candidates(value) {
    var cut = value.lastIndexOf(" ") + 1, word = value.slice(cut), options;
    if (cut === 0 && word.indexOf("/") < 0) options = COMMANDS.filter(function (c) { return c.indexOf(word) === 0; }).map(function (c) { return c + " "; });
    else if (/^man\s+$/.test(value.slice(0, cut))) options = COMMANDS.filter(function (c) { return c.indexOf(word) === 0; });
    else {
      var slash = word.lastIndexOf("/") + 1, base = word.slice(slash), found = resolve(word.slice(0, slash) || ".");
      if (!found || !found.node.dir) return null;
      options = names(found.node).filter(function (n) { return n.indexOf(base) === 0; }).map(function (n) { return word.slice(0, slash) + n + (found.node.dir[n].dir ? "/" : " "); });
    }
    if (!options.length) return null;
    var prefix = options[0];
    options.forEach(function (o) { while (o.indexOf(prefix) !== 0) prefix = prefix.slice(0, -1); });
    return { cut: cut, options: options, prefix: options.length === 1 ? prefix : prefix.replace(/ $/, "") };
  }
  function complete() {
    var value = input.value, c = candidates(value);
    if (!c) return;
    input.value = value.slice(0, c.cut) + c.prefix;
    if (c.options.length > 1) {
      print('<span class="sh-dim">' + esc(c.options.map(function (o) { return o.trim(); }).join("   ")) + "</span>");
      out.scrollTop = out.scrollHeight;
    }
    hint();
  }
  /* The suggestion shown in grey after the cursor: the last command typed that starts
     the same way, or else the one way the word can be completed. → accepts it. */
  var ghost = document.createElement("span");
  ghost.className = "shell-ghost"; ghost.setAttribute("aria-hidden", "true"); form.appendChild(ghost);
  function suggest(value) {
    if (!value.trim()) return "";
    for (var i = history.length - 1; i >= 0; i--) if (history[i].length > value.length && history[i].indexOf(value) === 0) return history[i];
    var c = candidates(value), full = c ? value.slice(0, c.cut) + c.prefix.replace(/ $/, "") : "";
    return full.length > value.length ? full : "";
  }
  function hint() {
    var value = input.value, s = input.selectionStart === value.length && input.scrollWidth <= input.clientWidth + 1 ? suggest(value) : "";
    ghost.textContent = "";
    if (!s) { ghost.hidden = true; return; }
    var typed = document.createElement("span"), rest = document.createElement("span");
    typed.textContent = value; typed.className = "shell-ghost-typed"; rest.textContent = s.slice(value.length); rest.className = "shell-ghost-rest";
    ghost.appendChild(typed); ghost.appendChild(rest);
    var cs = window.getComputedStyle(input);
    ghost.style.left = input.offsetLeft + "px"; ghost.style.top = input.offsetTop + "px"; ghost.style.height = input.offsetHeight + "px"; ghost.style.fontSize = cs.fontSize;
    ghost.hidden = false; ghost.setAttribute("data-full", s);
  }
  function accept() { if (ghost.hidden) return false; input.value = ghost.getAttribute("data-full"); hint(); return true; }
  ghost.addEventListener("mousedown", function (e) { e.preventDefault(); }); // the input keeps the focus, so the suggestion is still there for the click
  ghost.addEventListener("click", function () { accept(); input.focus({ preventScroll: true }); });
  input.addEventListener("input", hint);
  input.addEventListener("blur", function () { ghost.hidden = true; });
  input.addEventListener("focus", hint);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var line = input.value;
    input.value = "";
    print('<span class="sh-ps">' + esc(prompt()) + '</span> <span class="sh-cmd">' + esc(line) + "</span>");
    if (line.trim()) { history.push(line.trim()); cursor = history.length; run(line); }
    out.scrollTop = out.scrollHeight;
    hint();
  });
  input.addEventListener("keydown", function (e) {
    if (e.altKey) return; // Alt + Shift + arrows move the window
    if (e.key === "Tab") { e.preventDefault(); complete(); }
    else if ((e.key === "ArrowRight" || e.key === "End") && input.selectionStart === input.value.length) { if (accept()) e.preventDefault(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); if (cursor > 0) input.value = history[--cursor]; hint(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); cursor = Math.min(history.length, cursor + 1); input.value = history[cursor] || ""; hint(); }
    else if (e.key === "l" && e.ctrlKey) { e.preventDefault(); out.innerHTML = ""; }
  });
  document.getElementById("shellBody").addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("a")) return;
    if (!String(window.getSelection && window.getSelection()).length) input.focus({ preventScroll: true });
  });

  // The files window walks the same tree.
  window.deskFs = { tree: build, names: names, linkify: linkify, go: goTo, launch: launch };

  window.deskWindow(win, dockBtn, function () {
    if (!greeted) { greeted = true; print(esc(t("shell_welcome"))); print(); run("ls"); }
    refreshPrompt();
    if (!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches)) input.focus({ preventScroll: true });
    out.scrollTop = out.scrollHeight;
  });
})();
