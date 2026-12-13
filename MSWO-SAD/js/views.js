// =========================================================================
// S-01: LOGIN SCREEN (Figure 28)
// =========================================================================
function renderLoginScreen() {
  const loginBrandEmblem = `
    <svg viewBox="0 0 64 64" class="w-12 h-12 shrink-0" xmlns="http://www.w3.org/2000/svg" aria-label="MSWDO CARES Emblem">
      <circle cx="32" cy="32" r="29.5" fill="#0B2342" stroke="#E5C158" stroke-width="2.4"/>
      <path d="M32 14 L46.5 20 V32.2 C46.5 41.5 40.3 48.3 32 51.4 C23.7 48.3 17.5 41.5 17.5 32.2 V20 Z" fill="none" stroke="#E5C158" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M32 40.2 C32 40.2 22.8 34.8 22.8 28.4 C22.8 25.1 25.3 22.9 28.2 22.9 C30.1 22.9 31.3 23.9 32 25.2 C32.7 23.9 33.9 22.9 35.8 22.9 C38.7 22.9 41.2 25.1 41.2 28.4 C41.2 34.8 32 40.2 32 40.2 Z" fill="#E5C158"/>
    </svg>`;

  const loginCardShield = `
    <svg viewBox="0 0 72 72" class="w-16 h-16 mx-auto" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="shieldOuter" x1="16" y1="8" x2="56" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#60A5FA"/>
          <stop offset="42%" stop-color="#2563EB"/>
          <stop offset="100%" stop-color="#1E40AF"/>
        </linearGradient>
        <linearGradient id="shieldInner" x1="20" y1="12" x2="36" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
        </linearGradient>
        <filter id="shieldGlow" x="-20%" y="-15%" width="140%" height="145%">
          <feDropShadow dx="0" dy="6" stdDeviation="4.5" flood-color="#2563EB" flood-opacity="0.34"/>
        </filter>
      </defs>
      <g filter="url(#shieldGlow)">
        <path d="M36 7 L58.5 16.5 V34 C58.5 48.2 48.9 58.6 36 63.5 C23.1 58.6 13.5 48.2 13.5 34 V16.5 Z" fill="url(#shieldOuter)"/>
        <path d="M36 10.5 L55 18.5 V33.5 C55 46 46.8 55 36 59.5 C25.2 55 17 46 17 33.5 V18.5 Z" fill="none" stroke="rgba(191,219,254,0.55)" stroke-width="1.2"/>
        <path d="M36 10.5 L17 18.5 V33.5 C17 46 25.2 55 36 59.5 V10.5 Z" fill="url(#shieldInner)"/>
        <path d="M36 44.8 C36 44.8 24.5 37.8 24.5 29.8 C24.5 25.9 27.6 23.2 31.1 23.2 C33.4 23.2 35.1 24.5 36 26.2 C36.9 24.5 38.6 23.2 40.9 23.2 C44.4 23.2 47.5 25.9 47.5 29.8 C47.5 37.8 36 44.8 36 44.8 Z" fill="#DBEAFE"/>
      </g>
    </svg>`;

  const topRightWaves = Array.from({ length: 9 }, (_, i) => {
    const dy = i * 11;
    return `<path d="M${180 + i * 16} -20 C ${240 + i * 8} ${120 + dy}, ${330 - i * 6} ${175 + dy * 1.15}, 560 ${320 + dy * 0.6}" fill="none" stroke="rgba(147, 197, 253, ${0.07 + (8 - i) * 0.012})" stroke-width="1.15"/>`;
  }).join('');

  const bottomLeftWaves = Array.from({ length: 10 }, (_, i) => {
    const dy = i * 13;
    return `<path d="M-40 ${60 + dy * 0.7} C ${95 + dy * 0.8} ${110 + dy * 0.65}, ${155 + dy * 1.1} ${245 - dy * 0.2}, ${390 + dy * 0.45} 340" fill="none" stroke="rgba(153, 246, 228, ${0.06 + (9 - i) * 0.012})" stroke-width="1.15"/>`;
  }).join('');

  return `
    <div class="min-h-screen flex flex-col lg:flex-row">
      <!-- Left Hero Panel (50%) -->
      <div class="w-full lg:w-1/2 login-hero-gradient text-white px-8 py-10 sm:px-14 lg:px-16 lg:py-14 flex flex-col justify-between relative overflow-hidden min-h-[430px] lg:min-h-screen">
        <!-- Fine architectural grid texture -->
        <svg class="absolute inset-0 w-full h-full opacity-[0.06] pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="loginGrid" width="44" height="44" patternUnits="userSpaceOnUse">
              <path d="M 44 0 L 0 0 0 44" fill="none" stroke="#FFFFFF" stroke-width="0.9"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#loginGrid)"/>
        </svg>

        <!-- Top-right delicate wireframe waves -->
        <svg class="absolute top-0 right-0 w-[68%] max-w-[540px] h-[55%] pointer-events-none" viewBox="0 0 540 360" preserveAspectRatio="xMaxYMin slice" fill="none">
          ${topRightWaves}
        </svg>

        <!-- Bottom-left delicate wireframe waves -->
        <svg class="absolute bottom-0 left-0 w-[72%] max-w-[520px] h-[48%] pointer-events-none" viewBox="0 0 480 320" preserveAspectRatio="xMinYMax slice" fill="none">
          ${bottomLeftWaves}
        </svg>

        <!-- Top Brand Emblem -->
        <div class="relative z-10 flex items-center gap-3.5 pt-2">
          ${loginBrandEmblem}
          <div>
            <div class="text-[22px] font-extrabold tracking-tight leading-none text-white">MSWDO CARES</div>
            <div class="text-[13.5px] font-medium text-[#D9BE7B] mt-1">San Pascual, Batangas</div>
          </div>
        </div>

        <!-- Main Editorial Headline -->
        <div class="relative z-10 my-12 lg:my-auto max-w-[520px] py-6">
          <h1 class="text-[36px] sm:text-[46px] lg:text-[52px] font-bold leading-[1.09] tracking-[-0.025em] text-white">
            Modernizing Social<br/>
            Welfare Care Across<br/>
            29 Barangays.
          </h1>
          <p class="text-[15.5px] sm:text-[17px] text-[#CBD5E1]/90 mt-6 leading-[1.55] font-normal max-w-[490px]">
            Centralized client records, guided GIS intake, and secure AICS assistance processing built for MSWDO staff.
          </p>
        </div>

        <!-- Bottom Official Portal Pill -->
        <div class="relative z-10 pb-1">
          <span class="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.08] border border-white/[0.16] backdrop-blur-md text-[12.5px] font-medium text-slate-100/95 shadow-sm">
            <span class="w-2 h-2 rounded-full bg-[#EAB308]"></span>
            Official LGU Internal Portal • Zero-Cost Open Source
          </span>
        </div>
      </div>

      <!-- Right Authentication Panel (50%) -->
      <div class="w-full lg:w-1/2 login-right-canvas flex flex-col items-center justify-center p-6 sm:p-10 lg:p-12 relative min-h-[540px] lg:min-h-screen">
        <div class="w-full max-w-[440px] login-auth-card overflow-hidden animate-in">
          <!-- Top royal-blue curved accent strip -->
          <div class="h-[5px] bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#2563EB]"></div>

          <div class="px-7 sm:px-9 pt-7 pb-8">
            <div class="mb-3">${loginCardShield}</div>
            <h2 class="text-[26px] font-extrabold tracking-[-0.02em] text-[#0B1324] text-center leading-tight">Welcome back</h2>
            <p class="text-[13.5px] text-[#475569] text-center mt-1 mb-7">Sign in with your assigned MSWDO credentials</p>

            ${state.loginLocked ? `
              <div class="mb-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 space-y-2">
                <div class="font-bold">Account Locked (5 Failed Attempts)</div>
                <p>Contact the MSWDO Head / Administrator to unlock this workstation account (NFR-04).</p>
                <button type="button" onclick="state.loginLocked=false;state.loginFailedAttempts=0;state.loginError='';saveState();render();" class="px-3 py-1 rounded-lg bg-white border border-red-300 text-red-700 font-semibold hover:bg-red-100">Demo: Reset Lockout</button>
              </div>
            ` : ''}

            ${state.loginError ? `
              <div class="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
                ${escapeHtml(state.loginError)}
              </div>
            ` : ''}

            <form onsubmit="handleLoginSubmit(event)" class="space-y-4">
              <div>
                <label for="login-username" class="block text-[12.5px] font-semibold text-[#334155] mb-1.5">Username</label>
                <div class="relative">
                  <svg class="w-[17px] h-[17px] text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  <input id="login-username" type="text" value="${escapeHtml(loginUserDraft)}" oninput="loginUserDraft=this.value"
                    placeholder="e.g., liza_santos" required class="w-full h-[44px] pl-10 pr-3.5 text-[14px] text-slate-800 bg-white rounded-[10px] border border-[#CBD5E1] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 transition" />
                </div>
              </div>
              <div>
                <label for="login-password" class="block text-[12.5px] font-semibold text-[#334155] mb-1.5">Password</label>
                <div class="relative">
                  <svg class="w-[17px] h-[17px] text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
                  <input id="login-password" type="${showLoginPass ? 'text' : 'password'}" value="${escapeHtml(loginPassDraft)}" oninput="loginPassDraft=this.value"
                    placeholder="•••••••••••" required class="w-full h-[44px] pl-10 pr-10 text-[14px] ${showLoginPass ? '' : 'tracking-[0.2em]'} text-slate-800 bg-white rounded-[10px] border border-[#CBD5E1] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 transition" />
                  <button type="button" onclick="showLoginPass=!showLoginPass;render();" class="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition" aria-label="Toggle password">
                    <svg class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
              </div>

              <div class="flex items-center justify-between text-[13px] pt-0.5 pb-1">
                <label class="inline-flex items-center gap-2 text-[#1E293B] font-medium cursor-pointer select-none">
                  <input type="checkbox" checked class="w-4 h-4 rounded-[4px] border-slate-300 text-[#2563EB] accent-[#2563EB] focus:ring-[#2563EB]"/>
                  Keep workstation active
                </label>
                <button type="button" onclick="openForgotPasswordModal()" class="text-[#2563EB] font-semibold hover:underline">Forgot password?</button>
              </div>

              <button type="submit" ${state.loginLocked ? 'disabled' : ''} class="w-full h-[46px] rounded-[10px] btn-primary-gradient text-white text-[14.5px] font-semibold shadow-md shadow-blue-600/25 flex items-center justify-center gap-2 transition disabled:opacity-50">
                <span>Sign In</span>
                <span aria-hidden="true">→</span>
              </button>
            </form>

            <!-- RA 10173 Notice Box -->
            <div class="mt-5 rounded-[10px] bg-[#EFF6FF] border border-[#DBEAFE] px-3.5 py-3 flex items-center gap-3 text-[11.5px] leading-[1.45] text-[#334155]">
              <svg class="w-[18px] h-[18px] text-[#2563EB] shrink-0" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              <span><strong class="text-[#0F2544]">RA 10173 Data Privacy Notice:</strong> Authorized personnel only.<br class="hidden sm:inline"/> All access and record actions are logged.</span>
            </div>

            <div class="mt-4 text-center text-[11.5px] text-[#64748B]">
              Locks after 5 failed attempts • 15-min inactivity timeout • <a href="about.html" class="text-[#2563EB] hover:underline font-medium">About</a>
            </div>
          </div>
        </div>

        <!-- Subtle Demo Role Switcher -->
        <div class="fixed bottom-4 right-5 z-20">
          ${demoQuickOpen ? `
            <div class="mb-2 w-60 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden animate-in">
              <div class="px-3 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <span class="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">Demo Accounts (${DEMO_PASS})</span>
                <button type="button" onclick="demoQuickOpen=false;render();" class="text-slate-400 hover:text-slate-700 text-xs">✕</button>
              </div>
              <div class="p-1.5 space-y-1">
                ${state.users.filter(u => u.status === 'Active').map(u => `
                  <button type="button" onclick="quickSignIn('${u.username}')" class="w-full px-2.5 py-1.5 rounded-lg hover:bg-blue-50 text-left flex items-center justify-between text-xs transition">
                    <span class="font-semibold text-slate-800">${escapeHtml(u.name)}</span>
                    <span class="text-[10.5px] text-slate-500">${escapeHtml(u.role.split(' ')[0])}</span>
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}
          <button type="button" onclick="demoQuickOpen=!demoQuickOpen;render();"
            class="px-3 py-1 rounded-full bg-white/75 hover:bg-white border border-slate-200/80 text-[10.5px] font-medium text-slate-400 hover:text-slate-700 shadow-sm transition">
            Demo roles
          </button>
        </div>
      </div>
    </div>`;
}

// =========================================================================
// Application Shell (Fixed 232px Sidebar + 62px Top Utility Bar)
// =========================================================================
function renderShell(title, subtitle, topActionHtml, bodyHtml) {
  const user = getCurrentUser();
  const roleKey = user ? user.roleKey : 'sw';
  const pendingCount = state.kpis.forApproval;
  const navItem = (key, label, iconSvg, isActive, badge = '') => `
    <button onclick="navigate('${key}')" class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-[13.5px] font-medium transition text-left ${isActive ? 'nav-active text-white' : 'text-slate-300 hover:text-white hover:bg-white/[0.07]'}">
      <span class="w-4 h-4 shrink-0 opacity-90">${iconSvg}</span>
      <span class="flex-1 truncate">${label}</span>
      ${badge}
    </button>`;

  const s = state.currentScreen;
  const isDash = s === 'dashboard';
  const isVis = s === 'clients' && state.clientsTab === 'visitor';
  const isClients = s === 'clients' && state.clientsTab === 'master';
  const isIntake = s === 'intake';
  const isAssist = s === 'assistance';
  const isReports = s === 'reports';
  const isUsers = s === 'users';
  const isBackup = s === 'backup';
  const isSysLogs = s === 'syslogs';

  const showVisitor = roleKey !== 'it';
  const showClients = roleKey !== 'it';
  const showIntake = roleKey !== 'it' && roleKey !== 'desk';
  const showAssist = roleKey !== 'it' && roleKey !== 'desk';
  const showReports = roleKey !== 'it' && roleKey !== 'desk';
  const showUsers = roleKey === 'head' || (roleKey === 'sw' && s === 'dashboard');
  const showBackup = roleKey === 'it' || (roleKey === 'sw' && s === 'dashboard');
  const showSysLogs = roleKey === 'it';

  const sidebarHtml = `
    <aside class="fixed inset-y-0 left-0 z-40 w-[232px] sidebar-gradient text-white flex flex-col justify-between transition-transform duration-200 ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}">
      <div>
        <div class="h-[62px] px-4 flex items-center gap-3 border-b border-white/10">
          <div class="w-9 h-9 shrink-0">${MUNICIPAL_SEAL_SVG}</div>
          <div class="min-w-0">
            <div class="text-[14.5px] font-extrabold tracking-tight leading-tight truncate">MSWDO CARES</div>
            <div class="text-[10.5px] text-teal-300 font-medium truncate">San Pascual • Batangas</div>
          </div>
          <button onclick="mobileSidebarOpen=false;render();" class="lg:hidden ml-auto text-slate-300 hover:text-white p-1">✕</button>
        </div>

        <nav class="px-3 py-4 space-y-5 overflow-y-auto max-h-[calc(100vh-146px)]">
          <div>
            <div class="px-3.5 mb-2 text-[10px] font-bold tracking-[0.09em] text-slate-400 uppercase">Main</div>
            <div class="space-y-1">
              ${navItem('dashboard', 'Dashboard', '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>', isDash)}
              ${showVisitor ? navItem('visitor', 'Visitor Logbook', '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>', isVis) : ''}
              ${showClients ? navItem('clients', 'Client Master List', '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>', isClients) : ''}
            </div>
          </div>
          ${(showIntake || showAssist || showReports) ? `
          <div>
            <div class="px-3.5 mb-2 text-[10px] font-bold tracking-[0.09em] text-slate-400 uppercase">Operations</div>
            <div class="space-y-1">
              ${showIntake ? navItem('intake', 'Digital Intake (GIS)', '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>', isIntake) : ''}
              ${showAssist ? navItem('assistance', 'Assistance Records', '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>', isAssist, `<span class="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-slate-950 tabular-nums">${Math.max(0, pendingCount)}</span>`) : ''}
              ${showReports ? navItem('reports', 'Reports & ITCR', '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>', isReports) : ''}
            </div>
          </div>` : ''}
          ${(showUsers || showBackup || showSysLogs) ? `
          <div>
            <div class="px-3.5 mb-2 text-[10px] font-bold tracking-[0.09em] text-slate-400 uppercase">System</div>
            <div class="space-y-1">
              ${showUsers ? navItem('users', 'User & Audit Logs', '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>', isUsers) : ''}
              ${showBackup ? navItem('backup', 'Backup & Recovery', '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>', isBackup) : ''}
              ${showSysLogs ? navItem('syslogs', 'System Logs', '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 17l6-6-6-6M12 19h8"/></svg>', isSysLogs) : ''}
            </div>
          </div>` : ''}
        </nav>
      </div>

      <div class="p-3 relative" data-popover="profile">
        ${profilePopoverOpen ? `
          <div class="absolute bottom-[74px] left-3 right-3 bg-white text-slate-800 rounded-xl shadow-2xl border border-slate-200 overflow-hidden z-50 animate-in">
            <div class="px-3 py-2 bg-slate-50 border-b border-slate-200 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Switch Active Role</div>
            <div class="max-h-56 overflow-y-auto divide-y divide-slate-100">
              ${state.users.filter(u => u.status === 'Active').map(u => `
                <button onclick="switchDemoUser('${u.username}')" class="w-full px-3 py-2 flex items-center gap-2.5 hover:bg-blue-50 text-left transition ${user.username === u.username ? 'bg-blue-50/70' : ''}">
                  ${getAvatar(u.initials, 'w-7 h-7 text-[10px]')}
                  <div class="min-w-0 flex-1">
                    <div class="text-xs font-semibold text-slate-900 truncate">${escapeHtml(u.name)}</div>
                    <div class="text-[10px] text-slate-500 truncate">${escapeHtml(u.role)}</div>
                  </div>
                  ${user.username === u.username ? '<span class="text-blue-600 text-xs font-bold">✓</span>' : ''}
                </button>
              `).join('')}
            </div>
            <div class="border-t border-slate-200 p-2 bg-slate-50 flex flex-col gap-1">
              <a href="about.html" class="w-full px-2.5 py-1.5 rounded-lg text-left text-[11px] font-medium text-slate-600 hover:bg-slate-200/70">ℹ About MSWDO CARES</a>
              <button onclick="resetDemoData()" class="w-full px-2.5 py-1.5 rounded-lg text-left text-[11px] font-medium text-slate-600 hover:bg-slate-200/70">↻ Reset Demo Data</button>
              <button onclick="signOut()" class="w-full px-2.5 py-1.5 rounded-lg text-left text-[11px] font-semibold text-red-600 hover:bg-red-50">→ Sign Out to Login</button>
            </div>
          </div>
        ` : ''}
        <button onclick="profilePopoverOpen=!profilePopoverOpen;notifPopoverOpen=false;render();"
          class="w-full flex items-center gap-2.5 p-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.13] border border-white/10 transition text-left">
          <div class="relative shrink-0">
            ${getAvatar(user.initials, 'w-9 h-9 text-xs')}
            <span class="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0F2544]"></span>
          </div>
          <div class="min-w-0 flex-1">
            <div class="text-xs font-semibold text-white truncate">${escapeHtml(user.name)}</div>
            <div class="text-[10.5px] text-slate-300 truncate">${escapeHtml(user.role)}</div>
          </div>
          <svg class="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M8 9l4-4 4 4M16 15l-4 4-4-4"/></svg>
        </button>
      </div>
    </aside>
    ${mobileSidebarOpen ? `<div onclick="mobileSidebarOpen=false;render();" class="fixed inset-0 bg-slate-900/40 z-30 lg:hidden"></div>` : ''}
  `;

  const topbarHtml = `
    <header class="h-[62px] bg-white border-b border-slate-200 sticky top-0 z-20 px-4 sm:px-6 flex items-center justify-between gap-4">
      <div class="flex items-center gap-3 min-w-0">
        <button onclick="mobileSidebarOpen=true;render();" class="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
        </button>
        <div class="min-w-0">
          <h1 class="text-base sm:text-[18px] font-bold text-slate-900 leading-tight truncate">${title}</h1>
          <div class="text-[11px] text-civic-muted truncate">${subtitle}</div>
        </div>
      </div>

      <div class="hidden md:flex flex-1 max-w-md relative">
        <button onclick="commandOpen=true;render();setTimeout(()=>{const i=document.getElementById('cmd-search-input');if(i)i.focus();},30);"
          class="w-full h-9 px-3.5 rounded-xl bg-slate-50 hover:bg-slate-100/80 border border-slate-200 flex items-center justify-between gap-2 text-xs text-slate-400 transition">
          <span class="flex items-center gap-2 truncate">
            <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            Search clients, GIS, barangays...
          </span>
          <span class="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-semibold text-slate-500">Ctrl K</span>
        </button>
      </div>

      <div class="flex items-center gap-2.5 sm:gap-3 shrink-0 relative">
        <button onclick="navigate('backup')" class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[11px] font-semibold text-emerald-700 transition">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          Auto-Backup: Healthy
        </button>

        <div class="relative" data-popover="notif">
          <button onclick="notifPopoverOpen=!notifPopoverOpen;profilePopoverOpen=false;render();"
            class="relative p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition" aria-label="Notifications">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/></svg>
            <span class="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-600 text-white text-[9px] font-bold flex items-center justify-center ring-2 ring-white">3</span>
          </button>
          ${notifPopoverOpen ? `
            <div class="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-slate-200 z-50 overflow-hidden animate-in">
              <div class="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <span class="text-xs font-bold text-slate-800">Alerts &amp; Privacy Activity</span>
                <button onclick="notifPopoverOpen=false;render();" class="text-xs text-slate-400 hover:text-slate-600">✕</button>
              </div>
              <div class="divide-y divide-slate-100 text-xs">
                ${state.auditLogs.slice(0, 3).map(l => `
                  <div class="p-3 hover:bg-slate-50">
                    <div class="font-medium ${l.isAlert ? 'text-red-700' : 'text-slate-800'}">${escapeHtml(l.text)}</div>
                    <div class="text-[10.5px] text-slate-400 mt-0.5">${escapeHtml(l.time)} • ${escapeHtml(l.category)}</div>
                  </div>
                `).join('')}
              </div>
              <button onclick="state.usersTab='audit';navigate('users');" class="w-full py-2 text-center text-[11px] font-semibold text-blue-600 bg-slate-50 border-t border-slate-200 hover:bg-blue-50">
                View Full Audit Trail →
              </button>
            </div>
          ` : ''}
        </div>

        ${topActionHtml}
      </div>
    </header>`;

  const cmdModal = commandOpen ? renderCommandPalette() : '';

  return `
    <div class="min-h-screen flex bg-civic-bg">
      ${sidebarHtml}
      <div class="flex-1 lg:ml-[232px] flex flex-col min-w-0">
        ${topbarHtml}
        <main class="flex-1 p-4 sm:p-6 max-w-[1440px] w-full mx-auto">
          ${bodyHtml}
        </main>
      </div>
      ${cmdModal}
    </div>`;
}

function renderCommandPalette() {
  const q = commandQuery.toLowerCase();
  const matchedClients = state.clients.filter(c => !q || c.name.toLowerCase().includes(q) || c.id.toLowerCase().includes(q) || c.barangay.toLowerCase().includes(q));
  const matchedCases = state.cases.filter(c => !q || c.id.toLowerCase().includes(q) || c.clientName.toLowerCase().includes(q) || c.type.toLowerCase().includes(q));
  const screens = [
    { k: 'dashboard', label: 'Dashboard' },
    { k: 'visitor', label: 'Daily Visitor Logbook' },
    { k: 'clients', label: 'Client Master List' },
    { k: 'intake', label: 'Digital Intake (GIS)' },
    { k: 'assistance', label: 'Assistance Approval Queue' },
    { k: 'reports', label: 'Reports & Monthly ITCR' },
    { k: 'users', label: 'User Accounts & Audit Logs' },
    { k: 'backup', label: 'Backup & Recovery' }
  ].filter(x => !q || x.label.toLowerCase().includes(q));

  return `
    <div class="fixed inset-0 z-[80] bg-slate-900/40 backdrop-blur-[2px] flex items-start justify-center pt-20 p-4" onclick="commandOpen=false;render();">
      <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-xl overflow-hidden animate-in" onclick="event.stopPropagation()">
        <div class="flex items-center gap-3 px-4 py-3 border-b border-slate-200">
          <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
          <input id="cmd-search-input" type="text" value="${escapeHtml(commandQuery)}" oninput="commandQuery=this.value;render('cmd-search-input');"
            placeholder="Jump to client, case ID, barangay, or screen..." class="flex-1 text-sm focus:outline-none text-slate-800" />
          <button onclick="commandOpen=false;render();" class="px-1.5 py-0.5 rounded bg-slate-100 text-[10px] font-semibold text-slate-500">ESC</button>
        </div>
        <div class="max-h-80 overflow-y-auto p-2 space-y-2 text-xs">
          ${matchedClients.length ? `
            <div>
              <div class="px-2.5 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Clients</div>
              ${matchedClients.slice(0, 4).map(c => `
                <button onclick="commandOpen=false;openClientProfileModal('${c.id}')" class="w-full px-2.5 py-2 rounded-lg hover:bg-blue-50 flex items-center justify-between text-left">
                  <span class="font-semibold text-slate-800">${escapeHtml(c.name)} <span class="text-slate-400 font-normal">• ${c.id}</span></span>
                  <span class="text-slate-500">Brgy. ${escapeHtml(c.barangay)}</span>
                </button>
              `).join('')}
            </div>` : ''}
          ${matchedCases.length ? `
            <div>
              <div class="px-2.5 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Assistance Cases</div>
              ${matchedCases.slice(0, 4).map(cs => `
                <button onclick="navigate('assistance',{caseId:'${cs.id}'})" class="w-full px-2.5 py-2 rounded-lg hover:bg-blue-50 flex items-center justify-between text-left">
                  <span class="font-semibold text-slate-800">${cs.id} <span class="text-slate-500 font-normal">• ${escapeHtml(cs.clientName)}</span></span>
                  ${getStatusPill(cs.status)}
                </button>
              `).join('')}
            </div>` : ''}
          <div>
            <div class="px-2.5 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Screens</div>
            <div class="grid grid-cols-2 gap-1">
              ${screens.map(sc => `
                <button onclick="navigate('${sc.k}')" class="px-2.5 py-2 rounded-lg hover:bg-blue-50 text-left font-medium text-slate-700">${sc.label}</button>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

// =========================================================================
// S-02: ROLE-BASED DASHBOARD (Figure 29)
// =========================================================================
function renderSparkline(color, pts) {
  const w = 92, h = 34;
  const max = Math.max(...pts), min = Math.min(...pts);
  const coords = pts.map((v, i) => [
    (i / (pts.length - 1)) * w,
    h - 4 - ((v - min) / (max - min || 1)) * (h - 10)
  ]);
  const d = coords.map((p, i) => (i === 0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`)).join(' ');
  const area = `${d} L${w},${h} L0,${h} Z`;
  const gid = 'sp_' + color.replace('#', '');
  return `
    <svg viewBox="0 0 ${w} ${h}" class="w-24 h-9 overflow-visible">
      <defs>
        <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${color}" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <path d="${area}" fill="url(#${gid})"/>
      <path d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
}

function buildVolumeChartSvg() {
  const bars = state.dashboardVolumeMode === 'week'
    ? [
        { label: 'Mon', val: 76, note: 'Mon Peak: 76 walk-ins' },
        { label: 'Tue', val: 44, note: 'Tue: 44 walk-ins' },
        { label: 'Wed', val: 46, note: 'Wed: 46 walk-ins' },
        { label: 'Thu', val: 72, note: 'Thu Peak: 72 walk-ins' }
      ]
    : [
        { label: 'Wk 1', val: 210, note: 'Week 1: 210 walk-ins' },
        { label: 'Wk 2', val: 238, note: 'Week 2: 238 walk-ins' },
        { label: 'Wk 3', val: 194, note: 'Week 3: 194 walk-ins' },
        { label: 'Wk 4', val: 245, note: 'Week 4: 245 walk-ins' }
      ];
  const maxBar = Math.max(...bars.map(b => b.val)) * 1.15;
  const hi = state.hoveredBarIndex;
  const barCenters = bars.map((b, i) => ({
    x: 68 + i * 112,
    y: 165 - (b.val / maxBar) * 128,
    h: (b.val / maxBar) * 128,
    ...b
  }));
  const splineD = barCenters.map((p, i) => {
    if (i === 0) return `M ${p.x} ${p.y + 6}`;
    const prev = barCenters[i - 1];
    const cx = (prev.x + p.x) / 2;
    return `C ${cx} ${prev.y + 6}, ${cx} ${p.y + 6}, ${p.x} ${p.y + 6}`;
  }).join(' ');
  const activeBar = barCenters[hi] || barCenters[0];

  return `
    <svg viewBox="0 0 470 205" class="w-full h-52">
      <defs>
        <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3B82F6"/>
          <stop offset="100%" stop-color="#1D4ED8"/>
        </linearGradient>
      </defs>
      ${[0, 1, 2, 3].map(i => `<line x1="20" y1="${35 + i * 43}" x2="450" y2="${35 + i * 43}" stroke="#E2E8F0" stroke-dasharray="4 4"/>`).join('')}
      ${barCenters.map((p, idx) => `
        <g class="cursor-pointer" onmouseenter="setHoveredBar(${idx})">
          <rect x="${p.x - 22}" y="${p.y}" width="44" height="${p.h}" rx="7" fill="url(#barGrad)" opacity="${hi === idx ? '1' : '0.88'}"/>
          <text x="${p.x}" y="${p.y - 7}" text-anchor="middle" font-size="11" font-weight="700" fill="#1E293B">${p.val}</text>
          <text x="${p.x}" y="186" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">${p.label}</text>
          <text x="${p.x}" y="200" text-anchor="middle" font-size="10" fill="#94A3B8">${p.val}</text>
        </g>
      `).join('')}
      <path d="${splineD}" fill="none" stroke="#14B8A6" stroke-width="2.5" stroke-linecap="round"/>
      ${barCenters.map((p) => `<circle cx="${p.x}" cy="${p.y + 6}" r="4.5" fill="#0D9488" stroke="#FFFFFF" stroke-width="2"/>`).join('')}
      <g transform="translate(${Math.min(Math.max(activeBar.x - 67, 12), 322)}, ${Math.max(activeBar.y - 34, 4)})">
        <rect width="134" height="24" rx="6" fill="#0F2544"/>
        <text x="67" y="15.5" text-anchor="middle" font-size="10.5" font-weight="600" fill="#FFFFFF">${activeBar.note}</text>
      </g>
    </svg>`;
}

function setHoveredBar(idx) {
  if (state.hoveredBarIndex === idx) return;
  state.hoveredBarIndex = idx;
  const wrap = document.getElementById('volume-chart-wrap');
  if (wrap) wrap.innerHTML = buildVolumeChartSvg();
}

function renderDashboard() {
  const user = getCurrentUser();
  const firstName = user.name;
  const recentList = state.cases.filter(c => {
    if (state.dashboardRecentFilter === 'All') return true;
    if (state.dashboardRecentFilter === 'Pending') return c.status === 'For Approval' || c.status === 'For Assessment';
    return c.status === 'Approved';
  }).slice(0, 4);

  const body = `
    <div class="space-y-5 animate-in">
      <div class="hero-banner-gradient rounded-2xl p-6 text-white relative overflow-hidden shadow-md">
        <svg class="absolute right-0 top-0 h-full w-1/2 opacity-15 pointer-events-none" viewBox="0 0 400 160" fill="none" preserveAspectRatio="none">
          <path d="M50 160 C 140 60, 260 150, 400 20 L 400 160 Z" fill="#5EEAD4"/>
        </svg>
        <div class="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight">Good morning, ${escapeHtml(firstName)}</h2>
            <p class="text-xs sm:text-sm text-blue-100/85 mt-1">Monday–Thursday Walk-In Operations • 29 Barangays Connected</p>
            <div class="flex flex-wrap items-center gap-2 mt-3">
              <span class="px-2.5 py-0.5 rounded-full bg-white/15 border border-white/15 text-[11px] font-semibold">Peak Queue Day</span>
              <span class="px-2.5 py-0.5 rounded-full bg-white/15 border border-white/15 text-[11px] font-semibold">RA 10173 Protected</span>
            </div>
          </div>
          <div class="glass-card rounded-xl px-5 py-3 text-right shrink-0">
            <div class="text-base sm:text-lg font-extrabold text-white tabular-nums">Avg Lookup: 3.8 sec</div>
            <div class="text-[11px] text-teal-200/90">vs 2–3 hrs manual</div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <button onclick="navigate('visitor')" class="card-surface p-4 text-left hover:border-blue-300 hover:shadow-md transition group">
          <div class="flex items-center justify-between mb-2">
            <div class="flex items-center gap-2">
              <span class="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center"><svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/></svg></span>
              <span class="text-xs font-semibold text-slate-600">Walk-Ins Today</span>
            </div>
            <span class="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10.5px] font-bold">+14%</span>
          </div>
          <div class="flex items-end justify-between">
            <div class="text-2xl font-extrabold text-slate-900 tabular-nums">${state.kpis.walkInsToday}</div>
            ${renderSparkline('#2563EB', [30, 42, 38, 52, 46, 62])}
          </div>
        </button>

        <button onclick="navigate('assistance',{assistFilter:'Assess'})" class="card-surface p-4 text-left hover:border-teal-300 hover:shadow-md transition group">
          <div class="flex items-center justify-between mb-2">
            <div class="flex items-center gap-2">
              <span class="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center"><svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/></svg></span>
              <span class="text-xs font-semibold text-slate-600">For Assessment</span>
            </div>
            <span class="px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 text-[10.5px] font-bold">4 urgent</span>
          </div>
          <div class="flex items-end justify-between">
            <div class="text-2xl font-extrabold text-slate-900 tabular-nums">${state.kpis.forAssessment}</div>
            ${renderSparkline('#0D9488', [8, 15, 11, 18, 12, 14])}
          </div>
        </button>

        <button onclick="navigate('assistance',{assistFilter:'Approval'})" class="card-surface p-4 text-left hover:border-amber-300 hover:shadow-md transition group">
          <div class="flex items-center justify-between mb-2">
            <div class="flex items-center gap-2">
              <span class="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center"><svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/></svg></span>
              <span class="text-xs font-semibold text-slate-600">For Approval</span>
            </div>
            <span class="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10.5px] font-bold">Head Queue</span>
          </div>
          <div class="flex items-end justify-between">
            <div class="text-2xl font-extrabold text-slate-900 tabular-nums">${state.kpis.forApproval}</div>
            ${renderSparkline('#D97706', [5, 8, 6, 12, 9, 7])}
          </div>
        </button>

        <button onclick="navigate('reports')" class="card-surface p-4 text-left hover:border-emerald-300 hover:shadow-md transition group">
          <div class="flex items-center justify-between mb-2">
            <div class="flex items-center gap-2">
              <span class="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center"><svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg></span>
              <span class="text-xs font-semibold text-slate-600">Approved Dec</span>
            </div>
            <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10.5px] font-bold">+22%</span>
          </div>
          <div class="flex items-end justify-between">
            <div class="text-2xl font-extrabold text-slate-900 tabular-nums">${state.kpis.approvedDec}</div>
            ${renderSparkline('#16A34A', [18, 22, 20, 28, 30, 38])}
          </div>
        </button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="lg:col-span-7 xl:col-span-8 card-surface p-5">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-[15px] font-bold text-slate-900">Walk-In &amp; Assistance Volume</h3>
            <div class="inline-flex p-0.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-semibold">
              <button onclick="state.dashboardVolumeMode='week';state.hoveredBarIndex=0;render();" class="px-3 py-1 rounded-md transition ${state.dashboardVolumeMode === 'week' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}">This Week</button>
              <button onclick="state.dashboardVolumeMode='month';state.hoveredBarIndex=3;render();" class="px-3 py-1 rounded-md transition ${state.dashboardVolumeMode === 'month' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}">Month</button>
            </div>
          </div>
          <div id="volume-chart-wrap" class="w-full overflow-x-auto">
            ${buildVolumeChartSvg()}
          </div>
        </div>

        <div class="lg:col-span-5 xl:col-span-4 card-surface p-5 flex flex-col justify-between">
          <h3 class="text-[15px] font-bold text-slate-900 mb-2">Requests by Sector</h3>
          <div class="flex items-center justify-center my-2">
            <svg viewBox="0 0 140 140" class="w-36 h-36">
              <circle cx="70" cy="70" r="50" fill="none" stroke="#E2E8F0" stroke-width="16"/>
              <circle cx="70" cy="70" r="50" fill="none" stroke="#2563EB" stroke-width="16" stroke-dasharray="110 314" stroke-dashoffset="0" transform="rotate(-90 70 70)"/>
              <circle cx="70" cy="70" r="50" fill="none" stroke="#7C3AED" stroke-width="16" stroke-dasharray="82 314" stroke-dashoffset="-110" transform="rotate(-90 70 70)"/>
              <circle cx="70" cy="70" r="50" fill="none" stroke="#0D9488" stroke-width="16" stroke-dasharray="72 314" stroke-dashoffset="-192" transform="rotate(-90 70 70)"/>
              <circle cx="70" cy="70" r="50" fill="none" stroke="#D97706" stroke-width="16" stroke-dasharray="50 314" stroke-dashoffset="-264" transform="rotate(-90 70 70)"/>
              <text x="70" y="68" text-anchor="middle" font-size="20" font-weight="800" fill="#0F2544">120</text>
              <text x="70" y="84" text-anchor="middle" font-size="10" font-weight="500" fill="#64748B">Total Dec</text>
            </svg>
          </div>
          <div class="space-y-2.5 text-xs">
            ${[
              { n: 'Senior Citizens', p: 35, c: '#2563EB' },
              { n: 'Women & Children', p: 26, c: '#7C3AED' },
              { n: 'PWD', p: 23, c: '#0D9488' },
              { n: 'Solo Parents', p: 16, c: '#D97706' }
            ].map(item => `
              <div class="flex items-center gap-2.5">
                <span class="w-2 h-2 rounded-full shrink-0" style="background:${item.c}"></span>
                <span class="flex-1 text-slate-600 font-medium">${item.n}</span>
                <div class="w-16 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <div class="h-full rounded-full" style="width:${item.p}%;background:${item.c}"></div>
                </div>
                <span class="w-8 text-right font-bold text-slate-800 tabular-nums">${item.p}%</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="lg:col-span-8 card-surface overflow-hidden">
          <div class="px-5 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <h3 class="text-[15px] font-bold text-slate-900">Recent Assistance Requests</h3>
            <div class="inline-flex p-0.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-semibold">
              ${['All', 'Pending', 'Approved'].map(f => `
                <button onclick="state.dashboardRecentFilter='${f}';render();" class="px-3 py-1 rounded-md transition ${state.dashboardRecentFilter === f ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}">${f}</button>
              `).join('')}
            </div>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <tbody class="divide-y divide-slate-100 text-[13.5px]">
                ${recentList.map(c => `
                  <tr onclick="navigate('assistance',{caseId:'${c.id}'})" class="hover:bg-blue-50/40 cursor-pointer transition">
                    <td class="px-5 py-3 flex items-center gap-3 whitespace-nowrap">
                      ${getAvatar(c.initials, 'w-8 h-8 text-[11px]')}
                      <span class="font-semibold text-slate-800">${escapeHtml(c.clientName)}</span>
                      <span class="text-xs text-slate-400">• ${c.clientId}</span>
                    </td>
                    <td class="px-3 py-3 whitespace-nowrap"><span class="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-xs font-medium">${escapeHtml(c.barangay)}</span></td>
                    <td class="px-3 py-3 text-slate-700 whitespace-nowrap">${escapeHtml(c.type)}</td>
                    <td class="px-3 py-3 whitespace-nowrap">${getStatusPill(c.status)}</td>
                    <td class="px-5 py-3 text-right text-xs text-slate-400 whitespace-nowrap">${escapeHtml(c.time)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <button onclick="navigate('backup')" class="lg:col-span-4 dark-health-card rounded-[14px] p-5 text-white text-left shadow-md hover:shadow-xl transition flex flex-col justify-between">
          <div class="flex items-center justify-between mb-3">
            <h3 class="text-[15px] font-bold">System Health &amp; Privacy</h3>
            <span class="text-teal-300 text-xs font-semibold">View →</span>
          </div>
          <div class="flex items-center gap-5 my-2">
            <svg viewBox="0 0 90 90" class="w-24 h-24 shrink-0">
              <circle cx="45" cy="45" r="36" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="9"/>
              <circle cx="45" cy="45" r="36" fill="none" stroke="#14B8A6" stroke-width="9" stroke-linecap="round"
                stroke-dasharray="226" stroke-dashoffset="${226 - (226 * state.kpis.driveUsedPct) / 100}" transform="rotate(-90 45 45)"/>
              <text x="45" y="43" text-anchor="middle" font-size="16" font-weight="800" fill="#FFFFFF">${state.kpis.driveUsedPct}%</text>
              <text x="45" y="57" text-anchor="middle" font-size="9" fill="#94A3B8">Storage</text>
            </svg>
            <div class="space-y-2.5">
              <div class="text-xs text-blue-100/90">Last Backup: <strong class="text-white">Today 6:00 PM</strong></div>
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[11px] font-semibold">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                RA 10173 Encrypted
              </span>
              <div class="text-[11px] text-slate-300">Local LAN + Free LGU Drive Sync</div>
            </div>
          </div>
        </button>
      </div>
    </div>
  `;

  return renderShell('Dashboard', 'Overview • Dec 12, 2026', `
    <button onclick="navigate('intake')" class="h-9 px-3.5 rounded-lg btn-primary-gradient text-white text-xs font-semibold flex items-center gap-1.5 transition">
      <span>+</span> New Intake
    </button>
  `, body);
}

// =========================================================================
// S-03: CLIENT MASTER LIST & DAILY VISITOR LOGBOOK (Figure 30)
// =========================================================================
function renderClientsScreen() {
  const q = state.clientSearch.toLowerCase();
  const filteredClients = state.clients.filter(c => {
    const matchQ = !q || c.name.toLowerCase().includes(q) || c.id.toLowerCase().includes(q) || c.barangay.toLowerCase().includes(q) || c.mobile.includes(q);
    const matchB = state.clientBarangayFilter === 'All' || c.barangay === state.clientBarangayFilter;
    const matchS = state.clientSectorFilter === 'All' || c.sector === state.clientSectorFilter;
    return matchQ && matchB && matchS;
  });

  const body = `
    <div class="space-y-5 animate-in">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div class="card-surface p-4 flex items-center gap-3.5">
          <div class="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
          </div>
          <div>
            <div class="text-xs text-civic-muted font-medium">Total Registered Clients</div>
            <div class="text-2xl font-extrabold text-slate-900 tabular-nums">${state.kpis.totalRegistered.toLocaleString()}</div>
            <span class="inline-block mt-0.5 px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold">+38 this month</span>
          </div>
        </div>
        <div class="card-surface p-4 flex items-center gap-3.5">
          <div class="w-11 h-11 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/></svg>
          </div>
          <div>
            <div class="text-xs text-civic-muted font-medium">Daily Walk-In Logbook</div>
            <div class="text-2xl font-extrabold text-slate-900 tabular-nums">${state.kpis.walkInsToday}</div>
            <span class="inline-block mt-0.5 px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 text-[10px] font-bold">Mon Peak</span>
          </div>
        </div>
        <div class="card-surface p-4 flex items-center gap-3.5">
          <div class="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><path d="M12 9v4m0 4h.01"/></svg>
          </div>
          <div>
            <div class="text-xs text-civic-muted font-medium">Potential Duplicates</div>
            <div class="text-2xl font-extrabold text-slate-900 tabular-nums">${state.duplicateDismissed ? 0 : 1}</div>
            <span class="inline-block mt-0.5 px-2 py-0.5 rounded-full ${state.duplicateDismissed ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'} text-[10px] font-bold">${state.duplicateDismissed ? 'All clear' : 'Review needed'}</span>
          </div>
        </div>
      </div>

      <div class="border-b border-slate-200 flex items-center gap-6 text-sm font-semibold">
        <button onclick="state.clientsTab='master';render();" class="pb-3 border-b-2 transition ${state.clientsTab === 'master' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-800'}">
          Client Master List (${state.kpis.totalRegistered.toLocaleString()})
        </button>
        <button onclick="state.clientsTab='visitor';render();" class="pb-3 border-b-2 transition ${state.clientsTab === 'visitor' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-800'}">
          Daily Visitor Logbook (${state.kpis.walkInsToday})
        </button>
      </div>

      ${state.clientsTab === 'master' ? `
        <div class="card-surface p-3.5 flex flex-wrap items-center gap-3">
          <div class="relative flex-1 min-w-[220px]">
            <svg class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            <input id="client-search-input" type="text" value="${escapeHtml(state.clientSearch)}" oninput="state.clientSearch=this.value;render('client-search-input');"
              placeholder="Search name, ID, barangay, or phone..." class="w-full h-10 pl-9 pr-3 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-blue-600" />
          </div>
          <select onchange="state.clientBarangayFilter=this.value;render();" class="h-10 px-3 text-sm rounded-lg border border-slate-300 bg-white text-slate-700">
            <option value="All">All 29 Barangays</option>
            ${BARANGAYS.map(b => `<option value="${b}" ${state.clientBarangayFilter === b ? 'selected' : ''}>${b}</option>`).join('')}
          </select>
          <select onchange="state.clientSectorFilter=this.value;render();" class="h-10 px-3 text-sm rounded-lg border border-slate-300 bg-white text-slate-700">
            <option value="All">All Sectors</option>
            ${SECTORS.map(sec => `<option value="${sec}" ${state.clientSectorFilter === sec ? 'selected' : ''}>${sec}</option>`).join('')}
          </select>
          <button onclick="exportClientsCSV()" class="h-10 px-4 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 inline-flex items-center gap-2">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
            Export List
          </button>
        </div>

        ${!state.duplicateDismissed ? `
          <div class="rounded-xl bg-[#FFFBEB] border border-amber-200 border-l-4 border-l-amber-500 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="flex items-start gap-3">
              <svg class="w-5 h-5 text-amber-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><path d="M12 9v4m0 4h.01"/></svg>
              <div>
                <div class="text-sm font-bold text-amber-900">Duplicate Record Detected</div>
                <div class="text-xs text-amber-800/90 mt-0.5">Possible match: Juan Dela Cruz (Born Apr 12, 1962 • Brgy. Poblacion)</div>
              </div>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <button onclick="state.duplicateDismissed=true;saveState();render();showToast('Duplicate alert dismissed.','info');" class="px-3.5 py-2 rounded-lg bg-white border border-amber-300 text-xs font-semibold text-amber-900 hover:bg-amber-50">Dismiss</button>
              <button onclick="openClientProfileModal('CL-00102')" class="px-3.5 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shadow-sm">View Existing Profile</button>
            </div>
          </div>
        ` : ''}

        <div class="card-surface overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  <th class="px-5 py-3">Client</th>
                  <th class="px-4 py-3">Barangay</th>
                  <th class="px-4 py-3">Sector</th>
                  <th class="px-4 py-3">Last Assistance</th>
                  <th class="px-4 py-3">Visits</th>
                  <th class="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 text-[13.5px]">
                ${filteredClients.length ? filteredClients.map(c => `
                  <tr class="hover:bg-slate-50/80 transition">
                    <td class="px-5 py-3.5 flex items-center gap-3 whitespace-nowrap">
                      ${getAvatar(c.initials, 'w-9 h-9 text-xs')}
                      <div>
                        <div class="font-semibold text-slate-900">${escapeHtml(c.name)}</div>
                        <div class="text-[11px] text-slate-400">${c.id}</div>
                      </div>
                    </td>
                    <td class="px-4 py-3.5 text-slate-600 whitespace-nowrap">
                      <span class="inline-flex items-center gap-1">
                        <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                        ${escapeHtml(c.barangay)}
                      </span>
                    </td>
                    <td class="px-4 py-3.5 whitespace-nowrap">${getSectorPill(c.sector)}</td>
                    <td class="px-4 py-3.5 whitespace-nowrap">
                      <span class="px-2.5 py-0.5 rounded-full text-[11px] font-medium ${c.lastAssistance === 'No Prior Record' ? 'bg-slate-100 text-slate-500' : 'bg-blue-50 text-blue-700'}">${escapeHtml(c.lastAssistance)}</span>
                    </td>
                    <td class="px-4 py-3.5 text-xs font-semibold text-slate-600 tabular-nums whitespace-nowrap">${c.visits} ${c.visits === 1 ? 'visit' : 'visits'}</td>
                    <td class="px-5 py-3.5 text-right whitespace-nowrap">
                      <button onclick="openClientProfileModal('${c.id}')" class="px-3.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:border-blue-500 hover:text-blue-600 text-xs font-semibold text-slate-700 transition">View</button>
                    </td>
                  </tr>
                `).join('') : `
                  <tr><td colspan="6" class="px-5 py-8 text-center text-xs text-slate-400">No matching client records found.</td></tr>
                `}
              </tbody>
            </table>
          </div>
          <div class="px-5 py-3 bg-slate-50/70 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
            <span>Showing 1–${filteredClients.length} of ${state.kpis.totalRegistered.toLocaleString()} clients</span>
            <div class="flex items-center gap-1">
              <span class="px-2.5 py-1 rounded-md border border-slate-200 bg-white text-slate-400">&lt;</span>
              <span class="px-2.5 py-1 rounded-md bg-blue-600 text-white font-semibold">1</span>
              <span class="px-2.5 py-1 rounded-md border border-slate-200 bg-white text-slate-600">2</span>
              <span class="px-2.5 py-1 rounded-md border border-slate-200 bg-white text-slate-600">3</span>
              <span class="px-1.5">...</span>
              <span class="px-2.5 py-1 rounded-md border border-slate-200 bg-white text-slate-600">371</span>
              <span class="px-2.5 py-1 rounded-md border border-slate-200 bg-white text-slate-600">&gt;</span>
            </div>
          </div>
        </div>
      ` : `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div class="lg:col-span-4 card-surface p-5 h-fit">
            <h3 class="text-[15px] font-bold text-slate-900 mb-1">Log Walk-In Visitor</h3>
            <p class="text-xs text-civic-muted mb-4">Record daily walk-in traffic at the Information Desk.</p>
            <form onsubmit="handleAddVisitor(event)" class="space-y-3">
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Visitor Full Name *</label>
                <input id="vis-name" required placeholder="e.g., Ramon Castillo" class="w-full h-10 px-3 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-blue-600"/>
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Barangay *</label>
                <select id="vis-brgy" class="w-full h-10 px-3 text-sm rounded-lg border border-slate-300 bg-white">
                  ${BARANGAYS.map(b => `<option ${b === 'Poblacion' ? 'selected' : ''}>${b}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Purpose of Visit *</label>
                <input id="vis-purpose" required placeholder="e.g., AICS Medical Assistance" class="w-full h-10 px-3 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-blue-600"/>
              </div>
              <button type="submit" class="w-full h-10 rounded-lg btn-primary-gradient text-white text-xs font-semibold">+ Log Walk-In Visitor</button>
            </form>
          </div>
          <div class="lg:col-span-8 card-surface overflow-hidden">
            <div class="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
              <h3 class="text-[15px] font-bold text-slate-900">Today's Walk-In Logbook (Dec 12, 2026)</h3>
              <span class="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-bold tabular-nums">${state.visitors.length} logged</span>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    <th class="px-5 py-3">Log ID</th>
                    <th class="px-4 py-3">Time</th>
                    <th class="px-4 py-3">Visitor Name</th>
                    <th class="px-4 py-3">Barangay</th>
                    <th class="px-4 py-3">Purpose</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 text-[13.5px]">
                  ${state.visitors.map(v => `
                    <tr class="hover:bg-slate-50">
                      <td class="px-5 py-3 font-mono text-xs text-slate-500">${v.id}</td>
                      <td class="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">${escapeHtml(v.time)}</td>
                      <td class="px-4 py-3 font-semibold text-slate-800 whitespace-nowrap">${escapeHtml(v.name)}</td>
                      <td class="px-4 py-3 text-slate-600 whitespace-nowrap">${escapeHtml(v.barangay)}</td>
                      <td class="px-4 py-3 text-slate-600">${escapeHtml(v.purpose)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `}
    </div>`;

  return renderShell('Client Master List & Visitor Logbook', 'Clients • 29 Barangays', `
    <button onclick="openNewClientModal()" class="h-9 px-3.5 rounded-lg btn-primary-gradient text-white text-xs font-semibold flex items-center gap-1.5">
      <span>+</span> New Client
    </button>
  `, body);
}

// =========================================================================
// S-04: DIGITAL INTAKE (GIS) & DOCUMENT UPLOAD (Figure 31)
// =========================================================================
function renderIntakeScreen() {
  const client = state.clients.find(c => c.id === state.selectedIntakeClientId) || state.clients[0];
  const filesCount = state.intakeFiles.length;
  const pct = Math.min(100, Math.round((filesCount / 3) * 100));

  const body = `
    <div class="space-y-5 pb-20 animate-in">
      <div class="card-surface px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <span class="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center text-sm font-bold shadow-sm">✓</span>
          <div>
            <div class="text-xs font-bold text-slate-900">1. Client Linked</div>
            <div class="text-[11px] text-slate-500">${escapeHtml(client.name)} • ${client.id}</div>
          </div>
        </div>
        <div class="hidden md:block flex-1 h-1 mx-4 rounded-full bg-gradient-to-r from-teal-500 to-blue-600"></div>
        <div class="flex items-center gap-3">
          <span class="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold shadow-md shadow-blue-500/30">2</span>
          <div>
            <div class="text-xs font-bold text-blue-700">2. GIS Details</div>
            <div class="text-[11px] text-slate-500">In Progress</div>
          </div>
        </div>
        <div class="hidden md:block flex-1 h-px border-t-2 border-dashed border-slate-300 mx-4"></div>
        <div class="flex items-center gap-3">
          <span class="w-8 h-8 rounded-full border-2 border-blue-500 text-blue-600 flex items-center justify-center text-sm font-bold">3</span>
          <div>
            <div class="text-xs font-bold text-slate-900">3. Scanned Requirements</div>
            <div class="text-[11px] text-teal-600 font-semibold">${filesCount} Verified</div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="lg:col-span-7 card-surface p-5 sm:p-6 space-y-5">
          <div class="rounded-xl bg-civic-ice border border-blue-200/80 p-3.5 flex items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              ${getAvatar(client.initials, 'w-11 h-11 text-sm')}
              <div class="min-w-0">
                <div class="text-sm font-bold text-slate-900 truncate">${escapeHtml(client.name)}</div>
                <div class="text-[11.5px] text-slate-600 truncate">${client.id} • Born ${escapeHtml(client.dobLabel)}</div>
                <div class="flex items-center gap-1.5 mt-1">
                  <span class="px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-semibold">Brgy. ${escapeHtml(client.barangay)}</span>
                  <span class="px-2 py-0.5 rounded bg-blue-100 text-blue-800 text-[10px] font-semibold">${escapeHtml(client.sector)}</span>
                </div>
              </div>
            </div>
            <button onclick="openClientPickerModal()" class="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shrink-0">Change</button>
          </div>

          <div>
            <h3 class="text-[15px] font-bold text-slate-900 mb-3.5">General Intake Sheet Details</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Household Size</label>
                <input value="${escapeHtml(state.intakeForm.householdSize)}" oninput="state.intakeForm.householdSize=this.value;saveState();" class="w-full h-10 px-3 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-blue-600"/>
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Monthly Income</label>
                <input value="${escapeHtml(state.intakeForm.monthlyIncome)}" oninput="state.intakeForm.monthlyIncome=this.value;saveState();" class="w-full h-10 px-3 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-blue-600"/>
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Barangay</label>
                <select onchange="state.intakeForm.barangay=this.value;saveState();" class="w-full h-10 px-3 text-sm rounded-lg border border-slate-300 bg-white">
                  ${BARANGAYS.map(b => `<option ${state.intakeForm.barangay === b ? 'selected' : ''}>${b}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Mobile No.</label>
                <input id="intake-mobile" value="${escapeHtml(state.intakeForm.mobile)}" oninput="state.intakeForm.mobile=this.value;saveState();" class="w-full h-10 px-3 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-blue-600"/>
                <div id="intake-mobile-err" class="hidden text-[11px] text-red-600 mt-1">Enter a valid 11-digit mobile number (09XXXXXXXXX).</div>
              </div>
            </div>
          </div>

          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Intake Notes</label>
            <textarea rows="3" oninput="state.intakeForm.notes=this.value;saveState();" class="w-full p-3 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-blue-600">${escapeHtml(state.intakeForm.notes)}</textarea>
          </div>

          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-2">Assistance Type</label>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              ${[
                { name: 'AICS Medical', desc: 'Bills & meds', icon: '🏥' },
                { name: 'Financial Assistance', desc: 'Crisis aid', icon: '💼' },
                { name: 'Assistive Device', desc: 'Mobility aid', icon: '♿' }
              ].map(t => {
                const active = state.intakeForm.assistanceType === t.name;
                return `
                  <button type="button" onclick="state.intakeForm.assistanceType='${t.name}';saveState();render();"
                    class="p-3 rounded-xl border text-left flex items-center gap-2.5 transition ${active ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600/30' : 'border-slate-200 hover:bg-slate-50'}">
                    <span class="text-xl">${t.icon}</span>
                    <div class="min-w-0 flex-1">
                      <div class="text-xs font-bold text-slate-900 truncate">${t.name}</div>
                      <div class="text-[10.5px] text-slate-500">${t.desc}</div>
                    </div>
                    ${active ? '<span class="w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] flex items-center justify-center shrink-0">✓</span>' : ''}
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        </div>

        <div class="lg:col-span-5 card-surface p-5 sm:p-6 flex flex-col">
          <div class="flex items-center justify-between mb-2">
            <h3 class="text-[15px] font-bold text-slate-900">Scanned Requirements (${filesCount}/3)</h3>
            <span class="px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 text-[11px] font-bold">${pct}% Ready</span>
          </div>
          <div class="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden mb-4">
            <div class="h-full bg-teal-600 rounded-full transition-all" style="width:${pct}%"></div>
          </div>

          <label class="cursor-pointer rounded-xl border-2 border-dashed border-blue-300 bg-blue-50/40 hover:bg-blue-50 p-6 text-center transition mb-4 block">
            <input type="file" accept=".pdf,.jpg,.jpeg,.png" onchange="handleScanUpload(event)" class="hidden"/>
            <svg class="w-8 h-8 text-slate-500 mx-auto mb-2" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>
            <div class="text-xs font-semibold text-slate-700">Drag &amp; drop scans or <span class="text-blue-600 underline">browse</span></div>
            <div class="text-[11px] text-slate-400 mt-1">PDF, JPG, PNG • Max 5 MB each</div>
          </label>
          <div id="upload-err" class="hidden mb-3 text-xs text-red-600 font-medium bg-red-50 border border-red-200 rounded-lg p-2.5"></div>

          <div class="space-y-2.5 flex-1">
            ${state.intakeFiles.map(f => `
              <div class="p-2.5 rounded-xl border border-slate-200 bg-white flex items-center gap-3 hover:border-slate-300 transition">
                <div class="w-14 h-10 shrink-0">${f.type === 'id' ? SCAN_THUMB_SVG.id() : SCAN_THUMB_SVG.pdf(f.name)}</div>
                <div class="min-w-0 flex-1">
                  <div class="text-xs font-semibold text-slate-900 truncate">${escapeHtml(f.name)}</div>
                  <div class="text-[11px] text-slate-400">${escapeHtml(f.size)}</div>
                </div>
                ${getStatusPill('Validated')}
                <button onclick="openIntakeScanPreview('${f.id}')" title="Preview" class="p-1 text-slate-400 hover:text-blue-600">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                </button>
                <button onclick="removeIntakeFile('${f.id}')" title="Remove" class="p-1 text-slate-400 hover:text-red-600 text-xs">✕</button>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="fixed bottom-0 left-0 lg:left-[232px] right-0 bg-white/95 backdrop-blur border-t border-slate-200 px-6 py-3 flex flex-wrap items-center justify-between gap-3 z-20">
        <div class="flex items-center gap-2 text-xs font-semibold text-emerald-700">
          <span class="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[11px]">✓</span>
          All required GIS fields &amp; scans ready
        </div>
        <div class="flex items-center gap-2.5">
          <button onclick="navigate('dashboard')" class="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100">Cancel</button>
          <button onclick="saveIntakeDraft()" class="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700">Save Draft</button>
          <button onclick="submitIntakeRecord()" class="px-5 py-2 rounded-lg btn-primary-gradient text-white text-xs font-semibold">Save Intake Record →</button>
        </div>
      </div>
    </div>`;

  return renderShell('Digital Intake (GIS)', `New Case • GIS-2026-089 • Draft Saved ${state.lastDraftSaved}`, `
    <button onclick="navigate('intake')" class="h-9 px-3.5 rounded-lg btn-primary-gradient text-white text-xs font-semibold">+ New Intake</button>
  `, body);
}

// =========================================================================
// S-05: ASSISTANCE APPROVAL QUEUE (Figure 32)
// =========================================================================
function renderAssistanceScreen() {
  const user = getCurrentUser();
  const filtered = state.cases.filter(c => {
    if (state.assistFilter === 'All') return true;
    if (state.assistFilter === 'Approval') return c.status === 'For Approval';
    return c.status === 'For Assessment';
  });
  const sel = state.cases.find(c => c.id === state.selectedCaseId) || filtered[0] || state.cases[0];

  const body = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 animate-in">
      <div class="lg:col-span-4 card-surface p-4 space-y-3 h-fit">
        <div class="flex items-center justify-between px-1">
          <h3 class="text-[15px] font-bold text-slate-900">Pending Review (${state.kpis.forApproval})</h3>
        </div>
        <div class="grid grid-cols-3 gap-1 p-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-semibold">
          ${[
            { k: 'All', l: `All (${state.cases.length})` },
            { k: 'Approval', l: `Approval (${state.cases.filter(c => c.status === 'For Approval').length})` },
            { k: 'Assess', l: `Assess (${state.cases.filter(c => c.status === 'For Assessment').length})` }
          ].map(t => `
            <button onclick="state.assistFilter='${t.k}';render();" class="py-1.5 rounded-md transition ${state.assistFilter === t.k ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}">${t.l}</button>
          `).join('')}
        </div>
        <div class="space-y-2.5 max-h-[600px] overflow-y-auto pr-1">
          ${filtered.map(c => {
            const active = sel && c.id === sel.id;
            return `
              <button onclick="state.selectedCaseId='${c.id}';render();"
                class="w-full p-3.5 rounded-xl border text-left transition ${active ? 'bg-civic-ice border-blue-500 border-l-4 border-l-blue-600 shadow-sm' : 'bg-white border-slate-200 hover:bg-slate-50'}">
                <div class="flex items-center justify-between gap-2 mb-1.5">
                  <span class="text-xs font-bold text-slate-900">${c.id}</span>
                  ${getStatusPill(c.status)}
                </div>
                <div class="flex items-center gap-2.5">
                  ${getAvatar(c.initials, 'w-8 h-8 text-[11px]')}
                  <div class="min-w-0">
                    <div class="text-xs font-bold text-slate-900 truncate">${escapeHtml(c.clientName)}</div>
                    <div class="text-[11px] text-slate-500 truncate">${escapeHtml(c.barangay)} • ${escapeHtml(c.type)} • ${c.scansCount} scans</div>
                  </div>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <div class="lg:col-span-8 card-surface p-5 sm:p-6 space-y-5">
        ${sel ? `
          <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div class="flex items-center gap-3.5">
              ${getAvatar(sel.initials, 'w-12 h-12 text-sm')}
              <div>
                <h2 class="text-lg font-extrabold text-slate-900">Case ${sel.id}</h2>
                <div class="text-xs text-slate-500">${escapeHtml(sel.clientName)} • ${escapeHtml(sel.sector)} • ${sel.clientId}</div>
              </div>
            </div>
            ${getStatusPill(sel.status)}
          </div>

          <div class="py-2 flex items-center justify-between gap-2 text-center">
            ${['Intake Done', 'SW Assessed', 'Focal Reviewed', 'Head Decision'].map((lbl, idx) => {
              const step = idx + 1;
              const done = sel.status === 'Approved' || step < sel.stage;
              const curr = sel.status !== 'Approved' && step === sel.stage;
              return `
                <div class="flex-1 flex flex-col items-center relative">
                  ${idx > 0 ? `<div class="absolute top-3.5 -left-1/2 w-full h-0.5 ${done || curr ? 'bg-blue-500' : 'bg-slate-200'}"></div>` : ''}
                  <span class="relative z-10 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${done ? 'bg-teal-600 text-white' : curr ? 'bg-white border-2 border-blue-600 text-blue-600' : 'bg-slate-100 text-slate-400'}">${done ? '✓' : (curr ? '●' : step)}</span>
                  <span class="text-[10.5px] font-semibold mt-1.5 ${curr ? 'text-blue-700' : 'text-slate-600'}">${lbl}</span>
                </div>`;
            }).join('')}
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
            <div><span class="text-slate-400 block mb-0.5">Barangay / Type</span><strong class="text-slate-900">${escapeHtml(sel.barangay)} • ${escapeHtml(sel.type)}</strong></div>
            <div><span class="text-slate-400 block mb-0.5">Assessed By</span><strong class="text-slate-900">${escapeHtml(sel.assessedBy)}</strong></div>
            <div><span class="text-slate-400 block mb-0.5">Focal Reviewer</span><strong class="text-slate-900">${escapeHtml(sel.focalReviewer)}</strong></div>
          </div>

          <div>
            <h4 class="text-xs font-bold text-slate-800 mb-2.5">Attached Proofs (${sel.proofs.length} Validated)</h4>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
              ${sel.proofs.map(p => `
                <button onclick="openCaseProofPreview('${sel.id}','${p.id}')" class="p-2 rounded-xl border border-slate-200 bg-white hover:border-blue-500 text-left transition group">
                  <div class="aspect-[80/56] mb-1.5 relative">${p.type === 'id' ? SCAN_THUMB_SVG.id() : SCAN_THUMB_SVG.pdf(p.name)}</div>
                  <div class="flex items-center justify-between gap-1">
                    <span class="text-[10.5px] font-semibold text-slate-700 truncate">${escapeHtml(p.name)}</span>
                    <span class="text-emerald-600 text-xs shrink-0">✓</span>
                  </div>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="rounded-xl bg-civic-ice border border-blue-200 border-l-4 border-l-blue-600 p-4">
            <div class="text-xs font-bold text-blue-800 mb-1">Social Worker Assessment Notes</div>
            <div class="text-xs text-slate-700">${escapeHtml(sel.notes)}</div>
          </div>

          <div>
            <label for="case-remarks" class="block text-xs font-bold text-slate-800 mb-1.5">MSWDO Head Approval Remarks</label>
            <textarea id="case-remarks" rows="3" placeholder="Add decision notes or reason if returning/rejecting..."
              class="w-full p-3 text-sm rounded-xl border border-slate-300 focus:outline-none focus:border-blue-600">${escapeHtml(sel.remarks || '')}</textarea>
            <div id="case-remarks-err" class="hidden text-xs text-red-600 font-medium mt-1">Remarks are required when returning or rejecting a request.</div>
          </div>

          ${user.roleKey === 'desk' ? `
            <div class="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
              🔒 RBAC Restriction: Information Desk Staff cannot approve, return, or reject assistance requests.
            </div>
          ` : `
            <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
              <div class="text-[11px] text-slate-500 flex items-center gap-1.5">
                <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                Auto-logged to AUDIT_LOGS (RA 10173)
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <button onclick="decideCase('${sel.id}','Returned')" class="px-4 py-2 rounded-lg border border-amber-400 bg-white hover:bg-amber-50 text-amber-700 text-xs font-semibold">Return for Correction</button>
                <button onclick="decideCase('${sel.id}','Rejected')" class="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold">Reject</button>
                <button onclick="decideCase('${sel.id}','Approved')" class="px-4 py-2 rounded-lg btn-success-gradient text-white text-xs font-semibold inline-flex items-center gap-1.5">✓ Approve Request</button>
              </div>
            </div>
          `}
        ` : '<p class="text-sm text-slate-500">Select a case from the queue.</p>'}
      </div>
    </div>`;

  return renderShell('Assistance Approval Queue', 'Assistance • Pending Decisions • Dec 12, 2026', '', body);
}

// =========================================================================
// S-06: REPORTS & MONTHLY ITCR (Figure 33)
// =========================================================================
function renderReportsScreen() {
  const rows = getITCRRows();
  const totalW = rows.reduce((s, r) => s + r.walkIns, 0);
  const totalA = rows.reduce((s, r) => s + r.approved, 0);
  const totalR = rows.reduce((s, r) => s + r.rejected, 0);
  const totalP = rows.reduce((s, r) => s + r.pending, 0);
  const rate = totalW ? ((totalA / totalW) * 100).toFixed(1) : '0.0';
  const decidedPct = totalW ? (((totalA + totalR) / totalW) * 100).toFixed(1) : '0.0';
  const maxA = Math.max(...rows.map(r => r.approved), 1);

  const circum = 314.16;
  const arcA = (totalA / (totalW || 1)) * circum;
  const arcP = (totalP / (totalW || 1)) * circum;
  const arcR = (totalR / (totalW || 1)) * circum;
  const periodBadge = state.reportPeriod === 'December 2026' ? 'Dec 1–12' : state.reportPeriod === 'November 2026' ? 'Nov 1–30' : 'Oct 1–31';

  const body = `
    <div class="space-y-5 animate-in">
      <div class="card-surface p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap items-center gap-2.5">
          <select onchange="state.reportPeriod=this.value;render();" class="h-9 px-3 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-700">
            <option ${state.reportPeriod === 'December 2026' ? 'selected' : ''}>December 2026</option>
            <option ${state.reportPeriod === 'November 2026' ? 'selected' : ''}>November 2026</option>
            <option ${state.reportPeriod === 'October 2026' ? 'selected' : ''}>October 2026</option>
          </select>
          <select onchange="state.reportSector=this.value;render();" class="h-9 px-3 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-700">
            <option value="All">All Sectors</option>
            ${SECTORS.map(s => `<option value="${s}" ${state.reportSector === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
          <select onchange="state.reportBarangay=this.value;render();" class="h-9 px-3 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-700">
            <option value="All">All 29 Barangays</option>
            ${BARANGAYS.map(b => `<option value="${b}" ${state.reportBarangay === b ? 'selected' : ''}>${b}</option>`).join('')}
          </select>
        </div>
        <div class="flex items-center gap-2">
          <button onclick="openPrintReportModal()" class="h-9 px-3.5 rounded-lg border border-red-300 bg-white hover:bg-red-50 text-red-600 text-xs font-semibold">Export PDF</button>
          <button onclick="exportITCRCSV()" class="h-9 px-3.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold">Export Excel (.xlsx)</button>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div class="card-surface p-4 flex items-center justify-between">
          <div>
            <div class="text-xs font-medium text-slate-500">Total Walk-Ins</div>
            <div class="text-2xl font-extrabold text-slate-900 tabular-nums mt-1">${totalW}</div>
          </div>
          <span class="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold">${periodBadge}</span>
        </div>
        <div class="card-surface p-4 flex items-center justify-between">
          <div>
            <div class="text-xs font-medium text-slate-500">Approved Requests</div>
            <div class="text-2xl font-extrabold text-slate-900 tabular-nums mt-1">${totalA}</div>
          </div>
          <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">+18% vs prev</span>
        </div>
        <div class="card-surface p-4 flex items-center justify-between">
          <div>
            <div class="text-xs font-medium text-slate-500">Approval Rate</div>
            <div class="text-2xl font-extrabold text-slate-900 tabular-nums mt-1">${rate}%</div>
          </div>
          <svg viewBox="0 0 44 44" class="w-11 h-11">
            <circle cx="22" cy="22" r="17" fill="none" stroke="#E2E8F0" stroke-width="5"/>
            <circle cx="22" cy="22" r="17" fill="none" stroke="#0D9488" stroke-width="5" stroke-dasharray="107" stroke-dashoffset="${107 - (107 * parseFloat(rate)) / 100}" transform="rotate(-90 22 22)" stroke-linecap="round"/>
            <text x="22" y="25" text-anchor="middle" font-size="9" font-weight="700" fill="#0F2544">${Math.round(rate)}%</text>
          </svg>
        </div>
        <div class="card-surface p-4 flex items-center justify-between">
          <div>
            <div class="text-xs font-medium text-slate-500">Pending / Rejected</div>
            <div class="text-2xl font-extrabold text-slate-900 tabular-nums mt-1">${totalP} / ${totalR}</div>
          </div>
          <span class="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[10px] font-bold">${decidedPct}% decided</span>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="lg:col-span-7 card-surface p-5">
          <h3 class="text-[15px] font-bold text-slate-900 mb-4">Approved Requests by Sector</h3>
          <div class="space-y-4">
            ${rows.map(r => `
              <div class="flex items-center gap-3 text-xs">
                <span class="w-36 text-slate-600 font-medium truncate">${r.sector} — ${r.approved}</span>
                <div class="flex-1 h-4 bg-slate-100 rounded-full overflow-hidden">
                  <div class="h-full rounded-full transition-all" style="width:${(r.approved / maxA) * 100}%;background:${r.color}"></div>
                </div>
                <span class="w-8 text-right font-bold text-slate-800 tabular-nums">${r.approved}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="lg:col-span-5 card-surface p-5 flex flex-col items-center justify-center">
          <h3 class="text-[15px] font-bold text-slate-900 self-start mb-2">Monthly Status Breakdown</h3>
          <svg viewBox="0 0 140 140" class="w-36 h-36 my-2">
            <circle cx="70" cy="70" r="50" fill="none" stroke="#E2E8F0" stroke-width="18"/>
            <circle cx="70" cy="70" r="50" fill="none" stroke="#16A34A" stroke-width="18" stroke-dasharray="${arcA} ${circum}" transform="rotate(-90 70 70)"/>
            <circle cx="70" cy="70" r="50" fill="none" stroke="#D97706" stroke-width="18" stroke-dasharray="${arcP} ${circum}" stroke-dashoffset="${-arcA}" transform="rotate(-90 70 70)"/>
            <circle cx="70" cy="70" r="50" fill="none" stroke="#DC2626" stroke-width="18" stroke-dasharray="${arcR} ${circum}" stroke-dashoffset="${-(arcA + arcP)}" transform="rotate(-90 70 70)"/>
            <text x="70" y="69" text-anchor="middle" font-size="22" font-weight="800" fill="#0F2544">${totalW}</text>
            <text x="70" y="84" text-anchor="middle" font-size="10" fill="#64748B">Cases</text>
          </svg>
          <div class="flex flex-wrap justify-center gap-2 text-[11px] font-semibold mt-2">
            <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">● Approved ${totalA} (${rate}%)</span>
            <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700">● Pending ${totalP}</span>
            <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-700">● Rejected ${totalR}</span>
          </div>
        </div>
      </div>

      <div class="card-surface overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-100">
          <h3 class="text-[15px] font-bold text-slate-900">Monthly Accomplishment Report (ITCR)</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <th class="px-5 py-3">Sector</th>
                <th class="px-4 py-3 text-right">Walk-Ins</th>
                <th class="px-4 py-3 text-right">Approved</th>
                <th class="px-4 py-3 text-right">Rejected</th>
                <th class="px-4 py-3 text-right">Pending</th>
                <th class="px-5 py-3 text-right">Share</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-[13.5px] tabular-nums">
              ${rows.map(r => {
                const share = totalW ? ((r.walkIns / totalW) * 100).toFixed(1) : '0.0';
                return `
                  <tr class="hover:bg-slate-50">
                    <td class="px-5 py-3 font-medium text-slate-900"><span class="inline-block w-2 h-2 rounded-full mr-2" style="background:${r.color}"></span>${r.sector}</td>
                    <td class="px-4 py-3 text-right text-slate-700">${r.walkIns}</td>
                    <td class="px-4 py-3 text-right text-slate-700">${r.approved}</td>
                    <td class="px-4 py-3 text-right text-slate-700">${r.rejected}</td>
                    <td class="px-4 py-3 text-right text-slate-700">${r.pending}</td>
                    <td class="px-5 py-3">
                      <div class="flex items-center justify-end gap-2.5">
                        <div class="w-20 h-1.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full rounded-full" style="width:${share}%;background:${r.color}"></div></div>
                        <span class="w-11 text-right font-semibold text-slate-700">${share}%</span>
                      </div>
                    </td>
                  </tr>`;
              }).join('')}
            </tbody>
            <tfoot>
              <tr class="bg-civic-ice border-t border-blue-200 text-[13.5px] font-bold text-slate-900 tabular-nums">
                <td class="px-5 py-3">Total</td>
                <td class="px-4 py-3 text-right">${totalW}</td>
                <td class="px-4 py-3 text-right">${totalA}</td>
                <td class="px-4 py-3 text-right">${totalR}</td>
                <td class="px-4 py-3 text-right">${totalP}</td>
                <td class="px-5 py-3 text-right">100.0%</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>`;

  return renderShell('Reports & Monthly ITCR', `Accomplishment Summary • ${state.reportPeriod}`, '', body);
}

// =========================================================================
// S-07: USER ACCOUNTS & AUDIT LOGS (Figure 34)
// =========================================================================
function renderUsersScreen() {
  const activeCount = state.users.filter(u => u.status === 'Active').length;
  const inactiveCount = state.users.length - activeCount;
  const aq = state.auditSearch.toLowerCase();
  const filteredLogs = state.auditLogs.filter(l => {
    const matchCat = state.auditFilter === 'All' || l.category === state.auditFilter;
    const matchQ = !aq || l.text.toLowerCase().includes(aq) || l.user.toLowerCase().includes(aq);
    return matchCat && matchQ;
  });

  const body = `
    <div class="space-y-5 animate-in">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div class="card-surface p-4 flex items-center gap-3.5">
          <div class="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0"><svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/></svg></div>
          <div>
            <div class="text-xs text-slate-500 font-medium">Active Staff Accounts</div>
            <div class="text-2xl font-extrabold text-slate-900 tabular-nums">${activeCount}</div>
            <div class="text-[11px] text-slate-400">${inactiveCount} inactive GIP</div>
          </div>
        </div>
        <div class="card-surface p-4 flex items-center gap-3.5">
          <div class="w-11 h-11 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0"><svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
          <div>
            <div class="text-xs text-slate-500 font-medium">Privacy Events Today</div>
            <div class="text-2xl font-extrabold text-slate-900 tabular-nums">${state.kpis.privacyEventsToday}</div>
            <div class="text-[11px] text-slate-400">All logged</div>
          </div>
        </div>
        <div class="rounded-[14px] bg-rose-50/70 border border-rose-200 p-4 flex items-center gap-3.5 shadow-sm">
          <div class="w-11 h-11 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0"><svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4m0 4h.01"/></svg></div>
          <div>
            <div class="text-xs text-red-700 font-medium">Blocked Access Alerts</div>
            <div class="text-2xl font-extrabold text-red-600 tabular-nums">${state.kpis.blockedAlerts}</div>
            <div class="text-[11px] text-red-500 font-semibold">RBAC enforced</div>
          </div>
        </div>
      </div>

      <div class="border-b border-slate-200 flex items-center gap-6 text-sm font-semibold">
        <button onclick="state.usersTab='accounts';render();" class="pb-3 border-b-2 transition ${state.usersTab === 'accounts' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500'}">User Accounts (${state.users.length})</button>
        <button onclick="state.usersTab='audit';render();" class="pb-3 border-b-2 transition ${state.usersTab === 'audit' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500'}">Full Audit Trail (${state.auditLogs.length})</button>
      </div>

      ${state.usersTab === 'accounts' ? `
        <div class="card-surface overflow-hidden">
          <div class="px-5 py-4 border-b border-slate-100"><h3 class="text-[15px] font-bold text-slate-900">Role-Based Access Accounts (RBAC)</h3></div>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  <th class="px-5 py-3">Staff Member</th>
                  <th class="px-4 py-3">Username</th>
                  <th class="px-4 py-3">Role</th>
                  <th class="px-4 py-3">Status</th>
                  <th class="px-4 py-3">Last Login</th>
                  <th class="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 text-[13.5px]">
                ${state.users.map(u => `
                  <tr class="hover:bg-slate-50">
                    <td class="px-5 py-3 flex items-center gap-3 whitespace-nowrap">${getAvatar(u.initials, 'w-8 h-8 text-[11px]')}<span class="font-semibold text-slate-900">${escapeHtml(u.name)}</span></td>
                    <td class="px-4 py-3 font-mono text-xs text-slate-600 whitespace-nowrap">${escapeHtml(u.username)}</td>
                    <td class="px-4 py-3 whitespace-nowrap">${getRoleBadge(u.role, u.roleKey)}</td>
                    <td class="px-4 py-3 whitespace-nowrap">${getStatusPill(u.status)}</td>
                    <td class="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">${escapeHtml(u.lastLogin)}</td>
                    <td class="px-5 py-3 text-right whitespace-nowrap"><button onclick="openEditUserModal(${u.id})" class="text-xs font-semibold text-blue-600 hover:underline">Edit</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card-surface p-5">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-[15px] font-bold text-slate-900">Recent Privacy &amp; Audit Trail</h3>
            <span class="px-2.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-[11px] font-semibold">RA 10173 Logging Active</span>
          </div>
          <div class="space-y-3">
            ${state.auditLogs.slice(0, 5).map(l => `
              <div class="p-3 rounded-xl flex items-center justify-between gap-3 text-xs ${l.isAlert ? 'bg-red-50 border border-red-200 text-red-800' : 'bg-slate-50/70 border border-slate-100 text-slate-700'}">
                <div class="flex items-center gap-3">
                  <span class="w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${l.isAlert ? 'bg-red-100 text-red-600' : (l.icon === 'check' ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600')}">
                    ${l.isAlert ? '!' : (l.icon === 'check' ? '✓' : '↑')}
                  </span>
                  <div><strong class="text-slate-900">${escapeHtml(l.time)}</strong> — ${escapeHtml(l.text)}</div>
                </div>
                ${l.badge ? `<span class="px-2 py-0.5 rounded-full bg-red-100 text-red-700 text-[10px] font-bold shrink-0">${escapeHtml(l.badge)}</span>` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      ` : `
        <div class="card-surface overflow-hidden">
          <div class="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-wrap items-center gap-2">
              <input id="audit-search-input" value="${escapeHtml(state.auditSearch)}" oninput="state.auditSearch=this.value;render('audit-search-input');" placeholder="Search logs..." class="h-9 px-3 text-xs rounded-lg border border-slate-300"/>
              <select onchange="state.auditFilter=this.value;render();" class="h-9 px-3 text-xs rounded-lg border border-slate-300 bg-white">
                ${['All', 'Approvals', 'Uploads', 'Logins', 'Security', 'Backups', 'Reports', 'Clients'].map(cat => `<option ${state.auditFilter === cat ? 'selected' : ''}>${cat}</option>`).join('')}
              </select>
            </div>
            <button onclick="exportAuditCSV()" class="h-9 px-3.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700">Export CSV</button>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs">
              <thead class="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase">
                <tr><th class="px-5 py-3">Date / Time</th><th class="px-4 py-3">User</th><th class="px-4 py-3">Category</th><th class="px-5 py-3">Action Details</th></tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${filteredLogs.map(l => `
                  <tr class="${l.isAlert ? 'bg-red-50/60' : 'hover:bg-slate-50'}">
                    <td class="px-5 py-3 whitespace-nowrap text-slate-500">${escapeHtml(l.date)} • ${escapeHtml(l.time)}</td>
                    <td class="px-4 py-3 font-mono text-slate-700">${escapeHtml(l.user)}</td>
                    <td class="px-4 py-3"><span class="px-2 py-0.5 rounded bg-slate-100 font-semibold">${escapeHtml(l.category)}</span></td>
                    <td class="px-5 py-3 ${l.isAlert ? 'text-red-700 font-semibold' : 'text-slate-700'}">${escapeHtml(l.text)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `}
    </div>`;

  return renderShell('User Accounts & Audit Logs', 'Access Control • RA 10173', `
    <button onclick="openAddStaffModal()" class="h-9 px-3.5 rounded-lg btn-primary-gradient text-white text-xs font-semibold">+ Add Staff Account</button>
  `, body);
}

// =========================================================================
// S-08: BACKUP & RECOVERY MANAGEMENT (Figure 35)
// =========================================================================
function renderBackupScreen() {
  const user = getCurrentUser();
  const canManageBackup = user && user.roleKey === 'it';

  const body = `
    <div class="space-y-5 animate-in">
      ${!canManageBackup ? `
        <div class="rounded-xl bg-blue-50 border border-blue-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-blue-900">
          <span><strong>View Status Only:</strong> Per Table 19 &amp; RBAC policy, only IT Support can run manual backups or restore snapshots.</span>
          <button onclick="switchDemoUser('marco_villanueva')" class="px-3 py-1 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700">Switch to IT Support</button>
        </div>
      ` : ''}

      <div class="hero-banner-gradient rounded-2xl p-6 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div>
          <h2 class="text-2xl font-extrabold tracking-tight">All Systems Protected</h2>
          <p class="text-xs sm:text-sm text-blue-100/85 mt-1">Last automatic backup verified today at 6:00 PM</p>
          <div class="flex flex-wrap gap-2 mt-4">
            <span class="px-3 py-1 rounded-full glass-card text-[11px] font-semibold">Daily 6:00 PM Schedule</span>
            <span class="px-3 py-1 rounded-full glass-card text-[11px] font-semibold">30-Day Retention</span>
            <span class="px-3 py-1 rounded-full glass-card text-[11px] font-semibold">RTO &lt; 1 Hour (NFR-06)</span>
          </div>
        </div>
        <svg viewBox="0 0 110 110" class="w-28 h-28 shrink-0">
          <circle cx="55" cy="55" r="44" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="10"/>
          <circle cx="55" cy="55" r="44" fill="none" stroke="#2DD4BF" stroke-width="10" stroke-linecap="round"
            stroke-dasharray="276" stroke-dashoffset="${276 - (276 * state.kpis.driveUsedPct) / 100}" transform="rotate(-90 55 55)"/>
          <text x="55" y="53" text-anchor="middle" font-size="20" font-weight="800" fill="#FFFFFF">${state.kpis.driveUsedPct}%</text>
          <text x="55" y="69" text-anchor="middle" font-size="10" fill="#CBD5E1">Drive Used</text>
        </svg>
      </div>

      ${backupRunning ? `
        <div class="card-surface p-4">
          <div class="flex justify-between text-xs font-semibold text-civic-navy mb-2">
            <span>Creating encrypted snapshot &amp; syncing to Secondary Drive + LGU Google Drive...</span>
            <span>${backupProgress}%</span>
          </div>
          <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div class="h-full bg-teal-600 transition-all duration-150" style="width:${backupProgress}%"></div>
          </div>
        </div>
      ` : ''}

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="card-surface p-5 flex items-center justify-between gap-4">
          <div class="flex items-center gap-3.5">
            <div class="w-11 h-11 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 12h.01M10 12h8"/></svg>
            </div>
            <div>
              <div class="text-sm font-bold text-slate-900">Secondary Office Drive (Local)</div>
              <div class="text-xs text-slate-500">Existing Office PC Partition • ${state.backups[0].size} latest</div>
            </div>
          </div>
          <span class="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold shrink-0">● Synced</span>
        </div>
        <div class="card-surface p-5 flex items-center justify-between gap-4">
          <div class="flex items-center gap-3.5">
            <div class="w-11 h-11 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z"/></svg>
            </div>
            <div>
              <div class="text-sm font-bold text-slate-900">Free LGU Google Drive (Off-Site)</div>
              <div class="text-xs text-slate-500">HTTPS :443 Encrypted • PHP 0 Cost</div>
            </div>
          </div>
          <span class="px-2.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-semibold shrink-0">● Synced</span>
        </div>
      </div>

      <div class="card-surface overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-100"><h3 class="text-[15px] font-bold text-slate-900">Backup Archive History</h3></div>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <th class="px-5 py-3">Backup ID</th>
                <th class="px-4 py-3">Timestamp</th>
                <th class="px-4 py-3">Type</th>
                <th class="px-4 py-3">Storage Location</th>
                <th class="px-4 py-3">Size</th>
                <th class="px-4 py-3">Status</th>
                <th class="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-[13.5px]">
              ${state.backups.map(b => `
                <tr class="hover:bg-slate-50">
                  <td class="px-5 py-3.5 font-mono text-xs font-bold text-slate-800 whitespace-nowrap">${b.id}</td>
                  <td class="px-4 py-3.5 text-slate-700 whitespace-nowrap">${escapeHtml(b.timestamp)}</td>
                  <td class="px-4 py-3.5 whitespace-nowrap"><span class="px-2 py-0.5 rounded-full text-[11px] font-semibold ${b.type === 'Scheduled' ? 'bg-blue-50 text-blue-700' : 'bg-slate-100 text-slate-700'}">${b.type}</span></td>
                  <td class="px-4 py-3.5 text-slate-600">${escapeHtml(b.location)}</td>
                  <td class="px-4 py-3.5 text-slate-700 tabular-nums whitespace-nowrap">${b.size}</td>
                  <td class="px-4 py-3.5 whitespace-nowrap">${getStatusPill(b.status)}</td>
                  <td class="px-5 py-3.5 text-right whitespace-nowrap">
                    ${canManageBackup
                      ? `<button onclick="openRestoreModal('${b.id}')" class="text-xs font-semibold text-blue-600 hover:underline">Restore</button>`
                      : `<span class="text-xs text-slate-400">Restricted</span>`}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="rounded-xl bg-[#FFFBEB] border border-amber-200 p-4 flex items-center gap-3 text-xs text-amber-900">
        <svg class="w-5 h-5 text-amber-600 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
        <span><strong>30-day retention policy.</strong> Restoring a snapshot requires IT Support password re-verification and confirmation modal.</span>
      </div>
    </div>`;

  return renderShell('Backup & Recovery', 'Data Protection & 1-Hour RTO', canManageBackup ? `
    <button onclick="runManualBackup()" ${backupRunning ? 'disabled' : ''} class="h-9 px-3.5 rounded-lg btn-primary-gradient text-white text-xs font-semibold disabled:opacity-60">
      ${backupRunning ? 'Running...' : 'Run Backup Now'}
    </button>
  ` : '', body);
}

// =========================================================================
// S-08B: SYSTEM & BACKUP LOGS (IT Support View)
// =========================================================================
function renderSystemLogsScreen() {
  const sysLogs = state.auditLogs.filter(l => ['Backups', 'Security', 'Logins'].includes(l.category));
  const body = `
    <div class="space-y-5 animate-in">
      <div class="card-surface p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 class="text-[15px] font-bold text-slate-900">System &amp; Backup Operations Log</h3>
          <p class="text-xs text-slate-500 mt-0.5">Read-only technical events for IT Support (RA 10173 compliant; no client case notes exposed).</p>
        </div>
        <button onclick="navigate('backup')" class="h-9 px-3.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700">← Back to Backup &amp; Recovery</button>
      </div>
      <div class="card-surface overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead class="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase">
              <tr>
                <th class="px-5 py-3">Date / Time</th>
                <th class="px-4 py-3">Account</th>
                <th class="px-4 py-3">Event Type</th>
                <th class="px-5 py-3">Message</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${sysLogs.map(l => `
                <tr class="${l.isAlert ? 'bg-red-50/60' : 'hover:bg-slate-50'}">
                  <td class="px-5 py-3 whitespace-nowrap text-slate-500">${escapeHtml(l.date)} • ${escapeHtml(l.time)}</td>
                  <td class="px-4 py-3 font-mono text-slate-700">${escapeHtml(l.user)}</td>
                  <td class="px-4 py-3"><span class="px-2 py-0.5 rounded bg-slate-100 font-semibold">${escapeHtml(l.category)}</span></td>
                  <td class="px-5 py-3 ${l.isAlert ? 'text-red-700 font-semibold' : 'text-slate-700'}">${escapeHtml(l.text)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  return renderShell('System Logs', 'IT Support • Technical & Backup Events', '', body);
}