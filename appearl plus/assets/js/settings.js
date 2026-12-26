/**
 * APPEARL PLUS - Settings Module
 */

const Settings = {

  init() {
    Admin.requireAuth();
    this.loadSettings();
    this.bindEvents();
  },

  loadSettings() {
    const s = Storage.getSettings();
    const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val || ''; };
    setVal('set-store-name', s.storeName);
    setVal('set-whatsapp', s.whatsApp);
    setVal('set-email', s.email);
    setVal('set-phone', s.phone);
    setVal('set-address', s.address);
    setVal('set-delivery-fee', s.deliveryFee);
    setVal('set-description', s.description);
    setVal('set-currency', s.currency);
    setVal('set-instagram', s.social?.instagram);
    setVal('set-twitter', s.social?.twitter);
    setVal('set-facebook', s.social?.facebook);
    setVal('set-tiktok', s.social?.tiktok);
  },

  save() {
    const getVal = id => document.getElementById(id)?.value.trim() || '';
    const settings = {
      storeName: getVal('set-store-name'),
      whatsApp: getVal('set-whatsapp'),
      email: getVal('set-email'),
      phone: getVal('set-phone'),
      address: getVal('set-address'),
      deliveryFee: parseFloat(getVal('set-delivery-fee')) || 3000,
      description: getVal('set-description'),
      currency: getVal('set-currency') || '₦',
      social: {
        instagram: getVal('set-instagram'),
        twitter: getVal('set-twitter'),
        facebook: getVal('set-facebook'),
        tiktok: getVal('set-tiktok'),
      },
    };

    if (!settings.storeName) { Utils.showToast('Store name is required.', 'warning'); return; }
    if (!settings.whatsApp) { Utils.showToast('WhatsApp number is required.', 'warning'); return; }

    Storage.saveSettings(settings);
    Utils.showToast('Settings saved successfully!', 'success');
  },

  bindEvents() {
    document.getElementById('btn-save-settings')?.addEventListener('click', () => this.save());

    document.getElementById('btn-export-products')?.addEventListener('click', () => {
      Storage.exportData('products');
      Utils.showToast('Products exported.', 'success');
    });

    document.getElementById('btn-export-orders')?.addEventListener('click', () => {
      Storage.exportData('orders');
      Utils.showToast('Orders exported.', 'success');
    });

    document.getElementById('btn-import-products')?.addEventListener('click', () => {
      document.getElementById('import-products-file')?.click();
    });

    document.getElementById('import-products-file')?.addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        const result = Storage.importData('products', ev.target.result);
        if (result.success) {
          Utils.showToast(`Imported ${result.count} products.`, 'success');
        } else {
          Utils.showToast(`Import failed: ${result.error}`, 'danger');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    document.getElementById('btn-import-orders')?.addEventListener('click', () => {
      document.getElementById('import-orders-file')?.click();
    });

    document.getElementById('import-orders-file')?.addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        const result = Storage.importData('orders', ev.target.result);
        if (result.success) {
          Utils.showToast(`Imported ${result.count} orders.`, 'success');
        } else {
          Utils.showToast(`Import failed: ${result.error}`, 'danger');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    document.getElementById('btn-clear-data')?.addEventListener('click', () => {
      if (confirm('This will delete ALL products, orders, and settings. This cannot be undone. Continue?')) {
        [APPEARL_CONFIG.keys.products, APPEARL_CONFIG.keys.orders, APPEARL_CONFIG.keys.settings, APPEARL_CONFIG.keys.initialized].forEach(k => Storage.remove(k));
        Utils.showToast('All data cleared. Reload the page.', 'info');
        setTimeout(() => location.reload(), 2000);
      }
    });
  },
};
