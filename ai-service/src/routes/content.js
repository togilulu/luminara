const express = require('express');
const router = express.Router();
const { Configuration, OpenAIApi } = require('openai');

const openai = new OpenAIApi(new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
}));

// Generate lesson content
router.post('/generate-lesson', async (req, res) => {
  try {
    const { language, topic, level, ageGroup } = req.body;
    
    const prompt = `Generate a ${level} language lesson for ${ageGroup} year olds learning ${language}. 
    Topic: ${topic}. 
    Include: vocabulary, example sentences, pronunciation tips, and exercises.
    Format as JSON with sections: vocabulary, sentences, pronunciationTips, exercises.`;

    const response = await openai.createChatCompletion({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }]
    });

    const lesson = JSON.parse(response.data.choices[0].message.content);
    res.json({ lesson });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Generate practice exercises
router.post('/generate-exercises', async (req, res) => {
  try {
    const { language, vocabulary, difficulty, count } = req.body;
    
    const prompt = `Generate ${count} ${difficulty} level exercises for ${language} using these words: ${vocabulary.join(', ')}.
    Include: multiple choice, fill-in-the-blank, and translation exercises.
    Format as JSON array with exercise type, question, options, and correct answer.`;

    const response = await openai.createChatCompletion({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }]
    });

    const exercises = JSON.parse(response.data.choices[0].message.content);
    res.json({ exercises });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Generate conversation scenarios
router.post('/generate-conversation', async (req, res) => {
  try {
    const { language, scenario, difficulty } = req.body;
    
    const prompt = `Create a ${difficulty} level ${language} conversation for scenario: ${scenario}.
    Include: greetings, dialogue with translations, key phrases, and cultural tips.
    Format as JSON with introduction, dialogue turns, and key phrases.`;

    const response = await openai.createChatCompletion({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }]
    });

    const conversation = JSON.parse(response.data.choices[0].message.content);
    res.json({ conversation });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
