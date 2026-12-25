#!/usr/bin/env python3
"""Apply small, reviewed patches to the site's large data files.

A patch file lives in pending/patch-*.json. Two shapes are accepted.

Old shape (one file):

{
  "file": "q5math.json",
  "note": "g5math_03_03 guided[0]: repeated area",
  "edits": [
    {"path": "g5math_03_03.guided.0.q", "value": "..."},
    {"path": "g5math_03_03.quiz.8.a", "value": "٧"}
  ]
}

New shape (several files, plus removals and file deletions):

{
  "note": "review fixes",
  "files": [
    {"file": "q5math.json", "edits": [{"path": "...", "value": "..."}]},
    {"file": "les71.json", "edits": [{"path": "9.2.exit.1", "remove": true}]}
  ],
  "delete": ["lv7.json"]
}

A patch may also create a file that does not exist yet:

{
  "create": [{"file": "q3sci.json", "content": {"g3sc2_07_01": {"quiz": [ ... ]}}}]
}

An edit either replaces an existing value (same JSON type, never a no-op) or,
with "remove": true, drops one element of an existing array. Every target is
checked before anything is written: one bad patch is reported and skipped
without touching any file, so the rest of the queue still runs.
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
ALLOWED = {"warqa/publish.json"}
ALLOWED_PREFIXES = ("q", "les", "gidx", "keyfix", "rev", "scmap")
# files the site no longer reads, safe to drop from the repo
DELETE_ALLOWED = {"lv7.json", "lv8.json", "lv9.json"}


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
    if edit.get("remove") is True:
        if not isinstance(parent, list):
            raise ValueError("%s: remove needs a list parent" % path)
        idx = int(last)
        if idx >= len(parent):
            raise ValueError("%s: index %d out of range" % (path, idx))
        old = parent[idx]
        del parent[idx]
        return old, "<removed>"
    if "append" in edit:
        # add one element to the end of the list at this path
        target = walk(doc, parts)
        if not isinstance(target, list):
            raise ValueError("%s: append needs a list" % path)
        target.append(edit["append"])
        return "<end>", edit["append"]
    if edit.get("upsert") is True:
        # add or replace one key of an object, even when the key is not there yet
        if not isinstance(parent, dict):
            raise ValueError("%s: upsert needs an object parent" % path)
        new = edit.get("value")
        if last in parent:
            old = parent[last]
            if type(new) is not type(old):
                raise ValueError("%s: type %s != existing %s" % (path, type(new).__name__, type(old).__name__))
            if new == old:
                return None, None
        else:
            old = "<missing>"
        parent[last] = new
        return old, new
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
    """Copy the file as it is before the patch into backup/<stem>-<sha>.json."""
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


def targets_of(data):
    """Normalise both patch shapes into [(file, edits)], one entry per file.

    Several entries for the same file are merged: applying them one at a time
    meant the second write overwrote the first, so a patch that touched two
    lessons in one shard silently kept only the last one.
    """
    raw = []
    if isinstance(data.get("files"), list):
        for item in data["files"]:
            raw.append((item.get("file", ""), item.get("edits") or []))
    else:
        raw = [(data.get("file", ""), data.get("edits") or [])]
    raw = [(n, e) for n, e in raw if n]
    order, merged = [], {}
    for name, edits in raw:
        if name not in merged:
            merged[name] = []
            order.append(name)
        merged[name].extend(edits)
    return [(name, merged[name]) for name in order]


def sub_strings(node, find, repl):
    """Replace every occurrence of `find` inside the strings of a document."""
    n = 0
    if isinstance(node, str):
        c = node.count(find)
        return (node.replace(find, repl), c) if c else (node, 0)
    if isinstance(node, list):
        out = []
        for x in node:
            y, c = sub_strings(x, find, repl)
            out.append(y)
            n += c
        return out, n
    if isinstance(node, dict):
        out = {}
        for k, v in node.items():
            y, c = sub_strings(v, find, repl)
            out[k] = y
            n += c
        return out, n
    return node, 0


def main():
    """Apply every patch independently: one bad patch must not block the rest."""
    patches = sorted(PENDING.glob("patch-*.json")) if PENDING.is_dir() else []
    if not patches:
        print("no patches")
        return 0
    applied, already, failed = [], [], []
    touched, removed = [], []
    for pf in patches:
        try:
            data = json.loads(pf.read_text(encoding="utf-8"))
        except Exception as exc:
            failed.append((pf.name, "unreadable: %s" % exc))
            continue

        # ---- pass 1: validate everything this patch wants to do
        plan, bad, skipped_all = [], None, True
        for name, edits in targets_of(data):
            if not allowed(name):
                bad = "path not on the site allowlist: %r" % name
                break
            target = ROOT / name
            if not target.exists():
                bad = "%s does not exist" % name
                break
            try:
                doc = json.loads(target.read_text(encoding="utf-8"))
            except Exception as exc:
                bad = "%s will not parse: %s" % (name, exc)
                break
            changed = []
            for edit in edits:
                try:
                    old, new = apply_edit(doc, edit)
                except ValueError as exc:
                    bad = "%s: %s" % (name, exc)
                    break
                if old is None:
                    print("%s: %s  already applied" % (name, edit["path"]))
                    continue
                skipped_all = False
                print("%s: %s  %r -> %r" % (name, edit["path"], old, new))
                changed.append(edit)
            if bad:
                break
            if changed:
                out = json.dumps(doc, ensure_ascii=False, separators=(",", ":"))
                try:
                    json.loads(out)
                except Exception as exc:
                    bad = "%s: result will not parse: %s" % (name, exc)
                    break
                plan.append((name, out, changed))
        creates = []
        if bad is None:
            for item in data.get("create") or []:
                name = item.get("file", "")
                if not allowed(name):
                    bad = "create refused, not on the site allowlist: %r" % name
                    break
                target = ROOT / name
                if target.exists() and item.get("overwrite") is not True:
                    bad = "%s already exists (pass overwrite to replace it)" % name
                    break
                content = item.get("content")
                if not isinstance(content, (dict, list)):
                    bad = "%s: content must be a JSON object or array" % name
                    break
                out = json.dumps(content, ensure_ascii=False, separators=(",", ":"))
                json.loads(out)
                skipped_all = False
                creates.append((name, out))
        subs = []
        if bad is None:
            for item in data.get("sub") or []:
                name = item.get("file", "")
                if not allowed(name):
                    bad = "sub refused, not on the site allowlist: %r" % name
                    break
                find = item.get("find")
                repl = item.get("replace")
                if not isinstance(find, str) or not find or not isinstance(repl, str):
                    bad = "%s: sub needs non-empty find and a replace string" % name
                    break
                target = ROOT / name
                if not target.exists():
                    bad = "%s does not exist" % name
                    break
                try:
                    doc = json.loads(target.read_text(encoding="utf-8"))
                except Exception as exc:
                    bad = "%s will not parse: %s" % (name, exc)
                    break
                new_doc, count = sub_strings(doc, find, repl)
                if count == 0:
                    print("%s: %r not found" % (name, find))
                    continue
                skipped_all = False
                out = json.dumps(new_doc, ensure_ascii=False, separators=(",", ":"))
                json.loads(out)
                print("%s: %d x %r -> %r" % (name, count, find, repl))
                subs.append((name, out))

        dels = []
        if bad is None:
            for name in data.get("delete") or []:
                if name not in DELETE_ALLOWED:
                    bad = "delete refused, not on the delete list: %r" % name
                    break
                target = ROOT / name
                if not target.exists():
                    print("%s already gone" % name)
                    continue
                skipped_all = False
                dels.append(name)
        if bad is not None:
            failed.append((pf.name, bad))
            continue
        if skipped_all and not dels and not creates:
            pf.unlink()
            already.append(pf.name)
            print("already applied: %s (nothing to write)" % pf.name)
            continue

        # ---- pass 2: write
        for name, out, _ in plan:
            if name in BIG:
                print("backup %s" % backup(name))
            (ROOT / name).write_text(out, encoding="utf-8")
            applied.append(name)
            touched.append(name)
            print("applied %s -> %s" % (pf.name, name))
        for name, out in creates:
            (ROOT / name).write_text(out, encoding="utf-8")
            applied.append(name)
            touched.append(name)
            print("created %s (%d bytes)" % (name, len(out)))
        for name, out in subs:
            (ROOT / name).write_text(out, encoding="utf-8")
            applied.append(name)
            touched.append(name)
            print("subbed %s (%d bytes)" % (name, len(out)))
        for name in dels:
            (ROOT / name).unlink()
            removed.append(name)
            print("deleted %s" % name)
        pf.unlink()

    print("SUMMARY applied=%d already_applied=%d failed=%d deleted=%d"
          % (len(applied), len(already), len(failed), len(removed)))
    for pf_name, why in failed:
        print("FAILED %s: %s" % (pf_name, why))
    with open(os.environ.get("GITHUB_OUTPUT", os.devnull), "a", encoding="utf-8") as fh:
        fh.write("files=%s\n" % " ".join(sorted(set(touched))))
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
