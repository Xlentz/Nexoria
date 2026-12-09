#!/usr/bin/env python3
"""Fail-closed production content gate for Nexoria's static public content."""
from __future__ import annotations
import collections
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
CONTENT_ROOT = ROOT / "public" / "content"

REQUIRED_CHECKS = ("factual", "didactic", "answerLogic", "duplicates", "technical")
# Offene Prüfvermerke sind nicht zulässig: Die redaktionelle Prüfung erfolgt
# vollständig bei der Erstellung bzw. Änderung einer Aufgabe (docs/REDAKTIONSPROZESS.md).
PENDING_MARKERS = ("ausstehend", "pending", "offen", "vier-augen", "todo")

def review_problem(review: object) -> str | None:
    if not isinstance(review, dict):
        return "review-Feld fehlt"
    reviewer = review.get("reviewer")
    if not isinstance(reviewer, str) or not reviewer.strip():
        return "reviewer fehlt"
    lowered = reviewer.lower()
    marker = next((m for m in PENDING_MARKERS if m in lowered), None)
    if marker:
        return f"reviewer enthält offenen Prüfvermerk ({marker!r})"
    if not isinstance(review.get("reviewedAt"), str) or not review["reviewedAt"]:
        return "reviewedAt fehlt"
    checks = review.get("checks")
    if not isinstance(checks, dict) or any(checks.get(name) is not True for name in REQUIRED_CHECKS):
        return "nicht alle fünf Prüfungen bestanden"
    return None

def collect_inventory(root: Path = CONTENT_ROOT) -> dict:
    files = sorted(root.glob("knowledge/*/tasks.json")) + sorted(root.glob("logic/*/tasks.json")) + sorted(root.glob("learning/*/tasks.json"))
    statuses: collections.Counter[str] = collections.Counter()
    total = 0
    invalid_files: list[str] = []
    duplicate_ids: list[str] = []
    seen_ids: set[str] = set()
    review_problems: list[str] = []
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
            if isinstance(record, dict) and status == "published":
                problem = review_problem(record.get("review"))
                if problem:
                    review_problems.append(f"{task_id}: {problem}")
    awaiting_publication = total - statuses.get("published", 0) - statuses.get("retired", 0)
    return {
        "files": len(files),
        "tasks": total,
        "uniqueIds": len(seen_ids),
        "statuses": dict(statuses),
        "awaitingPublication": awaiting_publication,
        "invalidFiles": invalid_files,
        "duplicateIds": duplicate_ids,
        "reviewProblems": review_problems,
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
    if inventory["reviewProblems"]:
        errors.extend(f"Prüfvermerk unvollständig: {item}" for item in inventory["reviewProblems"])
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
