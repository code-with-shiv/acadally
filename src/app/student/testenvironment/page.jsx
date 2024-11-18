'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { RxCross1 } from "react-icons/rx";
import { FiFlag } from "react-icons/fi";
import QuizIcon from '../../../../public/images/studentimg/Quiz.svg';

import QuizCoin from '../../../../public/images/studentimg/quizcoin.svg';
import Coin from '../../../../public/images/studentimg/Coin.svg';
import Accuracy from '../../../../public/images/studentimg/Accuracy.svg';
import Time from '../../../../public/images/studentimg/Time.svg';
import Correct from '../../../../public/images/studentimg/Correct.svg';


// Component for rendering the question and handling quiz logic
const Quiz = () => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
    const [showSubmitPopup, setShowSubmitPopup] = useState(false);
    const [showResultPopup, setShowResultPopup] = useState(false);

    const questions = [
        {
            question: "Which of the following groups of nutrients are called 'energy giving nutrients'?",
            options: ['Carbohydrates and proteins', 'Fats and proteins', 'Carbohydrates and fats', 'Proteins and vitamins'],
            answer: 'Carbohydrates and fats'
        },
        {
            question: "Which of the following groups of nutrients are called 'energy giving nutrients'?",
            options: ['Carbohydrates and proteins', 'Fats and proteins', 'Carbohydrates and fats', 'Proteins and vitamins'],
            answer: 'Carbohydrates and fats'
        },
        {
            question: "Which of the following groups of nutrients are called 'energy giving nutrients'?",
            options: ['Carbohydrates and proteins', 'Fats and proteins', 'Carbohydrates and fats', 'Proteins and vitamins'],
            answer: 'Carbohydrates and fats'
        },
        {
            question: "Which of the following groups of nutrients are called 'energy giving nutrients'?",
            options: ['Carbohydrates and proteins', 'Fats and proteins', 'Carbohydrates and fats', 'Proteins and vitamins'],
            answer: 'Carbohydrates and fats'
        },
        // Add more questions here if needed
    ];

    // Handle next question
    const handleNextQuestion = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
            setSelectedOptionIndex(null);
        } else {
            setShowSubmitPopup(true);
        }
    };

    // Handle previous question
    const handlePreviousQuestion = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(currentQuestionIndex - 1);
            setSelectedOptionIndex(null);
        }
    };

    // Handle submit confirmation
    const handleSubmitQuiz = () => {
        setShowSubmitPopup(false);
        setShowResultPopup(true);
    };

    return (
        <div className="quiz-container">

            <div className="progress-head">
                <div className='progress-head-icon'>
                    <Image src={QuizIcon} alt="Readiness" className="progress-show" />
                </div>
                <div className="progress-details" style={{ alignItems: 'center' }}>
                    <div className="progress-info">
                        <span>Quest</span>
                        <p>Importance of Nutrients</p>
                    </div>
                    <div className="chapter-info">
                        <Link href="/" className="quit-btn" ><RxCross1 /> Quit</Link>
                    </div>
                </div>
            </div>

            <div className="question-section">

                <div className="question-section-header">

                    <div className="question-navigation">
                        {questions.map((_, index) => (
                            <button
                                key={index}
                                className={`nav-btn ${index === currentQuestionIndex ? 'active' : ''}`}
                                onClick={() => setCurrentQuestionIndex(index)}
                            >
                                {index + 1}
                            </button>
                        ))}
                    </div>


                    <div className="question-section-report">
                        <span><FiFlag /> Report</span>
                    </div>

                </div>

                <div className="question-box">
                    <p className="question">{questions[currentQuestionIndex].question}</p>
                    <div className="options">
                        {questions[currentQuestionIndex].options.map((option, index) => (
                            <div
                                key={index}
                                className={`option-card ${selectedOptionIndex === index ? 'selected' : ''}`}
                                onClick={() => setSelectedOptionIndex(index)}
                            >
                                <div className="option-label-box">
                                    <span className="option-label">{String.fromCharCode(65 + index)}</span>
                                </div>
                                <span className="option-text">{option}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="button-section">
                    <button
                        className="prev-btn"
                        onClick={handlePreviousQuestion}
                        disabled={currentQuestionIndex === 0}
                    >
                        Previous Question
                    </button>
                    <button className="next-btn" onClick={handleNextQuestion}>
                        {currentQuestionIndex === questions.length - 1 ? 'Submit Quiz' : 'Next Question'}
                    </button>
                </div>
            </div>

            {/* Submit Confirmation Popup */}
            {showSubmitPopup && (
                <div className="popup-overlay">

                    <div className="quiz-popup-box">
                        <h3>Submit Quiz?</h3>
                        <p>Are you sure you want to submit this quiz?</p>

                        <div className="quiz-popup-red">
                            <p style={{ margin: '0px' }}>Attention!</p>
                            <p style={{ margin: '0px' }}>Any unanswered questions will be scored as zero.</p>
                        </div>

                        <div className="quiz-popup-btn">
                            <button onClick={() => setShowSubmitPopup(false)} className="cancel-btn">Cancel</button>
                            <button onClick={handleSubmitQuiz} className="yes-btn">Yes</button>
                        </div>

                    </div>
                </div>
            )}

            {/* Result Popup */}
            {showResultPopup && (
                <div className="popup-overlay">
                    <div className="quiz-popup-box" style={{ height: '97vh' }}  >
                        <div style={{display:'flex', justifyContent:'right'}}>
                            <div className='cod-1' style={{ width:'20%' }} >
                                <Image src={Coin} alt="Coin Icon" />
                                <span>1000</span>
                            </div>
                        </div>

                        <h3 style={{ color: '#FF8A00' }}  >Quest Completed!</h3>
                        <p style={{ fontSize: '15px', fontWeight: '700' }}>Rational numbers between two rational numbers and pattern involving rational numbers</p>
                        <Image src={QuizCoin} alt="Quiz Coin" style={{ position: 'relative', top: '-40px' }} />

                        <div className="popup-middle">
                            <p >You’ve earned</p>
                            <p style={{ color: '#FF8A00' }} ><span ><Image src={Coin} alt="Readiness" className="progress-show" width={25} height={25} />
                                +100</span> discovery coins.</p>
                        </div >

                        <div className="quest-multibox" style={{ position: 'relative', top: '-40px' }} >

                            <div className="quest-multibox1">
                                <Image src={Accuracy} alt="Accuracy" />
                                <span>50%</span>
                                <p>Accuracy</p>
                            </div>

                            <div className="quest-multibox2">
                                <Image src={Correct} alt="Correct" />
                                <span>4/8</span>
                                <p>Correct</p>
                            </div>

                            <div className="quest-multibox3">
                                <Image src={Time} alt="Time" />
                                <span>4 min 5 sec</span>
                                <p>Time spent</p>
                            </div>
                        </div>
                        <button className="continue-btn" style={{ width: '100%', position: 'relative', top: '-10px' }} >Continue</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Quiz;
