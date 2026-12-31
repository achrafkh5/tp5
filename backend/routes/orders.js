/**
 * @file backend/routes/orders.js
 * @description Protected order routes: POST /api/orders & GET /api/orders/mine.
 * Requires a valid JWT Bearer token via requireAuth middleware.
 */

const express = require('express');
const crypto = require('crypto');
const Order = require('../models/Order');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

const FREE_SHIPPING_THRESHOLD = 15000;
const FLAT_SHIPPING_DZD = 600;

router.post('/', requireAuth, async (req, res) => {
  try {
    const { items } = req.body || {};
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Order must contain at least one item.' });
    }

    const sanitizedItems = items.map((entry) => ({
      productId: String(entry.productId || entry._id || ''),
      name: String(entry.name || 'LOADOUT Gear'),
      platform: String(entry.platform || 'PS5'),
      price: Number(entry.price || 0),
      quantity: Math.max(1, Number(entry.quantity || 1)),
      image: String(entry.image || ''),
    }));

    const subtotal = sanitizedItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_DZD;
    const total = subtotal + shipping;
    const orderNumber = `LDT-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

    const order = await Order.create({
      orderNumber,
      userId: req.user.userId,
      items: sanitizedItems,
      subtotal,
      shipping,
      total,
      date: new Date(),
    });

    return res.status(201).json(order);
  } catch {
    return res.status(500).json({ message: 'Failed to save order.' });
  }
});

router.get('/mine', requireAuth, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.userId })
      .sort({ date: -1 })
      .lean();
    return res.status(200).json(orders);
  } catch {
    return res.status(500).json({ message: 'Failed to load your orders.' });
  }
});

module.exports = router;
