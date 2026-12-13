const STORAGE_KEY = 'mswdo_cares_proto_v3';
const DEMO_PASS = 'mswdo2026';

const BARANGAYS = [
  'Alalum', 'Antipolo', 'Balimbing', 'Banaba', 'Bayanan',
  'Danglayan', 'Del Pilar', 'Gelerang Kawayan', 'Ilat North', 'Ilat South',
  'Kaingin', 'Laurel', 'Malaking Pook', 'Mataas na Lupa', 'Natunuan North',
  'Natunuan South', 'Padre Castillo', 'Palsahingin', 'Pila', 'Poblacion',
  'Pook ni Banal', 'Pook ni Kapitan', 'Resplandor', 'Sambat', 'San Antonio',
  'San Mariano', 'San Mateo', 'Santa Elena', 'Santo Niño'
];

const SECTORS = [
  'Senior Citizen', 'PWD', 'Solo Parent', 'Women',
  'Children', 'CICL', 'LGBTQ+', 'Indigent'
];

const MUNICIPAL_SEAL_SVG = `
  <svg viewBox="0 0 64 64" class="w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-label="San Pascual Seal">
    <circle cx="32" cy="32" r="30" fill="#FDE68A" stroke="#D97706" stroke-width="2.5"/>
    <circle cx="32" cy="32" r="24" fill="#0F2544" stroke="#F59E0B" stroke-width="1.5"/>
    <path d="M32 16 L44 21 V32 C44 40 38.5 45.5 32 48 C25.5 45.5 20 40 20 32 V21 Z" fill="#1D4ED8" stroke="#FDE68A" stroke-width="1.5"/>
    <path d="M32 25 C30 22 25 22.5 25 26.5 C25 30.5 32 35 32 35 C32 35 39 30.5 39 26.5 C39 22.5 34 22 32 25 Z" fill="#FDE68A"/>
  </svg>`;

const DOCUMENT_THUMBNAILS = {
  pdf: (label = 'DOC') => `
    <svg viewBox="0 0 80 56" class="w-full h-full rounded-md border border-slate-200 bg-slate-50" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="72" height="48" rx="4" fill="#FFFFFF" stroke="#E2E8F0"/>
      <rect x="10" y="10" width="22" height="6" rx="2" fill="#DC2626"/>
      <text x="21" y="15" text-anchor="middle" font-size="4.5" font-weight="700" fill="#FFFFFF" font-family="Arial">PDF</text>
      <rect x="10" y="21" width="56" height="3" rx="1.5" fill="#CBD5E1"/>
      <rect x="10" y="27" width="48" height="3" rx="1.5" fill="#E2E8F0"/>
      <rect x="10" y="33" width="52" height="3" rx="1.5" fill="#E2E8F0"/>
      <rect x="10" y="40" width="28" height="3" rx="1.5" fill="#94A3B8"/>
      <circle cx="62" cy="41" r="5" fill="#CCFBF1" stroke="#0D9488" stroke-width="1"/>
      <path d="M59.5 41 L61.2 42.8 L64.8 39.2" fill="none" stroke="#0D9488" stroke-width="1.2" stroke-linecap="round"/>
    </svg>`,
  id: () => `
    <svg viewBox="0 0 80 56" class="w-full h-full rounded-md border border-slate-200 bg-blue-50" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="72" height="48" rx="5" fill="#EFF6FF" stroke="#BFDBFE"/>
      <rect x="4" y="4" width="72" height="11" rx="4" fill="#1D4ED8"/>
      <text x="40" y="11.5" text-anchor="middle" font-size="4.8" font-weight="700" fill="#FFFFFF" font-family="Arial">REPUBLIC OF THE PHILIPPINES • ID</text>
      <rect x="10" y="21" width="18" height="22" rx="3" fill="#CBD5E1"/>
      <circle cx="19" cy="28" r="4" fill="#64748B"/>
      <path d="M12.5 40 C13.5 34.5 24.5 34.5 25.5 40" fill="#64748B"/>
      <rect x="33" y="22" width="34" height="3.5" rx="1.5" fill="#1E293B"/>
      <rect x="33" y="29" width="26" height="2.8" rx="1.4" fill="#64748B"/>
      <rect x="33" y="35" width="30" height="2.8" rx="1.4" fill="#94A3B8"/>
      <rect x="33" y="41" width="19" height="2.5" rx="1.2" fill="#0D9488"/>
    </svg>`
};
const SCAN_THUMB_SVG = DOCUMENT_THUMBNAILS;

