const express = require('express');
const router = express.Router();
const redis = require('redis');

const redisClient = redis.createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379'
});

// Calculate difficulty adjustment
router.post('/adjust-difficulty', async (req, res) => {
  try {
    const { userId, currentScore, attempts, timeSpent } = req.body;
    
    // Get user's historical performance
    const userKey = `user:${userId}:performance`;
    const historicalData = await redisClient.get(userKey);
    
    let difficulty = 'medium';
    let recommendation = '';
    
    if (currentScore >= 90 && attempts <= 2) {
      difficulty = 'hard';
      recommendation = 'You\'re doing great! Challenge yourself with harder lessons.';
    } else if (currentScore >= 70 && currentScore < 90) {
      difficulty = 'medium';
      recommendation = 'Keep up the good work! You\'re progressing well.';
    } else if (currentScore < 70) {
      difficulty = 'easy';
      recommendation = 'No worries! Let\'s practice the basics more.';
    }
    
    // Store updated performance
    await redisClient.set(userKey, JSON.stringify({
      lastScore: currentScore,
      lastAttempts: attempts,
      difficulty,
      timestamp: new Date()
    }), { EX: 86400 });

    res.json({ difficulty, recommendation });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get personalized recommendations
router.get('/recommendations/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Get user performance data
    const userKey = `user:${userId}:performance`;
    const performanceData = await redisClient.get(userKey);
    
    const recommendations = {
      nextLesson: 'Intermediate Conversational Spanish',
      focusAreas: ['Verb conjugation', 'Tense usage'],
      suggestedExercises: ['Dialogue practice', 'Written exercises'],
      estimatedTime: '15-20 minutes'
    };

    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Predict performance
router.post('/predict-performance', async (req, res) => {
  try {
    const { userId, targetLanguage, recentScores } = req.body;
    
    // Simple prediction based on recent performance trend
    const average = recentScores.reduce((a, b) => a + b, 0) / recentScores.length;
    const trend = recentScores[recentScores.length - 1] > average ? 'improving' : 'needs work';
    
    const prediction = {
      estimatedMastery: Math.min(average + 5, 100),
      trend,
      suggestedFocusTime: trend === 'improving' ? 30 : 45,
      confidence: 0.85
    };

    res.json(prediction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

redisClient.connect();

module.exports = router;
