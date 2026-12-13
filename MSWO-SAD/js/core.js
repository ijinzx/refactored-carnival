function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getInitialState();
    const parsed = JSON.parse(raw);
    return { ...getInitialState(), ...parsed };
  } catch (err) {
    return getInitialState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    // Ignore storage quota / sandbox restrictions gracefully
  }
  if (serverPersistenceEnabled) queueServerStateSave();
}

// Runtime UI state (non-persisted)
let state = loadState();
let mobileSidebarOpen = false;
let profilePopoverOpen = false;
let notifPopoverOpen = false;
let commandOpen = false;
let commandQuery = '';
let backupRunning = false;
let backupProgress = 0;
let showLoginPass = false;
let loginUserDraft = 'liza_santos';
let loginPassDraft = DEMO_PASS;
let demoQuickOpen = false;
let inactivityTimer = null;
let serverPersistenceEnabled = false;
let serverSaveQueue = Promise.resolve();

async function writeStateToServer(serializedState) {
  const response = await fetch('/api/state', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: serializedState
  });
  if (!response.ok) {
    throw new Error(`State save failed with HTTP ${response.status}`);
  }
}

function queueServerStateSave() {
  const serializedState = JSON.stringify(state);
  serverSaveQueue = serverSaveQueue
    .then(() => {
      if (serverPersistenceEnabled) return writeStateToServer(serializedState);
    })
    .catch(error => {
      serverPersistenceEnabled = false;
      console.error('Could not save state to the local SQLite server.', error);
      showToast('Could not save to the SQLite server. Changes remain in this browser only.', 'error');
    });
}

// =========================================================================
// Core Helpers
// =========================================================================
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getCurrentUser() {
  return state.users.find(u => u.username === state.loggedInUser) || state.users[3] || state.users[0];
}

function getAvatar(initials, sizeCls = 'w-8 h-8 text-xs') {
  const palette = [
    'bg-blue-600 text-white',
    'bg-teal-600 text-white',
    'bg-indigo-600 text-white',
    'bg-amber-600 text-white',
    'bg-emerald-600 text-white',
    'bg-slate-700 text-white'
  ];
  const code = (initials || 'U').split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const tone = palette[code % palette.length];
  return `<div class="${sizeCls} ${tone} rounded-full font-bold flex items-center justify-center shrink-0 select-none ring-2 ring-white shadow-sm">${escapeHtml(initials || 'U')}</div>`;
}

function getStatusPill(status) {
  const map = {
    'For Approval': { cls: 'bg-amber-50 text-amber-800 border-amber-200', dot: 'bg-amber-500' },
    'For Assessment': { cls: 'bg-blue-50 text-blue-700 border-blue-200', dot: 'bg-blue-500' },
    'Approved': { cls: 'bg-emerald-50 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500' },
    'Rejected': { cls: 'bg-red-50 text-red-700 border-red-200', dot: 'bg-red-500' },
    'Returned': { cls: 'bg-orange-50 text-orange-800 border-orange-200', dot: 'bg-orange-500' },
    'Validated': { cls: 'bg-teal-50 text-teal-700 border-teal-200', dot: 'bg-teal-500' },
    'Active': { cls: 'bg-emerald-50 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500' },
    'Inactive': { cls: 'bg-slate-100 text-slate-600 border-slate-200', dot: 'bg-slate-400' },
    'Successful': { cls: 'bg-emerald-50 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500' },
    'Pending': { cls: 'bg-amber-50 text-amber-700 border-amber-200', dot: 'bg-amber-500' },
    'Failed': { cls: 'bg-red-50 text-red-700 border-red-200', dot: 'bg-red-500' }
  };
  const st = map[status] || { cls: 'bg-slate-100 text-slate-700 border-slate-200', dot: 'bg-slate-400' };
  return `<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-semibold whitespace-nowrap ${st.cls}"><span class="w-1.5 h-1.5 rounded-full ${st.dot}"></span>${escapeHtml(status)}</span>`;
}

function getSectorPill(sector) {
  const map = {
    'Senior Citizen': 'bg-blue-50 text-blue-700 border-blue-200',
    'Solo Parent': 'bg-violet-50 text-violet-700 border-violet-200',
    'PWD': 'bg-teal-50 text-teal-700 border-teal-200',
    'Women': 'bg-pink-50 text-pink-700 border-pink-200',
    'Children': 'bg-amber-50 text-amber-800 border-amber-200',
    'CICL': 'bg-red-50 text-red-700 border-red-200',
    'LGBTQ+': 'bg-purple-50 text-purple-700 border-purple-200',
    'Indigent': 'bg-slate-100 text-slate-700 border-slate-200'
  };
  const cls = map[sector] || 'bg-slate-100 text-slate-700 border-slate-200';
  return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${cls}">${escapeHtml(sector)}</span>`;
}

