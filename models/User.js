const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserSchema = new Schema({
  name: String,
  email: {type:String, unique:true},
  password: String,
  role: {type:String, enum:['customer','vendor','admin'], default:'customer'},
  createdAt: {type:Date, default:Date.now}
});

module.exports = mongoose.model('User', UserSchema);
