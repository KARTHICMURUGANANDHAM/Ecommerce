const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Cart = require('../models/Cart');

router.get('/', auth, async (req,res)=>{
  let cart = await Cart.findOne({user: req.user._id}).populate('items.product');
  if(!cart) cart = await new Cart({user:req.user._id, items:[]}).save();
  res.json(cart);
});

router.post('/add', auth, async (req,res)=>{
  const {productId, qty} = req.body;
  let cart = await Cart.findOne({user:req.user._id});
  if(!cart) cart = new Cart({user:req.user._id, items:[]});
  const idx = cart.items.findIndex(i=> String(i.product) === String(productId));
  if(idx >= 0) cart.items[idx].quantity += (qty || 1);
  else cart.items.push({product: productId, quantity: qty || 1});
  cart.updatedAt = new Date();
  await cart.save();
  res.json(cart);
});

router.post('/update', auth, async (req,res)=>{
  const {productId, qty} = req.body;
  const cart = await Cart.findOne({user:req.user._id});
  if(!cart) return res.status(404).json({msg:'No cart'});
  cart.items = cart.items.map(it=> String(it.product) === String(productId) ? {product:it.product, quantity: qty} : it).filter(Boolean);
  await cart.save();
  res.json(cart);
});

router.post('/remove', auth, async (req,res)=>{
  const {productId} = req.body;
  const cart = await Cart.findOne({user:req.user._id});
  if(!cart) return res.status(404).json({msg:'No cart'});
  cart.items = cart.items.filter(it=> String(it.product) !== String(productId));
  await cart.save();
  res.json(cart);
});

module.exports = router;
