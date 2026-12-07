#!/usr/bin/env python3
"""Fail-closed production content gate for Nexoria's static public content."""
from __future__ import annotations
import collections
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
CONTENT_ROOT = ROOT / "public" / "content"

def collect_inventory(root: Path = CONTENT_ROOT) -> dict:
    files = sorted(root.glob("knowledge/*/tasks.json")) + sorted(root.glob("logic/*/tasks.json"))
    statuses: collections.Counter[str] = collections.Counter()
    total = 0
    invalid_files: list[str] = []
    duplicate_ids: list[str] = []
    seen_ids: set[str] = set()
    for path in files:
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError):
            invalid_files.append(str(path.relative_to(ROOT)))
            continue
        if not isinstance(data, list):
            invalid_files.append(str(path.relative_to(ROOT)))
            continue
        for record in data:
            total += 1
            status = record.get("status") if isinstance(record, dict) else None
            statuses[str(status or "missing")] += 1
            task_id = record.get("id") if isinstance(record, dict) else None
            if not isinstance(task_id, str) or not task_id:
                invalid_files.append(f"{path.relative_to(ROOT)}: task without ID")
            elif task_id in seen_ids:
                duplicate_ids.append(task_id)
            else:
                seen_ids.add(task_id)
    awaiting_publication = total - statuses.get("published", 0) - statuses.get("retired", 0)
    return {
        "files": len(files),
        "tasks": total,
        "uniqueIds": len(seen_ids),
        "statuses": dict(statuses),
        "awaitingPublication": awaiting_publication,
        "invalidFiles": invalid_files,
        "duplicateIds": duplicate_ids,
    }

def main() -> int:
    inventory = collect_inventory()
    print(f"Content-Dateien: {inventory['files']} | Aufgaben: {inventory['tasks']} | eindeutige IDs: {inventory['uniqueIds']}")
    print("Statusverteilung: " + ", ".join(f"{key}={value}" for key, value in sorted(inventory["statuses"].items())))
    errors = []
    if inventory["invalidFiles"]:
        errors.extend(f"Ungültige Datei/Datensatz: {item}" for item in inventory["invalidFiles"])
    if inventory["duplicateIds"]:
        errors.extend(f"Doppelte ID: {item}" for item in inventory["duplicateIds"])
    if inventory["awaitingPublication"]:
        errors.append(f"{inventory['awaitingPublication']} aktive Aufgaben sind noch nicht als published freigegeben.")
    if errors:
        print("PRODUKTIONS-GATE: BLOCKED")
        for error in errors:
            print("BLOCK:", error)
        print("Draft/Review-Inhalte sind in statischen GitHub-Pages-Dateien öffentlich abrufbar; Statusfelder sind kein Zugriffsschutz.")
        return 1
    print("PRODUKTIONS-GATE: PASS")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
