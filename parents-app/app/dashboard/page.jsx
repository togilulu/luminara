'use client';

import React, { useState } from 'react';

const ParentsDashboard = () => {
  const [children] = useState([
    {
      id: 1,
      name: 'Emma',
      age: 10,
      todayMinutes: 45,
      weeklyHours: 3.5,
      languages: ['Spanish', 'French'],
      streak: 5,
      level: 'Beginner',
    },
    {
      id: 2,
      name: 'Lucas',
      age: 12,
      todayMinutes: 30,
      weeklyHours: 2.8,
      languages: ['German', 'Japanese'],
      streak: 3,
      level: 'Intermediate',
    },
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-green-600 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">👨‍👩‍👧 Luminara Parents</h1>
          <p className="text-white text-lg">Monitor your children's language learning journey</p>
        </div>

        {/* Children Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {children.map(child => (
            <div key={child.id} className="bg-white rounded-lg p-6 shadow-xl hover:shadow-2xl transition">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">{child.name}</h2>
                  <p className="text-gray-600">Age: {child.age}</p>
                </div>
                <div className="text-4xl">👧</div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-blue-50 rounded p-3">
                  <p className="text-gray-600 text-sm font-bold">Today</p>
                  <p className="text-2xl font-bold text-blue-600">{child.todayMinutes}m</p>
                </div>
                <div className="bg-green-50 rounded p-3">
                  <p className="text-gray-600 text-sm font-bold">This Week</p>
                  <p className="text-2xl font-bold text-green-600">{child.weeklyHours}h</p>
                </div>
                <div className="bg-purple-50 rounded p-3">
                  <p className="text-gray-600 text-sm font-bold">Streak</p>
                  <p className="text-2xl font-bold text-purple-600">{child.streak} 🔥</p>
                </div>
                <div className="bg-orange-50 rounded p-3">
                  <p className="text-gray-600 text-sm font-bold">Level</p>
                  <p className="text-2xl font-bold text-orange-600">{child.level}</p>
                </div>
              </div>

              {/* Languages */}
              <div className="mb-4">
                <p className="text-sm font-bold text-gray-600 mb-2">Learning Languages:</p>
                <div className="flex flex-wrap gap-2">
                  {child.languages.map((lang, idx) => (
                    <span
                      key={idx}
                      className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-3 py-1 rounded-full text-sm font-bold"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button className="flex-1 bg-blue-500 text-white py-2 rounded font-bold hover:bg-blue-600 transition">
                  View Details
                </button>
                <button className="flex-1 bg-gray-300 text-gray-800 py-2 rounded font-bold hover:bg-gray-400 transition">
                  Settings
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Control Center */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-xl">
            <div className="text-4xl mb-4">⏰</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Daily Limits</h3>
            <p className="text-gray-600 mb-4">Set maximum learning time per day for each child</p>
            <button className="w-full bg-gradient-to-r from-blue-500 to-green-500 text-white py-2 rounded font-bold hover:shadow-lg transition">
              Manage Limits
            </button>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-xl">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Content Filters</h3>
            <p className="text-gray-600 mb-4">Control which languages and topics are available</p>
            <button className="w-full bg-gradient-to-r from-blue-500 to-green-500 text-white py-2 rounded font-bold hover:shadow-lg transition">
              Edit Filters
            </button>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-xl">
            <div className="text-4xl mb-4">🔔</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Notifications</h3>
            <p className="text-gray-600 mb-4">Get alerts about achievements and milestones</p>
            <button className="w-full bg-gradient-to-r from-blue-500 to-green-500 text-white py-2 rounded font-bold hover:shadow-lg transition">
              Configure Alerts
            </button>
          </div>
        </div>

        {/* Reports Section */}
        <div className="bg-white rounded-lg p-6 shadow-xl">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">📊 Weekly Reports</h3>
          <div className="space-y-4">
            {children.map(child => (
              <div key={child.id} className="border-l-4 border-blue-500 pl-4 py-2">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold text-gray-800">{child.name}'s Progress</p>
                    <p className="text-sm text-gray-600">Learning {child.languages.join(', ')}</p>
                  </div>
                  <button className="bg-blue-500 text-white px-4 py-2 rounded font-bold hover:bg-blue-600 transition">
                    View Report
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParentsDashboard;