function getRoleBadge(role, roleKey) {
  const map = {
    head: 'bg-[#0F2544] text-white',
    it: 'bg-teal-600 text-white',
    focal: 'bg-violet-600 text-white',
    sw: 'bg-blue-600 text-white',
    desk: 'bg-slate-600 text-white'
  };
  return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${map[roleKey] || 'bg-slate-600 text-white'}">${escapeHtml(role)}</span>`;
}

function getITCRRows() {
  return ITCR_HISTORY[state.reportPeriod] || state.itcrBase;
}

function logAudit(category, icon, text, badge = '', isAlert = false) {
  const now = new Date();
  const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  const user = getCurrentUser();
  state.auditLogs.unshift({
    date: 'Dec 12, 2026',
    time,
    user: user ? user.username : 'system',
    category,
    icon,
    text,
    badge,
    isAlert
  });
  state.kpis.privacyEventsToday += 1;
  if (isAlert) state.kpis.blockedAlerts += 1;
}

function showToast(message, type = 'info') {
  const wrap = document.getElementById('toast-container');
  if (!wrap) return;
  const styles = {
    success: 'bg-white border-emerald-300 text-emerald-900 border-l-4 border-l-emerald-500',
    error: 'bg-white border-red-300 text-red-900 border-l-4 border-l-red-500',
    warning: 'bg-white border-amber-300 text-amber-900 border-l-4 border-l-amber-500',
    info: 'bg-white border-blue-300 text-slate-800 border-l-4 border-l-blue-600'
  };
  const el = document.createElement('div');
  el.className = `pointer-events-auto rounded-xl border shadow-lg px-4 py-3 text-xs font-semibold flex items-center justify-between gap-3 animate-in ${styles[type] || styles.info}`;
  el.innerHTML = `<span>${escapeHtml(message)}</span><button class="text-slate-400 hover:text-slate-700 font-bold" onclick="this.parentElement.remove()">✕</button>`;
  wrap.appendChild(el);
  setTimeout(() => { if (el.parentElement) el.remove(); }, 3600);
}

function openModal(html, maxWidth = 'max-w-lg') {
  const backdrop = document.getElementById('modal-backdrop');
  const panel = document.getElementById('modal-panel');
  if (!backdrop || !panel) return;
  panel.className = `bg-white rounded-2xl shadow-2xl border border-slate-200 w-full ${maxWidth} max-h-[90vh] overflow-y-auto animate-in`;
  panel.innerHTML = html;
  backdrop.classList.remove('hidden');
}

function closeModal() {
  const backdrop = document.getElementById('modal-backdrop');
  if (backdrop) backdrop.classList.add('hidden');
}

function handleBackdropClick(e) {
  if (e.target && e.target.id === 'modal-backdrop') closeModal();
}

function resetInactivityTimer() {
  if (inactivityTimer) clearTimeout(inactivityTimer);
  if (!state.loggedInUser || state.currentScreen === 'login') return;
  inactivityTimer = setTimeout(() => {
    signOut('Session expired after 15 minutes of inactivity (NFR-04).');
  }, 15 * 60 * 1000);
}

// =========================================================================
// Navigation, Role Switching & Auth
// =========================================================================
function isScreenAllowed(roleKey, screen) {
  if (screen === 'dashboard') return true;
  if (roleKey === 'it') return screen === 'backup' || screen === 'syslogs';
  if (roleKey === 'desk') return screen === 'clients' || screen === 'visitor';
  if (roleKey === 'sw') return ['clients', 'visitor', 'intake', 'assistance', 'reports'].includes(screen);
  if (roleKey === 'focal') return ['clients', 'visitor', 'intake', 'assistance', 'reports'].includes(screen);
  if (roleKey === 'head') return ['clients', 'visitor', 'intake', 'assistance', 'reports', 'users', 'backup'].includes(screen);
  return true;
}

function navigate(screen, opts = {}) {
  profilePopoverOpen = false;
  notifPopoverOpen = false;
  commandOpen = false;
  commandQuery = '';
  mobileSidebarOpen = false;

  const user = getCurrentUser();
  const roleKey = user ? user.roleKey : 'sw';

  if (screen === 'backup' && roleKey !== 'it' && roleKey !== 'head') {
    logAudit('Security', 'shield', `Blocked unauthorized Backup Console access by ${user.username}`, 'RBAC Enforced', true);
    saveState();
    render();
    showToast('RBAC: Backup & Recovery is restricted to IT Support (Marco Villanueva).', 'warning');
    return;
  }
  if (screen === 'users' && roleKey !== 'head') {
    logAudit('Security', 'shield', `Blocked unauthorized User & Audit Logs access by ${user.username}`, 'RBAC Enforced', true);
    saveState();
    render();
    showToast('RBAC: User & Audit Logs require MSWDO Head / Admin access.', 'error');
    return;
  }
  if (!isScreenAllowed(roleKey, screen)) {
    logAudit('Security', 'shield', `Blocked unauthorized ${screen} access by ${user.username}`, 'RBAC Enforced', true);
    saveState();
    render();
    showToast(`Access Denied (RA 10173): Your role cannot open "${screen}".`, 'error');
    return;
  }

  if (screen === 'visitor') {
    state.currentScreen = 'clients';
    state.clientsTab = 'visitor';
  } else {
    state.currentScreen = screen;
    if (screen === 'clients' && !opts.keepTab) state.clientsTab = 'master';
  }
  if (opts.caseId) state.selectedCaseId = opts.caseId;
  if (opts.assistFilter) state.assistFilter = opts.assistFilter;

  window.scrollTo({ top: 0, behavior: 'smooth' });
  resetInactivityTimer();
  saveState();
  render();
}

