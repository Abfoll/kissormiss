exports.upload = async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'A photo is required' });
  res.status(201).json({ message: 'Photo received', url: `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}` });
};