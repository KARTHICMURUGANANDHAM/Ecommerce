const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const OrderSchema = new Schema({
  user: {type:Schema.Types.ObjectId, ref:'User'},
  items: [{
    product: {type:Schema.Types.ObjectId, ref:'Product'},
    quantity: Number,
    price: Number
  }],
  subtotal: Number,
  shipping: Number,
  status: {type:String, enum:['processing','shipped','delivered','cancelled'], default:'processing'},
  address: Object,
  createdAt: {type:Date, default:Date.now},
  deliveryTracking: Object
});

module.exports = mongoose.model('Order', OrderSchema);
