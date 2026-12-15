# Publishing lesson data

Use `scripts/publish-lessons.sh "Describe the lesson fix" les45.json` (or list all changed lesson files and `manifest.json`). It rebuilds the Grade 4 and 5 aggregate fallbacks from the same chunks and precedence as the learner site, commits the lesson and aggregate changes together, then pushes `main` without force. Use your usual Git authentication. It refuses to publish from a branch other than `main`, with pre-staged changes, or with unlisted lesson input changes.

`g4.json` and `g5.json` are generated, not hand-edited. `python3 scripts/update-grade-bundles.py --check` detects drift without modifying anything. To regenerate without publishing, omit `--check`. No other grade aggregate is changed.
