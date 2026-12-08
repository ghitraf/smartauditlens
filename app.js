'use strict';

/* =========================================================
   KONSTANTA, KUNCI LOCALSTORAGE & PERAN PENGGUNA
   ========================================================= */
const STORAGE_KEYS = {
  ACCOUNTS: 'sal_accounts_v2',
  SESSION: 'sal_session_v2',
  ITEMS: 'sal_items_v2',
  FINDINGS: 'sal_findings_v2',
  HISTORY: 'sal_history_v2',
  APPROVAL: 'sal_report_approval_v2',
  GUIDE_OPEN: 'sal_guide_open_v2'
};

const ROLES = {
  AUDITOR: 'Auditor Internal',
  HEAD_WAREHOUSE: 'Kepala Gudang',
  STAFF_WAREHOUSE: 'Staf Gudang',
  ACCOUNTING: 'Staf Akuntansi'
};

function getInitialAccounts() {
  return [
    {
      email: 'auditor@smartaudit.id',
      password: '123456',
      name: 'Budi Santoso',
      role: ROLES.AUDITOR
    },
    {
      email: 'kepala.gudang@smartaudit.id',
      password: '123456',
      name: 'Hendra Wijaya',
      role: ROLES.HEAD_WAREHOUSE
    },
    {
      email: 'staf.gudang@smartaudit.id',
      password: '123456',
      name: 'Siti Rahma',
      role: ROLES.STAFF_WAREHOUSE
    },
    {
      email: 'akuntansi@smartaudit.id',
      password: '123456',
      name: 'Rina Kusuma',
      role: ROLES.ACCOUNTING
    }
  ];
}

/* =========================================================
   MATRIKS HAK AKSES TEGAS 4 PERAN
   ========================================================= */
function getPermissions(role) {
  return {
    canInspectField: role === ROLES.AUDITOR,
    canResolveFinding: role === ROLES.HEAD_WAREHOUSE,
    canApproveWarehouseReport: role === ROLES.HEAD_WAREHOUSE,
    canApproveAdjustment: role === ROLES.ACCOUNTING,
    canPrintOrExport: role !== ROLES.STAFF_WAREHOUSE,
    isReadOnlyObserver: role === ROLES.STAFF_WAREHOUSE
  };
}

function getDisabledReason(role, requiredRoleLabel) {
  if (role === ROLES.STAFF_WAREHOUSE) {
    return 'Hanya akses lihat (Pemantau Operasional)';
  }
  return `Khusus ${requiredRoleLabel}`;
}

/* =========================================================
   DATA SAMPEL AWAL (10 BARANG NYATA)
   ========================================================= */
function getInitialItems() {
  return [
    {
      id: 'ITM-001',
      code: 'ATK-001',
      name: 'Kertas HVS A4 80gr (Rim)',
      location: 'Gudang Utama - Rak A',
      bookQty: 50,
      physicalQty: 50,
      unitPrice: 52000,
      checked: true,
      wrongLocation: false,
      foundLocation: 'Gudang Utama - Rak A',
      note: 'Jumlah fisik sesuai kartu stok rak A.'
    },
    {
      id: 'ITM-002',
      code: 'ATK-004',
      name: 'Tinta Printer Hitam Botol 70ml',
      location: 'Gudang Utama - Rak A',
      bookQty: 24,
      physicalQty: 21,
      unitPrice: 95000,
      checked: true,
      wrongLocation: false,
      foundLocation: 'Gudang Utama - Rak A',
      note: 'Kurang 3 botol, kemasan luar masih tersegel.'
    },
    {
      id: 'ITM-003',
      code: 'PCK-012',
      name: 'Lakban Bening Industri 48mm',
      location: 'Gudang Utama - Rak A',
      bookQty: 60,
      physicalQty: null,
      unitPrice: 14000,
      checked: false,
      wrongLocation: false,
      foundLocation: null,
      note: ''
    },
    {
      id: 'ITM-004',
      code: 'PCK-019',
      name: 'Kardus Kemasan Sedang (40x30x25cm)',
      location: 'Gudang Utama - Rak B',
      bookQty: 120,
      physicalQty: 114,
      unitPrice: 8500,
      checked: true,
      wrongLocation: false,
      foundLocation: 'Gudang Utama - Rak B',
      note: '6 lembar kardus rusak terkena lembab dan dipisahkan.'
    },
    {
      id: 'ITM-005',
      code: 'GDG-007',
      name: 'Scanner Barcode Nirkabel',
      location: 'Gudang Utama - Rak B',
      bookQty: 4,
      physicalQty: 4,
      unitPrice: 1250000,
      checked: true,
      wrongLocation: true,
      foundLocation: 'Gudang Utama - Rak A',
      note: 'Unit ditemukan tertinggal di meja sortir Rak A.'
    },
    {
      id: 'ITM-006',
      code: 'GDG-011',
      name: 'Rak Besi Penyimpanan 5 Tingkat',
      location: 'Gudang Utama - Rak B',
      bookQty: 8,
      physicalQty: null,
      unitPrice: 980000,
      checked: false,
      wrongLocation: false,
      foundLocation: null,
      note: ''
    },
    {
      id: 'ITM-007',
      code: 'AST-101',
      name: 'Laptop Operasional Dell Latitude',
      location: 'Ruang Kantor Lt. 2',
      bookQty: 12,
      physicalQty: null,
      unitPrice: 11500000,
      checked: false,
      wrongLocation: false,
      foundLocation: null,
      note: ''
    },
    {
      id: 'ITM-008',
      code: 'AST-105',
      name: 'Kursi Kerja Ergonomis Hitam',
      location: 'Ruang Kantor Lt. 2',
      bookQty: 18,
      physicalQty: 18,
      unitPrice: 1450000,
      checked: true,
      wrongLocation: false,
      foundLocation: 'Ruang Kantor Lt. 2',
      note: 'Semua kursi terpasang nomor aset dan kondisi baik.'
    },
    {
      id: 'ITM-009',
      code: 'IT-201',
      name: 'Switch Jaringan 24-Port Gigabit',
      location: 'Ruang Server & IT',
      bookQty: 3,
      physicalQty: 3,
      unitPrice: 3200000,
      checked: true,
      wrongLocation: false,
      foundLocation: 'Ruang Server & IT',
      note: 'Terpasang aktif di rak server utama.'
    },
    {
      id: 'ITM-010',
      code: 'IT-204',
      name: 'UPS Cadangan Listrik 1500VA',
      location: 'Ruang Server & IT',
      bookQty: 5,
      physicalQty: null,
      unitPrice: 2400000,
      checked: false,
      wrongLocation: false,
      foundLocation: null,
      note: ''
    }
  ];
}

function getInitialFindings() {
  return [
    {
      id: 'FND-001',
      itemId: 'ITM-002',
      code: 'ATK-004',
      name: 'Tinta Printer Hitam Botol 70ml',
      type: 'Selisih Jumlah',
      location: 'Gudang Utama - Rak A',
      detail: 'Pembukuan 24 unit, ditemukan 21 unit (selisih -3 unit).',
      note: 'Kurang 3 botol, kemasan luar masih tersegel.',
      auditorEmail: 'auditor@smartaudit.id (Auditor Internal)',
      timestamp: '08/12/2026 09:15',
      resolved: false,
      resolvedBy: null,
      resolvedAt: null
    },
    {
      id: 'FND-002',
      itemId: 'ITM-004',
      code: 'PCK-019',
      name: 'Kardus Kemasan Sedang (40x30x25cm)',
      type: 'Selisih Jumlah',
      location: 'Gudang Utama - Rak B',
      detail: 'Pembukuan 120 unit, ditemukan 114 unit (selisih -6 unit).',
      note: '6 lembar kardus rusak terkena lembab dan dipisahkan.',
      auditorEmail: 'auditor@smartaudit.id (Auditor Internal)',
      timestamp: '08/12/2026 09:42',
      resolved: false,
      resolvedBy: null,
      resolvedAt: null
    },
    {
      id: 'FND-003',
      itemId: 'ITM-005',
      code: 'GDG-007',
      name: 'Scanner Barcode Nirkabel',
      type: 'Salah Lokasi',
      location: 'Gudang Utama - Rak A (Seharusnya Rak B)',
      detail: 'Ditemukan di Gudang Utama - Rak A, terdaftar di Gudang Utama - Rak B.',
      note: 'Unit ditemukan tertinggal di meja sortir Rak A.',
      auditorEmail: 'auditor@smartaudit.id (Auditor Internal)',
      timestamp: '08/12/2026 10:05',
      resolved: false,
      resolvedBy: null,
      resolvedAt: null
    }
  ];
}

