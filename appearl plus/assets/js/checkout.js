/**
 * APPEARL PLUS - Checkout Module
 */

const Checkout = {

  init() {
    this.renderSummary();
    this.bindEvents();
  },

  renderSummary() {
    const cart = Storage.getCart();
    const container = document.getElementById('checkout-items');
    const emptyNotice = document.getElementById('checkout-empty');
    const checkoutForm = document.getElementById('checkout-form-wrap');

    if (cart.length === 0) {
      emptyNotice?.classList.remove('d-none');
      checkoutForm?.classList.add('d-none');
      return;
    }

    emptyNotice?.classList.add('d-none');
    checkoutForm?.classList.remove('d-none');

    if (container) {
      container.innerHTML = cart.map(item => `
        <div class="d-flex gap-3 mb-3 pb-3 border-bottom">
          <div class="checkout-item-img-wrap">
            ${(() => {
              const product = Storage.getProduct(item.productId);
              const img = product?.images?.[0] || Utils.placeholderImage(item.name);
              return `<img src="${img}" alt="${Utils.sanitize(item.name)}" class="checkout-item-img rounded"
                          onerror="this.src='${Utils.placeholderImage(item.name)}'">`;
            })()}
          </div>
          <div class="flex-grow-1">
            <div class="fw-semibold">${Utils.sanitize(item.name)}</div>
            <div class="text-muted small">Size: ${Utils.sanitize(item.size)} | Colour: ${Utils.sanitize(item.color)}</div>
            <div class="text-muted small">Qty: ${item.quantity}</div>
          </div>
          <div class="text-end fw-semibold text-gold">${Utils.formatCurrency(item.price * item.quantity)}</div>
        </div>`
      ).join('');
    }

    this.updateTotals();
  },

  updateTotals() {
    const settings = Storage.getSettings();
    const subtotal = Storage.getCartTotal();
    const deliveryFee = subtotal >= APPEARL_CONFIG.freeDeliveryThreshold ? 0 : settings.deliveryFee;
    const total = subtotal + deliveryFee;

    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set('checkout-subtotal', Utils.formatCurrency(subtotal));
    set('checkout-delivery', deliveryFee === 0 ? 'FREE' : Utils.formatCurrency(deliveryFee));
    set('checkout-total', Utils.formatCurrency(total));

    return { subtotal, deliveryFee, total };
  },

  validate() {
    const fields = ['cust-name', 'cust-phone', 'cust-address', 'cust-city', 'cust-state'];
    let valid = true;

    fields.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.remove('is-invalid');
      if (!el.value.trim()) {
        el.classList.add('is-invalid');
        valid = false;
      }
    });

    const phone = document.getElementById('cust-phone');
    if (phone && phone.value.trim() && !Utils.isValidPhone(phone.value.trim())) {
      phone.classList.add('is-invalid');
      document.getElementById('phone-feedback').textContent = 'Enter a valid Nigerian phone number.';
      valid = false;
    }

    return valid;
  },

  placeOrder() {
    if (!this.validate()) {
      Utils.showToast('Please fill in all required fields correctly.', 'warning');
      return;
    }

    const cart = Storage.getCart();
    if (cart.length === 0) {
      Utils.showToast('Your cart is empty.', 'danger');
      return;
    }

    const { subtotal, deliveryFee, total } = this.updateTotals();
    const orderId = Utils.generateOrderId();
    const now = new Date().toISOString();

    const customer = {
      name: document.getElementById('cust-name').value.trim(),
      phone: document.getElementById('cust-phone').value.trim(),
      address: document.getElementById('cust-address').value.trim(),
      city: document.getElementById('cust-city').value.trim(),
      state: document.getElementById('cust-state').value.trim(),
      note: document.getElementById('cust-note')?.value.trim() || '',
    };

    const order = {
      orderId,
      customer,
      items: cart.map(item => ({
        productId: item.productId,
        name: item.name,
        price: item.price,
        size: item.size,
        color: item.color,
        quantity: item.quantity,
      })),
      subtotal,
      deliveryFee,
      total,
      status: 'Pending',
      createdAt: now,
      updatedAt: now,
    };

    // Save order
    Storage.addOrder(order);
    // Clear cart
    Storage.clearCart();
    Utils.updateCartBadge();

    // Build WhatsApp message
    const message = Utils.buildOrderMessage(order);
    const waUrl = Utils.buildWhatsAppUrl(message);

    // Show confirmation screen
    this.showConfirmation(order, waUrl);
  },

  showConfirmation(order, waUrl) {
    const form = document.getElementById('checkout-form-wrap');
    const confirm = document.getElementById('order-confirmation');
    if (form) form.classList.add('d-none');
    if (confirm) {
      confirm.classList.remove('d-none');
      document.getElementById('conf-order-id').textContent = order.orderId;
      document.getElementById('conf-total').textContent = Utils.formatCurrency(order.total);
      document.getElementById('conf-name').textContent = order.customer.name;

      const waBtn = document.getElementById('btn-send-whatsapp');
      if (waBtn) {
        waBtn.href = waUrl;
        waBtn.target = '_blank';
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  bindEvents() {
    const btn = document.getElementById('btn-place-order');
    if (btn) {
      btn.addEventListener('click', () => this.placeOrder());
    }
  },
};
