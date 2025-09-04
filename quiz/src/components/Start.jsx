// src/components/Start.jsx
import React, { useState } from 'react';

const Start = ({ onStart, highScores, onShowHighScores }) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState('medium');

  const handleStart = () => {
    onStart(selectedDifficulty);
  };

  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center bg-gradient-to-br from-indigo-600 to-purple-700 p-4">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6">
          Welcome to the Quiz!
        </h1>
        <p className="text-lg md:text-xl text-indigo-200 mb-8 max-w-2xl">
          Test your knowledge with a few quick questions. Select your difficulty and click start when you're ready.
        </p>
        
        {/* Difficulty Selection */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-white mb-4">Select Difficulty</h2>
          <div className="flex justify-center space-x-4">
            {['easy', 'medium', 'hard'].map((level) => (
              <button
                key={level}
                onClick={() => setSelectedDifficulty(level)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                  selectedDifficulty === level
                    ? 'bg-white text-indigo-700 ring-4 ring-indigo-300'
                    : 'bg-indigo-500 text-white hover:bg-indigo-400'
                }`}
                aria-pressed={selectedDifficulty === level}
              >
                {level.charAt(0).toUpperCase() + level.slice(1)}
              </button>
            ))}
          </div>
        </div>
        
        <button
          onClick={handleStart}
          className="bg-white text-indigo-700 font-bold px-10 py-4 rounded-full shadow-xl hover:bg-indigo-100 transition-all duration-300 transform hover:scale-110 text-lg focus:outline-none focus:ring-4 focus:ring-indigo-300"
          aria-label="Start Quiz"
        >
          Start Quiz
        </button>
        
        {/* High Scores Button */}
        {highScores.length > 0 && (
          <button
            onClick={onShowHighScores}
            className="mt-6 text-indigo-200 hover:text-white transition-colors duration-300 focus:outline-none focus:underline"
            aria-label="View High Scores"
          >
            View High Scores <i className="fas fa-trophy ml-2"></i>
          </button>
        )}
      </div>
    </div>
  );
};

export default Start;