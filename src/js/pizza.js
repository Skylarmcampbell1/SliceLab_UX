/* ═══════════════════════════════════════════════════════════
   SliceLab — src/js/pizza.js
   Pizza tab: card render, Level 2 style detail, Level 3 from style.
   Depends on: STYLES (data/styles.js), RECIPES (data/recipes.js),
               buildRecipeBody() (cookbook.js)
   ═══════════════════════════════════════════════════════════ */

// ── LEVEL 1 — RENDER PIZZA GRID ───────────────────────────

function renderPizza() {
  const grid = document.getElementById('pizza-grid');
  grid.innerHTML = '';
  STYLES.forEach((s, i) => {
    const card = document.createElement('div');
    card.className = 'pizza-card card-enter';
    card.dataset.filter = s.filterTags.join(' ');
    card.style.animationDelay = (i * 0.04) + 's';
    card.onclick = () => openStyleDetail(s.id, card);

    const imgHtml = s.image
      ? `<img class="pizza-card-image" src="${s.image}" alt="${s.title}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
         <div class="pizza-card-image-fallback" style="display:none;"><span>${s.title}</span></div>`
      : `<div class="pizza-card-image-fallback"><span>${s.title}</span></div>`;

    // Character LEFT, Hydration RIGHT
    card.innerHTML = `
      ${imgHtml}
      <div class="pizza-card-body">
        <div class="pizza-card-name">${s.title}</div>
        <div class="pizza-card-liner">${s.liner}</div>
        <div class="pizza-card-stats">
          <div class="pizza-card-stat">
            <span class="pizza-stat-label">Character</span>
            <span class="pizza-stat-value">${s.character}</span>
          </div>
          <div class="pizza-card-stat">
            <span class="pizza-stat-label">Hydration</span>
            <span class="pizza-stat-value hydration">${s.hydration}</span>
          </div>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
  document.getElementById('pizza-count').textContent = STYLES.length + ' styles';
}

// ── LEVEL 2 — STYLE DETAIL MODAL ─────────────────────────

function openStyleDetail(id, cardEl) {
  const s = STYLES.find(x => x.id === id);
  if (!s) return;
  const first = cardEl.getBoundingClientRect();

  // Hero image
  document.getElementById('sd-hero-wrap').innerHTML = s.image
    ? `<img class="style-detail-hero" src="${s.image}" alt="${s.title}" onerror="this.style.display='none';">`
    : `<div class="style-detail-hero-fallback"></div>`;

  document.getElementById('sd-title').textContent = s.title;
  document.getElementById('sd-meta').innerHTML = `
    <span class="badge ${s.badgeClass}">${s.badge}</span>
    <span style="font-family:'DM Mono',monospace;font-size:10px;color:var(--text3);">${s.origin}</span>
  `;

  // Linked recipes
  const matched = RECIPES.filter(r => s.recipeIds.includes(r.id));
  const recipeHTML = matched.length > 0
    ? matched.map(r => {
        const parts = r.source.split('·').map(x => x.trim());
        return `
          <div class="sd-recipe-card" onclick="openRecipeFromStyle('${r.id}')">
            <div class="sd-recipe-main">
              <div class="sd-recipe-title">${r.title}</div>
              <div class="sd-recipe-author">${parts[0]}${parts[1] ? ' · ' + parts[1] : ''}</div>
              <div class="sd-recipe-diff">${r.differentiator}</div>
            </div>
            <div class="sd-recipe-meta">
              <span class="sd-recipe-hydration">${r.hydration}</span>
              <span class="sd-recipe-time">${r.totalTime}</span>
            </div>
            <span class="sd-recipe-arrow">→</span>
          </div>`;
      }).join('')
    : `<div class="sd-no-recipes">No recipes yet for this style.</div>`;

  document.getElementById('sd-body').innerHTML = `
    <div class="sd-specs">
      ${s.specs.map(sp => `
        <div class="sd-spec">
          <div class="sd-spec-label">${sp.label}</div>
          <div class="sd-spec-value${sp.hot ? ' hot' : ''}">${sp.value}</div>
        </div>`).join('')}
    </div>
    <div class="sd-notes">${s.notes}</div>
    <div class="sd-section-label">Recipes for this style</div>
    <div class="sd-recipes-grid">${recipeHTML}</div>
  `;

  // FLIP animation
  const detail = document.getElementById('style-detail');
  const overlay = document.getElementById('style-overlay');
  detail.classList.add('open');
  const vw = window.innerWidth, vh = window.innerHeight;
  const targetW = Math.min(680, vw - 48);
  const targetH = Math.min(vh - 60, 760);
  detail.style.cssText = `transition:none;left:${first.left}px;top:${first.top}px;width:${first.width}px;height:${first.height}px;opacity:0;border-radius:12px;`;
  overlay.classList.add('open');
  requestAnimationFrame(() => { requestAnimationFrame(() => {
    detail.style.transition = 'left .35s cubic-bezier(.34,1.2,.64,1),top .35s cubic-bezier(.34,1.2,.64,1),width .35s cubic-bezier(.34,1.2,.64,1),height .35s cubic-bezier(.34,1.2,.64,1),opacity .25s ease,border-radius .3s ease';
    detail.style.left = `${(vw - targetW) / 2}px`;
    detail.style.top = `${(vh - targetH) / 2}px`;
    detail.style.width = `${targetW}px`;
    detail.style.height = `${targetH}px`;
    detail.style.opacity = '1';
    detail.style.borderRadius = '16px';
    overlay.classList.add('visible');
  }); });
}

function closeStyleDetail() {
  const detail = document.getElementById('style-detail');
  const overlay = document.getElementById('style-overlay');
  detail.style.transition = 'opacity .2s ease,transform .2s ease';
  detail.style.opacity = '0';
  detail.style.transform = 'scale(.97)';
  overlay.classList.remove('visible');
  setTimeout(() => {
    detail.classList.remove('open');
    detail.style.transform = '';
    overlay.classList.remove('open');
  }, 220);
}

// ── LEVEL 3 — RECIPE FROM STYLE MODAL ────────────────────

function openRecipeFromStyle(recipeId) {
  const r = RECIPES.find(x => x.id === recipeId);
  if (!r) return;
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
  const overlay = document.getElementById('flip-overlay');
  expanded.classList.add('open');
  overlay.classList.add('open');
  const vw = window.innerWidth, vh = window.innerHeight;
  const targetW = Math.min(640, vw - 48);
  const targetH = Math.min(vh - 80, 680);
  expanded.style.cssText = `transition:none;left:${(vw-targetW)/2}px;top:${(vh-targetH)/2}px;width:${targetW}px;height:${targetH}px;opacity:0;transform:scale(.96);`;
  requestAnimationFrame(() => { requestAnimationFrame(() => {
    expanded.style.transition = 'opacity .25s ease,transform .25s cubic-bezier(.34,1.2,.64,1)';
    expanded.style.opacity = '1';
    expanded.style.transform = 'scale(1)';
    overlay.classList.add('visible');
  }); });
}
