// =========================================================================
// 1. STORE & PRODUCT DATA
// =========================================================================
const CATEGORIES = ['All', 'Dairy', 'Bakery', 'Produce', 'Drinks', 'Meat & Fish', 'Sweets'];

const PRODUCTS = [
  { id: 'p1', name: 'Fresh Milk 3.2% (1L)', nameKa: 'სანტე რძე 3.2% (1ლ)', price: 5.40, category: 'Dairy', emoji: '🥛', section: 'dairy', desc: 'Natural pasteurized whole milk for everyday use.' },
  { id: 'p2', name: 'Sulguni Cheese (400g)', nameKa: 'სულგუნი იმერული (400გ)', price: 11.90, category: 'Dairy', emoji: '🧀', section: 'dairy', desc: 'Traditional Georgian brined cheese, fresh batch.' },
  { id: 'p3', name: 'Natural Yogurt (400g)', nameKa: 'მაწონი სოფლის ნობათი', price: 3.60, category: 'Dairy', emoji: '🥣', section: 'dairy', desc: 'Creamy fermented yogurt with live cultures.' },
  { id: 'p4', name: 'Hot Shotis Puri Bread', nameKa: 'შოთის პური ცხელი', price: 1.50, category: 'Bakery', emoji: '🥖', section: 'bakery', desc: 'Crispy clay-oven baked traditional Georgian bread.' },
  { id: 'p5', name: 'Imeretian Khachapuri', nameKa: 'იმერული ხაჭაპური', price: 6.80, category: 'Bakery', emoji: '🥧', section: 'bakery', desc: 'Freshly baked warm cheese-filled pastry.' },
  { id: 'p6', name: 'Butter Croissant', nameKa: 'კრუასანი კარაქით', price: 2.90, category: 'Bakery', emoji: '🥐', section: 'bakery', desc: 'Flaky French pastry made with real butter.' },
  { id: 'p7', name: 'Red Apples (1kg)', nameKa: 'წითელი ვაშლი (1კგ)', price: 3.80, category: 'Produce', emoji: '🍎', section: 'produce', desc: 'Sweet and crisp orchard-picked red apples.' },
  { id: 'p8', name: 'Bananas (1kg)', nameKa: 'ბანანი ეკვადორული (1კგ)', price: 4.95, category: 'Produce', emoji: '🍌', section: 'produce', desc: 'Ripe yellow bananas, rich in potassium.' },
  { id: 'p9', name: 'Pink Tomatoes (1kg)', nameKa: 'პომიდორი ვარდისფერი (1კგ)', price: 5.20, category: 'Produce', emoji: '🍅', section: 'produce', desc: 'Juicy greenhouse-grown pink tomatoes.' },
  { id: 'p10', name: 'Hass Avocado (1pc)', nameKa: 'ავოკადო ჰასი (1ც)', price: 4.50, category: 'Produce', emoji: '🥑', section: 'produce', desc: 'Ripe ready-to-eat avocado for salads and toast.' },
  { id: 'p11', name: 'Borjomi Mineral Water (0.5L)', nameKa: 'ბორჯომი მინერალური (0.5ლ)', price: 2.10, category: 'Drinks', emoji: '💧', section: 'drinks', desc: 'Natural volcanic sparkling mineral water.' },
  { id: 'p12', name: '100% Orange Juice (1L)', nameKa: 'ფორთოხლის წვენი 100%', price: 6.40, category: 'Drinks', emoji: '🧃', section: 'drinks', desc: 'Pure squeezed orange juice with no added sugar.' },
  { id: 'p13', name: 'Espresso Coffee Beans (250g)', nameKa: 'ყავა Espresso (250გ)', price: 16.50, category: 'Drinks', emoji: '☕', section: 'drinks', desc: '100% Arabica medium-dark roasted coffee beans.' },
  { id: 'p14', name: 'Chilled Chicken Fillet (1kg)', nameKa: 'ქათმის ფილე გაციებული (1კგ)', price: 14.90, category: 'Meat & Fish', emoji: '🍗', section: 'meat', desc: 'Boneless, skinless fresh chicken breast fillet.' },
  { id: 'p15', name: 'Atlantic Salmon Fillet (300g)', nameKa: 'ორაგულის ფილე (300გ)', price: 22.80, category: 'Meat & Fish', emoji: '🐟', section: 'meat', desc: 'Fresh Norwegian salmon fillet portion.' },
  { id: 'p16', name: 'Dark Chocolate 70%', nameKa: 'შავი შოკოლადი 70%', price: 5.90, category: 'Sweets', emoji: '🍫', section: 'sweets', desc: 'Belgian dark chocolate bar with roasted almonds.' },
  { id: 'p17', name: 'Honey Walnut Cake', nameKa: 'თაფლიანი კექსი', price: 4.20, category: 'Sweets', emoji: '🧁', section: 'sweets', desc: 'Soft sponge cake with natural honey and walnuts.' },
  { id: 'p18', name: 'Spring Still Water (1.5L)', nameKa: 'ბაკურიანი წყალი (1.5ლ)', price: 1.45, category: 'Drinks', emoji: '🥤', section: 'drinks', desc: 'Pure mountain spring drinking water.' },
  { id: 'p19', name: 'Walnut Churchkhela (1pc)', nameKa: 'ნიგვზის ჩურჩხელა (1ც)', price: 4.50, category: 'Sweets', emoji: '🥜', section: 'sweets', desc: 'Traditional Georgian grape juice and walnut sweet.' },
  { id: 'p20', name: 'Tarragon Lemonade (0.5L)', nameKa: 'ტარხუნის ლიმონათი (0.5ლ)', price: 2.50, category: 'Drinks', emoji: '🍾', section: 'drinks', desc: 'Classic Georgian sparkling tarragon-flavored lemonade.' }
];

