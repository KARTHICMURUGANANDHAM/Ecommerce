const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// register
router.post('/register', async (req,res)=>{
  const {name,email,password,role} = req.body;
  try{
    if(await User.findOne({email})) return res.status(400).json({msg:'Email exists'});
    const hashed = await bcrypt.hash(password,10);
    const user = new User({name,email,password:hashed, role: role || 'customer'});
    await user.save();
    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET || 'change_this_secret',{expiresIn:'7d'});
    res.json({token, user:{id:user._id,name:user.name,email:user.email,role:user.role}});
  }catch(e){ console.error(e); res.status(500).json({msg:'err'}); }
});

// login
router.post('/login', async(req,res)=>{
  const {email,password} = req.body;
  try{
    const user = await User.findOne({email});
    if(!user) return res.status(400).json({msg:'Invalid'});
    const ok = await bcrypt.compare(password, user.password);
    if(!ok) return res.status(400).json({msg:'Invalid'});
    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET || 'change_this_secret',{expiresIn:'7d'});
    res.json({token, user:{id:user._id,name:user.name,email:user.email,role:user.role}});
  }catch(e){ res.status(500).json({msg:'err'}); }
});

module.exports = router;
