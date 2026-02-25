import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, XCircle, Trophy, RefreshCw } from 'lucide-react';
import { LESSON_DATA } from '../data/lessons';
import confetti from 'canvas-confetti';
import '../styles/Lesson.css';

export default function Lesson() {
    const { languageId } = useParams();
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null);
    const [isAnswered, setIsAnswered] = useState(false);

    const questions = LESSON_DATA[languageId] || [];
    const currentQuestion = questions[currentQuestionIndex];

    useEffect(() => {
        if (showResult && score === questions.length) {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            });
        }
    }, [showResult, score, questions.length]);

    if (!questions.length) {
        return (
            <div className="container center-msg">
                <h2>No lessons available for this language yet!</h2>
                <Link to="/dashboard" className="btn btn-primary">Back to Dashboard</Link>
            </div>
        );
    }

    const handleOptionClick = (option) => {
        if (isAnswered) return;
        setSelectedOption(option);
    };

    const checkAnswer = () => {
        setIsAnswered(true);
        if (selectedOption === currentQuestion.correctAnswer) {
            setScore(score + 1);
        }
    };

    const nextQuestion = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
            setSelectedOption(null);
            setIsAnswered(false);
        } else {
            setShowResult(true);
        }
    };

    if (showResult) {
        return (
            <div className="container lesson-container">
                <div className="result-card">
                    <Trophy size={64} className="trophy-icon" />
                    <h1>Lesson Complete!</h1>
                    <p className="score-text">You scored {score} out of {questions.length}</p>
                    <div className="result-actions">
                        <Link to="/dashboard" className="btn btn-outline">Back to Dashboard</Link>
                        <button className="btn btn-primary" onClick={() => window.location.reload()}>
                            <RefreshCw size={18} /> Try Again
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const progress = ((currentQuestionIndex) / questions.length) * 100;

    return (
        <div className="container lesson-container">
            <header className="lesson-header">
                <Link to="/dashboard" className="back-link"><ArrowLeft size={20} /></Link>
                <div className="lesson-progress-bar">
                    <div className="fill" style={{ width: `${progress}%` }}></div>
                </div>
            </header>

            <div className="question-card">
                <h2 className="question-text">{currentQuestion.question}</h2>

                <div className="options-grid">
                    {currentQuestion.options.map((option, idx) => {
                        let className = "option-btn";
                        if (selectedOption === option) className += " selected";
                        if (isAnswered) {
                            if (option === currentQuestion.correctAnswer) className += " correct";
                            else if (selectedOption === option) className += " wrong";
                        }

                        return (
                            <button
                                key={idx}
                                className={className}
                                onClick={() => handleOptionClick(option)}
                            >
                                {option}
                                {isAnswered && option === currentQuestion.correctAnswer && <CheckCircle size={18} />}
                                {isAnswered && selectedOption === option && option !== currentQuestion.correctAnswer && <XCircle size={18} />}
                            </button>
                        );
                    })}
                </div>

                {isAnswered && (
                    <div className={`feedback ${selectedOption === currentQuestion.correctAnswer ? 'success' : 'error'}`}>
                        <p>
                            {selectedOption === currentQuestion.correctAnswer
                                ? "Correct! Well done."
                                : `Incorrect. The answer is ${currentQuestion.correctAnswer}.`}
                        </p>
                        <button className="btn btn-primary" onClick={nextQuestion}>
                            {currentQuestionIndex === questions.length - 1 ? "Finish" : "Next Question"}
                        </button>
                    </div>
                )}

                {!isAnswered && (
                    <div className="action-row">
                        <button
                            className="btn btn-primary check-btn"
                            disabled={!selectedOption}
                            onClick={checkAnswer}
                        >
                            Check Answer
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
