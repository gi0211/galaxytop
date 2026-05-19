// ===== SIDEBAR =====
function openSidebar() {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('sidebar-overlay').classList.add('open');
  document.getElementById('hamburger-btn').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebar-overlay').classList.remove('open');
  document.getElementById('hamburger-btn').classList.remove('open');
  document.body.style.overflow = '';
}

// ===== PAYMENT GATEWAY TAB SWITCHER =====
function switchPgTab(tabId, el) {
  // Hide all panels
  document.querySelectorAll('.pg-panel').forEach(p => p.classList.remove('active'));
  // Deactivate all tabs
  document.querySelectorAll('.pg-cat-tab').forEach(t => t.classList.remove('active'));
  // Activate selected
  const panel = document.getElementById('pg-panel-' + tabId);
  if (panel) panel.classList.add('active');
  if (el) el.classList.add('active');
}

// ===== GAMES DATA =====
const GAMES = [
  { id: 'ml', img: 'assets/ml.jpg', name: 'Mobile Legends', cat: 'moba', thumb: 'gt-ml', emoji: '⚔️', meta: 'MOBA • Moonton', badge: 'hot', fields: [{ label: 'User ID', ph: 'Contoh: 12345678' }, { label: 'Zone ID', ph: 'Contoh: 1234' }], currency: 'Diamonds', pkgs: [
    { amt: 11, price: 3500 }, { amt: 22, price: 7000 }, { amt: 56, price: 16500 },
    { amt: 112, price: 32500 }, { amt: 222, price: 65000, bonus: '+5%' }, { amt: 336, price: 95000 },
    { amt: 570, price: 155000, bonus: '+8%' }, { amt: 1144, price: 300000, bonus: '+10%' },
    { amt: 2195, price: 580000, bonus: '+12%' }
  ]},
  { id: 'ff', img: 'assets/ff.png', name: 'Free Fire', cat: 'fps', thumb: 'gt-ff', emoji: '🔥', meta: 'Battle Royale • Garena', badge: 'hot', fields: [{ label: 'Player ID', ph: 'Contoh: 123456789' }], currency: 'Diamonds', pkgs: [
    { amt: 70, price: 15000 }, { amt: 140, price: 29000 }, { amt: 355, price: 72000 },
    { amt: 720, price: 145000, bonus: '+5%' }, { amt: 1450, price: 290000, bonus: '+8%' },
    { amt: 2180, price: 435000, bonus: '+10%' }
  ]},
  { id: 'pubg', img: 'assets/pubg.png', name: 'PUBG Mobile', cat: 'fps', thumb: 'gt-pubg', emoji: '🎯', meta: 'Battle Royale • Tencent', badge: null, fields: [{ label: 'Character ID', ph: 'Contoh: 5123456789' }], currency: 'UC', pkgs: [
    { amt: 60, price: 15000 }, { amt: 120, price: 28000 }, { amt: 325, price: 75000 },
    { amt: 660, price: 150000, bonus: '+5%' }, { amt: 1800, price: 400000, bonus: '+10%' }
  ]},
  { id: 'genshin', img: 'assets/Genshin.png', name: 'Genshin Impact', cat: 'rpg', thumb: 'gt-genshin', emoji: '🌟', meta: 'RPG Gacha • HoYoverse', badge: 'promo', fields: [{ label: 'UID Genshin', ph: 'Contoh: 801234567' }, { label: 'Server', ph: 'Asia / America / Europe / TW-HK-MO' }], currency: 'Genesis Crystals', pkgs: [
    { amt: 60, price: 15000 }, { amt: 300, price: 75000 }, { amt: 980, price: 240000 },
    { amt: 1980, price: 480000, bonus: '+5%' }, { amt: 3280, price: 780000, bonus: '+8%' },
    { amt: 6480, price: 1540000, bonus: '+12%' }
  ]},
  { id: 'valorant', img: 'assets/valorant.jpg', name: 'Valorant', cat: 'fps', thumb: 'gt-valorant', emoji: '🎮', meta: 'FPS • Riot Games', badge: 'new', fields: [{ label: 'Riot ID', ph: 'Contoh: username#ID' }], currency: 'VP', pkgs: [
    { amt: 475, price: 75000 }, { amt: 1000, price: 150000 }, { amt: 2050, price: 300000, bonus: '+5%' },
    { amt: 3650, price: 510000, bonus: '+8%' }, { amt: 5350, price: 750000, bonus: '+10%' }
  ]},
  { id: 'cod', img: 'assets/cod.jpg', name: 'COD Mobile', cat: 'fps', thumb: 'gt-cod', emoji: '💥', meta: 'FPS • Activision', badge: null, fields: [{ label: 'Player ID', ph: 'Contoh: UID12345678' }], currency: 'CP', pkgs: [
    { amt: 80, price: 18000 }, { amt: 400, price: 90000 }, { amt: 800, price: 175000, bonus: '+5%' },
    { amt: 1600, price: 340000, bonus: '+8%' }, { amt: 4000, price: 820000, bonus: '+12%' }
  ]},
  { id: 'roblox', img: 'assets/roblox.png', name: 'Roblox', cat: 'casual', thumb: 'gt-roblox', emoji: '🧱', meta: 'Platform Game • Roblox Corp', badge: 'promo', fields: [{ label: 'Roblox Username', ph: 'Contoh: GamerKeren123' }], currency: 'Robux', pkgs: [
    { amt: 400, price: 70000 }, { amt: 800, price: 135000, bonus: '+5%' }, { amt: 1700, price: 275000 },
    { amt: 4500, price: 680000, bonus: '+10%' }, { amt: 10000, price: 1450000, bonus: '+15%' }
  ]},
  { id: 'hs', img: 'assets/honkai.jpg', name: 'Honkai: Star Rail', cat: 'rpg', thumb: 'gt-hs', emoji: '🚀', meta: 'RPG Gacha • HoYoverse', badge: 'new', fields: [{ label: 'UID', ph: 'Contoh: 700123456' }], currency: 'Oneiric Shards', pkgs: [
    { amt: 60, price: 15000 }, { amt: 300, price: 75000 }, { amt: 980, price: 240000 },
    { amt: 1980, price: 480000, bonus: '+5%' }, { amt: 3280, price: 780000, bonus: '+8%' },
    { amt: 6480, price: 1540000, bonus: '+12%' }
  ]},
  { id: 'arena', img: 'assets/aov.png', name: 'Arena of Valor', cat: 'moba', thumb: 'gt-arena', emoji: '🏟️', meta: 'MOBA • TiMi Studio', badge: null, fields: [{ label: 'Player ID', ph: 'Contoh: 987654321' }], currency: 'Voucher', pkgs: [
    { amt: 100, price: 14000 }, { amt: 300, price: 42000 }, { amt: 500, price: 68000 },
    { amt: 1000, price: 135000, bonus: '+5%' }, { amt: 3000, price: 395000, bonus: '+8%' }
  ]},
  { id: 'ml2', img: 'assets/lol.jpg', name: 'League of Legends', cat: 'pc', thumb: 'gt-lol', emoji: '🏆', meta: 'MOBA PC • Riot Games', badge: null, fields: [{ label: 'Summoner Name', ph: 'Contoh: Faker123' }], currency: 'RP', pkgs: [
    { amt: 575, price: 75000 }, { amt: 1380, price: 175000 }, { amt: 2800, price: 350000, bonus: '+5%' },
    { amt: 5000, price: 600000, bonus: '+8%' }
  ]},
  { id: 'ragnarok', img: 'assets/ragnarok.png', name: 'Ragnarok Origin', cat: 'rpg', thumb: 'gt-ragnarok', emoji: '⚗️', meta: 'MMORPG • Gravity', badge: null, fields: [{ label: 'Username', ph: 'Username akun Ragnarok' }, { label: 'Server', ph: 'Pilih server' }], currency: 'Kafra Points', pkgs: [
    { amt: 100, price: 15000 }, { amt: 300, price: 44000 }, { amt: 600, price: 88000, bonus: '+5%' },
    { amt: 1200, price: 170000, bonus: '+8%' }
  ]},
  { id: 'steam', img: 'assets/steam.png', name: 'Steam Wallet', cat: 'pc', thumb: 'gt-steam', emoji: '🎮', meta: 'PC Platform • Valve', badge: 'promo', fields: [{ label: 'Email Steam', ph: 'email@steam.com' }], currency: 'Steam Wallet (IDR)', pkgs: [
    { amt: 50000, price: 52000 }, { amt: 100000, price: 103000 }, { amt: 200000, price: 205000 },
    { amt: 500000, price: 510000, bonus: '+1%' }, { amt: 1000000, price: 1010000, bonus: '+2%' }
  ]},
];

