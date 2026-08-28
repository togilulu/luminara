const express = require('express');
const router = express.Router();
const speech = require('@google-cloud/speech');
const textToSpeech = require('@google-cloud/text-to-speech');

const speechClient = new speech.SpeechClient();
const ttsClient = new textToSpeech.TextToSpeechClient();

// Speech to text
router.post('/recognize', async (req, res) => {
  try {
    const { audioContent, language } = req.body;
    
    const audio = {
      content: audioContent,
    };

    const config = {
      encoding: 'LINEAR16',
      languageCode: language || 'en-US',
    };

    const request = { audio, config };
    const [response] = await speechClient.recognize(request);
    
    const transcription = response.results
      .map(result => result.alternatives[0].transcript)
      .join('\n');

    res.json({ transcription });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Text to speech
router.post('/synthesize', async (req, res) => {
  try {
    const { text, language, voice } = req.body;
    
    const request = {
      input: { text },
      voice: {
        languageCode: language || 'en-US',
        name: voice || `${language}-Standard-A`,
      },
      audioConfig: { audioEncoding: 'MP3' },
    };

    const [response] = await ttsClient.synthesizeSpeech(request);
    res.json({ audioContent: response.audioContent.toString('base64') });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Pronunciation feedback
router.post('/pronunciation-feedback', async (req, res) => {
  try {
    const { targetText, userAudio, language } = req.body;
    
    // Recognize user's pronunciation
    const audio = { content: userAudio };
    const config = {
      encoding: 'LINEAR16',
      languageCode: language || 'en-US',
    };

    const request = { audio, config };
    const [response] = await speechClient.recognize(request);
    const userText = response.results[0].alternatives[0].transcript;

    // Compare and provide feedback
    const accuracy = calculateAccuracy(targetText, userText);
    const feedback = generateFeedback(accuracy, userText, targetText);

    res.json({ userText, accuracy, feedback });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

function calculateAccuracy(target, user) {
  const similarity = user.toLowerCase() === target.toLowerCase() ? 100 : 60;
  return similarity;
}

function generateFeedback(accuracy, userText, targetText) {
  if (accuracy === 100) {
    return 'Perfect! Great pronunciation!';
  } else if (accuracy >= 80) {
    return 'Good! You got most of it right.';
  } else if (accuracy >= 60) {
    return 'Close! Pay attention to the pronunciation.';
  } else {
    return `You said "${userText}", but the target is "${targetText}". Try again!`;
  }
}

module.exports = router;
