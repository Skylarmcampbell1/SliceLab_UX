#!/bin/bash
# SliceLab build script
# Usage: sh build.sh
# Output: dist/slicelab.html

set -e

OUT="dist/slicelab.html"
TEMPLATE="index.html"

echo "Building SliceLab..."

# Read template
CONTENT=$(cat "$TEMPLATE")

# ── Inject CSS ──
CSS=$(cat src/css/slicelab.css)
CONTENT="${CONTENT/<!-- INJECT:CSS -->/<style>
$CSS
</style>}"

# ── Inject data files ──
STYLES_JS=$(cat src/data/styles.js)
RECIPES_JS=$(cat src/data/recipes.js)
CALC_DATA_JS=$(cat src/data/calc.js)

# ── Inject JS logic files ──
FILTERS_JS=$(cat src/js/filters.js)
PIZZA_JS=$(cat src/js/pizza.js)
COOKBOOK_JS=$(cat src/js/cookbook.js)
CALC_JS=$(cat src/js/calc.js)

CONTENT="${CONTENT/<!-- INJECT:JS -->/<script>
$STYLES_JS

$RECIPES_JS

$CALC_DATA_JS

$FILTERS_JS

$PIZZA_JS

$COOKBOOK_JS

$CALC_JS
</script>}"

# Write output
echo "$CONTENT" > "$OUT"

echo "✓ Built → $OUT"
echo "  Open dist/slicelab.html in a browser to preview."
