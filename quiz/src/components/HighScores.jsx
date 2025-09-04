// src/components/HighScores.jsx
import React from 'react';

const HighScores = ({ highScores, onRestart }) => {
  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center bg-gradient-to-br from-indigo-900 to-purple-900 text-white p-4 sm:p-6">
      <div className="bg-gray-800/90 p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-4xl">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-8 text-center">
          <i className="fas fa-trophy mr-4 text-yellow-400"></i>
          High Scores
        </h2>
        
        {highScores.length === 0 ? (
          <p className="text-center text-xl text-gray-400 mb-8">
            No high scores yet. Complete a quiz to see your scores here!
          </p>
        ) : (
          <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar mb-8">
            {highScores.map((score, index) => (
              <div key={index} className="bg-gray-900/60 p-4 rounded-lg border border-gray-700 flex justify-between items-center">
                <div>
                  <p className="text-xl font-bold">
                    {index + 1}. {score.score}/{score.total} ({Math.round((score.score / score.total) * 100)}%)
                  </p>
                  <p className="text-gray-400">Difficulty: {score.difficulty}</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-400">{score.date}</p>
                  <p className="text-gray-400">{Math.floor(score.timeSpent / 60)}m {score.timeSpent % 60}s</p>
                </div>
              </div>
            ))}
          </div>
        )}
        
        <div className="text-center">
          <button
            onClick={onRestart}
            className="bg-indigo-600 text-white font-bold px-10 py-4 rounded-full shadow-xl hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105 text-lg focus:outline-none focus:ring-4 focus:ring-indigo-300"
            aria-label="Play Again"
          >
            Play Again
          </button>
        </div>
      </div>
    </div>
  );
};

export default HighScores;