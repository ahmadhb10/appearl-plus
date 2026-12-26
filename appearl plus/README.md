# APPEARL PLUS

**Premium WhatsApp-Integrated Fashion E-commerce**  
*Wear Your Confidence.*

---

## Quick Start

1. Open `index.html` in any modern browser — no server required.
2. The app seeds 12 demo products on first launch automatically.
3. To access the owner dashboard, go to `admin/login.html`.

> **Tip:** For the best local experience, use a live-server extension (VS Code Live Server, etc.) to avoid any browser file:// restrictions on localStorage.

---

## Demo Credentials

| Field    | Value             |
|----------|-------------------|
| Username | `admin`           |
| Password | `appearlplus2024` |

Change these in `assets/js/config.js` before deploying.

---

## WhatsApp Configuration

Open `assets/js/config.js` and set:

```js
ownerWhatsApp: '2348012345678',  // international format, no +
```

The store owner's WhatsApp number can also be updated at any time via the Admin → Settings page.

---

## Project Structure

```
appearl-plus/
├── index.html          Homepage
├── shop.html           Product listing
├── product.html        Product detail
├── cart.html           Shopping cart
├── checkout.html       WhatsApp checkout
├── tracking.html       Order tracking
│
├── admin/
│   ├── login.html      Owner login
│   ├── dashboard.html  Store overview
│   ├── products.html   Product management
│   ├── orders.html     Order management
│   └── settings.html   Store settings
│
└── assets/
    ├── css/
    │   ├── style.css   Customer storefront styles
    │   └── admin.css   Admin dashboard styles
    └── js/
        ├── config.js   Global configuration (edit this)
        ├── storage.js  localStorage helpers
        ├── utils.js    Formatting, validation, toast, WhatsApp
        ├── products.js Seed data, filtering, card rendering
        ├── cart.js     Cart operations
        ├── checkout.js Checkout form + order generation
        ├── tracking.js Order tracking logic
        ├── admin.js    Admin auth
        ├── dashboard.js Dashboard stats
        └── settings.js Settings form
```

---

## localStorage Keys

| Key                     | Contents                 |
|-------------------------|--------------------------|
| `appearl_products`      | Product catalogue        |
| `appearl_cart`          | Active shopping cart     |
| `appearl_orders`        | All placed orders        |
| `appearl_owner_session` | Admin login session      |
| `appearl_settings`      | Store configuration      |
| `appearl_initialized`   | Seed data flag           |

---

## localStorage Limitations

**Important:** All data is browser-specific.

- Products and orders are stored only in the browser where they were created.
- Orders placed on a customer's phone **cannot** be tracked from a different device.
- The admin dashboard shows only orders recorded in that browser.
- Clearing browser history/cache will erase all data.

**Workaround:** Use the Export feature in Admin → Settings to back up products and orders as JSON files.

---

## How the WhatsApp Checkout Works

1. Customer fills in their delivery details.
2. The app generates a unique Order ID (e.g. `AP-20250615-001`).
3. The order is saved to localStorage.
4. The app opens `https://wa.me/YOUR_NUMBER?text=ENCODED_MESSAGE` with the full order pre-filled.
5. **The customer must press Send in WhatsApp.** The order is not submitted until they do.
6. The store owner receives the WhatsApp message and can confirm the order.
7. The owner updates the order status via the admin dashboard.

---

## Security Notice

This is a **frontend-only** application. The admin authentication is for demonstration purposes only. Anyone with access to the browser's developer tools can read the credentials from `config.js`. For a production deployment, integrate a proper backend authentication system.

---

## Testing Checklist

- [ ] Homepage loads with hero, categories, new arrivals, best sellers
- [ ] Shop page filters by category and searches by name
- [ ] Product page shows sizes, colours, quantity selector
- [ ] Add to cart works; badge updates
- [ ] Cart shows items, adjusts quantities, removes items
- [ ] Checkout validates all fields
- [ ] Placing an order generates an order ID and opens WhatsApp
- [ ] Order tracking finds orders by ID + phone
- [ ] Admin login works with demo credentials
- [ ] Dashboard stats reflect actual data
- [ ] Add / edit / delete products works
- [ ] Image upload and preview works
- [ ] Order status can be updated
- [ ] Settings save and persist after page reload
- [ ] Export / import products JSON
- [ ] All pages are responsive on mobile

---

© 2025 APPEARL PLUS. All rights reserved.
