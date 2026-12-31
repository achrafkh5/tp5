/**
 * @file backend/models/Product.js
 * @description Mongoose Product schema with gaming-gear metadata & DZD pricing.
 */

const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    originalPrice: { type: Number, default: null },
    description: { type: String, required: true },
    category: { type: String, required: true },
    platform: { type: String, required: true, enum: ['PC', 'PS5', 'Xbox', 'Switch', 'UNIVERSAL'] },
    warranty: { type: String, required: true },
    stock: { type: Number, required: true, min: 0 },
    edition: { type: String, required: true },
    image: { type: String, default: '' },
    releaseYear: { type: Number, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