// Grid size: 12 cols x 9 rows (0 = walkable, 1 = shelf/obstacle)
const STORES = {
  saburtalo: {
    id: 'saburtalo',
    name: 'XL Market — Saburtalo Flagship',
    cols: 12,
    rows: 9,
    entrance: { x: 1, y: 8 },
    sections: {
      produce: { label: 'Produce', color: '#22c55e', rect: { x: 1, y: 5, w: 2, h: 2 }, target: { x: 3, y: 5 } },
      bakery:  { label: 'Bakery', color: '#f59e0b', rect: { x: 1, y: 1, w: 2, h: 2 }, target: { x: 3, y: 2 } },
      dairy:   { label: 'Dairy', color: '#3b82f6', rect: { x: 5, y: 1, w: 2, h: 3 }, target: { x: 4, y: 2 } },
      meat:    { label: 'Meat & Fish', color: '#ef4444', rect: { x: 9, y: 1, w: 2, h: 3 }, target: { x: 8, y: 2 } },
      drinks:  { label: 'Drinks', color: '#06b6d4', rect: { x: 5, y: 5, w: 2, h: 2 }, target: { x: 4, y: 6 } },
      sweets:  { label: 'Sweets', color: '#a855f7', rect: { x: 9, y: 5, w: 2, h: 2 }, target: { x: 8, y: 6 } }
    }
  },
  vake: {
    id: 'vake',
    name: 'XL Market — Vake Express',
    cols: 12,
    rows: 9,
    entrance: { x: 6, y: 8 },
    sections: {
      bakery:  { label: 'Bakery', color: '#f59e0b', rect: { x: 1, y: 5, w: 2, h: 2 }, target: { x: 3, y: 6 } },
      produce: { label: 'Produce', color: '#22c55e', rect: { x: 9, y: 5, w: 2, h: 2 }, target: { x: 8, y: 6 } },
      sweets:  { label: 'Sweets', color: '#a855f7', rect: { x: 1, y: 1, w: 2, h: 2 }, target: { x: 3, y: 2 } },
      drinks:  { label: 'Drinks', color: '#06b6d4', rect: { x: 5, y: 1, w: 2, h: 3 }, target: { x: 4, y: 2 } },
      dairy:   { label: 'Dairy', color: '#3b82f6', rect: { x: 9, y: 1, w: 2, h: 3 }, target: { x: 8, y: 2 } },
      meat:    { label: 'Meat & Fish', color: '#ef4444', rect: { x: 5, y: 5, w: 2, h: 2 }, target: { x: 4, y: 6 } }
    }
  }
};

// =========================================================================
// 2. APPLICATION STATE
// =========================================================================
const state = {
  activeTab: 'products',
  selectedCategory: 'All',
  searchQuery: '',
  scannedStoreId: null,
  selectedProductId: null,
  routeProductId: null,
  userPos: { x: 1, y: 8 },
  heading: 0,
  compassActive: false,
  cameraStream: null
};

const TAB_ORDER = ['products', 'search', 'qr', 'map'];

// =========================================================================
// 3. DOM HELPERS & TOAST
// =========================================================================
const $ = (id) => document.getElementById(id);
let toastTimer = null;

function showToast(msg) {
  const el = $('toastEl');
  el.textContent = msg;
  el.classList.remove('opacity-0', '-translate-y-2');
  el.classList.add('opacity-100', 'translate-y-0');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove('opacity-100', 'translate-y-0');
    el.classList.add('opacity-0', '-translate-y-2');
  }, 2400);
}

// =========================================================================
// 4. NAVIGATION (4-TAB FACEBOOK-STYLE BOTTOM BAR WITH TRANSITIONS)
// =========================================================================
function switchTab(nextTab) {
  if (state.activeTab === nextTab) return;
  const prevIdx = TAB_ORDER.indexOf(state.activeTab);
  const nextIdx = TAB_ORDER.indexOf(nextTab);

  document.querySelectorAll('.page-view').forEach((sec) => {
    sec.classList.remove('active', 'exit-left');
  });

  const prevEl = $('page-' + state.activeTab);
  const nextEl = $('page-' + nextTab);

  if (prevEl && nextIdx > prevIdx) {
    prevEl.classList.add('exit-left');
  }
  if (nextEl) {
    nextEl.classList.add('active');
  }

  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === nextTab);
  });

  state.activeTab = nextTab;

  if (nextTab === 'map') {
    renderMapPage();
    enableLiveSensors(false);
  }
}

