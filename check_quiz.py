#!/usr/bin/env python3
"""Content check for the Manahij lesson data.

Fails (exit 1) when any quiz item has no stored answer, so a lesson can never
ship with items that always mark the student wrong.

Run locally:  python3 check_quiz.py            (checks every les*.json in the repo root)
CI:           .github/workflows/content-check.yml runs this on every push to main.
"""
import glob
import json
import os
import sys

TYPES = ("mc", "tf", "multi", "fill", "order", "match")


def item_problem(q):
    """Return a short reason string when the item has no usable answer."""
    t = q.get("t")
    if t == "mc" or t == "tf":
        a = q.get("a")
        if not isinstance(a, int):
            return "no answer index (a)"
        o = q.get("o")
        if t == "mc" and isinstance(o, list) and not (0 <= a < len(o)):
            return "answer index out of range"
        return None
    if t == "multi":
        a = q.get("a")
        if not isinstance(a, list) or not a:
            return "no answer list (a)"
        o = q.get("o")
        if isinstance(o, list) and any(not (0 <= i < len(o)) for i in a):
            return "answer index out of range"
        return None
    if t == "fill":
        if q.get("a") not in (None, "") or q.get("acc"):
            return None
        return "no answer (a) and no accepted answers (acc)"
    if t == "order":
        a, items = q.get("a"), q.get("items")
        if not isinstance(a, list) or not a:
            return "no correct order (a)"
        if isinstance(items, list) and sorted(map(str, a)) != sorted(map(str, items)):
            return "correct order is not a permutation of items"
        return None
    if t == "match":
        if q.get("pairs") or q.get("a"):
            return None
        return "no pairs"
    if t is None:
        return "missing item type (t)"
    return None


def main():
    files = sorted(glob.glob("les*.json"))
    if not files:
        print("no les*.json files found — run this from the repo root")
        return 2
    bad = []
    total = 0
    for path in files:
        try:
            data = json.load(open(path, encoding="utf-8"))
        except Exception as exc:  # noqa: BLE001
            bad.append((path, "-", "-", "unreadable JSON: %s" % exc))
            continue
        if not isinstance(data, dict):
            continue
        for grade, lessons in data.items():
            if not isinstance(lessons, list):
                continue
            for lesson in lessons:
                if not isinstance(lesson, dict):
                    continue
                lid = lesson.get("id", "?")
                for i, q in enumerate(lesson.get("quiz") or []):
                    if not isinstance(q, dict):
                        continue
                    total += 1
                    problem = item_problem(q)
                    if problem:
                        bad.append((path, lid, "quiz[%d] (%s)" % (i, q.get("t")), problem))
    print("checked %d items in %d files" % (total, len(files)))
    if not bad:
        print("OK: every quiz item has a stored answer")
        return 0
    print("\n%d items without a usable answer:" % len(bad))
    for path, lid, where, why in bad:
        print("  %s  %s  %s  — %s" % (path, lid, where, why))
    return 1


if __name__ == "__main__":
    sys.exit(main())
