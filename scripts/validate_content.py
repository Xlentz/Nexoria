#!/usr/bin/env python3
"""Validate Nexoria normalized content JSON. Requires: pip install jsonschema."""
import json, sys
from pathlib import Path
try:
    from jsonschema import Draft202012Validator, FormatChecker
except ImportError:
    sys.exit("Fehlende Abhängigkeit: pip install jsonschema")

SCHEMA_PATH = Path(__file__).with_name("content.schema.json")

def validate_record(record, validator):
    errors = sorted(validator.iter_errors(record), key=lambda e: list(map(str, e.absolute_path)))
    issues = [f"Schema {'.'.join(map(str, e.absolute_path)) or '<root>'}: {e.message}" for e in errors]
    if not isinstance(record, dict):
        return issues
    domain, category = record.get("domain"), record.get("categoryId", "")
    if isinstance(category, str) and domain and not category.startswith(domain + "."):
        issues.append("Semantik: categoryId-Präfix muss zum domain-Wert passen.")
    payload = record.get("payload", {})
    typ = record.get("contentType")
    if typ == "single-choice" and isinstance(payload, dict):
        ids = [x.get("id") for x in payload.get("options", []) if isinstance(x, dict)]
        if len(ids) != len(set(ids)): issues.append("Semantik: Options-IDs sind nicht eindeutig.")
        if payload.get("correctOptionIds", [None])[0] not in ids: issues.append("Semantik: richtige Options-ID existiert nicht.")
    if typ == "ordering" and isinstance(payload, dict):
        ids = [x.get("id") for x in payload.get("items", []) if isinstance(x, dict)]
        if len(ids) != len(set(ids)): issues.append("Semantik: Element-IDs sind nicht eindeutig.")
        if set(payload.get("correctOrderIds", [])) != set(ids): issues.append("Semantik: correctOrderIds muss jedes Element genau einmal enthalten.")
    if typ == "matching" and isinstance(payload, dict):
        left = [x.get("id") for x in payload.get("leftItems", []) if isinstance(x, dict)]
        right = [x.get("id") for x in payload.get("rightItems", []) if isinstance(x, dict)]
        if len(left) != len(set(left)) or len(right) != len(set(right)): issues.append("Semantik: IDs in Matching-Seiten müssen eindeutig sein.")
        pairs = payload.get("correctPairs", [])
        for i, pair in enumerate(pairs):
            if pair.get("leftId") not in left or pair.get("rightId") not in right:
                issues.append(f"Semantik: correctPairs[{i}] verweist auf unbekannte Element-ID.")
    age = record.get("ageRange", {})
    if isinstance(age, dict) and isinstance(age.get("min"), int) and isinstance(age.get("max"), int) and age["min"] > age["max"]:
        issues.append("Semantik: ageRange.min darf nicht größer als ageRange.max sein.")
    return issues

def main():
    if len(sys.argv) < 2:
        sys.exit("Aufruf: python validate_content.py <datei.json> [weitere.json ...]")
    schema = json.loads(SCHEMA_PATH.read_text(encoding="utf-8"))
    validator = Draft202012Validator(schema, format_checker=FormatChecker())
    failed = False
    seen = {}
    for filename in sys.argv[1:]:
        try:
            data = json.loads(Path(filename).read_text(encoding="utf-8"))
        except Exception as exc:
            print(f"FEHLER {filename}: JSON nicht lesbar: {exc}"); failed = True; continue
        records = data if isinstance(data, list) else [data]
        for i, record in enumerate(records):
            path = f"{filename}[{i}]" if isinstance(data, list) else filename
            issues = validate_record(record, validator)
            rid = record.get("id") if isinstance(record, dict) else None
            if rid:
                if rid in seen: issues.append(f"Duplikat-ID: bereits in {seen[rid]}")
                else: seen[rid] = path
            if issues:
                failed = True
                for issue in issues: print(f"FEHLER {path}: {issue}")
            else: print(f"OK {path}")
    if failed: sys.exit(1)
    print("Validierung erfolgreich.")

if __name__ == "__main__": main()
