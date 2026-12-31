/**
 * @file backend/seed/gear.js
 * @description Seeds 18 gaming gear items into MongoDB with DZD pricing,
 * original 2-sentence product descriptions, and real product photo URLs.
 * The mobile app also bundles normalised 600x900 posters in assets/products/.
 * Run with: npm run seed
 */

require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Product = require('../models/Product');
const User = require('../models/User');

function buildGearList() {
  return [
    {
      name: "DualSense Edge Wireless Controller",
      price: 28500,
      originalPrice: 32000,
      category: "Controllers",
      platform: "PS5",
      warranty: "1Y",
      stock: 12,
      edition: "PRO EDITION",
      releaseYear: 2025,
      image: "https://gmedia.playstation.com/is/image/SIEPDC/dualsense-edge-listing-thumb-01-en-23aug22?$facebook$",
      description:
        "Pro-grade PS5 controller with swappable stick modules, adjustable trigger stops, and remappable back buttons. Includes a braided USB-C cable and carrying case.",
    },
    {
      name: "Xbox Elite Wireless Controller Series 2",
      price: 31500,
      originalPrice: null,
      category: "Controllers",
      platform: "Xbox",
      warranty: "1Y",
      stock: 8,
      edition: "ELITE",
      releaseYear: 2024,
      image: "https://assets.xboxservices.com/assets/e8/68/e8687b60-34a3-4189-828f-bc31f1126736.jpg?n=999666_Image-Priority-Image-0_Performance_1248x1128.jpg",
      description:
        "Precision-engineered pro pad with tension-adjustable thumbsticks, rubberized grip, and a rechargeable battery. Includes interchangeable paddles, thumbstick caps, and a magnetic charging dock.",
    },
    {
      name: "8BitDo Ultimate Bluetooth Controller",
      price: 9800,
      originalPrice: null,
      category: "Controllers",
      platform: "Switch",
      warranty: "1Y",
      stock: 15,
      edition: "WIRELESS",
      releaseYear: 2024,
      image: "https://www.8bitdo.com/images/2022/ultimate-bluetooth-controller/08-l.jpg",
      description:
        "Compact hybrid controller with hall-effect joysticks, remappable back buttons, and a charging cradle. Connects wirelessly across Switch, PC, and mobile out of the box.",
    },
    {
      name: "Scuf Reflex FPS Controller",
      price: 34900,
      originalPrice: 39000,
      category: "Controllers",
      platform: "PS5",
      warranty: "1Y",
      stock: 3,
      edition: "FPS",
      releaseYear: 2025,
      image: "https://res.cloudinary.com/scuf-pwa/image/upload/f_auto,q_auto/q_auto/v1752053093/products/PDPs/Reflex/reflex_fps_lightgray_front_playstation_controller_750x750_1_xl5vhx.png",
      description:
        "Competitive FPS layout with instant triggers, four rear remap paddles, and textured thumbstick grips. Hand-assembled and tuned for fast shooters straight out of the box.",
    },
    {
      name: "HyperX Cloud III Wireless Headset",
      price: 19500,
      originalPrice: 22500,
      category: "Audio",
      platform: "PC",
      warranty: "2Y",
      stock: 11,
      edition: "WIRELESS",
      releaseYear: 2024,
      image: "https://cdn.shopify.com/s/files/1/0561/8345/5901/files/hyperx_cloud_iii_wireless_red_77z46aa_main_1.jpg?v=1775587372",
      description:
        "Angled 53mm drivers and memory-foam earcups deliver punchy, detailed game audio for long sessions. Offers up to 120 hours of battery life with low-latency 2.4GHz wireless.",
    },
    {
      name: "Razer Barracuda Pro Wireless Headset",
      price: 42000,
      originalPrice: null,
      category: "Audio",
      platform: "UNIVERSAL",
      warranty: "2Y",
      stock: 6,
      edition: "PRO",
      releaseYear: 2024,
      image: "https://medias-p1.phoenix.razer.com/sys-master-phoenix-images-container/he8/hfc/9522060623902/barracuda-pro-3-500x500.png",
      description:
        "Premium wireless headset with hybrid active noise cancellation, 50mm bio-cellulose drivers, and THX Spatial Audio. Connects over 2.4GHz or Bluetooth for all-day comfort.",
    },
    {
      name: "Razer BlackShark V2 Pro",
      price: 24800,
      originalPrice: 27000,
      category: "Audio",
      platform: "PC",
      warranty: "1Y",
      stock: 9,
      edition: "ESPORT",
      releaseYear: 2025,
      image: "https://medias-p1.phoenix.razer.com/sys-master-phoenix-images-container/hbb/h09/9763375775774/blackshark-v2-pro-white-2023-2-500x500.png",
      description:
        "Lightweight esports headset with titanium-coated drivers and a super-clear detachable boom mic. Tuned for positional accuracy in competitive shooters.",
    },
    {
      name: "Logitech G Pro X TKL Keyboard",
      price: 23500,
      originalPrice: null,
      category: "Keyboards",
      platform: "PC",
      warranty: "2Y",
      stock: 7,
      edition: "TKL",
      releaseYear: 2024,
      image: "https://resource.logitechg.com/c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/gaming/en/products/pro-x-tkl/gallery-2-pro-x-tkl-black-lightspeed-gaming-keyboard.png.png",
      description:
        "Tenkeyless esports keyboard with hot-swappable switches, PBT keycaps, and LIGHTSYNC RGB lighting. Built in a sturdy aluminum-top frame with dedicated media controls.",
    },
    {
      name: "Keychron Q1 Pro Mechanical Keyboard",
      price: 26900,
      originalPrice: 29900,
      category: "Keyboards",
      platform: "PC",
      warranty: "2Y",
      stock: 5,
      edition: "Q1 PRO",
      releaseYear: 2025,
      image: "https://cdn.shopify.com/s/files/1/0059/0630/1017/products/Keychron-Q1-Pro-QMK-VIA-wireless-custom-mechanical-keyboard-knob-75-percent-layout-full-aluminum-grey-frame-for-Mac-Windows-Linux-with-RGB-backlight-hot-swappable-K-Pro-switch-red.jpg?v=1689309013",
      description:
        "Gasket-mounted 75% keyboard with a CNC aluminum body, double-gasket design, and hot-swap switches. Connects over Bluetooth, 2.4GHz, or USB-C with full QMK/VIA remapping.",
    },
    {
      name: "Razer Huntsman V3 Pro",
      price: 32900,
      originalPrice: null,
      category: "Keyboards",
      platform: "PC",
      warranty: "1Y",
      stock: 4,
      edition: "ANALOG",
      releaseYear: 2024,
      image: "https://medias-p1.phoenix.razer.com/sys-master-phoenix-images-container/h61/h66/9705254158366/huntsman-v3-pro-mini-2-500x500.png",
      description:
        "Analog optical keyboard with adjustable actuation from 0.1mm to 4mm and rapid-trigger mode. Comes with a magnetic wrist rest and a textured volume roller.",
    },
    {
      name: "Logitech G Pro X Superlight 2",
      price: 18900,
      originalPrice: 21000,
      category: "Mice",
      platform: "PC",
      warranty: "2Y",
      stock: 16,
      edition: "SUPERLIGHT",
      releaseYear: 2024,
      image: "https://resource.logitechg.com/c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/gaming/en/products/pro-x-superlight-2/new-gallery-assets-2025/pro-x-superlight-2-mice-top-angle-black-gallery-1.png",
      description:
        "Ultra-light esports mouse at just 60 grams with the HERO 2 sensor and 95-hour battery life. Built for speed with PTFE feet and a seamless, minimal shell.",
    },
    {
      name: "Razer Basilisk V3 Pro",
      price: 17500,
      originalPrice: null,
      category: "Mice",
      platform: "PC",
      warranty: "1Y",
      stock: 10,
      edition: "WIRELESS",
      releaseYear: 2023,
      image: "https://assets2.razerzone.com/images/pnx.assets/62dd52710c7316e57f1107a6d8a0a14d/razer-basilisk-v3-pro.webp",
      description:
        "Ergonomic wireless mouse with a 30K optical sensor, 13 programmable controls, and underglow RGB. Features a smart-reel free-spin scroll wheel and wireless charging support.",
    },
    {
      name: "Glorious Model O 2 Wireless",
      price: 12900,
      originalPrice: 14500,
      category: "Mice",
      platform: "PC",
      warranty: "1Y",
      stock: 3,
      edition: "WIRELESS",
      releaseYear: 2025,
      image: "https://cdn.shopify.com/s/files/1/0549/2681/files/GLO-MS-OWV2-MB_Web_Gallery_Front_0bc8a820-937a-4157-ba94-de7eca86e085.webp?v=1714643613",
      description:
        "Honeycomb-light symmetrical mouse with a 26K sensor, optical switches, and 80-hour battery. A dependable pick for fingertip and claw grip players.",
    },
    {
      name: "ASUS ROG Swift OLED 27\"",
      price: 129000,
      originalPrice: 145000,
      category: "Displays",
      platform: "PC",
      warranty: "2Y",
      stock: 4,
      edition: "OLED 240HZ",
      releaseYear: 2025,
      image: "https://dlcdnwebimgs.asus.com/gain/59F76A27-DF1B-4EB6-A47A-9604D403C261",
      description:
        "27-inch QHD OLED gaming monitor with a 240Hz refresh rate and 0.03ms response time. Covers 99% DCI-P3 with infinite contrast and a custom heatsink to prevent burn-in.",
    },
    {
      name: "Samsung Odyssey G7 32\"",
      price: 88000,
      originalPrice: null,
      category: "Displays",
      platform: "PC",
      warranty: "2Y",
      stock: 6,
      edition: "CURVED",
      releaseYear: 2024,
      image: "https://images.samsung.com/is/image/samsung/p6pim/us/ls32bg702enxgo/gallery/us-gaming-ls32bg702enxgo-----odyssey-g--b--k-uhd-ips----hz--ms-gtg--with-g-sync-gaming-monitor-black-552009602?wid=800&hei=1000",
      description:
        "1000R curved 32-inch QHD monitor with 240Hz refresh rate and 1ms response time. Features HDR600, CoreSync ambient lighting, and a height-adjustable stand.",
    },
    {
      name: "Secretlab Titan Evo Gaming Chair",
      price: 58000,
      originalPrice: 64000,
      category: "Chairs",
      platform: "UNIVERSAL",
      warranty: "2Y",
      stock: 5,
      edition: "TITAN EVO",
      releaseYear: 2024,
      image: "https://images.secretlab.co/theme/common/social_meta_main-min.jpg",
      description:
        "Ergonomic gaming chair with cold-cure foam, a four-way adjustable lumbar system, and 4D armrests. Wrapped in durable NEO Hybrid leatherette with a full-length magnetic head pillow.",
    },
    {
      name: "8BitDo Wireless USB Adapter 2",
      price: 3500,
      originalPrice: null,
      category: "Accessories",
      platform: "UNIVERSAL",
      warranty: "1Y",
      stock: 20,
      edition: "ADAPTER 2",
      releaseYear: 2024,
      image: "https://cdn.shopify.com/s/files/1/0621/8894/5585/products/1_ef1aeef6-d1ea-47b4-869e-ba925f8a84c4.webp?v=1705991295",
      description:
        "Plug-and-play USB adapter that connects Bluetooth controllers to Switch, PC, Steam Deck, and more. Supports 8BitDo Ultimate Software for button remapping and macros.",
    },
    {
      name: "Elgato Stream Deck MK.2",
      price: 24500,
      originalPrice: 27500,
      category: "Accessories",
      platform: "UNIVERSAL",
      warranty: "2Y",
      stock: 12,
      edition: "MK.2",
      releaseYear: 2024,
      image: "https://res.cloudinary.com/elgato-pwa/image/upload/v1770385536/2026/DS%20Photo%20Background%20Updates/sd_mk2_black_Desk.png",
      description:
        "Fifteen customizable LCD keys let you launch apps, switch scenes, and control your stream with a single tap. Includes an adjustable desktop stand and USB-C cable.",
    },
  ];
}


async function seedDatabase({ skipDisconnect = false } = {}) {
  const gear = buildGearList();

  await Product.deleteMany({});
  const inserted = await Product.insertMany(gear);

  // Ensure demo student account exists
  const demoEmail = 'demo@ensta.fr';
  const existingDemo = await User.findOne({ email: demoEmail });
  if (!existingDemo) {
    const passwordHash = await bcrypt.hash('password123', 10);
    await User.create({
      name: 'Alex Mercer',
      email: demoEmail,
      passwordHash,
    });
  }

  console.log(`\nSeeded ${inserted.length} gaming gear items into MongoDB.`);
  if (!skipDisconnect) {
    await mongoose.disconnect();
  }
  return inserted.length;
}

if (require.main === module) {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/loadout';
  mongoose
    .connect(uri, { serverSelectionTimeoutMS: 5000 })
    .then(() => seedDatabase())
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('Seed failed:', err.message);
      process.exit(1);
    });
}

module.exports = { seedDatabase, buildGearList };
