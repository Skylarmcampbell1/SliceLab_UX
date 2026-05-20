/* ═══════════════════════════════════════════════════════════
   SliceLab — src/js/cookbook.js
   Cookbook tab: card render, expanded recipe view.
   Depends on: RECIPES (data/recipes.js)
   ═══════════════════════════════════════════════════════════ */

// ── RENDER COOKBOOK GRID ──────────────────────────────────

function renderRecipes() {
  const grid = document.getElementById('recipes-grid');
  grid.innerHTML = '';
  let count = 0;

  RECIPES.forEach((r, i) => {
    // Skip pizza doughs — they belong to the Pizza tab
    if (r.cookbookHidden) return;
    count++;

    const card = document.createElement('div');
    card.className = 'recipe-card card-enter';
    card.dataset.mealtype = (r.tags.mealType || []).join(' ');
    card.dataset.ingredient = (r.tags.ingredient || []).join(' ');
    card.dataset.dietary = (r.tags.dietary || []).join(' ');
    card.style.animationDelay = (count * 0.02) + 's';
    card.onclick = () => openExpanded(r.id, card);

    const dots = [1,2,3].map(d =>
      `<div class="diff-dot ${d <= r.difficulty ? 'filled' : ''}"></div>`
    ).join('');

    const parts = r.source.split('·').map(s => s.trim());
    const brand = parts[0];
    const author = parts[1] || '';

    // Tag pills — ingredient + dietary, skip bread-dough (too generic), max 3
    const tagPills = [...(r.tags.ingredient || []), ...(r.tags.dietary || [])]
      .filter(t => t !== 'bread-dough')
      .slice(0, 3)
      .map(t => `<span class="recipe-tag">${t}</span>`)
      .join('');

    card.innerHTML = `
      <div class="recipe-card-top">
        <div class="recipe-card-title">${r.title}</div>
        <span class="recipe-card-source">${brand}</span>
      </div>
      ${author ? `<div style="font-size:10px;color:var(--text3);font-family:'DM Mono',monospace;margin-top:-4px;">${author}</div>` : ''}
      <div class="recipe-card-desc">${r.differentiator}</div>
      ${tagPills ? `<div class="recipe-card-tags">${tagPills}</div>` : ''}
      <div class="recipe-card-stats">
        <div class="recipe-card-stat">
          <span class="recipe-card-stat-label">Time</span>
          <span class="recipe-card-stat-value neutral">${r.totalTime}</span>
        </div>
        <div class="recipe-card-stat" style="margin-left:auto;">
          <div class="diff-dots">${dots}</div>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  document.getElementById('recipes-count').textContent = count + ' recipes';
}

// ── SHARED RECIPE BODY BUILDER ────────────────────────────
// Used by both cookbook.js (openExpanded) and pizza.js (openRecipeFromStyle)

function buildRecipeBody(r) {
  const hasIngredients = r.ingredients && r.ingredients.length > 0;
  const hasSteps = r.steps && r.steps.length > 0;
  return `
    <div class="exp-specs">
      <div class="exp-spec"><div class="exp-spec-label">Time</div><div class="exp-spec-value">${r.totalTime}</div></div>
      <div class="exp-spec"><div class="exp-spec-label">Temp</div><div class="exp-spec-value hot">${r.ovenTemp || '—'}</div></div>
      <div class="exp-spec"><div class="exp-spec-label">Bake</div><div class="exp-spec-value">${r.bakeTime || '—'}</div></div>
      <div class="exp-spec"><div class="exp-spec-label">Yield</div><div class="exp-spec-value">${r.yield || '—'}</div></div>
      <div class="exp-spec"><div class="exp-spec-label">Ferment</div><div class="exp-spec-value">${r.ferment || '—'}</div></div>
      <div class="exp-spec"><div class="exp-spec-label">Hydration</div><div class="exp-spec-value hot">${r.hydration || '—'}</div></div>
    </div>
    ${hasIngredients ? `
      <div class="exp-section-title">Ingredients</div>
      <ul class="exp-ingredients">
        ${r.ingredients.map(ing => `
          <li><span>${ing.name}</span><span class="exp-ing-amount">${ing.amount}</span></li>
        `).join('')}
      </ul>` : ''}
    ${hasSteps ? `
      <div class="exp-section-title">Method</div>
      <ol class="exp-steps">
        ${r.steps.map((step, i) => `
          <li><span class="exp-step-num">0${i + 1}</span><span>${step}</span></li>
        `).join('')}
      </ol>` : ''}
    ${r.notes ? `
      <div class="exp-section-title">Notes</div>
      <div class="exp-notes"><strong>Note:</strong> ${r.notes}</div>` : ''}
    <div class="exp-section-title">My notes</div>
    <div class="exp-personal-notes" style="color:var(--text3);font-style:italic;">
      No notes yet — add your own observations after testing.
    </div>
  `;
}

// ── OPEN RECIPE EXPANDED ──────────────────────────────────

function openExpanded(id, cardEl) {
  const r = RECIPES.find(x => x.id === id);
  if (!r) return;
  const first = cardEl.getBoundingClientRect();
  const sourceLink = r.sourceUrl
    ? `<a href="${r.sourceUrl}" style="color:var(--red-light);" target="_blank">${r.source} ↗</a>`
    : r.source;

  document.getElementById('exp-title').textContent = r.title;
  document.getElementById('exp-meta').innerHTML = `
    <span class="exp-source-tag">${r.style}</span>
    <span style="font-size:11px;color:var(--text2);font-family:'DM Mono',monospace;">${sourceLink}</span>
  `;
  document.getElementById('exp-body').innerHTML = buildRecipeBody(r);

  const expanded = document.getElementById('recipe-expanded');
  expanded.classList.add('open');
  const vw = window.innerWidth, vh = window.innerHeight;
  const targetW = Math.min(640, vw - 48);
  const targetH = Math.min(vh - 80, 680);
  expanded.style.cssText = `transition:none;left:${first.left}px;top:${first.top}px;width:${first.width}px;height:${first.height}px;opacity:0;border-radius:10px;`;

  const overlay = document.getElementById('flip-overlay');
  overlay.classList.add('open');
  requestAnimationFrame(() => { requestAnimationFrame(() => {
    expanded.style.transition = 'left .35s cubic-bezier(.34,1.2,.64,1),top .35s cubic-bezier(.34,1.2,.64,1),width .35s cubic-bezier(.34,1.2,.64,1),height .35s cubic-bezier(.34,1.2,.64,1),opacity .25s ease,border-radius .3s ease';
    expanded.style.left = `${(vw - targetW) / 2}px`;
    expanded.style.top = `${(vh - targetH) / 2}px`;
    expanded.style.width = `${targetW}px`;
    expanded.style.height = `${targetH}px`;
    expanded.style.opacity = '1';
    expanded.style.borderRadius = '16px';
    overlay.classList.add('visible');
  }); });
}

function closeExpanded() {
  const expanded = document.getElementById('recipe-expanded');
  const overlay = document.getElementById('flip-overlay');
  expanded.style.transition = 'opacity .2s ease,transform .2s ease';
  expanded.style.opacity = '0';
  expanded.style.transform = 'scale(.95)';
  overlay.classList.remove('visible');
  setTimeout(() => {
    expanded.classList.remove('open');
    expanded.style.transform = '';
    overlay.classList.remove('open');
  }, 220);
}

// ── SHARED VIEW SWITCHER ──────────────────────────────────

function showView(name, tab) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('view-' + name).classList.add('active');
  tab.classList.add('active');
}
