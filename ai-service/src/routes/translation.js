const express = require('express');
const router = express.Router();
const { Translate } = require('@google-cloud/translate').v2;

const translate = new Translate({
  projectId: process.env.GOOGLE_CLOUD_PROJECT_ID,
});

// Translate text
router.post('/translate', async (req, res) => {
  try {
    const { text, sourceLang, targetLang } = req.body;
    
    const [translation] = await translate.translate(text, {
      from: sourceLang,
      to: targetLang,
    });

    res.json({ translation });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Detect language
router.post('/detect', async (req, res) => {
  try {
    const { text } = req.body;
    
    const detections = await translate.detect(text);
    const [detection] = detections;

    res.json({ 
      language: detection.language,
      confidence: detection.confidence
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Batch translation
router.post('/batch-translate', async (req, res) => {
  try {
    const { texts, sourceLang, targetLang } = req.body;
    
    const translations = await Promise.all(
      texts.map(text => 
        translate.translate(text, {
          from: sourceLang,
          to: targetLang,
        })
      )
    );

    res.json({ translations: translations.map(t => t[0]) });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
