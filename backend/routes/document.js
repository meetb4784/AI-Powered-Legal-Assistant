const express = require('express');
const multer = require('multer');
const path = require('path');
const pdfParse = require('pdf-parse');
const fs = require('fs');
const { auth } = require('../middleware/auth');
const Document = require('../models/Document');
const Analysis = require('../models/Analysis');
const { askGemini } = require('../utils/gemini');

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '../uploads')),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});
const upload = multer({ storage, fileFilter: (req, file, cb) => file.mimetype === 'application/pdf' ? cb(null, true) : cb(new Error('Only PDFs allowed')) });

router.post('/upload', auth, upload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const dataBuffer = fs.readFileSync(req.file.path);
    const pdfData = await pdfParse(dataBuffer);

    const document = await Document.create({
      userId: req.user._id,
      filename: req.file.originalname,
      fileUrl: `/uploads/${req.file.filename}`,
      extractedText: pdfData.text.slice(0, 4000),
    });

    const aiResult = await askGemini(`Analyze the following legal document. Return JSON with fields summary, clauses, risks, recommendations, simplifiedExplanation, hindiExplanation, hinglishExplanation. Document text: ${pdfData.text.slice(0, 4000)}`);

    const analysis = await Analysis.create({
      userId: req.user._id,
      documentId: document._id,
      summary: aiResult.summary,
      clauses: aiResult.clauses,
      risks: aiResult.risks,
      recommendations: aiResult.recommendations,
      simplifiedExplanation: aiResult.simplifiedExplanation,
      hindiExplanation: aiResult.hindiExplanation,
      hinglishExplanation: aiResult.hinglishExplanation,
    });

    document.analysisId = analysis._id;
    await document.save();

    res.status(201).json({ message: 'Document uploaded and analyzed', document, analysis });
  } catch (err) { next(err); }
});

router.get('/history', auth, async (req, res, next) => {
  try {
    const docs = await Document.find({ userId: req.user._id }).sort({ uploadDate: -1 });
    res.json(docs);
  } catch (err) { next(err); }
});

router.get('/:id', auth, async (req, res, next) => {
  try {
    const doc = await Document.findOne({ _id: req.params.id, userId: req.user._id });
    const analysis = await Analysis.findOne({ documentId: req.params.id });
    if (!doc) return res.status(404).json({ message: 'Document not found' });
    res.json({ document: doc, analysis });
  } catch (err) { next(err); }
});

router.delete('/:id', auth, async (req, res, next) => {
  try {
    const doc = await Document.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    await Analysis.deleteMany({ documentId: req.params.id });
    if (!doc) return res.status(404).json({ message: 'Document not found' });
    res.json({ message: 'Document deleted' });
  } catch (err) { next(err); }
});

module.exports = router;