let selectedGame = null;
let selectedPkg = null;
let selectedPay = null;
let promoApplied = false;

function formatRp(n) {
  return 'Rp ' + n.toLocaleString('id-ID');
}

function renderGames(cat = 'all') {
  const grid = document.getElementById('games-grid');
  const filtered = cat === 'all' ? GAMES : GAMES.filter(g => g.cat === cat);
  grid.innerHTML = filtered.map(g => `
    <div class="game-card" onclick="openModal('${g.id}')">
      <div class="game-thumb ${g.thumb}">
        <img src="${g.img}" alt="${g.name}" class="game-icon" loading="lazy">
        ${g.badge ? `<div class="game-badge badge-${g.badge}">${g.badge === 'hot' ? '🔥 HOT' : g.badge === 'new' ? '✨ NEW' : '🏷️ PROMO'}</div>` : ''}
      </div>
      <div class="game-info">
        <div class="game-name">${g.name}</div>
        <div class="game-cat">${g.meta}</div>
      </div>
    </div>
  `).join('');
}

function filterGames(cat, el) {
  document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  renderGames(cat);
}

function openModal(id) {
  selectedGame = GAMES.find(g => g.id === id);
  selectedPkg = null;
  selectedPay = null;
  promoApplied = false;

  document.getElementById('modal-icon').innerHTML = `<img src="${selectedGame.img}" alt="${selectedGame.name}" class="modal-game-img" loading="lazy">`;
  document.getElementById('modal-icon').className = `modal-game-icon ${selectedGame.thumb}`;
  document.getElementById('modal-title').textContent = selectedGame.name;
  document.getElementById('modal-meta').textContent = selectedGame.meta + ' · Top Up ' + selectedGame.currency;

  const idF = document.getElementById('id-fields');
  idF.innerHTML = selectedGame.fields.map((f, i) => `
    <div class="form-group">
      <label class="form-label">${f.label}</label>
      <input class="form-input" placeholder="${f.ph}" id="field-${i}" />
    </div>
  `).join('') + `
    <div style="background: rgba(16,185,129,0.07); border: 1px solid rgba(16,185,129,0.2); border-radius: 10px; padding: 0.875rem; font-size: 0.8rem; color: #6ee7b7; margin-top: 0.25rem; line-height: 1.5;">
      ✓ Pastikan ID yang kamu masukkan benar. Item akan langsung masuk ke akun tersebut.
    </div>
  `;

  goStep(1);
  document.getElementById('modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal').classList.remove('open');
  document.body.style.overflow = '';
}

