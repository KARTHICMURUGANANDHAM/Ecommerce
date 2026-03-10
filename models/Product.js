const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ProductSchema = new Schema({
  vendor: {type:Schema.Types.ObjectId, ref:'User'},
  title: String,
  description: String,
  price: Number,
  mrp: Number,
  category: String,
  images: [String],
  rating: {type:Number, default:0},
  stock: {type:Number, default:0},
  badges: [String], // e.g. 'New', 'Trending'
  createdAt: {type:Date, default:Date.now}
});

module.exports = mongoose.model('Product', ProductSchema);
