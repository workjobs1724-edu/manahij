#!/usr/bin/env bash
# Commit the explicitly named lesson changes, regenerate the fallbacks, and push.
set -euo pipefail
cd -- "$(dirname -- "$0")/.."
if [[ $# -lt 2 ]]; then
  printf '%s\n' 'Usage: scripts/publish-lessons.sh "Commit message" les45.json [manifest.json ...]' >&2
  exit 2
fi
message=$1
shift
[[ $(git branch --show-current) == main ]] || { echo 'Publish from main.' >&2; exit 1; }
git diff --cached --quiet || { echo 'Commit or unstage existing staged changes first.' >&2; exit 1; }
git fetch -q origin main
[[ $(git rev-parse HEAD) == $(git rev-parse origin/main) ]] || { echo 'Local main and origin/main differ.' >&2; exit 1; }
declare -A selected=()
for f in "$@"; do
  [[ $f =~ ^(les[0-9]+\.json|manifest\.json)$ && -f $f ]] || { echo "Not a lesson input: $f" >&2; exit 2; }
  selected[$f]=1
done
while IFS= read -r -d '' f; do
  [[ ! $f =~ ^(les[0-9]+\.json|manifest\.json|g[1-9]\.json)$ || ${selected[$f]+yes} ]] || {
    echo "Unlisted source or bundle change: $f" >&2
    exit 1
  }
done < <(git diff --name-only -z; git ls-files --others --exclude-standard -z)
python3 scripts/update-grade-bundles.py
python3 scripts/update-grade-bundles.py --grade 6
python3 scripts/update-grade-bundles.py --check
python3 scripts/update-grade-bundles.py --grade 6 --check
git add -- "$@" g4.json g5.json g6.json
git commit -m "$message"
git push origin main
