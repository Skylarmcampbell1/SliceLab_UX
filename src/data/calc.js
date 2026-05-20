/* ═══════════════════════════════════════════════════════════
   SliceLab — src/data/calc.js
   Dough calculator style presets. No logic, no functions.
   To add a preset: append an object to CALC_PRESETS.
   All yeast values are active dry yeast percentages.
   ═══════════════════════════════════════════════════════════ */

const CALC_PRESETS = [
  {
    name: 'Neapolitan',
    hydration: 62, salt: 2.8, yeast: 0.07, oil: 0, ballWeight: 270,
    note: 'No oil. Flour, water, salt, yeast only (AVPN). Low yeast + cold ferment 24–72h. Active dry yeast = approx 1/3 fresh yeast weight.'
  },
  {
    name: 'Neo-Neo',
    hydration: 65, salt: 2.8, yeast: 0.05, oil: 0, ballWeight: 270,
    note: 'Slightly higher hydration. Still no oil ideally. Cold ferment 24–48h.'
  },
  {
    name: 'New York',
    hydration: 63, salt: 2.5, yeast: 0.13, oil: 2.5, ballWeight: 330,
    note: 'Oil in dough. High-gluten bread flour essential. Cold bulk ferment 24–72h.'
  },
  {
    name: 'Detroit',
    hydration: 70, salt: 2.5, yeast: 0.17, oil: 3, ballWeight: 500,
    note: 'Higher hydration for airy interior. Double rise in pan.'
  },
  {
    name: 'Roman',
    hydration: 80, salt: 2.5, yeast: 0.07, oil: 2, ballWeight: 600,
    note: 'Very high hydration — almost pourable. Long cold ferment 48–72h essential.'
  },
  {
    name: 'Sicilian',
    hydration: 75, salt: 2.5, yeast: 0.17, oil: 2, ballWeight: 500,
    note: 'High hydration for pillowy interior. Long pan proof essential.'
  },
];
