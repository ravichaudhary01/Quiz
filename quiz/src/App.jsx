// src/App.jsx
import React, { useState, useEffect } from 'react';
import Start from './components/Start';
import Quiz from './components/Quiz';
import Results from './components/Results';
import HighScores from './components/HighScores';
import { quizQuestionsEasy, quizQuestionsMedium, quizQuestionsHard } from './data/questions';

function App() {
  const [appState, setAppState] = useState('start');
  const [userAnswers, setUserAnswers] = useState([]);
  const [difficulty, setDifficulty] = useState('medium');
  const [highScores, setHighScores] = useState([]);
  const [timePerQuestion, setTimePerQuestion] = useState(30);

  // Load high scores from localStorage on component mount
  useEffect(() => {
    const savedHighScores = JSON.parse(localStorage.getItem('quizHighScores')) || [];
    setHighScores(savedHighScores);
    
    // Set time based on difficulty
    updateTimePerQuestion(difficulty);
  }, [difficulty]);

  // Update time per question based on difficulty
  const updateTimePerQuestion = (level) => {
    switch(level) {
      case 'easy':
        setTimePerQuestion(45);
        break;
      case 'hard':
        setTimePerQuestion(20);
        break;
      default: // medium
        setTimePerQuestion(30);
    }
  };

  // Get questions based on difficulty
  const getQuestions = () => {
    switch(difficulty) {
      case 'easy':
        return quizQuestionsEasy;
      case 'hard':
        return quizQuestionsHard;
      default: // medium
        return quizQuestionsMedium;
    }
  };

  const startQuiz = (selectedDifficulty) => {
    setDifficulty(selectedDifficulty);
    updateTimePerQuestion(selectedDifficulty);
    const questions = getQuestions();
    setUserAnswers(Array(questions.length).fill(null));
    setAppState('quiz');
  };

  const finishQuiz = (finalAnswers, timeSpent) => {
    const questions = getQuestions();
    setUserAnswers(finalAnswers);
    
    // Calculate score
    const score = finalAnswers.reduce((acc, answer, index) => {
      if (answer === questions[index].correctAnswer) {
        return acc + 1;
      }
      return acc;
    }, 0);
    
    // Save high score if applicable
    if (score > 0) {
      const newHighScore = {
        score,
        total: questions.length,
        difficulty,
        date: new Date().toLocaleDateString(),
        timeSpent
      };
      
      const updatedHighScores = [...highScores, newHighScore]
        .sort((a, b) => (b.score / b.total) - (a.score / a.total))
        .slice(0, 10); // Keep only top 10
      
      setHighScores(updatedHighScores);
      localStorage.setItem('quizHighScores', JSON.stringify(updatedHighScores));
    }
    
    setAppState('results');
  };

  const restartQuiz = () => {
    setUserAnswers([]);
    setAppState('start');
  };

  const showHighScores = () => {
    setAppState('highscores');
  };

  const questions = getQuestions();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 to-purple-900">
      {appState === 'start' && (
        <Start onStart={startQuiz} highScores={highScores} onShowHighScores={showHighScores} />
      )}
      {appState === 'quiz' && (
        <Quiz 
          questions={questions} 
          onQuizComplete={finishQuiz} 
          timePerQuestion={timePerQuestion}
        />
      )}
      {appState === 'results' && (
        <Results
          questions={questions}
          userAnswers={userAnswers}
          onRestart={restartQuiz}
          onShowHighScores={showHighScores}
          difficulty={difficulty}
        />
      )}
      {appState === 'highscores' && (
        <HighScores
          highScores={highScores}
          onRestart={restartQuiz}
        />
      )}
    </div>
  );
}

export default App;