function getInitialHistory() {
  return [
    {
      id: 'HIS-005',
      timestamp: '08/12/2026 10:05',
      userLabel: 'Budi Santoso (auditor@smartaudit.id - Auditor Internal)',
      code: 'GDG-007',
      location: 'Gudang Utama - Rak A',
      result: 'Salah Lokasi',
      change: 'Fisik 4 unit (tercatat di Rak B)'
    },
    {
      id: 'HIS-004',
      timestamp: '08/12/2026 09:42',
      userLabel: 'Budi Santoso (auditor@smartaudit.id - Auditor Internal)',
      code: 'PCK-019',
      location: 'Gudang Utama - Rak B',
      result: 'Selisih (-6)',
      change: '120 -> 114 unit'
    },
    {
      id: 'HIS-003',
      timestamp: '08/12/2026 09:30',
      userLabel: 'Budi Santoso (auditor@smartaudit.id - Auditor Internal)',
      code: 'AST-105',
      location: 'Ruang Kantor Lt. 2',
      result: 'Sesuai',
      change: '18 -> 18 unit'
    },
    {
      id: 'HIS-002',
      timestamp: '08/12/2026 09:15',
      userLabel: 'Budi Santoso (auditor@smartaudit.id - Auditor Internal)',
      code: 'ATK-004',
      location: 'Gudang Utama - Rak A',
      result: 'Selisih (-3)',
      change: '24 -> 21 unit'
    },
    {
      id: 'HIS-001',
      timestamp: '08/12/2026 09:05',
      userLabel: 'Budi Santoso (auditor@smartaudit.id - Auditor Internal)',
      code: 'ATK-001',
      location: 'Gudang Utama - Rak A',
      result: 'Sesuai',
      change: '50 -> 50 unit'
    }
  ];
}

/* =========================================================
   STATE APLIKASI
   ========================================================= */
const state = {
  accounts: [],
  session: null,
  items: [],
  findings: [],
  history: [],
  reportApproval: null, // { name, email, role, timestamp }
  activeTab: 'tab-inspection',
  selectedLocation: 'Gudang Utama - Rak A',
  selectedItemId: null,
  scanMode: 'none',
  inventorySearch: '',
  inventoryFilter: 'all',
  reportLocation: 'Semua Lokasi',
  cameraStream: null
};

/* =========================================================
   UTILITAS FORMAT & PENYIMPANAN
   ========================================================= */
function formatRupiah(amount) {
  const num = Number(amount) || 0;
  const sign = num < 0 ? '-' : '';
  return sign + 'Rp ' + Math.abs(num).toLocaleString('id-ID');
}

function formatNow() {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  return `${dd}/${mm}/${yyyy} ${hh}:${min}`;
}

function getInitials(name) {
  const parts = String(name || 'U').trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function loadFromStorage(key, fallbackFn) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallbackFn();
    return JSON.parse(raw);
  } catch (err) {
    return fallbackFn();
  }
}

function saveAccounts() {
  localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(state.accounts));
}

function saveState() {
  localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(state.items));
  localStorage.setItem(STORAGE_KEYS.FINDINGS, JSON.stringify(state.findings));
  localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(state.history));
  localStorage.setItem(STORAGE_KEYS.APPROVAL, JSON.stringify(state.reportApproval));
}

function getSessionUserLabel() {
  if (!state.session) return '-';
  return `${state.session.name} (${state.session.email} - ${state.session.role})`;
}

function getItemStatus(item) {
  if (!item.checked) return 'unchecked';
  if (item.unrecorded || item.wrongLocation) return 'variance';
  const diff = (item.physicalQty ?? 0) - item.bookQty;
  return diff === 0 ? 'match' : 'variance';
}

