// =========================================================================
// ESTADO DE LA APLICACIÓN
// =========================================================================
const state = {
  activeCategory: 'all',
  searchQuery: '',
  cart: {}, // { key: { key, name, variantLabel, price, qty } }
  includeTip: false,
  splitPeople: 1,
};

// Referencias DOM
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const categoryPills = document.getElementById('categoryPills');
const menuContainer = document.getElementById('menuContainer');
const floatingBar = document.getElementById('floatingBar');
const floatingCount = document.getElementById('floatingCount');
const floatingTotal = document.getElementById('floatingTotal');
const openCartBtn = document.getElementById('openCartBtn');
const cartModal = document.getElementById('cartModal');
const cartBackdrop = document.getElementById('cartBackdrop');
const closeCartBtn = document.getElementById('closeCartBtn');
const continueBrowsingBtn = document.getElementById('continueBrowsingBtn');
const cartItemsList = document.getElementById('cartItemsList');
const cartSubtotal = document.getElementById('cartSubtotal');
const tipToggle = document.getElementById('tipToggle');
const cartTip = document.getElementById('cartTip');
const cartFinalTotal = document.getElementById('cartFinalTotal');
const splitMinusBtn = document.getElementById('splitMinusBtn');
const splitPlusBtn = document.getElementById('splitPlusBtn');
const splitCount = document.getElementById('splitCount');
const perPersonAmount = document.getElementById('perPersonAmount');
const clearCartBtn = document.getElementById('clearCartBtn');

