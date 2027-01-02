#!/usr/bin/env bash
# Ship wruferanno.github.io: bump cache tags, commit, push, wait for Pages, verify live.
#
#   tools/ship.sh "commit message" [extra paths to add...]
#   tools/ship.sh --dry-run "commit message"
#
# Stages tracked changes only (git add -u) plus any paths you name, so drafts
# and untracked folders never go up by accident.
set -euo pipefail

SITE=https://wruferanno.github.io
REPO=wruferanno/wruferanno.github.io
EMAIL=30134883+Feranno@users.noreply.github.com
DRY=0
if [ "${1:-}" = "--dry-run" ]; then DRY=1; shift; fi
MSG=${1:?usage: tools/ship.sh [--dry-run] "commit message" [paths...]}
shift

cd "$(git rev-parse --show-toplevel)"
say() { printf '\n== %s\n' "$*"; }

# 1. Branch and remote state
[ "$(git branch --show-current)" = main ] || { echo "Not on main; stopping."; exit 1; }
git fetch -q origin main
if [ -n "$(git rev-list HEAD..origin/main)" ]; then
  echo "origin/main has commits you don't have. Pull first."; exit 1
fi

# 2. What will ship
git add -u
[ $# -gt 0 ] && git add -- "$@"
CHANGED=$(git diff --cached --name-only)
if [ -z "$CHANGED" ]; then echo "Nothing to ship."; git reset -q; exit 0; fi

# 3. Bump the shared cache tag (the first line of cache-tag.js) if any script or style changed.
# The new tag is always the next one after the current tag, so a tag is never reused.
OLD=$(sed -n '1s/.*"\(20[0-9-]*[a-z]*\)".*/\1/p' cache-tag.js)
NEW=""
if echo "$CHANGED" | grep -qE '^(js|css)/'; then
  if echo "$CHANGED" | grep -qx 'cache-tag.js'; then
    echo "cache-tag.js is already part of this change; keeping its tag."
  else
    DAY=${OLD%?}; L=${OLD: -1}; TODAY=$(date +%F)
    if [[ "$TODAY" > "$DAY" ]]; then NEW="${TODAY}a"; else NEW="$DAY$(echo "$L" | tr 'a-y' 'b-z')"; fi
    if [ "$DRY" = 1 ]; then
      say "Would set the cache tag $OLD -> $NEW in cache-tag.js"
    else
      sed -i '' "1s/\"$OLD\"/\"$NEW\"/" cache-tag.js
      git add -- cache-tag.js
      CHANGED=$(git diff --cached --name-only)
    fi
  fi
fi

say "Files to ship"; echo "$CHANGED"
if [ "$DRY" = 1 ]; then git reset -q; say "Dry run: nothing committed."; exit 0; fi

# 4. Commit with the no-reply address, push
git -c user.email="$EMAIL" -c user.name=Feranno commit -q -m "$MSG" \
  -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
SHA=$(git rev-parse HEAD)
git push -q origin main
say "Pushed ${SHA:0:7}"

# 5. Wait for the Pages build of this commit (up to 5 minutes)
for i in $(seq 1 60); do
  B=$(gh api "repos/$REPO/pages/builds/latest" --jq '.commit + " " + .status' 2>/dev/null || true)
  case "$B" in
    "$SHA built") say "Pages built"; break ;;
    "$SHA errored") echo "Pages build failed: https://github.com/$REPO/actions"; exit 1 ;;
  esac
  [ "$i" = 60 ] && { echo "Pages still not built after 5 minutes: https://github.com/$REPO/actions"; exit 1; }
  sleep 5
done

# 6. Check each shipped text file is live (the CDN can lag a minute)
say "Checking live files"
FAIL=0
for f in $CHANGED; do
  [ -f "$f" ] || continue
  case "$f" in *.html|*.js|*.css|*.json|*.md|*.svg|*.txt) ;; *) continue ;; esac
  ok=0
  for t in 1 2 3 4 5 6; do
    if curl -fsS "$SITE/$f?ship=$SHA$t" | cmp -s - "$f"; then ok=1; break; fi
    sleep 10
  done
  if [ $ok = 1 ]; then echo "live  $f"; else echo "STALE $f"; FAIL=1; fi
done
[ -n "$NEW" ] && echo "cache tag now ?v=$NEW"
[ $FAIL = 0 ] && say "Live at $SITE" || { say "Some files are not live yet"; exit 1; }
