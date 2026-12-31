/**
 * @file mock-server/server.js
 * @description Standalone zero-dependency Node.js fallback API for LOADOUT.
 * Mirrors the exact Express + Mongoose backend contract (18 gaming gear items in DZD,
 * public GET /api/products & /api/products/:id, POST /api/auth/register & login,
 * and JWT-protected POST /api/orders & GET /api/orders/mine) when MongoDB is not
 * yet running locally.
 */

const http = require('http');
const crypto = require('crypto');

const PORT = Number(process.env.PORT || 5000);
const HOST = '0.0.0.0';

const users = [
  {
    _id: 'u-demo-001',
    name: 'Alex Mercer',
    email: 'demo@ensta.fr',
    password: 'password123',
  },
];

const activeTokens = new Map();
const orders = [];

const products = [
  {
    "_id": "loadout-001",
    "name": "DualSense Edge Wireless Controller",
    "price": 28500,
    "originalPrice": 32000,
    "category": "Controllers",
    "platform": "PS5",
    "warranty": "1Y",
    "stock": 12,
    "edition": "PRO EDITION",
    "releaseYear": 2025,
    "image": "https://gmedia.playstation.com/is/image/SIEPDC/dualsense-edge-listing-thumb-01-en-23aug22?$facebook$",
    "description": "Pro-grade PS5 controller with swappable stick modules, adjustable trigger stops, and remappable back buttons. Includes a braided USB-C cable and carrying case."
  },
  {
    "_id": "loadout-002",
    "name": "Xbox Elite Wireless Controller Series 2",
    "price": 31500,
    "originalPrice": null,
    "category": "Controllers",
    "platform": "Xbox",
    "warranty": "1Y",
    "stock": 8,
    "edition": "ELITE",
    "releaseYear": 2024,
    "image": "https://assets.xboxservices.com/assets/e8/68/e8687b60-34a3-4189-828f-bc31f1126736.jpg?n=999666_Image-Priority-Image-0_Performance_1248x1128.jpg",
    "description": "Precision-engineered pro pad with tension-adjustable thumbsticks, rubberized grip, and a rechargeable battery. Includes interchangeable paddles, thumbstick caps, and a magnetic charging dock."
  },
  {
    "_id": "loadout-003",
    "name": "8BitDo Ultimate Bluetooth Controller",
    "price": 9800,
    "originalPrice": null,
    "category": "Controllers",
    "platform": "Switch",
    "warranty": "1Y",
    "stock": 15,
    "edition": "WIRELESS",
    "releaseYear": 2024,
    "image": "https://www.8bitdo.com/images/2022/ultimate-bluetooth-controller/08-l.jpg",
    "description": "Compact hybrid controller with hall-effect joysticks, remappable back buttons, and a charging cradle. Connects wirelessly across Switch, PC, and mobile out of the box."
  },
  {
    "_id": "loadout-004",
    "name": "Scuf Reflex FPS Controller",
    "price": 34900,
    "originalPrice": 39000,
    "category": "Controllers",
    "platform": "PS5",
    "warranty": "1Y",
    "stock": 3,
    "edition": "FPS",
    "releaseYear": 2025,
    "image": "https://res.cloudinary.com/scuf-pwa/image/upload/f_auto,q_auto/q_auto/v1752053093/products/PDPs/Reflex/reflex_fps_lightgray_front_playstation_controller_750x750_1_xl5vhx.png",
    "description": "Competitive FPS layout with instant triggers, four rear remap paddles, and textured thumbstick grips. Hand-assembled and tuned for fast shooters straight out of the box."
  },
  {
    "_id": "loadout-005",
    "name": "HyperX Cloud III Wireless Headset",
    "price": 19500,
    "originalPrice": 22500,
    "category": "Audio",
    "platform": "PC",
    "warranty": "2Y",
    "stock": 11,
    "edition": "WIRELESS",
    "releaseYear": 2024,
    "image": "https://cdn.shopify.com/s/files/1/0561/8345/5901/files/hyperx_cloud_iii_wireless_red_77z46aa_main_1.jpg?v=1775587372",
    "description": "Angled 53mm drivers and memory-foam earcups deliver punchy, detailed game audio for long sessions. Offers up to 120 hours of battery life with low-latency 2.4GHz wireless."
  },
  {
    "_id": "loadout-006",
    "name": "Razer Barracuda Pro Wireless Headset",
    "price": 42000,
    "originalPrice": null,
    "category": "Audio",
    "platform": "UNIVERSAL",
    "warranty": "2Y",
    "stock": 6,
    "edition": "PRO",
    "releaseYear": 2024,
    "image": "https://medias-p1.phoenix.razer.com/sys-master-phoenix-images-container/he8/hfc/9522060623902/barracuda-pro-3-500x500.png",
    "description": "Premium wireless headset with hybrid active noise cancellation, 50mm bio-cellulose drivers, and THX Spatial Audio. Connects over 2.4GHz or Bluetooth for all-day comfort."
  },
  {
    "_id": "loadout-007",
    "name": "Razer BlackShark V2 Pro",
    "price": 24800,
    "originalPrice": 27000,
    "category": "Audio",
    "platform": "PC",
    "warranty": "1Y",
    "stock": 9,
    "edition": "ESPORT",
    "releaseYear": 2025,
    "image": "https://medias-p1.phoenix.razer.com/sys-master-phoenix-images-container/hbb/h09/9763375775774/blackshark-v2-pro-white-2023-2-500x500.png",
    "description": "Lightweight esports headset with titanium-coated drivers and a super-clear detachable boom mic. Tuned for positional accuracy in competitive shooters."
  },
  {
    "_id": "loadout-008",
    "name": "Logitech G Pro X TKL Keyboard",
    "price": 23500,
    "originalPrice": null,
    "category": "Keyboards",
    "platform": "PC",
    "warranty": "2Y",
    "stock": 7,
    "edition": "TKL",
    "releaseYear": 2024,
    "image": "https://resource.logitechg.com/c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/gaming/en/products/pro-x-tkl/gallery-2-pro-x-tkl-black-lightspeed-gaming-keyboard.png.png",
    "description": "Tenkeyless esports keyboard with hot-swappable switches, PBT keycaps, and LIGHTSYNC RGB lighting. Built in a sturdy aluminum-top frame with dedicated media controls."
  },
  {
    "_id": "loadout-009",
    "name": "Keychron Q1 Pro Mechanical Keyboard",
    "price": 26900,
    "originalPrice": 29900,
    "category": "Keyboards",
    "platform": "PC",
    "warranty": "2Y",
    "stock": 5,
    "edition": "Q1 PRO",
    "releaseYear": 2025,
    "image": "https://cdn.shopify.com/s/files/1/0059/0630/1017/products/Keychron-Q1-Pro-QMK-VIA-wireless-custom-mechanical-keyboard-knob-75-percent-layout-full-aluminum-grey-frame-for-Mac-Windows-Linux-with-RGB-backlight-hot-swappable-K-Pro-switch-red.jpg?v=1689309013",
    "description": "Gasket-mounted 75% keyboard with a CNC aluminum body, double-gasket design, and hot-swap switches. Connects over Bluetooth, 2.4GHz, or USB-C with full QMK/VIA remapping."
  },
  {
    "_id": "loadout-010",
    "name": "Razer Huntsman V3 Pro",
    "price": 32900,
    "originalPrice": null,
    "category": "Keyboards",
    "platform": "PC",
    "warranty": "1Y",
    "stock": 4,
    "edition": "ANALOG",
    "releaseYear": 2024,
    "image": "https://medias-p1.phoenix.razer.com/sys-master-phoenix-images-container/h61/h66/9705254158366/huntsman-v3-pro-mini-2-500x500.png",
    "description": "Analog optical keyboard with adjustable actuation from 0.1mm to 4mm and rapid-trigger mode. Comes with a magnetic wrist rest and a textured volume roller."
  },
  {
    "_id": "loadout-011",
    "name": "Logitech G Pro X Superlight 2",
    "price": 18900,
    "originalPrice": 21000,
    "category": "Mice",
    "platform": "PC",
    "warranty": "2Y",
    "stock": 16,
    "edition": "SUPERLIGHT",
    "releaseYear": 2024,
    "image": "https://resource.logitechg.com/c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/gaming/en/products/pro-x-superlight-2/new-gallery-assets-2025/pro-x-superlight-2-mice-top-angle-black-gallery-1.png",
    "description": "Ultra-light esports mouse at just 60 grams with the HERO 2 sensor and 95-hour battery life. Built for speed with PTFE feet and a seamless, minimal shell."
  },
  {
    "_id": "loadout-012",
    "name": "Razer Basilisk V3 Pro",
    "price": 17500,
    "originalPrice": null,
    "category": "Mice",
    "platform": "PC",
    "warranty": "1Y",
    "stock": 10,
    "edition": "WIRELESS",
    "releaseYear": 2023,
    "image": "https://assets2.razerzone.com/images/pnx.assets/62dd52710c7316e57f1107a6d8a0a14d/razer-basilisk-v3-pro.webp",
    "description": "Ergonomic wireless mouse with a 30K optical sensor, 13 programmable controls, and underglow RGB. Features a smart-reel free-spin scroll wheel and wireless charging support."
  },
  {
    "_id": "loadout-013",
    "name": "Glorious Model O 2 Wireless",
    "price": 12900,
    "originalPrice": 14500,
    "category": "Mice",
    "platform": "PC",
    "warranty": "1Y",
    "stock": 3,
    "edition": "WIRELESS",
    "releaseYear": 2025,
    "image": "https://cdn.shopify.com/s/files/1/0549/2681/files/GLO-MS-OWV2-MB_Web_Gallery_Front_0bc8a820-937a-4157-ba94-de7eca86e085.webp?v=1714643613",
    "description": "Honeycomb-light symmetrical mouse with a 26K sensor, optical switches, and 80-hour battery. A dependable pick for fingertip and claw grip players."
  },
  {
    "_id": "loadout-014",
    "name": "ASUS ROG Swift OLED 27\"",
    "price": 129000,
    "originalPrice": 145000,
    "category": "Displays",
    "platform": "PC",
    "warranty": "2Y",
    "stock": 4,
    "edition": "OLED 240HZ",
    "releaseYear": 2025,
    "image": "https://dlcdnwebimgs.asus.com/gain/59F76A27-DF1B-4EB6-A47A-9604D403C261",
    "description": "27-inch QHD OLED gaming monitor with a 240Hz refresh rate and 0.03ms response time. Covers 99% DCI-P3 with infinite contrast and a custom heatsink to prevent burn-in."
  },
  {
    "_id": "loadout-015",
    "name": "Samsung Odyssey G7 32\"",
    "price": 88000,
    "originalPrice": null,
    "category": "Displays",
    "platform": "PC",
    "warranty": "2Y",
    "stock": 6,
    "edition": "CURVED",
    "releaseYear": 2024,
    "image": "https://images.samsung.com/is/image/samsung/p6pim/us/ls32bg702enxgo/gallery/us-gaming-ls32bg702enxgo-----odyssey-g--b--k-uhd-ips----hz--ms-gtg--with-g-sync-gaming-monitor-black-552009602?wid=800&hei=1000",
    "description": "1000R curved 32-inch QHD monitor with 240Hz refresh rate and 1ms response time. Features HDR600, CoreSync ambient lighting, and a height-adjustable stand."
  },
  {
    "_id": "loadout-016",
    "name": "Secretlab Titan Evo Gaming Chair",
    "price": 58000,
    "originalPrice": 64000,
    "category": "Chairs",
    "platform": "UNIVERSAL",
    "warranty": "2Y",
    "stock": 5,
    "edition": "TITAN EVO",
    "releaseYear": 2024,
    "image": "https://images.secretlab.co/theme/common/social_meta_main-min.jpg",
    "description": "Ergonomic gaming chair with cold-cure foam, a four-way adjustable lumbar system, and 4D armrests. Wrapped in durable NEO Hybrid leatherette with a full-length magnetic head pillow."
  },
  {
    "_id": "loadout-017",
    "name": "8BitDo Wireless USB Adapter 2",
    "price": 3500,
    "originalPrice": null,
    "category": "Accessories",
    "platform": "UNIVERSAL",
    "warranty": "1Y",
    "stock": 20,
    "edition": "ADAPTER 2",
    "releaseYear": 2024,
    "image": "https://cdn.shopify.com/s/files/1/0621/8894/5585/products/1_ef1aeef6-d1ea-47b4-869e-ba925f8a84c4.webp?v=1705991295",
    "description": "Plug-and-play USB adapter that connects Bluetooth controllers to Switch, PC, Steam Deck, and more. Supports 8BitDo Ultimate Software for button remapping and macros."
  },
  {
    "_id": "loadout-018",
    "name": "Elgato Stream Deck MK.2",
    "price": 24500,
    "originalPrice": 27500,
    "category": "Accessories",
    "platform": "UNIVERSAL",
    "warranty": "2Y",
    "stock": 12,
    "edition": "MK.2",
    "releaseYear": 2024,
    "image": "https://res.cloudinary.com/elgato-pwa/image/upload/v1770385536/2026/DS%20Photo%20Background%20Updates/sd_mk2_black_Desk.png",
    "description": "Fifteen customizable LCD keys let you launch apps, switch scenes, and control your stream with a single tap. Includes an adjustable desktop stand and USB-C cable."
  }
];

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  });
  res.end(JSON.stringify(payload));
}

