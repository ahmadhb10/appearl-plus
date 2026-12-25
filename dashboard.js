/**
 * APPEARL PLUS - Dashboard Module
 */

const Dashboard = {

  init() {
    Admin.requireAuth();
    this.renderStats();
    this.renderRecentOrders();
    this.setGreeting();
  },

  setGreeting() {
    const el = document.getElementById('dash-greeting');
    if (!el) return;
    const hour = new Date().getHours();
    const greet = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
    el.textContent = `${greet}, ${Admin.getCurrentUser()} 👋`;
  },

  renderStats() {
    const products = Storage.getProducts();
    const orders = Storage.getOrders();

    const totalProducts = products.length;
    const availableProducts = products.filter(p => p.stock > 0 && p.active).length;
    const outOfStock = products.filter(p => p.stock === 0).length;

    const totalOrders = orders.length;
    const pendingOrders = orders.filter(o => o.status === 'Pending').length;
    const completedOrders = orders.filter(o => o.status === 'Delivered').length;
    const totalRevenue = orders.filter(o => o.status !== 'Cancelled').reduce((s, o) => s + o.total, 0);

    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set('stat-total-products', totalProducts);
    set('stat-available', availableProducts);
    set('stat-out-of-stock', outOfStock);
    set('stat-total-orders', totalOrders);
    set('stat-pending-orders', pendingOrders);
    set('stat-completed-orders', completedOrders);
    set('stat-revenue', Utils.formatCurrency(totalRevenue));
  },

  renderRecentOrders() {
    const container = document.getElementById('recent-orders-table');
    if (!container) return;
    const orders = Storage.getOrders().slice(0, 8);
    if (orders.length === 0) {
      container.innerHTML = `<tr><td colspan="6" class="text-center text-muted py-4">No orders yet.</td></tr>`;
      return;
    }
    container.innerHTML = orders.map(o => `
      <tr>
        <td><a href="orders.html?id=${o.orderId}" class="text-gold fw-semibold text-decoration-none">${o.orderId}</a></td>
        <td>${Utils.sanitize(o.customer.name)}</td>
        <td>${Utils.formatDate(o.createdAt)}</td>
        <td>${Utils.formatCurrency(o.total)}</td>
        <td>${Utils.getStatusBadge(o.status)}</td>
        <td>
          <a href="orders.html?id=${o.orderId}" class="btn btn-sm btn-outline-secondary py-0">View</a>
        </td>
      </tr>`
    ).join('');
  },
};