function getItemStatusLabel(item) {
  if (!item.checked) return 'Belum Dicek';
  if (item.unrecorded) return 'Tidak Tercatat';
  if (item.wrongLocation) return 'Salah Lokasi';
  const diff = (item.physicalQty ?? 0) - item.bookQty;
  if (diff === 0) return 'Sesuai';
  return diff < 0 ? 'Kurang' : 'Lebih';
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = `toast ${type === 'success' ? 'toast-success' : type === 'danger' ? 'toast-danger' : ''}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 3400);
}

/* =========================================================
   INISIALISASI, SIGN UP & LOGIN
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  state.accounts = loadFromStorage(STORAGE_KEYS.ACCOUNTS, getInitialAccounts);
  saveAccounts();
  renderDemoAccounts();
  bindEvents();
  checkExistingSession();
});

function renderDemoAccounts() {
  const grid = document.getElementById('demo-accounts-grid');
  const defaults = getInitialAccounts();
  grid.innerHTML = defaults
    .map(
      (acc) => `
      <button type="button" class="demo-account-btn" data-demo-email="${escapeHtml(acc.email)}">
        <span class="demo-role-badge">${escapeHtml(acc.role)}</span>
        <strong>${escapeHtml(acc.name)}</strong>
        <span class="demo-cred">${escapeHtml(acc.email)} &bull; Sandi: ${escapeHtml(acc.password)}</span>
      </button>
    `
    )
    .join('');

  grid.querySelectorAll('.demo-account-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const account = state.accounts.find((a) => a.email === btn.dataset.demoEmail) ||
        defaults.find((a) => a.email === btn.dataset.demoEmail);
      if (account) {
        loginWithAccount(account);
      }
    });
  });
}

function checkExistingSession() {
  const saved = loadFromStorage(STORAGE_KEYS.SESSION, () => null);
  if (saved && saved.email && saved.role) {
    state.session = saved;
    enterApplication();
  } else {
    showLoginScreen();
  }
}

function showLoginScreen() {
  stopCamera();
  document.getElementById('app-shell').hidden = true;
  document.getElementById('login-screen').hidden = false;
}

function switchAuthTab(tab) {
  const isSignIn = tab === 'signin';
  document.getElementById('tab-btn-signin').classList.toggle('active', isSignIn);
  document.getElementById('tab-btn-signup').classList.toggle('active', !isSignIn);
  document.getElementById('tab-btn-signin').setAttribute('aria-selected', String(isSignIn));
  document.getElementById('tab-btn-signup').setAttribute('aria-selected', String(!isSignIn));
  document.getElementById('signin-form').hidden = !isSignIn;
  document.getElementById('signup-form').hidden = isSignIn;
  document.getElementById('signin-error').hidden = true;
  document.getElementById('signup-error').hidden = true;
}

function enterApplication() {
  state.items = loadFromStorage(STORAGE_KEYS.ITEMS, getInitialItems);
  state.findings = loadFromStorage(STORAGE_KEYS.FINDINGS, getInitialFindings);
  state.history = loadFromStorage(STORAGE_KEYS.HISTORY, getInitialHistory);
  state.reportApproval = loadFromStorage(STORAGE_KEYS.APPROVAL, () => null);

  document.getElementById('login-screen').hidden = true;
  document.getElementById('app-shell').hidden = false;

  document.getElementById('header-user-name').textContent = state.session.name;
  document.getElementById('header-user-email').textContent = state.session.email;
  document.getElementById('header-user-role').textContent = state.session.role;
  document.getElementById('header-user-avatar').textContent = getInitials(state.session.name);
  document.getElementById('guide-role-label').textContent = state.session.role;

  const guideOpen = localStorage.getItem(STORAGE_KEYS.GUIDE_OPEN);
  setGuideVisibility(guideOpen !== 'false');

  resetInspectionDetail();
  switchTab('tab-inspection');
  applyRoleAccessUI();
  renderAll();
}

function loginWithAccount(account) {
  state.session = {
    email: account.email.trim().toLowerCase(),
    name: account.name.trim(),
    role: account.role
  };
  localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(state.session));
  enterApplication();
  showToast(`Masuk sebagai ${state.session.name} (${state.session.role})`, 'success');
}

function logout() {
  localStorage.removeItem(STORAGE_KEYS.SESSION);
  state.session = null;
  state.selectedItemId = null;
  state.scanMode = 'none';
  resetInspectionDetail();
  showLoginScreen();
}

function setGuideVisibility(open) {
  const body = document.getElementById('guide-body');
  const btn = document.getElementById('btn-toggle-guide');
  body.hidden = !open;
  btn.textContent = open ? 'Tutup Panduan' : 'Buka Panduan';
  btn.setAttribute('aria-expanded', String(open));
  localStorage.setItem(STORAGE_KEYS.GUIDE_OPEN, String(open));
}

/* =========================================================
   PENEGAKAN HAK AKSES PERAN DI ANTARMUKA
   ========================================================= */
function applyRoleAccessUI() {
  if (!state.session) return;
  const perms = getPermissions(state.session.role);

  // Tab 1: Pemeriksaan Lapangan (Khusus Auditor Internal)
  const inspBanner = document.getElementById('inspection-role-banner');
  const inspBannerText = document.getElementById('inspection-role-notice-text');
  const inspActionHint = document.getElementById('inspection-action-hint');

  const btnCam = document.getElementById('btn-toggle-camera');
  const btnSimMatch = document.getElementById('btn-sim-match');
  const btnSimWrong = document.getElementById('btn-sim-wrong-loc');
  const btnSimUnrec = document.getElementById('btn-sim-unrecorded');

  if (!perms.canInspectField) {
    const reason = getDisabledReason(state.session.role, ROLES.AUDITOR);
    inspBanner.hidden = false;
    inspBannerText.textContent = `Anda masuk sebagai ${state.session.role}. ${reason} untuk mengubah hasil hitung fisik lapangan.`;
    inspActionHint.hidden = false;
    inspActionHint.textContent = `Tombol pemeriksaan dinonaktifkan: ${reason}.`;

    btnCam.disabled = true;
    btnCam.title = reason;
    btnSimMatch.disabled = true;
    btnSimMatch.title = reason;
    btnSimWrong.disabled = true;
    btnSimWrong.title = reason;
    btnSimUnrec.disabled = true;
    btnSimUnrec.title = reason;
  } else {
    inspBanner.hidden = true;
    inspActionHint.hidden = true;
    btnCam.disabled = false;
    btnCam.title = '';
    btnSimMatch.disabled = false;
    btnSimMatch.title = '';
    btnSimWrong.disabled = false;
    btnSimWrong.title = '';
    btnSimUnrec.disabled = false;
    btnSimUnrec.title = '';
  }

  // Tab 2: Banner pembatasan jika bukan Staf Akuntansi / Auditor
  const invBanner = document.getElementById('inventory-role-banner');
  const invBannerText = document.getElementById('inventory-role-notice-text');
  if (state.session.role === ROLES.STAFF_WAREHOUSE) {
    invBanner.hidden = false;
    invBannerText.textContent = 'Hanya akses lihat (Pemantau Operasional). Anda dapat memantau seluruh stok, selisih, dan status barang.';
  } else if (state.session.role === ROLES.HEAD_WAREHOUSE) {
    invBanner.hidden = false;
    invBannerText.textContent = 'Anda masuk sebagai Kepala Gudang. Input hitung fisik (khusus Auditor Internal) dan persetujuan penyesuaian akuntansi (khusus Staf Akuntansi) dinonaktifkan.';
  } else if (state.session.role === ROLES.AUDITOR) {
    invBanner.hidden = false;
    invBannerText.textContent = 'Anda masuk sebagai Auditor Internal. Anda dapat meninjau atau memperbarui hitung fisik, namun persetujuan penyesuaian akuntansi hanya dapat dilakukan oleh Staf Akuntansi.';
  } else {
    invBanner.hidden = false;
    invBannerText.textContent = 'Anda masuk sebagai Staf Akuntansi. Anda berwenang menyetujui penyesuaian stok pada baris berselisih, namun tidak dapat mengubah hasil hitung fisik lapangan.';
  }

  // Tab 4: Laporan Hasil Audit
  const btnApproveWh = document.getElementById('btn-approve-warehouse-report');
  const btnPrint = document.getElementById('btn-print-report');
  const btnCsv = document.getElementById('btn-export-csv');
  const repHint = document.getElementById('report-action-hint');
  const repHintText = document.getElementById('report-action-hint-text');

  if (perms.canApproveWarehouseReport) {
    btnApproveWh.disabled = Boolean(state.reportApproval);
    btnApproveWh.textContent = state.reportApproval ? 'Laporan Sudah Disahkan' : 'Sahkan Laporan Gudang';
    btnApproveWh.title = '';
  } else {
    const reasonWh = getDisabledReason(state.session.role, ROLES.HEAD_WAREHOUSE);
    btnApproveWh.disabled = true;
    btnApproveWh.textContent = 'Sahkan Laporan Gudang';
    btnApproveWh.title = reasonWh;
  }

  if (perms.canPrintOrExport) {
    btnPrint.disabled = false;
    btnPrint.title = '';
    btnCsv.disabled = false;
    btnCsv.title = '';
  } else {
    const reasonPrint = getDisabledReason(state.session.role, 'Auditor Internal / Staf Akuntansi / Kepala Gudang');
    btnPrint.disabled = true;
    btnPrint.title = reasonPrint;
    btnCsv.disabled = true;
    btnCsv.title = reasonPrint;
  }

  if (perms.isReadOnlyObserver) {
    repHint.hidden = false;
    repHintText.textContent = 'Hanya akses lihat (Pemantau Operasional). Tombol pengesahan laporan, unduh Excel, dan cetak PDF dinonaktifkan.';
  } else if (!perms.canApproveWarehouseReport) {
    repHint.hidden = false;
    repHintText.textContent = `Tombol "Sahkan Laporan Gudang" dinonaktifkan (${getDisabledReason(state.session.role, ROLES.HEAD_WAREHOUSE)}).`;
  } else {
    repHint.hidden = true;
  }
}

/* =========================================================
   EVENT LISTENERS
   ========================================================= */
function bindEvents() {
  // Auth tabs
  document.querySelectorAll('.auth-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchAuthTab(btn.dataset.authTab));
  });

  // Form Masuk (Email + Password)
  document.getElementById('signin-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const errEl = document.getElementById('signin-error');
    errEl.hidden = true;

    const email = document.getElementById('signin-email').value.trim().toLowerCase();
    const password = document.getElementById('signin-password').value;

    const matched = state.accounts.find(
      (acc) => acc.email.toLowerCase() === email && acc.password === password
    );

    if (!matched) {
      errEl.textContent = 'Email atau kata sandi salah. Periksa kembali atau gunakan akun contoh di bawah.';
      errEl.hidden = false;
      return;
    }

    loginWithAccount(matched);
  });

  // Form Daftar Akun (Sign Up)
  document.getElementById('signup-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const errEl = document.getElementById('signup-error');
    errEl.hidden = true;

    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim().toLowerCase();
    const password = document.getElementById('signup-password').value;
    const role = document.getElementById('signup-role').value;

    if (name.length < 2) {
      errEl.textContent = 'Nama lengkap wajib diisi (minimal 2 huruf).';
      errEl.hidden = false;
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errEl.textContent = 'Masukkan alamat email yang valid.';
      errEl.hidden = false;
      return;
    }
    if (password.length < 6) {
      errEl.textContent = 'Kata sandi minimal 6 karakter.';
      errEl.hidden = false;
      return;
    }
    if (state.accounts.some((acc) => acc.email.toLowerCase() === email)) {
      errEl.textContent = 'Email sudah terdaftar. Silakan masuk melalui tab Masuk.';
      errEl.hidden = false;
      return;
    }

    const newAcc = { name, email, password, role };
    state.accounts.push(newAcc);
    saveAccounts();
    loginWithAccount(newAcc);
  });

  // Header Actions
  document.getElementById('btn-logout').addEventListener('click', logout);
  document.getElementById('btn-reset-data').addEventListener('click', () => {
    if (!confirm('Kembalikan seluruh data stok, temuan, riwayat, dan pengesahan laporan ke kondisi awal?')) return;
    state.items = getInitialItems();
    state.findings = getInitialFindings();
    state.history = getInitialHistory();
    state.reportApproval = null;
    state.selectedItemId = null;
    state.scanMode = 'none';
    saveState();
    resetInspectionDetail();
    applyRoleAccessUI();
    renderAll();
    showToast('Data simulasi berhasil diatur ulang ke kondisi awal.', 'success');
  });

  // Panduan
  document.getElementById('btn-toggle-guide').addEventListener('click', () => {
    const isHidden = document.getElementById('guide-body').hidden;
    setGuideVisibility(isHidden);
  });

  // Navigasi 4 Tab
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchTab(btn.dataset.tab);
    });
  });

  // Tab 1: Pemeriksaan Lapangan
  document.getElementById('select-inspection-location').addEventListener('change', (e) => {
    state.selectedLocation = e.target.value;
    state.selectedItemId = null;
    state.scanMode = 'none';
    resetInspectionDetail();
    renderLocationItems();
  });

  document.getElementById('btn-toggle-camera').addEventListener('click', toggleCamera);
  document.getElementById('btn-sim-match').addEventListener('click', simulateMatch);
  document.getElementById('btn-sim-wrong-loc').addEventListener('click', simulateWrongLocation);
  document.getElementById('btn-sim-unrecorded').addEventListener('click', simulateUnrecorded);

  document.getElementById('input-physical-qty').addEventListener('input', updatePreviewDiff);

  document.getElementById('btn-start-check').addEventListener('click', () => {
    const qtyInput = document.getElementById('input-physical-qty');
    if (!qtyInput.disabled) {
      qtyInput.focus();
      qtyInput.select();
    }
  });

  document.getElementById('inspection-form').addEventListener('submit', handleSaveInspection);

  // Tab 2: Daftar Stok & Selisih
  document.getElementById('search-inventory').addEventListener('input', (e) => {
    state.inventorySearch = e.target.value.trim().toLowerCase();
    renderInventoryTab();
  });

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.inventoryFilter = btn.dataset.filter;
      renderInventoryTab();
    });
  });

  // Tab 4: Laporan Hasil Audit
  document.getElementById('select-report-location').addEventListener('change', (e) => {
    state.reportLocation = e.target.value;
    renderReportTab();
  });

  document.getElementById('btn-approve-warehouse-report').addEventListener('click', approveWarehouseReport);

  document.getElementById('btn-print-report').addEventListener('click', () => {
    if (!getPermissions(state.session.role).canPrintOrExport) return;
    window.print();
  });

  document.getElementById('btn-export-csv').addEventListener('click', () => {
    if (!getPermissions(state.session.role).canPrintOrExport) return;
    exportReportCSV();
  });
}

function switchTab(tabId) {
  state.activeTab = tabId;
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });
  document.querySelectorAll('.tab-panel').forEach((panel) => {
    const isActive = panel.id === tabId;
    panel.hidden = !isActive;
    panel.classList.toggle('active', isActive);
  });

  if (tabId === 'tab-inventory') renderInventoryTab();
  if (tabId === 'tab-findings') renderFindingsTab();
  if (tabId === 'tab-report') renderReportTab();
}

function renderAll() {
  renderLocationItems();
  renderInventoryTab();
  renderFindingsTab();
  renderReportTab();
  updateNavBadges();
}

function updateNavBadges() {
  const varianceCount = state.items.filter((it) => getItemStatus(it) === 'variance').length;
  const openFindingsCount = state.findings.filter((f) => !f.resolved).length;
  document.getElementById('badge-variance-count').textContent = varianceCount;
  document.getElementById('badge-findings-count').textContent = openFindingsCount;
}

/* =========================================================
   TAB 1: PEMERIKSAAN LAPANGAN & KAMERA
   ========================================================= */
async function toggleCamera() {
  if (!getPermissions(state.session.role).canInspectField) return;

  const btn = document.getElementById('btn-toggle-camera');
  const video = document.getElementById('camera-video');
  const overlay = document.getElementById('scanner-overlay');
  const placeholder = document.getElementById('scanner-placeholder');
  const msg = document.getElementById('camera-status-msg');

  if (state.cameraStream) {
    stopCamera();
    return;
  }

  msg.hidden = true;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    msg.textContent = 'Peramban ini tidak mendukung akses kamera. Gunakan daftar barang atau tombol simulasi di bawah.';
    msg.hidden = false;
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'environment' }
    });
    state.cameraStream = stream;
    video.srcObject = stream;
    video.hidden = false;
    overlay.hidden = false;
    placeholder.hidden = true;
    btn.textContent = 'Matikan Kamera';
    showToast('Kamera aktif. Klik barang atau tombol simulasi untuk memproses hasil pindai.', 'success');
  } catch (err) {
    msg.textContent = 'Izin kamera ditolak atau perangkat kamera tidak tersedia. Anda tetap dapat mengklik barang dari daftar di bawah.';
    msg.hidden = false;
  }
}

function stopCamera() {
  if (state.cameraStream) {
    state.cameraStream.getTracks().forEach((t) => t.stop());
    state.cameraStream = null;
  }
  const video = document.getElementById('camera-video');
  const overlay = document.getElementById('scanner-overlay');
  const placeholder = document.getElementById('scanner-placeholder');
  const btn = document.getElementById('btn-toggle-camera');
  if (video) {
    video.srcObject = null;
    video.hidden = true;
  }
  if (overlay) overlay.hidden = true;
  if (placeholder) placeholder.hidden = false;
  if (btn) {
    btn.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/>
        <circle cx="12" cy="13" r="3"/>
      </svg>
      Aktifkan Kamera
    `;
  }
}

