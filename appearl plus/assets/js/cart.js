/**
 * APPEARL PLUS - Cart Module
 */

const Cart = {

  init() {
    Utils.updateCartBadge();
    this.render();
    this.bindEvents();
  },

  render() {
    const container = document.getElementById('cart-items');
    const emptyState = document.getElementById('cart-empty');
    const cartContent = document.getElementById('cart-content');
    if (!container) return;

    const cart = Storage.getCart();

    if (cart.length === 0) {
      emptyState?.classList.remove('d-none');
      cartContent?.classList.add('d-none');
      return;
    }

    emptyState?.classList.add('d-none');
    cartContent?.classList.remove('d-none');

    container.innerHTML = cart.map(item => {
      const product = Storage.getProduct(item.productId);
      const img = product?.images?.[0] || Utils.placeholderImage(item.name);
      return `
        <div class="cart-item" data-cart-id="${item.cartId}">
          <div class="row g-3 align-items-center">
            <div class="col-3 col-md-2">
              <img src="${img}" alt="${Utils.sanitize(item.name)}" class="cart-item-img rounded"
                   onerror="this.src='${Utils.placeholderImage(item.name)}'">
            </div>
            <div class="col-9 col-md-5">
              <div class="cart-item-name">${Utils.sanitize(item.name)}</div>
              <div class="text-muted small">
                Size: <strong>${Utils.sanitize(item.size)}</strong> &nbsp;|&nbsp;
                Colour: <strong>${Utils.sanitize(item.color)}</strong>
              </div>
              <div class="mt-1 text-gold fw-semibold">${Utils.formatCurrency(item.price)}</div>
            </div>
            <div class="col-6 col-md-3">
              <div class="qty-control d-flex align-items-center gap-2">
                <button class="btn btn-outline-secondary btn-sm btn-qty-minus" data-cart-id="${item.cartId}">
                  <i class="bi bi-dash"></i>
                </button>
                <span class="qty-value fw-semibold px-2">${item.quantity}</span>
                <button class="btn btn-outline-secondary btn-sm btn-qty-plus" data-cart-id="${item.cartId}">
                  <i class="bi bi-plus"></i>
                </button>
              </div>
            </div>
            <div class="col-6 col-md-2 text-end d-flex align-items-center justify-content-end gap-3">
              <div class="cart-item-subtotal fw-semibold">${Utils.formatCurrency(item.price * item.quantity)}</div>
              <button class="btn btn-link text-danger p-0 btn-remove-item" data-cart-id="${item.cartId}" title="Remove">
                <i class="bi bi-trash"></i>
              </button>
            </div>
          </div>
        </div>`;
    }).join('');

    this.renderSummary();
  },

  renderSummary() {
    const cart = Storage.getCart();
    const settings = Storage.getSettings();
    const subtotal = Storage.getCartTotal();
    const deliveryFee = subtotal >= APPEARL_CONFIG.freeDeliveryThreshold ? 0 : settings.deliveryFee;
    const total = subtotal + deliveryFee;

    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set('cart-subtotal', Utils.formatCurrency(subtotal));
    set('cart-delivery', deliveryFee === 0 ? 'FREE' : Utils.formatCurrency(deliveryFee));
    set('cart-total', Utils.formatCurrency(total));
    set('cart-count-label', `${cart.reduce((s, i) => s + i.quantity, 0)} item(s)`);

    const freeDeliveryNotice = document.getElementById('free-delivery-notice');
    if (freeDeliveryNotice) {
      if (deliveryFee > 0) {
        const remaining = APPEARL_CONFIG.freeDeliveryThreshold - subtotal;
        freeDeliveryNotice.innerHTML = `<small class="text-muted"><i class="bi bi-truck me-1"></i>Add ${Utils.formatCurrency(remaining)} more for <strong>free delivery</strong></small>`;
        freeDeliveryNotice.classList.remove('d-none');
      } else {
        freeDeliveryNotice.innerHTML = `<small class="text-success"><i class="bi bi-check-circle me-1"></i>You qualify for <strong>free delivery!</strong></small>`;
      }
    }
  },

  bindEvents() {
    const container = document.getElementById('cart-items');
    if (!container) return;

    container.addEventListener('click', e => {
      const minus = e.target.closest('.btn-qty-minus');
      const plus = e.target.closest('.btn-qty-plus');
      const remove = e.target.closest('.btn-remove-item');

      if (minus) {
        const cartId = minus.dataset.cartId;
        const cart = Storage.getCart();
        const item = cart.find(c => c.cartId === cartId);
        if (item) Storage.updateCartItem(cartId, item.quantity - 1);
        this.render();
        Utils.updateCartBadge();
      }
      if (plus) {
        const cartId = plus.dataset.cartId;
        const cart = Storage.getCart();
        const item = cart.find(c => c.cartId === cartId);
        if (item) Storage.updateCartItem(cartId, item.quantity + 1);
        this.render();
        Utils.updateCartBadge();
      }
      if (remove) {
        const cartId = remove.dataset.cartId;
        Storage.removeCartItem(cartId);
        this.render();
        Utils.updateCartBadge();
        Utils.showToast('Item removed from bag.', 'info');
      }
    });
  },

  // Called from product page and shop page
  addItem(product, size, color, quantity = 1) {
    if (!size) { Utils.showToast('Please select a size.', 'warning'); return false; }
    if (!color) { Utils.showToast('Please select a colour.', 'warning'); return false; }
    if (product.stock === 0) { Utils.showToast('This item is out of stock.', 'danger'); return false; }

    Storage.addToCart({
      productId: product.id,
      name: product.name,
      price: product.discountPrice || product.price,
      size,
      color,
      quantity,
    });

    Utils.updateCartBadge();
    Utils.showToast(`${Utils.truncate(product.name, 30)} added to your bag!`, 'success');
    return true;
  },
};
