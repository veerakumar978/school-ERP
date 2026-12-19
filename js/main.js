import { AuthService } from './auth/authService.js';
import { SessionManager } from './auth/sessionManager.js';
import { RouteGuard } from './auth/routeGuard.js';
import { RememberMeManager } from './auth/rememberMeManager.js';
import { LoginCanvas } from './components/loginCanvas.js';
import { MockUsers } from './auth/mockData.js';
import { PermissionManager } from './auth/permissionManager.js';

let isFreshLoginAction = false;
let loginListenersBound = false;
let activeLoginRole = 'student';


const initBootstrap = () => {
  // Always destroy active session on page reload/refresh as requested by the user
  SessionManager.destroySession(false);

  // 1. Initialize Route Guard and screen transitions
  const isSessionActive = RouteGuard.enforce(
    () => {
      // Callback: Logged out / Login screen active
      initLoginUI();
    },
    (profile) => {
      // Callback: Logged in / Session restored
      initDashboardUI(profile);
    }
  );

  // Setup Global Logout Hook
  window.triggerAppLogout = () => {
    AuthService.logout();
    if (window._liveClockInterval) {
      clearInterval(window._liveClockInterval);
      window._liveClockInterval = null;
    }
    if (window.showToast) {
      window.showToast('success', 'Logged out successfully.');
    }
    window.scrollTo(0, 0);
    RouteGuard.enforce(() => {
      initLoginUI();
    });
  };
  
  // Register logout buttons from existing sidebars
  const sidebarLogoutBtn = document.getElementById('sidebar-logout-btn');
  if (sidebarLogoutBtn) {
    sidebarLogoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.triggerAppLogout();
    });
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initBootstrap);
} else {
  initBootstrap();
}

/**
 * Bootstraps the Login Screen View
 */
