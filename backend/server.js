/**
 * @file backend/server.js
 * @description Express + Mongoose API server for LOADOUT.
 * Listens on 0.0.0.0:PORT with CORS enabled and connects to MONGO_URI from .env.
 */

require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const authRoutes = require('./routes/auth');
const productsRoutes = require('./routes/products');
const ordersRoutes = require('./routes/orders');

const PORT = Number(process.env.PORT || 5000);
const HOST = '0.0.0.0';
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/loadout';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'loadout-backend' });
});

app.use('/api/auth', authRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/orders', ordersRoutes);

mongoose
  .connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log(`Connected to MongoDB: ${MONGO_URI}`);
    app.listen(PORT, HOST, () => {
      console.log(`LOADOUT backend listening on http://${HOST}:${PORT}/api`);
    });
  })
  .catch((err) => {
    console.error(`MongoDB connection failed (${MONGO_URI}):`, err.message);
    process.exit(1);
  });
