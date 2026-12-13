function attemptRestrictedMedicalAccess(clientId) {
  const c = state.clients.find(x => x.id === clientId);
  const user = getCurrentUser();
  logAudit('Security', 'shield', `Blocked unauthorized medical file access for ${c ? c.name : clientId} by ${user.username}`, 'RBAC Enforced', true);
  saveState();
  showToast('Access Denied: Logged to Audit Trail (RA 10173).', 'error');
}

function checkNewClientDuplicate() {
  const name = (document.getElementById('nc-name')?.value || '').trim().toLowerCase();
  const dob = document.getElementById('nc-dob')?.value || '';
  const alertEl = document.getElementById('nc-dup-alert');
  if (!alertEl) return;
  const dup = state.clients.some(c => c.name.toLowerCase() === name && (!dob || c.dob === dob));
  alertEl.classList.toggle('hidden', !dup);
}

function decideCase(caseId, decision) {
  const c = state.cases.find(x => x.id === caseId);
  if (!c) return;
  const remarksEl = document.getElementById('case-remarks');
  const errEl = document.getElementById('case-remarks-err');
  const remarks = (remarksEl?.value || '').trim();

  if ((decision === 'Rejected' || decision === 'Returned') && !remarks) {
    if (errEl) errEl.classList.remove('hidden');
    showToast('Please enter remarks before returning or rejecting.', 'error');
    return;
  }

  const wasPending = c.status === 'For Approval' || c.status === 'For Assessment';
  c.status = decision;
  c.remarks = remarks || `Approved by ${getCurrentUser().name}`;
  if (decision === 'Approved') {
    c.stage = 4;
    if (wasPending) state.kpis.forApproval = Math.max(0, state.kpis.forApproval - 1);
    state.kpis.approvedDec += 1;
    state.itcrBase[0].approved += 1;
    logAudit('Approvals', 'check', `${getCurrentUser().username} approved ${c.id}`);
    showToast(`Case ${c.id} approved and logged to AUDIT_LOGS.`, 'success');
  } else if (decision === 'Rejected') {
    if (wasPending) state.kpis.forApproval = Math.max(0, state.kpis.forApproval - 1);
    state.itcrBase[0].rejected += 1;
    logAudit('Approvals', 'shield', `${getCurrentUser().username} rejected ${c.id}: ${remarks}`);
    showToast(`Case ${c.id} rejected with remarks.`, 'warning');
  } else {
    c.stage = 2;
    logAudit('Approvals', 'upload', `${getCurrentUser().username} returned ${c.id} for correction`);
    showToast(`Case ${c.id} returned for correction.`, 'info');
  }
  saveState();
  render();
}

