// src/components/Quiz.jsx
import React, { useState, useEffect, useRef } from 'react';

const Quiz = ({ questions, onQuizComplete, timePerQuestion }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [timeLeft, setTimeLeft] = useState(timePerQuestion);
  const [isTimerActive, setIsTimerActive] = useState(true);
  const timerRef = useRef(null);

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  // Timer effect
  useEffect(() => {
    if (isTimerActive && timeLeft > 0) {
      timerRef.current = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleTimeUp();
    }
    
    return () => clearTimeout(timerRef.current);
  }, [timeLeft, isTimerActive]);

  // Reset timer when question changes
  useEffect(() => {
    setTimeLeft(timePerQuestion);
    setIsTimerActive(true);
  }, [currentQuestionIndex, timePerQuestion]);

  const handleTimeUp = () => {
    setIsTimerActive(false);
    // Auto-lock the answer (mark as skipped if no answer selected)
    if (answers[currentQuestionIndex] === null) {
      const newAnswers = [...answers];
      newAnswers[currentQuestionIndex] = 'skipped';
      setAnswers(newAnswers);
    }
  };

  const handleAnswerSelect = (selectedOption) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = selectedOption;
    setAnswers(newAnswers);
  };

  const goToNext = () => {
    if (isLastQuestion) {
      // Calculate total time spent
      const totalTime = questions.length * timePerQuestion - 
        questions.reduce((total, _, index) => {
          return total + (index === currentQuestionIndex ? timeLeft : timePerQuestion);
        }, 0);
      
      onQuizComplete(answers, totalTime);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };
  
  const goToPrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key >= '1' && e.key <= '4') {
        const optionIndex = parseInt(e.key) - 1;
        if (optionIndex < currentQuestion.options.length) {
          handleAnswerSelect(currentQuestion.options[optionIndex]);
        }
      } else if (e.key === 'ArrowRight') {
        goToNext();
      } else if (e.key === 'ArrowLeft') {
        goToPrevious();
      } else if (e.key === 'Enter') {
        goToNext();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentQuestionIndex, answers, currentQuestion]);

  return (
    <div className="min-h-screen w-full flex justify-center items-center bg-gray-900 text-white p-4">
      <div className="bg-gray-800 p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-2xl">
        {/* Progress and Timer */}
        <div className="mb-6 flex justify-between items-center">
          <div>
            <p className="text-xl font-bold text-indigo-400">
              Question {currentQuestionIndex + 1}
              <span className="text-gray-400">/{questions.length}</span>
            </p>
            <div className="w-full bg-gray-700 rounded-full h-2.5 mt-2">
              <div
                className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500"
                style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>
          
          {/* Timer */}
          <div className={`text-xl font-bold ${timeLeft <= 5 ? 'text-red-500 animate-pulse' : 'text-indigo-400'}`}>
            <i className="far fa-clock mr-2"></i>
            {timeLeft}s
          </div>
        </div>

        {/* Question Text */}
        <h2 className="text-2xl sm:text-3xl font-semibold mb-6 fade-in">
          {currentQuestion.questionText}
        </h2>

        {/* Answer Options */}
        <div className="space-y-4" role="group" aria-label="Answer options">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(option)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  handleAnswerSelect(option);
                }
              }}
              className={`w-full text-left p-4 rounded-lg text-lg transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-indigo-300 ${
                answers[currentQuestionIndex] === option
                  ? 'bg-indigo-600 ring-2 ring-indigo-300'
                  : 'bg-gray-700 hover:bg-indigo-600'
              }`}
              disabled={!isTimerActive}
              aria-checked={answers[currentQuestionIndex] === option}
              role="radio"
            >
              <span className="font-bold mr-2">{index + 1}.</span> 
              {option}
            </button>
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="mt-8 flex justify-between items-center">
          <button
            onClick={goToPrevious}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                goToPrevious();
              }
            }}
            disabled={currentQuestionIndex === 0}
            className="bg-gray-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-gray-400"
            aria-label="Previous question"
          >
            Previous
          </button>

          <button
            onClick={goToNext}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                goToNext();
              }
            }}
            className="bg-indigo-600 font-semibold px-8 py-3 rounded-lg hover:bg-indigo-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            aria-label={isLastQuestion ? 'Finish quiz' : 'Next question'}
          >
            {isLastQuestion ? 'Finish' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;