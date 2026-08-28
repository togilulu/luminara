'use client';

import React, { useState } from 'react';

const ChildProgress = ({ childId }) => {
  const [selectedMetric, setSelectedMetric] = useState('weekly');

  const progressData = {
    Spanish: {
      lessons: 34,
      points: 1200,
      accuracy: 85,
      lastSession: '2 hours ago',
    },
    French: {
      lessons: 28,
      points: 890,
      accuracy: 78,
      lastSession: '1 day ago',
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-green-600 p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">📈 Progress Report</h1>

        {/* Metric Selector */}
        <div className="bg-white rounded-lg p-6 mb-6 shadow-xl">
          <div className="flex gap-4 justify-center">
            {['weekly', 'monthly', 'all-time'].map(metric => (
              <button
                key={metric}
                onClick={() => setSelectedMetric(metric)}
                className={`px-6 py-2 rounded font-bold transition ${
                  selectedMetric === metric
                    ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white'
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
              >
                {metric.replace('-', ' ').toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Language Progress Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {Object.entries(progressData).map(([lang, data]) => (
            <div key={lang} className="bg-white rounded-lg p-6 shadow-xl">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">{lang}</h2>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-bold text-gray-600">Lessons Completed</span>
                    <span className="font-bold text-blue-600">{data.lessons}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded h-3">
                    <div className="bg-blue-500 h-3 rounded" style={{ width: '70%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-bold text-gray-600">Points Earned</span>
                    <span className="font-bold text-green-600">{data.points}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded h-3">
                    <div className="bg-green-500 h-3 rounded" style={{ width: '60%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-bold text-gray-600">Accuracy</span>
                    <span className="font-bold text-purple-600">{data.accuracy}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded h-3">
                    <div className="bg-purple-500 h-3 rounded" style={{ width: `${data.accuracy}%` }} />
                  </div>
                </div>

                <div className="text-sm text-gray-600 mt-4">
                  Last session: {data.lastSession}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Achievements */}
        <div className="bg-white rounded-lg p-6 shadow-xl">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">🏆 Recent Achievements</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-4 p-3 bg-yellow-50 rounded">
              <span className="text-3xl">⭐</span>
              <div>
                <p className="font-bold text-gray-800">7-Day Streak</p>
                <p className="text-sm text-gray-600">Learning every day for a week</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-3 bg-blue-50 rounded">
              <span className="text-3xl">🎯</span>
              <div>
                <p className="font-bold text-gray-800">Perfect Score</p>
                <p className="text-sm text-gray-600">Got 100% on 5 lessons</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-3 bg-green-50 rounded">
              <span className="text-3xl">🌍</span>
              <div>
                <p className="font-bold text-gray-800">Polyglot</p>
                <p className="text-sm text-gray-600">Learning 2 languages</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChildProgress;
