const express = require('express');
const router = express.Router();
const Story = require('../models/Story');
const Product = require('../models/Product');
const auth = require('../middleware/auth');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

// add story
router.post('/story', auth, upload.single('media'), async (req,res)=>{
  if(req.user.role !== 'vendor') return res.status(403).json({msg:'Only vendor'});
  const url = req.file ? '/uploads/' + req.file.filename : req.body.mediaUrl;
  const s = new Story({vendor: req.user._id, mediaUrl: url, mediaType: req.body.mediaType || 'image'});
  await s.save();
  res.json(s);
});

// vendor products
router.get('/products', auth, async (req,res)=>{
  if(req.user.role !== 'vendor') return res.status(403).json({msg:'Only vendor'});
  const items = await Product.find({vendor: req.user._id});
  res.json(items);
});

module.exports = router;
