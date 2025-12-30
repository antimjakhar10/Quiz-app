import React, { useState } from "react";
import "./App.css"; // Create this file for styles

const questions = [
  {
    question: "What is React?",
    options: ["A programming language", "A JavaScript library", "A database", "An operating system"],
    answer: "A JavaScript library",
  },
  {
    question: "What is JSX?",
    options: ["JavaScript XML", "Java Syntax Extension", "JSON XML", "Just XML"],
    answer: "JavaScript XML",
  },
  {
    question: "What is a component in React?",
    options: ["A function", "A class", "A reusable piece of UI", "A database query"],
    answer: "A reusable piece of UI",
  },
  {
    question: 'What is state in React?',
    options: ['A database', 'A variable', 'Data that changes over time', 'A function'],
    answer: 'Data that changes over time',
  },
  {
    question: 'What is props in React?',
    options: ['Properties', 'Functions', 'Data passed from parent to child', 'Styles'],
    answer: 'Data passed from parent to child',
  },
  {
    question: 'What is the purpose of the useEffect hook?',
    options: ['To manage state', 'To perform side effects in functional components', 'To define functions', 'To style components'],
    answer: 'To perform side effects in functional components',
  },
  {
    question: 'What is the virtual DOM?',
    options: ['A real DOM', 'A browser API', 'A lightweight copy of the real DOM', 'A database'],
    answer: 'A lightweight copy of the real DOM',
  },
  {
    question: 'Which method is used to update the state of a component?',
    options: ['setState()', 'updateState()', 'changeState()', 'modifyState()'],
    answer: 'setState()',
  },
  {
    question: 'What is the purpose of keys in React lists?',
    options: ['To style elements', 'To uniquely identify list items', 'To define functions', 'To manage state'],
    answer: 'To uniquely identify list items',
  },
  {
    question: 'What is a hook in React?',
    options: ['A function', 'A class', 'A special function that lets you "hook into" React features', 'A style'],
    answer: 'A special function that lets you "hook into" React features',
  },
];

function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);

  const handleAnswerClick = (option) => {
    setSelectedOption(option);
    setIsCorrect(option === questions[currentQuestion].answer);
  };

  const handleNextQuestion = () => {
    if (isCorrect) setScore(score + 1);
    
    setSelectedOption(null);
    setIsCorrect(null);

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowScore(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setSelectedOption(null);
    setIsCorrect(null);
  };

  return (
    <div className="quiz-container">
      {showScore ? (
        <div className="score-section">
          <h2>You scored {score} out of {questions.length} 🎉</h2>
          <button onClick={handleRestart} className="restart-button">Restart Quiz</button>
        </div>
      ) : (
        <>
          <div className="question-section">
            <h3>Question {currentQuestion + 1}/{questions.length}</h3>
            <p>{questions[currentQuestion].question}</p>
          </div>
          <div className="answer-section">
            {questions[currentQuestion].options.map((option) => (
              <button
                key={option}
                className={`answer-button ${selectedOption === option ? (isCorrect ? "correct" : "incorrect") : ""}`}
                onClick={() => handleAnswerClick(option)}
                disabled={selectedOption !== null}
              >
                {option}
              </button>
            ))}
          </div>
          <button className="next-button" onClick={handleNextQuestion} disabled={selectedOption === null}>
            {currentQuestion + 1 < questions.length ? "Next" : "Finish"}
          </button>
        </>
      )}
    </div>
  );
}

export default Quiz;
