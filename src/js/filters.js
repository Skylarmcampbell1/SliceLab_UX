/* ═══════════════════════════════════════════════════════════
   SliceLab — src/js/filters.js
   Dropdown filter engine. Handles both Pizza and Cookbook tabs.
   Depends on: nothing (reads DOM data attributes only)
   ═══════════════════════════════════════════════════════════ */

// ── STATE ─────────────────────────────────────────────────
const cbFilters = { mealType: 'all', ingredient: 'all', dietary: 'all' };
let pizzaFilter = 'all';

// ── DROPDOWN OPEN/CLOSE ───────────────────────────────────

// Toggle one dropdown open, close all others
function toggleFdd(id) {
  const isOpen = document.getElementById(id).classList.contains('open');
  document.querySelectorAll('.fdd').forEach(d => d.classList.remove('open'));
  if (!isOpen) document.getElementById(id).classList.add('open');
}

// Close all dropdowns when clicking outside
document.addEventListener('click', e => {
  if (!e.target.closest('.fdd')) {
    document.querySelectorAll('.fdd').forEach(d => d.classList.remove('open'));
  }
});

// ── DROPDOWN BUTTON STATE ─────────────────────────────────

// Update button label, highlight state, and checkmarks
function updateFddBtn(fddId, val, defaultLabel) {
  const fdd = document.getElementById(fddId);
  const btn = fdd.querySelector('.fdd-btn');
  const labelEl = btn.querySelector('.fdd-label');
  const isAll = val === 'all';
  const displayVal = val.charAt(0).toUpperCase() + val.slice(1).replace(/-/g, ' ');
  labelEl.textContent = isAll ? defaultLabel : defaultLabel + ': ' + displayVal;
  btn.classList.toggle('has-selection', !isAll);
  fdd.querySelectorAll('.fdd-option').forEach(o => {
    o.classList.toggle('selected', o.dataset.val === val);
  });
}

// ── COOKBOOK FILTERS ──────────────────────────────────────

function setCbFilter(dim, val, fddId, optEl) {
  cbFilters[dim] = val;
  const labels = { mealType: 'Meal Type', ingredient: 'Ingredient', dietary: 'Dietary' };
  updateFddBtn(fddId, val, labels[dim]);
  document.getElementById(fddId).classList.remove('open');
  applyCbFilters();
}

function applyCbFilters() {
  const cards = document.querySelectorAll('#recipes-grid .recipe-card');
  let count = 0;
  cards.forEach(card => {
    const mealOk = cbFilters.mealType === 'all' || (card.dataset.mealtype || '').includes(cbFilters.mealType);
    const ingOk  = cbFilters.ingredient === 'all' || (card.dataset.ingredient || '').includes(cbFilters.ingredient);
    const dietOk = cbFilters.dietary === 'all' || (card.dataset.dietary || '').includes(cbFilters.dietary);
    const show = mealOk && ingOk && dietOk;
    card.style.display = show ? '' : 'none';
    if (show) count++;
  });
  document.getElementById('recipes-count').textContent = count + ' recipes';
  document.getElementById('no-results').style.display = count === 0 ? 'block' : 'none';
  const anyActive = Object.values(cbFilters).some(v => v !== 'all');
  const clearBtn = document.getElementById('cb-clear');
  if (clearBtn) clearBtn.classList.toggle('visible', anyActive);
}

function clearCbFilters() {
  cbFilters.mealType = 'all';
  cbFilters.ingredient = 'all';
  cbFilters.dietary = 'all';
  updateFddBtn('fdd-mealtype', 'all', 'Meal Type');
  updateFddBtn('fdd-ingredient', 'all', 'Ingredient');
  updateFddBtn('fdd-dietary', 'all', 'Dietary');
  applyCbFilters();
}

// ── PIZZA FILTER ──────────────────────────────────────────

function filterPizzaDd(val, optEl) {
  pizzaFilter = val;
  updateFddBtn('fdd-pizzastyle', val, 'Pizza Style');
  document.getElementById('fdd-pizzastyle').classList.remove('open');
  const cards = document.querySelectorAll('#pizza-grid .pizza-card');
  let count = 0;
  cards.forEach(card => {
    const show = val === 'all' || (card.dataset.filter || '').includes(val);
    card.style.display = show ? '' : 'none';
    if (show) count++;
  });
  document.getElementById('pizza-count').textContent = count + ' styles';
  const clearBtn = document.getElementById('pizza-clear');
  if (clearBtn) clearBtn.classList.toggle('visible', val !== 'all');
}

function clearPizzaFilter() {
  filterPizzaDd('all', null);
}