function switchDemoUser(username) {
  const target = state.users.find(u => u.username === username);
  if (!target) return;
  if (target.status !== 'Active') {
    showToast(`Account ${username} is Inactive and cannot sign in.`, 'error');
    return;
  }
  state.loggedInUser = username;
  profilePopoverOpen = false;
  notifPopoverOpen = false;

  if (target.roleKey === 'it') state.currentScreen = 'backup';
  else if (target.roleKey === 'head' && !isScreenAllowed('head', state.currentScreen)) state.currentScreen = 'dashboard';
  else if (!isScreenAllowed(target.roleKey, state.currentScreen)) state.currentScreen = 'dashboard';

  logAudit('Logins', 'login', `${username} switched active session (${target.role})`);
  saveState();
  render();
  showToast(`Active role switched to ${target.name} (${target.role}).`, 'info');
}

function resetDemoData() {
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
  state = getInitialState();
  profilePopoverOpen = false;
  notifPopoverOpen = false;
  commandOpen = false;
  render();
  showToast('Demo data reset to default capstone state.', 'success');
}

function handleLoginSubmit(event) {
  event.preventDefault();
  if (state.loginLocked) return;

  const username = (document.getElementById('login-username').value || '').trim().toLowerCase();
  const password = document.getElementById('login-password').value || '';
  const user = state.users.find(account => account.username === username);

  if (!user || password !== DEMO_PASS) {
    state.loginFailedAttempts += 1;
    if (state.loginFailedAttempts >= 5) {
      state.loginLocked = true;
      state.loginError = '';
      logAudit('Security', 'shield', `Account locked after 5 failed login attempts (${username || 'unknown'})`, 'Locked', true);
    } else {
      state.loginError = `Invalid username or password. (${state.loginFailedAttempts}/5 attempts before lockout).`;
    }
    saveState();
    render();
    return;
  }

  if (user.status !== 'Active') {
    state.loginError = 'This staff account is Inactive. Contact the MSWDO Head / Administrator.';
    saveState();
    render();
    return;
  }

  completeSignIn(user);
}

function quickSignIn(username) {
  const user = state.users.find(account => account.username === username && account.status === 'Active');
  if (user) completeSignIn(user);
}

function completeSignIn(user) {
  state.loginFailedAttempts = 0;
  state.loginLocked = false;
  state.loginError = '';
  demoQuickOpen = false;
  state.loggedInUser = user.username;
  user.lastLogin = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  state.currentScreen = user.roleKey === 'it' ? 'backup' : 'dashboard';
  logAudit('Logins', 'login', `${user.username} signed in (${user.role})`);
  resetInactivityTimer();
  saveState();
  render();
  showToast(`Welcome back, ${user.name}!`, 'success');
}

function openForgotPasswordModal() {
  openModal(`
    <div class="p-6">
      <div class="flex items-center justify-between mb-3">
        <h3 class="text-base font-bold text-slate-900">Password Reset Request</h3>
        <button onclick="closeModal()" class="p-1 rounded hover:bg-slate-100">✕</button>
      </div>
      <p class="text-xs text-slate-600 leading-relaxed mb-4">
        Contact the MSWDO Head / Administrator or IT Support in person to verify your identity and issue a reset.
      </p>
      <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600 mb-4">
        Prototype demo password: <strong class="font-mono text-slate-900">${escapeHtml(DEMO_PASS)}</strong>
      </div>
      <div class="flex justify-end">
        <button onclick="closeModal()" class="px-4 py-2 rounded-lg btn-primary-gradient text-white text-xs font-semibold">Close</button>
      </div>
    </div>
  `);
}

function signOut(reason = '') {
  if (inactivityTimer) clearTimeout(inactivityTimer);
  state.loggedInUser = null;
  state.currentScreen = 'login';
  state.loginError = '';
  profilePopoverOpen = false;
  notifPopoverOpen = false;
  commandOpen = false;
  loginPassDraft = '';
  saveState();
  render();
  if (reason) showToast(reason, 'warning');
  else showToast('Signed out safely.', 'info');
}