function downloadCSV(rows, filename) {
  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function exportAuditCSV() {
  const rows = [['Date', 'Time', 'User', 'Category', 'Details']];
  state.auditLogs.forEach(l => rows.push([l.date, l.time, l.user, l.category, l.text]));
  downloadCSV(rows, 'MSWDO_CARES_Audit_Logs.csv');
  showToast('Audit trail exported as CSV.', 'success');
}

function exportClientsCSV() {
  const rows = [['Client ID', 'Full Name', 'Barangay', 'Sector', 'Mobile', 'Last Assistance', 'Visits']];
  state.clients.forEach(c => rows.push([c.id, c.name, c.barangay, c.sector, c.mobile, c.lastAssistance, c.visits]));
  downloadCSV(rows, 'MSWDO_CARES_Client_Master_List.csv');
  logAudit('Reports', 'upload', 'Exported Client Master List to CSV');
  saveState();
  showToast('Client Master List exported as CSV.', 'success');
}

function exportITCRCSV() {
  const rows = getITCRRows();
  const data = [['Sector', 'Walk-Ins', 'Approved', 'Rejected', 'Pending']];
  rows.forEach(r => data.push([r.sector, r.walkIns, r.approved, r.rejected, r.pending]));
  downloadCSV(data, `MSWDO_CARES_ITCR_${state.reportPeriod.replace(/\s+/g,'_')}.csv`);
  logAudit('Reports', 'upload', `Exported ITCR Report (${state.reportPeriod}) to Excel/CSV`);
  saveState();
  showToast('Monthly ITCR report downloaded.', 'success');
}

function handleAddStaff(e) {
  e.preventDefault();
  const name = document.getElementById('as-name').value.trim();
  const username = document.getElementById('as-user').value.trim().toLowerCase();
  const [rk, rl] = document.getElementById('as-role').value.split('|');
  const pass = document.getElementById('as-pass').value;
  const errEl = document.getElementById('as-err');
  if (state.users.some(u => u.username === username)) {
    errEl.textContent = 'Username already exists. Please choose a unique username.';
    errEl.classList.remove('hidden');
    return;
  }
  const strong = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(pass);
  if (!strong) {
    errEl.textContent = 'Password must be at least 8 characters with uppercase, lowercase, number, and symbol.';
    errEl.classList.remove('hidden');
    return;
  }
  const initials = name.split(/\s+/).slice(0, 2).map(x => x[0]?.toUpperCase() || '').join('');
  state.users.push({ id: Date.now(), name, username, role: rl, roleKey: rk, initials, status: 'Active', lastLogin: 'Never' });
  logAudit('Security', 'check', `${getCurrentUser().username} created staff account ${username} (${rl})`);
  closeModal();
  saveState();
  render();
  showToast(`Account ${username} created.`, 'success');
}

function handleAddVisitor(e) {
  e.preventDefault();
  const name = document.getElementById('vis-name').value.trim();
  const barangay = document.getElementById('vis-brgy').value;
  const purpose = document.getElementById('vis-purpose').value.trim();
  if (!name || !purpose) return;
  const time = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  state.visitors.unshift({ id: `VIS-0${49 + state.visitors.length}`, time, name, barangay, purpose, clientId: 'Walk-In' });
  state.kpis.walkInsToday += 1;
  logAudit('Logins', 'login', `Logged walk-in visitor ${name} (${barangay})`);
  saveState();
  render();
  showToast(`Visitor ${name} added to Daily Logbook.`, 'success');
}

function handleConfirmRestore(e, backupId) {
  e.preventDefault();
  const pass = (document.getElementById('res-pass').value || '').trim();
  if (pass !== DEMO_PASS) {
    const errEl = document.getElementById('res-err');
    errEl.textContent = `Incorrect IT Support password. Restoration cancelled. (Demo: ${DEMO_PASS})`;
    errEl.classList.remove('hidden');
    return;
  }
  logAudit('Backups', 'backup', `${getCurrentUser().username} verified and restored snapshot ${backupId}`, 'Restored');
  closeModal();
  saveState();
  render();
  showToast(`Snapshot ${backupId} restored successfully.`, 'success');
}

function handleCreateClient(e) {
  e.preventDefault();
  const name = document.getElementById('nc-name').value.trim();
  const dob = document.getElementById('nc-dob').value;
  const mobile = document.getElementById('nc-mobile').value.replace(/\D/g, '');
  const barangay = document.getElementById('nc-brgy').value;
  const sector = document.getElementById('nc-sector').value;
  const errEl = document.getElementById('nc-error');

  if (!/^09\d{9}$/.test(mobile)) {
    errEl.textContent = 'Enter a valid 11-digit mobile number starting with 09 (e.g., 09171234567).';
    errEl.classList.remove('hidden');
    return;
  }
  const id = `CL-00${106 + state.clients.length}`;
  const initials = name.split(/\s+/).slice(0, 2).map(x => x[0]?.toUpperCase() || '').join('');
  state.clients.unshift({
    id, name, dob, dobLabel: dob, barangay, sector,
    mobile: `${mobile.slice(0,4)}-${mobile.slice(4,7)}-${mobile.slice(7)}`,
    lastAssistance: 'No Prior Record', visits: 1, initials, restrictedNotes: 'Newly registered client profile.'
  });
  state.kpis.totalRegistered += 1;
  logAudit('Clients', 'check', `Registered new client ${name} (${id}, Brgy. ${barangay})`);
  closeModal();
  saveState();
  render();
  showToast(`Client ${name} (${id}) added to Master List.`, 'success');
}

function handleEditUser(e, id) {
  e.preventDefault();
  const u = state.users.find(x => x.id === id);
  const [rk, rl] = document.getElementById('eu-role').value.split('|');
  u.roleKey = rk;
  u.role = rl;
  u.status = document.getElementById('eu-status').value;
  logAudit('Security', 'check', `${getCurrentUser().username} updated ${u.username} (${u.role}, ${u.status})`);
  closeModal();
  saveState();
  render();
  showToast(`Updated account ${u.username}.`, 'success');
}

function handleScanUpload(e) {
  const file = e.target.files?.[0];
  const errEl = document.getElementById('upload-err');
  if (!file) return;
  const validTypes = ['application/pdf', 'image/jpeg', 'image/png'];
  if (!validTypes.includes(file.type)) {
    errEl.textContent = 'Unsupported format. Please upload a PDF, JPG, or PNG scan.';
    errEl.classList.remove('hidden');
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    errEl.textContent = 'File exceeds 5 MB limit. Please compress and try again.';
    errEl.classList.remove('hidden');
    return;
  }
  errEl.classList.add('hidden');
  state.intakeFiles.push({
    id: 'f_' + Date.now(),
    name: file.name,
    size: file.size > 1024 * 1024 ? `${(file.size / 1048576).toFixed(1)} MB` : `${Math.round(file.size / 1024)} KB`,
    type: file.type === 'application/pdf' ? 'pdf' : 'id',
    status: 'Validated'
  });
  logAudit('Uploads', 'upload', `${getCurrentUser().username} uploaded ${file.name}`);
  saveState();
  render();
  showToast(`${file.name} validated and attached.`, 'success');
}

function openAddStaffModal() {
  openModal(`
    <div class="p-6">
      <div class="flex items-center justify-between mb-4"><h3 class="text-base font-bold text-slate-900">Add Staff Account</h3><button onclick="closeModal()" class="p-1 rounded hover:bg-slate-100">✕</button></div>
      <form onsubmit="handleAddStaff(event)" class="space-y-3 text-xs">
        <div><label class="block font-semibold mb-1">Full Name *</label><input id="as-name" required class="w-full h-10 px-3 text-sm rounded-lg border border-slate-300"/></div>
        <div><label class="block font-semibold mb-1">Username *</label><input id="as-user" required class="w-full h-10 px-3 text-sm rounded-lg border border-slate-300"/></div>
        <div><label class="block font-semibold mb-1">Role *</label>
          <select id="as-role" class="w-full h-10 px-3 text-sm rounded-lg border border-slate-300 bg-white">
            <option value="sw|Social Worker / Encoder">Social Worker / Encoder</option>
            <option value="focal|Focal Person">Focal Person</option>
            <option value="desk|Info Desk Staff">Info Desk Staff</option>
            <option value="it|IT Support">IT Support</option>
            <option value="head|MSWDO Head">MSWDO Head</option>
          </select>
        </div>
        <div><label class="block font-semibold mb-1">Password * (min 8 chars, upper, lower, number, symbol)</label><input id="as-pass" type="password" required class="w-full h-10 px-3 text-sm rounded-lg border border-slate-300"/></div>
        <div id="as-err" class="hidden text-red-600 font-medium"></div>
        <div class="flex justify-end gap-2 pt-3 border-t border-slate-100">
          <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300 font-semibold">Cancel</button>
          <button type="submit" class="px-4 py-2 rounded-lg btn-primary-gradient text-white font-semibold">Create Account</button>
        </div>
      </form>
    </div>
  `);
}

function openCaseProofPreview(caseId, proofId) {
  const c = state.cases.find(x => x.id === caseId);
  if (!c) return;
  const p = c.proofs.find(x => x.id === proofId);
  if (p) openScanPreview(p.name, p.type);
}

function openClientPickerModal() {
  openModal(`
    <div class="p-6">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-base font-bold text-slate-900">Link Existing Client</h3>
        <button onclick="closeModal()" class="p-1 rounded-lg text-slate-400 hover:bg-slate-100">✕</button>
      </div>
      <div class="space-y-2">
        ${state.clients.map(c => `
          <button onclick="startIntakeForClient('${c.id}')"
            class="w-full p-3 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/40 flex items-center justify-between text-left transition">
            <div class="flex items-center gap-3">
              ${getAvatar(c.initials, 'w-9 h-9 text-xs')}
              <div>
                <div class="text-sm font-semibold text-slate-900">${escapeHtml(c.name)}</div>
                <div class="text-xs text-slate-500">${c.id} • Brgy. ${escapeHtml(c.barangay)} • ${escapeHtml(c.sector)}</div>
              </div>
            </div>
            <span class="text-xs font-semibold text-blue-600">Select</span>
          </button>
        `).join('')}
      </div>
    </div>
  `);
}

function openClientProfileModal(clientId) {
  const c = state.clients.find(x => x.id === clientId);
  if (!c) return;
  const user = getCurrentUser();
  const isInfoDesk = user && user.roleKey === 'desk';
  const history = state.cases.filter(cs => cs.clientId === c.id);

  openModal(`
    <div class="p-6">
      <div class="flex items-start justify-between gap-4 mb-5">
        <div class="flex items-center gap-3.5">
          ${getAvatar(c.initials, 'w-12 h-12 text-base', 'rounded-full', c.id === 'CL-00106' ? 'RB_C' : '')}
          <div>
            <h3 class="text-lg font-bold text-slate-900">${escapeHtml(c.name)}</h3>
            <div class="text-xs text-slate-500">${c.id} • Born ${escapeHtml(c.dobLabel)} • Brgy. ${escapeHtml(c.barangay)}</div>
            <div class="mt-1.5">${getSectorPill(c.sector)}</div>
          </div>
        </div>
        <button onclick="closeModal()" class="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100">✕</button>
      </div>

      <div class="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs mb-5">
        <div><span class="text-slate-400 block">Contact No.</span><strong class="text-slate-800">${escapeHtml(c.mobile)}</strong></div>
        <div><span class="text-slate-400 block">Total Visits</span><strong class="text-slate-800">${c.visits} recorded visits</strong></div>
      </div>

      ${isInfoDesk ? `
        <div class="p-4 rounded-xl bg-red-50 border border-red-200 mb-5 flex items-start justify-between gap-3">
          <div class="flex items-start gap-2.5">
            <svg class="w-4 h-4 text-red-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
            <div class="text-xs text-red-800">
              <strong>Medical / Sensitive Case Masked (RA 10173)</strong>
              <p class="mt-0.5 text-red-700/90">Information Desk accounts cannot view clinical abstracts, CICL, or HIV/AIDS case notes.</p>
            </div>
          </div>
          <button onclick="attemptRestrictedMedicalAccess('${c.id}')" class="shrink-0 px-2.5 py-1.5 rounded-lg bg-white border border-red-300 text-red-700 text-[11px] font-semibold hover:bg-red-100">View File</button>
        </div>
      ` : `
        <div class="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-slate-700 mb-5">
          <strong class="text-civic-navy block mb-0.5">Case Summary (Authorized View)</strong>
          ${escapeHtml(c.restrictedNotes)}
        </div>
      `}

      <div class="mb-5">
        <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">Past Assistance History</h4>
        <div class="space-y-2">
          ${history.length ? history.map(h => `
            <div class="p-3 rounded-lg border border-slate-200 flex items-center justify-between text-xs">
              <div>
                <div class="font-semibold text-slate-800">${h.id} • ${escapeHtml(h.type)}</div>
                <div class="text-slate-500">${escapeHtml(h.time)} • Assessed by ${escapeHtml(h.assessedBy)}</div>
              </div>
              ${getStatusPill(h.status)}
            </div>
          `).join('') : '<div class="text-xs text-slate-400 italic p-2">No prior assistance requests on record.</div>'}
        </div>
      </div>

      <div class="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
        <button onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700">Close</button>
        <button onclick="startIntakeForClient('${c.id}')" class="px-4 py-2 rounded-lg btn-primary-gradient text-white text-xs font-semibold">Start GIS Intake →</button>
      </div>
    </div>
  `);
}

function openEditUserModal(id) {
  const u = state.users.find(x => x.id === id);
  if (!u) return;
  openModal(`
    <div class="p-6">
      <div class="flex items-center justify-between mb-4"><h3 class="text-base font-bold text-slate-900">Edit Staff Account</h3><button onclick="closeModal()" class="p-1 rounded hover:bg-slate-100">✕</button></div>
      <form onsubmit="handleEditUser(event,${u.id})" class="space-y-3.5 text-xs">
        <div><span class="text-slate-500">Staff Member:</span> <strong class="text-slate-900 text-sm block">${escapeHtml(u.name)} (${escapeHtml(u.username)})</strong></div>
        <div>
          <label class="block font-semibold text-slate-700 mb-1">Role</label>
          <select id="eu-role" class="w-full h-10 px-3 text-sm rounded-lg border border-slate-300 bg-white">
            <option value="head|MSWDO Head" ${u.roleKey === 'head' ? 'selected' : ''}>MSWDO Head</option>
            <option value="it|IT Support" ${u.roleKey === 'it' ? 'selected' : ''}>IT Support</option>
            <option value="focal|Focal Person" ${u.roleKey === 'focal' ? 'selected' : ''}>Focal Person</option>
            <option value="sw|Social Worker / Encoder" ${u.roleKey === 'sw' ? 'selected' : ''}>Social Worker / Encoder</option>
            <option value="desk|Info Desk Staff" ${u.roleKey === 'desk' ? 'selected' : ''}>Info Desk Staff</option>
          </select>
        </div>
        <div>
          <label class="block font-semibold text-slate-700 mb-1">Status</label>
          <select id="eu-status" class="w-full h-10 px-3 text-sm rounded-lg border border-slate-300 bg-white">
            <option value="Active" ${u.status === 'Active' ? 'selected' : ''}>Active</option>
            <option value="Inactive" ${u.status === 'Inactive' ? 'selected' : ''}>Inactive</option>
          </select>
        </div>
        <div class="flex justify-end gap-2 pt-3 border-t border-slate-100">
          <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300 font-semibold">Cancel</button>
          <button type="submit" class="px-4 py-2 rounded-lg btn-primary-gradient text-white font-semibold">Save Changes</button>
        </div>
      </form>
    </div>
  `);
}

function openIntakeScanPreview(fileId) {
  const f = state.intakeFiles.find(x => x.id === fileId);
  if (f) openScanPreview(f.name, f.type);
}

function openNewClientModal() {
  openModal(`
    <div class="p-6">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-lg font-bold text-slate-900">Register New Client</h3>
        <button onclick="closeModal()" class="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100">✕</button>
      </div>
      <div id="nc-dup-alert" class="hidden mb-3 p-3 rounded-lg bg-amber-50 border border-amber-300 text-xs text-amber-900 font-medium">
        ⚠ Duplicate Record Detected: Matching name &amp; birthdate already exist in Master List.
      </div>
      <form onsubmit="handleCreateClient(event)" class="space-y-3.5">
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
          <input id="nc-name" required oninput="checkNewClientDuplicate()" placeholder="e.g., Ana Marie Villanueva" class="w-full h-10 px-3 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-blue-600"/>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Birthdate *</label>
            <input id="nc-dob" type="date" required oninput="checkNewClientDuplicate()" max="2026-12-12" class="w-full h-10 px-3 text-sm rounded-lg border border-slate-300"/>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Mobile No. (09XXXXXXXXX) *</label>
            <input id="nc-mobile" required placeholder="09171234567" class="w-full h-10 px-3 text-sm rounded-lg border border-slate-300"/>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Barangay *</label>
            <select id="nc-brgy" class="w-full h-10 px-3 text-sm rounded-lg border border-slate-300 bg-white">
              ${BARANGAYS.map(b => `<option>${b}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Sector *</label>
            <select id="nc-sector" class="w-full h-10 px-3 text-sm rounded-lg border border-slate-300 bg-white">
              ${SECTORS.map(sec => `<option>${sec}</option>`).join('')}
            </select>
          </div>
        </div>
        <div id="nc-error" class="hidden text-xs text-red-600 font-medium"></div>
        <div class="flex justify-end gap-2 pt-3 border-t border-slate-100">
          <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700">Cancel</button>
          <button type="submit" class="px-4 py-2 rounded-lg btn-primary-gradient text-white text-xs font-semibold">Save Client Profile</button>
        </div>
      </form>
    </div>
  `);
}

function openPrintReportModal() {
  const rows = getITCRRows();
  const totalW = rows.reduce((s, r) => s + r.walkIns, 0);
  const totalA = rows.reduce((s, r) => s + r.approved, 0);
  const totalR = rows.reduce((s, r) => s + r.rejected, 0);
  const totalP = rows.reduce((s, r) => s + r.pending, 0);
  openModal(`
    <div id="print-area" class="p-6">
      <div class="text-center border-b border-slate-200 pb-4 mb-4">
        <div class="text-xs font-bold text-slate-500 uppercase tracking-wider">Municipality of San Pascual, Batangas</div>
        <h3 class="text-lg font-extrabold text-civic-navy">MSWDO CARES — Monthly ITCR Report</h3>
        <div class="text-xs text-slate-500">Reporting Period: ${escapeHtml(state.reportPeriod)}</div>
      </div>
      <table class="w-full text-xs border-collapse border border-slate-300 mb-5 tabular-nums">
        <thead class="bg-slate-100">
          <tr><th class="border border-slate-300 p-2 text-left">Sector</th><th class="border border-slate-300 p-2 text-right">Walk-Ins</th><th class="border border-slate-300 p-2 text-right">Approved</th><th class="border border-slate-300 p-2 text-right">Rejected</th><th class="border border-slate-300 p-2 text-right">Pending</th></tr>
        </thead>
        <tbody>
          ${rows.map(r => `<tr><td class="border border-slate-300 p-2">${r.sector}</td><td class="border border-slate-300 p-2 text-right">${r.walkIns}</td><td class="border border-slate-300 p-2 text-right">${r.approved}</td><td class="border border-slate-300 p-2 text-right">${r.rejected}</td><td class="border border-slate-300 p-2 text-right">${r.pending}</td></tr>`).join('')}
          <tr class="font-bold bg-slate-50"><td class="border border-slate-300 p-2">Total</td><td class="border border-slate-300 p-2 text-right">${totalW}</td><td class="border border-slate-300 p-2 text-right">${totalA}</td><td class="border border-slate-300 p-2 text-right">${totalR}</td><td class="border border-slate-300 p-2 text-right">${totalP}</td></tr>
        </tbody>
      </table>
      <div class="flex justify-end gap-2 no-print">
        <button onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700">Close</button>
        <button onclick="window.print()" class="px-4 py-2 rounded-lg btn-primary-gradient text-white text-xs font-semibold">Print / Save as PDF</button>
      </div>
    </div>
  `, 'max-w-2xl');
}

function openRestoreModal(backupId) {
  openModal(`
    <div class="p-6">
      <div class="flex items-center justify-between mb-3">
        <h3 class="text-base font-bold text-slate-900">Restore Snapshot ${backupId}</h3>
        <button onclick="closeModal()" class="p-1 rounded hover:bg-slate-100">✕</button>
      </div>
      <p class="text-xs text-slate-600 mb-4">Restoring <strong>${backupId}</strong> will replace live records with the archived snapshot (target RTO &lt; 1 hour). Enter the IT Support password to verify.</p>
      <form onsubmit="handleConfirmRestore(event,'${backupId}')" class="space-y-3">
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">IT Support Password *</label>
          <input id="res-pass" type="password" required placeholder="Enter ${DEMO_PASS}" class="w-full h-10 px-3 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-blue-600"/>
          <div class="text-[10.5px] text-slate-400 mt-1">Demo password: <span class="font-mono">${DEMO_PASS}</span></div>
          <div id="res-err" class="hidden text-xs text-red-600 font-medium mt-1">Incorrect password. Restoration cancelled.</div>
        </div>
        <div class="flex justify-end gap-2 pt-3 border-t border-slate-100">
          <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold">Cancel</button>
          <button type="submit" class="px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold">Confirm Restore</button>
        </div>
      </form>
    </div>
  `);
}

function openScanPreview(name, type) {
  openModal(`
    <div class="p-6">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-base font-bold text-slate-900">Document Preview</h3>
        <button onclick="closeModal()" class="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100">✕</button>
      </div>
      <div class="p-4 rounded-xl bg-slate-100 border border-slate-200 mb-4">
        <div class="max-w-xs mx-auto aspect-[80/56]">${type === 'id' ? SCAN_THUMB_SVG.id() : SCAN_THUMB_SVG.pdf(name)}</div>
      </div>
      <div class="flex items-center justify-between text-xs">
        <span class="font-semibold text-slate-800">${escapeHtml(name)}</span>
        ${getStatusPill('Validated')}
      </div>
      <div class="mt-4 flex justify-end">
        <button onclick="closeModal()" class="px-4 py-2 rounded-lg bg-civic-navy text-white text-xs font-semibold">Close Preview</button>
      </div>
    </div>
  `);
}

function removeIntakeFile(id) {
  state.intakeFiles = state.intakeFiles.filter(f => f.id !== id);
  saveState();
  render();
}

function runManualBackup() {
  if (backupRunning) return;
  backupRunning = true;
  backupProgress = 15;
  render();
  const timer = setInterval(() => {
    backupProgress += 25;
    if (backupProgress >= 100) {
      clearInterval(timer);
      backupRunning = false;
      const nextNum = 92 + (state.backups.length - 2);
      const id = `BKP-0${nextNum}`;
      const nowTime = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
      state.backups.unshift({
        id,
        timestamp: `Dec 12, 2026 • ${nowTime}`,
        type: 'Manual',
        location: 'Secondary Office Drive + Free LGU Google Drive',
        size: '144 MB',
        status: 'Successful'
      });
      logAudit('Backups', 'backup', `${getCurrentUser().username} executed manual backup ${id} (144 MB)`);
      saveState();
      render();
      showToast(`Backup ${id} completed and synced.`, 'success');
    } else {
      render();
    }
  }, 280);
}

function saveIntakeDraft() {
  state.lastDraftSaved = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  saveState();
  render();
  showToast(`Draft saved at ${state.lastDraftSaved}.`, 'info');
}

function startIntakeForClient(clientId) {
  const c = state.clients.find(x => x.id === clientId);
  closeModal();
  if (!c) return;
  state.selectedIntakeClientId = c.id;
  state.intakeForm.barangay = c.barangay;
  state.intakeForm.mobile = c.mobile;
  navigate('intake');
}

function submitIntakeRecord() {
  const rawMob = state.intakeForm.mobile.replace(/\D/g, '');
  const errEl = document.getElementById('intake-mobile-err');
  if (!/^09\d{9}$/.test(rawMob)) {
    if (errEl) errEl.classList.remove('hidden');
    showToast('Please fix the mobile number format (09XXXXXXXXX).', 'error');
    return;
  }
  const client = state.clients.find(c => c.id === state.selectedIntakeClientId) || state.clients[0];
  const newCaseId = `AICS-2026-0${19 + state.cases.length}`;
  const user = getCurrentUser();
  state.cases.unshift({
    id: newCaseId,
    clientId: client.id,
    clientName: client.name,
    sector: client.sector,
    barangay: state.intakeForm.barangay,
    type: state.intakeForm.assistanceType,
    status: 'For Approval',
    stage: 3,
    scansCount: state.intakeFiles.length,
    time: 'Just now',
    assessedBy: user.name,
    focalReviewer: 'Elena Cruz',
    initials: client.initials,
    notes: state.intakeForm.notes,
    remarks: '',
    proofs: state.intakeFiles.map((f, i) => ({ id: `${newCaseId}_p${i}`, name: f.name, size: f.size, type: f.type }))
  });
  state.kpis.forApproval += 1;
  state.selectedCaseId = newCaseId;
  logAudit('Uploads', 'upload', `${user.username} submitted GIS Intake ${newCaseId} for ${client.name}`);
  saveState();
  showToast(`Case ${newCaseId} saved and sent to Approval Queue!`, 'success');
  navigate('assistance', { caseId: newCaseId });
}
