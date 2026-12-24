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
# Only files the pages actually fetch: the per-grade index (gidxN), the lesson
# shards (lesNN), the question banks (q*) and the key overrides. The old
# lv1-9/g1-9 stores are no longer read by the site, so a patch aimed at them
# used to look applied while the page kept showing the old content.
ALLOWED = set()
ALLOWED_PREFIXES = ("q", "les", "gidx", "keyfix")  # lesson shards (lesNN.json) hold the lesson bodies the pages read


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
        return None, None  # already applied - skip, never block the queue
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
    """Apply every patch independently: one bad patch must not block the rest."""
    patches = sorted(PENDING.glob("patch-*.json")) if PENDING.is_dir() else []
    if not patches:
        print("no patches")
        return 0
    applied, already, failed = [], [], []
    touched = []
    for pf in patches:
        try:
            data = json.loads(pf.read_text(encoding="utf-8"))
        except Exception as exc:
            failed.append((pf.name, "unreadable: %s" % exc))
            continue
        name = data.get("file", "")
        if not allowed(name):
            failed.append((pf.name, "path not on the site allowlist: %r" % name))
            continue
        target = ROOT / name
        if not target.exists():
            failed.append((pf.name, "%s does not exist" % name))
            continue
        try:
            doc = json.loads(target.read_text(encoding="utf-8"))
        except Exception as exc:
            failed.append((pf.name, "%s will not parse: %s" % (name, exc)))
            continue
        edits = data.get("edits") or []
        skipped = 0
        bad = None
        for edit in edits:
            try:
                old, new = apply_edit(doc, edit)
            except ValueError as exc:
                bad = str(exc)
                break
            if old is None:
                skipped += 1
                print("%s: %s  already applied" % (name, edit["path"]))
                continue
            print("%s: %s  %r -> %r" % (name, edit["path"], old, new))
        if bad is not None:
            failed.append((pf.name, bad))
            continue
        if edits and skipped == len(edits):
            pf.unlink()
            already.append(pf.name)
            print("already applied: %s (nothing to write)" % pf.name)
            continue
        if name in BIG:
            print("backup %s" % backup(name))
        out = json.dumps(doc, ensure_ascii=False, separators=(",", ":"))
        try:
            json.loads(out)
        except Exception as exc:
            failed.append((pf.name, "result will not parse: %s" % exc))
            continue
        target.write_text(out, encoding="utf-8")
        pf.unlink()
        applied.append(name)
        touched.append(name)
        print("applied %s -> %s" % (pf.name, name))
    print("SUMMARY applied=%d already_applied=%d failed=%d" % (len(applied), len(already), len(failed)))
    for pf_name, why in failed:
        print("FAILED %s: %s" % (pf_name, why))
    with open(os.environ.get("GITHUB_OUTPUT", os.devnull), "a", encoding="utf-8") as fh:
        fh.write("files=%s\n" % " ".join(sorted(set(touched))))
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