// =========================================================================
// 5. PAGE 1 (PRODUCT LIST) & PAGE 2 (SEARCH)
// =========================================================================
function renderCategoryPills() {
  const container = $('categoryPills');
  container.innerHTML = '';
  CATEGORIES.forEach((cat) => {
    const active = state.selectedCategory === cat;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `btn-tactile shrink-0 px-3 py-1.5 rounded-full text-xs font-bold border ${
      active
        ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
        : 'bg-white text-slate-600 border-slate-200 hover:border-teal-300'
    }`;
    btn.textContent = cat;
    btn.addEventListener('click', () => {
      state.selectedCategory = cat;
      renderCategoryPills();
      renderProductList();
      $('page-products').scrollTo({ top: 0, behavior: 'smooth' });
    });
    container.appendChild(btn);
  });
}

function createProductRow(product) {
  const store = state.scannedStoreId ? STORES[state.scannedStoreId] : null;
  const sectionName = store && store.sections[product.section]
    ? store.sections[product.section].label
    : product.category;

  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'product-card w-full text-left bg-white rounded-2xl border border-slate-200 p-3 flex items-center justify-between gap-3';
  card.innerHTML = `
    <div class="flex items-center gap-3 min-w-0">
      <div class="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-2xl shrink-0">
        ${product.emoji}
      </div>
      <div class="min-w-0">
        <p class="text-sm font-bold text-slate-900 truncate">${product.name}</p>
        <p class="text-[11px] font-medium text-slate-600 truncate">${product.nameKa}</p>
        <p class="text-[10px] font-medium text-slate-400 truncate mt-0.5">${sectionName}</p>
      </div>
    </div>
    <div class="flex items-center gap-2 shrink-0">
      <span class="px-2.5 py-1 rounded-xl bg-teal-50 text-teal-700 text-xs font-extrabold border border-teal-100">
        ${product.price.toFixed(2)} ₾
      </span>
      <i data-lucide="chevron-right" class="w-4 h-4 text-slate-400"></i>
    </div>
  `;
  card.addEventListener('click', () => openProductModal(product.id));
  return card;
}

function renderProductList() {
  const container = $('productListContainer');
  const filtered = state.selectedCategory === 'All'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === state.selectedCategory);

  $('productCountBadge').textContent = `${filtered.length}`;
  container.innerHTML = '';
  filtered.forEach((p) => container.appendChild(createProductRow(p)));
  if (window.lucide) lucide.createIcons();
}

