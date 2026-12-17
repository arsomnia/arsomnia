#!/bin/sh
# Regenerates the share images (public/og/home-<lang>.png, ~280 KB: the paper grain doesn't compress) from the dev-only page /og.
# Run `pnpm dev` first. Usage: sh scripts/og-images.sh [base-url]   (default http://localhost:4321)
set -e
BASE="${1:-http://localhost:4321}"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
OUT="$(cd "$(dirname "$0")/.." && pwd)/public/og"
mkdir -p "$OUT"
for lang in fr en es; do
  path="/$lang/og"
  [ "$lang" = fr ] && path="/og"
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --window-size=1200,630 --virtual-time-budget=4000 \
    --screenshot="$OUT/home-$lang.png" "$BASE$path" 2>/dev/null
  echo "$OUT/home-$lang.png"
done
