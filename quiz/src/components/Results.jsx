// src/components/Results.jsx
import React from 'react';

const Results = ({ questions, userAnswers, onRestart, onShowHighScores, difficulty }) => {
  const score = userAnswers.reduce((acc, answer, index) => {
    if (answer === questions[index].correctAnswer) {
      return acc + 1;
    }
    return acc;
  }, 0);

  const percentage = Math.round((score / questions.length) * 100);

  const getAnswerClass = (question, userAnswer) => {
    if (!userAnswer || userAnswer === 'skipped') return 'text-yellow-400'; // Skipped
    if (userAnswer === question.correctAnswer) return 'text-green-400'; // Correct
    return 'text-red-400'; // Incorrect
  };
  
  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center bg-gray-900 text-white p-4 sm:p-6">
      <div className="bg-gray-800 p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-4xl">
        {/* Header Summary */}
        <div className="text-center mb-8">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
                Quiz Complete!
            </h2>
            <p className="text-lg text-gray-400 mb-2">Difficulty: {difficulty}</p>
            <p className="text-2xl text-indigo-400 font-bold mb-2">
                You scored {score} out of {questions.length}
            </p>
            <p className="text-6xl font-bold text-white mb-8">{percentage}%</p>
            
            <div className="flex justify-center space-x-4">
              <button
                onClick={onRestart}
                className="bg-indigo-600 text-white font-bold px-10 py-4 rounded-full shadow-xl hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105 text-lg focus:outline-none focus:ring-4 focus:ring-indigo-300"
                aria-label="Try Again"
              >
                Try Again
              </button>
              
              <button
                onClick={onShowHighScores}
                className="bg-purple-600 text-white font-bold px-10 py-4 rounded-full shadow-xl hover:bg-purple-700 transition-all duration-300 transform hover:scale-105 text-lg focus:outline-none focus:ring-4 focus:ring-purple-300"
                aria-label="View High Scores"
              >
                High Scores <i className="fas fa-trophy ml-2"></i>
              </button>
            </div>
        </div>

        {/* Detailed Review Section */}
        <div className="space-y-6 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
          {questions.map((question, index) => {
            const userAnswer = userAnswers[index];
            const isCorrect = userAnswer === question.correctAnswer;
            
            return (
              <div key={index} className="bg-gray-900 p-4 rounded-lg border border-gray-700 fade-in">
                <p className="font-semibold text-lg mb-2">
                  {index + 1}. {question.questionText}
                </p>
                <p className={`font-bold ${getAnswerClass(question, userAnswer)}`}>
                  Your Answer: {userAnswer === 'skipped' ? 'Skipped' : userAnswer}
                  {userAnswer && userAnswer !== 'skipped' && (
                    <span className="ml-2">{isCorrect ? '✔' : '✖'}</span>
                  )}
                </p>
                {(!isCorrect && userAnswer !== 'skipped') && (
                  <p className="text-green-400 font-bold mt-1">
                    Correct Answer: {question.correctAnswer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Results;