function goStep(n) {
  [1,2,3,4].forEach(i => {
    document.getElementById('step-' + i).style.display = i === n ? 'block' : 'none';
    const dot = document.getElementById('step' + i + '-dot');
    dot.className = 'step-dot' + (i < n ? ' done' : i === n ? ' active' : '');
  });

  // Update step lines
  ['1-2','2-3','3-4'].forEach((pair, idx) => {
    const line = document.getElementById('line-' + pair);
    if (line) line.classList.toggle('done', n > idx + 1);
  });

  if (n === 2) renderPackages();
  if (n === 3) renderPayment();
  if (n === 4) renderConfirm();
}

function renderPackages() {
  const g = selectedGame;
  document.getElementById('pkg-label-text').textContent = `Pilih Jumlah ${g.currency}`;
  const grid = document.getElementById('packages-grid');
  grid.innerHTML = g.pkgs.map((p, i) => `
    <div class="pkg-card ${selectedPkg === i ? 'selected' : ''}" onclick="selectPkg(${i}, this)">
      ${p.bonus ? `<div class="pkg-bonus">${p.bonus}</div>` : ''}
      <div class="pkg-amount">${p.amt.toLocaleString('id-ID')}</div>
      <div class="pkg-name">${g.currency}</div>
      <div class="pkg-price">${formatRp(p.price)}</div>
    </div>
  `).join('');
}

