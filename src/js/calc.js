/* ═══════════════════════════════════════════════════════════
   SliceLab — src/js/calc.js
   Dough calculator: preset render, slider logic, output table.
   Depends on: CALC_PRESETS (data/calc.js)
   ═══════════════════════════════════════════════════════════ */

let currentPreset = 0;

// ── RENDER PRESET BUTTONS ─────────────────────────────────

function renderCalcPresets() {
  const grid = document.getElementById('preset-grid');
  grid.innerHTML = '';
  CALC_PRESETS.forEach((p, i) => {
    const el = document.createElement('div');
    el.className = 'style-preset' + (i === 0 ? ' active' : '');
    el.onclick = () => applyPreset(i, el);
    el.innerHTML = `
      <div class="style-preset-name">${p.name}</div>
      <div class="style-preset-hydration">${p.hydration}% hydration</div>
    `;
    grid.appendChild(el);
  });
}

// ── APPLY A PRESET ────────────────────────────────────────

function applyPreset(i, el) {
  document.querySelectorAll('.style-preset').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  currentPreset = i;
  const p = CALC_PRESETS[i];
  document.getElementById('hydration').value = p.hydration;
  document.getElementById('salt').value = p.salt;
  document.getElementById('yeast').value = p.yeast;
  document.getElementById('oil').value = p.oil;
  document.getElementById('ballweight').value = p.ballWeight;
  updateCalc();
}

// ── CALCULATE AND RENDER OUTPUT ───────────────────────────

function updateCalc() {
  const balls      = parseInt(document.getElementById('balls').value);
  const ballWeight = parseInt(document.getElementById('ballweight').value);
  const hydration  = parseFloat(document.getElementById('hydration').value);
  const saltPct    = parseFloat(document.getElementById('salt').value);
  const yeastPct   = parseFloat(document.getElementById('yeast').value);
  const oilPct     = parseFloat(document.getElementById('oil').value);

  // Update slider display labels
  document.getElementById('balls-display').textContent      = balls;
  document.getElementById('ballweight-display').textContent = ballWeight + 'g';
  document.getElementById('hydration-display').textContent  = hydration + '%';
  document.getElementById('salt-display').textContent       = saltPct.toFixed(1) + '%';
  document.getElementById('yeast-display').textContent      = yeastPct.toFixed(2) + '%';
  document.getElementById('oil-display').textContent        = oilPct.toFixed(1) + '%';

  // Baker's percentage math
  const totalDough = balls * ballWeight;
  const divisor    = 1 + (hydration / 100) + (saltPct / 100) + (yeastPct / 100) + (oilPct / 100);
  const flour  = Math.round(totalDough / divisor);
  const water  = Math.round(flour * hydration / 100);
  const salt   = Math.round(flour * saltPct / 100);
  const yeast  = Math.round(flour * yeastPct / 100 * 10) / 10;
  const oil    = Math.round(flour * oilPct / 100);

  // Update summary stats
  document.getElementById('out-total').textContent = totalDough;
  document.getElementById('out-flour').textContent = flour;
  document.getElementById('out-ball').textContent  = ballWeight;
  document.getElementById('out-balls').textContent = balls;

  // Build ingredient table rows
  const rows = [
    { name: 'Flour',              pct: '100%',                    grams: flour },
    { name: 'Water',              pct: hydration + '%',            grams: water },
    { name: 'Salt',               pct: saltPct.toFixed(1) + '%',   grams: salt  },
    { name: 'Yeast (active dry)', pct: yeastPct.toFixed(2) + '%',  grams: yeast },
  ];
  if (oilPct > 0) rows.push({ name: 'Olive oil', pct: oilPct.toFixed(1) + '%', grams: oil });

  document.getElementById('calc-table').innerHTML = rows
    .map(r => `<tr><td>${r.name}</td><td class="pct">${r.pct}</td><td>${r.grams}g</td></tr>`)
    .join('');

  // Preset note
  document.getElementById('calc-notes').innerHTML =
    `<strong>${CALC_PRESETS[currentPreset].name} note:</strong> ${CALC_PRESETS[currentPreset].note}`;
}

// ── INIT ─────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  renderPizza();
  renderRecipes();
  applyCbFilters();
  renderCalcPresets();
  updateCalc();
});
