const mongoose = require('mongoose');

const LikeSchema = new mongoose.Schema({
  fromUser: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  toUser: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['kiss', 'miss'], required: true },
  createdAt: { type: Date, default: Date.now }
});

// Prevent duplicate likes
LikeSchema.index({ fromUser: 1, toUser: 1 }, { unique: true });

module.exports = mongoose.model('Like', LikeSchema);