function initLoginUI() {
  // Render animated network canvas background
  const canvasElement = document.getElementById('login-canvas');
  if (canvasElement) {
    LoginCanvas.init(canvasElement);
  }

  // Set default role tab
  activeLoginRole = 'student';
  const roleTabs = document.querySelectorAll('.role-tab-btn');
  
  // Switch to role helper
  const selectRole = (role) => {
    activeLoginRole = role;
    
    // Toggle active classes on tabs
    roleTabs.forEach(btn => {
      const btnRole = btn.getAttribute('data-role');
      if (btnRole === role) {
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      }
    });

    // Toggle forms visibility & inputs state (enable/disable for submission)
    const fieldGroups = document.querySelectorAll('.form-fields-group');
    fieldGroups.forEach(group => {
      const groupRole = group.getAttribute('data-role');
      const inputs = group.querySelectorAll('input, select');
      
      if (groupRole === role) {
        group.classList.remove('hide');
        inputs.forEach(input => input.removeAttribute('disabled'));
      } else {
        group.classList.add('hide');
        inputs.forEach(input => input.setAttribute('disabled', 'true'));
      }
    });

    // Populate saved or pre-filled credentials
    populateCredentials(role);
    clearValidationErrors();
  };

  // Prefill helper
  const populateCredentials = (role) => {
    const remembered = RememberMeManager.get(role);
    const rememberCheckbox = document.getElementById('remember-me');

    if (rememberCheckbox) {
      rememberCheckbox.checked = !!remembered;
    }

    if (role === 'student') {
      const nameInp = document.getElementById('student-name');
      const rollInp = document.getElementById('student-roll');
      if (remembered) {
        nameInp.value = remembered.studentName || '';
        rollInp.value = remembered.rollNumber || '';
      } else {
        nameInp.value = MockUsers.student.studentName;
        rollInp.value = MockUsers.student.rollNumber;
      }
    } else if (role === 'teacher') {
      const nameInp = document.getElementById('teacher-name');
      const passInp = document.getElementById('teacher-password');
      const classSel = document.getElementById('teacher-class');
      if (remembered) {
        nameInp.value = remembered.teacherName || '';
        passInp.value = remembered.password || '';
        classSel.value = remembered.assignedClass || '6th';
      } else {
        nameInp.value = MockUsers.teacher.teacherName;
        passInp.value = MockUsers.teacher.password;
        classSel.value = MockUsers.teacher.assignedClass;
      }
    } else if (role === 'admin') {
      const nameInp = document.getElementById('admin-name');
      const passInp = document.getElementById('admin-password');
      if (remembered) {
        nameInp.value = remembered.adminName || '';
        passInp.value = remembered.password || '';
      } else {
        nameInp.value = MockUsers.admin.adminName;
        passInp.value = MockUsers.admin.password;
      }
    } else if (role === 'superadmin') {
      const userInp = document.getElementById('super-username');
      const passInp = document.getElementById('super-password');
      if (remembered) {
        userInp.value = remembered.username || '';
        passInp.value = remembered.password || '';
      } else {
        userInp.value = MockUsers.superadmin.username;
        passInp.value = MockUsers.superadmin.password;
      }
    }
  };

  // Form Submission Handler
  const loginForm = document.getElementById('login-form');
  const loginBtn = document.getElementById('login-btn');
  const btnText = loginBtn.querySelector('.btn-text');
  const spinner = loginBtn.querySelector('.spinner');

  // Bind login DOM listeners only once so logout -> re-login never duplicates submit/tab handlers
  if (!loginListenersBound) {
    loginListenersBound = true;

    // Assign tab click listeners
    roleTabs.forEach(btn => {
      btn.addEventListener('click', () => {
        const role = btn.getAttribute('data-role');
        selectRole(role);
      });
      // Keyboard navigation support
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const role = btn.getAttribute('data-role');
          selectRole(role);
        }
      });
    });

    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearValidationErrors();

      // Collect data based on active role
      const inputData = {};
      if (activeLoginRole === 'student') {
        inputData.studentName = document.getElementById('student-name').value;
        inputData.rollNumber = document.getElementById('student-roll').value;
      } else if (activeLoginRole === 'teacher') {
        inputData.teacherName = document.getElementById('teacher-name').value;
        inputData.password = document.getElementById('teacher-password').value;
        inputData.assignedClass = document.getElementById('teacher-class').value;
      } else if (activeLoginRole === 'admin') {
        inputData.adminName = document.getElementById('admin-name').value;
        inputData.password = document.getElementById('admin-password').value;
      } else if (activeLoginRole === 'superadmin') {
        inputData.username = document.getElementById('super-username').value;
        inputData.password = document.getElementById('super-password').value;
      }

      const rememberMe = document.getElementById('remember-me')?.checked || false;

      // Show loading sequence
      btnText.style.display = 'none';
      spinner.classList.remove('hide');
      loginBtn.disabled = true;

      const result = await AuthService.login(activeLoginRole, inputData, rememberMe);

      // End loading sequence
      btnText.style.display = 'block';
      spinner.classList.add('hide');
      loginBtn.disabled = false;

      if (result.success) {
        isFreshLoginAction = true;
        // Play crisp transition out animation
        const loginWrapper = document.getElementById('login-screen');
        loginWrapper.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
        loginWrapper.style.opacity = '0';
        loginWrapper.style.transform = 'scale(0.98)';

        setTimeout(() => {
          LoginCanvas.destroy(); // Clear animation loops to save CPU/battery
          RouteGuard.enforce(null, (profile) => {
            initDashboardUI(profile);
          });
        }, 200);
      } else {
        // Display error feedback on the interface
        showValidationError(result.errorMessage, result.errorField);
      }
    });

    // Handle Future Registration Dialog
    const signupLink = document.getElementById('signup-link');
    const signupModal = document.getElementById('signup-modal-placeholder');
    const closeSignupBtn = document.getElementById('close-signup-modal');

    if (signupLink && signupModal) {
      signupLink.addEventListener('click', (e) => {
        e.preventDefault();
        signupModal.classList.remove('hide');
      });
    }

    if (closeSignupBtn && signupModal) {
      closeSignupBtn.addEventListener('click', () => {
        signupModal.classList.add('hide');
      });
      // Close on click outside modal
      signupModal.addEventListener('click', (e) => {
        if (e.target === signupModal) {
          signupModal.classList.add('hide');
        }
      });
    }
  }

  // Always reset button state and default student selection on returning to login
  if (btnText) btnText.style.display = 'block';
  if (spinner) spinner.classList.add('hide');
  if (loginBtn) loginBtn.disabled = false;
  selectRole('student');
}

