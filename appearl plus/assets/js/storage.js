/**
 * APPEARL PLUS - Storage Module
 * Reusable localStorage helpers for all data operations.
 * 
 * LIMITATION: localStorage is browser-specific.
 * Data stored here is ONLY available in this browser on this device.
 * Orders placed on one device cannot be tracked from another device.
 */

const Storage = {

  // ─── Core Helpers ─────────────────────────────────────────────────────────

  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      console.warn(`[Storage] Failed to read key "${key}":`, e.message);
      return fallback;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      if (e.name === 'QuotaExceededError') {
        console.error('[Storage] localStorage quota exceeded. Clear some data.');
        Utils.showToast('Storage full. Please contact support or clear old data.', 'danger');
      } else {
        console.error(`[Storage] Failed to write key "${key}":`, e.message);
      }
      return false;
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.warn(`[Storage] Failed to remove key "${key}":`, e.message);
    }
  },

  // ─── Products ─────────────────────────────────────────────────────────────

  getProducts() {
    return this.get(APPEARL_CONFIG.keys.products, []);
  },

  saveProducts(products) {
    return this.set(APPEARL_CONFIG.keys.products, products);
  },

  getProduct(id) {
    return this.getProducts().find(p => p.id === id) || null;
  },

  addProduct(product) {
    const products = this.getProducts();
    products.unshift(product);
    return this.saveProducts(products);
  },

  updateProduct(id, updates) {
    const products = this.getProducts();
    const idx = products.findIndex(p => p.id === id);
    if (idx === -1) return false;
    products[idx] = { ...products[idx], ...updates, updatedAt: new Date().toISOString() };
    return this.saveProducts(products);
  },

  deleteProduct(id) {
    const products = this.getProducts().filter(p => p.id !== id);
    return this.saveProducts(products);
  },

  // ─── Cart ─────────────────────────────────────────────────────────────────

  getCart() {
    return this.get(APPEARL_CONFIG.keys.cart, []);
  },

  saveCart(cart) {
    return this.set(APPEARL_CONFIG.keys.cart, cart);
  },

  addToCart(item) {
    const cart = this.getCart();
    // Match by product id + size + color
    const existing = cart.find(
      c => c.productId === item.productId && c.size === item.size && c.color === item.color
    );
    if (existing) {
      existing.quantity += item.quantity;
    } else {
      cart.push({ ...item, cartId: Utils.generateId('CI') });
    }
    return this.saveCart(cart);
  },

  updateCartItem(cartId, quantity) {
    const cart = this.getCart();
    const item = cart.find(c => c.cartId === cartId);
    if (!item) return false;
    if (quantity <= 0) {
      return this.removeCartItem(cartId);
    }
    item.quantity = quantity;
    return this.saveCart(cart);
  },

  removeCartItem(cartId) {
    const cart = this.getCart().filter(c => c.cartId !== cartId);
    return this.saveCart(cart);
  },

  clearCart() {
    return this.saveCart([]);
  },

  getCartCount() {
    return this.getCart().reduce((sum, item) => sum + item.quantity, 0);
  },

  getCartTotal() {
    return this.getCart().reduce((sum, item) => sum + (item.price * item.quantity), 0);
  },

  // ─── Orders ───────────────────────────────────────────────────────────────

  getOrders() {
    return this.get(APPEARL_CONFIG.keys.orders, []);
  },

  saveOrders(orders) {
    return this.set(APPEARL_CONFIG.keys.orders, orders);
  },

  getOrder(orderId) {
    return this.getOrders().find(o => o.orderId === orderId) || null;
  },

  addOrder(order) {
    const orders = this.getOrders();
    orders.unshift(order);
    return this.saveOrders(orders);
  },

  updateOrderStatus(orderId, status) {
    const orders = this.getOrders();
    const idx = orders.findIndex(o => o.orderId === orderId);
    if (idx === -1) return false;
    orders[idx].status = status;
    orders[idx].updatedAt = new Date().toISOString();
    return this.saveOrders(orders);
  },

  deleteOrder(orderId) {
    const orders = this.getOrders().filter(o => o.orderId !== orderId);
    return this.saveOrders(orders);
  },

  // ─── Settings ─────────────────────────────────────────────────────────────

  getSettings() {
    const defaults = {
      storeName: APPEARL_CONFIG.storeName,
      whatsApp: APPEARL_CONFIG.ownerWhatsApp,
      email: APPEARL_CONFIG.storeEmail,
      phone: APPEARL_CONFIG.storePhone,
      address: APPEARL_CONFIG.storeAddress,
      deliveryFee: APPEARL_CONFIG.deliveryFee,
      description: APPEARL_CONFIG.storeDescription,
      currency: APPEARL_CONFIG.currency,
      social: APPEARL_CONFIG.social,
    };
    return { ...defaults, ...this.get(APPEARL_CONFIG.keys.settings, {}) };
  },

  saveSettings(settings) {
    return this.set(APPEARL_CONFIG.keys.settings, settings);
  },

  // ─── Admin Session ────────────────────────────────────────────────────────

  getSession() {
    const session = this.get(APPEARL_CONFIG.keys.session, null);
    if (!session) return null;
    if (Date.now() > session.expiresAt) {
      this.clearSession();
      return null;
    }
    return session;
  },

  setSession(username) {
    return this.set(APPEARL_CONFIG.keys.session, {
      username,
      loggedInAt: Date.now(),
      expiresAt: Date.now() + APPEARL_CONFIG.sessionDuration,
    });
  },

  clearSession() {
    this.remove(APPEARL_CONFIG.keys.session);
  },

  isAdminLoggedIn() {
    return this.getSession() !== null;
  },

  // ─── Export / Import ──────────────────────────────────────────────────────

  exportData(type) {
    let data, filename;
    if (type === 'products') {
      data = this.getProducts();
      filename = `appearl-products-${Date.now()}.json`;
    } else if (type === 'orders') {
      data = this.getOrders();
      filename = `appearl-orders-${Date.now()}.json`;
    } else {
      return;
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  },

  importData(type, jsonString) {
    try {
      const data = JSON.parse(jsonString);
      if (!Array.isArray(data)) throw new Error('Expected an array.');
      if (type === 'products') {
        this.saveProducts(data);
      } else if (type === 'orders') {
        this.saveOrders(data);
      }
      return { success: true, count: data.length };
    } catch (e) {
      return { success: false, error: e.message };
    }
  },
};
