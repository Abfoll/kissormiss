const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, enum: ['male', 'female', 'other'], required: true },
  lookingFor: { type: String, enum: ['male', 'female', 'both'], required: true },
  bio: { type: String, maxlength: 500 },
  location: {
    city: String,
    country: String,
    coordinates: { type: [Number], index: '2dsphere' } // [longitude, latitude]
  },
  photos: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Photo' }],
  isVerified: { type: Boolean, default: false },
  preferences: {
    ageRange: { min: Number, max: Number },
    distance: Number
  },
  createdAt: { type: Date, default: Date.now },
  lastActive: { type: Date, default: Date.now }
});

UserSchema.pre('save', async function() {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

UserSchema.methods.comparePassword = async function(password) {
  return await bcrypt.compare(password, this.password);
};

module.exports = mongoose.model('User', UserSchema);