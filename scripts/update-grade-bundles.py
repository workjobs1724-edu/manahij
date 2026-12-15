#!/usr/bin/env python3
"""Build the grade 4 and 5 fallback bundles from the live lesson chunks."""
import argparse
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_GRADES = (4, 5)


def load(path):
    return json.loads(path.read_text(encoding="utf-8"))


def bundles(root, grades=DEFAULT_GRADES):
    manifest = load(root / "manifest.json")
    files = {f"les{i}.json" for i in range(1, 9)}
    files.update(
        f for f in manifest["files"]
        if re.fullmatch(r"les[0-9]+\.json", f) and 9 <= int(f[3:-5]) <= 140
    )
    by_grade = {g: {} for g in grades}
    for f in sorted(files, key=lambda f: (int(f[3:-5]), f)):
        n = int(f[3:-5])
        chunk = load(root / f)
        for g, lessons in by_grade.items():
            found = set()
            for lesson in chunk.get(str(g), []):
                lid = lesson["id"]
                if lid in found or lesson["grade"] != g:
                    raise ValueError(f"{f}: duplicate or wrong grade for {lid}")
                found.add(lid)
                if n <= 8 and lid in lessons:
                    # The site races the base files. Don't guess if two conflict.
                    if lessons[lid] != lesson:
                        raise ValueError(f"Conflicting base copies for {lid}")
                    continue
                # The live client takes the greatest chunk number from 9 to 140.
                lessons[lid] = lesson
    for g, by_id in by_grade.items():
        if not by_id:
            raise ValueError(f"No lessons found for grade {g}")
        lessons = [by_id[lid] for lid in sorted(by_id)]
        yield g, {"grade": g, "count": len(lessons), "lessons": lessons}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Fail if a bundle has drifted")
    parser.add_argument(
        "--grade",
        type=int,
        action="append",
        dest="grades",
        help="Grade to build (repeatable). Defaults to grades 4 and 5.",
    )
    args = parser.parse_args()
    grades = tuple(args.grades) if args.grades else DEFAULT_GRADES
    failed = False
    for grade, bundle in list(bundles(ROOT, grades)):
        path = ROOT / f"g{grade}.json"
        text = json.dumps(bundle, ensure_ascii=False, separators=(",", ":")) + "\n"
        if not path.exists() or path.read_text(encoding="utf-8") != text:
            if args.check:
                print(f"Out of date: {path.name}")
                failed = True
                continue
            path.write_text(text, encoding="utf-8")
        print(f"{path.name}: {bundle['count']} lessons")
    return int(failed)


if __name__ == "__main__":
    raise SystemExit(main())
