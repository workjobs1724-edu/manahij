#!/usr/bin/env python3
"""Apply small, reviewed patches to the site's large data files.

A patch file lives in pending/patch-*.json and looks like:

{
  "file": "lv7.json",
  "note": "g7math_08_07 quiz[8]: map scale 1:100000, 7 cm -> 7 km (was 70)",
  "edits": [
    {"path": "g7math_08_07.quiz.8.a", "value": "٧"},
    {"path": "g7math_08_07.quiz.8.acc", "value": ["7", "٧"]}
  ]
}

Every edit must point at an existing key/index, and the new value must be the
same JSON type as the old one. If anything fails, nothing is written and the
job fails so the mistake stays visible.
"""
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PENDING = ROOT / "pending"
ALLOWED = set(
    ["lv%d.json" % i for i in range(1, 10)] + ["g%d.json" % i for i in range(1, 10)]
)
ALLOWED_PREFIXES = ("q", "les", "gidx")  # lesson shards (lesNN.json) hold the lesson bodies the pages read


def allowed(name):
    return name in ALLOWED or (
        name.endswith(".json") and "/" not in name and name.startswith(ALLOWED_PREFIXES)
    )


def walk(node, parts):
    cur = node
    for part in parts:
        if isinstance(cur, list) and part.startswith("#"):
            want = part[1:]
            found = None
            for item in cur:
                if isinstance(item, dict) and item.get("id") == want:
                    found = item
                    break
            if found is None:
                raise ValueError("no item with id %r" % want)
            cur = found
        elif isinstance(cur, list):
            if not part.isdigit():
                raise ValueError("expected an index at %r" % part)
            idx = int(part)
            if idx >= len(cur):
                raise ValueError("index %d out of range" % idx)
            cur = cur[idx]
        elif isinstance(cur, dict):
            if part not in cur:
                raise ValueError("missing key %r" % part)
            cur = cur[part]
        else:
            raise ValueError("cannot descend into %r" % part)
    return cur


def apply_edit(doc, edit):
    path = edit.get("path", "")
    if not isinstance(path, str) or not path:
        raise ValueError("edit has no path")
    parts = path.split(".")
    parent = walk(doc, parts[:-1])
    last = parts[-1]
    old = walk(doc, parts)
    new = edit.get("value")
    if type(new) is not type(old):
        raise ValueError("%s: type %s != existing %s" % (path, type(new).__name__, type(old).__name__))
    if new == old:
        raise ValueError("%s: value is unchanged" % path)
    if isinstance(parent, list):
        parent[int(last)] = new
    else:
        parent[last] = new
    return old, new


BACKUP = ROOT / "backup"
BIG = ("g7.json", "g8.json", "g9.json")


def backup(name):
    """Copy the file as it is before the patch into backup/<stem>-<sha>.json.

    The big grade stores are 4MB and cannot be re-uploaded by hand, so every
    patch that touches one leaves a restore point in the same commit.
    """
    BACKUP.mkdir(exist_ok=True)
    try:
        sha = subprocess.run(["git", "rev-parse", "--short", "HEAD"], cwd=ROOT,
                             capture_output=True, text=True).stdout.strip()
    except Exception:
        sha = ""
    dest = BACKUP / ("%s-%s.json" % (name[:-5], sha or "head"))
    if not dest.exists():
        shutil.copy2(ROOT / name, dest)
    return dest


def main():
    patches = sorted(PENDING.glob("patch-*.json")) if PENDING.is_dir() else []
    if not patches:
        print("no patches")
        return 0
    touched = []
    for pf in patches:
        data = json.loads(pf.read_text(encoding="utf-8"))
        name = data.get("file", "")
        if not allowed(name):
            print("REFUSED %s: path %r is not on the site allowlist" % (pf.name, name))
            return 1
        target = ROOT / name
        if not target.exists():
            print("REFUSED %s: %s does not exist" % (pf.name, name))
            return 1
        doc = json.loads(target.read_text(encoding="utf-8"))
        for edit in data.get("edits") or []:
            try:
                old, new = apply_edit(doc, edit)
            except ValueError as exc:
                print("REFUSED %s: %s" % (pf.name, exc))
                return 1
            print("%s: %s  %r -> %r" % (name, edit["path"], old, new))
        if name in BIG:
            print("backup %s" % backup(name))
        out = json.dumps(doc, ensure_ascii=False, separators=(",", ":"))
        json.loads(out)
        target.write_text(out, encoding="utf-8")
        pf.unlink()
        touched.append(name)
        print("applied %s -> %s" % (pf.name, name))
    with open(os.environ.get("GITHUB_OUTPUT", os.devnull), "a", encoding="utf-8") as fh:
        fh.write("files=%s\n" % " ".join(sorted(set(touched))))
    return 0


if __name__ == "__main__":
    sys.exit(main())
