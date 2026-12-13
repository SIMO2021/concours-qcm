/* Job avatars: original flat, faceless head-and-shoulders icons drawn as SVG.
   avatarSVG(key) returns an <svg> string; AVATARS lists every job key with its Arabic label.
   Each avatar is built from a small spec: skin, hair or hijab, headwear, outfit, props. */
(function () {
  "use strict";

  var SKIN = {
    l: ["#f6d3b8", "#e6b998"],
    m: ["#e8b48f", "#d29a72"],
    t: ["#c98d63", "#b0764f"],
    d: ["#8f5b3c", "#774a30"]
  };
  var INK = "#1f2430", GOLD = "#f4b740", WHITE = "#f4f6fa";

  function p(d, f, extra) { return '<path d="' + d + '" fill="' + f + '"' + (extra || "") + "/>"; }
  function r(x, y, w, h, rx, f) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" fill="' + f + '"/>'; }
  function c(cx, cy, rr, f) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + rr + '" fill="' + f + '"/>'; }

  // darken a #rrggbb colour by a factor (0..1)
  function shade(hex, k) {
    var n = parseInt(hex.slice(1), 16);
    var R = Math.round(((n >> 16) & 255) * (1 - k)), G = Math.round(((n >> 8) & 255) * (1 - k)), B = Math.round((n & 255) * (1 - k));
    return "#" + ((1 << 24) + (R << 16) + (G << 8) + B).toString(16).slice(1);
  }

  /* ---------- body and outfits ---------- */
  var BODY = "M8 64V56C8 48 14 43.5 22 43H42C50 43.5 56 48 56 56V64Z";
  var NECK = "M27.5 30H36.5V44Q32 48 27.5 44Z";

  function collar(col) {
    return p("M27 42.5L32 48L29.5 51L24.5 44.5Z", col) + p("M37 42.5L32 48L34.5 51L39.5 44.5Z", col);
  }
  function tie(col) {
    return p("M30.6 47.5H33.4L34.4 50L32 61L29.6 50Z", col) + p("M30.4 46.2H33.6L33.2 48.6H30.8Z", shade(col, 0.2));
  }
  function lapels(col) {
    return p("M23.5 43.3L31.5 62L26.5 48Z", col) + p("M40.5 43.3L32.5 62L37.5 48Z", col);
  }
  function vShirt(col) { return p("M24.5 43L32 61L39.5 43Z", col); }

  var OUTFIT = {
    suit: function (o) {
      return p(BODY, o.color) + vShirt(WHITE) + collar(WHITE) + (o.tie ? tie(o.tie) : "") + lapels(shade(o.color, 0.18));
    },
    blazer: function (o) {
      return p(BODY, o.color) + vShirt(o.inner || WHITE) + lapels(shade(o.color, 0.18)) + c(32, 59, 1.1, shade(o.color, 0.35));
    },
    shirt: function (o) {
      return p(BODY, o.color) + collar(shade(o.color, 0.08)) + (o.tie ? tie(o.tie) : p("M31.4 49V64", "none", ' stroke="' + shade(o.color, 0.2) + '" stroke-width="0.8"')) +
        r(37.5, 51, 6, 5, 1, shade(o.color, 0.08)) + (o.pens ? r(39, 48.5, 1, 4, 0.5, "#d64550") + r(40.8, 48.5, 1, 4, 0.5, INK) : "");
    },
    coat: function (o) {
      return p(BODY, WHITE) + vShirt(o.inner || "#9fc3f2") + collar(o.inner || "#9fc3f2") + (o.tie ? tie(o.tie) : "") +
        lapels("#dfe4ec") + r(15, 53, 7, 6, 1.2, "#dfe4ec") + r(17, 50.5, 1.2, 4, 0.6, "#4a6fd8");
    },
    scrubs: function (o) {
      return p(BODY, o.color) + p("M26.5 43L32 51L37.5 43Z", o.skin[1]) + r(37, 52, 7, 6, 1.2, shade(o.color, 0.12)) +
        r(39.2, 49.5, 1.1, 4, 0.5, WHITE);
    },
    robe: function (o) {
      var col = o.color || "#2d2f3a";
      return p(BODY, col) + p("M26 43L32 50L38 43Z", WHITE) + p("M29.6 47H34.4L34 56H30Z", WHITE) +
        p("M32 47V56", "none", ' stroke="#c9ced8" stroke-width="0.7"') +
        p("M22 43.5C24 52 23 58 21 64", "none", ' stroke="' + shade(col, 0.35) + '" stroke-width="1"') +
        p("M42 43.5C40 52 41 58 43 64", "none", ' stroke="' + shade(col, 0.35) + '" stroke-width="1"');
    },
    uniform: function (o) {
      var s = o.shirt || shade(o.color, -0.0);
      return p(BODY, o.color) + vShirt(s) + collar(s) + tie(o.tie || INK) + lapels(shade(o.color, 0.18)) +
        r(12.5, 44.5, 9, 3, 1.5, o.epau || shade(o.color, 0.25)) + r(42.5, 44.5, 9, 3, 1.5, o.epau || shade(o.color, 0.25)) +
        (o.stripes ? r(14, 45.2, 1, 1.6, 0.4, WHITE) + r(16, 45.2, 1, 1.6, 0.4, WHITE) + r(47, 45.2, 1, 1.6, 0.4, WHITE) + r(49, 45.2, 1, 1.6, 0.4, WHITE) : "") +
        r(38.5, 52, 7, 2.4, 1, shade(o.color, 0.2)) + (o.badge ? p("M17 51.5L19 50.5L21 51.5V54C21 55.5 19 56.5 19 56.5S17 55.5 17 54Z", o.badge) : "") +
        (o.name ? r(39, 49, 6, 1.6, 0.6, WHITE) : "");
    },
    vest: function (o) {
      var v = o.color || "#f28a2e";
      return p(BODY, o.shirt || "#6f7a8c") + p("M27 42.5L32 48L37 42.5Z", o.skin[1]) +
        p("M8 64V56C8 49 13 45 21 43.5L27 43L30.5 64Z", v) + p("M56 64V56C56 49 51 45 43 43.5L37 43L33.5 64Z", v) +
        r(9, 54, 20.5, 2.6, 0, "#ffe066") + r(34.5, 54, 20.5, 2.6, 0, "#ffe066");
    },
    overalls: function (o) {
      return p(BODY, o.shirt || "#d9e3f5") + collar(shade(o.shirt || "#d9e3f5", 0.1)) + r(22, 50, 20, 14, 2.5, o.color) +
        r(23.5, 44, 3, 8, 1.2, o.color) + r(37.5, 44, 3, 8, 1.2, o.color) + c(25, 51.5, 1, GOLD) + c(39, 51.5, 1, GOLD) +
        r(27, 54, 10, 5, 1, shade(o.color, 0.15));
    },
    cardigan: function (o) {
      var col = o.color;
      return p(BODY, col) + p("M25.5 43L32 56L38.5 43Z", o.inner || WHITE) +
        p("M32 56V64", "none", ' stroke="' + shade(col, 0.25) + '" stroke-width="0.9"') +
        c(33.8, 59, 0.9, shade(col, 0.35)) + c(33.8, 62.2, 0.9, shade(col, 0.35)) +
        (o.card ? p("M27 44L30.2 54M37 44L33.8 54", "none", ' stroke="' + (o.card) + '" stroke-width="1"') + r(29.4, 53.5, 5.2, 6.5, 1, WHITE) + r(30.4, 54.6, 3.2, 1.4, 0.5, o.card) : "");
    },
    jacket: function (o) {
      var col = o.color;
      return p(BODY, col) + p("M26 43L32 50L38 43Z", o.inner || "#2d2f3a") + p("M32 50V64", "none", ' stroke="' + shade(col, 0.35) + '" stroke-width="1"') +
        p("M22 43.5L28.5 47L26 52Z", shade(col, 0.2)) + p("M42 43.5L35.5 47L38 52Z", shade(col, 0.2)) +
        (o.card ? p("M27.5 44.5L30.5 54M36.5 44.5L33.5 54", "none", ' stroke="' + o.card + '" stroke-width="1"') + r(29.2, 53.5, 5.6, 7, 1, GOLD) + c(32, 56.5, 1.4, shade(GOLD, 0.3)) : "");
    },
    turtleneck: function (o) {
      return p(BODY, o.color) + r(26.5, 39.5, 11, 6, 3, shade(o.color, 0.25));
    },
    polo: function (o) {
      return p(BODY, o.color) + p("M27.5 43L32 47.5L36.5 43Z", o.skin[1]) + collar(shade(o.color, 0.15)) +
        r(31.2, 47.5, 1.6, 8, 0.6, shade(o.color, 0.15)) + c(32, 50, 0.6, WHITE) + c(32, 53, 0.6, WHITE) +
        (o.logo ? r(38, 50, 5, 3, 0.8, o.logo) : "");
    }
  };

  /* ---------- hair ---------- */
  var HAIR_BACK = {
    long: "M19.5 22C19.5 11 25 8 32 8S44.5 11 44.5 22V41Q32 45 19.5 41Z",
    bob: "M19.5 22C19.5 11 25 8 32 8S44.5 11 44.5 22V33Q41 35 38 33H26Q23 35 19.5 33Z"
  };
  var HAIR_FRONT = {
    short: "M20.5 23C20 13 25 9 32 9S44 13 43.5 23C42.5 18.5 40.5 16.5 38 15.5C34 17 27 17 23.5 16C22 18 21 20 20.5 23Z",
    quiff: "M20.5 23C20 12 24 7.5 31 7.5C37 7 44 10.5 43.5 23C42.5 18 41 16 38.5 15C35 16.5 29 16.5 25 15C23 17 21.5 19.5 20.5 23Z",
    bun: "M20.5 22C20.5 12 26 9.5 32 9.5S43.5 12 43.5 22C41 16.5 37 14.5 32 14.5S23 16.5 20.5 22Z",
    long: "M20.5 23C20.5 12 26 9.5 32 9.5S43.5 12 43.5 23C42 17 38 13.5 33 13.5C30 16 25 18.5 20.5 23Z",
    bob: "M20.5 23C20.5 12 26 9.5 32 9.5S43.5 12 43.5 23C41 18 37 15.5 32 15.5C28 15.5 23 18 20.5 23Z",
    receding: "M20.5 24C20.5 19 21 15.5 23 14C24 18 23 21 22.5 25Z M43.5 24C43.5 19 43 15.5 41 14C40 18 41 21 41.5 25Z"
  };

  function beard(col) {
    return p("M21.5 25C21.5 33 26 37 32 37S42.5 33 42.5 25C41 29 39 31 37 31C35 29.5 29 29.5 27 31C25 31 23 29 21.5 25Z", col);
  }
  function mustache(col) {
    return p("M27.5 30.2C29 28.6 31 28.8 32 29.6C33 28.8 35 28.6 36.5 30.2C35 31.2 33 31 32 30.6C31 31 29 31.2 27.5 30.2Z", col);
  }
  var GLASSES = '<g fill="none" stroke="#2b2b33" stroke-width="1.2"><rect x="23.8" y="21.6" width="6.8" height="4.6" rx="2"/><rect x="33.4" y="21.6" width="6.8" height="4.6" rx="2"/><path d="M30.6 23.6h2.8"/></g>';

  /* ---------- headwear ---------- */
  var HEAD = {
    peaked: function (o) {
      var col = o.color, band = o.band || INK;
      return p("M17.5 15.5C17.5 8 25 5.5 32 5.5S46.5 8 46.5 15.5C46.5 17 45 18 43 18H21C19 18 17.5 17 17.5 15.5Z", col) +
        r(20.5, 16, 23, 4, 1, band) + p("M20 19.5H44Q42 23.5 32 23.5T20 19.5Z", INK) +
        c(32, 12, 2.6, GOLD) + c(32, 12, 1.2, shade(GOLD, 0.35)) +
        (o.braid ? p("M21 20.6Q32 23 43 20.6", "none", ' stroke="' + GOLD + '" stroke-width="0.9"') : "");
    },
    hardhat: function (o) {
      return p("M20 21C20 12 25 8 32 8S44 12 44 21Z", o.color) + r(17.5, 19.5, 29, 3.2, 1.6, shade(o.color, 0.15)) +
        r(30.5, 8.2, 3, 12, 1.5, shade(o.color, 0.12));
    },
    cap: function (o) {
      return p("M20.5 20C20.5 11 26 8.5 32 8.5S43.5 11 43.5 20Z", o.color) + p("M19 19H45Q44 23 32 23T19 19Z", shade(o.color, 0.2)) +
        c(32, 9, 1.1, shade(o.color, 0.3)) + (o.logo ? r(29.5, 13, 5, 3, 0.8, o.logo) : "");
    },
    nurse: function () {
      return p("M23.5 14.5L25.8 8H38.2L40.5 14.5Z", WHITE) + r(31, 9.2, 2, 4.2, 0.4, "#e0475b") + r(29.9, 10.3, 4.2, 2, 0.4, "#e0475b");
    }
  };

  /* ---------- the people ---------- */
  var SPECS = {
    teacher:          { label: "أستاذ",                 skin: "m", hair: "bun", hc: "#3d2a22", glasses: 1, outfit: ["cardigan", { color: "#8c6cf2" }] },
    specialist:       { label: "أخصائي",                skin: "l", hair: "short", hc: "#5b3a29", outfit: ["shirt", { color: "#7cc4a8", pens: 1 }] },
    edu_assistant:    { label: "مساعد تربوي",           skin: "t", hijab: "#e0679b", outfit: ["cardigan", { color: "#f4b740", card: "#4a6fd8" }] },
    nurse:            { label: "ممرض/ة، تقني صحة",      skin: "l", hair: "bun", hc: "#5b3a29", head: ["nurse"], outfit: ["scrubs", { color: "#2fb5a8" }] },
    doctor:           { label: "طبيب عام",              skin: "m", hair: "short", hc: "#2b2b33", steth: 1, outfit: ["coat", { tie: "#4a6fd8" }] },
    doctor_spec:      { label: "طبيب/ة متخصص/ة",        skin: "l", hijab: "#4a6fd8", glasses: 1, steth: 1, outfit: ["coat", { inner: "#cfe0f7" }] },
    administrator:    { label: "متصرف",                 skin: "m", hair: "short", hc: "#2b2b33", mustache: 1, outfit: ["suit", { color: "#3b4a6b", tie: "#d64550" }] },
    writer:           { label: "محرر",                  skin: "l", hair: "long", hc: "#7a3b22", outfit: ["blazer", { color: "#e0679b" }] },
    admin_assistant:  { label: "مساعد إداري",           skin: "t", hair: "short", hc: "#2b2b33", outfit: ["shirt", { color: "#8fbaf0", tie: "#3b4a6b" }] },
    engineer:         { label: "مهندس دولة",            skin: "m", hair: "short", hc: "#3d2a22", beard: 1, head: ["hardhat", { color: "#f4b740" }], outfit: ["vest", {}] },
    architect:        { label: "مهندس معماري",          skin: "l", hair: "quiff", hc: "#3d2a22", glasses: 1, beard: 1, outfit: ["turtleneck", { color: "#2d2f3a" }] },
    technician:       { label: "تقني",                  skin: "d", hair: "short", hc: "#2b2b33", head: ["cap", { color: "#4a6fd8" }], outfit: ["overalls", { color: "#4a6fd8" }] },
    tech_assistant:   { label: "مساعد تقني",            skin: "m", hair: "short", hc: "#2b2b33", head: ["cap", { color: "#d64550" }], outfit: ["polo", { color: "#d64550" }] },
    police_guard:     { label: "حارس الأمن",            skin: "m", hair: "short", hc: "#2b2b33", mustache: 1, head: ["peaked", { color: "#24356e" }], outfit: ["uniform", { color: "#24356e", shirt: "#9fc3f2", badge: GOLD, name: 1 }] },
    police_inspector: { label: "مفتش شرطة",             skin: "t", hair: "short", hc: "#2b2b33", beard: 1, outfit: ["jacket", { color: "#5a3d2e", card: "#24356e" }] },
    peace_officer:    { label: "ضابط أمن",              skin: "l", hair: "short", hc: "#5b3a29", head: ["peaked", { color: "#24356e" }], outfit: ["uniform", { color: "#24356e", shirt: "#9fc3f2", epau: "#3a4f94", stripes: 1, badge: GOLD }] },
    police_officer:   { label: "ضابطة شرطة",            skin: "m", hair: "bun", hc: "#3d2a22", head: ["peaked", { color: "#24356e", braid: 1 }], outfit: ["uniform", { color: "#24356e", shirt: "#9fc3f2", epau: "#3a4f94", stripes: 1, badge: GOLD }] },
    commissaire:      { label: "عميد شرطة",             skin: "t", hair: "short", hc: "#2b2b33", mustache: 1, head: ["peaked", { color: "#24356e", band: GOLD, braid: 1 }], outfit: ["uniform", { color: "#24356e", shirt: WHITE, epau: GOLD, badge: GOLD }] },
    commissaire_p:    { label: "عميد شرطة ممتاز",       skin: "l", hair: "receding", hc: "#9aa0a6", beard: 1, bc: "#b9bec4", head: ["peaked", { color: "#1b2756", band: GOLD, braid: 1 }], outfit: ["uniform", { color: "#1b2756", shirt: WHITE, epau: GOLD, badge: GOLD, name: 1 }] },
    delegate:         { label: "منتدب قضائي",           skin: "m", hair: "short", hc: "#3d2a22", glasses: 1, outfit: ["robe", {}] },
    judicial_writer:  { label: "محررة قضائية",          skin: "l", hijab: "#6c5b9e", outfit: ["robe", {}] },
    greffier:         { label: "كاتب الضبط",            skin: "t", hair: "quiff", hc: "#2b2b33", outfit: ["robe", {}] },
    finance_admin:    { label: "متصرفة المالية",        skin: "l", hair: "bob", hc: "#2b2b33", outfit: ["blazer", { color: "#24356e", inner: "#f7e3a1" }] },
    finance_tech:     { label: "تقني المالية",          skin: "m", hair: "short", hc: "#5b3a29", glasses: 1, outfit: ["shirt", { color: WHITE, tie: "#f4b740", pens: 1 }] },
    finance_assistant:{ label: "مساعدة إدارية للمالية", skin: "m", hijab: "#2fb5a8", outfit: ["cardigan", { color: "#8c6cf2", card: "#2fb5a8" }] },
    customs_guard:    { label: "حارس الجمارك",          skin: "m", hair: "short", hc: "#2b2b33", mustache: 1, head: ["peaked", { color: "#4b5d3a" }], outfit: ["uniform", { color: "#5b6e45", shirt: "#d9d3b8", badge: GOLD, name: 1 }] },
    customs_agent:    { label: "عون تقني للجمارك",      skin: "d", hair: "short", hc: "#2b2b33", head: ["cap", { color: "#4b5d3a", logo: GOLD }], outfit: ["polo", { color: "#5b6e45", logo: GOLD }] },
    customs_officer:  { label: "ضابط/مفتش الجمارك",     skin: "l", hair: "short", hc: "#5b3a29", head: ["peaked", { color: "#4b5d3a", band: GOLD, braid: 1 }], outfit: ["uniform", { color: "#4b5d3a", shirt: "#d9d3b8", epau: GOLD, badge: GOLD }] },
    customs_inspector:{ label: "مفتشة الجمارك",         skin: "t", hair: "bun", hc: "#2b2b33", outfit: ["uniform", { color: "#4b5d3a", shirt: "#d9d3b8", epau: GOLD, stripes: 1, badge: GOLD }] }
  };

  function build(s) {
    var sk = SKIN[s.skin] || SKIN.m, out = [];
    var o = s.outfit[1] || {};
    o.skin = sk;
    // the head and everything on it sits a little lower than the drawing grid, for a short neck
    var head = [];
    if (!s.hijab && HAIR_BACK[s.hair]) out.push('<g transform="translate(0 3)">' + p(HAIR_BACK[s.hair], s.hc) + "</g>");
    if (!s.hijab) out.push(p(NECK, sk[1]));
    out.push(OUTFIT[s.outfit[0]](o));
    if (s.hijab) {
      // head scarf with a drape over the chest, then the face
      out.push(p("M14 31C14 13 22 7.5 32 7.5S50 13 50 31C50 38 48 43 46 46Q32 54 18 46C16 43 14 38 14 31Z", s.hijab));
      out.push(p("M18 46Q32 54 46 46", "none", ' stroke="' + shade(s.hijab, 0.2) + '" stroke-width="1"'));
      out.push('<ellipse cx="32" cy="26" rx="10.6" ry="12" fill="' + shade(s.hijab, 0.15) + '"/>');
      out.push('<ellipse cx="32" cy="26.4" rx="9.8" ry="11.3" fill="' + sk[0] + '"/>');
      if (s.glasses) out.push('<g transform="translate(0 3)">' + GLASSES + "</g>");
    } else {
      head.push(c(21, 25, 2.8, sk[1]) + c(43, 25, 2.8, sk[1]));
      head.push('<ellipse cx="32" cy="23" rx="11" ry="12" fill="' + sk[0] + '"/>');
      if (s.hair === "bun") head.push(c(32, 8.5, 4.6, s.hc));
      if (HAIR_FRONT[s.hair]) head.push(p(HAIR_FRONT[s.hair], s.hc));
      if (s.beard) head.push(beard(s.bc || s.hc));
      if (s.mustache) head.push(mustache(s.hc));
      if (s.glasses) head.push(GLASSES);
    }
    if (s.head) head.push(HEAD[s.head[0]](s.head[1] || {}));
    if (head.length) out.push('<g transform="translate(0 3)">' + head.join("") + "</g>");
    if (s.steth) {
      out.push(p("M25.5 43.5C23.5 52 29 55.5 32 55.5S40.5 52 38.5 43.5", "none", ' stroke="#47546b" stroke-width="1.6" stroke-linecap="round"'));
      out.push(c(32, 56.5, 2.2, "#9aa6b8") + c(32, 56.5, 1, "#47546b"));
    }
    return out.join("");
  }

  var cache = {};
  window.avatarSVG = function (key, title) {
    var s = SPECS[key];
    if (!s) return "";
    if (!cache[key]) cache[key] = build(s);
    return '<svg class="avatar" viewBox="0 0 64 64" role="img" aria-label="' + (title || s.label) + '" xmlns="http://www.w3.org/2000/svg">' + cache[key] + "</svg>";
  };
  window.AVATARS = Object.keys(SPECS).map(function (k) { return { key: k, label: SPECS[k].label }; });
})();
