'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

const LanguageSelector = () => {
  const router = useRouter();
  const [selectedLanguages, setSelectedLanguages] = useState([]);

  const languages = {
    modern: [
      { code: 'en', name: 'English', flag: '🇬🇧' },
      { code: 'es', name: 'Spanish', flag: '🇪🇸' },
      { code: 'fr', name: 'French', flag: '🇫🇷' },
      { code: 'de', name: 'German', flag: '🇩🇪' },
      { code: 'it', name: 'Italian', flag: '🇮🇹' },
      { code: 'pt', name: 'Portuguese', flag: '🇵🇹' },
      { code: 'ru', name: 'Russian', flag: '🇷🇺' },
      { code: 'zh', name: 'Chinese Mandarin', flag: '🇨🇳' },
      { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
      { code: 'ko', name: 'Korean', flag: '🇰🇷' },
      { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
      { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
      { code: 'tr', name: 'Turkish', flag: '🇹🇷' },
      { code: 'nl', name: 'Dutch', flag: '🇳🇱' },
      { code: 'sv', name: 'Swedish', flag: '🇸🇪' },
      { code: 'pl', name: 'Polish', flag: '🇵🇱' },
      { code: 'el', name: 'Greek', flag: '🇬🇷' },
      { code: 'vi', name: 'Vietnamese', flag: '🇻🇳' },
      { code: 'th', name: 'Thai', flag: '🇹🇭' },
      { code: 'id', name: 'Indonesian', flag: '🇮🇩' },
    ],
    historical: [
      { code: 'la', name: 'Latin', flag: '🏛️' },
      { code: 'grc', name: 'Ancient Greek', flag: '⚡' },
      { code: 'ang', name: 'Old English', flag: '📖' },
      { code: 'sa', name: 'Sanskrit', flag: '🕉️' },
      { code: 'egy', name: 'Egyptian Hieroglyphics', flag: '🔱' },
    ],
    special: [
      { code: 'morse', name: 'Morse Code', flag: '📡' },
      { code: 'ipa', name: 'Phonetic Alphabet (IPA)', flag: '🔊' },
      { code: 'asl', name: 'Sign Language Basics', flag: '🤟' },
    ],
  };

  const toggleLanguage = (code) => {
    setSelectedLanguages(prev =>
      prev.includes(code)
        ? prev.filter(l => l !== code)
        : [...prev, code]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-pink-600 p-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-2">Choose Your Languages</h1>
        <p className="text-white text-lg mb-8">Select as many as you want to learn</p>

        {/* Modern Languages */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">🌍 Modern Languages (20)</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {languages.modern.map(lang => (
              <button
                key={lang.code}
                onClick={() => toggleLanguage(lang.code)}
                className={`p-4 rounded-lg font-bold text-center transition ${
                  selectedLanguages.includes(lang.code)
                    ? 'bg-orange-400 text-white shadow-lg'
                    : 'bg-white text-gray-800 hover:bg-gray-100'
                }`}
              >
                <div className="text-3xl mb-2">{lang.flag}</div>
                {lang.name}
              </button>
            ))}
          </div>
        </div>

        {/* Historical Languages */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">📜 Historical Languages (5)</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {languages.historical.map(lang => (
              <button
                key={lang.code}
                onClick={() => toggleLanguage(lang.code)}
                className={`p-4 rounded-lg font-bold text-center transition ${
                  selectedLanguages.includes(lang.code)
                    ? 'bg-orange-400 text-white shadow-lg'
                    : 'bg-white text-gray-800 hover:bg-gray-100'
                }`}
              >
                <div className="text-3xl mb-2">{lang.flag}</div>
                {lang.name}
              </button>
            ))}
          </div>
        </div>

        {/* Special Systems */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">🔧 Special Systems (3)</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {languages.special.map(lang => (
              <button
                key={lang.code}
                onClick={() => toggleLanguage(lang.code)}
                className={`p-4 rounded-lg font-bold text-center transition ${
                  selectedLanguages.includes(lang.code)
                    ? 'bg-orange-400 text-white shadow-lg'
                    : 'bg-white text-gray-800 hover:bg-gray-100'
                }`}
              >
                <div className="text-3xl mb-2">{lang.flag}</div>
                {lang.name}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Count */}
        <div className="bg-white rounded-lg p-6 mb-8">
          <p className="text-center text-xl font-bold text-gray-800">
            Selected: <span className="text-orange-400">{selectedLanguages.length}</span> language(s)
          </p>
        </div>

        {/* Continue Button */}
        <div className="flex justify-center">
          <button
            onClick={() => router.push(`/dashboard?languages=${selectedLanguages.join(',')}`)}
            disabled={selectedLanguages.length === 0}
            className="bg-orange-400 text-white px-12 py-4 rounded-lg font-bold text-lg hover:bg-orange-500 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Start Learning →
          </button>
        </div>
      </div>
    </div>
  );
};

export default LanguageSelector;
