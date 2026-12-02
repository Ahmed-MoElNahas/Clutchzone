/**
 * Clutchzone Backend & Database Engine
 * Implements all UML Use Cases & Methods (Customer + Admin)
 */
const ClutchDB = (() => {
  const KEYS = {
    USERS: 'cz_users_v1',
    PRODUCTS: 'cz_products_v1',
    CART: 'cz_cart_v1',
    ORDERS: 'cz_orders_v1',
    SESSION: 'cz_session_v1'
  };

  // 1. البيانات المبدئية (Users + All 17 Products from Clutchzone.html)
  const DEFAULT_USERS = [
    { id: 1, username: 'admin', password: '123', fullName: 'Clutchzone Admin', email: 'admin@clutchzone.com', role: 'admin' },
    { id: 2, username: 'gamer', password: '123', fullName: 'Ahmed Gamer', email: 'gamer@clutchzone.com', role: 'customer' }
  ];

  const DEFAULT_PRODUCTS = [
    // === 1. PRO CONTROLLERS ===
    {
      id: 101, category: 'controllers', name: 'DualSense™ Wireless Controller',
      platform: 'PlayStation 5', features: '• Haptic feedback • Adaptive triggers • Built-in mic',
      badge: 'Next-Gen', price: 69.99, oldPrice: null, stock: 12,
      img: 'material/c1.jpg.png', fallback: 'https://m.media-amazon.com/images/I/61245BsH-aL._AC_SL1500_.jpg', isGame: false
    },
    {
      id: 102, category: 'controllers', name: 'DualShock® 4 Wireless Controller',
      platform: 'PlayStation 4', features: '• Clickable touchpad • Light bar • Precision sticks',
      badge: 'Fan Favorite', price: 59.99, oldPrice: null, stock: 8,
      img: 'material/c2.jpg.png', fallback: 'https://m.media-amazon.com/images/I/71kYc8J3UQL._AC_SL1500_.jpg', isGame: false
    },
    {
      id: 103, category: 'controllers', name: 'Victrix Pro BFG™ Wireless',
      platform: 'PS5 / PS4 / PC', features: '• Modular reversible design • 4 Mappable back buttons • Fightpad module',
      badge: 'Esports Choice', price: 179.99, oldPrice: null, stock: 5,
      img: 'material/c3.jpg.png', fallback: 'https://m.media-amazon.com/images/I/71Y-1X-G0QL._AC_SL1500_.jpg', isGame: false
    },
    {
      id: 104, category: 'controllers', name: 'DualSense Edge™ Wireless',
      platform: 'PlayStation 5', features: '• Swappable stick modules • Hair trigger locks • Back paddles',
      badge: 'Pro Elite', price: 199.99, oldPrice: null, stock: 4,
      img: 'material/c4.jpg.png', fallback: 'https://m.media-amazon.com/images/I/61k8n5-s7mL._AC_SL1500_.jpg', isGame: false
    },
    {
      id: 105, category: 'controllers', name: '8BitDo Ultimate Controller',
      platform: 'Multi-Platform / PC', features: '• Hall Effect joysticks (No drift) • Charging dock • Custom profiles',
      badge: 'Multi-Platform', price: 69.99, oldPrice: null, stock: 0, // <-- Out of Stock لتجربة السيناريو
      img: 'material/c5.jpg.png', fallback: 'https://m.media-amazon.com/images/I/61p3Q0uXN9L._AC_SL1500_.jpg', isGame: false
    },

    // === 2. ACCESSORIES ===
    {
      id: 201, category: 'accessories', name: 'Razer BlackShark V2 Pro',
      platform: 'Razer • Multi-Platform', features: '• TriForce 50mm Titanium drivers • HyperClear Mic • Ultra-soft memory foam',
      badge: 'Top Esports', price: 99.99, oldPrice: 129.99, stock: 10,
      img: 'material/headset1.jpg', fallback: 'https://m.media-amazon.com/images/I/71eDu3XjSUL._AC_SL1500_.jpg', isGame: false
    },
    {
      id: 202, category: 'accessories', name: 'HyperX Cloud II Gaming Headset',
      platform: 'HyperX • PC / Console', features: '• Signature comfort & leatherette • Virtual 7.1 surround sound • 53mm drivers',
      badge: 'Legendary Comfort', price: 79.99, oldPrice: 99.99, stock: 14,
      img: 'material/headset2.jpg', fallback: 'https://m.media-amazon.com/images/I/71YvR9z2G-L._AC_SL1500_.jpg', isGame: false
    },
    {
      id: 203, category: 'accessories', name: 'Logitech G PRO X Gaming Headset',
      platform: 'Logitech G • Esports', features: '• Blue VO!CE mic filters • PRO-G 50mm precision drivers • Next-gen DTS 2.0',
      badge: 'Pro Grade', price: 129.99, oldPrice: 149.99, stock: 7,
      img: 'material/headset3.jpg', fallback: 'https://m.media-amazon.com/images/I/71b8A2rOq3L._AC_SL1500_.jpg', isGame: false
    },

    // === 3. PC GAMING ===
    {
      id: 301, category: 'pc-games', name: 'Grand Theft Auto: Vice City',
      platform: 'Rockstar Games • Open World', features: '• Steam / Rockstar Key • 4K 60FPS Support • Ray Tracing & DLSS',
      badge: 'Trending Hit', price: 59.99, oldPrice: 69.99, stock: 50,
      img: 'material/game1.jpg', fallback: 'https://m.media-amazon.com/images/I/81xUeK-E6PL._AC_SL1500_.jpg', isGame: true
    },
    {
      id: 302, category: 'pc-games', name: 'Red Dead Redemption 2: Ultimate',
      platform: 'Rockstar Games • Action RPG', features: '• Story Mode & Online • Full Graphics PC Enhancements • HDR Support',
      badge: 'Masterpiece', price: 29.99, oldPrice: 59.99, stock: 40,
      img: 'material/game2.jpg', fallback: 'https://upload.wikimedia.org/wikipedia/ru/0/03/Red_Dead_Redemption_2_coverart.jpg', isGame: true
    },
    {
      id: 303, category: 'pc-games', name: 'Call of Duty: Modern Warfare',
      platform: 'Activision • Shooter', features: '• Full Campaign & Multiplayer • 120Hz Ultra Tickrate • Cross-Play',
      badge: 'Multiplayer FPS', price: 49.99, oldPrice: 69.99, stock: 35,
      img: 'material/game3.jpg', fallback: 'https://m.media-amazon.com/images/I/81P5G0iS3AL._AC_SL1500_.jpg', isGame: true
    },
    {
      id: 304, category: 'pc-games', name: 'EA SPORTS FC™ 27 Ultimate',
      platform: 'EA SPORTS • Football', features: '• 4,600 FC Points • HyperMotionV Tech • Early Access Included',
      badge: 'New Release', price: 69.99, oldPrice: 89.99, stock: 30,
      img: 'material/game4.jpg', fallback: 'https://m.media-amazon.com/images/I/81XzQ2a8YcL._AC_SL1500_.jpg', isGame: true
    },

    // === 4. VR & GEAR ===
    {
      id: 401, category: 'vr-gear', name: 'VR Shinecon Pro Stereo Headset',
      platform: 'VR Gear • 3D Spatial Audio', features: '• Built-in 3D surround headphones • 120° FOV • Blue-light eye protection',
      badge: 'Integrated Audio', price: 45.99, oldPrice: 59.99, stock: 9,
      img: 'material/vr1.webp', fallback: 'https://m.media-amazon.com/images/I/61y8cMkW-XL._AC_SL1500_.jpg', isGame: false
    },
    {
      id: 402, category: 'vr-gear', name: 'VR BOX 2.0 Virtual Reality Headset',
      platform: 'VR Gear • Universal 3D', features: '• 42mm HD optical resin lenses • Bluetooth remote included • Adjustable T-strap',
      badge: '3D Panoramic', price: 24.99, oldPrice: 39.99, stock: 15,
      img: 'material/vr2.webp', fallback: 'https://m.media-amazon.com/images/I/61Nl5cI2x-L._AC_SL1500_.jpg', isGame: false
    },
    {
      id: 403, category: 'vr-gear', name: 'Thrustmaster T300 RS GT Edition',
      platform: 'Thrustmaster • PC / PS5', features: '• Brushless servomotor force feedback • Dual-belt system • T3PA GT 3-pedals set',
      badge: 'Esports Sim', price: 449.99, oldPrice: 499.99, stock: 3,
      img: 'material/vr3.webp', fallback: 'https://m.media-amazon.com/images/I/71Ww114l6+L._AC_SL1500_.jpg', isGame: false
    },
    {
      id: 404, category: 'vr-gear', name: 'HORI Racing Wheel APEX (RWA)',
      platform: 'HORI • Licensed PS5 / PC', features: '• 270° turn ratio with adjustable deadzone • Paddle shifters • Full-size pedals',
      badge: 'Arcade & GT', price: 119.99, oldPrice: 139.99, stock: 6,
      img: 'material/vr4.png', fallback: 'https://m.media-amazon.com/images/I/71u+m6mPZIL._AC_SL1500_.jpg', isGame: false
    },
    {
      id: 405, category: 'vr-gear', name: 'Logitech G29 Driving Force + Shifter',
      platform: 'Logitech G • PS5 / PS4 / PC', features: '• Dual-motor force feedback • 900° rotation • 6-speed H-pattern shifter included',
      badge: 'Top Simulator', price: 299.99, oldPrice: 349.99, stock: 4,
      img: 'material/vr5.jpg', fallback: 'https://m.media-amazon.com/images/I/71u12N+l9TL._AC_SL1500_.jpg', isGame: false
    }
  ];

  // تهيئة الجداول أول مرة
  function init() {
    if (!localStorage.getItem(KEYS.USERS)) {
      localStorage.setItem(KEYS.USERS, JSON.stringify(DEFAULT_USERS));
    }
    if (!localStorage.getItem(KEYS.PRODUCTS)) {
      localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(DEFAULT_PRODUCTS));
    }
    if (!localStorage.getItem(KEYS.CART)) {
      localStorage.setItem(KEYS.CART, JSON.stringify([]));
    }
    if (!localStorage.getItem(KEYS.ORDERS)) {
      localStorage.setItem(KEYS.ORDERS, JSON.stringify([]));
    }
  }

  const read = (key) => JSON.parse(localStorage.getItem(key) || '[]');
  const write = (key, data) => localStorage.setItem(key, JSON.stringify(data));

  init();

  // ================= AUTHENTICATION API =================
  function login(username, password) {
    const users = read(KEYS.USERS);
    const user = users.find(
      u => u.username.toLowerCase() === username.trim().toLowerCase() && u.password === password
    );
    if (!user) {
      return { success: false, message: 'Invalid username or password!' };
    }
    const sessionUser = { id: user.id, username: user.username, fullName: user.fullName, email: user.email, role: user.role };
    localStorage.setItem(KEYS.SESSION, JSON.stringify(sessionUser));
    return { success: true, user: sessionUser };
  }

  function logout() {
    localStorage.removeItem(KEYS.SESSION);
  }

  function getCurrentUser() {
    const raw = localStorage.getItem(KEYS.SESSION);
    return raw ? JSON.parse(raw) : null;
  }

  // ================= PRODUCTS & SEARCH API =================
  function getAllProducts() {
    return read(KEYS.PRODUCTS);
  }

  function getProductsByCategory(category) {
    return read(KEYS.PRODUCTS).filter(p => p.category === category);
  }

  function searchProducts(keyword) {
    const q = keyword.trim().toLowerCase();
    if (!q) return getAllProducts();
    return read(KEYS.PRODUCTS).filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.platform.toLowerCase().includes(q) ||
      p.features.toLowerCase().includes(q) ||
      p.badge.toLowerCase().includes(q)
    );
  }

  // ================= CART & STOCK CHECK API =================
  function getCart() {
    const cart = read(KEYS.CART);
    const products = read(KEYS.PRODUCTS);
    // دمج بيانات السلة مع أحدث بيانات المنتجات من الداتابيز
    return cart.map(item => {
      const prod = products.find(p => p.id === item.productId);
      if (!prod) return null;
      return {
        productId: prod.id,
        name: prod.name,
        platform: prod.platform,
        price: prod.price,
        stock: prod.stock,
        isGame: prod.isGame,
        quantity: Math.min(item.quantity, prod.stock > 0 ? prod.stock : item.quantity)
      };
    }).filter(Boolean);
  }

  function getCartCount() {
    return getCart().reduce((sum, item) => sum + item.quantity, 0);
  }

  function addToCart(productId, qty = 1) {
    const products = read(KEYS.PRODUCTS);
    const product = products.find(p => p.id === Number(productId));

    if (!product) {
      return { success: false, message: 'Product not found!' };
    }
    if (product.stock <= 0) {
      return { success: false, message: `"${product.name}" is Out of Stock!` };
    }

    const cart = read(KEYS.CART);
    const existing = cart.find(c => c.productId === product.id);
    const currentQty = existing ? existing.quantity : 0;

    if (currentQty + qty > product.stock) {
      return { success: false, message: `Only ${product.stock} unit(s) available in stock!` };
    }

    if (existing) {
      existing.quantity += qty;
    } else {
      cart.push({ productId: product.id, quantity: qty });
    }

    write(KEYS.CART, cart);
    return { success: true, message: 'Added successfully!', cartCount: getCartCount() };
  }

  function updateCartQuantity(productId, delta) {
    const products = read(KEYS.PRODUCTS);
    const product = products.find(p => p.id === Number(productId));
    let cart = read(KEYS.CART);
    const idx = cart.findIndex(c => c.productId === Number(productId));

    if (idx === -1) return { success: false };

    const nextQty = cart[idx].quantity + delta;
    if (nextQty <= 0) {
      cart.splice(idx, 1);
    } else if (product && nextQty > product.stock) {
      return { success: false, message: `Max available stock is ${product.stock}` };
    } else {
      cart[idx].quantity = nextQty;
    }

    write(KEYS.CART, cart);
    return { success: true };
  }

  function removeCartItem(productId) {
    const cart = read(KEYS.CART).filter(c => c.productId !== Number(productId));
    write(KEYS.CART, cart);
    return { success: true };
  }

  function clearCart() {
    write(KEYS.CART, []);
  }

  // ================= ORDERS & FULFILLMENT API =================
  function placeOrder(orderPayload) {
    const cartItems = getCart();
    if (!cartItems.length) {
      return { success: false, message: 'Your cart is empty!' };
    }

    const products = read(KEYS.PRODUCTS);

    // 1. التحقق النهائي من توافر المخزون
    for (const item of cartItems) {
      const dbProd = products.find(p => p.id === item.productId);
      if (!dbProd || dbProd.stock < item.quantity) {
        return { success: false, message: `Insufficient stock for ${item.name}` };
      }
    }

    // 2. خصم الكمية من المخزون في قاعدة البيانات
    for (const item of cartItems) {
      const dbProd = products.find(p => p.id === item.productId);
      dbProd.stock -= item.quantity;
    }
    write(KEYS.PRODUCTS, products);

    // 3. حفظ الطلب في جدول الطلبات
    const orders = read(KEYS.ORDERS);
    const orderId = 'CZ-' + (1001 + orders.length);
    const currentUser = getCurrentUser();

    const newOrder = {
      orderId,
      username: currentUser ? currentUser.username : 'guest',
      fullName: orderPayload.fullName,
      phone: orderPayload.phone,
      email: orderPayload.email,
      address: `${orderPayload.address}, ${orderPayload.city}`,
      shippingMethod: orderPayload.shippingMethod,
      paymentMethod: orderPayload.paymentMethod,
      cardLast4: orderPayload.cardLast4 || null,
      items: cartItems.map(i => ({
        productId: i.productId,
        name: i.name,
        price: i.price,
        quantity: i.quantity
      })),
      subtotal: orderPayload.subtotal,
      discount: orderPayload.discount,
      shippingCost: orderPayload.shippingCost,
      total: orderPayload.total,
      status: 'Pending',
      createdAt: new Date().toLocaleString()
    };

    orders.unshift(newOrder);
    write(KEYS.ORDERS, orders);
    clearCart();

    return { success: true, order: newOrder };
  }

  function getOrders() {
    return read(KEYS.ORDERS);
  }

  function getOrderById(orderId) {
    const clean = orderId.trim().toUpperCase();
    return read(KEYS.ORDERS).find(o => o.orderId.toUpperCase() === clean) || null;
  }

  // ================= ADMIN CRUD API =================
  function adminAddProduct(prodData) {
    const products = read(KEYS.PRODUCTS);
    const newId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 501;
    const isGame = prodData.category === 'pc-games';
    const newProd = {
      id: newId,
      category: prodData.category,
      name: prodData.name.trim(),
      platform: prodData.platform.trim(),
      features: prodData.features.trim(),
      badge: prodData.badge.trim() || 'New',
      price: parseFloat(prodData.price),
      oldPrice: prodData.oldPrice ? parseFloat(prodData.oldPrice) : null,
      stock: parseInt(prodData.stock, 10),
      img: prodData.img.trim() || 'https://m.media-amazon.com/images/I/61245BsH-aL._AC_SL1500_.jpg',
      fallback: 'https://m.media-amazon.com/images/I/61245BsH-aL._AC_SL1500_.jpg',
      isGame
    };
    products.push(newProd);
    write(KEYS.PRODUCTS, products);
    return { success: true, product: newProd };
  }

  function adminUpdateProduct(id, updates) {
    const products = read(KEYS.PRODUCTS);
    const idx = products.findIndex(p => p.id === Number(id));
    if (idx === -1) return { success: false, message: 'Product not found' };

    products[idx] = {
      ...products[idx],
      name: updates.name.trim(),
      category: updates.category,
      platform: updates.platform.trim(),
      features: updates.features.trim(),
      badge: updates.badge.trim(),
      price: parseFloat(updates.price),
      stock: parseInt(updates.stock, 10),
      isGame: updates.category === 'pc-games'
    };
    write(KEYS.PRODUCTS, products);
    return { success: true };
  }

  function adminDeleteProduct(id) {
    const products = read(KEYS.PRODUCTS).filter(p => p.id !== Number(id));
    write(KEYS.PRODUCTS, products);
    return { success: true };
  }

  function adminUpdateOrderStatus(orderId, newStatus) {
    const orders = read(KEYS.ORDERS);
    const order = orders.find(o => o.orderId === orderId);
    if (!order) return { success: false, message: 'Order not found' };
    order.status = newStatus;
    write(KEYS.ORDERS, orders);
    return { success: true };
  }

  function resetDatabase() {
    localStorage.setItem(KEYS.USERS, JSON.stringify(DEFAULT_USERS));
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(DEFAULT_PRODUCTS));
    localStorage.setItem(KEYS.CART, JSON.stringify([]));
    localStorage.setItem(KEYS.ORDERS, JSON.stringify([]));
  }

  return {
    login, logout, getCurrentUser,
    getAllProducts, getProductsByCategory, searchProducts,
    getCart, getCartCount, addToCart, updateCartQuantity, removeCartItem, clearCart,
    placeOrder, getOrders, getOrderById,
    adminAddProduct, adminUpdateProduct, adminDeleteProduct, adminUpdateOrderStatus,
    resetDatabase
  };
})();