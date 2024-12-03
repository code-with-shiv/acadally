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
import { useSearchParams } from 'next/navigation';
import axiosInstance from '../../auth';
// Component for rendering the question and handling quiz logic
const Quiz = () => {
    const searchParams = useSearchParams();
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
    const [showSubmitPopup, setShowSubmitPopup] = useState(false);
    const [showSavePopup, setSavePopup] = useState(false);
    const [showResultPopup, setShowResultPopup] = useState(false);
    const [responses, setResponses] = useState([]);
    const[questions, setQuestion] = useState([]);
    const [chapterId, setChapterId] = useState(0);
    const [courseId, setCourseId] = useState(0);
    const [sectionId, setSectionId] = useState(0);
    const [topicId, setTopicId] = useState(0);
    const [schoolId, setSchoolId] = useState(0);
    const [popupType, setPopupType] = useState('');
    const [quizKey, setQuizKey] = useState(0);
    const [questionStartTime, setQuestionStartTime] = useState(Date.now());
    const [testData, setTestData] = useState(null);
    const [error, setError] = useState(null);
    const studentbaseUrl = process.env.NEXT_PUBLIC_STUDENT_API_URL;
    const chapterIdparam = searchParams.get('chapterId');
    const courseIdparam = searchParams.get('courseId');
    const sectionIdparam = searchParams.get('sectionId');
    const topicIdparam = searchParams.get('topicId');
    const popupTypeparam = searchParams.get('popupType');
    const schoolIdparam = searchParams.get('schoolId');
    // console.log(schoolNameParam);

      useEffect(() => {
        // Set state based on query parameters
        (schoolIdparam)? setSchoolId(schoolIdparam):0;
        (chapterIdparam)? setChapterId(chapterIdparam):0;
        (courseIdparam)? setCourseId(courseIdparam):0;
        (sectionIdparam)? setSectionId(sectionIdparam):0;
        (topicIdparam)? setTopicId(topicIdparam):0;
        (popupTypeparam)? setPopupType(popupTypeparam):'';
      }, [chapterIdparam,courseIdparam,sectionIdparam,topicIdparam,popupTypeparam,schoolIdparam]); // Depend on these parameters
      useEffect(() => {
        if(topicId > 0){
        let key = `${schoolId}_${topicId}`;
        setQuizKey(key);
        }else{
        let key = `${schoolId}_${chapterId}`;
        setQuizKey(key);
        }
      },[schoolId,topicId,chapterId])
    if (typeof window !== "undefined") {
        const point = localStorage.getItem('reward_awarded');
        console.log('point',point);
    }

      useEffect(() => {
        const fetchData = async () => {
            const apiParams = {
                test_type: popupType == "Quest" ? "PE" : popupType == "Milestone" ? "CLT" : popupType == "Readiness" ? "CRQ" : '',
                chapter_id: parseInt(chapterId,10),
                section_id: parseInt(sectionId,10),
                course_id: parseInt(courseId,10),
                school_id: parseInt(schoolId,10),
                topic_id: parseInt(topicId,10),
              };
        console.log('apiParams', apiParams);
          try {
            const response = await axiosInstance.get(
              `${studentbaseUrl}/get_test_data`,
              { params: apiParams } // Pass the variable here
            );
            // if(testData){
                const convertQuestions = (data) => {
                    return data.data.question_set.map(question => {
                        const { question_id, qdata } = question;
                        const { question: questionText, options } = qdata;
                        // Extract the options from the object and clean the HTML tags
                        const optionsArray = Object.values(options).map(option => option.replace(/<[^>]+>/g, '').trim());
                        return {
                            questionId: question_id.toString(),
                            question: questionText.replace(/<[^>]+>/g, '').trim(),
                            options: optionsArray,
                            answer: optionsArray[0] // Assume the first option is the correct answer, modify based on your logic
                        };
                    });
                };
                const questionsdata = convertQuestions(response.data);
                console.log('questionsdata1', questionsdata);
            // }
            setQuestion(questionsdata);
            setTestData(response.data); // Update the state with the fetched data
          } catch (err) {
            console.error("Error fetching test data:", err);
            setError(err.message); // Capture error message
          }
        };

        fetchData();
      }, [schoolId]); // Empty dependency array ensures the effect runs only once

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

    const handleSaveQuiz = () => {

        let quiz_type = popupType == "Quest" ? "PE" : popupType == "Milestone" ? "CLT" : popupType == "Readiness" ? "CRQ" : '';
             let chapter_id = parseInt(chapterId,10);
             let section_id = parseInt(sectionId,10);
             let course_id = parseInt(courseId,10);
             let school_id =parseInt(schoolId,10);
             let topic_id =parseInt(topicId,10);

             let quizpoint = 0;
             if (typeof window !== "undefined") {
                quizpoint = localStorage.getItem('reward_awarded');
                console.log('point',quizpoint);
            }

            console.log(chapter_id);
            console.log(section_id);
            console.log(course_id);
            console.log(school_id);
            console.log(topic_id);
            console.log(quiz_type);
            console.log(quizKey);
            const storedResponsessubmit = localStorage.getItem(`quizResponses_${quizKey}`);
            let submitparsedResponses= [];
            if (storedResponsessubmit) {
                 submitparsedResponses = JSON.parse(storedResponsessubmit);
                console.log('submitparsedResponses', JSON.stringify(submitparsedResponses));
            }


            const payload = {
                school_id: school_id,
                section_id: section_id,
                course_id: course_id,
                chapter_id: chapter_id,
                topic_id: topic_id,
                reward_point: quizpoint,
                sequence: "",
                submit_flag: false,
                test: {
                  quiz_type: quiz_type,
                  responses: submitparsedResponses,
                },
              };
            console.log('payload',payload);
            // setShowSubmitPopup(false);
            // setShowResultPopup(true);
    };

        useEffect(() => {
            // Get responses from localStorage
            // localStorage.removeItem('quizResponses');
            const storedResponses = localStorage.getItem(`quizResponses_${quizKey}`);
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
            }
        }, [quizKey,questions]);

        const handleCheckBox = (index, clickRes = '') => {

            console.log('Check');
            const endTime = Date.now(); // Record the time when leaving the current question
            const timeTaken = Math.floor((endTime - questionStartTime) / 1000);
            console.log('questionStartTime',questionStartTime);
            console.log('endTime',endTime);
            console.log('timeTakentimeTaken',timeTaken);

            const questionId = questions[currentQuestionIndex].questionId;

            setResponses((prevResponses) => {
                const updatedResponses = [...prevResponses];
                console.log(`Responses: ${updatedResponses}`);
                const existingResponseIndex = updatedResponses.findIndex(
                    (response) => response.questionId === questionId
                );

                if (existingResponseIndex >= 0) {
                    // Update the existing response
                    if (!(updatedResponses[existingResponseIndex].selectedOption > -1 && clickRes === 'skip')) {
                        updatedResponses[existingResponseIndex].selectedOption = index;
                    }
                    console.log('newtime',updatedResponses[existingResponseIndex].timeTaken);
                    console.log('newtime1',timeTaken);
                    updatedResponses[existingResponseIndex].timeTaken = (updatedResponses[existingResponseIndex].timeTaken || 0) + timeTaken;
                } else {
                    // Add a new response
                    updatedResponses.push({ questionId, selectedOption: index,timeTaken });
                }
                // Persist updated responses to localStorage
                console.log('Persisted Responses:', JSON.stringify(updatedResponses));
                localStorage.setItem(`quizResponses_${quizKey}`, JSON.stringify(updatedResponses));
                setQuestionStartTime(Date.now());
                return updatedResponses;
            });
        };
    console.log('response',responses);
    console.log('key',quizKey);
    // localStorage.removeItem(`quizResponses`);
if (questions < 1) {
  return <div>Loading...</div>;
}
// localStorage.removeItem("quizResponses");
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
                    <button
                    onClick={() => setSavePopup(true)} // Pass a function to set the state
                    className="quit-btn"
                    >
                    <RxCross1 /> Quit
                    </button>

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
                            <button onClick={handleSaveQuiz} className="yes-btn">Save&Exit</button>
                        </div>
                    </div>
                </div>
            )}


{showSavePopup && (
                <div className="popup-overlay">

                    <div className="quiz-popup-box">
                        <h3>Submit Quiz?</h3>
                        <p>Are you sure you want to submit this quiz?</p>
                        <div className="quiz-popup-btn">
                            <button onClick={() => setSavePopup(false)} className="cancel-btn">Cancel</button>
                            <button onClick={handleSaveQuiz} className="yes-btn">Yes</button>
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
