// =========================================================================
// Global Event Listeners (Ctrl+K, Escape, Popover Close, Inactivity)
// =========================================================================
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    if (state.loggedInUser && state.currentScreen !== 'login') {
      e.preventDefault();
      commandOpen = !commandOpen;
      render();
      if (commandOpen) {
        setTimeout(() => {
          const i = document.getElementById('cmd-search-input');
          if (i) i.focus();
        }, 30);
      }
    }
  } else if (e.key === 'Escape') {
    if (commandOpen || profilePopoverOpen || notifPopoverOpen) {
      commandOpen = false;
      profilePopoverOpen = false;
      notifPopoverOpen = false;
      render();
    }
    closeModal();
  }
});

document.addEventListener('click', (e) => {
  if (profilePopoverOpen && !e.target.closest('[data-popover="profile"]')) {
    profilePopoverOpen = false;
    render();
  }
  if (notifPopoverOpen && !e.target.closest('[data-popover="notif"]')) {
    notifPopoverOpen = false;
    render();
  }
});

['click', 'keydown', 'mousemove'].forEach(ev => {
  document.addEventListener(ev, () => resetInactivityTimer(), { passive: true });
});

// =========================================================================
// Main Render Dispatch (with Search Input Focus Preservation)
// =========================================================================
function render(focusId = null) {
  const root = document.getElementById('app');
  if (!root) return;

  if (!state.loggedInUser || state.currentScreen === 'login') {
    root.innerHTML = renderLoginScreen();
    return;
  }

  switch (state.currentScreen) {
    case 'dashboard': root.innerHTML = renderDashboard(); break;
    case 'clients': root.innerHTML = renderClientsScreen(); break;
    case 'intake': root.innerHTML = renderIntakeScreen(); break;
    case 'assistance': root.innerHTML = renderAssistanceScreen(); break;
    case 'reports': root.innerHTML = renderReportsScreen(); break;
    case 'users': root.innerHTML = renderUsersScreen(); break;
    case 'backup': root.innerHTML = renderBackupScreen(); break;
    case 'syslogs': root.innerHTML = renderSystemLogsScreen(); break;
    default: root.innerHTML = renderDashboard();
  }

  if (focusId) {
    const el = document.getElementById(focusId);
    if (el) {
      el.focus();
      const len = el.value.length;
      if (el.setSelectionRange) el.setSelectionRange(len, len);
    }
  }
}

async function initializeApp() {
  try {
    const response = await fetch('/api/state');
    if (!response.ok) throw new Error(`State load failed with HTTP ${response.status}`);

    const savedState = await response.json();
    if (savedState) {
      state = { ...getInitialState(), ...savedState };
    } else {
      await writeStateToServer(JSON.stringify(state));
    }
    serverPersistenceEnabled = true;
  } catch (error) {
    console.error('SQLite persistence is unavailable; using browser storage.', error);
    serverPersistenceEnabled = false;
  }

  render();
  resetInactivityTimer();
  if (!serverPersistenceEnabled) {
    showToast('SQLite server unavailable. Changes are saved only in this browser.', 'warning');
  }
}

initializeApp();


