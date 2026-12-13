/* Landing (index.html) and domain page (domain.html) — built from domains.json + questions.json */
(function () {
  "use strict";

  var SECONDS_PER_QUESTION = 45; // same budget as the quiz test mode
  var page = document.body.getAttribute("data-page");
  var DATA = null;

  /* ---------- helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function quizUrl(p) {
    var q = [];
    Object.keys(p).forEach(function (k) { if (p[k] != null) q.push(k + "=" + encodeURIComponent(p[k])); });
    return "quiz.html?" + q.join("&");
  }
  function minutes(n) { return Math.ceil(n * SECONDS_PER_QUESTION / 60); }
  function questionsOf(d, topic) {
    return DATA.questions.filter(function (q) {
      return topic ? q.topic === topic : d.topics.indexOf(q.topic) >= 0;
    });
  }
  function docShort(code) { return DATA.docs[code].title.split(" — ")[0]; }
  function domainById(id) { return DATA.domains.filter(function (d) { return d.id === id; })[0]; }

  /* one card, the shape used everywhere */
  function card(o) {
    var a = el("a", "card");
    a.href = o.href;
    if (o.external) { a.target = "_blank"; a.rel = "noopener"; }
    var art = el("div", "card-art art-" + (o.theme || "violet"));
    var ico = el("span", "emoji" + (o.svg ? " has-svg" : ""), o.svg ? null : o.emoji);
    if (o.svg) ico.innerHTML = o.svg;
    art.appendChild(ico);
    a.appendChild(art);

    var body = el("div", "card-body");
    var meta = el("div", "card-meta");
    var count = el("span", "count");
    count.appendChild(el("i", null, "▶"));
    count.appendChild(document.createTextNode(o.count));
    meta.appendChild(count);
    if (o.tag) meta.appendChild(el("span", "tag" + (o.tagClass ? " " + o.tagClass : ""), o.tag));
    body.appendChild(meta);
    body.appendChild(el("h3", "card-title", o.title));
    if (o.desc) body.appendChild(el("p", "card-desc", o.desc));
    a.appendChild(body);

    if (o.foot) {
      var foot = el("div", "card-foot");
      o.foot.forEach(function (f) {
        var s = el("span");
        s.appendChild(el("b", null, f[0]));
        s.appendChild(document.createTextNode(" " + f[1]));
        foot.appendChild(s);
      });
      a.appendChild(foot);
    }
    var go = el("div", "card-go");
    go.appendChild(el("span", null, o.goHint || ""));
    go.appendChild(el("span", "go", o.go));
    a.appendChild(go);
    return a;
  }

  /* ---------- cards by kind ---------- */
  function domainCard(d) {
    var n = questionsOf(d).length;
    return card({
      href: "domain.html?d=" + d.id, theme: d.theme, emoji: d.icon,
      count: n + " سؤال", tag: d.docs[0], tagClass: "ltr",
      title: d.name, desc: d.description,
      foot: [[String(d.topics.length), "مجموعات QCM"], [String(d.docs.length), "وثائق"]],
      goHint: "QCM · امتحان · وثائق", go: "دخل للمجال"
    });
  }
  function testCard(d, count, label) {
    var pool = d ? questionsOf(d).length : DATA.questions.length;
    var n = Math.min(count || pool, pool);
    return card({
      href: quizUrl({ d: d ? d.id : null, mode: "test", count: n }),
      theme: d ? d.theme : "dark", emoji: d ? d.icon : "🏆",
      count: n + " سؤال", tag: "امتحان", tagClass: "gold",
      title: (label || "امتحان") + (d ? ": " + d.short : ""),
      desc: d ? null : "جميع المجالات، الأسئلة مخلّطة، بحال نهار المباراة.",
      foot: [[minutes(n) + " د", "الوقت"], ["/20", "النقطة"]],
      goHint: "التصحيح فالأخير", go: "دوز الامتحان"
    });
  }
  function docCard(code) {
    var doc = DATA.docs[code];
    var used = DATA.domains.filter(function (d) { return d.docs.indexOf(code) >= 0; })
      .map(function (d) { return d.short; }).join("، ");
    var kind = doc.tech ? "tech" : doc.secondary ? "sec" : "law";
    return card({
      href: doc.url, external: true,
      theme: { tech: "blue", sec: "pink", law: "paper" }[kind], emoji: { tech: "🔗", sec: "💡", law: "📄" }[kind],
      count: { tech: "مرجع تقني", sec: "مصدر ثانوي", law: "نص رسمي" }[kind], tag: code, tagClass: "ltr",
      title: doc.title,
      desc: { tech: "المرجع الرسمي ديال التقنية (RFC، معيار، توثيق).", sec: "تجربة ونصائح، ماشي قانون.", law: "منشور فـ bdj.mmsp.gov.ma" }[kind],
      goHint: used, go: doc.tech ? "شوف المرجع ↗" : "قرا النص ↗"
    });
  }
  function topicCard(d, topic) {
    var n = questionsOf(d, topic).length;
    return card({
      href: quizUrl({ d: d.id, topic: topic, mode: "learn" }),
      theme: d.theme, emoji: "📝", svg: window.topicIcon ? window.topicIcon(topic) : "",
      count: n + " سؤال", tag: "تعلّم",
      title: topic,
      foot: [["✓", "تصحيح مباشر"], ["§", "الشرح والمصدر"]],
      go: "تمرّن"
    });
  }

  /* ---------- landing: job icons ---------- */
  // [avatar key, short label, tile colour]; three columns, the middle one starred
  var WALL = [
    [["teacher", "أستاذة", "#ece7ff"], ["engineer", "مهندس", "#fff1cf"], ["delegate", "منتدب قضائي", "#efe9df"]],
    [["nurse", "ممرضة", "#d6f3ec"], ["doctor_spec", "طبيبة", "#dfe9ff"], ["administrator", "متصرف", "#ffe1ec"]],
    [["police_guard", "حارس الأمن", "#dfe6fb"], ["customs_officer", "ضابط الجمارك", "#e5ecd8"], ["finance_assistant", "مالية", "#fff1cf"]]
  ];
  // the avatar that stands for each sector on its card
  var SECTOR_FACE = { education: "teacher", health: "doctor", admin: "administrator", tech: "engineer",
    police: "police_officer", justice: "delegate", finance: "customs_officer" };

  function jobWall() {
    var wall = $("[data-wall]");
    if (!wall || !window.avatarSVG) return;
    WALL.forEach(function (col, ci) {
      var c = el("div", "wall-col");
      col.forEach(function (t, ri) {
        var tile = el("div", "wall-tile" + (ci === 1 && ri === 1 ? " star" : ""));
        tile.style.setProperty("--tile", t[2]);
        tile.style.animationDelay = (ci * 0.08 + ri * 0.12) + "s";
        tile.innerHTML = window.avatarSVG(t[0], t[1]);
        tile.appendChild(el("span", null, t[1]));
        c.appendChild(tile);
      });
      wall.insertBefore(c, wall.querySelector(".wall-chip"));
    });
  }

  function jobCards(SP) {
    var box = $("[data-jobs]");
    if (!box) return;
    box.innerHTML = "";
    SP.sectors.forEach(function (s) {
      var a = el("a", "job-card");
      a.href = "specialties.html?s=" + encodeURIComponent(s.id);
      var faces = [];
      s.items.forEach(function (it) { if (it.avatar && faces.indexOf(it.avatar) < 0) faces.push(it.avatar); });
      var main = SECTOR_FACE[s.id] || faces[0];

      var top = el("div", "job-top art-" + s.theme);
      top.appendChild(el("span", "job-count", s.items.length + " منصب"));
      var disc = el("span", "job-disc");
      if (window.avatarSVG && main) disc.innerHTML = window.avatarSVG(main, s.name);
      top.appendChild(disc);
      a.appendChild(top);

      var body = el("div", "job-body");
      body.appendChild(el("h3", null, s.icon + " " + s.name.split(" (")[0]));
      var names = [];
      s.items.forEach(function (it) {
        var n = it.name.split(" (")[0];
        if (names.indexOf(n) < 0) names.push(n);
      });
      body.appendChild(el("p", null, names.slice(0, 4).join("، ") + (names.length > 4 ? "…" : "")));
      var foot = el("div", "job-foot");
      var minis = el("span", "job-minis");
      faces.filter(function (f) { return f !== main; }).slice(0, 4).forEach(function (f) {
        var m = el("span", "mini");
        m.innerHTML = window.avatarSVG ? window.avatarSVG(f) : "";
        minis.appendChild(m);
      });
      foot.appendChild(minis);
      foot.appendChild(el("span", "job-go", "شوف الشهادات ←"));
      body.appendChild(foot);
      a.appendChild(body);
      box.appendChild(a);
    });
  }

  /* ---------- landing ---------- */
  function home() {
    var docCodes = Object.keys(DATA.docs).filter(function (c) { return !DATA.docs[c].tech; });
    var stats = $("[data-stats]");
    var SP = DATA.specialties;
    var posts = SP ? SP.sectors.reduce(function (n, s) { return n + s.items.length; }, 0) : 0;
    var official = docCodes.filter(function (c) { return !DATA.docs[c].secondary; }).length;
    [[DATA.questions.length, "سؤال QCM"], [posts, "منصب"], [official, "نص رسمي"]].filter(function (s) { return s[0]; }).forEach(function (s) {
      var li = el("li");
      li.appendChild(el("b", null, String(s[0])));
      li.appendChild(document.createTextNode(s[1]));
      stats.appendChild(li);
    });

    if (SP) { jobWall(); jobCards(SP); }

    var track = $("[data-sources]");
    docCodes.filter(function (c) { return !DATA.docs[c].secondary; }).forEach(function (c) {
      var a = el("a", "src-chip");
      a.href = DATA.docs[c].url; a.target = "_blank"; a.rel = "noopener";
      a.appendChild(el("span", "ico", "§"));
      a.appendChild(document.createTextNode(docShort(c)));
      track.appendChild(a);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-scroll]"), function (b) {
      b.onclick = function () { track.scrollBy({ left: Number(b.getAttribute("data-scroll")) * -240 }); };
    });

    var grid = $("[data-grid]"), note = $("[data-search-note]");
    var tab = "domains", query = "";

    function matches(d) {
      if (!query) return true;
      var hay = [d.name, d.description].concat(d.topics);
      questionsOf(d).forEach(function (q) { hay.push(q.question, q.explanation); });
      return hay.join(" ").indexOf(query) >= 0;
    }
    function draw() {
      Array.prototype.forEach.call(document.querySelectorAll("[data-tab]"), function (p) {
        p.setAttribute("aria-selected", String(p.getAttribute("data-tab") === tab));
      });
      grid.innerHTML = "";
      var list = DATA.domains.filter(matches);
      if (tab === "domains") list.forEach(function (d) { grid.appendChild(domainCard(d)); });
      if (tab === "tests") {
        if (!query) grid.appendChild(testCard(null, null, "الامتحان الشامل"));
        list.forEach(function (d) { grid.appendChild(testCard(d)); });
      }
      if (tab === "docs") {
        docCodes.filter(function (c) {
          return !query || list.some(function (d) { return d.docs.indexOf(c) >= 0; });
        }).forEach(function (c) { grid.appendChild(docCard(c)); });
      }
      if (!grid.children.length) grid.appendChild(el("p", "empty", "ما لقينا والو. جرّب كلمة أخرى."));

      note.hidden = !query;
      note.innerHTML = "";
      if (query) {
        note.appendChild(document.createTextNode("النتائج ديال «" + query + "»: " + list.length + " مجال. "));
        var clear = el("button", null, "مسح البحث");
        clear.type = "button";
        clear.onclick = function () { query = ""; $("[data-search] input").value = ""; draw(); };
        note.appendChild(clear);
      }
    }
    Array.prototype.forEach.call(document.querySelectorAll("[data-tab]"), function (p) {
      p.onclick = function () { tab = p.getAttribute("data-tab"); draw(); };
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-jump]"), function (a) {
      a.addEventListener("click", function () { tab = a.getAttribute("data-jump"); draw(); });
    });
    $("[data-search]").onsubmit = function (e) {
      e.preventDefault();
      query = $("[data-search] input").value.trim();
      tab = "domains";
      draw();
      $("#library").scrollIntoView();
    };
    draw();
    if (location.hash === "#library") $("#library").scrollIntoView(); // cards load after the browser's own jump
  }

  /* ---------- domain page ---------- */
  function domain() {
    var id = new URLSearchParams(location.search).get("d");
    var d = domainById(id) || DATA.domains[0];
    var all = questionsOf(d);
    document.title = d.name + " | ecommaroc101";

    $("[data-crumb]").textContent = d.name;
    var hero = $("[data-hero]");
    hero.className = "d-hero art-" + d.theme;
    $("[data-emoji]").textContent = d.icon;
    $("[data-name]").textContent = d.name;
    $("[data-desc]").textContent = d.description;
    var st = $("[data-dstats]");
    [all.length + " سؤال", d.topics.length + " مجموعات QCM", d.docs.length + " وثائق"].forEach(function (t) { st.appendChild(el("span", null, t)); });
    $("[data-learn]").href = quizUrl({ d: d.id, mode: "learn" });
    $("[data-test]").href = quizUrl({ d: d.id, mode: "test", count: Math.min(10, all.length) });

    var grid = $("[data-grid]"), sheet = $("[data-sheet]");
    var tab = new URLSearchParams(location.search).get("tab") || "qcm";
    function draw() {
      Array.prototype.forEach.call(document.querySelectorAll("[data-tab]"), function (p) {
        p.setAttribute("aria-selected", String(p.getAttribute("data-tab") === tab));
      });
      grid.innerHTML = "";
      sheet.hidden = tab !== "docs";
      if (tab === "qcm") {
        if (d.topics.length > 1) {
          grid.appendChild(card({
            href: quizUrl({ d: d.id, mode: "learn" }), theme: d.theme, emoji: d.icon,
            count: all.length + " سؤال", tag: "تعلّم", title: "المجال كامل",
            foot: [["✓", "تصحيح مباشر"], ["§", "الشرح والمصدر"]], go: "تمرّن"
          }));
        }
        d.topics.forEach(function (t) { grid.appendChild(topicCard(d, t)); });
      }
      if (tab === "tests") {
        if (all.length > 10) grid.appendChild(testCard(d, 10, "امتحان سريع"));
        grid.appendChild(testCard(d, all.length, "امتحان كامل"));
      }
      if (tab === "docs") d.docs.forEach(function (c) { grid.appendChild(docCard(c)); });
    }
    Array.prototype.forEach.call(document.querySelectorAll("[data-tab]"), function (p) {
      p.onclick = function () { tab = p.getAttribute("data-tab"); draw(); };
    });

    // review sheet = the explanations of this domain's questions, each with its source
    $("[data-sheet-count]").textContent = all.length;
    var facts = $("[data-facts]");
    all.forEach(function (q) {
      var li = el("li", null, q.explanation);
      if (q.lang === "fr") { li.dir = "ltr"; li.lang = "fr"; }
      li.appendChild(el("span", "src", "المصدر: " + q.source));
      facts.appendChild(li);
    });

    var other = $("[data-other]");
    DATA.domains.forEach(function (o) {
      if (o.id === d.id) return;
      var a = el("a", null, o.icon + " " + o.short);
      a.href = "domain.html?d=" + o.id;
      other.appendChild(a);
    });
    draw();
  }

  /* ---------- specialties page ---------- */
  // diploma filter: a chip matches a post when one of its words appears in the post's diploma list
  var DIPLOMAS = [
    ["all", "كلشي", []],
    ["bac", "باكالوريا", ["الباكالوريا"]],
    ["bac2", "باك+2 (DEUG، DUT)", ["DEUG", "DEUP", "DUT"]],
    ["tech", "دبلوم تقني / تقني متخصص", ["دبلوم التقني"]],
    ["cqp", "تأهيل مهني", ["التأهيل المهني"]],
    ["lic", "إجازة", ["إجازة"]],
    ["master", "ماستر", ["ماستر", "DESA", "DESS"]],
    ["eng", "مهندس", ["مهندس"]],
    ["phd", "دكتوراه", ["دكتوراه"]],
    ["para", "شبه طبي / ISPITS", ["شبه الطبية", "ISPITS"]]
  ];

  function specCard(sector, it) {
    var a = el("article", "card spec");
    var band = el("div", "spec-band art-" + sector.theme);
    if (it.avatar && window.avatarSVG) {
      var av = el("span", "spec-av");
      av.innerHTML = window.avatarSVG(it.avatar, it.name);
      band.appendChild(av);
      band.appendChild(el("b", null, sector.icon + " " + sector.name));
    } else {
      band.appendChild(el("span", "spec-ico", sector.icon));
      band.appendChild(el("b", null, sector.name));
    }
    a.appendChild(band);

    var body = el("div", "card-body");
    var meta = el("div", "card-meta");
    meta.appendChild(el("span", "tag gold", it.grade));
    if (it.age) meta.appendChild(el("span", "tag", "السن: " + it.age));
    body.appendChild(meta);
    body.appendChild(el("h3", "card-title", it.name));
    body.appendChild(el("p", "spec-label", "🎓 الشهادة المطلوبة (وحدة من هادو)"));
    var ul = el("ul", "dip");
    it.diplomas.forEach(function (d) { ul.appendChild(el("li", null, d)); });
    body.appendChild(ul);
    body.appendChild(el("p", "card-desc", "🚪 " + it.access));
    a.appendChild(body);

    var go = el("div", "card-go");
    go.appendChild(el("span", null, "المصدر الرسمي"));
    var code = it.source.split(" ")[0];
    var doc = DATA.docs[code];
    var link = el("a", "go", it.source + " ↗");
    link.dir = "ltr";
    if (doc) { link.href = doc.url; link.target = "_blank"; link.rel = "noopener"; link.title = doc.title; }
    go.appendChild(link);
    a.appendChild(go);
    return a;
  }

  function specialties() {
    var S = DATA.specialties;
    var sector = "all", dip = "all";
    var want = new URLSearchParams(location.search).get("s");
    if (want && S.sectors.some(function (s) { return s.id === want; })) sector = want;
    var pills = $("[data-sectors]"), chips = $("[data-diplomas]"), grid = $("[data-grid]"), count = $("[data-count]");

    [{ id: "all", name: "كلشي" }].concat(S.sectors).forEach(function (s) {
      var b = el("button", "pill", s.icon ? s.icon + " " + s.name.split(" (")[0] : s.name);
      b.type = "button"; b.setAttribute("role", "tab"); b.dataset.id = s.id;
      b.onclick = function () { sector = s.id; draw(); };
      pills.appendChild(b);
    });
    DIPLOMAS.forEach(function (d) {
      var b = el("button", "dchip", d[1]);
      b.type = "button"; b.dataset.id = d[0];
      b.onclick = function () { dip = d[0]; draw(); };
      chips.appendChild(b);
    });
    S.not_covered.forEach(function (n) { $("[data-nc]").appendChild(el("li", null, n)); });

    function fits(it) {
      if (dip === "all") return true;
      var words = DIPLOMAS.filter(function (d) { return d[0] === dip; })[0][2];
      var text = it.diplomas.join(" ");
      return words.some(function (w) { return text.indexOf(w) >= 0; });
    }
    function draw() {
      Array.prototype.forEach.call(pills.children, function (b) { b.setAttribute("aria-selected", String(b.dataset.id === sector)); });
      Array.prototype.forEach.call(chips.children, function (b) { b.setAttribute("aria-pressed", String(b.dataset.id === dip)); });
      grid.innerHTML = "";
      var n = 0;
      S.sectors.forEach(function (s) {
        if (sector !== "all" && s.id !== sector) return;
        s.items.forEach(function (it) { if (fits(it)) { grid.appendChild(specCard(s, it)); n++; } });
      });
      var sec = S.sectors.filter(function (s) { return s.id === sector; })[0];
      count.textContent = n + " منصب" + (dip !== "all" ? " كيقبل هاد الشهادة" : "") + (sec && sec.intro ? " · " + sec.intro : "");
      if (!n) grid.appendChild(el("p", "empty", "حتى منصب فهاد القطاع ما كيطلب هاد الشهادة فاللائحة ديالنا."));
    }
    draw();
  }

  /* ---------- load ---------- */
  // optional banks added to questions.json (a missing file is skipped)
  var EXTRA_BANKS = ["questions-it.json", "questions-police.json", "questions-health.json", "questions-justice.json", "questions-communes.json", "questions-fp.json"];
  Promise.all([
    fetch("domains.json", { cache: "no-store" }).then(function (r) { return r.json(); }),
    fetch("questions.json", { cache: "no-store" }).then(function (r) { return r.json(); }),
    Promise.all(EXTRA_BANKS.map(function (f) {
      return fetch(f, { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : { questions: [] }; })
        .catch(function () { return { questions: [] }; });
    })),
    page === "specialties" || page === "home" ? fetch("specialties.json", { cache: "no-store" }).then(function (r) { return r.json(); }) : null
  ]).then(function (res) {
    var qs = res[1].questions;
    res[2].forEach(function (b) { qs = qs.concat(b.questions || []); });
    DATA = { docs: res[0].docs, domains: res[0].domains, questions: qs, specialties: res[3] };
    if (page === "home") home();
    if (page === "domain") domain();
    if (page === "specialties") specialties();
  }).catch(function (err) {
    console.error(err);
    var g = $("[data-grid]");
    if (g) g.innerHTML = '<p class="empty">ما قدرناش نحمّلو المحتوى. حلّ السيت من سيرفر (ماشي بدبل كليك على الملف).</p>';
  });
})();