function getUniversalRoleName(role) {
  const r = role.toLowerCase();
  if (r === 'student' || r === 'parent') return 'Student';
  if (r === 'teacher') return 'Teacher';
  if (r === 'admin') return 'Admin';
  if (r === 'superadmin') return 'Super Admin';
  return 'User';
}

const ROLE_QUOTES = {
  student: [
    "Let's make today meaningful.",
    "Learning never stops.",
    "Every great achievement begins with discipline.",
    "Small progress every day creates extraordinary results.",
    "Knowledge grows through consistency.",
    "Stay curious. Stay humble. Keep learning."
  ],
  teacher: [
    "Teaching is the art of assisting discovery.",
    "To teach is to learn twice.",
    "Inspiring minds, shaping futures.",
    "Patience, persistence, and passion define a teacher.",
    "Knowledge is power, but character is key.",
    "A teacher affects eternity; they can never tell where their influence stops."
  ]
};

/**
 * Initializes the existing Dashboard views
 * @param {object} profile 
 */
function initDashboardUI(profile) {
  // Halt login background canvas loops and free system resources
  LoginCanvas.destroy();

  // Clear any existing idle watchers before starting a new session watchdog
  SessionManager.onSessionTimeout(() => {
    // Handle idle logout: show toast and redirect to login screen
    if (window.showToast) {
      window.showToast('warning', 'Session expired due to inactivity. Please login again.');
    }
    RouteGuard.enforce(() => {
      initLoginUI();
    });
  });

  // Re-render sidebar elements based on role permissions dynamically
  PermissionManager.renderSidebar(profile.role);

  // Setup sidebar events again, since it's dynamically populated!
  if (window.initSidebarController) {
    window.initSidebarController();
  }

  // Ensure logout button click event is bound directly to window.triggerAppLogout
  const logoutBtn = document.getElementById('sidebar-logout-btn');
  if (logoutBtn) {
    logoutBtn.onclick = (e) => {
      e.preventDefault();
      window.triggerAppLogout();
    };
  }

  // Get screen elements
  const loginScreen = document.getElementById('login-screen');
  const welcomeScreen = document.getElementById('welcome-screen');
  const welcomeGreeting = document.getElementById('welcome-greeting');
  const welcomeQuote = document.getElementById('welcome-quote');
  const dashboardScreen = document.getElementById('dashboard-screen');

  if (!welcomeScreen || !welcomeGreeting || !welcomeQuote) {
    // Fallback if welcome overlay elements not fully present
    if (window.initDashboard) {
      window.initDashboard(profile);
    }
    if (dashboardScreen) {
      dashboardScreen.classList.remove('hide');
    }
    return;
  }

  // Check if we came from a fresh login action
  const runAnimation = isFreshLoginAction;
  isFreshLoginAction = false; // Reset to avoid repeat runs

  const universalName = getUniversalRoleName(profile.role);

  if (!runAnimation) {
    // Direct load on page refresh (bypass typing animation for quick navigation)
    if (loginScreen) {
      loginScreen.classList.add('hide');
      loginScreen.style.setProperty('display', 'none', 'important');
      loginScreen.style.setProperty('height', '0px', 'important');
      loginScreen.style.setProperty('min-height', '0px', 'important');
      loginScreen.style.setProperty('max-height', '0px', 'important');
      loginScreen.style.setProperty('padding', '0px', 'important');
      loginScreen.style.setProperty('margin', '0px', 'important');
    }
    if (window.initDashboard) {
      window.initDashboard(profile);
    }
    if (dashboardScreen) {
      dashboardScreen.classList.remove('hide');
    }
    window.scrollTo(0, 0);
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
    const mainPanel = document.getElementById('main-content-panel');
    if (mainPanel) mainPanel.scrollTop = 0;
    const headerNameSpan = document.getElementById('student-display-name');
    if (headerNameSpan) {
      headerNameSpan.innerText = universalName;
    }
    welcomeScreen.classList.add('hide');
    return;
  }

  // Reset all style state properties mutated by previous logins/animations
  welcomeScreen.style.opacity = '';
  welcomeScreen.style.transition = '';
  
  welcomeGreeting.style.opacity = '';
  welcomeGreeting.style.transform = '';
  welcomeGreeting.style.transition = '';
  welcomeGreeting.innerText = '';
  
  welcomeQuote.style.opacity = '';
  welcomeQuote.style.transition = '';
  welcomeQuote.innerText = '';
  welcomeQuote.classList.add('hide');
  welcomeQuote.classList.remove('fade-in', 'fade-out');

  const greetingBox = document.querySelector('.greeting-box');
  if (greetingBox) {
    greetingBox.style.transform = '';
    greetingBox.style.transformOrigin = '';
    greetingBox.style.opacity = '';
    greetingBox.style.transition = '';
    greetingBox.classList.remove('morphing');
  }

  // Fresh Login Transition Sequence:
  // Initialize and render the dashboard immediately underneath so it is never blank white.
  if (loginScreen) {
    loginScreen.classList.add('hide');
    loginScreen.style.setProperty('display', 'none', 'important');
    loginScreen.style.setProperty('height', '0px', 'important');
    loginScreen.style.setProperty('min-height', '0px', 'important');
    loginScreen.style.setProperty('max-height', '0px', 'important');
    loginScreen.style.setProperty('padding', '0px', 'important');
    loginScreen.style.setProperty('margin', '0px', 'important');
  }
  if (dashboardScreen) {
    dashboardScreen.classList.remove('hide');
    dashboardScreen.style.opacity = '1';
  }
  const headerNameSpan = document.getElementById('student-display-name');
  if (headerNameSpan) {
    headerNameSpan.innerText = universalName;
  }
  try {
    if (window.initDashboard) {
      window.initDashboard(profile);
    }
  } catch (err) {
    console.error('Error during initDashboard:', err);
  }

  // Unconditional cleanup helper so welcome overlay can NEVER remain stuck on screen
  let welcomeDismissed = false;
  const dismissWelcome = () => {
    if (welcomeDismissed) return;
    welcomeDismissed = true;
    welcomeScreen.classList.add('hide');
    welcomeScreen.classList.remove('fade-out');
    if (greetingBox) {
      greetingBox.classList.remove('morphing');
      greetingBox.style.transform = '';
      greetingBox.style.opacity = '';
      greetingBox.style.transition = '';
    }
    if (dashboardScreen) {
      dashboardScreen.classList.remove('hide');
      dashboardScreen.style.opacity = '1';
    }
    if (loginScreen) {
      loginScreen.classList.add('hide');
      loginScreen.style.setProperty('display', 'none', 'important');
    }
    window.scrollTo(0, 0);
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
    const mainPanel = document.getElementById('main-content-panel');
    if (mainPanel) mainPanel.scrollTop = 0;
  };

  // Show greeting text immediately (avoid rAF typewriter hang on white background)
  welcomeScreen.classList.remove('hide', 'fade-out');
  welcomeGreeting.innerHTML = `Hello,<br><span class="highlight-name"></span>`;
  const highlightSpan = welcomeGreeting.querySelector('.highlight-name');
  if (highlightSpan) highlightSpan.textContent = universalName;

  const roleKey = profile.role.toLowerCase();
  const isStudentOrTeacher = roleKey === 'student' || roleKey === 'parent' || roleKey === 'teacher';
  if (isStudentOrTeacher) {
    const quoteList = ROLE_QUOTES[roleKey === 'parent' ? 'student' : roleKey] || ROLE_QUOTES.student;
    welcomeQuote.innerText = quoteList[Math.floor(Math.random() * quoteList.length)];
    welcomeQuote.classList.remove('hide', 'fade-out');
    welcomeQuote.classList.add('fade-in');
  } else {
    welcomeQuote.classList.add('hide');
  }

  const holdMs = isStudentOrTeacher ? 800 : 450;
  setTimeout(() => {
    welcomeScreen.style.transition = 'opacity 0.35s ease-out';
    welcomeScreen.classList.add('fade-out');
    setTimeout(dismissWelcome, 380);
  }, holdMs);

  // Unconditional bulletproof safety net for BOTH desktop and mobile
  setTimeout(dismissWelcome, 1400);
}

