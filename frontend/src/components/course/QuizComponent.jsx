import React, { useState } from 'react';

const QuizComponent = ({ questions, onQuizComplete }) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [userAnswers, setUserAnswers] = useState([]);
    const [showResults, setShowResults] = useState(false);

    const handleAnswer = (answer) => {
        setUserAnswers([...userAnswers, answer]);
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
            setShowResults(true);
            onQuizComplete(userAnswers);
        }
    };

    const renderQuestion = () => {
        const question = questions[currentQuestionIndex];
        return (
            <div className="quiz-question">
                <h2>{question.questionText}</h2>
                <div className="quiz-options">
                    {question.options.map((option, index) => (
                        <button key={index} onClick={() => handleAnswer(option)}>
                            {option}
                        </button>
                    ))}
                </div>
            </div>
        );
    };

    const renderResults = () => {
        return (
            <div className="quiz-results">
                <h2>Quiz Results</h2>
                <p>You answered {userAnswers.filter((answer, index) => answer === questions[index].correctAnswer).length} out of {questions.length} questions correctly.</p>
                <button onClick={() => setShowResults(false)}>Retry Quiz</button>
            </div>
        );
    };

    return (
        <div className="quiz-component">
            {showResults ? renderResults() : renderQuestion()}
        </div>
    );
};

export default QuizComponent;