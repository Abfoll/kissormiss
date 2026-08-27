const User = require('../models/User');

exports.list = async (req, res) => {
  const users = await User.find({ _id: { $ne: req.user.id } }).select('-password');
  res.json(users);
};

exports.me = async (req, res) => res.json(await User.findById(req.user.id).select('-password'));

exports.update = async (req, res) => res.json(await User.findByIdAndUpdate(req.user.id, req.body, { new: true, runValidators: true }).select('-password'));