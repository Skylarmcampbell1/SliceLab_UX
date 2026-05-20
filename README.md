# SliceLab — Cook's Reference

A personal reference tool for pizza styles, recipes, and dough calculations. Built for the Gozney Dome XL.

---

## What it does

- **Pizza tab** — 13 pizza styles with banner images, specs, and linked recipes. Click any card to open a full style detail with recipe list.
- **Cookbook tab** — Full recipe library with dropdown filters by Meal Type, Ingredient, and Dietary need.
- **Dough Calc tab** — Baker's percentage calculator with style presets.

---

## How to build

Requires bash. Run from the root of the repo:

```bash
sh build.sh
```

This concatenates all source files and writes the output to `dist/slicelab.html`. Open that file in any browser.

---

## Project structure

```
slicelab/
├── build.sh              ← concat script, run this to rebuild
├── index.html            ← shell template (nav, containers, overlay divs)
├── dist/
│   └── slicelab.html     ← built output — open this in a browser
└── src/
    ├── css/
    │   └── slicelab.css  ← all visual styles
    ├── data/
    │   ├── styles.js     ← STYLES array — pizza style objects
    │   ├── recipes.js    ← RECIPES array — all recipe objects
    │   └── calc.js       ← CALC_PRESETS array — dough calculator presets
    └── js/
        ├── filters.js    ← dropdown filter engine (both tabs)
        ├── pizza.js      ← pizza tab render + modal logic
        ├── cookbook.js   ← cookbook tab render + expanded view logic
        └── calc.js       ← dough calculator logic
```

---

## How to add a recipe

1. Open `src/data/recipes.js`
2. Append a new object to the `RECIPES` array following the existing pattern
3. Required fields: `id`, `title`, `source`, `style`, `difficulty`, `totalTime`, `hydration`, `ovenTemp`, `bakeTime`, `ferment`, `yield`, `differentiator`, `tags`, `ingredients`, `steps`
4. Optional: `cookbookHidden: true` hides from Cookbook but keeps it visible in Pizza tab style modals
5. Run `sh build.sh` to rebuild

## How to add a pizza style

1. Open `src/data/styles.js`
2. Append a new object to the `STYLES` array
3. Required fields: `id`, `title`, `origin`, `filterTags`, `badge`, `badgeClass`, `liner`, `hydration`, `character`, `image`, `specs`, `notes`, `recipeIds`
4. Run `sh build.sh` to rebuild

## How to edit dough calc presets

1. Open `src/data/calc.js`
2. Edit or add to the `CALC_PRESETS` array
3. Run `sh build.sh` to rebuild

---

## Tags reference

### mealType
`main` `baking` `dessert` `breakfast` `appetizer` `side`

### ingredient
`chicken` `beef` `pork` `lamb` `seafood` `vegetables` `bread-dough` `eggs-dairy` `fruit`

### dietary
`vegetarian` `pescatarian` `gluten-free` `dairy-free`

---

## Session workflow

```bash
git pull                        # always pull first
# make changes to src/ files
sh build.sh                     # rebuild preview
# test in browser
git add .
git commit -m "describe change"
git push                        # push to GitHub
```

---

## Brand

Part of *A Slice of Dad Life* — a content brand around pizza, sourdough, and specialty coffee.
Tagline: **Craft is a habit.**
