/* QCM concours — ecommaroc101
   Everything comes from questions.json: add a question there, no code change needed. */
(function () {
  "use strict";

  var SECONDS_PER_QUESTION = 45; // test mode time budget
  var LETTERS = { a: "أ", b: "ب", c: "ج", d: "د", e: "هـ" };
  var LETTERS_FR = { a: "A", b: "B", c: "C", d: "D", e: "E" };
  var COUNTS = [10, 20, "all"];
  var MODE_LABEL = { learn: "وضع التعلّم", test: "وضع الامتحان" };

  var app = document.getElementById("app");
  var bank = null;
  var settings = { topic: "all", count: 10 };
  var session = null;
  // set when the page is opened from a domain page: quiz.html?d=<domain>&topic=<topic>&mode=learn|test&count=<n>
  var preset = null;

  /* ---------- helpers ---------- */
  function tpl(id) { return document.getElementById(id).content.cloneNode(true); }
  function $(root, sel) { return root.querySelector(sel); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  // French questions (the Informatique bank) read left to right with Latin letters
  var cur = null;
  function letter(k, q) { return ((q || cur) && (q || cur).lang === "fr" ? LETTERS_FR : LETTERS)[k] || k; }
  function ltr(node, q) { if (q.lang === "fr") { node.dir = "ltr"; node.lang = "fr"; } return node; }
  function sourceName(tag) {
    // a source can cite several texts, e.g. "D454, D72 art.12, D452, D453"
    var keys = String(tag).match(/\b[A-Z]+\d+\b/g) || [];
    return keys.map(function (k) { return bank.sources[k]; }).filter(Boolean).join(" · ");
  }
  function sourceLine(q) {
    var p = el("p", "source");
    p.appendChild(document.createTextNode("المصدر: "));
    p.appendChild(el("span", "tag", q.source));
    var name = sourceName(q.source);
    if (name) p.appendChild(document.createTextNode(" — " + name));
    return p;
  }
  function fmtTime(s) {
    s = Math.max(0, Math.ceil(s));
    var m = Math.floor(s / 60), r = s % 60;
    return m + ":" + (r < 10 ? "0" : "") + r;
  }
  function render(node) {
    app.innerHTML = "";
    app.appendChild(node);
    window.scrollTo(0, 0);
  }
  function isValid(q) {
    return q && q.id != null && q.question && q.options && q.answer &&
      Object.prototype.hasOwnProperty.call(q.options, q.answer) && q.explanation && q.source;
  }

  /* ---------- home ---------- */
  function topics() {
    var seen = [];
    bank.questions.forEach(function (q) { if (seen.indexOf(q.topic) < 0) seen.push(q.topic); });
    return seen;
  }
  function pool() {
    return bank.questions.filter(function (q) {
      if (preset && preset.topics) return preset.topics.indexOf(q.topic) >= 0;
      return settings.topic === "all" || q.topic === settings.topic;
    });
  }
  // leave the quiz: back to the domain page it came from, or to the chooser
  function leave() {
    if (preset && preset.back) { stopTimer(); location.href = preset.back; }
    else showHome();
  }

  function showHome() {
    stopTimer();
    session = null;
    var v = tpl("tpl-home");
    $(v, "[data-count]").textContent = bank.questions.length;

    var tBox = $(v, "[data-topics]");
    ["all"].concat(topics()).forEach(function (t) {
      var n = t === "all" ? bank.questions.length : bank.questions.filter(function (q) { return q.topic === t; }).length;
      var b = el("button", "chip", (t === "all" ? "كلشي" : t) + " (" + n + ")");
      b.type = "button";
      b.setAttribute("aria-pressed", String(settings.topic === t));
      b.onclick = function () { settings.topic = t; showHome(); };
      tBox.appendChild(b);
    });

    var cBox = $(v, "[data-counts]");
    var available = pool().length;
    COUNTS.forEach(function (c) {
      if (c !== "all" && c >= available) return; // "all" already covers it
      var b = el("button", "chip", c === "all" ? "كاملين (" + available + ")" : String(c));
      b.type = "button";
      b.setAttribute("aria-pressed", String(settings.count === c || (c === "all" && settings.count >= available)));
      b.onclick = function () { settings.count = c; showHome(); };
      cBox.appendChild(b);
    });

    Array.prototype.forEach.call(v.querySelectorAll("[data-mode]"), function (b) {
      b.onclick = function () { start(b.getAttribute("data-mode")); };
    });
    render(v);
  }

  /* ---------- quiz ---------- */
  function start(mode, list) {
    if (!list) {
      var p = pool();
      list = mode === "test" ? shuffle(p) : p.slice();
      var n = settings.count === "all" ? list.length : Math.min(settings.count, list.length);
      list = list.slice(0, n);
    }
    session = { mode: mode, list: list, idx: 0, answers: {}, started: Date.now(), deadline: null, finished: false };
    if (mode === "test") {
      session.deadline = Date.now() + list.length * SECONDS_PER_QUESTION * 1000;
    }
    showQuestion();
    if (mode === "test") startTimer();
  }

  function showQuestion() {
    var s = session, q = s.list[s.idx], last = s.idx === s.list.length - 1;
    cur = q;
    var v = tpl("tpl-quiz");
    $(v, "[data-mode-label]").textContent = MODE_LABEL[s.mode];
    $(v, "[data-progress-text]").textContent = "سؤال " + (s.idx + 1) + " من " + s.list.length;
    $(v, "[data-bar]").style.width = ((s.idx) / s.list.length * 100) + "%";
    $(v, "[data-topic]").textContent = q.topic;
    $(v, "[data-question]").textContent = q.question;
    ltr($(v, "[data-question]"), q);
    ltr($(v, "[data-answers]"), q);

    var timer = $(v, "[data-timer]");
    if (s.mode === "test") { timer.hidden = false; timer.textContent = fmtTime((s.deadline - Date.now()) / 1000); }

    var next = $(v, "[data-next]");
    next.textContent = last ? (s.mode === "test" ? "سالي وشوف النتيجة" : "شوف الحصيلة") : "السؤال الموالي";
    if (s.mode === "test") next.disabled = false; // you may skip, like in a real exam

    var box = $(v, "[data-answers]");
    var feedback = $(v, "[data-feedback]");
    Object.keys(q.options).forEach(function (k) {
      var b = el("button", "answer");
      b.type = "button";
      b.setAttribute("role", "radio");
      b.dataset.key = k;
      b.appendChild(el("span", "letter", letter(k)));
      b.appendChild(el("span", "txt", q.options[k]));
      if (s.answers[q.id] === k) b.classList.add("selected");
      b.onclick = function () { choose(k, box, feedback, next); };
      box.appendChild(b);
    });

    next.onclick = goNext;
    if (preset && preset.back) $(v, "[data-quit]").textContent = "رجوع للمجال";
    $(v, "[data-quit]").onclick = function () {
      if (Object.keys(s.answers).length === 0 || confirm("متأكد بغيتي تخرج؟ الأجوبة ديالك غادي تمشي.")) leave();
    };
    render(v);
  }

  function choose(k, box, feedback, next) {
    var s = session, q = s.list[s.idx];
    if (s.mode === "learn" && s.answers[q.id]) return; // already corrected
    s.answers[q.id] = k;
    Array.prototype.forEach.call(box.children, function (b) {
      b.classList.toggle("selected", b.dataset.key === k);
      b.setAttribute("aria-checked", String(b.dataset.key === k));
    });
    if (s.mode === "learn") {
      var ok = k === q.answer;
      Array.prototype.forEach.call(box.children, function (b) {
        b.disabled = true;
        b.classList.remove("selected");
        if (b.dataset.key === q.answer) b.classList.add("correct");
        else if (b.dataset.key === k) b.classList.add("wrong");
      });
      feedback.hidden = false;
      feedback.className = "feedback " + (ok ? "ok" : "bad");
      feedback.innerHTML = "";
      feedback.appendChild(el("p", "verdict", ok ? "✅ صحيح!" : "❌ غلط. الجواب الصحيح: " + letter(q.answer) + ") " + q.options[q.answer]));
      feedback.appendChild(ltr(el("p", "why", q.explanation), q));
      feedback.appendChild(sourceLine(q));
      next.disabled = false;
      next.focus();
    }
  }

  function goNext() {
    var s = session;
    if (s.idx < s.list.length - 1) { s.idx++; showQuestion(); }
    else finish();
  }

  /* ---------- timer (test mode) ---------- */
  var timerId = null;
  function startTimer() {
    stopTimer();
    timerId = setInterval(function () {
      if (!session || session.finished) return stopTimer();
      var left = (session.deadline - Date.now()) / 1000;
      var t = document.querySelector("[data-timer]");
      if (t) { t.textContent = fmtTime(left); t.classList.toggle("low", left <= 30); }
      if (left <= 0) { session.timedOut = true; finish(); }
    }, 250);
  }
  function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }

  /* ---------- results ---------- */
  function finish() {
    var s = session;
    s.finished = true;
    stopTimer();
    var total = s.list.length, good = 0;
    s.list.forEach(function (q) { if (s.answers[q.id] === q.answer) good++; });
    var on20 = Math.round(good / total * 20 * 100) / 100;

    var v = tpl("tpl-results");
    $(v, "[data-mode-label]").textContent = MODE_LABEL[s.mode] + (s.timedOut ? " — سالا الوقت ⏰" : "");
    $(v, "[data-score]").textContent = good + " / " + total;
    var used = Math.round((Date.now() - s.started) / 1000);
    $(v, "[data-score-sub]").textContent = "النقطة: " + on20 + " / 20 · الوقت: " + fmtTime(used);
    $(v, "[data-score-msg]").textContent =
      on20 >= 16 ? "🔥 ممتاز! راك واجد مزيان." :
      on20 >= 12 ? "👏 مزيان! كمّل راجع باش تطلع أكثر." :
      on20 >= 10 ? "💪 قريب. راجع الغلطات وعاود." :
      "📘 دوز على وضع التعلّم وراجع الشرح والمصادر، ومن بعد عاود.";

    var wrong = s.list.filter(function (q) { return s.answers[q.id] !== q.answer; });
    var retryWrong = $(v, "[data-retry-wrong]");
    if (wrong.length === 0) retryWrong.hidden = true;
    retryWrong.onclick = function () { start("learn", wrong); };
    $(v, "[data-retry]").onclick = function () { start(s.mode); };
    var home = $(v, "[data-home]");
    home.onclick = leave;
    if (preset && preset.back) home.textContent = "رجوع للمجال";

    var list = $(v, "[data-review]");
    s.list.forEach(function (q, i) {
      var mine = s.answers[q.id];
      var li = el("li", mine === q.answer ? "is-right" : (mine ? "is-wrong" : "is-skipped"));
      cur = q;
      li.appendChild(ltr(el("p", "rq", (i + 1) + ". " + q.question), q));
      var ra = el("p", "ra");
      ra.appendChild(document.createTextNode("الجواب ديالك: "));
      ra.appendChild(el("b", mine === q.answer ? "ok" : "bad",
        mine ? letter(mine) + ") " + q.options[mine] : "ما جاوبتيش"));
      li.appendChild(ra);
      if (mine !== q.answer) {
        var rc = el("p", "ra");
        rc.appendChild(document.createTextNode("الجواب الصحيح: "));
        rc.appendChild(el("b", "ok", letter(q.answer) + ") " + q.options[q.answer]));
        li.appendChild(rc);
      }
      li.appendChild(ltr(el("p", "why", q.explanation), q));
      li.appendChild(sourceLine(q));
      list.appendChild(li);
    });
    render(v);
  }

  /* ---------- keyboard: 1-4 to answer, Enter for next ---------- */
  document.addEventListener("keydown", function (e) {
    if (!session || session.finished) return;
    var btns = document.querySelectorAll(".answer");
    var n = parseInt(e.key, 10);
    if (n >= 1 && n <= btns.length && !btns[n - 1].disabled) btns[n - 1].click();
    else if (e.key === "Enter") {
      var next = document.querySelector("[data-next]");
      if (next && !next.disabled && document.activeElement !== next) { e.preventDefault(); next.click(); }
    }
  });

  /* ---------- load ---------- */
  function getJson(url) {
    return fetch(url, { cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error(url + " " + r.status); return r.json(); });
  }
  var params = new URLSearchParams(location.search);
  // optional banks added to questions.json (a missing file is skipped)
  var EXTRA_BANKS = ["questions-it.json", "questions-police.json", "questions-health.json", "questions-justice.json", "questions-communes.json", "questions-fp.json"];
  Promise.all([getJson("questions.json"), params.get("d") ? getJson("domains.json") : null,
    Promise.all(EXTRA_BANKS.map(function (f) { return getJson(f).catch(function () { return { questions: [], sources: {} }; }); }))])
    .then(function (res) {
      var data = res[0];
      var all = data.questions || [];
      res[2].forEach(function (b) {
        all = all.concat(b.questions || []);
        Object.keys(b.sources || {}).forEach(function (k) { (data.sources = data.sources || {})[k] = data.sources[k] || b.sources[k]; });
      });
      var good = all.filter(isValid);
      if (good.length < all.length) console.warn("questions.json: skipped " + (all.length - good.length) + " malformed question(s)");
      bank = { sources: data.sources || {}, questions: good };
      var mode = params.get("mode");
      if (mode === "learn" || mode === "test") {
        var dom = res[1] && res[1].domains.filter(function (d) { return d.id === params.get("d"); })[0];
        preset = {
          topics: params.get("topic") ? [params.get("topic")] : (dom ? dom.topics : null),
          back: dom ? "domain.html?d=" + dom.id : null
        };
        var n = parseInt(params.get("count"), 10);
        settings.count = n > 0 ? n : "all";
        start(mode);
      } else {
        showHome();
      }
    })
    .catch(function (err) {
      console.error(err);
      app.innerHTML = "";
      app.appendChild(el("p", "error", "ما قدرناش نحمّلو الأسئلة. حلّ السيت من سيرفر (ماشي بدبل كليك على الملف)."));
    });
})();