function readBody(req) {
  return new Promise((resolve) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        resolve({});
      }
    });
  });
}

function issueToken(user) {
  const token = `loadout.${crypto.randomBytes(24).toString('hex')}`;
  activeTokens.set(token, { _id: user._id, name: user.name, email: user.email });
  return token;
}

function authenticate(req) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) return null;
  const token = header.slice(7).trim();
  return activeTokens.get(token) || null;
}

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  if (req.method === 'OPTIONS') return sendJson(res, 204, {});

  if (req.method === 'GET' && urlPath === '/api/health') {
    return sendJson(res, 200, { status: 'ok', service: 'loadout-mock-api' });
  }

  // Public products
  if (req.method === 'GET' && urlPath === '/api/products') {
    return sendJson(res, 200, products);
  }
  if (req.method === 'GET' && urlPath.startsWith('/api/products/')) {
    const id = urlPath.replace('/api/products/', '');
    const found = products.find((p) => p._id === id);
    return found
      ? sendJson(res, 200, found)
      : sendJson(res, 404, { message: 'Product not found.' });
  }

  // Auth
  if (req.method === 'POST' && urlPath === '/api/auth/register') {
    const { name, email, password } = await readBody(req);
    if (!name || !email || !password) {
      return sendJson(res, 400, { message: 'Name, email, and password are required.' });
    }
    const norm = String(email).trim().toLowerCase();
    if (users.some((u) => u.email === norm)) {
      return sendJson(res, 409, { message: 'An account with this email already exists.' });
    }
    const newUser = {
      _id: `u-${Date.now()}`,
      name: String(name).trim(),
      email: norm,
      password: String(password),
    };
    users.push(newUser);
    return sendJson(res, 201, {
      token: issueToken(newUser),
      user: { _id: newUser._id, name: newUser.name, email: newUser.email },
    });
  }

  if (req.method === 'POST' && urlPath === '/api/auth/login') {
    const { email, password } = await readBody(req);
    const norm = String(email || '').trim().toLowerCase();
    const user = users.find((u) => u.email === norm && u.password === String(password || ''));
    if (!user) return sendJson(res, 401, { message: 'Invalid email or password.' });
    return sendJson(res, 200, {
      token: issueToken(user),
      user: { _id: user._id, name: user.name, email: user.email },
    });
  }

  // Protected Orders
  if (req.method === 'POST' && urlPath === '/api/orders') {
    const user = authenticate(req);
    if (!user) return sendJson(res, 401, { message: 'Authorization token required.' });
    const { items } = await readBody(req);
    if (!Array.isArray(items) || items.length === 0) {
      return sendJson(res, 400, { message: 'Order must contain at least one item.' });
    }
    const subtotal = items.reduce((s, i) => s + Number(i.price || 0) * Number(i.quantity || 1), 0);
    const shipping = subtotal >= 15000 ? 0 : 600;
    const order = {
      _id: `ord-${Date.now()}`,
      orderNumber: `LDT-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      userId: user._id,
      items,
      subtotal,
      shipping,
      total: subtotal + shipping,
      date: new Date().toISOString(),
    };
    orders.unshift(order);
    return sendJson(res, 201, order);
  }

  if (req.method === 'GET' && urlPath === '/api/orders/mine') {
    const user = authenticate(req);
    if (!user) return sendJson(res, 401, { message: 'Authorization token required.' });
    return sendJson(res, 200, orders.filter((o) => o.userId === user._id));
  }

  return sendJson(res, 404, { message: `Route not found: ${req.method} ${urlPath}` });
});

server.listen(PORT, HOST, () => {
  console.log(`LOADOUT API listening on http://${HOST}:${PORT}/api`);
});
