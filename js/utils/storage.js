/**
 * Storage Service - Wraps web storage APIs
 * Provides easy hooks for future data encryption (e.g., AES-256)
 */
export const StorageService = {
  /**
   * Get item from localStorage
   * @param {string} key 
   * @returns {any}
   */
  getLocal(key) {
    try {
      const data = localStorage.getItem(key);
      if (!data) return null;
      // Hook for future decryption
      return JSON.parse(data);
    } catch (e) {
      console.error('Failed to parse storage item:', e);
      return null;
    }
  },

  /**
   * Set item in localStorage
   * @param {string} key 
   * @param {any} value 
   */
  setLocal(key, value) {
    try {
      const serialized = JSON.stringify(value);
      // Hook for future encryption
      localStorage.setItem(key, serialized);
    } catch (e) {
      console.error('Failed to set storage item:', e);
    }
  },

  /**
   * Remove item from localStorage
   * @param {string} key 
   */
  removeLocal(key) {
    localStorage.removeItem(key);
  },

  /**
   * Get item from sessionStorage
   * @param {string} key 
   */
  getSession(key) {
    try {
      const data = sessionStorage.getItem(key);
      if (!data) return null;
      return JSON.parse(data);
    } catch (e) {
      console.error('Failed to parse session storage item:', e);
      return null;
    }
  },

  /**
   * Set item in sessionStorage
   * @param {string} key 
   * @param {any} value 
   */
  setSession(key, value) {
    try {
      const serialized = JSON.stringify(value);
      sessionStorage.setItem(key, serialized);
    } catch (e) {
      console.error('Failed to set session storage item:', e);
    }
  },

  /**
   * Remove item from sessionStorage
   * @param {string} key 
   */
  removeSession(key) {
    sessionStorage.removeItem(key);
  },

  /**
   * Clear all app storage
   */
  clearAll() {
    localStorage.clear();
    sessionStorage.clear();
  }
};