function renderLocationItems() {
  const listEl = document.getElementById('location-item-list');
  const lblLoc = document.getElementById('lbl-current-location');
  const lblCount = document.getElementById('lbl-location-count');

  lblLoc.textContent = state.selectedLocation;
  const itemsInLoc = state.items.filter((it) => it.location === state.selectedLocation);
  lblCount.textContent = `${itemsInLoc.length} barang`;

  if (itemsInLoc.length === 0) {
    listEl.innerHTML = '<div class="empty-state">Belum ada barang terdaftar di lokasi ini.</div>';
    return;
  }

  listEl.innerHTML = itemsInLoc
    .map((item) => {
      const status = getItemStatus(item);
      const statusLabel = getItemStatusLabel(item);
      const pillClass =
        status === 'match'
          ? 'status-match'
          : status === 'variance'
          ? 'status-variance'
          : 'status-unchecked';
      const isSelected = state.selectedItemId === item.id;
      return `
        <button type="button" class="loc-item-btn ${isSelected ? 'selected' : ''}" data-item-id="${item.id}">
          <div class="loc-item-main">
            <span class="loc-item-code mono">${escapeHtml(item.code)}</span>
            <span class="loc-item-name">${escapeHtml(item.name)}</span>
          </div>
          <div class="loc-item-right">
            <span class="loc-item-qty tabular">${item.bookQty} unit</span>
            <span class="status-pill ${pillClass}">${statusLabel}</span>
          </div>
        </button>
      `;
    })
    .join('');

  listEl.querySelectorAll('.loc-item-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = state.items.find((it) => it.id === btn.dataset.itemId);
      if (item) selectRegisteredItem(item, 'registered');
    });
  });
}

