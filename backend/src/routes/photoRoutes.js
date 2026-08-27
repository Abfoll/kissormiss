const express = require('express');
const router = express.Router();
const Photo = require('../models/Photo');
const User = require('../models/User');
const auth = require('../middleware/auth');
const cloudinary = require('../config/cloudinary');
const upload = require('../middleware/upload');

// @route   POST /api/photos/upload
router.post('/upload', [auth, upload.single('photo')], async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ msg: 'No file uploaded' });
    }

    // Upload to Cloudinary
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: 'kissormiss/users',
      transformation: [
        { width: 500, height: 500, crop: 'fill' }
      ]
    });

    const user = await User.findById(req.user.id);
    const photoCount = await Photo.countDocuments({ userId: req.user.id });

    const photo = new Photo({
      url: result.secure_url,
      publicId: result.public_id,
      userId: req.user.id,
      isMain: photoCount === 0,
      order: photoCount
    });

    await photo.save();

    // Add photo to user's photos array
    user.photos.push(photo._id);
    await user.save();

    res.json(photo);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   DELETE /api/photos/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    const photo = await Photo.findById(req.params.id);
    
    if (!photo) {
      return res.status(404).json({ msg: 'Photo not found' });
    }

    if (photo.userId.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    // Delete from Cloudinary
    await cloudinary.uploader.destroy(photo.publicId);

    // Remove from user's photos array
    await User.findByIdAndUpdate(req.user.id, {
      $pull: { photos: photo._id }
    });

    await photo.remove();
    res.json({ msg: 'Photo removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT /api/photos/main/:id
router.put('/main/:id', auth, async (req, res) => {
  try {
    const photo = await Photo.findById(req.params.id);
    
    if (!photo) {
      return res.status(404).json({ msg: 'Photo not found' });
    }

    if (photo.userId.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    // Set all user's photos to not main
    await Photo.updateMany(
      { userId: req.user.id },
      { isMain: false }
    );

    // Set this photo as main
    photo.isMain = true;
    await photo.save();

    res.json(photo);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;