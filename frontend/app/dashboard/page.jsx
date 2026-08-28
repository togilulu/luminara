'use client';

import React, { useState } from 'react';

const Dashboard = () => {
  const [userStats] = useState({
    level: 'Intermediate',
    streak: 7,
    points: 2450,
    languages: 5,
    lessonsCompleted: 45,
  });

  const languages = [
    { name: 'Spanish', progress: 45, icon: '🇪🇸' },
    { name: 'French', progress: 30, icon: '🇫🇷' },
    { name: 'German', progress: 15, icon: '🇩🇪' },
    { name: 'Japanese', progress: 20, icon: '🇯🇵' },
    { name: 'Arabic', progress: 10, icon: '🇸🇦' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Welcome back! 👋</h1>
          <p className="text-white text-lg">Keep up your learning streak!</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {[
            { label: 'Streak', value: userStats.streak, icon: '🔥' },
            { label: 'Points', value: userStats.points, icon: '⭐' },
            { label: 'Languages', value: userStats.languages, icon: '🌍' },
            { label: 'Level', value: userStats.level, icon: '📈' },
            { label: 'Completed', value: userStats.lessonsCompleted, icon: '✅' },
          ].map((stat, index) => (
            <div key={index} className="bg-white rounded-lg p-4 text-center shadow-lg">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <p className="text-gray-600 text-sm font-bold">{stat.label}</p>
              <p className="text-2xl font-bold text-purple-600">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Languages Progress */}
        <div className="bg-white rounded-lg p-6 shadow-xl mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">📚 Language Progress</h2>
          {languages.map((lang, index) => (
            <div key={index} className="mb-6">
              <div className="flex justify-between mb-2">
                <span className="font-bold text-gray-800">
                  {lang.icon} {lang.name}
                </span>
                <span className="text-purple-600 font-bold">{lang.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${lang.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button className="bg-white rounded-lg p-6 text-center hover:shadow-xl transition">
            <div className="text-4xl mb-2">📖</div>
            <p className="font-bold text-gray-800">Continue Lesson</p>
          </button>
          <button className="bg-white rounded-lg p-6 text-center hover:shadow-xl transition">
            <div className="text-4xl mb-2">🎤</div>
            <p className="font-bold text-gray-800">Practice Speaking</p>
          </button>
          <button className="bg-white rounded-lg p-6 text-center hover:shadow-xl transition">
            <div className="text-4xl mb-2">🏆</div>
            <p className="font-bold text-gray-800">View Achievements</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
