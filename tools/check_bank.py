"""Check questions.json against the QCM bank (section 11 of knowledge/concours-maroc.md).

Run from the repo root:  python sites/concours-qcm/tools/check_bank.py
Fails if a question is malformed, or if its answer/source differ from the bank line with the same number.
Questions in questions.json that are not in the bank are reported (the site must only use the bank).
"""
import json
import re
import sys
from pathlib import Path

SITE = Path(__file__).resolve().parents[1]
REPO = SITE.parents[1]
BANK = REPO / "knowledge" / "concours-maroc.md"

text = BANK.read_text(encoding="utf-8")
section = text.split("## 11.", 1)[1].split("\n## ", 1)[0]
bank = {}
for m in re.finditer(r"^(\d+)\. .*?✅ ([a-z]) · (.+)$", section, re.M):
    bank[int(m.group(1))] = (m.group(2), m.group(3).strip())

data = json.loads((SITE / "questions.json").read_text(encoding="utf-8"))
errors = []
for q in data["questions"]:
    qid = q.get("id")
    for f in ("id", "topic", "question", "options", "answer", "explanation", "source"):
        if not q.get(f):
            errors.append(f"q{qid}: missing {f}")
    if q.get("answer") not in q.get("options", {}):
        errors.append(f"q{qid}: answer '{q.get('answer')}' not among options")
    for prefix in re.findall(r"\b[A-Z]+\d+\b", str(q.get("source", ""))):
        if prefix not in data["sources"]:
            errors.append(f"q{qid}: source tag '{prefix}' has no entry in sources")
    if qid not in bank:
        errors.append(f"q{qid}: not in the bank (section 11)")
    elif bank[qid] != (q["answer"], q["source"]):
        errors.append(f"q{qid}: bank says {bank[qid]}, json says {(q['answer'], q['source'])}")

domains = json.loads((SITE / "domains.json").read_text(encoding="utf-8"))
mapped = {t for d in domains["domains"] for t in d["topics"]}
for t in sorted({q["topic"] for q in data["questions"]} - mapped):
    errors.append(f"topic '{t}' is in no domain of domains.json (its questions would not show on any domain page)")
for d in domains["domains"]:
    for code in d["docs"]:
        if code not in domains["docs"]:
            errors.append(f"domain {d['id']}: doc '{code}' missing from docs in domains.json")

missing = sorted(set(bank) - {q["id"] for q in data["questions"]})
if missing:
    print(f"note: bank questions not yet in questions.json: {missing}")
print(f"bank: {len(bank)} questions, json: {len(data['questions'])} questions")
if errors:
    print("\n".join(errors))
    sys.exit(1)
print("OK")