const ITCR_HISTORY = {
  'December 2026': null,
  'November 2026': [
    { sector: 'Senior Citizens', walkIns: 38, approved: 34, rejected: 1, pending: 3, color: '#2563EB' },
    { sector: 'PWD', walkIns: 24, approved: 21, rejected: 0, pending: 3, color: '#0D9488' },
    { sector: 'Solo Parents', walkIns: 17, approved: 15, rejected: 0, pending: 2, color: '#D97706' },
    { sector: 'Women & Children', walkIns: 29, approved: 25, rejected: 2, pending: 2, color: '#7C3AED' }
  ],
  'October 2026': [
    { sector: 'Senior Citizens', walkIns: 35, approved: 31, rejected: 1, pending: 3, color: '#2563EB' },
    { sector: 'PWD', walkIns: 22, approved: 19, rejected: 1, pending: 2, color: '#0D9488' },
    { sector: 'Solo Parents', walkIns: 16, approved: 14, rejected: 0, pending: 2, color: '#D97706' },
    { sector: 'Women & Children', walkIns: 27, approved: 24, rejected: 1, pending: 2, color: '#7C3AED' }
  ]
};

// =========================================================================
// Initial Prototype State (Illustrative / Fictional Data per RA 10173)
// =========================================================================
function getInitialState() {
  return {
    loggedInUser: null,
    currentScreen: 'login',
    clientsTab: 'master',
    clientSearch: '',
    clientBarangayFilter: 'All',
    clientSectorFilter: 'All',
    duplicateDismissed: false,
    dashboardVolumeMode: 'week',
    hoveredBarIndex: 0,
    dashboardRecentFilter: 'All',
    selectedIntakeClientId: 'CL-00102',
    lastDraftSaved: '9:42 AM',
    intakeForm: {
      householdSize: '4 Members',
      monthlyIncome: 'PHP 6,500',
      barangay: 'Poblacion',
      mobile: '0917-555-0142',
      notes: 'Walk-in AICS medical request; hospital balance pending verification.',
      assistanceType: 'AICS Medical'
    },
    intakeFiles: [
      { id: 'f1', name: 'Medical_Certificate.pdf', size: '1.2 MB', type: 'pdf', status: 'Validated' },
      { id: 'f2', name: 'Clinical_Abstract.pdf', size: '2.4 MB', type: 'pdf', status: 'Validated' },
      { id: 'f3', name: 'Senior_Valid_ID.jpg', size: '840 KB', type: 'id', status: 'Validated' }
    ],
    assistFilter: 'All',
    selectedCaseId: 'AICS-2026-014',
    reportPeriod: 'December 2026',
    reportSector: 'All',
    reportBarangay: 'All',
    usersTab: 'accounts',
    auditFilter: 'All',
    auditSearch: '',
    loginFailedAttempts: 0,
    loginLocked: false,
    loginError: '',
    kpis: {
      walkInsToday: 48,
      forAssessment: 12,
      forApproval: 7,
      approvedDec: 142,
      totalRegistered: 1482,
      driveUsedPct: 38,
      privacyEventsToday: 24,
      blockedAlerts: 1
    },
    users: [
      { id: 1, name: 'Corazon Mendoza', username: 'corazon_mendoza', role: 'MSWDO Head', roleKey: 'head', initials: 'CM', status: 'Active', lastLogin: 'Dec 12, 2026' },
      { id: 2, name: 'Marco Villanueva', username: 'marco_villanueva', role: 'IT Support', roleKey: 'it', initials: 'MV', status: 'Active', lastLogin: 'Dec 12, 2026' },
      { id: 3, name: 'Elena Cruz', username: 'elena_cruz', role: 'Focal Person', roleKey: 'focal', initials: 'EC', status: 'Active', lastLogin: 'Dec 12, 2026' },
      { id: 4, name: 'Liza Santos', username: 'liza_santos', role: 'Social Worker / Encoder', roleKey: 'sw', initials: 'LS', status: 'Active', lastLogin: 'Dec 12, 2026' },
      { id: 5, name: 'Rica Mae Bautista', username: 'rica_bautista', role: 'Info Desk Staff', roleKey: 'desk', initials: 'RB', status: 'Active', lastLogin: 'Dec 11, 2026' },
      { id: 6, name: 'Mark Reyes (GIP)', username: 'gip_temp01', role: 'Social Worker / Encoder', roleKey: 'sw', initials: 'MR', status: 'Inactive', lastLogin: 'Nov 30, 2026' }
    ],
    clients: [
      { id: 'CL-00102', name: 'Juan Dela Cruz', dob: '1962-04-12', dobLabel: 'Apr 12, 1962', barangay: 'Poblacion', sector: 'Senior Citizen', mobile: '0917-555-0142', lastAssistance: 'AICS Medical • Oct 2026', visits: 3, initials: 'JD', restrictedNotes: 'Senior indigent patient with hospital billing balance; clinical abstract & medical certificate verified under RA 10173.' },
      { id: 'CL-00103', name: 'Maria Santos', dob: '1988-08-24', dobLabel: 'Aug 24, 1988', barangay: 'Alalum', sector: 'Solo Parent', mobile: '0918-555-0189', lastAssistance: 'Financial • Aug 2026', visits: 2, initials: 'MS', restrictedNotes: 'Solo parent applying for crisis financial assistance; barangay certificate of indigency attached.' },
      { id: 'CL-00104', name: 'Pedro Reyes', dob: '1975-02-15', dobLabel: 'Feb 15, 1975', barangay: 'Banaba', sector: 'PWD', mobile: '0920-555-0211', lastAssistance: 'No Prior Record', visits: 1, initials: 'PR', restrictedNotes: 'First-time walk-in PWD client requesting medical assistance evaluation.' },
      { id: 'CL-00105', name: 'Ernesto Mendoza', dob: '1959-11-03', dobLabel: 'Nov 03, 1959', barangay: 'Bayanan', sector: 'Senior Citizen', mobile: '0919-555-0345', lastAssistance: 'Assistive Device • Sep 2026', visits: 2, initials: 'EM', restrictedNotes: 'Follow-up mobility aid (wheelchair) request; physician prescription validated.' },
      { id: 'CL-00106', name: 'Rosario Bautista', dob: '1968-06-19', dobLabel: 'Jun 19, 1968', barangay: 'San Mateo', sector: 'Women', mobile: '0915-555-0478', lastAssistance: 'AICS Medical • Nov 2026', visits: 2, initials: 'RB', restrictedNotes: 'Medical assistance request endorsed by Women’s sector focal person.' }
    ],
    visitors: [
      { id: 'VIS-048', time: '9:35 AM', name: 'Juan Dela Cruz', barangay: 'Poblacion', purpose: 'AICS Medical Assistance', clientId: 'CL-00102' },
      { id: 'VIS-047', time: '9:12 AM', name: 'Maria Santos', barangay: 'Alalum', purpose: 'Financial Assistance Follow-up', clientId: 'CL-00103' },
      { id: 'VIS-046', time: '8:48 AM', name: 'Ernesto Mendoza', barangay: 'Bayanan', purpose: 'Assistive Device Request', clientId: 'CL-00105' },
      { id: 'VIS-045', time: '8:20 AM', name: 'Rosario Bautista', barangay: 'San Mateo', purpose: 'AICS Medical Requirements', clientId: 'CL-00106' }
    ],
    cases: [
      {
        id: 'AICS-2026-014', clientId: 'CL-00102', clientName: 'Juan Dela Cruz', sector: 'Senior Citizen',
        barangay: 'Poblacion', type: 'AICS Medical', status: 'For Approval', stage: 4, scansCount: 3,
        time: '9:40 AM', assessedBy: 'Liza Santos', focalReviewer: 'Elena Cruz', initials: 'JD',
        notes: 'Hospital billing balance verified; complete supporting requirements attached.',
        remarks: '',
        proofs: [
          { id: 'p1', name: 'Medical_Certificate.pdf', size: '1.2 MB', type: 'pdf' },
          { id: 'p2', name: 'Clinical_Abstract.pdf', size: '2.4 MB', type: 'pdf' },
          { id: 'p3', name: 'Senior_Valid_ID.jpg', size: '840 KB', type: 'id' }
        ]
      },
      {
        id: 'AICS-2026-017', clientId: 'CL-00105', clientName: 'Ernesto Mendoza', sector: 'Senior Citizen',
        barangay: 'Bayanan', type: 'Assistive Device', status: 'For Approval', stage: 4, scansCount: 2,
        time: '8:50 AM', assessedBy: 'Liza Santos', focalReviewer: 'Elena Cruz', initials: 'EM',
        notes: 'Physician recommendation for standard folding wheelchair reviewed and endorsed.',
        remarks: '',
        proofs: [
          { id: 'p4', name: 'Doctor_Prescription.pdf', size: '980 KB', type: 'pdf' },
          { id: 'p5', name: 'Senior_ID_Copy.jpg', size: '760 KB', type: 'id' }
        ]
      },
      {
        id: 'AICS-2026-015', clientId: 'CL-00103', clientName: 'Maria Santos', sector: 'Solo Parent',
        barangay: 'Alalum', type: 'Financial Assistance', status: 'For Assessment', stage: 2, scansCount: 2,
        time: '9:15 AM', assessedBy: 'Liza Santos', focalReviewer: 'Pending', initials: 'MS',
        notes: 'Walk-in solo parent intake recorded; awaiting income verification note.',
        remarks: '',
        proofs: [
          { id: 'p6', name: 'Brgy_Indigency.pdf', size: '640 KB', type: 'pdf' },
          { id: 'p7', name: 'Solo_Parent_ID.jpg', size: '510 KB', type: 'id' }
        ]
      },
      {
        id: 'AICS-2026-018', clientId: 'CL-00106', clientName: 'Rosario Bautista', sector: 'Women',
        barangay: 'San Mateo', type: 'AICS Medical', status: 'For Approval', stage: 4, scansCount: 2,
        time: 'Dec 11', assessedBy: 'Liza Santos', focalReviewer: 'Elena Cruz', initials: 'RB',
        notes: 'Outpatient laboratory assistance packet checked and forwarded for Head approval.',
        remarks: '',
        proofs: [
          { id: 'p8', name: 'Lab_Request.pdf', size: '1.1 MB', type: 'pdf' },
          { id: 'p9', name: 'Valid_ID.jpg', size: '700 KB', type: 'id' }
        ]
      },
      {
        id: 'AICS-2026-011', clientId: 'CL-00104', clientName: 'Pedro Reyes', sector: 'PWD',
        barangay: 'Banaba', type: 'AICS Medical', status: 'Approved', stage: 4, scansCount: 3,
        time: 'Dec 11', assessedBy: 'Liza Santos', focalReviewer: 'Elena Cruz', initials: 'PR',
        notes: 'Verified PWD medical maintenance request.',
        remarks: 'Approved by Corazon Mendoza',
        proofs: [
          { id: 'p10', name: 'Medical_Certificate.pdf', size: '1.0 MB', type: 'pdf' },
          { id: 'p11', name: 'PWD_ID.jpg', size: '620 KB', type: 'id' }
        ]
      }
    ],
    itcrBase: [
      { sector: 'Senior Citizens', walkIns: 42, approved: 38, rejected: 1, pending: 3, color: '#2563EB' },
      { sector: 'PWD', walkIns: 28, approved: 24, rejected: 0, pending: 4, color: '#0D9488' },
      { sector: 'Solo Parents', walkIns: 19, approved: 17, rejected: 0, pending: 2, color: '#D97706' },
      { sector: 'Women & Children', walkIns: 31, approved: 28, rejected: 1, pending: 2, color: '#7C3AED' }
    ],
    backups: [
      { id: 'BKP-092', timestamp: 'Dec 12, 2026 • 6:00 PM', type: 'Scheduled', location: 'Secondary Office Drive + Free LGU Google Drive', size: '142 MB', status: 'Successful' },
      { id: 'BKP-091', timestamp: 'Dec 11, 2026 • 6:00 PM', type: 'Scheduled', location: 'Secondary Office Drive + Free LGU Google Drive', size: '139 MB', status: 'Successful' },
      { id: 'BKP-090', timestamp: 'Dec 10, 2026 • 6:00 PM', type: 'Manual', location: 'Secondary Office Drive', size: '138 MB', status: 'Successful' }
    ],
    auditLogs: [
      { date: 'Dec 12, 2026', time: '10:14 AM', user: 'corazon_mendoza', category: 'Approvals', icon: 'check', text: 'corazon_mendoza approved AICS-2026-014', badge: '', isAlert: false },
      { date: 'Dec 12, 2026', time: '09:42 AM', user: 'liza_santos', category: 'Uploads', icon: 'upload', text: 'liza_santos uploaded Clinical_Abstract.pdf', badge: '', isAlert: false },
      { date: 'Dec 12, 2026', time: '09:10 AM', user: 'rica_bautista', category: 'Security', icon: 'shield', text: 'Blocked unauthorized medical file access by rica_bautista', badge: 'RBAC Enforced', isAlert: true },
      { date: 'Dec 11, 2026', time: '06:00 PM', user: 'system', category: 'Backups', icon: 'backup', text: 'Scheduled daily backup BKP-092 completed (142 MB)', badge: '', isAlert: false },
      { date: 'Dec 11, 2026', time: '08:05 AM', user: 'marco_villanueva', category: 'Logins', icon: 'login', text: 'marco_villanueva signed in from IT Support PC', badge: '', isAlert: false }
    ]
  };
}
