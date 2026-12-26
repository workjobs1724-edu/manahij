#!/usr/bin/env python3
"""Normalise the lvl field in ENGLISH lessons only.

Map (per the reviewer's decision):
    سهل -> easy      متوسط -> medium      صعب -> hard
    Easy -> easy     Medium -> medium     Challenge -> hard
Junk section labels ('guided', 'Exit check') are CLEARED, not remapped.

Usage:
    python3 scripts/fix_lvl.py            # dry run (default): prints counts, writes nothing
    python3 scripts/fix_lvl.py --write    # apply
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MAP = {
    'سهل': 'easy', 'متوسط': 'medium', 'صعب': 'hard',
    'Easy': 'easy', 'Medium': 'medium', 'Challenge': 'hard',
}
CLEAR = {'guided', 'Exit check'}
SECTIONS = ('guided', 'quiz', 'exit')


def main():
    write = '--write' in sys.argv
    counts = {}
    cleared = 0
    per_file = {}
    for path in sorted(ROOT.glob('les*.json')):
        doc = json.loads(path.read_text(encoding='utf-8'))
        changed = 0
        for key, lessons in doc.items():
            if not isinstance(lessons, list):
                continue
            for lesson in lessons:
                if not isinstance(lesson, dict) or not lesson.get('id'):
                    continue
                if (lesson.get('lang') or 'ar') != 'en':
                    continue  # Arabic lessons keep their Arabic lvl
                for sec in SECTIONS:
                    for item in (lesson.get(sec) or []):
                        if not isinstance(item, dict):
                            continue
                        val = item.get('lvl')
                        if not isinstance(val, str):
                            continue
                        if val in MAP:
                            counts[val] = counts.get(val, 0) + 1
                            item['lvl'] = MAP[val]
                            changed += 1
                        elif val in CLEAR:
                            counts[val] = counts.get(val, 0) + 1
                            del item['lvl']
                            cleared += 1
                            changed += 1
        if changed:
            per_file[path.name] = changed
            if write:
                # the lesson shards are stored compact (one line, no spaces) -- keep that
                path.write_text(json.dumps(doc, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    total = sum(counts.values())
    print('mode:', 'WRITE' if write else 'DRY RUN (nothing written)')
    for k in sorted(counts, key=lambda x: -counts[x]):
        print('  %-12s -> %-8s %d' % (k, MAP.get(k, '(cleared)'), counts[k]))
    print('total converted:', total, '| of which cleared:', cleared)
    print('files touched:', len(per_file))
    for name in sorted(per_file)[:8]:
        print('   ', name, per_file[name])
    if len(per_file) > 8:
        print('    ... and', len(per_file) - 8, 'more files')


if __name__ == '__main__':
    main()
