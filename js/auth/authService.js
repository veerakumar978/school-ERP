import { MockUsers } from './mockData.js';
import { SessionManager } from './sessionManager.js';
import { ValidationService } from '../utils/validation.js';
import { RememberMeManager } from './rememberMeManager.js';

// Prepares authentication logs list
const auditLogs = [];

/**
 * Authentication Service
 * Main access controller separating business rules from views.
 */
export const AuthService = {
  /**
   * Performs authentication matching and session setup
   * @param {string} role 
   * @param {object} inputData 
   * @param {boolean} rememberMe 
   * @returns {Promise<{success: boolean, profile?: object, errorField?: string, errorMessage?: string}>}
   */
  async login(role, inputData, rememberMe = false) {
    // 1. Validate Form Inputs
    const validation = ValidationService.validateLogin(role, inputData);
    if (!validation.isValid) {
      return {
        success: false,
        errorField: validation.errorField,
        errorMessage: validation.errorMessage
      };
    }

    try {
      // 2. Fetch authenticated profile from Express PostgreSQL API
      let apiBase = '';
      if (typeof window !== 'undefined' && window.location && window.location.origin) {
        if (window.location.origin.startsWith('http')) {
          apiBase = window.location.origin;
        } else {
          apiBase = 'http://10.90.176.211:8000';
        }
      } else {
        apiBase = 'http://localhost:8000';
      }

      const response = await fetch(`${apiBase}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role,
          username: inputData.username || inputData.adminName || inputData.teacherName || '',
          password: inputData.password || '',
          studentName: inputData.studentName || '',
          rollNumber: inputData.rollNumber || ''
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        return {
          success: false,
          errorMessage: errorData.errorMessage || "Authentication failed."
        };
      }

      const result = await response.json();
      if (!result.success) {
        return {
          success: false,
          errorMessage: result.errorMessage,
          errorField: result.errorField
        };
      }

      const cleanedRole = role.toLowerCase();

      // 3. Set Up Remember Me
      if (rememberMe) {
        RememberMeManager.save(cleanedRole, inputData);
      } else {
        RememberMeManager.clear(cleanedRole);
      }

      // 4. Create Session
      SessionManager.createSession(cleanedRole, result.profile);

      return {
        success: true,
        profile: result.profile
      };

    } catch (e) {
      console.warn("Server auth unreachable, evaluating local credentials fallback:", e);
      const cleanedRole = role.toLowerCase();
      let matchedUser = null;

      if (cleanedRole === 'student') {
        const rNum = (inputData.rollNumber || '').trim();
        const sName = (inputData.studentName || '').trim().toLowerCase();
        if (MockUsers.student.rollNumber === rNum || MockUsers.student.studentName.toLowerCase() === sName || !rNum) {
          matchedUser = MockUsers.student;
        } else if (MockUsers.studentFallback.rollNumber === rNum || MockUsers.studentFallback.studentName.toLowerCase() === sName) {
          matchedUser = MockUsers.studentFallback;
        }
      } else if (cleanedRole === 'teacher') {
        matchedUser = MockUsers.teacher;
      } else if (cleanedRole === 'admin') {
        matchedUser = MockUsers.admin;
      }

      if (matchedUser) {
        if (rememberMe) RememberMeManager.save(cleanedRole, inputData);
        SessionManager.createSession(cleanedRole, matchedUser);
        return {
          success: true,
          profile: matchedUser
        };
      }

      return {
        success: false,
        errorMessage: "Network error: Connection to server failed. Please check network."
      };
    }
  },

  /**
   * Log out active session
   */
  logout() {
    const profile = SessionManager.getProfile();
    if (profile) {
      this._logAccess(profile.role, profile.name, true, "LOGOUT");
    }
    SessionManager.destroySession();
  },

  /**
   * Audit log helper
   * @private
   */
  _logAccess(role, name, success, type = "LOGIN") {
    const log = {
      timestamp: new Date().toISOString(),
      type,
      role,
      username: name,
      status: success ? "SUCCESS" : "FAILURE"
    };
    auditLogs.push(log);
    console.info('[AUTH AUDIT LOG]', log);
  },

  /**
   * Retrieve session audit records
   * @returns {object[]}
   */
  getAuditLogs() {
    return [...auditLogs];
  }
};
