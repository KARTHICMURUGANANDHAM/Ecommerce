require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const vendorRoutes = require('./routes/vendors');
const cartRoutes = require('./routes/cart');
const orderRoutes = require('./routes/orders');
const delhiveryRoutes = require('./routes/delhivery');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname,'uploads')));

// connect
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/eco-shop')
.then(()=> console.log('MongoDB connected'))
.catch(e=> console.error('MongoDB error', e));

// routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/vendors', vendorRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/delhivery', delhiveryRoutes);

const PORT = process.env.PORT || 8080;
app.listen(PORT, ()=> console.log('Server running on', PORT));
