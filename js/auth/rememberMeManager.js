import { StorageService } from '../utils/storage.js';

const KEY_PREFIX = 'inx_remember_';

/**
 * Remember Me Manager
 * Persists and retrieves saved credentials per role
 */
export const RememberMeManager = {
  /**
   * Save credentials for a role
   * @param {string} role 
   * @param {object} credentials 
   */
  save(role, credentials) {
    if (!role) return;
    const key = `${KEY_PREFIX}${role}`;
    StorageService.setLocal(key, credentials);
  },

  /**
   * Get saved credentials for a role
   * @param {string} role 
   * @returns {object|null}
   */
  get(role) {
    if (!role) return null;
    const key = `${KEY_PREFIX}${role}`;
    return StorageService.getLocal(key);
  },

  /**
   * Clear saved credentials for a role
   * @param {string} role 
   */
  clear(role) {
    if (!role) return;
    const key = `${KEY_PREFIX}${role}`;
    StorageService.removeLocal(key);
  }
};
