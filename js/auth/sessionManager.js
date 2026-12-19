import { StorageService } from '../utils/storage.js';

const SESSION_KEY = 'inx_session_active';
const PROFILE_KEY = 'inx_session_profile';
const IDLE_LIMIT = 15 * 60 * 1000; // 15 minutes in milliseconds

let idleTimer = null;
let onTimeoutCallback = null;

/**
 * Session Manager
 * Governs active login lifecycles, profile details, and idle logout events
 */
export const SessionManager = {
  /**
   * Create a session for a user
   * @param {string} role 
   * @param {object} profile 
   */
  createSession(role, profile) {
    StorageService.setSession(SESSION_KEY, {
      role: role.toLowerCase(),
      createdAt: Date.now(),
      token: `mock_jwt_token_${role}_${Math.random().toString(36).substr(2, 9)}`,
      refreshToken: `mock_refresh_token_${role}_${Math.random().toString(36).substr(2, 9)}`
    });
    StorageService.setSession(PROFILE_KEY, profile);
    this.startIdleWatcher();
  },

  /**
   * Get active session metadata
   * @returns {object|null}
   */
  getSession() {
    return StorageService.getSession(SESSION_KEY);
  },

  /**
   * Get active user profile
   * @returns {object|null}
   */
  getProfile() {
    return StorageService.getSession(PROFILE_KEY);
  },

  /**
   * Check if a session is currently active
   * @returns {boolean}
   */
  isActive() {
    return !!this.getSession();
  },

  /**
   * Destroy the current session (Logout)
   * @param {boolean} isAutomatic
   */
  destroySession(isAutomatic = false) {
    StorageService.removeSession(SESSION_KEY);
    StorageService.removeSession(PROFILE_KEY);
    this.stopIdleWatcher();
    if (isAutomatic && onTimeoutCallback) {
      onTimeoutCallback();
    }
  },

  /**
   * Configure idle timeout callback
   * @param {function} callback 
   */
  onSessionTimeout(callback) {
    onTimeoutCallback = callback;
  },

  /**
   * Start tracking user activity for idle logout
   */
  startIdleWatcher() {
    this.stopIdleWatcher();
    if (!this.isActive()) return;

    const resetTimer = () => {
      clearTimeout(idleTimer);
      if (this.isActive()) {
        idleTimer = setTimeout(() => {
          console.warn('User idle timeout reached. Logging out.');
          this.destroySession(true);
        }, IDLE_LIMIT);
      }
    };

    // Events to monitor user activity
    window.addEventListener('mousemove', resetTimer);
    window.addEventListener('keydown', resetTimer);
    window.addEventListener('click', resetTimer);
    window.addEventListener('scroll', resetTimer);

    // Initial trigger
    resetTimer();

    // Store references to clean up later if needed
    this._activityListeners = { resetTimer };
  },

  /**
   * Stop tracking user activity
   */
  stopIdleWatcher() {
    clearTimeout(idleTimer);
    if (this._activityListeners) {
      window.removeEventListener('mousemove', this._activityListeners.resetTimer);
      window.removeEventListener('keydown', this._activityListeners.resetTimer);
      window.removeEventListener('click', this._activityListeners.resetTimer);
      window.removeEventListener('scroll', this._activityListeners.resetTimer);
      this._activityListeners = null;
    }
  }
};
