
'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiArrowLeft } from 'react-icons/fi';
import { RxCross1 } from "react-icons/rx";
import VideoCamera from '../../../../public/images/studentimg/BoosterVideo.svg';
import HexagonCheck from '../../../../public/images/studentimg/HexagonCheck.svg';
import BoosterFlag from '../../../../public/images/studentimg/BoosterFlag.svg';
import BostPlant from '../../../../public/images/studentimg/BostPlant.svg';
import BostTree from '../../../../public/images/studentimg/BostTree.svg';
import BostArrow from '../../../../public/images/studentimg/BostArrow.svg';
import BoosterTree from '../../../../public/images/studentimg/BoosterTree.png';
import BoosterTreeApple from '../../../../public/images/studentimg/BoosterTreeApple.png';
import ProgressTree from '../../../../public/images/studentimg/ProgressNewTree.svg';
import BoosterRaiseTicketIcon from "../../../../public/images/studentimg/BoosterRaiseTicketIcon.svg";
import axiosInstance from '../../auth';
import { useSearchParams } from 'next/navigation';




// Component for rendering the question and handling quiz logic
const BoosterReview = () => {
    const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
    const [showSubmitPopup, setShowSubmitPopup] = useState(false);
    const [videoUrl, setVideoUrl] = useState('');
    const [showVideoPopup, setShowVideoPopup] = useState(false);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [showReportPopup, setShowReportPopup] = useState(false);
    const progressPercentage = (80 / 100) * 100;
    const[data,setData] = useState([]);
    const[questions,setQuestions] = useState([]);

    const searchParams = useSearchParams();

    // Extract parameters from the URL
    const chapterId = searchParams.get("chapterid");
    const sectionId = searchParams.get("sectionid");
    const courseId = searchParams.get("courseid");
    const topicId = searchParams.get("topicid");
    const version = searchParams.get("version");

    // Store in state
    const [params, setParams] = useState({});

    useEffect(() => {
        if (!chapterId || !sectionId || !courseId || !topicId || !version) return;

        setParams({
            chapter_id: chapterId,
            section_id: sectionId,
            course_id: courseId,
            topic_id: topicId,
            version: version,
        });
    }, [chapterId, sectionId, courseId, topicId, version]);

    useEffect(() => {
        if (!params) return; // Ensure params are set before making the API call

        const fetchData = async () => {
            try {
                const response = await axiosInstance.get("/studentapis/paa_review", {
                    params: params, // Use `params` directly
                });

                if (response.data.status === "Success") {
                    const transformedData = transformData(response.data.data);
                    console.log("data11", transformedData);
                    setQuestions(transformedData);
                    setData(transformedData);
                }
            } catch (err) {
                console.error("Error fetching data:", err.message);
            }
        };

        fetchData();
    }, [params]); // Depend on `params`



    // Transformation function defined outside of useEffect
    const transformData = (apiData) => {
        return apiData.map((item) => ({
            question: item.qdata?.question || "", // Keep the HTML content
            options: Object.values(item.qdata?.options || {}), // Convert options object to an array
            answer: item.answer, // Selected answer
            correct_answer: item.qdata?.correct_answer, // Correct answer
            correct_solution: item.qdata?.correct_solution, // Solution text
        }));
    };


    // const questions = [
    //     {
    //         question: "Which of the following groups of nutrients are called 'energy giving nutrients'?",
    //         options: ['Carbohydrates and proteins', 'Fats and proteins', 'Carbohydrates and fats', 'Proteins and vitamins'],
    //         answer: 3,
    //         correct_answer:2,
    //         correct_solution:"solution text will be shown here"
    //     },
    //     {
    //         question: "What is the primary source of energy for the body?",
    //         options: ['Vitamins', 'Carbohydrates', 'Proteins', 'Fats'],
    //         answer: 1,
    //         correct_answer:1,
    //         correct_solution:"solution text will be shown here"
    //     },
    //     {
    //         question: "Which of the following groups of nutrients are called 'energy giving nutrients'?",
    //         options: ['Carbohydrates and proteins', 'Fats and proteins', 'Carbohydrates and fats', 'Proteins and vitamins'],
    //         answer: 3,
    //         correct_answer:0,
    //         correct_solution:"solution text aaaa will be shown here"
    //     },
    //     {
    //         question: "What is the primary source of energy for the body?",
    //         options: ['Vitamins', 'Carbohydrates', 'Proteins', 'Fats'],
    //         answer: 1,
    //         correct_answer:2,
    //         correct_solution:"solution text ddddd will be shown here"
    //     },
    //     // Add 3 more questions as needed
    // ];


    const handleSubmitQuiz = () => {
        alert('Quiz submitted!');
    };

    const handleShowVideoClick = () => {
        const videoURL = "https://video.gumlet.io/6427d70e5d9d91ad3622f92b/6440ca19fac3f5d6b7bede74/main.mp4";
        setVideoUrl(videoURL);
        setShowVideoPopup(true);
    };






    // const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
    const [isOptionSelected, setIsOptionSelected] = useState(false);

    const handleNextQuestion = () => {
        if (currentQuestionIndex < questions?.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
            setSelectedOptionIndex(null);
            setIsOptionSelected(false);
        }
    };

    return (
        <div className="booster-container">

            <div className="dfjs">
                <div className="progressheader">
                    <Link href="/studentweb/progress" style={{ display: 'flex' }}>
                        <FiArrowLeft className="booster-backicon" />
                    </Link>
                    <h2  >Booster</h2>
                </div>

                <span className='boosterReport' onClick={() => setShowReportPopup(true)}>
                    <Image src={BoosterFlag} alt="Booster Flag" width={20} height={20} />
                    Report
                </span>
            </div>

            <div className="progressCard"  >
                <div style={{ width: '100%', padding: '10px 10px 5px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', width: '100%' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <span className="chapterTitle" style={{ color: '#8AB424' }}>Booster</span>
                            <span><Image src={BoosterRaiseTicketIcon} alt="plant" width={25} height={25} /></span>
                        </div>
                    </div>
                </div>
                <div style={{ position: 'relative', top: '-4px' }}>
                    <div className="plant-container" style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flex: 1,
                        top: '20px'
                    }}>
                        <Image src={ProgressTree} alt="plant" width={35} height={35} />
                        <Image src={ProgressTree} alt="plant" width={35} height={35} />
                        <Image src={ProgressTree} alt="plant" width={35} height={35} />
                        <Image src={ProgressTree} alt="plant" width={35} height={35} />
                    </div>

                    <div className="progress-flowerbar-background">
                        <div className="progress-flowerbar-fill" style={{ width: `${progressPercentage}%` }}></div>
                    </div>

                    <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${progressPercentage}%` }}></div>
                    </div>
                </div>

            </div>

            <div className="question-section">
                <div className="question-box">


                <p className="boosterQuestion" 
   dangerouslySetInnerHTML={{ __html: questions[currentQuestionIndex]?.question }} />

                    <div className="options">

                    {questions[currentQuestionIndex]?.options?.map((option, index) => {
                         const correctIndex = questions[currentQuestionIndex]?.correct_answer;
                         const selectedAnswer = questions[currentQuestionIndex]?.answer;
                       
                         let labelClass = "";
                         let labelWrongClass = "";
                       
                         // ✅ Highlight correct answer in green
                         if (index === correctIndex) {
                            labelClass = "green-card";
                        
                            // 🔹 If the user selected the correct answer, add "correctanswer" class
                            if (selectedAnswer === correctIndex) {
                              labelClass += " correctanswer";
                            }
                          }
                         if (selectedAnswer !== correctIndex && index === selectedAnswer) {
                           labelWrongClass = "red-card";
                         }

                            return (
                                <div
                                key={index}
                                className={`option-card ${labelWrongClass} ${labelClass}`}
                                style={{
                                    pointerEvents: "none", // Disable pointer interactions
                                    cursor: "not-allowed", // Change cursor to indicate disabled state
                                }}
                                >
                                <span className="option-label-box">{String.fromCharCode(65 + index)}</span>
                                <span className="option-text" dangerouslySetInnerHTML={{ __html: option }} />

                                </div>
                            );
                            })}
                    </div>


                    <div className="question-video">
                        <div className=" quiz-popup-btn" style={{ margin: "0px" }}>
                            <div className="question-segment">
                                <span className="question-video-img">
                                    {" "}
                                    <Image src={HexagonCheck} alt="Coin Icon" />
                                </span>
                                <span style={{ color: "#5E5E5E" }}>Solution</span>
                            </div>
                            <div
                                className="boosterQuestionvideo"
                                onClick={handleShowVideoClick}
                            >
                                <Image src={VideoCamera} alt="Coin Icon" />
                                <span>Watch Video</span>
                            </div>
                        </div>
                        <div style={{ marginTop: "10px" }}>
                            <p>
                            {questions[currentQuestionIndex]?.correct_solution}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="button-section" style={{ marginTop: "40px" }}>
                    <div></div>
                    {/* <button className="btn-rgt" style={{ width: '180px', height: '50PX' }} onClick={() => setShowSubmitPopup(true)}>
                        Next
                    </button> */}

{/* <button
                        className="btn-rgt"
                        style={{ width: '180px', height: '50px' }}
                        onClick={handleNextQuestion}
                        // disabled={!isOptionSelected}
                    >
                        Next
                    </button> */}

{currentQuestionIndex === questions?.length - 1 ? (
        <button
            className="btn-rgt"
            style={{ width: '180px', height: '50px' }}
            onClick={() => setShowSubmitPopup(true)}
        >
            Submit
        </button>
    ) : (
        <button
            className="btn-rgt"
            style={{ width: '180px', height: '50px' }}
            onClick={handleNextQuestion}
        >
            Next
        </button>
    )}


                </div>
            </div>


            {showVideoPopup && (
                <div className="popup-overlay">
                    <div
                        className="quiz-popup-box"
                        style={{ minWidth: "800px", minHeight: "500px" }}
                    >
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                margin: "20px 0",
                            }}
                        >
                            <h6 style={{ fontSize: "18px" }}>Solution Video</h6>
                            <button
                                onClick={() => setShowVideoPopup(false)}
                                className="close-btn"
                                style={{ position: 'relative' }}
                            >
                                <RxCross1 size={16} />
                            </button>
                        </div>
                        <div className="video-container">
                            <iframe
                                width="100%"
                                height="400px"
                                src={videoUrl}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>
                    </div>
                </div>
            )}



            {showReportPopup && (
                <div className="popup-overlay">
                    <div className="quiz-popup-box" style={{ minWidth: '500px' }}>
                        <h3 style={{ width: '60%', margin: '0 auto' }}>What is the issue in this question?</h3>
                        <p style={{ fontSize: '18', fontWeight: '700', textAlign: 'left', marginTop: '20px' }} >Select Issue Type</p>
                        <div className="report-issue-options boosterCheckbox">
                            <label ><input type="checkbox" /> This question seems incorrect</label>
                            <label><input type="checkbox" /> This question is unclear</label>
                            <label><input type="checkbox" /> There is no correct option</label>
                            <label><input type="checkbox" /> I can not see the image</label>
                            <label><input type="checkbox" /> There is a mistake in the image</label>
                            <label><input type="checkbox" /> There is some tech issue</label>
                        </div>
                        <div style={{ marginTop: '10px', textAlign: 'left' }}>
                            <p>Describe the issue:</p>
                            <textarea placeholder="Type here" rows="4" className="booster-report-textarea"></textarea>
                        </div>
                        <div className="quiz-popup-btn" style={{ gap: '15px' }}>
                            <button onClick={() => setShowReportPopup(false)} className="btn-lft" style={{ width: '100%' }}>Cancel</button>
                            <button onClick={() => setShowReportPopup(false)} className="btn-rgt" style={{ width: '100%' }}>Submit Issue</button>
                        </div>
                    </div>
                </div>
            )}

{showSubmitPopup && (
                <div className="popup-overlay">
                    <div className="quiz-popup-box">
                        <h3>Quit Quiz?</h3>
                        <p>Are you sure you want to quit this quiz?</p>
                        <div className="quiz-popup-btn" style={{ gap: '15px' }}>
                            <button  className="btn-lft" style={{ width: '170px' }}>Cancel</button>
                            <button  className="btn-rgt" style={{ width: '170px' }}>Yes</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BoosterReview;