function selectRegisteredItem(item, mode) {
  state.selectedItemId = item.id;
  state.scanMode = mode;

  document.getElementById('unrecorded-fields').hidden = true;
  document.getElementById('registered-detail-grid').hidden = false;

  document.getElementById('detail-code').textContent = item.code;
  document.getElementById('detail-name').textContent = item.name;
  document.getElementById('detail-expected-loc').textContent = item.location;
  document.getElementById('detail-book-qty').textContent = `${item.bookQty} unit`;
  document.getElementById('detail-unit-price').textContent = formatRupiah(item.unitPrice);

  const canInspect = getPermissions(state.session.role).canInspectField;
  const qtyInput = document.getElementById('input-physical-qty');
  const noteInput = document.getElementById('input-inspector-note');
  qtyInput.disabled = !canInspect;
  noteInput.disabled = !canInspect;
  document.getElementById('btn-start-check').disabled = !canInspect;
  document.getElementById('btn-save-check').disabled = !canInspect;

  if (mode === 'wrong-location') {
    qtyInput.value = item.bookQty;
    noteInput.value = `Barang terdaftar di ${item.location}, namun ditemukan fisik di ${state.selectedLocation}.`;
    setScanIndicator(
      'danger',
      'Peringatan: Salah Lokasi',
      `Kode ${item.code} seharusnya berada di ${item.location}, bukan di ${state.selectedLocation}.`
    );
  } else {
    qtyInput.value = item.physicalQty !== null ? item.physicalQty : item.bookQty;
    noteInput.value = item.note || '';
    setScanIndicator(
      'success',
      'Lokasi Cocok & Data Ditemukan',
      `Barang ${item.code} terdaftar di ${state.selectedLocation}.`
    );
  }

  updatePreviewDiff();
  renderLocationItems();
}

function simulateMatch() {
  if (!getPermissions(state.session.role).canInspectField) return;
  const itemsInLoc = state.items.filter((it) => it.location === state.selectedLocation);
  const target = itemsInLoc.find((it) => !it.checked) || itemsInLoc[0] || state.items[0];
  if (!target) return;
  if (target.location !== state.selectedLocation) {
    state.selectedLocation = target.location;
    document.getElementById('select-inspection-location').value = target.location;
  }
  selectRegisteredItem(target, 'registered');
  document.getElementById('input-physical-qty').value = target.bookQty;
  document.getElementById('input-inspector-note').value = 'Kondisi fisik baik dan sesuai pembukuan.';
  updatePreviewDiff();
  showToast(`Simulasi pindai: ${target.code} sesuai di ${state.selectedLocation}.`, 'success');
}

function simulateWrongLocation() {
  if (!getPermissions(state.session.role).canInspectField) return;
  const otherItem = state.items.find((it) => it.location !== state.selectedLocation) || state.items[0];
  if (!otherItem) return;
  selectRegisteredItem(otherItem, 'wrong-location');
  showToast(`Simulasi salah lokasi: ${otherItem.code} seharusnya di ${otherItem.location}.`, 'danger');
}

function simulateUnrecorded() {
  if (!getPermissions(state.session.role).canInspectField) return;
  state.selectedItemId = null;
  state.scanMode = 'unrecorded';

  document.getElementById('registered-detail-grid').hidden = true;
  document.getElementById('unrecorded-fields').hidden = false;

  const tempCode = `TMP-${String(state.items.length + 1).padStart(3, '0')}`;
  document.getElementById('input-unrecorded-code').value = tempCode;
  document.getElementById('input-unrecorded-name').value = 'Kabel HDMI 5 Meter Cadangan';
  document.getElementById('input-unrecorded-price').value = 150000;

  const qtyInput = document.getElementById('input-physical-qty');
  const noteInput = document.getElementById('input-inspector-note');
  qtyInput.disabled = false;
  noteInput.disabled = false;
  qtyInput.value = 3;
  noteInput.value = `Ditemukan fisik di ${state.selectedLocation}, belum ada di daftar pembukuan.`;

  document.getElementById('btn-start-check').disabled = false;
  document.getElementById('btn-save-check').disabled = false;

  setScanIndicator(
    'danger',
    'Temuan: Barang Tidak Tercatat di Pembukuan',
    `Fisik barang ditemukan di ${state.selectedLocation}, namun kode belum terdaftar di sistem.`
  );
  updatePreviewDiff();
  renderLocationItems();
  showToast('Simulasi barang tidak tercatat siap disimpan sebagai temuan.', 'danger');
}

function setScanIndicator(variant, title, desc) {
  const box = document.getElementById('scan-indicator');
  box.className = `scan-indicator ${variant}`;
  document.getElementById('indicator-title').textContent = title;
  document.getElementById('indicator-desc').textContent = desc;
}

function resetInspectionDetail() {
  document.getElementById('unrecorded-fields').hidden = true;
  document.getElementById('registered-detail-grid').hidden = false;
  document.getElementById('detail-code').textContent = '-';
  document.getElementById('detail-name').textContent = 'Belum ada barang dipilih';
  document.getElementById('detail-expected-loc').textContent = '-';
  document.getElementById('detail-book-qty').textContent = '-';
  document.getElementById('detail-unit-price').textContent = '-';

  const qtyInput = document.getElementById('input-physical-qty');
  const noteInput = document.getElementById('input-inspector-note');
  qtyInput.value = '';
  noteInput.value = '';
  qtyInput.disabled = true;
  noteInput.disabled = true;
  document.getElementById('btn-start-check').disabled = true;
  document.getElementById('btn-save-check').disabled = true;

  const diffBox = document.getElementById('preview-diff');
  diffBox.textContent = '-';
  diffBox.className = 'preview-diff-box tabular';

  setScanIndicator(
    'neutral',
    'Siap Memeriksa',
    'Pilih barang dari daftar lokasi atau tekan tombol simulasi untuk menampilkan detail barang.'
  );
}

function updatePreviewDiff() {
  const diffBox = document.getElementById('preview-diff');
  const physicalVal = parseInt(document.getElementById('input-physical-qty').value, 10);

  if (Number.isNaN(physicalVal)) {
    diffBox.textContent = '-';
    diffBox.className = 'preview-diff-box tabular';
    return;
  }

  if (state.scanMode === 'unrecorded') {
    diffBox.textContent = `+${physicalVal} unit (Baru)`;
    diffBox.className = 'preview-diff-box tabular diff-bad';
    return;
  }

  const item = state.items.find((it) => it.id === state.selectedItemId);
  if (!item) return;

  const diff = physicalVal - item.bookQty;
  if (diff === 0) {
    diffBox.textContent = '0 unit (Sesuai)';
    diffBox.className = 'preview-diff-box tabular diff-ok';
  } else {
    diffBox.textContent = `${diff > 0 ? '+' : ''}${diff} unit`;
    diffBox.className = 'preview-diff-box tabular diff-bad';
  }
}

