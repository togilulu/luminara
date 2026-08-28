'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const HomePage = () => {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-white mb-6 animate-bounce">
          🌟 Luminara 🌟
        </h1>
        <p className="text-2xl text-white mb-8 font-light">
          Learn All Languages, Master Every System
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Age Group Cards */}
          <div onClick={() => router.push('/auth/register?age=8-13')} className="bg-white rounded-lg p-6 cursor-pointer hover:shadow-xl transition">
            <h3 className="text-2xl font-bold text-purple-600">🎨 Ages 8-13</h3>
            <p className="text-gray-600 mt-2">Colorful, Fun, Safe Learning</p>
          </div>
          
          <div onClick={() => router.push('/auth/register?age=14-17')} className="bg-white rounded-lg p-6 cursor-pointer hover:shadow-xl transition">
            <h3 className="text-2xl font-bold text-pink-600">🎯 Ages 14-17</h3>
            <p className="text-gray-600 mt-2">Challenge Yourself, Level Up</p>
          </div>
          
          <div onClick={() => router.push('/auth/register?age=18+')} className="bg-white rounded-lg p-6 cursor-pointer hover:shadow-xl transition">
            <h3 className="text-2xl font-bold text-orange-600">💼 Ages 18+</h3>
            <p className="text-gray-600 mt-2">Professional & Advanced Learning</p>
          </div>
        </div>

        <div className="flex gap-4 justify-center">
          <button
            onClick={() => router.push('/auth/login')}
            className="bg-white text-purple-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
          >
            Login
          </button>
          <button
            onClick={() => router.push('/auth/register')}
            className="bg-orange-400 text-white px-8 py-3 rounded-lg font-bold hover:bg-orange-500 transition"
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
