import { SessionManager } from './sessionManager.js';
import { PermissionManager } from './permissionManager.js';

/**
 * Route Guard
 * Prevents direct URL/DOM manipulation access to protected layouts.
 */
export const RouteGuard = {
  /**
   * Enforces screen-level routing protection.
   * Ensures that dashboard is hidden and login is shown if there is no session.
   * @param {function} onLoggedOut - callback function when logged out
   * @param {function} onLoggedIn - callback function when session is restored
   */
  enforce(onLoggedOut, onLoggedIn) {
    const loginScreen = document.getElementById('login-screen');
    const dashboardScreen = document.getElementById('dashboard-screen');

    if (!SessionManager.isActive()) {
      // 1. Hide Dashboard & Show Login
      if (dashboardScreen) dashboardScreen.classList.add('hide');
      if (loginScreen) {
        loginScreen.classList.remove('hide');
        loginScreen.style.opacity = '1';
        loginScreen.style.transform = 'scale(1)';
      }
      if (onLoggedOut) onLoggedOut();
      return false;
    } else {
      // 2. Hide Login & Show Dashboard
      if (loginScreen) loginScreen.classList.add('hide');
      if (dashboardScreen) {
        dashboardScreen.classList.remove('hide');
        dashboardScreen.style.opacity = '1';
      }
      if (onLoggedIn) {
        const profile = SessionManager.getProfile();
        onLoggedIn(profile);
      }
      return true;
    }
  },

  /**
   * Enforces view-level routing checks within the dashboard tabs
   * @param {string} view 
   * @returns {boolean}
   */
  canAccessView(view) {
    const session = SessionManager.getSession();
    if (!session) return false;
    return PermissionManager.isAllowed(session.role, view);
  }
};
