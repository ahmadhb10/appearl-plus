/**
 * APPEARL PLUS - Admin Auth Module
 */

const Admin = {

  requireAuth() {
    if (!Storage.isAdminLoggedIn()) {
      window.location.href = 'login.html';
    }
  },

  login(username, password) {
    const cfg = Storage.getSettings();
    const validUser = APPEARL_CONFIG.adminUsername;
    const validPass = APPEARL_CONFIG.adminPassword;

    if (username === validUser && password === validPass) {
      Storage.setSession(username);
      return { success: true };
    }
    return { success: false, error: 'Invalid username or password.' };
  },

  logout() {
    Storage.clearSession();
    window.location.href = 'login.html';
  },

  getCurrentUser() {
    return Storage.getSession()?.username || 'Owner';
  },
};
