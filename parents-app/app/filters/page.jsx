'use client';

import React, { useState } from 'react';

const ContentFilters = ({ childId }) => {
  const [filters, setFilters] = useState({
    allowedLanguages: ['English', 'Spanish', 'French'],
    blockedContent: [],
    safetyMode: true,
    restrictedHours: { start: '22:00', end: '08:00' },
  });

  const allLanguages = [
    'English', 'Spanish', 'French', 'German', 'Italian', 'Portuguese',
    'Russian', 'Chinese', 'Japanese', 'Korean', 'Arabic', 'Hindi',
    'Turkish', 'Dutch', 'Swedish', 'Polish', 'Greek', 'Vietnamese',
    'Thai', 'Indonesian', 'Latin', 'Ancient Greek', 'Sanskrit'
  ];

  const toggleLanguage = (lang) => {
    setFilters(prev => ({
      ...prev,
      allowedLanguages: prev.allowedLanguages.includes(lang)
        ? prev.allowedLanguages.filter(l => l !== lang)
        : [...prev.allowedLanguages, lang]
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-green-600 p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">🔒 Content Filters</h1>

        {/* Safety Mode */}
        <div className="bg-white rounded-lg p-6 mb-6 shadow-xl">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-xl font-bold text-gray-800">Safety Mode</h3>
              <p className="text-gray-600">Restrict access to certain content types</p>
            </div>
            <button
              onClick={() => setFilters({ ...filters, safetyMode: !filters.safetyMode })}
              className={`px-6 py-2 rounded font-bold text-white transition ${
                filters.safetyMode
                  ? 'bg-green-500 hover:bg-green-600'
                  : 'bg-gray-400 hover:bg-gray-500'
              }`}
            >
              {filters.safetyMode ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        {/* Allowed Languages */}
        <div className="bg-white rounded-lg p-6 mb-6 shadow-xl">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Allowed Languages</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {allLanguages.map(lang => (
              <button
                key={lang}
                onClick={() => toggleLanguage(lang)}
                className={`p-3 rounded font-bold transition ${
                  filters.allowedLanguages.includes(lang)
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
              >
                ✓ {lang}
              </button>
            ))}
          </div>
        </div>

        {/* Restricted Hours */}
        <div className="bg-white rounded-lg p-6 mb-6 shadow-xl">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Restricted Hours</h3>
          <p className="text-gray-600 mb-4">App will not be accessible during these hours</p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-600 font-bold mb-2">Bedtime</label>
              <input
                type="time"
                value={filters.restrictedHours.start}
                onChange={(e) => setFilters({
                  ...filters,
                  restrictedHours: { ...filters.restrictedHours, start: e.target.value }
                })}
                className="w-full p-2 border rounded"
              />
            </div>
            <div>
              <label className="block text-gray-600 font-bold mb-2">Wake up</label>
              <input
                type="time"
                value={filters.restrictedHours.end}
                onChange={(e) => setFilters({
                  ...filters,
                  restrictedHours: { ...filters.restrictedHours, end: e.target.value }
                })}
                className="w-full p-2 border rounded"
              />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-center">
          <button className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-12 py-3 rounded-lg font-bold hover:shadow-lg transition text-lg">
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContentFilters;
