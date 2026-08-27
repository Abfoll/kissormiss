const express = require('express');
const router = express.Router();
const Like = require('../models/Like');
const Match = require('../models/Match');
const User = require('../models/User');
const auth = require('../middleware/auth');

// @route   POST /api/matches/kiss
router.post('/kiss', auth, async (req, res) => {
  try {
    const { userId } = req.body;
    const fromUser = req.user.id;

    // Check if already liked
    const existingLike = await Like.findOne({
      fromUser,
      toUser: userId
    });

    if (existingLike) {
      return res.status(400).json({ msg: 'Already liked this user' });
    }

    // Create the like
    const like = new Like({
      fromUser,
      toUser: userId,
      type: 'kiss'
    });
    await like.save();

    // Check if mutual (the other user already liked this user)
    const mutualLike = await Like.findOne({
      fromUser: userId,
      toUser: fromUser,
      type: 'kiss'
    });

    if (mutualLike) {
      // It's a match!
      const match = new Match({
        users: [fromUser, userId]
      });
      await match.save();

      res.json({ 
        match: true, 
        matchId: match._id,
        msg: 'It\'s a match! 🎉' 
      });
    } else {
      res.json({ match: false });
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST /api/matches/miss
router.post('/miss', auth, async (req, res) => {
  try {
    const { userId } = req.body;
    
    const like = new Like({
      fromUser: req.user.id,
      toUser: userId,
      type: 'miss'
    });
    await like.save();

    res.json({ msg: 'Passed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET /api/matches
router.get('/', auth, async (req, res) => {
  try {
    const matches = await Match.find({
      users: req.user.id,
      isActive: true
    })
    .populate('users', '-password')
    .sort({ updatedAt: -1 });

    res.json(matches);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET /api/matches/:id
router.get('/:id', auth, async (req, res) => {
  try {
    const match = await Match.findById(req.params.id)
      .populate('users', '-password');
    
    if (!match) {
      return res.status(404).json({ msg: 'Match not found' });
    }

    res.json(match);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;