function renderSearchResults() {
  const q = state.searchQuery.trim().toLowerCase();
  const container = $('searchResultsContainer');
  const meta = $('searchMeta');
  const clearBtn = $('clearSearchBtn');

  if (q.length > 0) {
    clearBtn.classList.remove('hidden');
    clearBtn.classList.add('flex');
  } else {
    clearBtn.classList.add('hidden');
    clearBtn.classList.remove('flex');
  }

  const matches = q
    ? PRODUCTS.filter((p) => p.name.toLowerCase().includes(q) || p.nameKa.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
    : PRODUCTS.slice(0, 6);

  meta.textContent = q
    ? `Found ${matches.length} product(s) for "${state.searchQuery}"`
    : 'Popular Products';

  container.innerHTML = '';
  if (matches.length === 0) {
    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-slate-200 p-6 text-center">
        <p class="text-sm font-bold text-slate-700">No products found</p>
        <p class="text-xs text-slate-400 mt-1">Try a different search keyword</p>
      </div>
    `;
  } else {
    matches.forEach((p) => container.appendChild(createProductRow(p)));
  }
  if (window.lucide) lucide.createIcons();
}

// =========================================================================
// 6. PRODUCT DETAIL MODAL & "find product route"
// =========================================================================
function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  state.selectedProductId = productId;
  $('modalProductEmoji').textContent = product.emoji;
  $('modalProductName').textContent = product.name;
  $('modalProductNameKa').textContent = product.nameKa;
  $('modalProductPrice').textContent = `${product.price.toFixed(2)} ₾`;
  $('modalProductCategory').textContent = product.category;
  $('modalProductDesc').textContent = product.desc;
  $('modalScanWarning').classList.add('hidden');

  $('productModal').classList.add('open');
}

function closeProductModal() {
  $('productModal').classList.remove('open');
}

function handleFindProductRoute() {
  if (!state.scannedStoreId) {
    $('modalScanWarning').classList.remove('hidden');
    return;
  }
  state.routeProductId = state.selectedProductId;
  closeProductModal();
  switchTab('map');
  showToast('Shortest route calculated!');
}

// =========================================================================
// 7. PAGE 3 (QR SCANNER + CAMERA ACCESS + MINI MAP)
// =========================================================================
let qrScanTimer = null;
const nativeBarcodeDetector = ('BarcodeDetector' in window)
  ? new window.BarcodeDetector({ formats: ['qr_code'] })
  : null;

function stopQrScanLoop() {
  if (qrScanTimer) {
    clearTimeout(qrScanTimer);
    qrScanTimer = null;
  }
}

function stopCameraStream() {
  stopQrScanLoop();
  if (state.cameraStream) {
    state.cameraStream.getTracks().forEach((t) => t.stop());
    state.cameraStream = null;
  }
  const videoEl = $('qrVideo');
  videoEl.srcObject = null;
  videoEl.classList.add('hidden');
  $('cameraPlaceholder').classList.remove('hidden');
}

function buildDynamicStoreFromQr(rawText) {
  const clean = String(rawText || '').trim();
  // 1. If QR contains a full JSON map payload, load its exact layout
  try {
    const parsed = JSON.parse(clean);
    if (parsed && typeof parsed === 'object' && parsed.sections) {
      const dynId = parsed.id || 'custom_qr';
      STORES[dynId] = {
        id: dynId,
        name: parsed.name || 'Scanned QR Map',
        cols: parsed.cols || 12,
        rows: parsed.rows || 9,
        entrance: parsed.entrance || { x: 1, y: 8 },
        sections: parsed.sections,
        qrPayload: clean
      };
      return dynId;
    }
  } catch (e) { /* not JSON, handle as URL or custom QR text */ }

  // 2. Match explicit store keywords only if present
  const lower = clean.toLowerCase();
  if (lower === 'vake' || lower.includes('xl_vake') || lower.includes('vake express')) return 'vake';
  if (lower === 'saburtalo' || lower.includes('xl_saburtalo') || lower.includes('saburtalo flagship')) return 'saburtalo';

  // 3. Build a unique map specifically representing the scanned QR content
  let displayTitle = clean;
  try {
    const urlObj = new URL(clean);
    displayTitle = urlObj.hostname.replace(/^www\./, '') + (urlObj.pathname !== '/' ? urlObj.pathname : '');
  } catch (e) { /* plain text QR */ }

  let hash = 0;
  for (let i = 0; i < clean.length; i++) {
    hash = ((hash << 5) - hash + clean.charCodeAt(i)) | 0;
  }
  const variant = Math.abs(hash) % 2;

  const dynId = 'scanned_qr_map';
  STORES[dynId] = {
    id: dynId,
    name: displayTitle.length > 34 ? displayTitle.slice(0, 34) + '…' : displayTitle,
    qrPayload: clean,
    cols: 12,
    rows: 9,
    entrance: variant === 0 ? { x: 5, y: 8 } : { x: 2, y: 8 },
    sections: variant === 0 ? {
      produce: { label: 'Produce', color: '#22c55e', rect: { x: 1, y: 1, w: 2, h: 3 }, target: { x: 3, y: 2 } },
      dairy:   { label: 'Dairy', color: '#3b82f6', rect: { x: 5, y: 1, w: 2, h: 2 }, target: { x: 4, y: 2 } },
      bakery:  { label: 'Bakery', color: '#f59e0b', rect: { x: 9, y: 1, w: 2, h: 3 }, target: { x: 8, y: 2 } },
      drinks:  { label: 'Drinks', color: '#06b6d4', rect: { x: 1, y: 5, w: 2, h: 2 }, target: { x: 3, y: 6 } },
      meat:    { label: 'Meat & Fish', color: '#ef4444', rect: { x: 5, y: 5, w: 2, h: 2 }, target: { x: 4, y: 6 } },
      sweets:  { label: 'Sweets', color: '#a855f7', rect: { x: 9, y: 5, w: 2, h: 2 }, target: { x: 8, y: 6 } }
    } : {
      drinks:  { label: 'Drinks', color: '#06b6d4', rect: { x: 1, y: 1, w: 2, h: 2 }, target: { x: 3, y: 2 } },
      meat:    { label: 'Meat & Fish', color: '#ef4444', rect: { x: 5, y: 1, w: 2, h: 3 }, target: { x: 4, y: 2 } },
      sweets:  { label: 'Sweets', color: '#a855f7', rect: { x: 9, y: 1, w: 2, h: 2 }, target: { x: 8, y: 2 } },
      bakery:  { label: 'Bakery', color: '#f59e0b', rect: { x: 1, y: 5, w: 2, h: 2 }, target: { x: 3, y: 6 } },
      produce: { label: 'Produce', color: '#22c55e', rect: { x: 5, y: 5, w: 2, h: 2 }, target: { x: 4, y: 6 } },
      dairy:   { label: 'Dairy', color: '#3b82f6', rect: { x: 9, y: 5, w: 2, h: 2 }, target: { x: 8, y: 6 } }
    }
  };
  return dynId;
}

function handleDecodedQr(rawText) {
  const clean = String(rawText || '').trim();
  if (!clean) return false;
  const matchedId = buildDynamicStoreFromQr(clean);
  $('scannerLiveBadge').textContent = 'QR Code detected!';
  $('scannerLiveBadge').className = 'text-[11px] font-bold text-emerald-400';
  stopCameraStream();
  scanMarketStore(matchedId);
  return true;
}

async function decodeCanvasOrVideo(source, width, height) {
  if (nativeBarcodeDetector) {
    try {
      const codes = await nativeBarcodeDetector.detect(source);
      if (codes && codes.length > 0 && codes[0].rawValue) {
        return codes[0].rawValue;
      }
    } catch (e) { /* fallback to jsQR */ }
  }
  if (typeof window.jsQR === 'function') {
    const canvasEl = $('qrCanvas');
    const ctx = canvasEl.getContext('2d', { willReadFrequently: true });

    // 1. Try crisp center crop first (where user aims inside viewfinder)
    const cropSize = Math.min(width, height);
    const sx = Math.floor((width - cropSize) / 2);
    const sy = Math.floor((height - cropSize) / 2);
    const targetCrop = Math.min(720, cropSize);
    if (targetCrop > 0) {
      canvasEl.width = targetCrop;
      canvasEl.height = targetCrop;
      ctx.drawImage(source, sx, sy, cropSize, cropSize, 0, 0, targetCrop, targetCrop);
      const cropData = ctx.getImageData(0, 0, targetCrop, targetCrop);
      const cropCode = window.jsQR(cropData.data, targetCrop, targetCrop, { inversionAttempts: 'attemptBoth' });
      if (cropCode && cropCode.data) return cropCode.data;
    }

    // 2. Fallback to full frame
    const maxDim = 960;
    const scale = Math.min(1, maxDim / Math.max(width, height));
    const w = Math.max(1, Math.round(width * scale));
    const h = Math.max(1, Math.round(height * scale));
    canvasEl.width = w;
    canvasEl.height = h;
    ctx.drawImage(source, 0, 0, w, h);
    const imageData = ctx.getImageData(0, 0, w, h);
    const code = window.jsQR(imageData.data, w, h, { inversionAttempts: 'attemptBoth' });
    if (code && code.data) return code.data;
  }
  return null;
}

function startQrScanLoop() {
  stopQrScanLoop();
  const videoEl = $('qrVideo');

  const scanFrame = async () => {
    if (!state.cameraStream) return;
    if (videoEl.readyState >= 2 && videoEl.videoWidth > 0) {
      const decoded = await decodeCanvasOrVideo(videoEl, videoEl.videoWidth, videoEl.videoHeight);
      if (decoded && handleDecodedQr(decoded)) return;
    }
    qrScanTimer = setTimeout(scanFrame, 150);
  };
  qrScanTimer = setTimeout(scanFrame, 150);
}

async function requestCameraAccess() {
  const statusEl = $('cameraStatusText');
  const subEl = $('cameraSubText');
  const videoEl = $('qrVideo');
  const placeholderEl = $('cameraPlaceholder');

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    statusEl.textContent = 'Camera Unavailable';
    subEl.textContent = 'Open this app over HTTPS or upload a QR image below.';
    showToast('Camera unavailable in this browser');
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: { ideal: 'environment' },
        width: { ideal: 1280 },
        height: { ideal: 720 }
      },
      audio: false
    });
    state.cameraStream = stream;
    videoEl.srcObject = stream;
    await videoEl.play();
    videoEl.classList.remove('hidden');
    placeholderEl.classList.add('hidden');
    $('scannerLiveBadge').textContent = 'Scanning for QR code...';
    $('scannerLiveBadge').className = 'text-[11px] font-semibold text-teal-400';
    startQrScanLoop();
    showToast('Camera active — point at a store QR code');
  } catch (err) {
    statusEl.textContent = 'Camera Permission Denied';
    subEl.textContent = 'Allow camera access in browser settings or upload a QR image below.';
    showToast('Could not access camera');
  }
}

function handleQrFileUpload(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const img = new Image();
  const url = URL.createObjectURL(file);
  img.onload = async () => {
    const decoded = await decodeCanvasOrVideo(img, img.naturalWidth, img.naturalHeight);
    URL.revokeObjectURL(url);
    if (!decoded || !handleDecodedQr(decoded)) {
      showToast('No QR code found in that image');
    }
  };
  img.onerror = () => {
    URL.revokeObjectURL(url);
    showToast('Could not read image');
  };
  img.src = url;
  e.target.value = '';
}

function scanMarketStore(storeId) {
  const store = STORES[storeId];
  if (!store) return;

  state.scannedStoreId = storeId;
  state.userPos = { ...store.entrance };
  state.routeProductId = null;

  // Update header & hide onboarding banner
  $('headerStoreSubtitle').innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span> ${store.name}`;
  $('headerStoreSubtitle').classList.remove('text-amber-600');
  $('headerStoreSubtitle').classList.add('text-emerald-700');
  $('headerScanBtnText').textContent = 'Switch Map';
  $('scanPromptBanner').classList.add('hidden');

  // Show mini map preview
  $('miniMapCard').classList.remove('hidden');
  $('miniMapStoreTitle').textContent = store.name;
  const subtitleEl = $('miniMapCard').querySelector('p.text-slate-500');
  if (subtitleEl) {
    subtitleEl.textContent = store.qrPayload
      ? `Scanned QR: ${store.qrPayload}`
      : 'Exact digital layout of your current store';
  }
  renderStoreSvg('miniMapSvg', store, 360, 220, false);

  const legend = $('miniMapSections');
  legend.innerHTML = '';
  Object.values(store.sections).forEach((sec) => {
    const item = document.createElement('div');
    item.className = 'flex items-center gap-1.5 bg-slate-50 px-2 py-1.5 rounded-lg border border-slate-200';
    item.innerHTML = `<span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${sec.color}"></span><span class="font-semibold text-slate-700 truncate">${sec.label}</span>`;
    legend.appendChild(item);
  });

  renderProductList();
  showToast(`Map loaded: ${store.name}`);
  setTimeout(() => {
    const card = $('miniMapCard');
    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 120);
}

// =========================================================================
// 8. A* / BFS SHORTEST PATH & 2D SVG MAP RENDERING
// =========================================================================
function buildGrid(store) {
  const grid = Array.from({ length: store.rows }, () => Array(store.cols).fill(0));
  Object.values(store.sections).forEach((sec) => {
    const { x, y, w, h } = sec.rect;
    for (let r = y; r < y + h; r++) {
      for (let c = x; c < x + w; c++) {
        if (r >= 0 && r < store.rows && c >= 0 && c < store.cols) {
          grid[r][c] = 1;
        }
      }
    }
  });
  return grid;
}

function findShortestPath(store, start, goal) {
  const grid = buildGrid(store);
  const key = (p) => `${p.x},${p.y}`;
  const queue = [start];
  const visited = new Set([key(start)]);
  const parent = {};
  const dirs = [
    { x: 1, y: 0 },
    { x: -1, y: 0 },
    { x: 0, y: 1 },
    { x: 0, y: -1 }
  ];

  while (queue.length > 0) {
    const cur = queue.shift();
    if (cur.x === goal.x && cur.y === goal.y) {
      const path = [];
      let step = cur;
      while (step) {
        path.unshift(step);
        step = parent[key(step)];
      }
      return path;
    }
    for (const d of dirs) {
      const nx = cur.x + d.x;
      const ny = cur.y + d.y;
      if (nx < 0 || nx >= store.cols || ny < 0 || ny >= store.rows) continue;
      if (grid[ny][nx] === 1) continue;
      const nk = `${nx},${ny}`;
      if (visited.has(nk)) continue;
      visited.add(nk);
      parent[nk] = cur;
      queue.push({ x: nx, y: ny });
    }
  }
  return [start];
}

function renderStoreSvg(svgId, store, width, height, interactiveMode) {
  const svg = $(svgId);
  const cellW = width / store.cols;
  const cellH = height / store.rows;

  let html = `<rect x="0" y="0" width="${width}" height="${height}" fill="#f8fafc" rx="12" />`;

  // Subtle floor grid
  for (let c = 1; c < store.cols; c++) {
    html += `<line x1="${c * cellW}" y1="0" x2="${c * cellW}" y2="${height}" stroke="#e2e8f0" stroke-width="0.8" />`;
  }
  for (let r = 1; r < store.rows; r++) {
    html += `<line x1="0" y1="${r * cellH}" x2="${width}" y2="${r * cellH}" stroke="#e2e8f0" stroke-width="0.8" />`;
  }

  // Store Shelves / Sections
  Object.entries(store.sections).forEach(([secKey, sec]) => {
    const rx = sec.rect.x * cellW + 3;
    const ry = sec.rect.y * cellH + 3;
    const rw = sec.rect.w * cellW - 6;
    const rh = sec.rect.h * cellH - 6;
    const isTargetSec = interactiveMode && state.routeProductId &&
      PRODUCTS.find((p) => p.id === state.routeProductId)?.section === secKey;

    html += `
      <rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" rx="8"
            fill="${sec.color}22" stroke="${sec.color}" stroke-width="${isTargetSec ? 3 : 1.5}" />
      <text x="${rx + rw / 2}" y="${ry + rh / 2 + 3}" text-anchor="middle"
            font-size="${interactiveMode ? 9.5 : 8}" font-weight="700" fill="#0f172a">
        ${sec.label.split(' ')[0]}
      </text>
    `;
  });

  // Entrance marker
  const ex = (store.entrance.x + 0.5) * cellW;
  const ey = (store.entrance.y + 0.5) * cellH;
  html += `<text x="${ex}" y="${ey + 4}" text-anchor="middle" font-size="9" font-weight="800" fill="#64748b">ENTRANCE</text>`;

  // Shortest Path Route (if active)
  if (interactiveMode && state.routeProductId) {
    const targetProduct = PRODUCTS.find((p) => p.id === state.routeProductId);
    const targetSec = targetProduct ? store.sections[targetProduct.section] : null;
    if (targetSec) {
      const path = findShortestPath(store, state.userPos, targetSec.target);
      if (path.length > 1) {
        const pts = path.map((p) => `${(p.x + 0.5) * cellW},${(p.y + 0.5) * cellH}`).join(' ');
        html += `<polyline points="${pts}" fill="none" stroke="#0f766e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="route-path-animated" />`;
      }
      const tx = (targetSec.target.x + 0.5) * cellW;
      const ty = (targetSec.target.y + 0.5) * cellH;
      html += `
        <circle cx="${tx}" cy="${ty}" r="11" fill="#0f766e" stroke="#ffffff" stroke-width="2.5" />
        <text x="${tx}" y="${ty + 4}" text-anchor="middle" font-size="12">${targetProduct.emoji}</text>
      `;

      const distMeters = Math.max(1, (path.length - 1) * 2.5);
      $('routeMetrics').textContent = `Distance: ~${distMeters.toFixed(1)} m (${path.length - 1} steps)`;
    }
  }

  // User 2D GPS Position + Directional Cone (rotates on the fixed map)
  const ux = (state.userPos.x + 0.5) * cellW;
  const uy = (state.userPos.y + 0.5) * cellH;
  html += `
    <g id="${interactiveMode ? 'userGpsMarker' : 'miniUserGpsMarker'}" data-ux="${ux}" data-uy="${uy}" transform="translate(${ux}, ${uy}) rotate(${state.heading})">
      <polygon points="0,-24 -12,4 12,4" fill="rgba(20, 184, 166, 0.34)" />
      <circle cx="0" cy="0" r="9" fill="rgba(20, 184, 166, 0.35)" class="gps-ring" />
      <circle cx="0" cy="0" r="6.5" fill="#0f766e" stroke="#ffffff" stroke-width="2" />
    </g>
  `;

  svg.innerHTML = html;
}

function renderMapPage() {
  const unscanned = $('mapUnscannedState');
  const active = $('mapActiveState');

  if (!state.scannedStoreId) {
    unscanned.classList.remove('hidden');
    active.classList.add('hidden');
    active.classList.remove('flex');
    return;
  }

  const store = STORES[state.scannedStoreId];
  unscanned.classList.add('hidden');
  active.classList.remove('hidden');
  active.classList.add('flex');
  $('mapStoreBadge').textContent = store.name;

  // Active route banner
  const routeBanner = $('activeRouteBanner');
  if (state.routeProductId) {
    const prod = PRODUCTS.find((p) => p.id === state.routeProductId);
    if (prod) {
      routeBanner.classList.remove('hidden');
      $('routeTargetEmoji').textContent = prod.emoji;
      $('routeTargetName').textContent = prod.name;
    }
  } else {
    routeBanner.classList.add('hidden');
  }

  renderStoreSvg('fullMapSvg', store, 400, 300, true);
  applyHeadingRotation();
}

let stepCount = 0;
let lastStepTime = 0;
let lastAccelMag = 9.81;

function applyHeadingRotation() {
  $('headingBadge').textContent = `${Math.round(state.heading)}°`;
  // Keep the map stationary and rotate only the user location pointer/cone
  $('mapRotatableLayer').style.transform = 'rotate(0deg)';
  $('compassNeedle').style.transform = `rotate(${state.heading}deg)`;
  const marker = $('userGpsMarker');
  if (marker) {
    const ux = marker.getAttribute('data-ux');
    const uy = marker.getAttribute('data-uy');
    marker.setAttribute('transform', `translate(${ux}, ${uy}) rotate(${state.heading})`);
  }
}

function advanceUserOneStep() {
  if (!state.scannedStoreId) return;
  const store = STORES[state.scannedStoreId];
  const grid = buildGrid(store);
  const rad = (state.heading * Math.PI) / 180;
  const dx = Math.round(Math.sin(rad));
  const dy = Math.round(-Math.cos(rad));

  const tryMove = (tx, ty) => (
    tx >= 0 && tx < store.cols && ty >= 0 && ty < store.rows && grid[ty][tx] === 0
  );

  let nx = state.userPos.x + dx;
  let ny = state.userPos.y + dy;

  if (!tryMove(nx, ny)) {
    // Slide along open aisle axis if angled toward a shelf
    if (dx !== 0 && tryMove(state.userPos.x + dx, state.userPos.y)) {
      nx = state.userPos.x + dx;
      ny = state.userPos.y;
    } else if (dy !== 0 && tryMove(state.userPos.x, state.userPos.y + dy)) {
      nx = state.userPos.x;
      ny = state.userPos.y + dy;
    } else {
      return;
    }
  }

  state.userPos = { x: nx, y: ny };
  stepCount += 1;
  const badge = $('stepCountBadge');
  if (badge) badge.textContent = `${stepCount} steps`;
  renderMapPage();

  if (state.routeProductId) {
    const prod = PRODUCTS.find((p) => p.id === state.routeProductId);
    const sec = prod ? store.sections[prod.section] : null;
    if (sec && nx === sec.target.x && ny === sec.target.y) {
      showToast(`Arrived at: ${prod.name}!`);
    }
  }
}

function handleDeviceOrientation(event) {
  if (!state.compassActive) return;
  let heading = null;
  if (typeof event.webkitCompassHeading === 'number') {
    heading = event.webkitCompassHeading;
  } else if (typeof event.alpha === 'number') {
    heading = (360 - event.alpha) % 360;
  }
  if (heading !== null && !Number.isNaN(heading)) {
    state.heading = (heading + 360) % 360;
    applyHeadingRotation();
  }
}

function handleDeviceMotion(event) {
  if (!state.compassActive || !state.scannedStoreId || state.activeTab !== 'map') return;
  const acc = event.accelerationIncludingGravity || event.acceleration;
  if (!acc) return;
  const x = acc.x || 0;
  const y = acc.y || 0;
  const z = acc.z || 0;
  const mag = Math.sqrt(x * x + y * y + z * z);
  const delta = Math.abs(mag - lastAccelMag);
  lastAccelMag = mag;

  const now = Date.now();
  if (delta > 2.2 && now - lastStepTime > 480) {
    lastStepTime = now;
    advanceUserOneStep();
  }
}

async function enableLiveSensors(fromUserTap = false) {
  if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
    if (!fromUserTap) {
      $('compassBtnLabel').textContent = 'Enable Live GPS';
      $('sensorStatusText').textContent = 'Tap "Enable Live GPS" for motion & compass';
      return;
    }
    try {
      const orientPerm = await DeviceOrientationEvent.requestPermission();
      if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
        await DeviceMotionEvent.requestPermission();
      }
      if (orientPerm !== 'granted') {
        showToast('Sensor permission denied');
        return;
      }
    } catch (e) {
      showToast('Could not enable sensors');
      return;
    }
  }

  if (!state.compassActive) {
    state.compassActive = true;
    window.addEventListener('deviceorientationabsolute', handleDeviceOrientation);
    window.addEventListener('deviceorientation', handleDeviceOrientation);
    window.addEventListener('devicemotion', handleDeviceMotion);
  }
  $('compassBtnLabel').textContent = 'Live GPS ON';
  $('sensorStatusText').textContent = 'Live 2D GPS: turn or walk with your phone';
  if (fromUserTap) showToast('Live 2D GPS sensors active');
}

function toggleCompass() {
  if (state.compassActive) {
    state.compassActive = false;
    window.removeEventListener('deviceorientationabsolute', handleDeviceOrientation);
    window.removeEventListener('deviceorientation', handleDeviceOrientation);
    window.removeEventListener('devicemotion', handleDeviceMotion);
    $('compassBtnLabel').textContent = 'Enable Live GPS';
    $('sensorStatusText').textContent = 'Live GPS paused';
    showToast('Live GPS paused');
  } else {
    enableLiveSensors(true);
  }
}

// =========================================================================
// 9. EVENT LISTENERS & INITIALIZATION
// =========================================================================
document.querySelectorAll('.nav-tab').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

$('headerScanBtn').addEventListener('click', () => switchTab('qr'));
$('bannerGoScanBtn').addEventListener('click', () => switchTab('qr'));
$('mapEmptyGoScanBtn').addEventListener('click', () => switchTab('qr'));
$('openFullMapBtn').addEventListener('click', () => switchTab('map'));

$('searchInput').addEventListener('input', (e) => {
  state.searchQuery = e.target.value;
  renderSearchResults();
});

$('clearSearchBtn').addEventListener('click', () => {
  state.searchQuery = '';
  $('searchInput').value = '';
  renderSearchResults();
});

document.querySelectorAll('.quick-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    state.searchQuery = chip.dataset.quickSearch;
    $('searchInput').value = state.searchQuery;
    renderSearchResults();
  });
});

