#!/usr/bin/env bash
# Writes js/refused.js: the saved links that cannot show inside a screen
# (js/screens.js). A page refuses when it answers with X-Frame-Options
# DENY/SAMEORIGIN or a CSP frame-ancestors that leaves this site out; a YouTube
# video refuses when its oEmbed answer is not 200 (embedding switched off), a Vimeo
# video when its player page is not 200 (the owner limited where it may play).
# Only videos are checked: every other page shows the title card.
#
# tools/refused-extra.txt lists videos whose oEmbed answers 200 but whose player reports
# error 101/150 (tools/link-check/sweep.mjs finds them); they are kept in the output.
#
#   tools/frame-check.sh        run against the live sites (about a minute)
set -uo pipefail
cd "$(git rev-parse --show-toplevel)"
SITE=https://wruferanno.github.io
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT

node --input-type=module -e '
  import { LINKS } from "./js/lists.js";
  for (const l of LINKS) console.log(l.url);
' > "$TMP/urls" 2>/dev/null || { echo "could not read js/lists.js"; exit 1; }

check() {
  local u=$1
  case "$u" in
    *youtube.com/watch*|*youtu.be/*)
      local code
      code=$(curl -s -o /dev/null -m 20 -w '%{http_code}' "https://www.youtube.com/oembed?format=json&url=$(node -e 'console.log(encodeURIComponent(process.argv[1]))' "$u")")
      [ "$code" = 200 ] || echo "$u" ;;
    *vimeo.com/[0-9]*)
      code=$(curl -s -o /dev/null -m 20 -H "Referer: $SITE/" -w '%{http_code}' "https://player.vimeo.com/video/$(echo "$u" | grep -o 'vimeo.com/[0-9]*' | cut -d/ -f2)")
      [ "$code" = 200 ] || echo "$u" ;;
    *) ;;
  esac
}
export -f check; export SITE
xargs -P 8 -I{} bash -c 'check "$1"' _ {} < "$TMP/urls" | cat - tools/refused-extra.txt | sort -u > "$TMP/refused"

{
  echo "// Written by tools/frame-check.sh: the saved links whose sites refuse to show in a screen (js/screens.js)."
  echo "export const REFUSED = new Set(["
  sed 's/.*/  "&",/' "$TMP/refused"
  echo "]);"
} > js/refused.js
echo "$(wc -l < "$TMP/refused" | tr -d ' ') refused of $(wc -l < "$TMP/urls" | tr -d ' ') links -> js/refused.js"