function selectPkg(i, el) {
  selectedPkg = i;
  document.querySelectorAll('.pkg-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
}

function renderPayment() {
  const groups = [
    { label: '💚 E-Wallet', methods: [
      { icon: '💚', name: 'GoPay' }, { icon: '💜', name: 'OVO' },
      { icon: '🔵', name: 'Dana' }, { icon: '🧡', name: 'ShopeePay' },
      { icon: '🔴', name: 'LinkAja' }, { icon: '🌊', name: 'AstraPay' },
    ]},
    { label: '🏦 Transfer Bank / VA', methods: [
      { icon: '🔵', name: 'BCA' }, { icon: '🟡', name: 'Mandiri' },
      { icon: '🟠', name: 'BNI' }, { icon: '🟦', name: 'BRI' },
      { icon: '🟢', name: 'BSI' }, { icon: '🟣', name: 'CIMB' },
    ]},
    { label: '🏪 Minimarket & Lainnya', methods: [
      { icon: '📷', name: 'QRIS' }, { icon: '🏪', name: 'Indomaret' },
      { icon: '🛒', name: 'Alfamart' }, { icon: '💳', name: 'Kartu Kredit' },
      { icon: '📡', name: 'Telkomsel' }, { icon: '📶', name: 'Pulsa XL' },
    ]},
  ];

  const pg = document.getElementById('pay-groups-modal');
  pg.innerHTML = groups.map(grp => `
    <div class="pay-group-section">
      <div class="pay-group-header">${grp.label}</div>
      <div class="pay-methods-list">
        ${grp.methods.map(m => `
          <div class="pay-card-new ${selectedPay === m.name ? 'selected' : ''}" onclick="selectPay('${m.name}', this)">
            <div class="pay-card-icon">${m.icon}</div>
            <div class="pay-card-name">${m.name}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  updateSummary();
}

function selectPay(name, el) {
  selectedPay = name;
  document.querySelectorAll('.pay-card-new').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  updateSummary();
}

function applyPromo() {
  const code = document.getElementById('promo-input').value.trim().toUpperCase();
  if (code === 'GALAXY10') {
    promoApplied = true;
    document.getElementById('promo-input').style.borderColor = 'var(--green)';
    document.getElementById('promo-input').style.boxShadow = '0 0 0 3px rgba(16,185,129,0.2)';
    updateSummary();
    showToast('✅ Kode promo berhasil! Cashback 10% diterapkan.');
  } else {
    showToast('❌ Kode promo tidak valid atau sudah kadaluarsa.', 'error');
  }
}

function getPrice() {
  if (selectedPkg === null) return 0;
  return selectedGame.pkgs[selectedPkg].price;
}

function updateSummary() {
  const price = getPrice();
  const discount = promoApplied ? Math.round(price * 0.1) : 0;
  const total = price - discount;

  const html = `
    <div class="order-row"><span>Produk</span><span>${selectedGame ? selectedGame.name : '-'}</span></div>
    <div class="order-row"><span>Nominal</span><span>${selectedPkg !== null ? selectedGame.pkgs[selectedPkg].amt.toLocaleString('id-ID') + ' ' + selectedGame.currency : '-'}</span></div>
    <div class="order-row"><span>Harga</span><span>${formatRp(price)}</span></div>
    <div class="order-row"><span>Metode Bayar</span><span>${selectedPay || '<span style="color:var(--text3);">Belum dipilih</span>'}</span></div>
    ${discount ? `<div class="order-row" style="color: var(--green2);"><span>Cashback Promo (10%)</span><span>- ${formatRp(discount)}</span></div>` : ''}
    <div class="order-row"><span>Biaya Admin</span><span style="color:var(--green2);">Gratis ✓</span></div>
    <div class="order-row total"><span>Total Bayar</span><span class="val">${formatRp(total)}</span></div>
  `;
  const el = document.getElementById('order-summary');
  if (el) el.innerHTML = html;
}

function renderConfirm() {
  const price = getPrice();
  const discount = promoApplied ? Math.round(price * 0.1) : 0;
  const total = price - discount;

  const html = `
    <div class="order-row"><span>Game</span><span>${selectedGame.name}</span></div>
    <div class="order-row"><span>Nominal</span><span>${selectedPkg !== null ? selectedGame.pkgs[selectedPkg].amt.toLocaleString('id-ID') + ' ' + selectedGame.currency : '-'}</span></div>
    <div class="order-row"><span>Metode Bayar</span><span>${selectedPay || '<span style="color:var(--red)">Belum dipilih!</span>'}</span></div>
    ${discount ? `<div class="order-row" style="color: var(--green2);"><span>Diskon Promo</span><span>- ${formatRp(discount)}</span></div>` : ''}
    <div class="order-row"><span>Biaya Admin</span><span style="color:var(--green2);">Gratis ✓</span></div>
    <div class="order-row total"><span>Total</span><span class="val">${formatRp(total)}</span></div>
  `;
  document.getElementById('order-confirm').innerHTML = html;
}

function processPayment() {
  if (selectedPkg === null) { showToast('⚠️ Pilih paket terlebih dahulu!', 'error'); goStep(2); return; }
  if (!selectedPay) { showToast('⚠️ Pilih metode pembayaran!', 'error'); goStep(3); return; }

  // Simulate payment processing
  const payBtn = document.querySelector('.modal-pay-btn');
  if (payBtn) {
    payBtn.textContent = '⏳ Memproses...';
    payBtn.disabled = true;
  }

  setTimeout(() => {
    closeModal();
    document.getElementById('success-overlay').classList.add('open');
    if (payBtn) { payBtn.textContent = '🔒 Bayar Sekarang'; payBtn.disabled = false; }
  }, 1200);
}

function closeSuccess() {
  document.getElementById('success-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ===== TOAST NOTIFICATION =====
function showToast(msg, type = 'success') {
  const existing = document.getElementById('toast-notif');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'toast-notif';
  toast.style.cssText = `
    position: fixed; bottom: 90px; left: 50%; transform: translateX(-50%);
    background: ${type === 'error' ? '#1f1215' : '#0d1f17'};
    border: 1px solid ${type === 'error' ? 'rgba(239,68,68,0.4)' : 'rgba(16,185,129,0.4)'};
    color: ${type === 'error' ? '#fca5a5' : '#6ee7b7'};
    padding: 0.875rem 1.5rem; border-radius: 12px;
    font-size: 0.875rem; font-weight: 600;
    z-index: 9999; pointer-events: none;
    box-shadow: 0 8px 24px rgba(0,0,0,0.5);
    animation: toastIn 0.3s ease;
    white-space: nowrap;
  `;
  toast.textContent = msg;

  const style = document.createElement('style');
  style.textContent = '@keyframes toastIn { from { opacity:0; transform: translateX(-50%) translateY(10px); } to { opacity:1; transform: translateX(-50%) translateY(0); } }';
  document.head.appendChild(style);

  document.body.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = 'opacity 0.3s'; setTimeout(() => toast.remove(), 300); }, 2800);
}

// ===== CLOSE MODAL ON BACKDROP CLICK =====
document.getElementById('modal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});
document.getElementById('success-overlay').addEventListener('click', function(e) {
  if (e.target === this) closeSuccess();
});

// ===== INIT =====
renderGames();

// Bottom nav active state
document.querySelectorAll('.bottom-nav-item[href]').forEach(item => {
  item.addEventListener('click', function() {
    document.querySelectorAll('.bottom-nav-item').forEach(i => i.classList.remove('active'));
    this.classList.add('active');
  });
});

// Fade-up on scroll
const fadeEls = document.querySelectorAll('.fade-up');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('animate'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
fadeEls.forEach(el => observer.observe(el));

// Promo countdown
let promoSeconds = 11 * 3600 + 47 * 60 + 22;
setInterval(() => {
  promoSeconds--;
  if (promoSeconds < 0) promoSeconds = 86400;
  const h = Math.floor(promoSeconds / 3600);
  const m = Math.floor((promoSeconds % 3600) / 60);
  const s = promoSeconds % 60;
  const timeStr = `⏳ Berakhir dalam ${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  const el = document.getElementById('promo-countdown-display');
  if (el) el.textContent = timeStr;
}, 1000);

// Escape key closes modals
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeSidebar();
    closeModal();
    closeSuccess();
  }
});