$('closeModalBtn').addEventListener('click', closeProductModal);
$('productModal').addEventListener('click', (e) => {
  if (e.target === $('productModal')) closeProductModal();
});

$('findRouteBtn').addEventListener('click', handleFindProductRoute);
$('modalGoScanBtn').addEventListener('click', () => {
  closeProductModal();
  switchTab('qr');
});

$('requestCameraBtn').addEventListener('click', requestCameraAccess);
$('qrFileInput').addEventListener('change', handleQrFileUpload);

$('clearRouteBtn').addEventListener('click', () => {
  state.routeProductId = null;
  renderMapPage();
});

$('enableCompassBtn').addEventListener('click', toggleCompass);

$('resetMapViewBtn').addEventListener('click', () => {
  state.heading = 0;
  stepCount = 0;
  const badge = $('stepCountBadge');
  if (badge) badge.textContent = '0 steps';
  if (state.scannedStoreId) {
    state.userPos = { ...STORES[state.scannedStoreId].entrance };
  }
  renderMapPage();
  showToast('Map reset to entrance');
});

// Lift bottom nav above Tiiny.host free footer banner when hosted on tiiny.site/tiiny.host
if (window.location && /tiiny\./i.test(window.location.hostname)) {
  const nav = document.querySelector('.bottom-nav');
  if (nav) nav.style.paddingBottom = '58px';
}

// Boot
renderCategoryPills();
renderProductList();
renderSearchResults();
if (window.lucide) lucide.createIcons();