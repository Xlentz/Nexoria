#!/usr/bin/env python3
"""Nexoria batch QA gate: deterministic structural and answer-key checks.
Does not claim semantic fact-checking or live source verification.
"""
import json, re, sys, unicodedata
from pathlib import Path
from urllib.parse import urlparse

def norm(s, rules):
    v = s
    if "trim" in rules: v = v.strip()
    if "collapse-whitespace" in rules: v = re.sub(r"\s+", " ", v)
    if "case-insensitive" in rules: v = v.casefold()
    if "unicode-nfc" in rules: v = unicodedata.normalize("NFC", v)
    return v

def inspect(tasks):
    issues, warnings = [], []
    ids = set()
    for i, t in enumerate(tasks):
        label = f"{i+1}:{t.get('id','<ohne-id>')}"
        for field in ("id","categoryId","topicId","competenceId","prompt","explanation","learningObjective","difficulty","sources","payload"):
            if not t.get(field): issues.append(f"{label}: Pflichtfeld {field} fehlt/leer.")
        tid=t.get("id")
        if tid in ids: issues.append(f"{label}: doppelte ID.")
        ids.add(tid)
        if t.get("difficulty") not in {"easy","medium","hard"}: issues.append(f"{label}: ungültiger Schwierigkeitsgrad.")
        sources=t.get("sources") or []
        if not sources: issues.append(f"{label}: keine Quelle.")
        for src in sources:
            u=urlparse(src.get("url",""))
            if u.scheme != "https" or not u.netloc: issues.append(f"{label}: ungültige/unsichere Quellen-URL.")
            if not src.get("label") or not src.get("publisher") or not src.get("checkedAt"):
                warnings.append(f"{label}: Quellenmetadaten unvollständig.")
        p=t.get("payload") or {}
        if t.get("contentType")=="short-answer":
            expected=p.get("expectedAnswer","")
            accepted=p.get("acceptedAnswers",[])
            rules=p.get("normalization",[])
            if not expected or not accepted: issues.append(f"{label}: Kurzantwort ohne erwartete/akzeptierte Antwort.")
            elif norm(expected,rules) not in {norm(x,rules) for x in accepted}:
                issues.append(f"{label}: expectedAnswer fehlt in acceptedAnswers.")
            if len(accepted)>0 and len({norm(x,rules) for x in accepted}) != len(accepted):
                warnings.append(f"{label}: doppelte Antwortvarianten nach Normalisierung.")
            if not any(x in rules for x in ("trim","collapse-whitespace")):
                warnings.append(f"{label}: Normalisierung ohne trim/whitespace.")
            if len(expected.split()) > 2:
                issues.append(f"{label}: Kurzantwort erwartete Antwort überschreitet zwei Wörter.")
            if not t.get("explanation") or len(t["explanation"].split()) < 6:
                warnings.append(f"{label}: Erklärung möglicherweise zu knapp.")
        elif t.get("contentType")=="single-choice":
            opts=p.get("options",[])
            correct=p.get("correctOptionIds",[])
            texts=[o.get("text","") for o in opts]
            if len(opts)<3 or len(correct)!=1: issues.append(f"{label}: Single Choice benötigt mindestens 3 Optionen und genau 1 Lösung.")
            if len({x.strip().casefold() for x in texts}) != len(texts): issues.append(f"{label}: doppelte Antwortoptionen.")
            # Single-word answers are normal for names, places, units, numbers and terms.
            # Flag only isolated short options in strongly length-imbalanced option sets.
            lengths=[len(x.split()) for x in texts]
            short_count=sum(n < 2 for n in lengths)
            if short_count == 1 and lengths and max(lengths) >= 4 and max(lengths)-min(lengths) >= 3:
                warnings.append(f"{label}: einzelne Antwortoption deutlich kürzer als die übrigen – Plausibilität redaktionell prüfen.")
        elif t.get("contentType") not in {"ordering","matching"}:
            issues.append(f"{label}: unbekannter Aufgabentyp.")
        # Prompts can be questions or imperative exercise instructions. Check sentence
        # punctuation, not the presence of a question mark; quoted sentences may close
        # with a quotation mark after their punctuation.
        prompt=t.get("prompt","").strip()
        punctuation_checked=re.sub(r'[\"\'»”’“‟\)\]]+$', '', prompt).rstrip()
        if t.get("contentType") in {"single-choice","short-answer"} and punctuation_checked and punctuation_checked[-1] not in ".?!…":
            warnings.append(f"{label}: Prompt ohne abschließendes Satzzeichen – Form prüfen.")
        if len(t.get("prompt","").split()) > 28:
            warnings.append(f"{label}: lange Fragestellung – Lesbarkeit prüfen.")
        if len(t.get("explanation","").split()) < 8:
            warnings.append(f"{label}: Erklärung kurz; nennt sie die Lösung und begründet sie?")
    return issues,warnings

def main():
    if len(sys.argv)<2: raise SystemExit("Aufruf: python quality_gate.py tasks.json [report.json]")
    path=Path(sys.argv[1]); data=json.loads(path.read_text(encoding="utf-8"))
    tasks=data if isinstance(data,list) else [data]
    issues,warnings=inspect(tasks)
    report={"file":str(path),"taskCount":len(tasks),"uniqueIds":len({t.get("id") for t in tasks if isinstance(t,dict)}),
            "automatedGate":"BLOCKED" if issues else "PASS_WITH_EDITORIAL_REVIEW",
            "blockingIssues":issues,"warnings":warnings,
            "notAutomated":["Fachliche Richtigkeit jeder Aussage","ob jede Quelle genau die Aussage belegt","semantische Eindeutigkeit der Frage","didaktische Qualität und echte Schwierigkeit","Dubletten über andere Kategorien hinweg"],
            "releaseRule":"Automatisches PASS ersetzt keine redaktionelle Prüfung. Jede veröffentlichte Aufgabe muss im review-Feld die fünf Prüfungen der Claude-Redaktionsprüfung dokumentieren (siehe docs/REDAKTIONSPROZESS.md)."}
    out=Path(sys.argv[2]) if len(sys.argv)>2 else path.with_name("CONTENT-QA-REPORT.json")
    out.write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print(f"Aufgaben: {len(tasks)} | IDs: {report['uniqueIds']} | Blocker: {len(issues)} | Hinweise: {len(warnings)} | Gate: {report['automatedGate']}")
    if issues:
        for x in issues: print("BLOCK:",x)
        raise SystemExit(1)
if __name__=="__main__": main()
