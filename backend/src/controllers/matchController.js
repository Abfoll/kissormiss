const Like = require('../models/Like');
const Match = require('../models/Match');

exports.react = async (req, res) => {
  const { userId } = req.params;
  const type = req.body.type === 'pass' ? 'pass' : 'like';
  await Like.findOneAndUpdate({ from: req.user.id, to: userId }, { type }, { upsert: true });
  const mutual = type === 'like' && await Like.exists({ from: userId, to: req.user.id, type: 'like' });
  if (mutual) {
    const match = await Match.create({ users: [req.user.id, userId] });
    return res.status(201).json({ matched: true, match });
  }
  res.json({ matched: false });
};

exports.list = async (req, res) => res.json(await Match.find({ users: req.user.id }).populate('users', '-password'));