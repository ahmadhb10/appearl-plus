/**
 * APPEARL PLUS - Utilities Module
 */

const Utils = {

  // ─── ID Generation ────────────────────────────────────────────────────────

  generateOrderId() {
    const now = new Date();
    const date = now.toISOString().slice(0, 10).replace(/-/g, '');
    const orders = Storage.getOrders();
    const seq = String(orders.length + 1).padStart(3, '0');
    return `AP-${date}-${seq}`;
  },

  generateId(prefix = 'ID') {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
  },

  // ─── Formatting ───────────────────────────────────────────────────────────

  formatCurrency(amount) {
    const settings = Storage.getSettings();
    const symbol = settings.currency || APPEARL_CONFIG.currency;
    return `${symbol}${Number(amount).toLocaleString('en-NG', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
  },

  formatDate(isoString) {
    if (!isoString) return '—';
    return new Date(isoString).toLocaleDateString('en-NG', {
      day: 'numeric', month: 'short', year: 'numeric',
    });
  },

  formatDateTime(isoString) {
    if (!isoString) return '—';
    return new Date(isoString).toLocaleString('en-NG', {
      day: 'numeric', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  },

  timeAgo(isoString) {
    const diff = Date.now() - new Date(isoString).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    return `${days}d ago`;
  },

  // ─── Validation ───────────────────────────────────────────────────────────

  isValidPhone(phone) {
    return /^(\+?234|0)[789][01]\d{8}$/.test(phone.replace(/\s/g, ''));
  },

  isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  },

  sanitize(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  },

  // ─── WhatsApp ─────────────────────────────────────────────────────────────

  buildWhatsAppUrl(message) {
    const settings = Storage.getSettings();
    const number = settings.whatsApp || APPEARL_CONFIG.ownerWhatsApp;
    const encoded = encodeURIComponent(message);
    return `https://wa.me/${number}?text=${encoded}`;
  },

  buildOrderMessage(order) {
    const lines = [];
    lines.push(`🛍️ *NEW ORDER — APPEARL PLUS*`);
    lines.push(`━━━━━━━━━━━━━━━━━━━━━━`);
    lines.push(`📋 Order ID: *${order.orderId}*`);
    lines.push(`📅 Date: ${Utils.formatDateTime(order.createdAt)}`);
    lines.push(``);
    lines.push(`👤 *Customer Details*`);
    lines.push(`Name: ${order.customer.name}`);
    lines.push(`Phone: ${order.customer.phone}`);
    lines.push(`Address: ${order.customer.address}`);
    lines.push(`City: ${order.customer.city}`);
    lines.push(`State: ${order.customer.state}`);
    if (order.customer.note) lines.push(`Note: ${order.customer.note}`);
    lines.push(``);
    lines.push(`🧾 *Order Items*`);
    order.items.forEach((item, i) => {
      lines.push(`${i + 1}. ${item.name}`);
      lines.push(`   Size: ${item.size} | Colour: ${item.color}`);
      lines.push(`   Qty: ${item.quantity} × ${Utils.formatCurrency(item.price)} = ${Utils.formatCurrency(item.price * item.quantity)}`);
    });
    lines.push(``);
    lines.push(`💰 *Order Summary*`);
    lines.push(`Subtotal: ${Utils.formatCurrency(order.subtotal)}`);
    lines.push(`Delivery: ${order.deliveryFee === 0 ? 'FREE' : Utils.formatCurrency(order.deliveryFee)}`);
    lines.push(`*TOTAL: ${Utils.formatCurrency(order.total)}*`);
    lines.push(``);
    lines.push(`━━━━━━━━━━━━━━━━━━━━━━`);
    lines.push(`Powered by APPEARL PLUS`);
    return lines.join('\n');
  },

  // ─── Toast Notifications ──────────────────────────────────────────────────

  showToast(message, type = 'success', duration = 3500) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container position-fixed bottom-0 end-0 p-3';
      container.style.zIndex = '9999';
      document.body.appendChild(container);
    }

    const id = `toast-${Date.now()}`;
    const icons = { success: 'check-circle-fill', danger: 'x-circle-fill', warning: 'exclamation-triangle-fill', info: 'info-circle-fill' };
    const icon = icons[type] || icons.info;

    const html = `
      <div id="${id}" class="toast align-items-center text-bg-${type} border-0 show" role="alert">
        <div class="d-flex">
          <div class="toast-body d-flex align-items-center gap-2">
            <i class="bi bi-${icon}"></i>
            ${Utils.sanitize(message)}
          </div>
          <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
      </div>`;
    container.insertAdjacentHTML('beforeend', html);

    const toastEl = document.getElementById(id);
    setTimeout(() => {
      toastEl?.classList.remove('show');
      setTimeout(() => toastEl?.remove(), 300);
    }, duration);
  },

  // ─── UI Helpers ───────────────────────────────────────────────────────────

  updateCartBadge() {
    const count = Storage.getCartCount();
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? 'inline-flex' : 'none';
    });
  },

  getStatusBadge(status) {
    const map = {
      'Pending':    { cls: 'warning',  icon: 'clock' },
      'Confirmed':  { cls: 'info',     icon: 'check' },
      'Processing': { cls: 'primary',  icon: 'gear' },
      'Shipped':    { cls: 'purple',   icon: 'truck' },
      'Delivered':  { cls: 'success',  icon: 'check-circle' },
      'Cancelled':  { cls: 'danger',   icon: 'x-circle' },
    };
    const s = map[status] || { cls: 'secondary', icon: 'question' };
    const badgeCls = s.cls === 'purple' ? 'bg-purple text-white' : `bg-${s.cls}`;
    return `<span class="badge ${badgeCls} d-inline-flex align-items-center gap-1">
      <i class="bi bi-${s.icon}-fill"></i>${status}</span>`;
  },

  getOrderStatuses() {
    return ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
  },

  debounce(fn, delay = 300) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  },

  truncate(str, max = 60) {
    return str.length > max ? str.slice(0, max) + '…' : str;
  },

  // ─── Image Helpers ────────────────────────────────────────────────────────

  imageToBase64(file) {
    return new Promise((resolve, reject) => {
      if (file.size > 2 * 1024 * 1024) {
        reject(new Error('Image must be under 2MB.'));
        return;
      }
      const reader = new FileReader();
      reader.onload = e => resolve(e.target.result);
      reader.onerror = () => reject(new Error('Failed to read image.'));
      reader.readAsDataURL(file);
    });
  },

  placeholderImage(text = 'APPEARL PLUS', w = 600, h = 750) {
    // Returns a lightweight SVG data URL as placeholder
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      <rect width="${w}" height="${h}" fill="#E9E2D7"/>
      <text x="50%" y="48%" font-family="Georgia,serif" font-size="22" fill="#B49A73" text-anchor="middle">${text}</text>
      <text x="50%" y="55%" font-family="Georgia,serif" font-size="13" fill="#77716A" text-anchor="middle">No Image</text>
    </svg>`;
    return `data:image/svg+xml;base64,${btoa(svg)}`;
  },
};
