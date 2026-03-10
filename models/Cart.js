const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const CartSchema = new Schema({
  user: {type:Schema.Types.ObjectId, ref:'User'},
  items: [{
    product: {type:Schema.Types.ObjectId, ref:'Product'},
    quantity: {type:Number, default:1}
  }],
  updatedAt: {type:Date, default:Date.now}
});

module.exports = mongoose.model('Cart', CartSchema);