function handleSaveInspection(e) {
  e.preventDefault();
  if (!getPermissions(state.session.role).canInspectField) {
    showToast('Hanya Auditor Internal yang dapat menyimpan hasil pemeriksaan lapangan.', 'danger');
    return;
  }

  const physicalQty = Math.max(0, parseInt(document.getElementById('input-physical-qty').value, 10) || 0);
  const note = document.getElementById('input-inspector-note').value.trim();
  const now = formatNow();
  const userLabel = getSessionUserLabel();

  if (state.scanMode === 'unrecorded') {
    const code = document.getElementById('input-unrecorded-code').value.trim() || `TMP-${state.items.length + 1}`;
    const name = document.getElementById('input-unrecorded-name').value.trim() || 'Barang Tidak Tercatat';
    const unitPrice = Math.max(0, parseInt(document.getElementById('input-unrecorded-price').value, 10) || 0);

    const newItem = {
      id: 'ITM-' + Date.now(),
      code,
      name,
      location: state.selectedLocation,
      bookQty: 0,
      physicalQty,
      unitPrice,
      checked: true,
      wrongLocation: false,
      unrecorded: true,
      foundLocation: state.selectedLocation,
      note: note || 'Barang fisik belum tercatat di pembukuan.'
    };
    state.items.unshift(newItem);

    state.findings.unshift({
      id: 'FND-' + Date.now(),
      itemId: newItem.id,
      code,
      name,
      type: 'Tidak Tercatat',
      location: state.selectedLocation,
      detail: `Pembukuan 0 unit, ditemukan fisik ${physicalQty} unit.`,
      note: newItem.note,
      auditorEmail: `${state.session.email} (${state.session.role})`,
      timestamp: now,
      resolved: false,
      resolvedBy: null,
      resolvedAt: null
    });

    state.history.unshift({
      id: 'HIS-' + Date.now(),
      timestamp: now,
      userLabel,
      code,
      location: state.selectedLocation,
      result: 'Tidak Tercatat',
      change: `0 -> ${physicalQty} unit`
    });

    saveState();
    resetInspectionDetail();
    renderAll();
    showToast(`Temuan barang tidak tercatat (${code}) berhasil disimpan.`, 'success');
    return;
  }

  const item = state.items.find((it) => it.id === state.selectedItemId);
  if (!item) return;

  const prevPhys = item.physicalQty;
  const isWrongLoc = state.scanMode === 'wrong-location' || item.location !== state.selectedLocation;

  item.physicalQty = physicalQty;
  item.checked = true;
  item.wrongLocation = isWrongLoc;
  item.foundLocation = state.selectedLocation;
  item.note = note;

  const diff = physicalQty - item.bookQty;
  let resultLabel = 'Sesuai';
  if (isWrongLoc && diff !== 0) resultLabel = `Salah Lokasi & Selisih (${diff > 0 ? '+' : ''}${diff})`;
  else if (isWrongLoc) resultLabel = 'Salah Lokasi';
  else if (diff !== 0) resultLabel = `Selisih (${diff > 0 ? '+' : ''}${diff})`;

  if (isWrongLoc || diff !== 0) {
    const fType = isWrongLoc ? 'Salah Lokasi' : 'Selisih Jumlah';
    const fDetail = isWrongLoc
      ? `Ditemukan di ${state.selectedLocation}, terdaftar di ${item.location}.`
      : `Pembukuan ${item.bookQty} unit, ditemukan ${physicalQty} unit (selisih ${diff > 0 ? '+' : ''}${diff} unit).`;

    const existingOpen = state.findings.find((f) => f.itemId === item.id && !f.resolved);
    if (existingOpen) {
      existingOpen.type = fType;
      existingOpen.detail = fDetail;
      existingOpen.note = note || existingOpen.note;
      existingOpen.auditorEmail = `${state.session.email} (${state.session.role})`;
      existingOpen.timestamp = now;
    } else {
      state.findings.unshift({
        id: 'FND-' + Date.now(),
        itemId: item.id,
        code: item.code,
        name: item.name,
        type: fType,
        location: state.selectedLocation,
        detail: fDetail,
        note: note || '-',
        auditorEmail: `${state.session.email} (${state.session.role})`,
        timestamp: now,
        resolved: false,
        resolvedBy: null,
        resolvedAt: null
      });
    }
  }

  state.history.unshift({
    id: 'HIS-' + Date.now(),
    timestamp: now,
    userLabel,
    code: item.code,
    location: state.selectedLocation,
    result: resultLabel,
    change: `${prevPhys === null ? item.bookQty : prevPhys} -> ${physicalQty} unit`
  });

  saveState();
  renderAll();
  showToast(`Hasil cek ${item.code} berhasil disimpan (${resultLabel}).`, diff === 0 && !isWrongLoc ? 'success' : 'info');
}

/* =========================================================
   TAB 2: DAFTAR STOK & SELISIH
   ========================================================= */
