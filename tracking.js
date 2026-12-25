/**
 * APPEARL PLUS - Order Tracking Module
 * 
 * LIMITATION: This tracking system reads from localStorage.
 * Orders can only be tracked in the same browser where they were placed.
 * No cross-device or cross-browser synchronization exists.
 */

const Tracking = {

  statuses: ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered'],

  init() {
    this.bindEvents();
    // Auto-fill from URL
    const params = new URLSearchParams(window.location.search);
    const orderId = params.get('order');
    const phone = params.get('phone');
    if (orderId) {
      document.getElementById('track-order-id').value = orderId;
      if (phone) document.getElementById('track-phone').value = phone;
      this.track(orderId, phone || '');
    }
  },

  bindEvents() {
    const btn = document.getElementById('btn-track');
    if (btn) btn.addEventListener('click', () => {
      const orderId = document.getElementById('track-order-id').value.trim().toUpperCase();
      const phone = document.getElementById('track-phone').value.trim();
      this.track(orderId, phone);
    });

    document.getElementById('track-order-id')?.addEventListener('keydown', e => {
      if (e.key === 'Enter') document.getElementById('btn-track')?.click();
    });
    document.getElementById('track-phone')?.addEventListener('keydown', e => {
      if (e.key === 'Enter') document.getElementById('btn-track')?.click();
    });
  },

  track(orderId, phone) {
    const result = document.getElementById('track-result');
    const error = document.getElementById('track-error');

    if (!orderId || !phone) {
      Utils.showToast('Please enter both Order ID and phone number.', 'warning');
      return;
    }

    const order = Storage.getOrder(orderId);

    if (!order) {
      result?.classList.add('d-none');
      if (error) {
        error.classList.remove('d-none');
        document.getElementById('track-error-msg').textContent =
          `No order found with ID "${orderId}" in this browser. Orders can only be tracked in the browser where they were placed.`;
      }
      return;
    }

    // Normalize phone comparison
    const normalize = p => p.replace(/\s|\+/g, '');
    if (normalize(order.customer.phone) !== normalize(phone)) {
      result?.classList.add('d-none');
      if (error) {
        error.classList.remove('d-none');
        document.getElementById('track-error-msg').textContent =
          'Phone number does not match this order. Please check and try again.';
      }
      return;
    }

    error?.classList.add('d-none');
    this.renderResult(order);
    result?.classList.remove('d-none');
    result?.scrollIntoView({ behavior: 'smooth' });
  },

  renderResult(order) {
    // Header
    document.getElementById('track-order-id-display').textContent = order.orderId;
    document.getElementById('track-order-date').textContent = Utils.formatDateTime(order.createdAt);
    document.getElementById('track-customer-name').textContent = order.customer.name;
    document.getElementById('track-order-total').textContent = Utils.formatCurrency(order.total);

    const statusEl = document.getElementById('track-status-badge');
    if (statusEl) statusEl.innerHTML = Utils.getStatusBadge(order.status);

    // Items
    const itemsEl = document.getElementById('track-items');
    if (itemsEl) {
      itemsEl.innerHTML = order.items.map(item => `
        <div class="d-flex justify-content-between align-items-start py-2 border-bottom">
          <div>
            <div class="fw-semibold">${Utils.sanitize(item.name)}</div>
            <div class="text-muted small">Size: ${Utils.sanitize(item.size)} | Colour: ${Utils.sanitize(item.color)} | Qty: ${item.quantity}</div>
          </div>
          <div class="text-gold fw-semibold">${Utils.formatCurrency(item.price * item.quantity)}</div>
        </div>`
      ).join('');
    }

    // Progress timeline
    const isCancelled = order.status === 'Cancelled';
    const timeline = document.getElementById('track-timeline');
    if (timeline) {
      if (isCancelled) {
        timeline.innerHTML = `
          <div class="track-timeline-item cancelled">
            <div class="track-dot bg-danger"><i class="bi bi-x-lg text-white"></i></div>
            <div class="track-label text-danger fw-semibold">Order Cancelled</div>
          </div>`;
      } else {
        const currentIdx = this.statuses.indexOf(order.status);
        timeline.innerHTML = this.statuses.map((status, idx) => {
          const done = idx < currentIdx;
          const active = idx === currentIdx;
          const cls = done ? 'done' : active ? 'active' : 'pending';
          const dotCls = done ? 'bg-success' : active ? 'bg-gold' : 'bg-secondary opacity-50';
          const icons = { Pending: 'clock', Confirmed: 'check', Processing: 'gear', Shipped: 'truck', Delivered: 'house-check' };
          return `
            <div class="track-timeline-item ${cls}">
              <div class="track-dot ${dotCls}">
                <i class="bi bi-${icons[status]}-fill text-white"></i>
              </div>
              <div class="track-label${active ? ' fw-bold text-gold' : ''}">${status}</div>
              ${active ? `<div class="track-desc text-muted small">Current status as of ${Utils.formatDateTime(order.updatedAt)}</div>` : ''}
            </div>
            ${idx < this.statuses.length - 1 ? `<div class="track-connector${done ? ' done' : ''}"></div>` : ''}`;
        }).join('');
      }
    }
  },
};
