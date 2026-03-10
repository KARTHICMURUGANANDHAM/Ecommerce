const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const auth = require('../middleware/auth');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

// create product (vendor)
router.post('/', auth, upload.array('images',6), async (req,res)=>{
  try{
    if(req.user.role !== 'vendor') return res.status(403).json({msg:'Only vendors'});
    const imgs = (req.files || []).map(f=> '/uploads/' + f.filename);
    const p = new Product({...req.body, vendor: req.user._id, images: imgs});
    await p.save();
    res.json(p);
  }catch(e){ res.status(500).json({msg:'err'}); }
});

// list with filters
router.get('/', async (req,res)=>{
  const {category,search} = req.query;
  const q = {};
  if(category) q.category = category;
  if(search) q.title = new RegExp(search,'i');
  const items = await Product.find(q).limit(100);
  res.json(items);
});

// single
router.get('/:id', async (req,res)=>{
  const p = await Product.findById(req.params.id);
  if(!p) return res.status(404).json({msg:'Not found'});
  res.json(p);
});

// update (vendor)
router.put('/:id', auth, async (req,res)=>{
  const p = await Product.findById(req.params.id);
  if(!p) return res.status(404).json({msg:'Not found'});
  if(String(p.vendor) !== String(req.user._id)) return res.status(403).json({msg:'Not allowed'});
  Object.assign(p, req.body);
  await p.save();
  res.json(p);
});

module.exports = router;
