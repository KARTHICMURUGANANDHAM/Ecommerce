const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// place order (basic)
router.post('/', auth, async (req,res)=>{
  const {address} = req.body;
  const cart = await Cart.findOne({user: req.user._id}).populate('items.product');
  if(!cart || cart.items.length===0) return res.status(400).json({msg:'Cart empty'});
  const items = cart.items.map(i=> ({product: i.product._id, quantity: i.quantity, price: i.product.price}));
  const subtotal = items.reduce((s,i)=> s + i.quantity * i.price, 0);
  const order = new Order({user: req.user._id, items, subtotal, shipping:0, address});
  await order.save();
  // clear cart
  cart.items = []; await cart.save();
  res.json(order);
});

// list orders
router.get('/', auth, async (req,res)=>{
  const orders = await Order.find({user:req.user._id}).sort('-createdAt');
  res.json(orders);
});

// reorder
router.post('/reorder/:id', auth, async (req,res)=>{
  const o = await Order.findById(req.params.id).populate('items.product');
  if(!o) return res.status(404).json({msg:'not found'});
  // create new order with same items
  const items = o.items.map(i=> ({product: i.product._id, quantity: i.quantity, price: i.price}));
  const newO = new Order({user: req.user._id, items, subtotal:o.subtotal, shipping:o.shipping, address: o.address});
  await newO.save();
  res.json(newO);
});

module.exports = router;