// =========================================================================
// UTILIDADES
// =========================================================================
function formatCLP(amount) {
  return '$' + Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function normalizeText(str) {
  return (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// =========================================================================
// RENDERIZADO DE PESTAÑAS DE CATEGORÍAS
// =========================================================================
function renderCategoryPills() {
  const pills = [{ id: 'all', title: 'Todo' }, ...MENU_DATA.map((c) => ({ id: c.id, title: c.title }))];

  categoryPills.innerHTML = pills
    .map((pill) => {
      const isActive = state.activeCategory === pill.id;
      return `
        <button
          type="button"
          role="tab"
          aria-selected="${isActive}"
          data-cat="${pill.id}"
          class="shrink-0 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition border ${
            isActive
              ? 'bg-burgundy text-white border-burgundy shadow-sm'
              : 'bg-white text-charcoal/85 border-warmborder hover:border-burgundy/50 hover:text-burgundy'
          }"
        >
          ${escapeHtml(pill.title)}
        </button>
      `;
    })
    .join('');
}

// =========================================================================
// RENDERIZADO DEL MENÚ
// =========================================================================
function renderMenu() {
  const query = normalizeText(state.searchQuery.trim());
  let html = '';
  let totalMatches = 0;

  const categoriesToShow =
    state.activeCategory === 'all'
      ? MENU_DATA
      : MENU_DATA.filter((cat) => cat.id === state.activeCategory);

  categoriesToShow.forEach((cat) => {
    let catHtml = '';
    let catMatches = 0;

    cat.subcategories.forEach((sub) => {
      const filteredItems = sub.items.filter((item) => {
        if (!query) return true;
        const hay = normalizeText(
          `${cat.title} ${sub.title || ''} ${item.name} ${item.desc || ''} ${
            item.variants ? item.variants.map((v) => v.label).join(' ') : ''
          }`
        );
        return hay.includes(query);
      });

      if (filteredItems.length === 0) return;

      catMatches += filteredItems.length;
      totalMatches += filteredItems.length;

      if (sub.title) {
        catHtml += `
          <h3 class="font-serif text-lg font-semibold text-burgundy/90 mt-5 mb-2.5 flex items-center gap-2">
            <span>${escapeHtml(sub.title)}</span>
            <span class="flex-1 h-[1px] bg-warmborder"></span>
          </h3>
        `;
      }

      if (sub.callout) {
        catHtml += `
          <div class="mb-3 bg-gold-light border border-gold/30 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-charcoal/90 leading-relaxed">
            <span class="font-bold text-burgundy">${escapeHtml(sub.callout.label)}:</span>
            ${escapeHtml(sub.callout.text)}
          </div>
        `;
      }

      catHtml += `<div class="space-y-2.5">`;
      filteredItems.forEach((item) => {
        catHtml += renderItemCard(item);
      });
      catHtml += `</div>`;
    });

    if (catMatches > 0) {
      html += `
        <section id="sec-${cat.id}" class="scroll-mt-32">
          <div class="flex items-center gap-3 mb-3">
            <h2 class="font-serif text-2xl font-bold text-burgundy tracking-tight">
              ${escapeHtml(cat.title)}
            </h2>
            <div class="flex-1 h-[1px] bg-burgundy/20"></div>
          </div>
          ${catHtml}
        </section>
      `;
    }
  });

  if (totalMatches === 0) {
    html = `
      <div class="bg-white border border-warmborder rounded-2xl p-8 text-center space-y-3">
        <div class="w-12 h-12 mx-auto rounded-full bg-parchment flex items-center justify-center text-burgundy">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 105.5 5.5a7.5 7.5 0 0011.15 11.15z"/>
          </svg>
        </div>
        <p class="font-serif text-lg font-bold text-charcoal">No encontramos resultados</p>
        <p class="text-sm text-muted">Intenta buscar con otra palabra o explora todas las categorías.</p>
        <button
          type="button"
          id="resetFiltersBtn"
          class="mt-2 px-4 py-2 rounded-xl bg-burgundy text-white text-sm font-semibold hover:bg-burgundy-dark transition"
        >
          Ver toda la carta
        </button>
      </div>
    `;
  }

  menuContainer.innerHTML = html;

  const resetBtn = document.getElementById('resetFiltersBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.searchQuery = '';
      state.activeCategory = 'all';
      searchInput.value = '';
      clearSearchBtn.classList.add('hidden');
      renderCategoryPills();
      renderMenu();
    });
  }
}

function renderItemCard(item) {
  if (!item.variants) {
    const key = item.id;
    const qty = state.cart[key]?.qty || 0;
    return `
      <article class="bg-white border border-warmborder rounded-xl px-4 py-3.5 shadow-[0_1px_2px_rgba(38,32,30,0.03)] flex items-start justify-between gap-3">
        <div class="min-w-0 flex-1">
          <h4 class="font-semibold text-[15px] text-charcoal leading-snug">${escapeHtml(item.name)}</h4>
          ${
            item.desc
              ? `<p class="text-xs sm:text-[13px] text-muted mt-1 leading-relaxed">${escapeHtml(item.desc)}</p>`
              : ''
          }
        </div>
        <div class="flex items-center gap-2.5 shrink-0 pt-0.5">
          <span class="font-bold text-[15px] text-burgundy tabular-nums">${formatCLP(item.price)}</span>
          ${renderAddControl(key, item.name, '', item.price, qty)}
        </div>
      </article>
    `;
  }

  const variantsHtml = item.variants
    .map((variant, idx) => {
      const key = `${item.id}__${idx}`;
      const qty = state.cart[key]?.qty || 0;
      return `
        <div class="flex items-center justify-between gap-2 pt-2 mt-2 border-t border-warmborder/60 first:border-t-0 first:pt-0 first:mt-0">
          <span class="text-xs sm:text-[13px] font-medium text-muted">${escapeHtml(variant.label)}</span>
          <div class="flex items-center gap-2.5 shrink-0">
            <span class="font-bold text-sm sm:text-[15px] text-burgundy tabular-nums">${formatCLP(variant.price)}</span>
            ${renderAddControl(key, item.name, variant.label, variant.price, qty)}
          </div>
        </div>
      `;
    })
    .join('');

  return `
    <article class="bg-white border border-warmborder rounded-xl px-4 py-3.5 shadow-[0_1px_2px_rgba(38,32,30,0.03)]">
      <div class="mb-2.5">
        <h4 class="font-semibold text-[15px] text-charcoal leading-snug">${escapeHtml(item.name)}</h4>
        ${
          item.desc
            ? `<p class="text-xs sm:text-[13px] text-muted mt-1 leading-relaxed">${escapeHtml(item.desc)}</p>`
            : ''
        }
      </div>
      <div class="bg-parchment/60 rounded-lg px-3 py-2 border border-warmborder/60">
        ${variantsHtml}
      </div>
    </article>
  `;
}

function renderAddControl(key, name, variantLabel, price, qty) {
  if (qty === 0) {
    return `
      <button
        type="button"
        data-action="add"
        data-key="${escapeHtml(key)}"
        data-name="${escapeHtml(name)}"
        data-variant="${escapeHtml(variantLabel)}"
        data-price="${price}"
        aria-label="Agregar ${escapeHtml(name)} ${escapeHtml(variantLabel)}"
        class="w-8 h-8 rounded-lg bg-burgundy-light text-burgundy hover:bg-burgundy hover:text-white active:scale-95 flex items-center justify-center font-bold text-lg leading-none transition"
      >+</button>
    `;
  }

  return `
    <div class="inline-flex items-center bg-burgundy text-white rounded-lg overflow-hidden h-8 shadow-sm">
      <button
        type="button"
        data-action="dec"
        data-key="${escapeHtml(key)}"
        aria-label="Quitar uno"
        class="w-7 h-full flex items-center justify-center hover:bg-burgundy-dark active:scale-95 font-bold text-sm transition"
      >−</button>
      <span class="min-w-[20px] text-center text-xs font-bold tabular-nums">${qty}</span>
      <button
        type="button"
        data-action="inc"
        data-key="${escapeHtml(key)}"
        aria-label="Agregar uno"
        class="w-7 h-full flex items-center justify-center hover:bg-burgundy-dark active:scale-95 font-bold text-sm transition"
      >+</button>
    </div>
  `;
}

// =========================================================================
// LÓGICA DEL CARRITO / ESTIMADOR DE CUENTA
// =========================================================================
function addItem(key, name, variantLabel, price) {
  if (state.cart[key]) {
    state.cart[key].qty += 1;
  } else {
    state.cart[key] = { key, name, variantLabel, price: Number(price), qty: 1 };
  }
  syncUI();
}

function updateQty(key, delta) {
  if (!state.cart[key]) return;
  state.cart[key].qty += delta;
  if (state.cart[key].qty <= 0) {
    delete state.cart[key];
  }
  syncUI();
}

function removeItem(key) {
  delete state.cart[key];
  syncUI();
}

function clearCart() {
  state.cart = {};
  state.splitPeople = 1;
  syncUI();
  closeCartModal();
}

function getCartTotals() {
  const items = Object.values(state.cart);
  const count = items.reduce((acc, it) => acc + it.qty, 0);
  const subtotal = items.reduce((acc, it) => acc + it.price * it.qty, 0);
  const tip = state.includeTip ? Math.round(subtotal * 0.1) : 0;
  const finalTotal = subtotal + tip;
  return { items, count, subtotal, tip, finalTotal };
}

function renderFloatingBar() {
  const { count, finalTotal } = getCartTotals();
  floatingCount.textContent = count;
  floatingTotal.textContent = formatCLP(finalTotal);

  if (count > 0) {
    floatingBar.classList.remove('translate-y-28', 'opacity-0');
    floatingBar.classList.add('translate-y-0', 'opacity-100');
  } else {
    floatingBar.classList.add('translate-y-28', 'opacity-0');
    floatingBar.classList.remove('translate-y-0', 'opacity-100');
  }
}

function renderCartModal() {
  const { items, subtotal, tip, finalTotal } = getCartTotals();

  if (items.length === 0) {
    cartItemsList.innerHTML = `
      <div class="text-center py-8 text-muted text-sm">
        Tu lista está vacía. Agrega platos o tragos con el botón <strong class="text-burgundy">+</strong>.
      </div>
    `;
  } else {
    cartItemsList.innerHTML = items
      .map(
        (it) => `
        <div class="bg-white border border-warmborder rounded-xl p-3 flex items-center justify-between gap-3">
          <div class="min-w-0 flex-1">
            <p class="font-semibold text-sm text-charcoal leading-snug">
              ${escapeHtml(it.name)}
              ${it.variantLabel ? `<span class="text-xs font-normal text-muted">(${escapeHtml(it.variantLabel)})</span>` : ''}
            </p>
            <p class="text-xs text-burgundy font-bold mt-0.5 tabular-nums">
              ${formatCLP(it.price * it.qty)}
              <span class="text-muted font-normal">${it.qty > 1 ? `· ${formatCLP(it.price)} c/u` : ''}</span>
            </p>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <div class="inline-flex items-center bg-parchment border border-warmborder rounded-lg h-8">
              <button
                type="button"
                data-cart-action="dec"
                data-key="${escapeHtml(it.key)}"
                aria-label="Disminuir"
                class="w-7 h-full flex items-center justify-center font-bold text-charcoal hover:text-burgundy"
              >−</button>
              <span class="min-w-[20px] text-center text-xs font-bold tabular-nums">${it.qty}</span>
              <button
                type="button"
                data-cart-action="inc"
                data-key="${escapeHtml(it.key)}"
                aria-label="Aumentar"
                class="w-7 h-full flex items-center justify-center font-bold text-charcoal hover:text-burgundy"
              >+</button>
            </div>
            <button
              type="button"
              data-cart-action="remove"
              data-key="${escapeHtml(it.key)}"
              aria-label="Eliminar producto"
              class="w-8 h-8 rounded-lg text-muted hover:text-burgundy hover:bg-burgundy-light flex items-center justify-center transition"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3m-9 0h10"/>
              </svg>
            </button>
          </div>
        </div>
      `
      )
      .join('');
  }

  cartSubtotal.textContent = formatCLP(subtotal);
  cartTip.textContent = formatCLP(tip);
  cartFinalTotal.textContent = formatCLP(finalTotal);
  splitCount.textContent = state.splitPeople;
  const perPerson = state.splitPeople > 0 ? Math.ceil(finalTotal / state.splitPeople) : finalTotal;
  perPersonAmount.textContent = `${formatCLP(perPerson)} por persona`;
}

function openCartModal() {
  renderCartModal();
  cartModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeCartModal() {
  cartModal.classList.add('hidden');
  document.body.style.overflow = '';
}

function syncUI() {
  renderMenu();
  renderFloatingBar();
  if (!cartModal.classList.contains('hidden')) {
    renderCartModal();
  }
}

// =========================================================================
// EVENTOS
// =========================================================================
searchInput.addEventListener('input', (e) => {
  state.searchQuery = e.target.value;
  clearSearchBtn.classList.toggle('hidden', !state.searchQuery);
  renderMenu();
});

clearSearchBtn.addEventListener('click', () => {
  state.searchQuery = '';
  searchInput.value = '';
  clearSearchBtn.classList.add('hidden');
  searchInput.focus();
  renderMenu();
});

categoryPills.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-cat]');
  if (!btn) return;
  state.activeCategory = btn.dataset.cat;
  renderCategoryPills();
  renderMenu();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

menuContainer.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  const { action, key, name, variant, price } = btn.dataset;
  if (action === 'add') {
    addItem(key, name, variant, price);
  } else if (action === 'inc') {
    updateQty(key, 1);
  } else if (action === 'dec') {
    updateQty(key, -1);
  }
});

cartItemsList.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-cart-action]');
  if (!btn) return;
  const { cartAction, key } = btn.dataset;
  if (cartAction === 'inc') updateQty(key, 1);
  if (cartAction === 'dec') updateQty(key, -1);
  if (cartAction === 'remove') removeItem(key);
});

openCartBtn.addEventListener('click', openCartModal);
closeCartBtn.addEventListener('click', closeCartModal);
continueBrowsingBtn.addEventListener('click', closeCartModal);
cartBackdrop.addEventListener('click', closeCartModal);

tipToggle.addEventListener('change', (e) => {
  state.includeTip = e.target.checked;
  renderFloatingBar();
  renderCartModal();
});

splitMinusBtn.addEventListener('click', () => {
  if (state.splitPeople > 1) {
    state.splitPeople -= 1;
    renderCartModal();
  }
});

splitPlusBtn.addEventListener('click', () => {
  if (state.splitPeople < 30) {
    state.splitPeople += 1;
    renderCartModal();
  }
});

clearCartBtn.addEventListener('click', clearCart);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !cartModal.classList.contains('hidden')) {
    closeCartModal();
  }
});

// =========================================================================
// INICIALIZACIÓN
// =========================================================================
renderCategoryPills();
renderMenu();
renderFloatingBar();