/**
 * Custom Typewriter effect
 */
/**
 * Custom Typewriter effect typing names character-by-character inside spans
 */
function typeText(element, text, nameToHighlight, speed = 25, callback) {
  element.innerHTML = '';
  const startTime = performance.now();
  let completed = false;

  function finish() {
    if (completed) return;
    completed = true;
    element.innerHTML = '';
    const lines = text.split('\n');
    lines.forEach((l, idx) => {
      if (idx > 0) element.appendChild(document.createElement('br'));
      if (nameToHighlight && l.includes(nameToHighlight)) {
        const parts = l.split(nameToHighlight);
        if (parts[0]) element.appendChild(document.createTextNode(parts[0]));
        const span = document.createElement('span');
        span.className = 'highlight-name';
        span.textContent = nameToHighlight;
        element.appendChild(span);
        if (parts[1]) element.appendChild(document.createTextNode(parts[1]));
      } else {
        element.appendChild(document.createTextNode(l));
      }
    });
    if (callback) callback();
  }

  function renderFrame(now) {
    if (completed) return;
    const elapsed = now - startTime;
    const charCount = Math.min(text.length, Math.max(1, Math.floor(elapsed / speed)));

    const visibleSub = text.substring(0, charCount);
    const lines = visibleSub.split('\n');
    element.innerHTML = '';

    for (let li = 0; li < lines.length; li++) {
      if (li > 0) element.appendChild(document.createElement('br'));
      const line = lines[li];
      if (nameToHighlight && line.includes(nameToHighlight)) {
        const parts = line.split(nameToHighlight);
        if (parts[0]) element.appendChild(document.createTextNode(parts[0]));
        const span = document.createElement('span');
        span.className = 'highlight-name';
        span.textContent = nameToHighlight;
        element.appendChild(span);
        if (parts[1]) element.appendChild(document.createTextNode(parts[1]));
      } else {
        element.appendChild(document.createTextNode(line));
      }
    }

    if (charCount >= text.length) {
      completed = true;
      if (callback) callback();
    } else {
      requestAnimationFrame(renderFrame);
    }
  }

  requestAnimationFrame(renderFrame);

  // Safety fallback in case requestAnimationFrame is throttled or suspended
  setTimeout(() => {
    finish();
  }, Math.max(text.length * speed + 200, 600));
}


/**
 * Show inline error messages below form
 */
function showValidationError(message, fieldId) {
  const errorBox = document.getElementById('login-validation-error');
  if (errorBox) {
    errorBox.innerText = message;
    errorBox.classList.remove('hide');
  }

  if (fieldId) {
    const el = document.getElementById(fieldId);
    if (el) {
      el.classList.add('input-error');
      // Remove red border on input
      el.addEventListener('input', function handleInput() {
        el.classList.remove('input-error');
        el.removeEventListener('input', handleInput);
        if (errorBox) errorBox.classList.add('hide');
      });
    }
  }
}

/**
 * Clear any active validation states
 */
function clearValidationErrors() {
  const errorBox = document.getElementById('login-validation-error');
  if (errorBox) {
    errorBox.classList.add('hide');
    errorBox.innerText = '';
  }
  const errorFields = document.querySelectorAll('.input-error');
  errorFields.forEach(el => el.classList.remove('input-error'));
}
