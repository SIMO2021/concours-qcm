# QCM concours — ecommaroc101

A static site for practising Moroccan public-sector recruitment concours. Arabic/Darija, right-to-left, mobile-first,
dark-purple design. No build step, no framework.

| Page | What it is |
|---|---|
| `skin.css` | The current look (black + lime, Space Grotesk / Inter with Readex Pro / IBM Plex Sans Arabic), loaded last on every page. Remove its `<link>` to go back to the violet theme |
| `index.html` | Landing: hero with a wall of big job icons + search, official-sources strip, **اختار المهنة ديالك** (one big icon card per sector → `specialties.html?s=<sector>`), library with tabs **المجالات / الامتحانات / الوثائق** |
| `domain.html?d=<id>` | One domain: QCM sets per topic (Learn), timed tests (quick 10 + full), docs (official texts + review sheet) |
| `specialties.html` | Main posts by sector (Education, Health incl. doctors, Administration, Engineering/technicians, Police, Justice clerks, Finance & customs; 39 posts) with the diploma each concours requires, filter "what diploma do you have?", source link per card. Data: `specialties.json` |
| `avatars.html` | Sheet of the 29 job avatars. They are drawn by `avatars.js` (original flat SVG, no image files); each post in `specialties.json` picks one with its `avatar` key |
| `quiz.html` | The quiz. Opened bare it shows its own chooser; from a domain it starts directly with `?d=&topic=&mode=learn\|test&count=` |

Data files (edit these, not the code):
- `questions.json` — the QCM bank (see "Add a question").
- `questions-it.json` — the Informatique bank: 177 original QCM in French (`"lang": "fr"`, shown left to right with A–D), 12 topics. Each one is tied to an official technical reference (RFC, ISO/UIT, the Python, Java, C, PostgreSQL, MDN, WHATWG and ECMAScript specs, OWASP, NIST, Scrum Guide, Git docs, Microsoft Support) or, for the two Moroccan laws, to cndp.ma and dgssi.gov.ma. It is built by `tools/build_it_bank.py` (run `python tools/build_it_bank.py questions-it.json`): add questions there, the script checks the Python answers and that every source exists, then rebuilds the file. waytolearnx.com was used only to see which topics IT QCMs cover: none of its questions are copied.
- `questions-police.json` — the الأمن الوطني bank: 41 QCM in Arabic, 4 topics (corps and grades, concours access, physical and medical conditions, training/promotion/allowances). Every answer comes from décret 2.19.429 (24 May 2019, BO 6781, the DGSN statute) and the `source` field names the article. Built by `tools/build_police_bank.py` (run `python tools/build_police_bank.py questions-police.json`). Practice sites such as dreamjob.ma were only looked at for which subjects come up: no question is copied.
- `questions-health.json` — the الصحة bank: 39 QCM in Arabic, 4 topics (the nurses and health technicians corps, nurse concours access, grades/promotion/allowances, doctors-pharmacists-dentists). Answers come from décret 2-17-535 (nurses and health technicians, ISPITS graduates, as amended up to décret 2.25.1065 of January 2026) and décret 2-99-651 (doctors, pharmacists, dentists); the `source` field names the article. Built by `tools/build_health_bank.py`.
- `questions-justice.json` — the العدل (كتابة الضبط) bank: 36 QCM in Arabic, 4 topics (cadres and grades, oath and duties, concours access, promotion and allowances). Answers come from décret 2-11-473 (greffe statute) as amended up to décret 2-24-955 (in force 1 January 2025); the `source` field names the article. Built by `tools/build_justice_bank.py`.
- `questions-communes.json` — the الجماعات الترابية bank (domain id `lo113`): 107 QCM in Arabic, 8 topics (principles, council and president, president's powers, sessions and quorum, resignation/dismissal/dissolution, competences/control/petitions, budget, cooperation/governance/audit). Answers come from loi organique 113.14 (dahir 1.15.85, BO 6380, consolidated text on adala.justice.gov.ma); the `source` field names the article. hazbane.asso-web.com was only used to see which subjects come up. Built by `tools/build_communes_bank.py`.
- `questions-fp.json` — the الوظيفة العمومية وامتحان الكفاءة المهنية bank (domain id `fp`, ids 6001+): 162 QCM in Arabic, 8 topics (the communal staff statute; status, rights and duties of the civil servant; marks, promotion and positions; leave; discipline and leaving the service; continuing training; the commune's action programme; simplification of procedures and digital administration). The topics follow the owner's Drive folder of exam-prep essays for communal staff, but every answer comes from the official text: dahir 1-58-008 as amended to 2024 (`S008`), décret 2-05-1366 (`D1366`), décret 2-16-301 (`D301`), loi 55.19 (`L5519`) and décret 2-77-738 on communal staff, consolidated to 1987 (`D738`, bdj.mmsp.gov.ma), with loi organique 113.14 (`LO113`) noted where it replaced parts of it. Built by `tools/build_fp_bank.py`.
- `it-icons.js` — original flat SVG icon for each Informatique, Police, Health, Justice, Communes (113.14) and Fonction publique (EAP) topic (drawn here, no logos or official emblems), shown on the topic cards.
- `domains.json` — the 12 domains (name, icon, colour theme, description, which `topics` they group, which `docs` they list). Docs with `"tech": true` are technical references: they show on the Informatique page only, not in the home stats or sources strip
  and the docs list (title + official URL from `source-skills/concours-notes/sources.md`; `secondary: true` = field advice, not law).
  The review sheet of a domain is built from the explanations of its questions, so it never says more than the bank.

Shared files: `theme.css` (colours, nav, cards, buttons), `pages.css` (landing + domain), `style.css` (quiz),
`site.js` (landing + domain), `app.js` (quiz). Fonts Cairo + El Messiri come from Google Fonts, with system fallbacks offline.

- **وضع التعلّم (Learn):** each answer is corrected at once, with a one-line explanation and the official source tag.
- **وضع الامتحان (Test):** timed (45 s per question, `SECONDS_PER_QUESTION` in `app.js` and `site.js`), random order,
  skipping allowed; score, mark /20 and full correction at the end. "راجع غير الغلطات" replays the missed ones in Learn mode.
- Every page shows the line saying that each concours's opening arrêté is the final word.

## Run locally

The page loads `questions.json` with `fetch`, so it needs a server (double-clicking `index.html` will not work):

```powershell
python -m http.server 8765 --bind 127.0.0.1 --directory sites/concours-qcm
```

Then open http://127.0.0.1:8765/ (after editing CSS/JS, hard-refresh: the browser caches them).

## Add a question

1. Add it to section 11 "QCM bank" of `knowledge/concours-maroc.md` first, with its source tag. Only bank questions go on the site.
2. Append an object to `questions` in `questions.json`, using the same number as `id`:
   `id, topic, question, options {a,b,c[,d]}, answer, explanation, source` (`original_en` = the bank line, for checking).
   A new `topic` string creates a new topic chip by itself; add it to a domain's `topics` in `domains.json` so it shows on the domain pages.
   A new source prefix needs an entry in `sources` (and in `docs` of `domains.json` to be listed as a document).
3. Check it:

```powershell
python sites/concours-qcm/tools/check_bank.py
```

It fails if a field is missing, the answer is not among the options, or the answer/source differ from the bank.
Malformed questions are also skipped by the page (warning in the browser console).

## Hosting

Not chosen yet: the owner decides where it is hosted and whether to buy a domain. Any static host works (all files are static).
