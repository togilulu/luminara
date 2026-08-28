const express = require('express');
const router = express.Router();
const { Configuration, OpenAIApi } = require('openai');

const openai = new OpenAIApi(new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
}));

// Analyze text for sentiment and grammar
router.post('/analyze', async (req, res) => {
  try {
    const { text, language } = req.body;
    
    const response = await openai.createChatCompletion({
      model: 'gpt-4',
      messages: [{
        role: 'user',
        content: `Analyze this ${language} text for grammar, vocabulary level, and sentiment. Text: "${text}"`
      }]
    });

    const analysis = response.data.choices[0].message.content;
    res.json({ analysis });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Extract vocabulary from text
router.post('/vocabulary', async (req, res) => {
  try {
    const { text, language } = req.body;
    
    const response = await openai.createChatCompletion({
      model: 'gpt-4',
      messages: [{
        role: 'user',
        content: `Extract and define key vocabulary words from this ${language} text. Text: "${text}". Return as JSON array with word, definition, pronunciation.`
      }]
    });

    const vocabulary = JSON.parse(response.data.choices[0].message.content);
    res.json({ vocabulary });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Grammar correction
router.post('/correct-grammar', async (req, res) => {
  try {
    const { text, language } = req.body;
    
    const response = await openai.createChatCompletion({
      model: 'gpt-4',
      messages: [{
        role: 'user',
        content: `Correct the grammar in this ${language} text and explain the corrections. Text: "${text}"`
      }]
    });

    const corrected = response.data.choices[0].message.content;
    res.json({ corrected });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Semantic similarity check
router.post('/similarity', async (req, res) => {
  try {
    const { text1, text2, language } = req.body;
    
    const response = await openai.createChatCompletion({
      model: 'gpt-4',
      messages: [{
        role: 'user',
        content: `Rate the semantic similarity between these ${language} texts (0-100). Text 1: "${text1}". Text 2: "${text2}"`
      }]
    });

    const similarity = response.data.choices[0].message.content;
    res.json({ similarity });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
