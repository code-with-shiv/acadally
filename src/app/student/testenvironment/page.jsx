'use client';
import React, { useEffect, useState } from 'react';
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
import '../../../../public/style/student.css';

// Component for rendering the question and handling quiz logic
const Quiz = () => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
    const [showSubmitPopup, setShowSubmitPopup] = useState(false);
    const [showResultPopup, setShowResultPopup] = useState(false);
    const [responses, setResponses] = useState([]);
    const questions = [
        {
            questionId: '23969',
            question: "1. Which of the following groups of nutrients are called 'energy giving nutrients'?",
            options: ['Carbohydrates and proteins', 'Fats and proteins', 'Carbohydrates and fats', 'Proteins and vitamins'],
            answer: 'Carbohydrates and fats'
        },
        {   
            questionId: '23',
            question: "2. What is the chemical formula of water?",
            options: ['H2O', 'CO2', 'O2', 'NaCl'],
            answer: 'H2O'
        },
        {
            questionId: '239',
            question: "3. Which planet is known as the Red Planet?",
            options: ['Earth', 'Mars', 'Venus', 'Jupiter'],
            answer: 'Mars'
        },
        {
            questionId: '2396',
            question: "4. What is the hardest natural substance on Earth?",
            options: ['Gold', 'Diamond', 'Iron', 'Platinum'],
            answer: 'Diamond'
        },
        {
            questionId: '2',
            question: "5. What is the boiling point of water at sea level?",
            options: ['90°C', '100°C', '110°C', '120°C'],
            answer: '100°C'
        },
        {
            questionId: '1',
            question: "6. Which gas do plants primarily use for photosynthesis?",
            options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'],
            answer: 'Carbon Dioxide'
        },
        {
            questionId: '9',
            question: "7. Who is known as the father of physics?",
            options: ['Isaac Newton', 'Albert Einstein', 'Galileo Galilei', 'Niels Bohr'],
            answer: 'Isaac Newton'
        },

        {
            questionId: '5',
            question: "8. What is the largest organ in the human body?",
            options: ['Heart', 'Brain', 'Skin', 'Liver'],
            answer: 'Skin'
        },
        {
            questionId: '29',
            question: "9. What is the capital city of France?",
            options: ['Berlin', 'Madrid', 'Rome', 'Paris'],
            answer: 'Paris'
        },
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

        // Retrieve responses from localStorage on mount
        // useEffect(() => {
        //     // localStorage.removeItem('quizResponses');
        //     const storedResponses = localStorage.getItem('quizResponses');
        //     if (storedResponses) {
        //         setResponses(JSON.parse(storedResponses));
        //     }
        // }, []);

        useEffect(() => {
            // Get responses from localStorage
            // localStorage.removeItem('quizResponses');
            const storedResponses = localStorage.getItem('quizResponses');
            if (storedResponses) {
                const parsedResponses = JSON.parse(storedResponses);
                setResponses(parsedResponses);
                console.log('parsedResponses', JSON.stringify(parsedResponses));
                console.log('questions', questions);



                for (let i = questions.length - 1; i >= 0; i--) {
                    const { questionId } = questions[i]; // Current question's questionId
                    
                    // Find the corresponding response in parsedResponses
                    const matchingResponse = parsedResponses.find((response) => response.questionId == questionId);
                    const questionIndex = questions.findIndex((question) => question.questionId === questionId);

                    if (matchingResponse) {
                      console.log(`Found matching questionId: ${questionId}`);
                      console.log('Question Details:', questions[i]);
                      console.log('Question questionIndex:', questionIndex); 
                      console.log('Matching Response:', matchingResponse);
                      setCurrentQuestionIndex(questionIndex);
                      break; // Stop after finding the first match (from the end)
                    }
                  }
                  
                // Find the last answered question
                //const lastAnswered = parsedResponses.reverse().find(response => response.selectedOption > -1);

                // If there's an answered question, set the currentQuestionIndex to its index
                // if (lastAnswered) {
                //     const lastAnsweredIndex = questions.findIndex(question => question.questionId === lastAnswered.questionId);
                //     console.log('lastAnsweredIndex',lastAnsweredIndex);
                    // setCurrentQuestionIndex(lastAnsweredIndex);
                // }
            }
        }, []);
        
        // Handle response updates and persist to localStorage
        // const handleCheckBox = (index,clickRes = '') => {
           
        //     const questionId = questions[currentQuestionIndex].questionId;
    
        //     setResponses((prevResponses) => {
        //         const updatedResponses = [...prevResponses];
        //         const existingResponseIndex = updatedResponses.findIndex(
        //             (response) => response.questionId === questionId
        //         );

        //         const existingResponseOptionValue = updatedResponses.find(response => response.selectedOption);
        //         console.log("existingResponseOptionValue",existingResponseOptionValue);
        //         console.log("existingResponseOptionValue",index);

        //         if (existingResponseOptionValue) {
        //             console.log("Selected Option:", existingResponseOptionValue.selectedOption);
        //         } else {
        //             console.log("No response with a valid selectedOption found.");
        //         }
                
        //         // const selectedResponse = updatedResponses.find(response => response.selectedOption === 0);
        //         // console.log("existingResponseIndex",existingResponseIndex);
        //         // console.log('selectedResponse',selectedResponse);

        //         if (existingResponseIndex >= 0 ) {
        //             console.log('clickRes',existingResponseOptionValue.selectedOption);
        //             console.log('test1',index);
        //             console.log('clickRes',clickRes);
        //             console.log('test222',updatedResponses[existingResponseIndex]);
        //             if(existingResponseOptionValue.selectedOption > -1 && clickRes == 'skip'){

        //             }else{
        //                 console.log('test233',updatedResponses[existingResponseIndex].selectedOption);
        //                updatedResponses[existingResponseIndex].selectedOption = index;
        //             }
        //             // if (!(existingResponseOptionValue.selectedOption > -1 && clickRes == 'skip')) {
        //             //     updatedResponses[existingResponseIndex].selectedOption = index;
        //             // }

        //         } else {
        //             updatedResponses.push({ questionId, selectedOption: index });
        //         }
    
        //         // Persist updated responses to localStorage
        //         console.log('persistResponse',JSON.stringify(updatedResponses));
        //         localStorage.setItem('quizResponses', JSON.stringify(updatedResponses));
        //         return updatedResponses;
        //     });
        // };
        const handleCheckBox = (index, clickRes = '') => {
            const questionId = questions[currentQuestionIndex].questionId;
        
            setResponses((prevResponses) => {
                const updatedResponses = [...prevResponses];
                const existingResponseIndex = updatedResponses.findIndex(
                    (response) => response.questionId === questionId
                );
        
                if (existingResponseIndex >= 0) {
                    // Update the existing response
                    if (!(updatedResponses[existingResponseIndex].selectedOption > -1 && clickRes === 'skip')) {
                        updatedResponses[existingResponseIndex].selectedOption = index;
                    }
                } else {
                    // Add a new response
                    updatedResponses.push({ questionId, selectedOption: index });
                }
        
                // Persist updated responses to localStorage
                console.log('Persisted Responses:', JSON.stringify(updatedResponses));
                localStorage.setItem('quizResponses', JSON.stringify(updatedResponses));
                return updatedResponses;
            });
        };
        
    // const handleCheckBox = (index) => {

    //     // let value = -1;
    //     // // Perform any logic with the previous value before updating
    //     // if (prevIndex !== index) {
    //     //   value = index;
    //     //   console.log(`Index changed from ${prevIndex} to ${index}`);
    //     // }
    //     const questionId = questions[currentQuestionIndex].questionId;

    //     // Update or add the response for the current question
    //     setResponses((prevResponses) => {
    //         const existingResponseIndex = prevResponses.findIndex(
    //             (response) => response.questionId == questionId
    //         );

    //         if (existingResponseIndex >= 0) {
    //             // Update existing response
    //             const updatedResponses = [...prevResponses];
    //             updatedResponses[existingResponseIndex].selectedOption = index;
    //             return updatedResponses;
    //         } else {
    //             // Add new response
    //             return [...prevResponses, { questionId, selectedOption: index,answer: '' }];
    //         }
    //         // localStorage.setItem("quizoptions", responses);
    //     });
    // };

    console.log('response',responses);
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
                                // className={`nav-btn ${index === currentQuestionIndex ? 'active' : ''}`}
                                className={`${index === currentQuestionIndex ? 'active' : ''} ${
                                    responses.some(item => item.questionId === questions[index].questionId)
                                        ? ` ${responses.some(item => item.questionId === questions[index].questionId && item.selectedOption > -1) ? 'orange' : 'light-orange'}`
                                        : 'nav-btn'
                                }`}
                            
                                // className={`nav-btn ${index === currentQuestionIndex ? 'active' : ''} ${responses.some(item => item.questionId === questions[index].questionId && item.selectedOption > -1) ? 'orange' : 'light-orange'}`}
                                onClick={() => setCurrentQuestionIndex(index)}
                                disabled={!responses.some(item => item.questionId === questions[index].questionId)} 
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
                            <div key={index}
                                // className={`option-card ${selectedOptionIndex == index ? 'selected' : ''}`}
                                // onClick={() => setSelectedOptionIndex(index)}
                                className={`option-card ${responses.find(response => response.questionId === questions[currentQuestionIndex].questionId)?.selectedOption === index ? 'selected' : ''}`}

                                onClick={() => {
                                    setSelectedOptionIndex((prevIndex) => {
                                      // Log the previous index for debugging
                                      console.log("Previous Index:", prevIndex);
                                      console.log("index Index:", index);
                                        let value = -1;
                                      // Perform any logic with the previous value before updating
                                      if (prevIndex !== index) {
                                        value = index;
                                        console.log(`Index changed from ${prevIndex} to ${index}`);
                                      }
                                      console.log(`Value: ${value}`);
                                      // Return the new index
                                      handleCheckBox(value);
                                      return value;
                                    });
                                    // handleCheckBox(index);
                                  }}
                            >
                                    <span className="option-label-box">{String.fromCharCode(65 + index)}</span>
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
                    <button className={`${responses.find(response => response.questionId == questions[currentQuestionIndex].questionId)?.selectedOption > -1 ? 'selected-btn' : 'next-btn'}`}
                    onClick={() => {
                        handleNextQuestion();
                        handleCheckBox(-1,'skip');
                    }}
                >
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