function renderInventoryTab() {
  if (!state.session) return;
  const perms = getPermissions(state.session.role);

  const totalItems = state.items.length;
  const checkedItems = state.items.filter((it) => it.checked).length;
  const varianceItems = state.items.filter((it) => getItemStatus(it) === 'variance');

  let totalVarianceRp = 0;
  state.items.forEach((it) => {
    if (it.checked && it.physicalQty !== null) {
      totalVarianceRp += (it.physicalQty - it.bookQty) * it.unitPrice;
    }
  });

  document.getElementById('kpi-total-items').textContent = totalItems;
  document.getElementById('kpi-checked-items').textContent = checkedItems;
  document.getElementById('kpi-variance-items').textContent = varianceItems.length;
  const kpiValEl = document.getElementById('kpi-variance-value');
  kpiValEl.textContent = formatRupiah(totalVarianceRp);
  kpiValEl.className = `kpi-value tabular ${totalVarianceRp < 0 ? 'kpi-danger' : ''}`;

  const filtered = state.items.filter((it) => {
    const matchesSearch =
      !state.inventorySearch ||
      it.code.toLowerCase().includes(state.inventorySearch) ||
      it.name.toLowerCase().includes(state.inventorySearch) ||
      it.location.toLowerCase().includes(state.inventorySearch);

    if (!matchesSearch) return false;
    if (state.inventoryFilter === 'all') return true;
    return getItemStatus(it) === state.inventoryFilter;
  });

  const tbody = document.getElementById('inventory-table-body');
  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="10" class="empty-state">Tidak ada barang yang cocok dengan pencarian atau filter.</td></tr>';
    return;
  }

  const inlineReason = getDisabledReason(state.session.role, ROLES.AUDITOR);
  const adjustReason = getDisabledReason(state.session.role, ROLES.ACCOUNTING);

  tbody.innerHTML = filtered
    .map((it) => {
      const status = getItemStatus(it);
      const statusLabel = getItemStatusLabel(it);
      const pillClass =
        status === 'match' ? 'status-match' : status === 'variance' ? 'status-variance' : 'status-unchecked';

      const physDisplay = it.physicalQty === null ? '' : it.physicalQty;
      const diffUnit = it.checked && it.physicalQty !== null ? it.physicalQty - it.bookQty : null;
      const diffRp = diffUnit !== null ? diffUnit * it.unitPrice : null;

      const diffClass = diffUnit === null ? '' : diffUnit === 0 ? 'text-success' : 'text-danger';
      const diffUnitStr = diffUnit === null ? '-' : `${diffUnit > 0 ? '+' : ''}${diffUnit}`;
      const diffRpStr = diffRp === null ? '-' : formatRupiah(diffRp);

      const canAdjustRow = status === 'variance';
      let actionHtml = '<span class="field-hint">-</span>';
      if (canAdjustRow) {
        if (perms.canApproveAdjustment) {
          actionHtml = `<button type="button" class="btn btn-primary btn-sm" data-adjust-id="${it.id}">Setujui Penyesuaian</button>`;
        } else {
          actionHtml = `
            <div class="table-action-wrap">
              <button type="button" class="btn btn-secondary btn-sm" disabled title="${escapeHtml(adjustReason)}">Setujui Penyesuaian</button>
              <span class="field-hint">${escapeHtml(adjustReason)}</span>
            </div>
          `;
        }
      }

      return `
        <tr>
          <td class="mono">${escapeHtml(it.code)}</td>
          <td><strong>${escapeHtml(it.name)}</strong></td>
          <td>${escapeHtml(it.location)}</td>
          <td class="num">${it.bookQty}</td>
          <td class="num">
            <input
              type="number"
              min="0"
              step="1"
              class="inline-qty-input"
              data-inline-id="${it.id}"
              value="${physDisplay}"
              placeholder="-"
              ${perms.canInspectField ? '' : `disabled title="${escapeHtml(inlineReason)}"`}
              aria-label="Hasil hitung fisik ${escapeHtml(it.name)}"
            >
          </td>
          <td class="num ${diffClass}">${diffUnitStr}</td>
          <td class="num">${formatRupiah(it.unitPrice)}</td>
          <td class="num ${diffClass}">${diffRpStr}</td>
          <td><span class="status-pill ${pillClass}">${statusLabel}</span></td>
          <td>${actionHtml}</td>
        </tr>
      `;
    })
    .join('');

  if (perms.canInspectField) {
    tbody.querySelectorAll('.inline-qty-input').forEach((input) => {
      input.addEventListener('change', (e) => {
        const id = e.target.dataset.inlineId;
        const item = state.items.find((it) => it.id === id);
        if (!item) return;
        const val = parseInt(e.target.value, 10);
        if (Number.isNaN(val) || val < 0) return;

        const prevPhys = item.physicalQty;
        item.physicalQty = val;
        item.checked = true;
        const diff = val - item.bookQty;

        state.history.unshift({
          id: 'HIS-' + Date.now(),
          timestamp: formatNow(),
          userLabel: getSessionUserLabel(),
          code: item.code,
          location: item.location,
          result: diff === 0 ? 'Sesuai' : `Selisih (${diff > 0 ? '+' : ''}${diff})`,
          change: `${prevPhys === null ? item.bookQty : prevPhys} -> ${val} unit (edit tabel)`
        });

        if (diff !== 0) {
          const existingOpen = state.findings.find((f) => f.itemId === item.id && !f.resolved);
          const detailText = `Pembukuan ${item.bookQty} unit, ditemukan ${val} unit (selisih ${diff > 0 ? '+' : ''}${diff} unit).`;
          if (existingOpen) {
            existingOpen.detail = detailText;
            existingOpen.timestamp = formatNow();
          } else {
            state.findings.unshift({
              id: 'FND-' + Date.now(),
              itemId: item.id,
              code: item.code,
              name: item.name,
              type: 'Selisih Jumlah',
              location: item.location,
              detail: detailText,
              note: item.note || 'Diperbarui langsung dari tabel stok.',
              auditorEmail: `${state.session.email} (${state.session.role})`,
              timestamp: formatNow(),
              resolved: false,
              resolvedBy: null,
              resolvedAt: null
            });
          }
        }

        saveState();
        renderAll();
        showToast(`Jumlah fisik ${item.code} diperbarui menjadi ${val} unit.`, 'success');
      });
    });
  }

  if (perms.canApproveAdjustment) {
    tbody.querySelectorAll('[data-adjust-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        approveAdjustment(btn.dataset.adjustId);
      });
    });
  }
}

function approveAdjustment(itemId) {
  if (!getPermissions(state.session.role).canApproveAdjustment) {
    showToast('Hanya Staf Akuntansi yang berwenang menyetujui penyesuaian stok.', 'danger');
    return;
  }

  const item = state.items.find((it) => it.id === itemId);
  if (!item) return;

  const oldBook = item.bookQty;
  const newBook = item.physicalQty !== null ? item.physicalQty : item.bookQty;
  item.bookQty = newBook;
  item.physicalQty = newBook;
  item.checked = true;
  item.wrongLocation = false;
  item.unrecorded = false;
  item.foundLocation = item.location;

  state.findings.forEach((f) => {
    if (f.itemId === item.id && !f.resolved) {
      f.resolved = true;
      f.resolvedBy = `${state.session.name} (${state.session.role})`;
      f.resolvedAt = formatNow();
    }
  });

  state.history.unshift({
    id: 'HIS-' + Date.now(),
    timestamp: formatNow(),
    userLabel: getSessionUserLabel(),
    code: item.code,
    location: item.location,
    result: 'Penyesuaian Akuntansi Disetujui',
    change: `Pembukuan ${oldBook} -> ${newBook} unit`
  });

  saveState();
  renderAll();
  showToast(`Penyesuaian akuntansi ${item.code} disetujui (${newBook} unit).`, 'success');
}

/* =========================================================
   TAB 3: DAFTAR TEMUAN & RIWAYAT
   ========================================================= */
function renderFindingsTab() {
  if (!state.session) return;
  const perms = getPermissions(state.session.role);
  const resolveReason = getDisabledReason(state.session.role, ROLES.HEAD_WAREHOUSE);

  const openCount = state.findings.filter((f) => !f.resolved).length;
  document.getElementById('findings-open-count').textContent = `${openCount} perlu tindak lanjut`;
  document.getElementById('history-count').textContent = `${state.history.length} catatan`;

  const listEl = document.getElementById('findings-list');
  if (state.findings.length === 0) {
    listEl.innerHTML = '<div class="empty-state">Belum ada temuan barang bermasalah.</div>';
  } else {
    listEl.innerHTML = state.findings
      .map((f) => {
        const badgeClass = f.resolved ? 'status-resolved' : 'status-variance';
        const badgeText = f.resolved ? 'Selesai Ditindaklanjuti' : f.type;

        let actionBlock = '';
        if (f.resolved) {
          actionBlock = `<span class="field-hint">Selesai oleh ${escapeHtml(f.resolvedBy || 'Kepala Gudang')} (${escapeHtml(f.resolvedAt || '-')})</span>`;
        } else if (perms.canResolveFinding) {
          actionBlock = `<button type="button" class="btn btn-navy btn-sm" data-resolve-finding="${f.id}">Tandai Selesai Ditindaklanjuti</button>`;
        } else {
          actionBlock = `
            <div class="table-action-wrap">
              <button type="button" class="btn btn-secondary btn-sm" disabled title="${escapeHtml(resolveReason)}">Tandai Selesai Ditindaklanjuti</button>
              <span class="field-hint">${escapeHtml(resolveReason)}</span>
            </div>
          `;
        }

        return `
          <div class="finding-card ${f.resolved ? 'is-resolved' : 'is-open'}">
            <div class="finding-main">
              <div class="finding-top">
                <span class="mono">${escapeHtml(f.code)}</span>
                <span class="finding-title">${escapeHtml(f.name)}</span>
                <span class="status-pill ${badgeClass}">${escapeHtml(badgeText)}</span>
              </div>
              <div class="finding-meta">
                Lokasi: ${escapeHtml(f.location)} &bull; ${escapeHtml(f.detail)} &bull; Dicatat oleh ${escapeHtml(f.auditorEmail)} (${escapeHtml(f.timestamp)})
              </div>
              <div class="finding-note">Catatan Pemeriksa: ${escapeHtml(f.note || '-')}</div>
            </div>
            <div>${actionBlock}</div>
          </div>
        `;
      })
      .join('');

    if (perms.canResolveFinding) {
      listEl.querySelectorAll('[data-resolve-finding]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const finding = state.findings.find((f) => f.id === btn.dataset.resolveFinding);
          if (!finding) return;
          finding.resolved = true;
          finding.resolvedBy = `${state.session.name} (${state.session.role})`;
          finding.resolvedAt = formatNow();

          const linkedItem = state.items.find((it) => it.id === finding.itemId);
          if (linkedItem && linkedItem.wrongLocation) {
            linkedItem.wrongLocation = false;
            linkedItem.foundLocation = linkedItem.location;
          }

          state.history.unshift({
            id: 'HIS-' + Date.now(),
            timestamp: formatNow(),
            userLabel: getSessionUserLabel(),
            code: finding.code,
            location: finding.location,
            result: 'Temuan Ditindaklanjuti',
            change: 'Status temuan ditutup Kepala Gudang'
          });

          saveState();
          renderAll();
          showToast(`Temuan ${finding.code} ditandai selesai ditindaklanjuti.`, 'success');
        });
      });
    }
  }

  const histBody = document.getElementById('history-table-body');
  if (state.history.length === 0) {
    histBody.innerHTML = '<tr><td colspan="6" class="empty-state">Belum ada riwayat aktivitas pemeriksaan.</td></tr>';
  } else {
    histBody.innerHTML = state.history
      .map(
        (h) => `
        <tr>
          <td class="tabular">${escapeHtml(h.timestamp)}</td>
          <td>${escapeHtml(h.userLabel || h.auditorEmail || '-')}</td>
          <td class="mono">${escapeHtml(h.code)}</td>
          <td>${escapeHtml(h.location)}</td>
          <td><strong>${escapeHtml(h.result)}</strong></td>
          <td class="tabular">${escapeHtml(h.change)}</td>
        </tr>
      `
      )
      .join('');
  }
}

