#!/usr/bin/env python3
"""Nexoria Content 1.0 validator. Install: python -m pip install jsonschema"""
import json, sys
from pathlib import Path
try:
    from jsonschema import Draft202012Validator, FormatChecker
except ImportError:
    raise SystemExit("Fehlende Abhängigkeit: python -m pip install jsonschema")
BASE = Path(__file__).resolve().parents[1]
SCHEMA_PATHS = {
    "1.3": BASE / "schemas/content.schema.json",
    "1.4": BASE / "schemas/content-1.4.schema.json",
    "1.5": BASE / "schemas/content-1.5.schema.json",
}
REGISTRY_PATH = BASE / "public/content/registry/category-registry.json"

def load_json(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))

def validate_record(record, validators, categories):
    if not isinstance(record, dict):
        return ["Datensatz muss ein JSON-Objekt sein."]
    schema_version = record.get("schemaVersion")
    validator = validators.get(schema_version) if isinstance(validators, dict) else validators
    if validator is None:
        return [f"Nicht unterstützte schemaVersion: {schema_version!r}."]
    errors = sorted(validator.iter_errors(record), key=lambda e: list(map(str, e.absolute_path)))
    issues = [f"Schema {'.'.join(map(str, e.absolute_path)) or '<root>'}: {e.message}" for e in errors]
    age_range = record.get("ageRange")
    if age_range is not None and age_range.get("min", 0) > age_range.get("max", 0):
        issues.append("ageRange.min darf nicht größer als ageRange.max sein.")
    domain, category_id = record.get("domain"), record.get("categoryId")
    category = categories.get(category_id)
    if category is None:
        issues.append(f"Unbekannte Kategorie: {category_id!r}.")
    elif category["domain"] != domain:
        issues.append("Kategorie-Domain passt nicht zum domain-Feld.")
    elif not category.get("active", False):
        issues.append("Kategorie ist nicht aktiv.")
    if record.get("status") == "published":
        checks = (record.get("review") or {}).get("checks", {})
        keys = ("factual","didactic","answerLogic","duplicates","technical")
        if any(checks.get(k) is not True for k in keys):
            issues.append("Veröffentlichung blockiert: nicht alle Prüfungen sind ausdrücklich bestanden.")
    payload, typ = record.get("payload"), record.get("contentType")
    if not isinstance(payload, dict):
        return issues
    if typ == "single-choice":
        options = payload.get("options", [])
        ids = [x.get("id") for x in options if isinstance(x, dict)]
        if len(ids) != len(set(ids)):
            issues.append("Options-IDs sind nicht eindeutig.")
        correct = payload.get("correctOptionIds", [])
        if len(correct) != 1 or (correct and correct[0] not in ids):
            issues.append("Single Choice benötigt genau eine existierende richtige Options-ID.")
    elif typ == "ordering":
        items = payload.get("items", [])
        ids = [x.get("id") for x in items if isinstance(x, dict)]
        correct = payload.get("correctOrderIds", [])
        if len(ids) != len(set(ids)):
            issues.append("Sortier-Element-IDs sind nicht eindeutig.")
        if len(correct) != len(set(correct)) or set(correct) != set(ids):
            issues.append("correctOrderIds muss jedes Element genau einmal enthalten.")
    elif typ == "matching":
        left = [x.get("id") for x in payload.get("leftItems", []) if isinstance(x, dict)]
        right = [x.get("id") for x in payload.get("rightItems", []) if isinstance(x, dict)]
        if len(left) != len(set(left)) or len(right) != len(set(right)):
            issues.append("Matching-Element-IDs müssen je Seite eindeutig sein.")
        pairs = payload.get("correctPairs", [])
        left_refs, right_refs = [], []
        for i, pair in enumerate(pairs):
            lid, rid = pair.get("leftId"), pair.get("rightId")
            if lid not in left or rid not in right:
                issues.append(f"correctPairs[{i}] verweist auf unbekannte Element-ID.")
            left_refs.append(lid); right_refs.append(rid)
        if len(left_refs) != len(set(left_refs)) or len(right_refs) != len(set(right_refs)):
            issues.append("Pilot-Matching ist 1:1: jede Seite darf höchstens einmal zugeordnet sein.")
        if set(left_refs) != set(left) or set(right_refs) != set(right):
            issues.append("Pilot-Matching muss alle Elemente beider Seiten genau einmal zuordnen.")
    return issues

def main():
    if len(sys.argv) < 2:
        raise SystemExit("Aufruf: python scripts/validate_content.py <datei.json> [weitere.json ...]")
    validators = {
        version: Draft202012Validator(load_json(path), format_checker=FormatChecker())
        for version, path in SCHEMA_PATHS.items()
    }
    registry = load_json(REGISTRY_PATH)
    categories = {x["id"]: x for x in registry["categories"]}
    seen, failed = {}, False
    for filename in sys.argv[1:]:
        try:
            data = load_json(filename)
        except Exception as exc:
            print(f"FEHLER {filename}: JSON nicht lesbar: {exc}"); failed = True; continue
        records = data if isinstance(data, list) else [data]
        for index, record in enumerate(records):
            label = f"{filename}[{index}]" if isinstance(data, list) else filename
            issues = validate_record(record, validators, categories)
            cid = record.get("id") if isinstance(record, dict) else None
            if cid:
                if cid in seen: issues.append(f"Doppelte Content-ID; zuerst gefunden in {seen[cid]}.")
                else: seen[cid] = label
            if issues:
                failed = True
                for issue in issues: print(f"FEHLER {label}: {issue}")
            else: print(f"OK {label}")
    if failed: raise SystemExit(1)
    print("Validierung erfolgreich.")
if __name__ == "__main__":
    main()
