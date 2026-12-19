#!/usr/bin/env bash
# Copies the Tanzania Safari web app into the Capacitor www/ directory.
# Includes the vendored Leaflet library and the bundled offline map tiles.
set -euo pipefail
cd "$(dirname "$0")/.."

SRC=../tanzania-safari

rm -rf www
mkdir -p www

cp "$SRC/index.html" "$SRC/styles.css" "$SRC/data.js" "$SRC/app.js" www/
cp -r "$SRC/vendor" www/vendor
cp -r "$SRC/assets" www/assets

echo "www synced: $(find www -type f | wc -l) files, $(du -sh www | cut -f1)"
