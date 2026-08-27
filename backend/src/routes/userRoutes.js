const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Photo = require('../models/Photo');
const Like = require('../models/Like');
const auth = require('../middleware/auth');
const cloudinary = require('../config/cloudinary');
const upload = require('../middleware/upload');

// @route   GET /api/users
router.get('/', auth, async (req, res) => {
  try {
    const currentUser = await User.findById(req.user.id);
    
    // Get users to show (excluding self and already liked)
    const likedUsers = await Like.find({ fromUser: req.user.id }).distinct('toUser');
    
    const users = await User.find({
      _id: { $ne: req.user.id, $nin: likedUsers },
      gender: currentUser.lookingFor === 'both' 
        ? { $in: ['male', 'female'] } 
        : currentUser.lookingFor,
      isVerified: true
    })
    .select('-password')
    .populate('photos')
    .limit(20);

    res.json(users);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET /api/users/:id
router.get('/:id', auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password')
      .populate('photos');
    
    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }
    
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT /api/users/profile
router.put('/profile', auth, async (req, res) => {
  try {
    const { name, bio, age, lookingFor, preferences } = req.body;
    const user = await User.findById(req.user.id);

    if (name) user.name = name;
    if (bio) user.bio = bio;
    if (age) user.age = age;
    if (lookingFor) user.lookingFor = lookingFor;
    if (preferences) user.preferences = preferences;

    await user.save();
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;