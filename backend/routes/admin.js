const express = require('express');
const { auth, adminOnly } = require('../middleware/auth');
const User = require('../models/User');
const Document = require('../models/Document');
const Analysis = require('../models/Analysis');
const Chat = require('../models/Chat');

const router = express.Router();

router.get('/users', auth, adminOnly, async (req, res, next) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) { next(err); }
});

router.delete('/users/:id', auth, adminOnly, async (req, res, next) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    await Document.deleteMany({ userId: req.params.id });
    await Analysis.deleteMany({ userId: req.params.id });
    await Chat.deleteMany({ userId: req.params.id });
    res.json({ message: 'User deleted' });
  } catch (err) { next(err); }
});

router.get('/documents', auth, adminOnly, async (req, res, next) => {
  try {
    const docs = await Document.find().populate('userId', 'name email');
    res.json(docs);
  } catch (err) { next(err); }
});

router.get('/stats', auth, adminOnly, async (req, res, next) => {
  try {
    const users = await User.countDocuments();
    const documents = await Document.countDocuments();
    const analyses = await Analysis.countDocuments();
    const chats = await Chat.countDocuments();
    res.json({ users, documents, analyses, chats });
  } catch (err) { next(err); }
});

module.exports = router;
