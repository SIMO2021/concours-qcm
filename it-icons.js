/* Original flat icons for the Informatique, Police, Health, Justice, Communes (loi 113.14) and Fonction publique (EAP) topics (64x64, drawn here, no logos).
   window.topicIcon(topic) returns an <svg> string, or "" when the topic has no icon. */
(function () {
  "use strict";
  var INK = "#2b2350";

  // each icon sits on a white disc so it reads on any card colour
  function wrap(body, title) {
    return '<svg class="t-icon" viewBox="0 0 64 64" direction="ltr" role="img" aria-label="' + title + '" xmlns="http://www.w3.org/2000/svg">' +
      '<circle cx="32" cy="32" r="31" fill="#fff"/>' + body + "</svg>";
  }

  var ICONS = {
    // processor chip with 0/1
    "Informatique générale":
      '<g fill="#8c6cf2">' +
      [18, 26, 34, 42].map(function (p) {
        return '<rect x="' + p + '" y="11" width="4" height="7" rx="1.5"/><rect x="' + p + '" y="46" width="4" height="7" rx="1.5"/>' +
          '<rect x="11" y="' + p + '" width="7" height="4" rx="1.5"/><rect x="46" y="' + p + '" width="7" height="4" rx="1.5"/>';
      }).join("") + "</g>" +
      '<rect x="16" y="16" width="32" height="32" rx="6" fill="' + INK + '"/>' +
      '<rect x="21" y="21" width="22" height="22" rx="3" fill="#3d3470"/>' +
      '<text x="32" y="37" text-anchor="middle" font-family="Consolas,monospace" font-size="12" font-weight="700" fill="#ffd166">01</text>',

    // terminal window with a prompt
    "Systèmes & Linux":
      '<rect x="10" y="15" width="44" height="34" rx="6" fill="' + INK + '"/>' +
      '<rect x="10" y="15" width="44" height="8" rx="6" fill="#4a3f86"/><rect x="10" y="20" width="44" height="3" fill="#4a3f86"/>' +
      '<circle cx="16" cy="19" r="1.6" fill="#ff6b6b"/><circle cx="21" cy="19" r="1.6" fill="#ffd166"/><circle cx="26" cy="19" r="1.6" fill="#38d39f"/>' +
      '<path d="M17 29 l6 5 -6 5" fill="none" stroke="#38d39f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="27" y="38" width="11" height="3" rx="1.5" fill="#38d39f"/>',

    // network: one hub, four nodes
    "Réseaux":
      '<g stroke="#8c6cf2" stroke-width="3" stroke-linecap="round"><path d="M32 32 L17 18 M32 32 L47 18 M32 32 L17 46 M32 32 L47 46"/></g>' +
      '<circle cx="32" cy="32" r="8" fill="' + INK + '"/><circle cx="32" cy="32" r="3" fill="#ffd166"/>' +
      '<g fill="#5b8def"><circle cx="17" cy="18" r="5.5"/><circle cx="47" cy="18" r="5.5"/><circle cx="17" cy="46" r="5.5"/><circle cx="47" cy="46" r="5.5"/></g>',

    // database cylinder
    "Bases de données & SQL":
      '<path d="M16 18 v28 c0 4 7 7 16 7 s16 -3 16 -7 v-28" fill="#5b8def"/>' +
      '<path d="M16 27 c0 4 7 7 16 7 s16 -3 16 -7 M16 36 c0 4 7 7 16 7 s16 -3 16 -7" fill="none" stroke="#fff" stroke-width="2.4"/>' +
      '<ellipse cx="32" cy="18" rx="16" ry="7" fill="#8fb3ff"/><ellipse cx="32" cy="18" rx="10" ry="3.6" fill="#5b8def" opacity=".45"/>',

    // flowchart: start box, decision, two outcomes
    "Algorithmique":
      '<g stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"><path d="M32 18 v6 M24 38 h-7 v6 M40 38 h7 v6"/></g>' +
      '<rect x="22" y="9" width="20" height="9" rx="4.5" fill="#38d39f"/>' +
      '<path d="M32 24 L42 31 L32 38 L22 31 Z" fill="#ffb84d"/>' +
      '<rect x="11" y="44" width="13" height="9" rx="2" fill="#8c6cf2"/><rect x="40" y="44" width="13" height="9" rx="2" fill="#8c6cf2"/>',

    // source page with {C}
    "Langage C":
      '<path d="M18 9 h20 l10 10 v36 a3 3 0 0 1 -3 3 h-27 a3 3 0 0 1 -3 -3 v-43 a3 3 0 0 1 3 -3 z" fill="#5b8def"/>' +
      '<path d="M38 9 v8 a2 2 0 0 0 2 2 h8 z" fill="#8fb3ff"/>' +
      '<text x="32" y="44" text-anchor="middle" font-family="Consolas,monospace" font-size="17" font-weight="700" fill="#fff">{C}</text>',

    // UML class box (name / attributes / methods)
    "Java & POO":
      '<rect x="13" y="12" width="38" height="40" rx="4" fill="#fff" stroke="' + INK + '" stroke-width="2.6"/>' +
      '<rect x="13" y="12" width="38" height="11" rx="4" fill="#ff8a5c"/><rect x="13" y="19" width="38" height="4" fill="#ff8a5c"/>' +
      '<path d="M13 23 h38 M13 36 h38" stroke="' + INK + '" stroke-width="2.6"/>' +
      '<g fill="#8c6cf2"><rect x="18" y="27" width="20" height="3" rx="1.5"/><rect x="18" y="31" width="13" height="2.6" rx="1.3" opacity=".6"/>' +
      '<rect x="18" y="40" width="24" height="3" rx="1.5"/><rect x="18" y="45" width="16" height="2.6" rx="1.3" opacity=".6"/></g>',

    // interactive prompt >>> with two code lines
    "Python":
      '<rect x="10" y="14" width="44" height="36" rx="7" fill="#3a6fd1"/>' +
      '<rect x="10" y="40" width="44" height="10" rx="0" fill="#ffd34d"/><path d="M10 40 h44 v3 a7 7 0 0 1 -7 7 h-30 a7 7 0 0 1 -7 -7 z" fill="#ffd34d"/>' +
      '<text x="15" y="31" font-family="Consolas,monospace" font-size="12" font-weight="700" fill="#ffd34d">&gt;&gt;&gt;</text>' +
      '<rect x="40" y="23" width="9" height="3" rx="1.5" fill="#fff"/><rect x="16" y="44" width="20" height="3" rx="1.5" fill="#3a6fd1"/>',

    // browser window with </>
    "Web : HTML, CSS, JS":
      '<rect x="9" y="13" width="46" height="38" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="2.6"/>' +
      '<path d="M9 23 h46" stroke="' + INK + '" stroke-width="2.6"/>' +
      '<circle cx="15" cy="18" r="1.7" fill="#ff6b6b"/><circle cx="20" cy="18" r="1.7" fill="#ffd166"/><circle cx="25" cy="18" r="1.7" fill="#38d39f"/>' +
      '<g fill="none" stroke="#ff8a5c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M24 31 l-6 6 6 6 M40 31 l6 6 -6 6"/><path d="M35 29 l-6 16" stroke="#8c6cf2"/></g>',

    // shield with a keyhole
    "Sécurité informatique":
      '<path d="M32 8 L50 15 v14 c0 12 -8 21 -18 26 c-10 -5 -18 -14 -18 -26 v-14 z" fill="#38d39f"/>' +
      '<path d="M32 8 L50 15 v14 c0 12 -8 21 -18 26 z" fill="#22b585"/>' +
      '<circle cx="32" cy="28" r="5" fill="#fff"/><path d="M29.5 31 h5 l1.5 11 h-8 z" fill="#fff"/>',

    // branch graph (main line + a feature branch merging back)
    "Génie logiciel & Git":
      '<g fill="none" stroke-width="3.2" stroke-linecap="round"><path d="M20 12 v40" stroke="#8c6cf2"/>' +
      '<path d="M20 20 c0 8 22 4 22 14 v4 c0 8 -22 4 -22 12" stroke="#ff8a5c"/></g>' +
      '<g fill="#fff" stroke-width="3"><circle cx="20" cy="14" r="4.5" stroke="#8c6cf2"/><circle cx="20" cy="50" r="4.5" stroke="#8c6cf2"/>' +
      '<circle cx="42" cy="34" r="4.5" stroke="#ff8a5c"/></g>',

    // spreadsheet grid with a bar chart
    "Bureautique (Excel)":
      '<rect x="10" y="12" width="44" height="40" rx="5" fill="#fff" stroke="#1f9d61" stroke-width="2.6"/>' +
      '<rect x="10" y="12" width="44" height="9" rx="5" fill="#1f9d61"/><rect x="10" y="17" width="44" height="4" fill="#1f9d61"/>' +
      '<path d="M24 21 v31 M10 31 h14 M10 41 h14" stroke="#9fd8bb" stroke-width="2"/>' +
      '<g fill="#38d39f"><rect x="29" y="38" width="5" height="10" rx="1"/><rect x="37" y="31" width="5" height="17" rx="1"/><rect x="45" y="26" width="5" height="22" rx="1"/></g>',

    /* --- Police (الأمن الوطني) topics: generic shapes, no emblem or insignia copied --- */
    // shoulder board with three rank chevrons and a star
    "أسلاك ودرجات الشرطة":
      '<rect x="17" y="9" width="30" height="46" rx="8" fill="#1d3557"/>' +
      '<g fill="none" stroke="#ffd166" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M23 32 l9 -6 9 6"/><path d="M23 40 l9 -6 9 6"/><path d="M23 48 l9 -6 9 6"/></g>' +
      '<path d="M32 12.5 l2 4.2 4.6 .5 -3.4 3.1 1 4.5 -4.2 -2.4 -4.2 2.4 1 -4.5 -3.4 -3.1 4.6 -.5z" fill="#ffd166"/>',

    // application clipboard with a tick
    "ولوج مباريات الشرطة":
      '<rect x="14" y="12" width="36" height="44" rx="5" fill="#1d3557"/>' +
      '<rect x="18" y="17" width="28" height="35" rx="3" fill="#fff"/>' +
      '<rect x="25" y="8" width="14" height="8" rx="3" fill="#8c6cf2"/>' +
      '<g stroke="#c9d3e3" stroke-width="2.4" stroke-linecap="round"><path d="M22 25 h20"/><path d="M22 31 h14"/></g>' +
      '<circle cx="38" cy="43" r="7" fill="#38d39f"/><path d="M34.5 43 l2.5 2.6 4.5 -5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',

    // eye test (sight) next to a height ruler
    "الشروط البدنية والصحية":
      '<rect x="44" y="10" width="10" height="44" rx="3" fill="#ffd166"/>' +
      '<g stroke="#1d3557" stroke-width="2"><path d="M44 16 h5"/><path d="M44 22 h3"/><path d="M44 28 h5"/><path d="M44 34 h3"/><path d="M44 40 h5"/><path d="M44 46 h3"/></g>' +
      '<path d="M8 32 c8 -12 26 -12 33 0 c-7 12 -25 12 -33 0z" fill="#fff" stroke="#1d3557" stroke-width="3"/>' +
      '<circle cx="24.5" cy="32" r="7" fill="#4a90d9"/><circle cx="24.5" cy="32" r="3.2" fill="#1d3557"/><circle cx="26.3" cy="30.2" r="1.3" fill="#fff"/>',

    // stairs with an arrow going up (training and promotion)
    "التكوين والترقي والتعويضات":
      '<path d="M10 52 h12 v-10 h11 v-10 h11 v-10 h10 v30z" fill="#1d3557"/>' +
      '<path d="M14 40 L40 16" fill="none" stroke="#38d39f" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M31 14 h11 v11" fill="none" stroke="#38d39f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',

    /* --- Health (الصحة) topics: teal/green crosses only (the red cross on white is a protected emblem) --- */
    // nurse cap with a teal plus
    "هيئة الممرضين وتقنيي الصحة":
      '<path d="M12 40 c0 -14 8 -24 20 -24 s20 10 20 24 z" fill="#fff" stroke="#1f6f78" stroke-width="3"/>' +
      '<rect x="10" y="40" width="44" height="9" rx="4" fill="#1f6f78"/>' +
      '<path d="M32 21 v15 M24.5 28.5 h15" stroke="#2ec4b6" stroke-width="5" stroke-linecap="round"/>',

    // graduation cap with a small plus (ISPITS diploma, concours)
    "ولوج مباريات الممرضين":
      '<path d="M6 26 l26 -12 26 12 -26 12z" fill="#1f6f78"/>' +
      '<path d="M18 32 v10 c0 5 28 5 28 0 v-10 l-14 6z" fill="#2b2350"/>' +
      '<path d="M54 27 v13" stroke="#ffd166" stroke-width="2.6" stroke-linecap="round"/><circle cx="54" cy="42" r="3" fill="#ffd166"/>' +
      '<path d="M32 19 v8 M28 23 h8" stroke="#2ec4b6" stroke-width="3" stroke-linecap="round"/>',

    // steps rising to a coin (grades, promotion, allowances)
    "الدرجات والترقي والتعويضات":
      '<path d="M8 54 h14 v-10 h12 v-10 h12 v-8 h10 v28z" fill="#1f6f78"/>' +
      '<circle cx="22" cy="24" r="11" fill="#ffd166" stroke="#e0a800" stroke-width="2.5"/>' +
      '<text x="22" y="28" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" font-weight="700" fill="#8a6200">DH</text>',

    // stethoscope
    "الأطباء والصيادلة وجراحو الأسنان":
      '<g fill="none" stroke="#2b2350" stroke-width="3.4" stroke-linecap="round">' +
      '<path d="M18 12 v14 c0 8 16 8 16 0 v-14"/><path d="M26 34 v6 c0 9 18 9 18 0 v-6"/></g>' +
      '<circle cx="18" cy="12" r="2.6" fill="#2b2350"/><circle cx="34" cy="12" r="2.6" fill="#2b2350"/>' +
      '<circle cx="44" cy="30" r="6.5" fill="#2ec4b6" stroke="#1f6f78" stroke-width="2.6"/><circle cx="44" cy="30" r="2.4" fill="#fff"/>',

    /* --- Justice / greffe (كتابة الضبط) topics --- */
    // court building with columns
    "أطر ودرجات كتابة الضبط":
      '<path d="M10 24 L32 11 54 24z" fill="#7a4e1d"/>' +
      '<rect x="12" y="24" width="40" height="4" fill="#a8742f"/>' +
      '<g fill="#d9a441"><rect x="16" y="29" width="5" height="18"/><rect x="25" y="29" width="5" height="18"/><rect x="34" y="29" width="5" height="18"/><rect x="43" y="29" width="5" height="18"/></g>' +
      '<rect x="10" y="47" width="44" height="6" rx="1.5" fill="#7a4e1d"/>',

    // scales of justice
    "اليمين والواجبات":
      '<g stroke="#2b2350" stroke-width="3" stroke-linecap="round" fill="none"><path d="M32 12 v36"/><path d="M14 20 h36"/>' +
      '<path d="M18 20 l-7 15 M18 20 l7 15"/><path d="M46 20 l-7 15 M46 20 l7 15"/></g>' +
      '<path d="M9 35 h18 a9 6 0 0 1 -18 0z" fill="#d9a441"/><path d="M37 35 h18 a9 6 0 0 1 -18 0z" fill="#d9a441"/>' +
      '<rect x="22" y="48" width="20" height="5" rx="2" fill="#2b2350"/><circle cx="32" cy="12" r="3" fill="#d9a441"/>',

    // case folder with a stamp
    "ولوج مباريات كتابة الضبط":
      '<path d="M10 20 h16 l4 5 h24 v27 h-44z" fill="#d9a441"/>' +
      '<rect x="10" y="27" width="44" height="25" rx="3" fill="#f2c46d"/>' +
      '<g stroke="#a8742f" stroke-width="2.4" stroke-linecap="round"><path d="M16 34 h18"/><path d="M16 40 h12"/></g>' +
      '<circle cx="43" cy="42" r="7" fill="none" stroke="#c0392b" stroke-width="2.6"/><path d="M39.5 42 l2.5 2.5 4.5 -5" fill="none" stroke="#c0392b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',

    // rising bars with an arrow (promotion and allowances)
    "الترقي والتعويضات في كتابة الضبط":
      '<g fill="#7a4e1d"><rect x="12" y="40" width="9" height="12" rx="1.5"/><rect x="25" y="32" width="9" height="20" rx="1.5"/><rect x="38" y="24" width="9" height="28" rx="1.5"/></g>' +
      '<path d="M12 30 L38 12" fill="none" stroke="#38d39f" stroke-width="3.6" stroke-linecap="round"/>' +
      '<path d="M30 11 h9 v9" fill="none" stroke="#38d39f" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>',

    /* --- Communes / loi organique 113.14 topics --- */
    // town hall with a clock and an arched door
    "الجماعة ومبادئ تدبيرها":
      '<rect x="12" y="26" width="40" height="26" rx="2" fill="#9b8cff"/>' +
      '<path d="M8 27 L32 12 56 27z" fill="#5b4bc4"/>' +
      '<circle cx="32" cy="22" r="4.5" fill="#fff"/><path d="M32 19.5 v2.8 l2 1.4" fill="none" stroke="#5b4bc4" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M27 52 v-10 a5 5 0 0 1 10 0 v10z" fill="#3a2f8a"/>' +
      '<g fill="#e9e5ff"><rect x="16" y="33" width="6" height="7" rx="1"/><rect x="42" y="33" width="6" height="7" rx="1"/></g>',

    // council table with members around it
    "مجلس الجماعة ورئيسه":
      '<rect x="14" y="30" width="36" height="9" rx="4.5" fill="#5b4bc4"/>' +
      '<g fill="#9b8cff"><circle cx="20" cy="22" r="4.5"/><circle cx="44" cy="22" r="4.5"/><circle cx="20" cy="47" r="4.5"/><circle cx="32" cy="47" r="4.5"/><circle cx="44" cy="47" r="4.5"/></g>' +
      '<circle cx="32" cy="19" r="5.5" fill="#f2c46d"/><path d="M28 12 l2 2.5 2 -3 2 3 2 -2.5 v4 h-8z" fill="#d9a441"/>',

    // calendar with three session months marked
    "دورات المجلس والمداولات":
      '<rect x="11" y="15" width="42" height="37" rx="4" fill="#fff" stroke="#5b4bc4" stroke-width="3"/>' +
      '<rect x="11" y="15" width="42" height="9" rx="3" fill="#5b4bc4"/>' +
      '<g stroke="#3a2f8a" stroke-width="3" stroke-linecap="round"><path d="M21 11 v8"/><path d="M43 11 v8"/></g>' +
      '<g fill="#d8d3f5"><rect x="16" y="29" width="7" height="6" rx="1"/><rect x="28" y="29" width="7" height="6" rx="1"/><rect x="40" y="29" width="7" height="6" rx="1"/><rect x="16" y="40" width="7" height="6" rx="1"/><rect x="28" y="40" width="7" height="6" rx="1"/><rect x="40" y="40" width="7" height="6" rx="1"/></g>' +
      '<g fill="#38d39f"><rect x="16" y="29" width="7" height="6" rx="1"/><rect x="40" y="29" width="7" height="6" rx="1"/><rect x="28" y="40" width="7" height="6" rx="1"/></g>',

    // petition sheet with signature lines and a pen
    "الاختصاصات والرقابة والعرائض":
      '<rect x="13" y="10" width="30" height="42" rx="3" fill="#fff" stroke="#5b4bc4" stroke-width="3"/>' +
      '<g stroke="#9b8cff" stroke-width="2.4" stroke-linecap="round"><path d="M19 19 h18"/><path d="M19 25 h14"/></g>' +
      '<g fill="none" stroke="#3a2f8a" stroke-width="2" stroke-linecap="round"><path d="M19 34 c2 -3 4 3 6 0 s3 -2 5 0"/><path d="M19 42 c2 -3 4 3 6 0 s3 -2 5 0"/></g>' +
      '<path d="M50 22 l4 4 -14 14 -6 2 2 -6z" fill="#f2c46d" stroke="#a8742f" stroke-width="1.6" stroke-linejoin="round"/>',

    // two-part budget sheet with a coin
    "ميزانية الجماعة":
      '<rect x="10" y="14" width="34" height="38" rx="3" fill="#fff" stroke="#5b4bc4" stroke-width="3"/>' +
      '<path d="M27 16 v34" stroke="#9b8cff" stroke-width="2.4"/>' +
      '<g stroke="#9b8cff" stroke-width="2.4" stroke-linecap="round"><path d="M15 23 h8 M15 30 h8 M15 37 h8 M31 23 h8 M31 30 h8"/></g>' +
      '<circle cx="45" cy="42" r="11" fill="#f2c46d" stroke="#a8742f" stroke-width="2.6"/>' +
      '<text x="45" y="46.5" text-anchor="middle" font-family="Arial,sans-serif" font-size="11" font-weight="700" fill="#7a4e1d">DH</text>',

    // official desk: a person behind a desk with a rubber stamp
    "صلاحيات رئيس مجلس الجماعة":
      '<circle cx="26" cy="19" r="7" fill="#9b8cff"/>' +
      '<path d="M13 40 c0 -10 6 -14 13 -14 s13 4 13 14z" fill="#5b4bc4"/>' +
      '<rect x="8" y="38" width="48" height="6" rx="2" fill="#3a2f8a"/><rect x="12" y="44" width="5" height="9" fill="#3a2f8a"/><rect x="47" y="44" width="5" height="9" fill="#3a2f8a"/>' +
      '<rect x="43" y="22" width="6" height="9" rx="2" fill="#a8742f"/><rect x="38" y="31" width="16" height="6" rx="2" fill="#f2c46d"/>',

    // door with an exit arrow (resignation, dismissal, dissolution)
    "الاستقالة والعزل وحل المجلس":
      '<rect x="12" y="10" width="26" height="44" rx="2" fill="#5b4bc4"/>' +
      '<path d="M16 14 h18 v40 l-18 -4z" fill="#9b8cff"/><circle cx="30" cy="34" r="2" fill="#3a2f8a"/>' +
      '<path d="M38 32 h16" stroke="#e85d75" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M48 25 l7 7 -7 7" fill="none" stroke="#e85d75" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',

    // two linked buildings under a magnifying glass (cooperation and audit)
    "التعاون والحكامة والتدقيق":
      '<rect x="8" y="24" width="16" height="22" rx="2" fill="#9b8cff"/><rect x="30" y="18" width="16" height="28" rx="2" fill="#5b4bc4"/>' +
      '<path d="M24 34 h6" stroke="#3a2f8a" stroke-width="3" stroke-linecap="round"/>' +
      '<g fill="#e9e5ff"><rect x="12" y="29" width="3" height="4"/><rect x="17" y="29" width="3" height="4"/><rect x="34" y="23" width="3" height="4"/><rect x="39" y="23" width="3" height="4"/></g>' +
      '<circle cx="44" cy="40" r="9" fill="#ffffff" fill-opacity="0.55" stroke="#2b2350" stroke-width="3.2"/>' +
      '<path d="M50.5 46.5 l6 6" stroke="#2b2350" stroke-width="4" stroke-linecap="round"/>',

    /* --- Fonction publique / examen d'aptitude professionnelle topics --- */
    "النظام الأساسي لموظفي الجماعات":
      '<rect x="8" y="26" width="34" height="28" rx="2" fill="#7c5cff"/><path d="M6 27 L25 14 L44 27z" fill="#4b32c3"/>' +
      '<g fill="#e9e5ff"><rect x="13" y="32" width="5" height="16"/><rect x="22.5" y="32" width="5" height="16"/><rect x="32" y="32" width="5" height="16"/></g>' +
      '<rect x="36" y="30" width="22" height="26" rx="3" fill="#ffffff" stroke="#2b2350" stroke-width="2.5"/>' +
      '<circle cx="47" cy="38" r="4" fill="#f2d4b6"/><path d="M40 50 q7-8 14 0z" fill="#ffd24d"/>',
    "صفة الموظف وحقوقه وواجباته":
      '<rect x="10" y="14" width="44" height="36" rx="5" fill="#7c5cff"/><rect x="10" y="14" width="44" height="9" rx="4" fill="#4b32c3"/>' +
      '<rect x="27" y="9" width="10" height="9" rx="2" fill="#2b2350"/>' +
      '<circle cx="23" cy="33" r="5.5" fill="#f2d4b6"/><path d="M14 46 q9-10 18 0z" fill="#ffd24d"/>' +
      '<g fill="#e9e5ff"><rect x="35" y="29" width="14" height="3" rx="1.5"/><rect x="35" y="35" width="11" height="3" rx="1.5"/><rect x="35" y="41" width="13" height="3" rx="1.5"/></g>',
    "النقط والترقية والوضعيات":
      '<path d="M8 52 h14 v-10 h12 v-10 h12 v-10 h10 v30z" fill="#7c5cff"/><path d="M8 52 h48" stroke="#2b2350" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M14 38 L40 14" stroke="#ffb020" stroke-width="4" stroke-linecap="round"/><path d="M30 13 h11 v11" fill="none" stroke="#ffb020" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="50" cy="16" r="5" fill="#ffd24d" stroke="#2b2350" stroke-width="2"/>',
    "رخص الموظف":
      '<rect x="10" y="22" width="44" height="30" rx="5" fill="#7c5cff"/><path d="M24 22 v-6 a3 3 0 0 1 3-3 h10 a3 3 0 0 1 3 3 v6" fill="none" stroke="#2b2350" stroke-width="3.5"/>' +
      '<rect x="10" y="33" width="44" height="5" fill="#4b32c3"/><rect x="28" y="31" width="8" height="9" rx="2" fill="#ffd24d"/>' +
      '<circle cx="50" cy="14" r="6" fill="#ffb020"/><g stroke="#ffb020" stroke-width="2" stroke-linecap="round"><path d="M50 4 v2"/><path d="M58 14 h2"/><path d="M56 7 l1.5-1.5"/></g>',
    "التأديب والخروج من العمل":
      '<rect x="12" y="10" width="32" height="42" rx="4" fill="#e9e5ff" stroke="#4b32c3" stroke-width="3"/>' +
      '<g fill="#9b8cff"><rect x="18" y="18" width="20" height="3" rx="1.5"/><rect x="18" y="25" width="16" height="3" rx="1.5"/><rect x="18" y="32" width="18" height="3" rx="1.5"/></g>' +
      '<path d="M44 28 L58 52 H30z" fill="#ff5a5a" stroke="#2b2350" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M44 36 v8" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/><circle cx="44" cy="48" r="2" fill="#ffffff"/>',
    "التكوين المستمر":
      '<path d="M8 40 q12-6 24 0 q12-6 24 0 v12 q-12-6-24 0 q-12-6-24 0z" fill="#9b8cff"/><path d="M32 40 v12" stroke="#4b32c3" stroke-width="2.5"/>' +
      '<path d="M32 10 L56 20 L32 30 L8 20z" fill="#2b2350"/><path d="M18 24 v8 q14 7 28 0 v-8" fill="#4b32c3"/>' +
      '<path d="M54 21 v11" stroke="#ffd24d" stroke-width="2.5" stroke-linecap="round"/><circle cx="54" cy="34" r="3" fill="#ffd24d"/>',
    "برنامج عمل الجماعة":
      '<rect x="12" y="12" width="40" height="44" rx="5" fill="#7c5cff"/><rect x="24" y="8" width="16" height="9" rx="3" fill="#2b2350"/>' +
      '<rect x="17" y="20" width="30" height="31" rx="3" fill="#ffffff"/>' +
      '<g stroke="#2fb67a" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M20 27 l2.5 2.5 4.5-5"/><path d="M20 37 l2.5 2.5 4.5-5"/></g>' +
      '<g fill="#9b8cff"><rect x="30" y="25" width="13" height="3" rx="1.5"/><rect x="30" y="35" width="10" height="3" rx="1.5"/></g>' +
      '<g fill="#ffb020"><rect x="21" y="45" width="4" height="4"/><rect x="27" y="42" width="4" height="7"/><rect x="33" y="44" width="4" height="5"/><rect x="39" y="40" width="4" height="9"/></g>',
    "تبسيط المساطر والإدارة الرقمية":
      '<rect x="18" y="6" width="28" height="52" rx="6" fill="#2b2350"/><rect x="21" y="12" width="22" height="38" rx="2" fill="#e9e5ff"/>' +
      '<circle cx="32" cy="54" r="2" fill="#9b8cff"/>' +
      '<g fill="#9b8cff"><rect x="24" y="16" width="16" height="4" rx="2"/><rect x="24" y="23" width="12" height="4" rx="2"/></g>' +
      '<circle cx="32" cy="39" r="7" fill="#2fb67a"/><path d="M28.5 39 l2.5 2.5 4.5-5" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M6 30 h9 M11 26 l4 4 -4 4" fill="none" stroke="#ffb020" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
  };

  window.topicIcon = function (topic) {
    return ICONS[topic] ? wrap(ICONS[topic], topic) : "";
  };
})();
