#!/usr/bin/env bash
# Writes js/refused.js: the saved links that cannot show inside a screen
# (js/screens.js). A page refuses when it answers with X-Frame-Options
# DENY/SAMEORIGIN or a CSP frame-ancestors that leaves this site out; a YouTube
# video refuses when its oEmbed answer is not 200 (embedding switched off).
#
#   tools/frame-check.sh        run against the live sites (about a minute)
set -uo pipefail
cd "$(git rev-parse --show-toplevel)"
SITE=https://feranno.github.io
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
    *youtube.com/playlist*|*vimeo.com/*) ;;
    *)
      local h
      h=$(curl -sIL -m 20 -A 'Mozilla/5.0' -H "Origin: $SITE" "$u" | tr -d '\r' | tr 'A-Z' 'a-z')
      if [ -z "$h" ]; then echo "$u"; return; fi
      if echo "$h" | grep -Eq '^x-frame-options: *(deny|sameorigin)'; then echo "$u"; return; fi
      local fa; fa=$(echo "$h" | grep -E '^content-security-policy:' | grep -o "frame-ancestors[^;]*" | tail -1)
      if [ -n "$fa" ] && ! echo "$fa" | grep -Eq "\*|feranno\.github\.io"; then echo "$u"; fi ;;
  esac
}
export -f check; export SITE
xargs -P 8 -I{} bash -c 'check "$1"' _ {} < "$TMP/urls" | sort -u > "$TMP/refused"

{
  echo "// Written by tools/frame-check.sh: the saved links whose sites refuse to show in a screen (js/screens.js)."
  echo "export const REFUSED = new Set(["
  sed 's/.*/  "&",/' "$TMP/refused"
  echo "]);"
} > js/refused.js
echo "$(wc -l < "$TMP/refused" | tr -d ' ') refused of $(wc -l < "$TMP/urls" | tr -d ' ') links -> js/refused.js"
