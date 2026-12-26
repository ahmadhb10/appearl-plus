/**
 * APPEARL PLUS - Products Module
 * Seed data + product rendering helpers.
 */

const Products = {

  // ─── Seed Data ────────────────────────────────────────────────────────────

  seedProducts() {
    if (Storage.get(APPEARL_CONFIG.keys.initialized)) return;

    const seed = [
      {
        id: Utils.generateId('PRD'),
        name: 'Midnight Linen Blazer',
        description: 'A structured, single-button blazer crafted from premium linen. Perfect for boardrooms and evening events. The relaxed silhouette adds a modern edge to formal dressing.',
        price: 45000,
        discountPrice: null,
        category: 'Blazers',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Black', 'Navy', 'Ivory'],
        stock: 15,
        images: [],
        featured: true,
        newArrival: true,
        bestSeller: false,
        active: true,
        createdAt: new Date().toISOString(),
      },
      {
        id: Utils.generateId('PRD'),
        name: 'Champagne Wrap Dress',
        description: 'Effortlessly elegant wrap dress in a flowing champagne fabric. The adjustable tie waist flatters every figure. Ideal for dinner dates and celebrations.',
        price: 32000,
        discountPrice: 28000,
        category: 'Dresses',
        sizes: ['XS', 'S', 'M', 'L'],
        colors: ['Champagne', 'Dusty Rose', 'Black'],
        stock: 8,
        images: [],
        featured: true,
        newArrival: false,
        bestSeller: true,
        active: true,
        createdAt: new Date().toISOString(),
      },
      {
        id: Utils.generateId('PRD'),
        name: 'Tailored Wide-Leg Trousers',
        description: 'High-waisted wide-leg trousers with a crisp silhouette. Features a concealed zip and invisible pockets. Pairs beautifully with fitted tops or cropped blazers.',
        price: 27500,
        discountPrice: null,
        category: 'Trousers',
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Charcoal', 'Camel', 'Black', 'Ivory'],
        stock: 20,
        images: [],
        featured: false,
        newArrival: true,
        bestSeller: false,
        active: true,
        createdAt: new Date().toISOString(),
      },
      {
        id: Utils.generateId('PRD'),
        name: 'Silk-Touch Cargo Pants',
        description: 'Modern cargo pants with a silk-touch finish. Multiple pockets with clean lines. The relaxed fit makes them as stylish as they are functional.',
        price: 22000,
        discountPrice: 19500,
        category: 'Trousers',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Olive', 'Black', 'Khaki'],
        stock: 12,
        images: [],
        featured: false,
        newArrival: false,
        bestSeller: true,
        active: true,
        createdAt: new Date().toISOString(),
      },
      {
        id: Utils.generateId('PRD'),
        name: 'Oversized Linen Shirt',
        description: 'A breezy, oversized shirt in breathable linen. Roll the sleeves for a casual look or tuck it in for a polished finish. A wardrobe essential for any season.',
        price: 18500,
        discountPrice: null,
        category: 'Tops',
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['White', 'Blue', 'Sand'],
        stock: 25,
        images: [],
        featured: true,
        newArrival: false,
        bestSeller: true,
        active: true,
        createdAt: new Date().toISOString(),
      },
      {
        id: Utils.generateId('PRD'),
        name: 'Statement Maxi Skirt',
        description: 'A fluid, floor-length skirt with a hidden side slit. The elastic waistband ensures all-day comfort. Dress it up with a blazer or down with a simple tee.',
        price: 24000,
        discountPrice: null,
        category: 'Skirts',
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        colors: ['Black', 'Burgundy', 'Cream'],
        stock: 10,
        images: [],
        featured: false,
        newArrival: true,
        bestSeller: false,
        active: true,
        createdAt: new Date().toISOString(),
      },
      {
        id: Utils.generateId('PRD'),
        name: 'Premium Denim Jacket',
        description: 'A timeless denim jacket with a slim cut and premium stitching. Features two chest pockets and silver-tone button hardware. The kind of piece you keep forever.',
        price: 38000,
        discountPrice: 33000,
        category: 'Jackets',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Dark Blue', 'Light Blue', 'Black'],
        stock: 7,
        images: [],
        featured: true,
        newArrival: false,
        bestSeller: true,
        active: true,
        createdAt: new Date().toISOString(),
      },
      {
        id: Utils.generateId('PRD'),
        name: 'Ribbed Knit Bodysuit',
        description: 'A fitted, long-sleeve bodysuit in soft ribbed knit. The snap-button closure makes styling effortless. Perfect under high-waisted trousers or skirts.',
        price: 15000,
        discountPrice: null,
        category: 'Tops',
        sizes: ['XS', 'S', 'M', 'L'],
        colors: ['Black', 'Cream', 'Sage'],
        stock: 18,
        images: [],
        featured: false,
        newArrival: true,
        bestSeller: false,
        active: true,
        createdAt: new Date().toISOString(),
      },
      {
        id: Utils.generateId('PRD'),
        name: 'Pleated Midi Dress',
        description: 'An elegant pleated midi dress with a V-neckline and flowing skirt. The satin-like fabric drapes beautifully for weddings, parties, and aso ebi events.',
        price: 42000,
        discountPrice: 36000,
        category: 'Dresses',
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        colors: ['Gold', 'Navy', 'Blush'],
        stock: 5,
        images: [],
        featured: true,
        newArrival: true,
        bestSeller: true,
        active: true,
        createdAt: new Date().toISOString(),
      },
      {
        id: Utils.generateId('PRD'),
        name: 'Classic Polo Shirt',
        description: 'A refined polo shirt in smooth piqué cotton. Features a two-button placket and embroidered logo detail. Smart-casual perfection for men.',
        price: 12500,
        discountPrice: null,
        category: 'Tops',
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['White', 'Black', 'Navy', 'Burgundy'],
        stock: 30,
        images: [],
        featured: false,
        newArrival: false,
        bestSeller: true,
        active: true,
        createdAt: new Date().toISOString(),
      },
      {
        id: Utils.generateId('PRD'),
        name: 'Corset-Style Top',
        description: 'A structured corset-style top with boning and adjustable lace-up back. Pairs with everything from tailored trousers to denim. Bold, confident, and undeniably chic.',
        price: 20000,
        discountPrice: 17000,
        category: 'Tops',
        sizes: ['XS', 'S', 'M', 'L'],
        colors: ['Black', 'Red', 'Cream'],
        stock: 0,
        images: [],
        featured: false,
        newArrival: false,
        bestSeller: false,
        active: true,
        createdAt: new Date().toISOString(),
      },
      {
        id: Utils.generateId('PRD'),
        name: 'Monochrome Co-ord Set',
        description: 'A perfectly matched two-piece set featuring a cropped jacket and tailored trousers. Sold as a set. Available in three rich tones for a complete, polished look.',
        price: 55000,
        discountPrice: 48000,
        category: 'Co-ords',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Camel', 'Black', 'Forest Green'],
        stock: 6,
        images: [],
        featured: true,
        newArrival: true,
        bestSeller: false,
        active: true,
        createdAt: new Date().toISOString(),
      },
    ];

    Storage.saveProducts(seed);
    Storage.set(APPEARL_CONFIG.keys.initialized, true);
  },

  // ─── Filtering & Sorting ──────────────────────────────────────────────────

  getFiltered({ category = '', search = '', sort = 'newest', activeOnly = true } = {}) {
    let products = Storage.getProducts();
    if (activeOnly) products = products.filter(p => p.active);
    if (category) products = products.filter(p => p.category === category);
    if (search) {
      const q = search.toLowerCase();
      products = products.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }
    switch (sort) {
      case 'price-asc':  products.sort((a, b) => a.price - b.price); break;
      case 'price-desc': products.sort((a, b) => b.price - a.price); break;
      case 'popular':    products.sort((a, b) => (b.bestSeller ? 1 : 0) - (a.bestSeller ? 1 : 0)); break;
      default:           products.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return products;
  },

  getCategories() {
    const products = Storage.getProducts().filter(p => p.active);
    return [...new Set(products.map(p => p.category))].sort();
  },

  getFeatured() {
    return Storage.getProducts().filter(p => p.active && p.featured);
  },

  getNewArrivals() {
    return Storage.getProducts().filter(p => p.active && p.newArrival).slice(0, 8);
  },

  getBestSellers() {
    return Storage.getProducts().filter(p => p.active && p.bestSeller).slice(0, 8);
  },

  // ─── Card Rendering ───────────────────────────────────────────────────────

  renderCard(product) {
    const img = product.images?.[0] || Utils.placeholderImage(product.name);
    const price = product.discountPrice
      ? `<span class="product-price">${Utils.formatCurrency(product.discountPrice)}</span>
         <span class="product-price-original text-decoration-line-through text-muted small ms-1">${Utils.formatCurrency(product.price)}</span>`
      : `<span class="product-price">${Utils.formatCurrency(product.price)}</span>`;

    const badge = product.stock === 0
      ? `<span class="product-badge bg-dark text-white">Out of Stock</span>`
      : product.newArrival
        ? `<span class="product-badge bg-gold text-dark">New</span>`
        : product.discountPrice
          ? `<span class="product-badge bg-danger text-white">Sale</span>`
          : '';

    const outOfStock = product.stock === 0;

    return `
      <div class="col">
        <div class="product-card h-100" data-product-id="${product.id}">
          <a href="product.html?id=${product.id}" class="text-decoration-none">
            <div class="product-img-wrap">
              <img src="${img}" alt="${Utils.sanitize(product.name)}" class="product-img" loading="lazy"
                   onerror="this.src='${Utils.placeholderImage(product.name)}'">
              ${badge}
            </div>
            <div class="product-info">
              <div class="product-category small text-muted">${Utils.sanitize(product.category)}</div>
              <div class="product-name">${Utils.sanitize(product.name)}</div>
              <div class="product-price-row">${price}</div>
            </div>
          </a>
          <div class="product-card-footer">
            ${outOfStock
              ? `<button class="btn btn-outline-secondary btn-sm w-100" disabled>Out of Stock</button>`
              : `<button class="btn btn-dark btn-sm w-100 btn-add-cart" data-id="${product.id}">
                   <i class="bi bi-bag-plus me-1"></i>Add to Bag
                 </button>`
            }
          </div>
        </div>
      </div>`;
  },

  renderGrid(products, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    if (products.length === 0) {
      container.innerHTML = `
        <div class="col-12 text-center py-5">
          <i class="bi bi-search display-3 text-muted opacity-25"></i>
          <p class="mt-3 text-muted">No products found.</p>
        </div>`;
      return;
    }
    container.innerHTML = products.map(p => Products.renderCard(p)).join('');
  },
};
