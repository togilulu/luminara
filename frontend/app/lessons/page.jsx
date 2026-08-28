'use client';

import React, { useState, useEffect } from 'react';

const LessonModule = ({ language, level }) => {
  const [currentLesson, setCurrentLesson] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);

  const lessons = [
    {
      id: 1,
      type: 'vocabulary',
      question: 'What does "Hola" mean?',
      options: ['Hello', 'Goodbye', 'Thank you', 'Please'],
      correct: 0,
      explanation: 'Hola is Spanish for Hello',
    },
    {
      id: 2,
      type: 'pronunciation',
      question: 'Listen and repeat: "Bonjour"',
      audioUrl: 'audio_url',
      userAnswer: '',
      explanation: 'Bonjour means Hello in French',
    },
    {
      id: 3,
      type: 'conversation',
      question: 'How would you respond to "Guten Tag"?',
      options: ['Guten Tag', 'Auf Wiedersehen', 'Danke', 'Bitte'],
      correct: 0,
      explanation: 'You would respond with Guten Tag',
    },
  ];

  const handleAnswer = (selectedIndex) => {
    if (selectedIndex === lessons[currentLesson].correct) {
      setScore(score + 10);
      setShowFeedback(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-pink-600 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between mb-2">
            <span className="text-white font-bold">Lesson {currentLesson + 1} of {lessons.length}</span>
            <span className="text-white font-bold">Score: {score}</span>
          </div>
          <div className="w-full bg-white rounded-full h-3">
            <div
              className="bg-orange-400 h-3 rounded-full transition-all duration-300"
              style={{ width: `${((currentLesson + 1) / lessons.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Lesson Card */}
        <div className="bg-white rounded-lg p-8 shadow-xl">
          <div className="text-center mb-6">
            <span className="inline-block bg-purple-100 text-purple-600 px-4 py-2 rounded-full font-bold">
              {lessons[currentLesson].type.toUpperCase()}
            </span>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            {lessons[currentLesson].question}
          </h2>

          {/* Answer Options */}
          {lessons[currentLesson].type === 'vocabulary' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {lessons[currentLesson].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  className="p-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-bold hover:shadow-lg transition"
                >
                  {option}
                </button>
              ))}
            </div>
          )}

          {/* Feedback */}
          {showFeedback && (
            <div className="bg-green-100 border-2 border-green-500 rounded-lg p-4 mb-6">
              <p className="text-green-700 font-bold">✅ Correct!</p>
              <p className="text-green-600">{lessons[currentLesson].explanation}</p>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <button
              onClick={() => setCurrentLesson(Math.max(0, currentLesson - 1))}
              className="px-6 py-2 bg-gray-400 text-white rounded-lg font-bold hover:bg-gray-500 transition"
            >
              ← Previous
            </button>
            <button
              onClick={() => {
                if (currentLesson < lessons.length - 1) {
                  setCurrentLesson(currentLesson + 1);
                  setShowFeedback(false);
                } else {
                  // Show completion screen
                }
              }}
              className="px-6 py-2 bg-orange-400 text-white rounded-lg font-bold hover:bg-orange-500 transition"
            >
              {currentLesson === lessons.length - 1 ? 'Complete' : 'Next'} →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LessonModule;
