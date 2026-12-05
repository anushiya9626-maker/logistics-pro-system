/* ==========================================================================
   LogisticsPro - Logistics Management System (Vanilla JS + localStorage)
   Task ID: WD-LOG-001 | Student Code: DAS-LOG-001
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. STORAGE KEYS & SEED DATA (Indian Logistics Sample Dataset)
     ------------------------------------------------------------------------ */
  const STORAGE_KEYS = {
    USERS: 'lp_users',
    CURRENT_USER: 'lp_current_user',
    THEME: 'lp_theme',
    SHIPMENTS: 'lp_shipments',
    VEHICLES: 'lp_vehicles',
    DRIVERS: 'lp_drivers',
    WAREHOUSES: 'lp_warehouses',
    ORDERS: 'lp_orders',
    ROUTES: 'lp_routes'
  };

  // Realistic inter-city road distances in km (India)
  const CITY_DISTANCES = {
    Mumbai: { Mumbai: 0, Delhi: 1415, Chennai: 1338, Bangalore: 984, Hyderabad: 711, Pune: 149, Kolkata: 1960, Ahmedabad: 524 },
    Delhi: { Mumbai: 1415, Delhi: 0, Chennai: 2195, Bangalore: 2150, Hyderabad: 1580, Pune: 1440, Kolkata: 1530, Ahmedabad: 940 },
    Chennai: { Mumbai: 1338, Delhi: 2195, Chennai: 0, Bangalore: 347, Hyderabad: 627, Pune: 1190, Kolkata: 1660, Ahmedabad: 1840 },
    Bangalore: { Mumbai: 984, Delhi: 2150, Chennai: 347, Bangalore: 0, Hyderabad: 570, Pune: 840, Kolkata: 1870, Ahmedabad: 1490 },
    Hyderabad: { Mumbai: 711, Delhi: 1580, Chennai: 627, Bangalore: 570, Hyderabad: 0, Pune: 560, Kolkata: 1490, Ahmedabad: 1210 },
    Pune: { Mumbai: 149, Delhi: 1440, Chennai: 1190, Bangalore: 840, Hyderabad: 560, Pune: 0, Kolkata: 1850, Ahmedabad: 660 },
    Kolkata: { Mumbai: 1960, Delhi: 1530, Chennai: 1660, Bangalore: 1870, Hyderabad: 1490, Pune: 1850, Kolkata: 0, Ahmedabad: 2060 },
    Ahmedabad: { Mumbai: 524, Delhi: 940, Chennai: 1840, Bangalore: 1490, Hyderabad: 1210, Pune: 660, Kolkata: 2060, Ahmedabad: 0 }
  };

  const DEFAULT_USERS = [
    {
      id: 'USR-001',
      name: 'Anushiya',
      email: 'admin@logisticspro.in',
      password: 'admin123',
      role: 'Operations Manager'
    }
  ];

  const SEED_VEHICLES = [
    { id: 'VEH-01', plateNumber: 'MH-04-DK-8821', type: 'Container Trailer', capacity: '22 Tons', status: 'Active' },
    { id: 'VEH-02', plateNumber: 'DL-01-GC-4410', type: 'Heavy Truck', capacity: '18 Tons', status: 'Active' },
    { id: 'VEH-03', plateNumber: 'TN-09-BX-3190', type: 'Refrigerated Van', capacity: '10 Tons', status: 'Active' },
    { id: 'VEH-04', plateNumber: 'KA-03-MN-7742', type: 'Cargo Van', capacity: '6 Tons', status: 'Active' },
    { id: 'VEH-05', plateNumber: 'WB-11-TR-5509', type: 'Heavy Truck', capacity: '16 Tons', status: 'Maintenance' },
    { id: 'VEH-06', plateNumber: 'GJ-18-AZ-2048', type: 'Mini Truck', capacity: '4 Tons', status: 'Active' }
  ];

  const SEED_DRIVERS = [
    { id: 'DRV-01', name: 'Rajesh Sharma', license: 'MH14-2019004521', contact: '+91 98204 51230', assignedVehicle: 'MH-04-DK-8821', status: 'On Duty' },
    { id: 'DRV-02', name: 'Vikram Singh', license: 'DL04-2018007812', contact: '+91 98112 33490', assignedVehicle: 'DL-01-GC-4410', status: 'On Duty' },
    { id: 'DRV-03', name: 'Karthik Subramanian', license: 'TN09-2020001934', contact: '+91 98401 77821', assignedVehicle: 'TN-09-BX-3190', status: 'Available' },
    { id: 'DRV-04', name: 'Suresh Gowda', license: 'KA03-2017009123', contact: '+91 99001 44512', assignedVehicle: 'KA-03-MN-7742', status: 'On Duty' },
    { id: 'DRV-05', name: 'Anirban Chatterjee', license: 'WB11-2016003481', contact: '+91 98300 66219', assignedVehicle: 'WB-11-TR-5509', status: 'Off Duty' },
    { id: 'DRV-06', name: 'Hardik Patel', license: 'GJ18-2021006654', contact: '+91 98250 11874', assignedVehicle: 'GJ-18-AZ-2048', status: 'Available' }
  ];

  const SEED_SHIPMENTS = [
    {
      id: 'SHP-01',
      trackingNumber: 'LOG-2026-001',
      origin: 'Mumbai',
      destination: 'Delhi',
      status: 'In Transit',
      driver: 'Rajesh Sharma',
      vehicle: 'MH-04-DK-8821',
      estimatedDelivery: '2026-12-07',
      actualDelivery: '',
      freightCost: 68500,
      currentCheckpoint: 'Vadodara Highway Toll Plaza (NH-48)',
      progress: 52
    },
    {
      id: 'SHP-02',
      trackingNumber: 'LOG-2026-002',
      origin: 'Chennai',
      destination: 'Bangalore',
      status: 'Delivered',
      driver: 'Karthik Subramanian',
      vehicle: 'TN-09-BX-3190',
      estimatedDelivery: '2026-12-04',
      actualDelivery: '2026-12-04',
      freightCost: 24500,
      currentCheckpoint: 'Bangalore Nelamangala Hub (Signed)',
      progress: 100
    },
    {
      id: 'SHP-03',
      trackingNumber: 'LOG-2026-003',
      origin: 'Pune',
      destination: 'Hyderabad',
      status: 'Out for Delivery',
      driver: 'Suresh Gowda',
      vehicle: 'KA-03-MN-7742',
      estimatedDelivery: '2026-12-05',
      actualDelivery: '',
      freightCost: 31200,
      currentCheckpoint: 'Hyderabad Shamshabad Last-Mile Dispatch',
      progress: 84
    },
    {
      id: 'SHP-04',
      trackingNumber: 'LOG-2026-004',
      origin: 'Kolkata',
      destination: 'Ahmedabad',
      status: 'Pending',
      driver: 'Hardik Patel',
      vehicle: 'GJ-18-AZ-2048',
      estimatedDelivery: '2026-12-10',
      actualDelivery: '',
      freightCost: 79000,
      currentCheckpoint: 'Kolkata Dankuni Hub - Awaiting Dispatch',
      progress: 12
    },
    {
      id: 'SHP-05',
      trackingNumber: 'LOG-2026-005',
      origin: 'Bangalore',
      destination: 'Mumbai',
      status: 'Delivered',
      driver: 'Vikram Singh',
      vehicle: 'DL-01-GC-4410',
      estimatedDelivery: '2026-12-03',
      actualDelivery: '2026-12-03',
      freightCost: 54000,
      currentCheckpoint: 'Mumbai Bhiwandi Hub (POD Verified)',
      progress: 100
    },
    {
      id: 'SHP-06',
      trackingNumber: 'LOG-2026-006',
      origin: 'Delhi',
      destination: 'Pune',
      status: 'In Transit',
      driver: 'Vikram Singh',
      vehicle: 'DL-01-GC-4410',
      estimatedDelivery: '2026-12-08',
      actualDelivery: '',
      freightCost: 62800,
      currentCheckpoint: 'Jaipur Logistics Bypass',
      progress: 45
    },
    {
      id: 'SHP-07',
      trackingNumber: 'LOG-2026-007',
      origin: 'Ahmedabad',
      destination: 'Chennai',
      status: 'Cancelled',
      driver: 'Anirban Chatterjee',
      vehicle: 'WB-11-TR-5509',
      estimatedDelivery: '2026-12-09',
      actualDelivery: '',
      freightCost: 0,
      currentCheckpoint: 'Cancelled by Consignor prior to loading',
      progress: 0
    }
  ];

  const SEED_WAREHOUSES = [
    {
      id: 'WH-01',
      name: 'Bhiwandi Mega Fulfillment Hub',
      city: 'Mumbai, Maharashtra',
      capacity: 1000,
      items: [
        { id: 'INV-101', name: 'Consumer Electronics Pallets', sku: 'ELC-882', qty: 320 },
        { id: 'INV-102', name: 'FMCG Packaged Cartons', sku: 'FMC-214', qty: 280 },
        { id: 'INV-103', name: 'Industrial Bearings Crates', sku: 'IND-109', qty: 140 }
      ]
    },
    {
      id: 'WH-02',
      name: 'Gurgaon North Logistics Park',
      city: 'Delhi NCR, Haryana',
      capacity: 850,
      items: [
        { id: 'INV-201', name: 'Automotive Spare Parts', sku: 'AUT-440', qty: 410 },
        { id: 'INV-202', name: 'Apparel & Textile Bales', sku: 'TXT-319', qty: 260 },
        { id: 'INV-203', name: 'E-Commerce Parcel Bins', sku: 'ECM-901', qty: 120 }
      ]
    },
    {
      id: 'WH-03',
      name: 'Sriperumbudur Cold & Auto Hub',
      city: 'Chennai, Tamil Nadu',
      capacity: 700,
      items: [
        { id: 'INV-301', name: 'Pharma Cold-Chain Boxes', sku: 'PHM-550', qty: 210 },
        { id: 'INV-302', name: 'EV Battery Modules', sku: 'EVB-712', qty: 185 }
      ]
    },
    {
      id: 'WH-04',
      name: 'Nelamangala Tech Freight Center',
      city: 'Bangalore, Karnataka',
      capacity: 600,
      items: [
        { id: 'INV-401', name: 'IT Server Racks', sku: 'ITR-601', qty: 195 },
        { id: 'INV-402', name: 'Precision Medical Devices', sku: 'MED-404', qty: 165 }
      ]
    }
  ];

  const SEED_ORDERS = [
    {
      id: 'ORD-01',
      orderId: 'ORD-2026-101',
      customerName: 'Reliance Retail Supply Ltd.',
      items: '45x LED Display Units, 120x Retail POS Kits',
      origin: 'Mumbai',
      destination: 'Delhi',
      orderValue: 184000,
      linkedShipmentId: 'LOG-2026-001',
      orderStatus: 'Shipped'
    },
    {
      id: 'ORD-02',
      orderId: 'ORD-2026-102',
      customerName: 'Apollo Pharmacy Cold Chain',
      items: '80x Insulated Vaccine & Insulin Crates',
      origin: 'Chennai',
      destination: 'Bangalore',
      orderValue: 96500,
      linkedShipmentId: 'LOG-2026-002',
      orderStatus: 'Delivered'
    },
    {
      id: 'ORD-03',
      orderId: 'ORD-2026-103',
      customerName: 'Tata AutoComp Systems',
      items: '220x Precision Gearbox Assemblies',
      origin: 'Pune',
      destination: 'Hyderabad',
      orderValue: 245000,
      linkedShipmentId: 'LOG-2026-003',
      orderStatus: 'Shipped'
    },
    {
      id: 'ORD-04',
      orderId: 'ORD-2026-104',
      customerName: 'Flipkart Regional Fulfillment',
      items: '340x Electronics & Smart Home Boxes',
      origin: 'Bangalore',
      destination: 'Hyderabad',
      orderValue: 152000,
      linkedShipmentId: '',
      orderStatus: 'Pending'
    },
    {
      id: 'ORD-05',
      orderId: 'ORD-2026-105',
      customerName: 'Britannia Ind. Distributors',
      items: '500x Packaged Food Pallets',
      origin: 'Kolkata',
      destination: 'Mumbai',
      orderValue: 118000,
      linkedShipmentId: '',
      orderStatus: 'Processing'
    }
  ];

  const SEED_ROUTES = [
    {
      id: 'RTE-01',
      routeCode: 'RT-MUM-DEL-01',
      origin: 'Mumbai',
      destination: 'Delhi',
      stops: ['Surat', 'Vadodara', 'Udaipur', 'Jaipur'],
      vehicle: 'MH-04-DK-8821',
      mode: 'Express',
      distanceKm: 1475,
      transitHours: 25.5,
      estimatedCost: 67850
    },
    {
      id: 'RTE-02',
      routeCode: 'RT-CHN-BLR-02',
      origin: 'Chennai',
      destination: 'Bangalore',
      stops: ['Vellore', 'Hosur'],
      vehicle: 'TN-09-BX-3190',
      mode: 'Standard',
      distanceKm: 367,
      transitHours: 7.4,
      estimatedCost: 16882
    },
    {
      id: 'RTE-03',
      routeCode: 'RT-PUN-HYD-03',
      origin: 'Pune',
      destination: 'Hyderabad',
      stops: ['Solapur', 'Zaheerabad'],
      vehicle: 'KA-03-MN-7742',
      mode: 'Eco',
      distanceKm: 584,
      transitHours: 12.6,
      estimatedCost: 24528
    }
  ];

  /* ------------------------------------------------------------------------
     2. APPLICATION STATE & STORAGE HELPERS
     ------------------------------------------------------------------------ */
  const state = {
    currentUser: null,
    activeSection: 'dashboard',
    activeFleetTab: 'vehicles',
    selectedTrackingNumber: 'LOG-2026-001',
    users: [],
    shipments: [],
    vehicles: [],
    drivers: [],
    warehouses: [],
    orders: [],
    routes: []
  };

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return JSON.parse(JSON.stringify(fallback));
      return JSON.parse(raw);
    } catch {
      return JSON.parse(JSON.stringify(fallback));
    }
  }

  function writeStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function initData() {
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) writeStorage(STORAGE_KEYS.USERS, DEFAULT_USERS);
    if (!localStorage.getItem(STORAGE_KEYS.VEHICLES)) writeStorage(STORAGE_KEYS.VEHICLES, SEED_VEHICLES);
    if (!localStorage.getItem(STORAGE_KEYS.DRIVERS)) writeStorage(STORAGE_KEYS.DRIVERS, SEED_DRIVERS);
    if (!localStorage.getItem(STORAGE_KEYS.SHIPMENTS)) writeStorage(STORAGE_KEYS.SHIPMENTS, SEED_SHIPMENTS);
    if (!localStorage.getItem(STORAGE_KEYS.WAREHOUSES)) writeStorage(STORAGE_KEYS.WAREHOUSES, SEED_WAREHOUSES);
    if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) writeStorage(STORAGE_KEYS.ORDERS, SEED_ORDERS);
    if (!localStorage.getItem(STORAGE_KEYS.ROUTES)) writeStorage(STORAGE_KEYS.ROUTES, SEED_ROUTES);

    state.users = readStorage(STORAGE_KEYS.USERS, DEFAULT_USERS);
    state.vehicles = readStorage(STORAGE_KEYS.VEHICLES, SEED_VEHICLES);
    state.drivers = readStorage(STORAGE_KEYS.DRIVERS, SEED_DRIVERS);
    state.shipments = readStorage(STORAGE_KEYS.SHIPMENTS, SEED_SHIPMENTS);
    state.warehouses = readStorage(STORAGE_KEYS.WAREHOUSES, SEED_WAREHOUSES);
    state.orders = readStorage(STORAGE_KEYS.ORDERS, SEED_ORDERS);
    state.routes = readStorage(STORAGE_KEYS.ROUTES, SEED_ROUTES);
    state.currentUser = readStorage(STORAGE_KEYS.CURRENT_USER, null);

    // Sync default operator name if previously saved as Arjun Mehta
    let usersUpdated = false;
    state.users.forEach((u) => {
      if (u.id === 'USR-001' && u.name === 'Arjun Mehta') {
        u.name = 'Anushiya';
        usersUpdated = true;
      }
    });
    if (usersUpdated) writeStorage(STORAGE_KEYS.USERS, state.users);

    if (state.currentUser && state.currentUser.id === 'USR-001' && state.currentUser.name === 'Arjun Mehta') {
      state.currentUser.name = 'Anushiya';
      writeStorage(STORAGE_KEYS.CURRENT_USER, state.currentUser);
    }
  }

  function resetDemoData() {
    writeStorage(STORAGE_KEYS.VEHICLES, SEED_VEHICLES);
    writeStorage(STORAGE_KEYS.DRIVERS, SEED_DRIVERS);
    writeStorage(STORAGE_KEYS.SHIPMENTS, SEED_SHIPMENTS);
    writeStorage(STORAGE_KEYS.WAREHOUSES, SEED_WAREHOUSES);
    writeStorage(STORAGE_KEYS.ORDERS, SEED_ORDERS);
    writeStorage(STORAGE_KEYS.ROUTES, SEED_ROUTES);
    initData();
    renderAll();
    showToast('Sample Indian logistics data restored.', 'success');
  }

  /* ------------------------------------------------------------------------
     3. UTILITY FUNCTIONS
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatINR(amount) {
    const num = Number(amount) || 0;
    return '&#8377;' + num.toLocaleString('en-IN');
  }

  function formatINRPlain(amount) {
    const num = Number(amount) || 0;
    return '₹' + num.toLocaleString('en-IN');
  }

  function getStatusBadgeClass(status) {
    const map = {
      'Pending': 'badge-pending',
      'Processing': 'badge-info',
      'In Transit': 'badge-transit',
      'Out for Delivery': 'badge-out',
      'Delivered': 'badge-delivered',
      'Shipped': 'badge-transit',
      'Cancelled': 'badge-cancelled',
      'Active': 'badge-active',
      'On Duty': 'badge-transit',
      'Available': 'badge-active',
      'Off Duty': 'badge-cancelled',
      'Maintenance': 'badge-maintenance'
    };
    return map[status] || 'badge-info';
  }

  function generateId(prefix) {
    return `${prefix}-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;
  }

  function generateNextTrackingNumber() {
    let maxNum = 0;
    state.shipments.forEach((s) => {
      const m = /^LOG-2026-(\d+)$/i.exec(s.trackingNumber);
      if (m) maxNum = Math.max(maxNum, parseInt(m[1], 10));
    });
    return `LOG-2026-${String(maxNum + 1).padStart(3, '0')}`;
  }

  function generateNextOrderId() {
    let maxNum = 100;
    state.orders.forEach((o) => {
      const m = /^ORD-2026-(\d+)$/i.exec(o.orderId);
      if (m) maxNum = Math.max(maxNum, parseInt(m[1], 10));
    });
    return `ORD-2026-${maxNum + 1}`;
  }

  function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? 'fa-circle-check'
      : type === 'error' ? 'fa-circle-exclamation'
      : type === 'warning' ? 'fa-triangle-exclamation'
      : 'fa-circle-info';
    toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(6px)';
      toast.style.transition = 'all 0.2s ease';
      setTimeout(() => toast.remove(), 220);
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     4. MODAL MANAGER
     ------------------------------------------------------------------------ */
  const modalEl = document.getElementById('appModal');
  const modalTitleEl = document.getElementById('modalTitle');
  const modalBodyEl = document.getElementById('modalBody');

  function openModal(title, htmlContent) {
    modalTitleEl.textContent = title;
    modalBodyEl.innerHTML = htmlContent;
    modalEl.classList.add('open');
    modalEl.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    modalEl.classList.remove('open');
    modalEl.setAttribute('aria-hidden', 'true');
    modalBodyEl.innerHTML = '';
  }

  document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
  modalEl.addEventListener('click', (e) => {
    if (e.target === modalEl) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalEl.classList.contains('open')) closeModal();
  });

  /* ------------------------------------------------------------------------
     5. AUTHENTICATION (Login / Register / One-Click Demo / Logout)
     ------------------------------------------------------------------------ */
  const authScreen = document.getElementById('authScreen');
  const appShell = document.getElementById('appShell');

  function updateAuthView() {
    if (state.currentUser) {
      authScreen.classList.add('hidden');
      appShell.classList.remove('hidden');
      const name = state.currentUser.name || 'Operator';
      const parts = name.trim().split(/\s+/);
      const initials = (parts.length === 1 ? parts[0].slice(0, 2) : parts.map((p) => p[0]).join('').slice(0, 2)).toUpperCase();
      document.getElementById('userAvatar').textContent = initials;
      document.getElementById('userDisplayName').textContent = name;
      document.getElementById('userDisplayRole').textContent = state.currentUser.role || 'Operations Manager';
      renderAll();
    } else {
      authScreen.classList.remove('hidden');
      appShell.classList.add('hidden');
    }
  }

  // Auth Tabs Switching
  document.querySelectorAll('.auth-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.auth-tab').forEach((t) => t.classList.remove('active'));
      document.querySelectorAll('.auth-form').forEach((f) => f.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.dataset.authTab === 'register' ? 'registerForm' : 'loginForm';
      document.getElementById(target).classList.add('active');
      document.getElementById('loginError').textContent = '';
      document.getElementById('registerError').textContent = '';
    });
  });

  // Login Form Submit
  document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;
    const errorEl = document.getElementById('loginError');

    const user = state.users.find((u) => u.email.toLowerCase() === email && u.password === password);
    if (!user) {
      errorEl.textContent = 'Invalid email or password. Try Demo Login below.';
      return;
    }

    errorEl.textContent = '';
    state.currentUser = { id: user.id, name: user.name, email: user.email, role: user.role };
    writeStorage(STORAGE_KEYS.CURRENT_USER, state.currentUser);
    updateAuthView();
    showToast(`Welcome back, ${user.name}!`, 'success');
  });

  // Register Form Submit
  document.getElementById('registerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim().toLowerCase();
    const role = document.getElementById('regRole').value;
    const password = document.getElementById('regPassword').value;
    const errorEl = document.getElementById('registerError');

    if (!name || !email || password.length < 6) {
      errorEl.textContent = 'Please provide a valid name, email, and password (6+ characters).';
      return;
    }

    if (state.users.some((u) => u.email.toLowerCase() === email)) {
      errorEl.textContent = 'An account with this email already exists.';
      return;
    }

    const newUser = { id: generateId('USR'), name, email, password, role };
    state.users.push(newUser);
    writeStorage(STORAGE_KEYS.USERS, state.users);

    state.currentUser = { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role };
    writeStorage(STORAGE_KEYS.CURRENT_USER, state.currentUser);
    errorEl.textContent = '';
    e.target.reset();
    updateAuthView();
    showToast(`Account created! Signed in as ${name}.`, 'success');
  });

  // One-Click Demo Login
  document.getElementById('demoLoginBtn').addEventListener('click', () => {
    const demo = state.users[0] || DEFAULT_USERS[0];
    state.currentUser = { id: demo.id, name: demo.name, email: demo.email, role: demo.role };
    writeStorage(STORAGE_KEYS.CURRENT_USER, state.currentUser);
    updateAuthView();
    showToast('Signed in with Demo Admin profile.', 'success');
  });

  // Logout Handlers
  function handleLogout() {
    state.currentUser = null;
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    updateAuthView();
    showToast('You have been signed out.', 'info');
  }

  document.getElementById('sidebarLogoutBtn').addEventListener('click', handleLogout);
  document.getElementById('topbarLogoutBtn').addEventListener('click', handleLogout);

  /* ------------------------------------------------------------------------
     6. NAVIGATION, RESPONSIVE SIDEBAR & DARK MODE
     ------------------------------------------------------------------------ */
  const SECTION_META = {
    dashboard: { title: 'Dashboard', subtitle: 'Real-time overview of pan-India logistics operations' },
    shipments: { title: 'Shipment Management', subtitle: 'Create, track, update, and manage freight consignments' },
    fleet: { title: 'Fleet & Driver Management', subtitle: 'Monitor active vehicles, maintenance schedules, and assigned drivers' },
    warehouses: { title: 'Warehouse Management', subtitle: 'Track hub capacity utilization and live inventory stock levels' },
    routes: { title: 'Route Planning', subtitle: 'Calculate optimal highway corridors, transit time, and fleet assignments' },
    orders: { title: 'Order Management', subtitle: 'Manage customer orders and convert fulfilled orders into shipments' },
    tracking: { title: 'Real-Time Tracking', subtitle: 'Visual step-by-step delivery milestones and simulated live route progress' },
    reports: { title: 'Reports & Analytics', subtitle: 'Export CSV ledgers, performance metrics, and print-ready PDF reports' }
  };

  const sidebar = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');

  function switchSection(sectionName) {
    if (!SECTION_META[sectionName]) return;
    state.activeSection = sectionName;

    document.querySelectorAll('.nav-link').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.section === sectionName);
    });
    document.querySelectorAll('.content-section').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `section-${sectionName}`);
    });

    document.getElementById('pageTitle').textContent = SECTION_META[sectionName].title;
    document.getElementById('pageSubtitle').textContent = SECTION_META[sectionName].subtitle;

    // Close mobile sidebar after navigating
    sidebar.classList.remove('mobile-open');
    sidebarOverlay.classList.remove('active');

    renderCurrentSection();
  }

  document.querySelectorAll('.nav-link').forEach((btn) => {
    btn.addEventListener('click', () => switchSection(btn.dataset.section));
  });

  document.querySelectorAll('[data-goto]').forEach((btn) => {
    btn.addEventListener('click', () => switchSection(btn.dataset.goto));
  });

  document.getElementById('hamburgerBtn').addEventListener('click', () => {
    if (window.innerWidth <= 992) {
      sidebar.classList.toggle('mobile-open');
      sidebarOverlay.classList.toggle('active');
    } else {
      document.body.classList.toggle('sidebar-collapsed');
    }
  });

  document.getElementById('closeSidebarBtn').addEventListener('click', () => {
    sidebar.classList.remove('mobile-open');
    sidebarOverlay.classList.remove('active');
  });

  sidebarOverlay.addEventListener('click', () => {
    sidebar.classList.remove('mobile-open');
    sidebarOverlay.classList.remove('active');
  });

  // Dark Mode Toggle
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    const icon = document.querySelector('#themeToggleBtn i');
    icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }

  applyTheme(localStorage.getItem(STORAGE_KEYS.THEME) || 'light');
  document.getElementById('themeToggleBtn').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  // Reset Demo Data Button with Confirmation Modal
  document.getElementById('resetDemoBtn').addEventListener('click', () => {
    openModal('Reset Sample Data', `
      <p style="margin-bottom: 16px;">This will restore all Shipments, Vehicles, Drivers, Warehouses, Orders, and Planned Routes back to the initial Indian logistics demo dataset. Your user account will stay intact.</p>
      <div class="form-actions">
        <button type="button" class="btn btn-outline" id="cancelResetBtn">Cancel</button>
        <button type="button" class="btn btn-primary" id="confirmResetBtn"><i class="fa-solid fa-rotate-left"></i> Restore Demo Data</button>
      </div>
    `);
    document.getElementById('cancelResetBtn').addEventListener('click', closeModal);
    document.getElementById('confirmResetBtn').addEventListener('click', () => {
      closeModal();
      resetDemoData();
    });
  });

  // Topbar Quick Track
  function triggerQuickTrack() {
    const val = document.getElementById('quickTrackInput').value.trim();
    if (!val) {
      showToast('Enter a tracking number like LOG-2026-001.', 'warning');
      return;
    }
    state.selectedTrackingNumber = val;
    document.getElementById('trackingSearchInput').value = val;
    switchSection('tracking');
  }

  document.getElementById('quickTrackBtn').addEventListener('click', triggerQuickTrack);
  document.getElementById('quickTrackInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') triggerQuickTrack();
  });

  /* ------------------------------------------------------------------------
     7. MODULE 1: DASHBOARD RENDERING
     ------------------------------------------------------------------------ */
  function getWarehouseUsed(wh) {
    return (wh.items || []).reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
  }

  function renderDashboard() {
    const totalShipments = state.shipments.length;
    const activeFleet = state.vehicles.filter((v) => v.status === 'Active').length;
    const totalFleet = state.vehicles.length;

    const totalWhCap = state.warehouses.reduce((s, w) => s + Number(w.capacity || 0), 0);
    const totalWhUsed = state.warehouses.reduce((s, w) => s + getWarehouseUsed(w), 0);
    const warehousePct = totalWhCap > 0 ? Math.round((totalWhUsed / totalWhCap) * 100) : 0;

    const deliveredOrders = state.orders.filter((o) => o.orderStatus === 'Delivered').length;
    const deliveredShipments = state.shipments.filter((s) => s.status === 'Delivered').length;
    const revenue = state.shipments
      .filter((s) => s.status !== 'Cancelled')
      .reduce((sum, s) => sum + (Number(s.freightCost) || 0), 0);

    document.getElementById('dashboardKpis').innerHTML = `
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Total Shipments</div>
          <div class="kpi-value">${totalShipments}</div>
          <div class="kpi-meta">${deliveredShipments} delivered successfully</div>
        </div>
        <div class="kpi-icon blue"><i class="fa-solid fa-boxes-packing"></i></div>
      </div>
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Active Fleet</div>
          <div class="kpi-value">${activeFleet} / ${totalFleet}</div>
          <div class="kpi-meta">${totalFleet - activeFleet} in maintenance</div>
        </div>
        <div class="kpi-icon cyan"><i class="fa-solid fa-truck-moving"></i></div>
      </div>
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Warehouse Capacity</div>
          <div class="kpi-value">${warehousePct}%</div>
          <div class="kpi-meta">${totalWhUsed.toLocaleString('en-IN')} / ${totalWhCap.toLocaleString('en-IN')} units</div>
        </div>
        <div class="kpi-icon amber"><i class="fa-solid fa-warehouse"></i></div>
      </div>
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Delivered Orders</div>
          <div class="kpi-value">${deliveredOrders}</div>
          <div class="kpi-meta">Out of ${state.orders.length} customer orders</div>
        </div>
        <div class="kpi-icon green"><i class="fa-solid fa-clipboard-check"></i></div>
      </div>
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Freight Revenue</div>
          <div class="kpi-value">${formatINR(revenue)}</div>
          <div class="kpi-meta">Active &amp; completed consignments</div>
        </div>
        <div class="kpi-icon purple"><i class="fa-solid fa-indian-rupee-sign"></i></div>
      </div>
    `;

    // Visual Donut Chart for Shipment Status Breakdown
    const statuses = [
      { label: 'Delivered', color: '#10B981' },
      { label: 'In Transit', color: '#0EA5E9' },
      { label: 'Out for Delivery', color: '#8B5CF6' },
      { label: 'Pending', color: '#F59E0B' },
      { label: 'Cancelled', color: '#EF4444' }
    ];

    const counts = statuses.map((st) => ({
      ...st,
      count: state.shipments.filter((s) => s.status === st.label).length
    }));

    const radius = 56;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;
    const segmentsSvg = totalShipments === 0
      ? `<circle cx="75" cy="75" r="${radius}" fill="none" stroke="var(--border-color)" stroke-width="18" />`
      : counts.map((item) => {
          const slice = (item.count / totalShipments) * circumference;
          const svg = `<circle cx="75" cy="75" r="${radius}" fill="none" stroke="${item.color}" stroke-width="18" stroke-dasharray="${slice} ${circumference - slice}" stroke-dashoffset="${-offset}" />`;
          offset += slice;
          return svg;
        }).join('');

    document.getElementById('dashboardStatusChart').innerHTML = `
      <div class="donut-wrap">
        <svg viewBox="0 0 150 150" width="150" height="150" style="transform: rotate(-90deg);">
          ${segmentsSvg}
        </svg>
        <div class="donut-center">
          <strong>${totalShipments}</strong>
          <span>Shipments</span>
        </div>
      </div>
      <div class="status-legend">
        ${counts.map((c) => {
          const pct = totalShipments ? Math.round((c.count / totalShipments) * 100) : 0;
          return `
            <div class="legend-row">
              <div class="legend-left">
                <span class="legend-dot" style="background:${c.color};"></span>
                <span>${c.label}</span>
              </div>
              <strong>${c.count} (${pct}%)</strong>
            </div>
          `;
        }).join('')}
      </div>
    `;

    // Warehouse Utilization Bars
    document.getElementById('dashboardWarehouseBars').innerHTML = state.warehouses.map((wh) => {
      const used = getWarehouseUsed(wh);
      const pct = wh.capacity > 0 ? Math.min(100, Math.round((used / wh.capacity) * 100)) : 0;
      const barClass = pct >= 90 ? 'danger' : pct >= 75 ? 'warning' : '';
      return `
        <div class="progress-item">
          <div class="progress-head">
            <span><strong>${escapeHtml(wh.name)}</strong> (${escapeHtml(wh.city.split(',')[0])})</span>
            <span>${used} / ${wh.capacity} (${pct}%)</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${barClass}" style="width: ${pct}%;"></div>
          </div>
        </div>
      `;
    }).join('') || '<div class="empty-state">No warehouses configured.</div>';

    // Recent Shipments Table (latest 5)
    const recent = [...state.shipments].slice(-5).reverse();
    document.getElementById('recentShipmentsBody').innerHTML = recent.map((s) => `
      <tr>
        <td><span class="tracking-code">${escapeHtml(s.trackingNumber)}</span></td>
        <td>${escapeHtml(s.origin)} &rarr; ${escapeHtml(s.destination)}</td>
        <td>${escapeHtml(s.driver)}<br><small style="color:var(--text-muted);">${escapeHtml(s.vehicle)}</small></td>
        <td>${escapeHtml(s.estimatedDelivery || '--')}</td>
        <td>${formatINR(s.freightCost)}</td>
        <td><span class="badge ${getStatusBadgeClass(s.status)}">${escapeHtml(s.status)}</span></td>
        <td>
          <div class="action-btns">
            <button type="button" class="icon-btn" title="Track Live" onclick="window.__lp.trackShipment('${escapeHtml(s.trackingNumber)}')">
              <i class="fa-solid fa-location-crosshairs"></i>
            </button>
            <button type="button" class="icon-btn" title="View Details" onclick="window.__lp.viewShipment('${s.id}')">
              <i class="fa-solid fa-eye"></i>
            </button>
          </div>
        </td>
      </tr>
    `).join('') || '<tr><td colspan="7"><div class="empty-state">No shipments yet.</div></td></tr>';
  }

  document.getElementById('dashAddShipmentBtn').addEventListener('click', () => openShipmentFormModal());

  /* ------------------------------------------------------------------------
     8. MODULE 2: SHIPMENT MANAGEMENT (Full CRUD + Search + Filter)
     ------------------------------------------------------------------------ */
  function renderShipments() {
    const query = document.getElementById('shipmentSearch').value.trim().toLowerCase();
    const statusFilter = document.getElementById('shipmentStatusFilter').value;

    const filtered = state.shipments.filter((s) => {
      const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
      const matchesQuery = !query || [s.trackingNumber, s.origin, s.destination, s.driver, s.vehicle]
        .some((field) => String(field || '').toLowerCase().includes(query));
      return matchesStatus && matchesQuery;
    });

    const tbody = document.getElementById('shipmentsTableBody');
    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="9"><div class="empty-state"><i class="fa-solid fa-box-open"></i><p>No matching shipments found.</p></div></td></tr>';
      return;
    }

    tbody.innerHTML = filtered.map((s) => `
      <tr>
        <td><span class="tracking-code">${escapeHtml(s.trackingNumber)}</span></td>
        <td>${escapeHtml(s.origin)}</td>
        <td>${escapeHtml(s.destination)}</td>
        <td><span class="badge ${getStatusBadgeClass(s.status)}">${escapeHtml(s.status)}</span></td>
        <td>${escapeHtml(s.driver)}</td>
        <td>${escapeHtml(s.vehicle)}</td>
        <td>${escapeHtml(s.estimatedDelivery || '--')}</td>
        <td>${escapeHtml(s.actualDelivery || 'Pending')}</td>
        <td>
          <div class="action-btns">
            <button type="button" class="icon-btn" title="Track" onclick="window.__lp.trackShipment('${escapeHtml(s.trackingNumber)}')"><i class="fa-solid fa-location-crosshairs"></i></button>
            <button type="button" class="icon-btn" title="View" onclick="window.__lp.viewShipment('${s.id}')"><i class="fa-solid fa-eye"></i></button>
            <button type="button" class="icon-btn" title="Edit" onclick="window.__lp.editShipment('${s.id}')"><i class="fa-solid fa-pen"></i></button>
            <button type="button" class="icon-btn danger" title="Delete" onclick="window.__lp.deleteShipment('${s.id}')"><i class="fa-solid fa-trash"></i></button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  function statusToDefaultProgress(status) {
    if (status === 'Pending') return 15;
    if (status === 'In Transit') return 50;
    if (status === 'Out for Delivery') return 85;
    if (status === 'Delivered') return 100;
    return 0;
  }

  function openShipmentFormModal(existing = null, prefill = null) {
    const isEdit = Boolean(existing);
    const data = existing || {
      trackingNumber: generateNextTrackingNumber(),
      origin: prefill?.origin || 'Mumbai',
      destination: prefill?.destination || 'Delhi',
      status: 'Pending',
      driver: state.drivers[0]?.name || '',
      vehicle: state.vehicles.find((v) => v.status === 'Active')?.plateNumber || state.vehicles[0]?.plateNumber || '',
      estimatedDelivery: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0],
      actualDelivery: '',
      freightCost: prefill?.freightCost || 35000,
      currentCheckpoint: ''
    };

    const driverOptions = state.drivers.map((d) =>
      `<option value="${escapeHtml(d.name)}" ${d.name === data.driver ? 'selected' : ''}>${escapeHtml(d.name)} (${escapeHtml(d.status)})</option>`
    ).join('');

    const vehicleOptions = state.vehicles.map((v) =>
      `<option value="${escapeHtml(v.plateNumber)}" ${v.plateNumber === data.vehicle ? 'selected' : ''}>${escapeHtml(v.plateNumber)} - ${escapeHtml(v.type)} (${escapeHtml(v.status)})</option>`
    ).join('');

    openModal(isEdit ? `Edit Shipment (${data.trackingNumber})` : (prefill ? 'Convert Order to Shipment' : 'Create New Shipment'), `
      <form id="shipmentModalForm">
        <div class="form-row">
          <div class="form-group">
            <label for="shpTracking">Tracking Number</label>
            <input type="text" id="shpTracking" value="${escapeHtml(data.trackingNumber)}" required />
          </div>
          <div class="form-group">
            <label for="shpStatus">Status</label>
            <select id="shpStatus">
              ${['Pending', 'In Transit', 'Out for Delivery', 'Delivered', 'Cancelled'].map((st) =>
                `<option value="${st}" ${data.status === st ? 'selected' : ''}>${st}</option>`
              ).join('')}
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="shpOrigin">Origin City</label>
            <input type="text" id="shpOrigin" value="${escapeHtml(data.origin)}" required />
          </div>
          <div class="form-group">
            <label for="shpDestination">Destination City</label>
            <input type="text" id="shpDestination" value="${escapeHtml(data.destination)}" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="shpDriver">Assigned Driver</label>
            <select id="shpDriver">${driverOptions}</select>
          </div>
          <div class="form-group">
            <label for="shpVehicle">Assigned Vehicle</label>
            <select id="shpVehicle">${vehicleOptions}</select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="shpEstDate">Estimated Delivery</label>
            <input type="date" id="shpEstDate" value="${escapeHtml(data.estimatedDelivery)}" required />
          </div>
          <div class="form-group">
            <label for="shpActDate">Actual Delivery (if delivered)</label>
            <input type="date" id="shpActDate" value="${escapeHtml(data.actualDelivery || '')}" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="shpFreight">Freight Cost (&#8377;)</label>
            <input type="number" id="shpFreight" min="0" value="${Number(data.freightCost) || 0}" required />
          </div>
          <div class="form-group">
            <label for="shpCheckpoint">Current Checkpoint</label>
            <input type="text" id="shpCheckpoint" placeholder="e.g., Nashik Highway Hub" value="${escapeHtml(data.currentCheckpoint || '')}" />
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-outline" id="cancelModalBtn">Cancel</button>
          <button type="submit" class="btn btn-primary">${isEdit ? 'Save Changes' : 'Save Shipment'}</button>
        </div>
      </form>
    `);

    document.getElementById('cancelModalBtn').addEventListener('click', closeModal);
    document.getElementById('shipmentModalForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const trackingNumber = document.getElementById('shpTracking').value.trim().toUpperCase();
      const status = document.getElementById('shpStatus').value;
      const origin = document.getElementById('shpOrigin').value.trim();
      const destination = document.getElementById('shpDestination').value.trim();
      const driver = document.getElementById('shpDriver').value;
      const vehicle = document.getElementById('shpVehicle').value;
      const estimatedDelivery = document.getElementById('shpEstDate').value;
      let actualDelivery = document.getElementById('shpActDate').value;
      const freightCost = Number(document.getElementById('shpFreight').value) || 0;
      const checkpointInput = document.getElementById('shpCheckpoint').value.trim();

      if (status === 'Delivered' && !actualDelivery) {
        actualDelivery = new Date().toISOString().split('T')[0];
      }

      const duplicate = state.shipments.find((s) => s.trackingNumber.toUpperCase() === trackingNumber && (!isEdit || s.id !== existing.id));
      if (duplicate) {
        showToast(`Tracking number ${trackingNumber} already exists.`, 'error');
        return;
      }

      const payload = {
        id: isEdit ? existing.id : generateId('SHP'),
        trackingNumber,
        origin,
        destination,
        status,
        driver,
        vehicle,
        estimatedDelivery,
        actualDelivery,
        freightCost,
        currentCheckpoint: checkpointInput || `${origin} Dispatch Terminal`,
        progress: isEdit && existing.status === status ? existing.progress : statusToDefaultProgress(status)
      };

      if (isEdit) {
        const idx = state.shipments.findIndex((s) => s.id === existing.id);
        state.shipments[idx] = payload;
        showToast(`Shipment ${trackingNumber} updated.`, 'success');
      } else {
        state.shipments.push(payload);
        if (prefill?.orderRecordId) {
          const order = state.orders.find((o) => o.id === prefill.orderRecordId);
          if (order) {
            order.linkedShipmentId = trackingNumber;
            order.orderStatus = 'Shipped';
            writeStorage(STORAGE_KEYS.ORDERS, state.orders);
          }
        }
        showToast(`Shipment ${trackingNumber} created.`, 'success');
      }

      writeStorage(STORAGE_KEYS.SHIPMENTS, state.shipments);
      closeModal();
      renderAll();
    });
  }

  document.getElementById('addShipmentBtn').addEventListener('click', () => openShipmentFormModal());
  document.getElementById('shipmentSearch').addEventListener('input', renderShipments);
  document.getElementById('shipmentStatusFilter').addEventListener('change', renderShipments);

  /* ------------------------------------------------------------------------
     9. MODULE 3: FLEET MANAGEMENT (Vehicles & Drivers)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.sub-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.activeFleetTab = tab.dataset.fleetTab;
      document.querySelectorAll('.sub-tab').forEach((t) => t.classList.toggle('active', t === tab));
      document.getElementById('fleetVehiclesPanel').classList.toggle('active', state.activeFleetTab === 'vehicles');
      document.getElementById('fleetDriversPanel').classList.toggle('active', state.activeFleetTab === 'drivers');
    });
  });

  function renderFleet() {
    document.getElementById('vehicleCountBadge').textContent = state.vehicles.length;
    document.getElementById('driverCountBadge').textContent = state.drivers.length;

    // Render Vehicles
    const vQuery = document.getElementById('vehicleSearch').value.trim().toLowerCase();
    const vFilter = document.getElementById('vehicleStatusFilter').value;
    const filteredVehicles = state.vehicles.filter((v) => {
      const okStatus = vFilter === 'All' || v.status === vFilter;
      const okQuery = !vQuery || [v.plateNumber, v.type, v.capacity].some((f) => f.toLowerCase().includes(vQuery));
      return okStatus && okQuery;
    });

    const vTbody = document.getElementById('vehiclesTableBody');
    vTbody.innerHTML = filteredVehicles.map((v) => {
      const driver = state.drivers.find((d) => d.assignedVehicle === v.plateNumber);
      return `
        <tr>
          <td><span class="tracking-code">${escapeHtml(v.plateNumber)}</span></td>
          <td>${escapeHtml(v.type)}</td>
          <td>${escapeHtml(v.capacity)}</td>
          <td><span class="badge ${getStatusBadgeClass(v.status)}">${escapeHtml(v.status)}</span></td>
          <td>${driver ? escapeHtml(driver.name) : '<span style="color:var(--text-muted);">Unassigned</span>'}</td>
          <td>
            <div class="action-btns">
              <button type="button" class="btn btn-outline btn-xs" onclick="window.__lp.toggleVehicleStatus('${v.id}')">
                <i class="fa-solid fa-repeat"></i> ${v.status === 'Active' ? 'Set Maintenance' : 'Set Active'}
              </button>
              <button type="button" class="icon-btn" title="Edit" onclick="window.__lp.editVehicle('${v.id}')"><i class="fa-solid fa-pen"></i></button>
              <button type="button" class="icon-btn danger" title="Delete" onclick="window.__lp.deleteVehicle('${v.id}')"><i class="fa-solid fa-trash"></i></button>
            </div>
          </td>
        </tr>
      `;
    }).join('') || '<tr><td colspan="6"><div class="empty-state">No vehicles match your filter.</div></td></tr>';

    // Render Drivers
    const dQuery = document.getElementById('driverSearch').value.trim().toLowerCase();
    const dFilter = document.getElementById('driverVehicleFilter').value;
    const filteredDrivers = state.drivers.filter((d) => {
      const hasVehicle = Boolean(d.assignedVehicle);
      const okAssign = dFilter === 'All' || (dFilter === 'Assigned' ? hasVehicle : !hasVehicle);
      const okQuery = !dQuery || [d.name, d.license, d.contact, d.assignedVehicle].some((f) => String(f || '').toLowerCase().includes(dQuery));
      return okAssign && okQuery;
    });

    const dTbody = document.getElementById('driversTableBody');
    dTbody.innerHTML = filteredDrivers.map((d) => `
      <tr>
        <td><strong>${escapeHtml(d.name)}</strong></td>
        <td>${escapeHtml(d.license)}</td>
        <td>${escapeHtml(d.contact)}</td>
        <td>${d.assignedVehicle ? `<span class="tracking-code">${escapeHtml(d.assignedVehicle)}</span>` : '<span style="color:var(--text-muted);">Unassigned</span>'}</td>
        <td><span class="badge ${getStatusBadgeClass(d.status)}">${escapeHtml(d.status)}</span></td>
        <td>
          <div class="action-btns">
            <button type="button" class="btn btn-outline btn-xs" onclick="window.__lp.toggleDriverStatus('${d.id}')">
              <i class="fa-solid fa-repeat"></i> Toggle Duty
            </button>
            <button type="button" class="icon-btn" title="Edit" onclick="window.__lp.editDriver('${d.id}')"><i class="fa-solid fa-pen"></i></button>
            <button type="button" class="icon-btn danger" title="Delete" onclick="window.__lp.deleteDriver('${d.id}')"><i class="fa-solid fa-trash"></i></button>
          </div>
        </td>
      </tr>
    `).join('') || '<tr><td colspan="6"><div class="empty-state">No drivers match your filter.</div></td></tr>';
  }

  function openVehicleFormModal(existing = null) {
    const isEdit = Boolean(existing);
    const data = existing || { plateNumber: '', type: 'Heavy Truck', capacity: '15 Tons', status: 'Active' };

    openModal(isEdit ? `Edit Vehicle (${data.plateNumber})` : 'Add New Vehicle', `
      <form id="vehicleModalForm">
        <div class="form-group">
          <label for="vehPlate">Plate Number</label>
          <input type="text" id="vehPlate" placeholder="e.g., MH-12-PQ-9087" value="${escapeHtml(data.plateNumber)}" required />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="vehType">Vehicle Type</label>
            <select id="vehType">
              ${['Container Trailer', 'Heavy Truck', 'Refrigerated Van', 'Cargo Van', 'Mini Truck'].map((t) =>
                `<option value="${t}" ${data.type === t ? 'selected' : ''}>${t}</option>`
              ).join('')}
            </select>
          </div>
          <div class="form-group">
            <label for="vehCapacity">Payload Capacity</label>
            <input type="text" id="vehCapacity" placeholder="e.g., 18 Tons" value="${escapeHtml(data.capacity)}" required />
          </div>
        </div>
        <div class="form-group">
          <label for="vehStatus">Operational Status</label>
          <select id="vehStatus">
            <option value="Active" ${data.status === 'Active' ? 'selected' : ''}>Active</option>
            <option value="Maintenance" ${data.status === 'Maintenance' ? 'selected' : ''}>Maintenance</option>
          </select>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-outline" id="cancelVehBtn">Cancel</button>
          <button type="submit" class="btn btn-primary">${isEdit ? 'Update Vehicle' : 'Add Vehicle'}</button>
        </div>
      </form>
    `);

    document.getElementById('cancelVehBtn').addEventListener('click', closeModal);
    document.getElementById('vehicleModalForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const plateNumber = document.getElementById('vehPlate').value.trim().toUpperCase();
      const type = document.getElementById('vehType').value;
      const capacity = document.getElementById('vehCapacity').value.trim();
      const status = document.getElementById('vehStatus').value;

      if (isEdit) {
        const oldPlate = existing.plateNumber;
        existing.plateNumber = plateNumber;
        existing.type = type;
        existing.capacity = capacity;
        existing.status = status;
        // Update driver references if plate changed
        state.drivers.forEach((d) => {
          if (d.assignedVehicle === oldPlate) d.assignedVehicle = plateNumber;
        });
        writeStorage(STORAGE_KEYS.DRIVERS, state.drivers);
        showToast(`Vehicle ${plateNumber} updated.`, 'success');
      } else {
        if (state.vehicles.some((v) => v.plateNumber.toUpperCase() === plateNumber)) {
          showToast('A vehicle with this plate number already exists.', 'error');
          return;
        }
        state.vehicles.push({ id: generateId('VEH'), plateNumber, type, capacity, status });
        showToast(`Vehicle ${plateNumber} added to fleet.`, 'success');
      }

      writeStorage(STORAGE_KEYS.VEHICLES, state.vehicles);
      closeModal();
      renderAll();
    });
  }

  function openDriverFormModal(existing = null) {
    const isEdit = Boolean(existing);
    const data = existing || { name: '', license: '', contact: '', assignedVehicle: '', status: 'Available' };
    const vehOptions = `<option value="">Unassigned</option>` + state.vehicles.map((v) =>
      `<option value="${escapeHtml(v.plateNumber)}" ${v.plateNumber === data.assignedVehicle ? 'selected' : ''}>${escapeHtml(v.plateNumber)} (${escapeHtml(v.type)})</option>`
    ).join('');

    openModal(isEdit ? `Edit Driver (${data.name})` : 'Add New Driver', `
      <form id="driverModalForm">
        <div class="form-group">
          <label for="drvName">Driver Name</label>
          <input type="text" id="drvName" placeholder="e.g., Manoj Tiwari" value="${escapeHtml(data.name)}" required />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="drvLicense">License Number</label>
            <input type="text" id="drvLicense" placeholder="e.g., MH02-2020004411" value="${escapeHtml(data.license)}" required />
          </div>
          <div class="form-group">
            <label for="drvContact">Contact Phone</label>
            <input type="text" id="drvContact" placeholder="+91 98XXXXXXXX" value="${escapeHtml(data.contact)}" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="drvVehicle">Assigned Vehicle</label>
            <select id="drvVehicle">${vehOptions}</select>
          </div>
          <div class="form-group">
            <label for="drvStatus">Duty Status</label>
            <select id="drvStatus">
              ${['Available', 'On Duty', 'Off Duty'].map((st) =>
                `<option value="${st}" ${data.status === st ? 'selected' : ''}>${st}</option>`
              ).join('')}
            </select>
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-outline" id="cancelDrvBtn">Cancel</button>
          <button type="submit" class="btn btn-primary">${isEdit ? 'Update Driver' : 'Add Driver'}</button>
        </div>
      </form>
    `);

    document.getElementById('cancelDrvBtn').addEventListener('click', closeModal);
    document.getElementById('driverModalForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const payload = {
        id: isEdit ? existing.id : generateId('DRV'),
        name: document.getElementById('drvName').value.trim(),
        license: document.getElementById('drvLicense').value.trim().toUpperCase(),
        contact: document.getElementById('drvContact').value.trim(),
        assignedVehicle: document.getElementById('drvVehicle').value,
        status: document.getElementById('drvStatus').value
      };

      if (isEdit) {
        const idx = state.drivers.findIndex((d) => d.id === existing.id);
        state.drivers[idx] = payload;
        showToast(`Driver ${payload.name} updated.`, 'success');
      } else {
        state.drivers.push(payload);
        showToast(`Driver ${payload.name} added.`, 'success');
      }

      writeStorage(STORAGE_KEYS.DRIVERS, state.drivers);
      closeModal();
      renderAll();
    });
  }

  document.getElementById('addVehicleBtn').addEventListener('click', () => openVehicleFormModal());
  document.getElementById('addDriverBtn').addEventListener('click', () => openDriverFormModal());
  document.getElementById('vehicleSearch').addEventListener('input', renderFleet);
  document.getElementById('vehicleStatusFilter').addEventListener('change', renderFleet);
  document.getElementById('driverSearch').addEventListener('input', renderFleet);
  document.getElementById('driverVehicleFilter').addEventListener('change', renderFleet);

  /* ------------------------------------------------------------------------
     10. MODULE 4: WAREHOUSE MANAGEMENT
     ------------------------------------------------------------------------ */
  function renderWarehouses() {
    const query = document.getElementById('warehouseSearch').value.trim().toLowerCase();
    const capFilter = document.getElementById('warehouseCapacityFilter').value;

    const filtered = state.warehouses.filter((wh) => {
      const used = getWarehouseUsed(wh);
      const pct = wh.capacity > 0 ? Math.round((used / wh.capacity) * 100) : 0;

      const okCap = capFilter === 'All'
        || (capFilter === 'Normal' && pct < 75)
        || (capFilter === 'High' && pct >= 75 && pct < 90)
        || (capFilter === 'Critical' && pct >= 90);

      const okQuery = !query
        || wh.name.toLowerCase().includes(query)
        || wh.city.toLowerCase().includes(query)
        || (wh.items || []).some((it) => it.name.toLowerCase().includes(query) || it.sku.toLowerCase().includes(query));

      return okCap && okQuery;
    });

    const grid = document.getElementById('warehousesGrid');
    if (filtered.length === 0) {
      grid.innerHTML = '<div class="card"><div class="empty-state"><i class="fa-solid fa-warehouse"></i><p>No warehouses match your search criteria.</p></div></div>';
      return;
    }

    grid.innerHTML = filtered.map((wh) => {
      const used = getWarehouseUsed(wh);
      const pct = wh.capacity > 0 ? Math.min(100, Math.round((used / wh.capacity) * 100)) : 0;
      const barClass = pct >= 90 ? 'danger' : pct >= 75 ? 'warning' : 'success';

      return `
        <div class="warehouse-card">
          <div class="warehouse-head">
            <div>
              <h3>${escapeHtml(wh.name)}</h3>
              <div class="warehouse-city"><i class="fa-solid fa-location-dot"></i> ${escapeHtml(wh.city)}</div>
            </div>
            <div class="action-btns">
              <button type="button" class="icon-btn" title="Edit Warehouse" onclick="window.__lp.editWarehouse('${wh.id}')"><i class="fa-solid fa-pen"></i></button>
              <button type="button" class="icon-btn danger" title="Delete Warehouse" onclick="window.__lp.deleteWarehouse('${wh.id}')"><i class="fa-solid fa-trash"></i></button>
            </div>
          </div>

          <div>
            <div class="progress-head">
              <span>Stock Occupancy</span>
              <strong>${used} / ${wh.capacity} units (${pct}%)</strong>
            </div>
            <div class="progress-track">
              <div class="progress-fill ${barClass}" style="width: ${pct}%;"></div>
            </div>
          </div>

          <div class="warehouse-inventory-list">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong style="font-size:0.84rem;">Inventory Items (${(wh.items || []).length})</strong>
              <button type="button" class="btn btn-outline-primary btn-xs" onclick="window.__lp.addInventoryItem('${wh.id}')">
                <i class="fa-solid fa-plus"></i> Add Item
              </button>
            </div>
            ${(wh.items || []).map((item) => `
              <div class="inv-item-row">
                <div>
                  <strong>${escapeHtml(item.name)}</strong>
                  <div style="font-size:0.74rem; color:var(--text-muted);">SKU: ${escapeHtml(item.sku)}</div>
                </div>
                <div class="inv-qty-controls">
                  <button type="button" class="qty-btn" title="Decrease 10" onclick="window.__lp.adjustStock('${wh.id}','${item.id}',-10)">-</button>
                  <strong style="min-width:34px; text-align:center;">${item.qty}</strong>
                  <button type="button" class="qty-btn" title="Increase 10" onclick="window.__lp.adjustStock('${wh.id}','${item.id}',10)">+</button>
                  <button type="button" class="icon-btn danger" style="width:26px;height:26px;" title="Remove Item" onclick="window.__lp.removeInventoryItem('${wh.id}','${item.id}')">
                    <i class="fa-solid fa-xmark" style="font-size:0.75rem;"></i>
                  </button>
                </div>
              </div>
            `).join('') || '<p style="font-size:0.82rem; color:var(--text-muted);">No inventory items logged.</p>'}
          </div>
        </div>
      `;
    }).join('');
  }

  function openWarehouseFormModal(existing = null) {
    const isEdit = Boolean(existing);
    const data = existing || { name: '', city: '', capacity: 800 };

    openModal(isEdit ? 'Edit Warehouse Hub' : 'Add Warehouse Hub', `
      <form id="warehouseModalForm">
        <div class="form-group">
          <label for="whName">Warehouse Name</label>
          <input type="text" id="whName" placeholder="e.g., Sanand Western Logistics Hub" value="${escapeHtml(data.name)}" required />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="whCity">City / State</label>
            <input type="text" id="whCity" placeholder="e.g., Ahmedabad, Gujarat" value="${escapeHtml(data.city)}" required />
          </div>
          <div class="form-group">
            <label for="whCapacity">Total Capacity (Units)</label>
            <input type="number" id="whCapacity" min="50" value="${Number(data.capacity) || 500}" required />
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-outline" id="cancelWhBtn">Cancel</button>
          <button type="submit" class="btn btn-primary">${isEdit ? 'Save Warehouse' : 'Create Warehouse'}</button>
        </div>
      </form>
    `);

    document.getElementById('cancelWhBtn').addEventListener('click', closeModal);
    document.getElementById('warehouseModalForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('whName').value.trim();
      const city = document.getElementById('whCity').value.trim();
      const capacity = Math.max(50, Number(document.getElementById('whCapacity').value) || 500);

      if (isEdit) {
        existing.name = name;
        existing.city = city;
        existing.capacity = capacity;
        showToast('Warehouse updated.', 'success');
      } else {
        state.warehouses.push({ id: generateId('WH'), name, city, capacity, items: [] });
        showToast('Warehouse added.', 'success');
      }

      writeStorage(STORAGE_KEYS.WAREHOUSES, state.warehouses);
      closeModal();
      renderAll();
    });
  }

  document.getElementById('addWarehouseBtn').addEventListener('click', () => openWarehouseFormModal());
  document.getElementById('warehouseSearch').addEventListener('input', renderWarehouses);
  document.getElementById('warehouseCapacityFilter').addEventListener('change', renderWarehouses);

  /* ------------------------------------------------------------------------
     11. MODULE 5: ROUTE PLANNING
     ------------------------------------------------------------------------ */
  function populateRouteVehicleDropdown() {
    const select = document.getElementById('routeVehicle');
    const prev = select.value;
    const activeVehicles = state.vehicles.filter((v) => v.status === 'Active');
    const list = activeVehicles.length ? activeVehicles : state.vehicles;
    select.innerHTML = list.map((v) =>
      `<option value="${escapeHtml(v.plateNumber)}">${escapeHtml(v.plateNumber)} - ${escapeHtml(v.type)} (${escapeHtml(v.capacity)})</option>`
    ).join('');
    if (prev && list.some((v) => v.plateNumber === prev)) select.value = prev;
  }

  function calculateRouteMetrics(origin, destination, stopsArr, mode) {
    const baseDist = (CITY_DISTANCES[origin] && CITY_DISTANCES[origin][destination] !== undefined)
      ? CITY_DISTANCES[origin][destination]
      : 750;
    const detour = stopsArr.length * 32;
    const modeFactor = mode === 'Eco' ? 1.04 : mode === 'Express' ? 0.98 : 1.0;
    const distanceKm = origin === destination ? stopsArr.length * 45 : Math.round((baseDist + detour) * modeFactor);

    const avgSpeed = mode === 'Express' ? 58 : mode === 'Eco' ? 46 : 52;
    const stopDelayHrs = stopsArr.length * 0.75;
    const transitHours = Number(((distanceKm / avgSpeed) + stopDelayHrs).toFixed(1));
    const ratePerKm = mode === 'Express' ? 46 : mode === 'Eco' ? 41 : 44;
    const estimatedCost = Math.round(distanceKm * ratePerKm);

    return { distanceKm, transitHours, estimatedCost };
  }

  function renderRouteSummaryPreview() {
    const origin = document.getElementById('routeOrigin').value;
    const destination = document.getElementById('routeDestination').value;
    const rawStops = document.getElementById('routeStops').value;
    const stopsArr = rawStops.split(',').map((s) => s.trim()).filter(Boolean);
    const vehicle = document.getElementById('routeVehicle').value;
    const mode = document.getElementById('routePriority').value;

    const { distanceKm, transitHours, estimatedCost } = calculateRouteMetrics(origin, destination, stopsArr, mode);
    document.getElementById('routeModeBadge').textContent = `${mode} Corridor`;

    const nodes = [origin, ...stopsArr, destination];
    document.getElementById('routeSummaryPanel').innerHTML = `
      <div class="route-metrics">
        <div class="route-metric-box">
          <span>Est. Distance</span>
          <strong>${distanceKm.toLocaleString('en-IN')} km</strong>
        </div>
        <div class="route-metric-box">
          <span>Transit Time</span>
          <strong>${transitHours} hrs</strong>
        </div>
        <div class="route-metric-box">
          <span>Est. Freight Cost</span>
          <strong>${formatINR(estimatedCost)}</strong>
        </div>
      </div>

      <p style="font-size:0.84rem; color:var(--text-muted); margin-bottom:14px;">
        <strong>Assigned Vehicle:</strong> ${escapeHtml(vehicle || 'None')} &bull; <strong>Checkpoints:</strong> ${nodes.length}
      </p>

      <div class="route-path-visual">
        ${nodes.map((city, idx) => {
          const isEndpoint = idx === 0 || idx === nodes.length - 1;
          const label = idx === 0 ? 'Origin Hub' : idx === nodes.length - 1 ? 'Destination Hub' : `Stop #${idx}`;
          return `
            <div class="route-node ${isEndpoint ? 'endpoint' : ''}">
              <div style="font-size:0.74rem; color:var(--text-muted);">${label}</div>
              <strong>${escapeHtml(city)}</strong>
            </div>
          `;
        }).join('')}
      </div>
    `;

    return { origin, destination, stops: stopsArr, vehicle, mode, distanceKm, transitHours, estimatedCost };
  }

  function renderRoutes() {
    populateRouteVehicleDropdown();
    renderRouteSummaryPreview();

    const query = document.getElementById('routeSearch').value.trim().toLowerCase();
    const modeFilter = document.getElementById('routeModeFilter').value;

    const filtered = state.routes.filter((r) => {
      const okMode = modeFilter === 'All' || r.mode === modeFilter;
      const okQuery = !query || [r.routeCode, r.origin, r.destination, r.vehicle, ...(r.stops || [])]
        .some((f) => String(f).toLowerCase().includes(query));
      return okMode && okQuery;
    });

    const tbody = document.getElementById('routesTableBody');
    tbody.innerHTML = filtered.map((r) => `
      <tr>
        <td><span class="tracking-code">${escapeHtml(r.routeCode)}</span></td>
        <td><strong>${escapeHtml(r.origin)}</strong> &rarr; <strong>${escapeHtml(r.destination)}</strong></td>
        <td>${r.stops.length ? escapeHtml(r.stops.join(' → ')) : '<span style="color:var(--text-muted);">Direct</span>'}</td>
        <td>${escapeHtml(r.vehicle)}</td>
        <td>${r.distanceKm.toLocaleString('en-IN')} km</td>
        <td>${r.transitHours} hrs</td>
        <td><span class="badge badge-info">${escapeHtml(r.mode)}</span></td>
        <td>
          <div class="action-btns">
            <button type="button" class="icon-btn" title="Load into Planner" onclick="window.__lp.editRoute('${r.id}')"><i class="fa-solid fa-pen"></i></button>
            <button type="button" class="icon-btn danger" title="Delete Route" onclick="window.__lp.deleteRoute('${r.id}')"><i class="fa-solid fa-trash"></i></button>
          </div>
        </td>
      </tr>
    `).join('') || '<tr><td colspan="8"><div class="empty-state">No planned routes match your filter.</div></td></tr>';
  }

  document.getElementById('previewRouteBtn').addEventListener('click', () => {
    renderRouteSummaryPreview();
    showToast('Route distance and transit estimate updated.', 'info');
  });

  ['routeOrigin', 'routeDestination', 'routeStops', 'routeVehicle', 'routePriority'].forEach((id) => {
    document.getElementById(id).addEventListener('change', renderRouteSummaryPreview);
  });

  document.getElementById('routePlannerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const calc = renderRouteSummaryPreview();
    if (calc.origin === calc.destination && calc.stops.length === 0) {
      showToast('Select a different destination or add intermediate stops.', 'warning');
      return;
    }

    const editId = document.getElementById('routeEditId').value;
    const code = `RT-${calc.origin.slice(0, 3).toUpperCase()}-${calc.destination.slice(0, 3).toUpperCase()}-${String(state.routes.length + 1).padStart(2, '0')}`;

    if (editId) {
      const existing = state.routes.find((r) => r.id === editId);
      if (existing) {
        Object.assign(existing, calc);
        showToast(`Route ${existing.routeCode} updated.`, 'success');
      }
      document.getElementById('routeEditId').value = '';
    } else {
      state.routes.push({ id: generateId('RTE'), routeCode: code, ...calc });
      showToast(`Route ${code} saved!`, 'success');
    }

    writeStorage(STORAGE_KEYS.ROUTES, state.routes);
    renderRoutes();
  });

  document.getElementById('routeSearch').addEventListener('input', renderRoutes);
  document.getElementById('routeModeFilter').addEventListener('change', renderRoutes);

  /* ------------------------------------------------------------------------
     12. MODULE 6: ORDER MANAGEMENT (CRUD + Convert Order to Shipment)
     ------------------------------------------------------------------------ */
  function renderOrders() {
    const query = document.getElementById('orderSearch').value.trim().toLowerCase();
    const statusFilter = document.getElementById('orderStatusFilter').value;

    const filtered = state.orders.filter((o) => {
      const okStatus = statusFilter === 'All' || o.orderStatus === statusFilter;
      const okQuery = !query || [o.orderId, o.customerName, o.items, o.linkedShipmentId, o.origin, o.destination]
        .some((f) => String(f || '').toLowerCase().includes(query));
      return okStatus && okQuery;
    });

    const tbody = document.getElementById('ordersTableBody');
    tbody.innerHTML = filtered.map((o) => {
      const canConvert = !o.linkedShipmentId && o.orderStatus !== 'Cancelled' && o.orderStatus !== 'Delivered';
      return `
        <tr>
          <td><span class="tracking-code">${escapeHtml(o.orderId)}</span></td>
          <td><strong>${escapeHtml(o.customerName)}</strong></td>
          <td style="max-width:230px;">${escapeHtml(o.items)}</td>
          <td>${escapeHtml(o.origin)} &rarr; ${escapeHtml(o.destination)}</td>
          <td>${formatINR(o.orderValue)}</td>
          <td>
            ${o.linkedShipmentId
              ? `<button type="button" class="track-chip" onclick="window.__lp.trackShipment('${escapeHtml(o.linkedShipmentId)}')">${escapeHtml(o.linkedShipmentId)}</button>`
              : '<span style="color:var(--text-muted);">Not Dispatched</span>'}
          </td>
          <td><span class="badge ${getStatusBadgeClass(o.orderStatus)}">${escapeHtml(o.orderStatus)}</span></td>
          <td>
            <div class="action-btns">
              ${canConvert ? `
                <button type="button" class="btn btn-success-soft btn-xs" title="Convert to Shipment" onclick="window.__lp.convertOrder('${o.id}')">
                  <i class="fa-solid fa-truck-ramp-box"></i> Convert
                </button>` : ''}
              <button type="button" class="icon-btn" title="Edit Order" onclick="window.__lp.editOrder('${o.id}')"><i class="fa-solid fa-pen"></i></button>
              <button type="button" class="icon-btn danger" title="Delete Order" onclick="window.__lp.deleteOrder('${o.id}')"><i class="fa-solid fa-trash"></i></button>
            </div>
          </td>
        </tr>
      `;
    }).join('') || '<tr><td colspan="8"><div class="empty-state">No orders match your criteria.</div></td></tr>';
  }

  function openOrderFormModal(existing = null) {
    const isEdit = Boolean(existing);
    const data = existing || {
      orderId: generateNextOrderId(),
      customerName: '',
      items: '',
      origin: 'Mumbai',
      destination: 'Bangalore',
      orderValue: 75000,
      linkedShipmentId: '',
      orderStatus: 'Pending'
    };

    openModal(isEdit ? `Edit Order (${data.orderId})` : 'Create Customer Order', `
      <form id="orderModalForm">
        <div class="form-row">
          <div class="form-group">
            <label for="ordId">Order ID</label>
            <input type="text" id="ordId" value="${escapeHtml(data.orderId)}" required />
          </div>
          <div class="form-group">
            <label for="ordStatus">Order Status</label>
            <select id="ordStatus">
              ${['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((st) =>
                `<option value="${st}" ${data.orderStatus === st ? 'selected' : ''}>${st}</option>`
              ).join('')}
            </select>
          </div>
        </div>
        <div class="form-group">
          <label for="ordCustomer">Customer Name</label>
          <input type="text" id="ordCustomer" placeholder="e.g., Mahindra Logistics Corp" value="${escapeHtml(data.customerName)}" required />
        </div>
        <div class="form-group">
          <label for="ordItems">Items Description</label>
          <input type="text" id="ordItems" placeholder="e.g., 120x Industrial Sensor Units" value="${escapeHtml(data.items)}" required />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="ordOrigin">Origin City</label>
            <input type="text" id="ordOrigin" value="${escapeHtml(data.origin)}" required />
          </div>
          <div class="form-group">
            <label for="ordDestination">Destination City</label>
            <input type="text" id="ordDestination" value="${escapeHtml(data.destination)}" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="ordValue">Order Value (&#8377;)</label>
            <input type="number" id="ordValue" min="0" value="${Number(data.orderValue) || 0}" required />
          </div>
          <div class="form-group">
            <label for="ordShipment">Linked Shipment ID (Optional)</label>
            <input type="text" id="ordShipment" placeholder="Auto-filled when converted" value="${escapeHtml(data.linkedShipmentId || '')}" />
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-outline" id="cancelOrdBtn">Cancel</button>
          <button type="submit" class="btn btn-primary">${isEdit ? 'Save Order' : 'Create Order'}</button>
        </div>
      </form>
    `);

    document.getElementById('cancelOrdBtn').addEventListener('click', closeModal);
    document.getElementById('orderModalForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const payload = {
        id: isEdit ? existing.id : generateId('ORD'),
        orderId: document.getElementById('ordId').value.trim().toUpperCase(),
        customerName: document.getElementById('ordCustomer').value.trim(),
        items: document.getElementById('ordItems').value.trim(),
        origin: document.getElementById('ordOrigin').value.trim(),
        destination: document.getElementById('ordDestination').value.trim(),
        orderValue: Number(document.getElementById('ordValue').value) || 0,
        linkedShipmentId: document.getElementById('ordShipment').value.trim().toUpperCase(),
        orderStatus: document.getElementById('ordStatus').value
      };

      if (isEdit) {
        const idx = state.orders.findIndex((o) => o.id === existing.id);
        state.orders[idx] = payload;
        showToast(`Order ${payload.orderId} updated.`, 'success');
      } else {
        state.orders.push(payload);
        showToast(`Order ${payload.orderId} created.`, 'success');
      }

      writeStorage(STORAGE_KEYS.ORDERS, state.orders);
      closeModal();
      renderAll();
    });
  }

  document.getElementById('addOrderBtn').addEventListener('click', () => openOrderFormModal());
  document.getElementById('orderSearch').addEventListener('input', renderOrders);
  document.getElementById('orderStatusFilter').addEventListener('change', renderOrders);

  /* ------------------------------------------------------------------------
     13. MODULE 7: REAL-TIME TRACKING SYSTEM
     ------------------------------------------------------------------------ */
  function renderTracking() {
    const chipsEl = document.getElementById('quickTrackChips');
    chipsEl.innerHTML = `<span style="font-size:0.78rem; color:var(--text-muted); font-weight:600;">Quick Select:</span>` +
      state.shipments.slice(0, 6).map((s) =>
        `<button type="button" class="track-chip" onclick="window.__lp.trackShipment('${escapeHtml(s.trackingNumber)}')">${escapeHtml(s.trackingNumber)} (${escapeHtml(s.status)})</button>`
      ).join('');

    const inputEl = document.getElementById('trackingSearchInput');
    if (!inputEl.value && state.selectedTrackingNumber) {
      inputEl.value = state.selectedTrackingNumber;
    }

    const query = (inputEl.value || state.selectedTrackingNumber || '').trim().toUpperCase();
    const container = document.getElementById('trackingResultContainer');

    const shipment = state.shipments.find((s) => s.trackingNumber.toUpperCase() === query);
    if (!shipment) {
      container.innerHTML = `
        <div class="card">
          <div class="empty-state">
            <i class="fa-solid fa-magnifying-glass-location"></i>
            <h3>No Shipment Found for "${escapeHtml(query)}"</h3>
            <p>Check the tracking number (e.g., LOG-2026-001) or click one of the quick-select chips above.</p>
          </div>
        </div>
      `;
      return;
    }

    const stages = [
      { key: 'Pending', label: 'Order Picked & Pending', desc: `Registered at ${shipment.origin} hub`, icon: 'fa-box' },
      { key: 'In Transit', label: 'In Transit', desc: 'Moving along national freight corridor', icon: 'fa-truck-fast' },
      { key: 'Out for Delivery', label: 'Out for Delivery', desc: `Arrived at ${shipment.destination} local hub`, icon: 'fa-route' },
      { key: 'Delivered', label: 'Delivered', desc: shipment.actualDelivery ? `Delivered on ${shipment.actualDelivery}` : 'Awaiting POD signature', icon: 'fa-circle-check' }
    ];

    const stageIdx = stages.findIndex((st) => st.key === shipment.status);
    const isCancelled = shipment.status === 'Cancelled';
    const progressPct = isCancelled ? 0 : (shipment.progress !== undefined ? shipment.progress : statusToDefaultProgress(shipment.status));

    container.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div>
            <h3>Tracking ID: <span class="tracking-code">${escapeHtml(shipment.trackingNumber)}</span></h3>
            <p class="card-subtitle">${escapeHtml(shipment.origin)} &rarr; ${escapeHtml(shipment.destination)} &bull; Driver: ${escapeHtml(shipment.driver)} (${escapeHtml(shipment.vehicle)})</p>
          </div>
          <div class="header-actions">
            <span class="badge ${getStatusBadgeClass(shipment.status)}">${escapeHtml(shipment.status)}</span>
            ${!isCancelled && shipment.status !== 'Delivered' ? `
              <button type="button" class="btn btn-primary btn-sm" onclick="window.__lp.simulateNextStage('${shipment.id}')">
                <i class="fa-solid fa-forward-step"></i> Simulate Next Stage
              </button>` : ''}
          </div>
        </div>

        <div class="card-body">
          ${isCancelled ? `
            <div style="padding:14px; border-radius:8px; background:var(--danger-soft); color:var(--danger); font-weight:600; margin-bottom:18px;">
              <i class="fa-solid fa-ban"></i> This shipment was cancelled. Reason: ${escapeHtml(shipment.currentCheckpoint)}
            </div>
          ` : `
            <div class="live-progress-box">
              <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; font-size:0.86rem;">
                <span><strong>Live Checkpoint:</strong> ${escapeHtml(shipment.currentCheckpoint || `${shipment.origin} Corridor`)}</span>
                <span><strong>Route Completion:</strong> ${progressPct}% &bull; <strong>ETA:</strong> ${escapeHtml(shipment.estimatedDelivery)}</span>
              </div>
              <div class="live-truck-bar">
                <div class="live-truck-fill" style="width:${progressPct}%;"></div>
                <div class="live-truck-marker" style="left:${Math.max(3, Math.min(97, progressPct))}%;">
                  <i class="fa-solid fa-truck"></i>
                </div>
              </div>
              <div style="display:flex; justify-content:space-between; font-size:0.78rem; color:var(--text-muted);">
                <span><i class="fa-solid fa-circle-dot"></i> ${escapeHtml(shipment.origin)}</span>
                <span><i class="fa-solid fa-flag-checkered"></i> ${escapeHtml(shipment.destination)}</span>
              </div>
            </div>
          `}

          <div class="tracking-timeline">
            ${stages.map((st, idx) => {
              let cls = '';
              if (!isCancelled) {
                if (idx < stageIdx || shipment.status === 'Delivered') cls = 'completed';
                else if (idx === stageIdx) cls = 'current';
              }
              return `
                <div class="timeline-step ${cls}">
                  <div class="timeline-step-icon"><i class="fa-solid ${st.icon}"></i></div>
                  <h4 style="font-size:0.94rem; margin-bottom:4px;">${st.label}</h4>
                  <p style="font-size:0.8rem; color:var(--text-muted);">${escapeHtml(st.desc)}</p>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  document.getElementById('trackingSearchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.selectedTrackingNumber = document.getElementById('trackingSearchInput').value.trim().toUpperCase();
    renderTracking();
  });

  /* ------------------------------------------------------------------------
     14. MODULE 8: REPORTS & ANALYTICS (Export CSV + Print/PDF Report)
     ------------------------------------------------------------------------ */
  function getFilteredReportShipments() {
    const status = document.getElementById('reportStatusFilter').value;
    const query = document.getElementById('reportSearch').value.trim().toLowerCase();
    return state.shipments.filter((s) => {
      const okStatus = status === 'All' || s.status === status;
      const okQuery = !query || [s.trackingNumber, s.origin, s.destination, s.driver, s.vehicle]
        .some((f) => String(f || '').toLowerCase().includes(query));
      return okStatus && okQuery;
    });
  }

  function renderReports() {
    document.getElementById('reportGeneratedDate').textContent = `Generated on: ${new Date().toLocaleString('en-IN')}`;
    const rows = getFilteredReportShipments();

    const total = rows.length;
    const delivered = rows.filter((s) => s.status === 'Delivered');
    const onTimeCount = delivered.filter((s) => !s.actualDelivery || s.actualDelivery <= s.estimatedDelivery).length;
    const onTimeRate = delivered.length ? Math.round((onTimeCount / delivered.length) * 100) : 100;
    const totalRevenue = rows.filter((s) => s.status !== 'Cancelled').reduce((sum, s) => sum + (Number(s.freightCost) || 0), 0);
    const activeVehicles = state.vehicles.filter((v) => v.status === 'Active').length;
    const fleetReadiness = state.vehicles.length ? Math.round((activeVehicles / state.vehicles.length) * 100) : 0;

    document.getElementById('reportKpis').innerHTML = `
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Filtered Shipments</div>
          <div class="kpi-value">${total}</div>
          <div class="kpi-meta">${delivered.length} completed</div>
        </div>
        <div class="kpi-icon blue"><i class="fa-solid fa-file-invoice"></i></div>
      </div>
      <div class="kpi-card">
        <div>
          <div class="kpi-label">On-Time Delivery Rate</div>
          <div class="kpi-value">${onTimeRate}%</div>
          <div class="kpi-meta">${onTimeCount} of ${delivered.length} on schedule</div>
        </div>
        <div class="kpi-icon green"><i class="fa-solid fa-clock-rotate-left"></i></div>
      </div>
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Fleet Readiness</div>
          <div class="kpi-value">${fleetReadiness}%</div>
          <div class="kpi-meta">${activeVehicles} active vehicles</div>
        </div>
        <div class="kpi-icon cyan"><i class="fa-solid fa-truck"></i></div>
      </div>
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Report Revenue</div>
          <div class="kpi-value">${formatINR(totalRevenue)}</div>
          <div class="kpi-meta">Excludes cancelled orders</div>
        </div>
        <div class="kpi-icon purple"><i class="fa-solid fa-chart-pie"></i></div>
      </div>
    `;

    // Status Summary Table
    const statuses = ['Pending', 'In Transit', 'Out for Delivery', 'Delivered', 'Cancelled'];
    document.getElementById('reportSummaryBody').innerHTML = statuses.map((st) => {
      const subset = rows.filter((r) => r.status === st);
      const share = total ? Math.round((subset.length / total) * 100) : 0;
      const rev = subset.reduce((s, r) => s + (Number(r.freightCost) || 0), 0);
      return `
        <tr>
          <td><span class="badge ${getStatusBadgeClass(st)}">${st}</span></td>
          <td><strong>${subset.length}</strong></td>
          <td>${share}%</td>
          <td>${formatINR(rev)}</td>
        </tr>
      `;
    }).join('');

    // Corridor Revenue Performance Bars
    const corridorTotals = {};
    rows.filter((r) => r.status !== 'Cancelled').forEach((r) => {
      const key = `${r.origin} → ${r.destination}`;
      corridorTotals[key] = (corridorTotals[key] || 0) + (Number(r.freightCost) || 0);
    });
    const entries = Object.entries(corridorTotals).sort((a, b) => b[1] - a[1]);
    const maxVal = entries.length ? entries[0][1] : 1;

    document.getElementById('reportPerformanceChart').innerHTML = entries.map(([corridor, val]) => {
      const w = Math.round((val / maxVal) * 100);
      return `
        <div class="progress-item">
          <div class="progress-head">
            <span><strong>${escapeHtml(corridor)}</strong></span>
            <span>${formatINR(val)}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${w}%;"></div>
          </div>
        </div>
      `;
    }).join('') || '<div class="empty-state">No active corridor revenue to chart.</div>';

    // Detailed Ledger Table
    document.getElementById('reportLedgerBody').innerHTML = rows.map((s) => `
      <tr>
        <td><span class="tracking-code">${escapeHtml(s.trackingNumber)}</span></td>
        <td>${escapeHtml(s.origin)} &rarr; ${escapeHtml(s.destination)}</td>
        <td>${escapeHtml(s.driver)}</td>
        <td>${escapeHtml(s.vehicle)}</td>
        <td>${escapeHtml(s.estimatedDelivery || '--')}</td>
        <td>${escapeHtml(s.actualDelivery || 'Pending')}</td>
        <td>${formatINR(s.freightCost)}</td>
        <td><span class="badge ${getStatusBadgeClass(s.status)}">${escapeHtml(s.status)}</span></td>
      </tr>
    `).join('') || '<tr><td colspan="8"><div class="empty-state">No rows match the selected filters.</div></td></tr>';
  }

  document.getElementById('reportStatusFilter').addEventListener('change', renderReports);
  document.getElementById('reportSearch').addEventListener('input', renderReports);

  // Export CSV
  document.getElementById('exportCsvBtn').addEventListener('click', () => {
    const rows = getFilteredReportShipments();
    const headers = ['Tracking Number', 'Origin', 'Destination', 'Status', 'Driver', 'Vehicle', 'Estimated Delivery', 'Actual Delivery', 'Freight Cost (INR)'];
    const csvEscape = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;

    const lines = [
      headers.map(csvEscape).join(','),
      ...rows.map((s) => [
        s.trackingNumber,
        s.origin,
        s.destination,
        s.status,
        s.driver,
        s.vehicle,
        s.estimatedDelivery,
        s.actualDelivery || 'Pending',
        s.freightCost || 0
      ].map(csvEscape).join(','))
    ];

    const blob = new Blob([lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `LogisticsPro-Report-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast(`Exported ${rows.length} shipment records to CSV.`, 'success');
  });

  // Print / PDF Report
  document.getElementById('printReportBtn').addEventListener('click', () => {
    window.print();
  });

  /* ------------------------------------------------------------------------
     15. EXPOSED ACTION HANDLERS FOR INLINE TABLE BUTTONS
     ------------------------------------------------------------------------ */
  window.__lp = {
    trackShipment(trackingNumber) {
      state.selectedTrackingNumber = trackingNumber;
      document.getElementById('trackingSearchInput').value = trackingNumber;
      switchSection('tracking');
    },

    viewShipment(id) {
      const s = state.shipments.find((x) => x.id === id);
      if (!s) return;
      openModal(`Shipment Details: ${s.trackingNumber}`, `
        <div class="detail-grid">
          <div class="detail-item"><span>Tracking Number</span><strong>${escapeHtml(s.trackingNumber)}</strong></div>
          <div class="detail-item"><span>Status</span><strong><span class="badge ${getStatusBadgeClass(s.status)}">${escapeHtml(s.status)}</span></strong></div>
          <div class="detail-item"><span>Origin Hub</span><strong>${escapeHtml(s.origin)}</strong></div>
          <div class="detail-item"><span>Destination Hub</span><strong>${escapeHtml(s.destination)}</strong></div>
          <div class="detail-item"><span>Assigned Driver</span><strong>${escapeHtml(s.driver)}</strong></div>
          <div class="detail-item"><span>Vehicle Plate</span><strong>${escapeHtml(s.vehicle)}</strong></div>
          <div class="detail-item"><span>Estimated Delivery</span><strong>${escapeHtml(s.estimatedDelivery || '--')}</strong></div>
          <div class="detail-item"><span>Actual Delivery</span><strong>${escapeHtml(s.actualDelivery || 'Pending')}</strong></div>
          <div class="detail-item"><span>Freight Value</span><strong>${formatINRPlain(s.freightCost)}</strong></div>
          <div class="detail-item"><span>Current Checkpoint</span><strong>${escapeHtml(s.currentCheckpoint || '--')}</strong></div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-outline" id="closeViewBtn">Close</button>
          <button type="button" class="btn btn-primary" id="trackFromViewBtn"><i class="fa-solid fa-location-crosshairs"></i> Live Tracking</button>
        </div>
      `);
      document.getElementById('closeViewBtn').addEventListener('click', closeModal);
      document.getElementById('trackFromViewBtn').addEventListener('click', () => {
        closeModal();
        window.__lp.trackShipment(s.trackingNumber);
      });
    },

    editShipment(id) {
      const s = state.shipments.find((x) => x.id === id);
      if (s) openShipmentFormModal(s);
    },

    deleteShipment(id) {
      const s = state.shipments.find((x) => x.id === id);
      if (!s) return;
      state.shipments = state.shipments.filter((x) => x.id !== id);
      writeStorage(STORAGE_KEYS.SHIPMENTS, state.shipments);
      renderAll();
      showToast(`Shipment ${s.trackingNumber} deleted.`, 'info');
    },

    simulateNextStage(id) {
      const s = state.shipments.find((x) => x.id === id);
      if (!s) return;
      const order = ['Pending', 'In Transit', 'Out for Delivery', 'Delivered'];
      const idx = order.indexOf(s.status);
      if (idx === -1 || idx >= order.length - 1) return;

      const nextStatus = order[idx + 1];
      s.status = nextStatus;
      s.progress = statusToDefaultProgress(nextStatus);
      if (nextStatus === 'In Transit') {
        s.currentCheckpoint = `En route to ${s.destination} (Highway Toll Checkpoint)`;
      } else if (nextStatus === 'Out for Delivery') {
        s.currentCheckpoint = `${s.destination} Local Last-Mile Hub`;
      } else if (nextStatus === 'Delivered') {
        s.actualDelivery = new Date().toISOString().split('T')[0];
        s.currentCheckpoint = `${s.destination} Consignee POD Verified`;
        // Sync linked order if any
        const linkedOrd = state.orders.find((o) => o.linkedShipmentId === s.trackingNumber);
        if (linkedOrd) {
          linkedOrd.orderStatus = 'Delivered';
          writeStorage(STORAGE_KEYS.ORDERS, state.orders);
        }
      }

      writeStorage(STORAGE_KEYS.SHIPMENTS, state.shipments);
      renderAll();
      showToast(`${s.trackingNumber} advanced to "${nextStatus}".`, 'success');
    },

    toggleVehicleStatus(id) {
      const v = state.vehicles.find((x) => x.id === id);
      if (!v) return;
      v.status = v.status === 'Active' ? 'Maintenance' : 'Active';
      writeStorage(STORAGE_KEYS.VEHICLES, state.vehicles);
      renderAll();
      showToast(`Vehicle ${v.plateNumber} marked as ${v.status}.`, 'info');
    },

    editVehicle(id) {
      const v = state.vehicles.find((x) => x.id === id);
      if (v) openVehicleFormModal(v);
    },

    deleteVehicle(id) {
      const v = state.vehicles.find((x) => x.id === id);
      if (!v) return;
      state.vehicles = state.vehicles.filter((x) => x.id !== id);
      state.drivers.forEach((d) => {
        if (d.assignedVehicle === v.plateNumber) d.assignedVehicle = '';
      });
      writeStorage(STORAGE_KEYS.VEHICLES, state.vehicles);
      writeStorage(STORAGE_KEYS.DRIVERS, state.drivers);
      renderAll();
      showToast(`Vehicle ${v.plateNumber} removed.`, 'info');
    },

    toggleDriverStatus(id) {
      const d = state.drivers.find((x) => x.id === id);
      if (!d) return;
      const cycle = ['Available', 'On Duty', 'Off Duty'];
      d.status = cycle[(cycle.indexOf(d.status) + 1) % cycle.length];
      writeStorage(STORAGE_KEYS.DRIVERS, state.drivers);
      renderAll();
      showToast(`${d.name} is now ${d.status}.`, 'info');
    },

    editDriver(id) {
      const d = state.drivers.find((x) => x.id === id);
      if (d) openDriverFormModal(d);
    },

    deleteDriver(id) {
      const d = state.drivers.find((x) => x.id === id);
      if (!d) return;
      state.drivers = state.drivers.filter((x) => x.id !== id);
      writeStorage(STORAGE_KEYS.DRIVERS, state.drivers);
      renderAll();
      showToast(`Driver ${d.name} removed.`, 'info');
    },

    editWarehouse(id) {
      const wh = state.warehouses.find((x) => x.id === id);
      if (wh) openWarehouseFormModal(wh);
    },

    deleteWarehouse(id) {
      const wh = state.warehouses.find((x) => x.id === id);
      if (!wh) return;
      state.warehouses = state.warehouses.filter((x) => x.id !== id);
      writeStorage(STORAGE_KEYS.WAREHOUSES, state.warehouses);
      renderAll();
      showToast(`Warehouse "${wh.name}" deleted.`, 'info');
    },

    addInventoryItem(warehouseId) {
      const wh = state.warehouses.find((x) => x.id === warehouseId);
      if (!wh) return;
      openModal(`Add Inventory to ${wh.name}`, `
        <form id="invItemForm">
          <div class="form-group">
            <label for="invName">Item Name</label>
            <input type="text" id="invName" placeholder="e.g., Solar Inverter Units" required />
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="invSku">SKU Code</label>
              <input type="text" id="invSku" placeholder="e.g., SLR-204" required />
            </div>
            <div class="form-group">
              <label for="invQty">Quantity (Units)</label>
              <input type="number" id="invQty" min="1" value="50" required />
            </div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-outline" id="cancelInvBtn">Cancel</button>
            <button type="submit" class="btn btn-primary">Add Stock</button>
          </div>
        </form>
      `);
      document.getElementById('cancelInvBtn').addEventListener('click', closeModal);
      document.getElementById('invItemForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('invName').value.trim();
        const sku = document.getElementById('invSku').value.trim().toUpperCase();
        const qty = Math.max(1, Number(document.getElementById('invQty').value) || 1);
        const newTotal = getWarehouseUsed(wh) + qty;
        if (newTotal > wh.capacity) {
          showToast(`Cannot add ${qty} units: exceeds warehouse capacity (${wh.capacity}).`, 'warning');
          return;
        }
        wh.items.push({ id: generateId('INV'), name, sku, qty });
        writeStorage(STORAGE_KEYS.WAREHOUSES, state.warehouses);
        closeModal();
        renderAll();
        showToast(`Added ${qty} units of ${name}.`, 'success');
      });
    },

    adjustStock(warehouseId, itemId, delta) {
      const wh = state.warehouses.find((x) => x.id === warehouseId);
      if (!wh) return;
      const item = wh.items.find((i) => i.id === itemId);
      if (!item) return;

      const nextQty = item.qty + delta;
      if (nextQty < 0) {
        showToast('Stock quantity cannot be negative.', 'warning');
        return;
      }
      if (delta > 0 && getWarehouseUsed(wh) + delta > wh.capacity) {
        showToast(`Warehouse at max capacity (${wh.capacity} units).`, 'warning');
        return;
      }
      item.qty = nextQty;
      writeStorage(STORAGE_KEYS.WAREHOUSES, state.warehouses);
      renderAll();
    },

    removeInventoryItem(warehouseId, itemId) {
      const wh = state.warehouses.find((x) => x.id === warehouseId);
      if (!wh) return;
      wh.items = wh.items.filter((i) => i.id !== itemId);
      writeStorage(STORAGE_KEYS.WAREHOUSES, state.warehouses);
      renderAll();
      showToast('Inventory item removed.', 'info');
    },

    editRoute(id) {
      const r = state.routes.find((x) => x.id === id);
      if (!r) return;
      document.getElementById('routeEditId').value = r.id;
      document.getElementById('routeOrigin').value = r.origin;
      document.getElementById('routeDestination').value = r.destination;
      document.getElementById('routeStops').value = (r.stops || []).join(', ');
      document.getElementById('routeVehicle').value = r.vehicle;
      document.getElementById('routePriority').value = r.mode;
      renderRouteSummaryPreview();
      showToast(`Loaded ${r.routeCode} into Route Planner.`, 'info');
    },

    deleteRoute(id) {
      state.routes = state.routes.filter((r) => r.id !== id);
      writeStorage(STORAGE_KEYS.ROUTES, state.routes);
      renderRoutes();
      showToast('Planned route deleted.', 'info');
    },

    editOrder(id) {
      const o = state.orders.find((x) => x.id === id);
      if (o) openOrderFormModal(o);
    },

    deleteOrder(id) {
      const o = state.orders.find((x) => x.id === id);
      if (!o) return;
      state.orders = state.orders.filter((x) => x.id !== id);
      writeStorage(STORAGE_KEYS.ORDERS, state.orders);
      renderAll();
      showToast(`Order ${o.orderId} deleted.`, 'info');
    },

    convertOrder(id) {
      const o = state.orders.find((x) => x.id === id);
      if (!o) return;
      openShipmentFormModal(null, {
        origin: o.origin,
        destination: o.destination,
        freightCost: Math.round(o.orderValue * 0.25),
        orderRecordId: o.id
      });
    }
  };

  /* ------------------------------------------------------------------------
     16. MASTER RENDER & INITIALIZATION
     ------------------------------------------------------------------------ */
  function renderCurrentSection() {
    const map = {
      dashboard: renderDashboard,
      shipments: renderShipments,
      fleet: renderFleet,
      warehouses: renderWarehouses,
      routes: renderRoutes,
      orders: renderOrders,
      tracking: renderTracking,
      reports: renderReports
    };
    const fn = map[state.activeSection];
    if (fn) fn();
  }

  function renderAll() {
    renderDashboard();
    renderShipments();
    renderFleet();
    renderWarehouses();
    renderRoutes();
    renderOrders();
    renderTracking();
    renderReports();
  }

  // Bootstrap Application
  initData();
  updateAuthView();
})();