/* =========================================================
   TAB 4: LAPORAN HASIL AUDIT & PENGESAHAN KEPALA GUDANG
   ========================================================= */
function approveWarehouseReport() {
  if (!getPermissions(state.session.role).canApproveWarehouseReport) {
    showToast('Hanya Kepala Gudang yang berwenang mengesahkan laporan gudang.', 'danger');
    return;
  }

  state.reportApproval = {
    name: state.session.name,
    email: state.session.email,
    role: state.session.role,
    timestamp: formatNow()
  };

  state.history.unshift({
    id: 'HIS-' + Date.now(),
    timestamp: state.reportApproval.timestamp,
    userLabel: getSessionUserLabel(),
    code: 'LAPORAN',
    location: state.reportLocation,
    result: 'Laporan Gudang Disahkan',
    change: `Disahkan oleh ${state.session.name}`
  });

  saveState();
  applyRoleAccessUI();
  renderAll();
  showToast('Laporan Hasil Audit berhasil disahkan oleh Kepala Gudang.', 'success');
}

function renderReportTab() {
  if (!state.session) return;

  const scopedItems =
    state.reportLocation === 'Semua Lokasi'
      ? state.items
      : state.items.filter((it) => it.location === state.reportLocation);

  document.getElementById('rep-date').textContent = formatNow();
  document.getElementById('rep-auditor-name').textContent = `${state.session.name} (${state.session.role})`;
  document.getElementById('rep-auditor-email').textContent = state.session.email;
  document.getElementById('rep-location').textContent = `${state.reportLocation} (${scopedItems.length} jenis barang)`;
  document.getElementById('rep-sig-auditor').textContent = state.session.name;
  document.getElementById('rep-sig-auditor-role').textContent = `${state.session.role} (${state.session.email})`;

  const approvalStatusEl = document.getElementById('rep-approval-status');
  const stampEl = document.getElementById('rep-sig-stamp');
  const whNameEl = document.getElementById('rep-sig-warehouse-name');
  const whMetaEl = document.getElementById('rep-sig-warehouse-meta');

  if (state.reportApproval) {
    approvalStatusEl.textContent = `Disahkan oleh ${state.reportApproval.name} pada ${state.reportApproval.timestamp}`;
    stampEl.hidden = false;
    whNameEl.textContent = state.reportApproval.name;
    whMetaEl.textContent = `${state.reportApproval.role} (${state.reportApproval.email}) • ${state.reportApproval.timestamp}`;
  } else {
    approvalStatusEl.textContent = 'Belum disahkan Kepala Gudang';
    stampEl.hidden = true;
    whNameEl.textContent = 'Menunggu Pengesahan Kepala Gudang';
    whMetaEl.textContent = 'Penanggung Jawab Gudang';
  }

  let totalBookValue = 0;
  let totalPhysicalValue = 0;

  scopedItems.forEach((it) => {
    totalBookValue += it.bookQty * it.unitPrice;
    const effQty = it.checked && it.physicalQty !== null ? it.physicalQty : it.bookQty;
    totalPhysicalValue += effQty * it.unitPrice;
  });

  const netDiff = totalPhysicalValue - totalBookValue;

  document.getElementById('rep-book-value').textContent = formatRupiah(totalBookValue);
  document.getElementById('rep-physical-value').textContent = formatRupiah(totalPhysicalValue);
  const diffEl = document.getElementById('rep-diff-value');
  diffEl.textContent = formatRupiah(netDiff);
  diffEl.className = `tabular ${netDiff < 0 ? 'text-danger' : netDiff > 0 ? 'text-success' : ''}`;

  const varianceList = scopedItems.filter((it) => getItemStatus(it) === 'variance');
  const tbody = document.getElementById('rep-variance-body');

  if (varianceList.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="8" class="empty-state">Tidak terdapat selisih atau temuan bermasalah pada lokasi ini.</td></tr>';
    return;
  }

  tbody.innerHTML = varianceList
    .map((it) => {
      const phys = it.physicalQty ?? 0;
      const diff = phys - it.bookQty;
      const diffRp = diff * it.unitPrice;
      const statusText = getItemStatusLabel(it);
      return `
        <tr>
          <td class="mono">${escapeHtml(it.code)}</td>
          <td>${escapeHtml(it.name)}</td>
          <td>${escapeHtml(it.location)}</td>
          <td class="num">${it.bookQty}</td>
          <td class="num">${phys}</td>
          <td class="num">${diff > 0 ? '+' : ''}${diff}</td>
          <td class="num">${formatRupiah(diffRp)}</td>
          <td>${escapeHtml(statusText)}${it.note ? ' - ' + escapeHtml(it.note) : ''}</td>
        </tr>
      `;
    })
    .join('');
}

function exportReportCSV() {
  const scopedItems =
    state.reportLocation === 'Semua Lokasi'
      ? state.items
      : state.items.filter((it) => it.location === state.reportLocation);

  const headers = [
    'Kode Barang',
    'Nama Barang',
    'Lokasi',
    'Jumlah Pembukuan',
    'Hasil Hitung Fisik',
    'Selisih Unit',
    'Nilai Satuan (Rp)',
    'Total Selisih (Rp)',
    'Status',
    'Catatan Pemeriksa'
  ];

  const rows = scopedItems.map((it) => {
    const phys = it.checked && it.physicalQty !== null ? it.physicalQty : '';
    const diff = it.checked && it.physicalQty !== null ? it.physicalQty - it.bookQty : '';
    const diffRp = diff !== '' ? diff * it.unitPrice : '';
    return [
      it.code,
      it.name,
      it.location,
      it.bookQty,
      phys,
      diff,
      it.unitPrice,
      diffRp,
      getItemStatusLabel(it),
      it.note || ''
    ];
  });

  const csvContent =
    '\uFEFF' +
    [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Laporan-Smart-Audit-Lens-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  showToast('File Excel (CSV) berhasil diunduh.', 'success');
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
