#!/usr/bin/env bash
# guard.sh - يمنع أي دفع خارج المسارات المعتمدة.
# الاستخدام: ./guard.sh [paths...]  (بدون وسائط = يقرأ من git diff --cached)
set -u
if [ "$#" -gt 0 ]; then
  files=$(printf '%s\n' "$@")
else
  if git rev-parse --verify HEAD >/dev/null 2>&1; then
    files=$(git diff --cached --name-only --diff-filter=ACMR HEAD)
  else
    files=$(git ls-files --cached)
  fi
fi
[ -z "$files" ] && exit 0

ok_path() {
  case "$1" in
    trng/*) return 0 ;;
    les[0-9]*.json|manifest.json|archive_*.json|guard.sh|tools/*) return 0 ;;
    *) return 1 ;;
  esac
}

bad=""
n=0
while IFS= read -r f; do
  [ -z "$f" ] && continue
  n=$((n+1))
  if ! ok_path "$f"; then bad="$bad  - $f"$'\n'; continue; fi
  # استثناءات صريحة حتى لو المسار مسموح
  case "$f" in
    index.html) bad="$bad  - $f (index.html في الجذر ممنوع)"$'\n' ;;
    *.pdf|*.docx) bad="$bad  - $f (ملفات طالب في الجذر ممنوعة)"$'\n' ;;
  esac
done <<EOF
$files
EOF

if [ -n "$bad" ]; then
  echo "GUARD: الدفع مرفوض - $n ملف، منها خارج المسارات المعتمدة:" >&2
  printf '%s' "$bad" >&2
  echo "المسموح: trng/** و les*.json و manifest.json و archive_*.json و guard.sh و tools/**" >&2
  exit 1
fi
echo "GUARD: ok ($n ملف)"
exit 0
