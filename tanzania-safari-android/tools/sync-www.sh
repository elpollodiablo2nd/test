#!/usr/bin/env bash
# Copies the Tanzania Safari web app into the Capacitor www/ directory.
set -euo pipefail
cd "$(dirname "$0")/.."

SRC=../tanzania-safari

rm -rf www
mkdir -p www/assets/img

cp "$SRC/index.html" "$SRC/styles.css" "$SRC/data.js" "$SRC/app.js" www/
cp "$SRC"/assets/img/*.jpg www/assets/img/ 2>/dev/null || true
cp "$SRC"/assets/img/credits.json www/assets/img/ 2>/dev/null || true

echo "www synced: $(find www -type f | wc -l) files, $(du -sh www | cut -f1)"
