const express = require('express');
const { auth } = require('../middleware/auth');
const Chat = require('../models/Chat');
const { askGemini } = require('../utils/gemini');

const router = express.Router();

router.post('/analyze', auth, async (req, res, next) => {
  try {
    const { text } = req.body;
    const result = await askGemini(`Analyze this legal text and return JSON with summary, clauses, risks, recommendations, simplifiedExplanation, hindiExplanation, hinglishExplanation: ${text}`);
    res.json(result);
  } catch (err) { next(err); }
});

router.post('/chat', auth, async (req, res, next) => {
  try {
    const { question } = req.body;
    const answer = await askGemini(`Answer in simple legal language: ${question}`);
    const chat = await Chat.create({ userId: req.user._id, question, answer: JSON.stringify(answer) });
    res.json({ answer: chat.answer, chat });
  } catch (err) { next(err); }
});

router.get('/history', auth, async (req, res, next) => {
  try {
    const chats = await Chat.find({ userId: req.user._id }).sort({ timestamp: -1 });
    res.json(chats);
  } catch (err) { next(err); }
});

module.exports = router;
