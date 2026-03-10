const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const StorySchema = new Schema({
  vendor: {type:Schema.Types.ObjectId, ref:'User'},
  mediaUrl: String,
  mediaType: {type:String, enum:['image','video'], default:'image'},
  createdAt: {type:Date, default:Date.now},
  expiresAt: Date
});

module.exports = mongoose.model('Story', StorySchema);
