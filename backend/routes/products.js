/**
 * @file backend/routes/products.js
 * @description Public catalog routes: GET /api/products & GET /api/products/:id.
 * Guests can browse the entire physical catalog without authenticating.
 */

const express = require('express');
const Product = require('../models/Product');

const router = express.Router();

router.get('/', async (_req, res) => {
  try {
    const products = await Product.find().sort({ releaseYear: -1, name: 1 }).lean();
    return res.status(200).json(products);
  } catch {
    return res.status(500).json({ message: 'Failed to load products.' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).lean();
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }
    return res.status(200).json(product);
  } catch {
    return res.status(400).json({ message: 'Invalid product ID.' });
  }
});

module.exports = router;
