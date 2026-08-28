import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';

const LessonScreen = ({ route }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);

  const questions = [
    {
      question: 'What does "Hola" mean?',
      options: ['Hello', 'Goodbye', 'Thank you', 'Please'],
      correct: 0,
      explanation: 'Hola is Spanish for Hello',
    },
    {
      question: 'What is "Bonjour" in English?',
      options: ['Goodbye', 'Hello', 'Thank you', 'Please'],
      correct: 1,
      explanation: 'Bonjour means Hello in French',
    },
  ];

  const handleAnswer = (selectedIndex) => {
    if (selectedIndex === questions[currentQuestion].correct) {
      setScore(score + 10);
      setShowFeedback(true);
    } else {
      Alert.alert('Incorrect', 'Try again!');
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setShowFeedback(false);
    } else {
      Alert.alert('Lesson Complete', `You scored ${score} points!`);
    }
  };

  const q = questions[currentQuestion];

  return (
    <ScrollView style={styles.container}>
      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <Text style={styles.progressText}>
          Question {currentQuestion + 1} of {questions.length}
        </Text>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${((currentQuestion + 1) / questions.length) * 100}%`,
              },
            ]}
          />
        </View>
        <Text style={styles.scoreText}>Score: {score}</Text>
      </View>

      {/* Question Card */}
      <View style={styles.card}>
        <Text style={styles.question}>{q.question}</Text>

        {/* Options */}
        {q.options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={styles.optionButton}
            onPress={() => handleAnswer(index)}
          >
            <Text style={styles.optionText}>{option}</Text>
          </TouchableOpacity>
        ))}

        {/* Feedback */}
        {showFeedback && (
          <View style={styles.feedback}>
            <Text style={styles.feedbackTitle}>✅ Correct!</Text>
            <Text style={styles.feedbackText}>{q.explanation}</Text>
            <TouchableOpacity style={styles.nextButton} onPress={nextQuestion}>
              <Text style={styles.nextButtonText}>
                {currentQuestion === questions.length - 1 ? 'Complete' : 'Next'} →
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  progressContainer: {
    marginBottom: 24,
  },
  progressText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    fontWeight: '600',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#ddd',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#667eea',
  },
  scoreText: {
    fontSize: 14,
    color: '#667eea',
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  question: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  optionButton: {
    backgroundColor: '#667eea',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  optionText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  feedback: {
    backgroundColor: '#e8f5e9',
    borderLeftColor: '#4caf50',
    borderLeftWidth: 4,
    borderRadius: 8,
    padding: 16,
    marginTop: 16,
  },
  feedbackTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2e7d32',
    marginBottom: 8,
  },
  feedbackText: {
    fontSize: 14,
    color: '#558b2f',
    marginBottom: 12,
  },
  nextButton: {
    backgroundColor: '#4caf50',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default LessonScreen;
