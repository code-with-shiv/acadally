
'use client';
import React, { useState } from 'react';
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




// Component for rendering the question and handling quiz logic
const BoosterTestEnvironment = () => {
    const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
    const [showSubmitPopup, setShowSubmitPopup] = useState(false);
    const [videoUrl, setVideoUrl] = useState('');
    const [showVideoPopup, setShowVideoPopup] = useState(false);

    const [showReportPopup, setShowReportPopup] = useState(false);


    const question = {
        question: "Which of the following groups of nutrients are called 'energy giving nutrients'?",
        options: ['Carbohydrates and proteins', 'Fats and proteins', 'Carbohydrates and fats', 'Proteins and vitamins'],
        answer: 'Carbohydrates and fats'
    };

    const handleSubmitQuiz = () => {
        alert('Quiz submitted!');
    };

    const handleShowVideoClick = () => {
        const videoURL = "https://video.gumlet.io/6427d70e5d9d91ad3622f92b/6440ca19fac3f5d6b7bede74/main.mp4";
        setVideoUrl(videoURL);
        setShowVideoPopup(true);
    };

    return (
        <div className="booster-container">



            {/* ============================================================ */}
            {/* ------------------------------------------------------------ */}
            {/* ============================================================ */}




{/* 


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



            <div class="boosterGrowingContainer" data-bg="4">
                <div class="boosterGrowingContainertext">Difference between temperature and thermometers</div>
            </div>

            <div className="question-section">
                <div className="question-box">
                    <p className="boosterQuestion">{question.question}</p>
                    <div className="options">
                        {question.options.map((option, index) => (
                            <div
                                key={index}
                                className={`option-card ${selectedOptionIndex === index ? 'selected' : ''}`}
                                onClick={() => setSelectedOptionIndex(index)}
                            >
                                <span className="option-label-box">{String.fromCharCode(65 + index)}</span>
                                <span className="option-text">{option}</span>
                            </div>
                        ))}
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
                                kl;lksdglkahglkjhfdsg;shdfgsd
                            </p>
                        </div>
                    </div>
                </div>

                <div className="button-section" style={{ marginTop: "40px" }}>
                    <div></div>
                    <button className="btn-rgt" style={{ width: '180px', height: '50PX' }} onClick={() => setShowSubmitPopup(true)}>
                        Submit
                    </button>
                </div>
            </div>

            {showSubmitPopup && (
                <div className="popup-overlay">
                    <div className="quiz-popup-box">
                        <h3>Quit Quiz?</h3>
                        <p>Are you sure you want to quit this quiz?</p>
                        <div className="quiz-popup-btn" style={{gap:'15px'}}>
                            <button onClick={() => setShowSubmitPopup(false)} className="btn-lft" style={{width:'170px'}}>Cancel</button>
                            <button onClick={handleSubmitQuiz} className="btn-rgt" style={{width:'170px'}}>Yes</button>
                        </div>
                    </div>
                </div>
            )}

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
                        <h3 style={{ width:'60%' , margin:'0 auto' }}>What is the issue in this question?</h3>
                        <p style={{ fontSize: '18', fontWeight:'700', textAlign: 'left' , marginTop:'20px' }} >Select Issue Type</p>
                        <div className="report-issue-options boosterCheckbox">
                            <label ><input type="checkbox" /> This question seems incorrect</label>
                            <label><input type="checkbox" /> This question is unclear</label>
                            <label><input type="checkbox" /> There is no correct option</label>
                            <label><input type="checkbox" /> I can't see the image</label>
                            <label><input type="checkbox" /> There is a mistake in the image</label>
                            <label><input type="checkbox" /> There is some tech issue</label>
                        </div>
                        <div style={{ marginTop: '10px', textAlign: 'left' }}>
                            <p>Describe the issue:</p>
                            <textarea placeholder="Type here" rows="4" className="booster-report-textarea"></textarea>
                        </div>
                        <div className="quiz-popup-btn" style={{gap:'15px'}}>
                            <button onClick={() => setShowReportPopup(false)} className="btn-lft"  style={{width:'100%'}}>Cancel</button>
                            <button onClick={() => setShowReportPopup(false)} className="btn-rgt"  style={{width:'100%'}}>Submit Issue</button>
                        </div>
                    </div>
                </div>
            )}



 */}



            {/* ============================================================ */}
            {/* ------------------------------------------------------------ */}
            {/* ============================================================ */}



{/* 


            <div className="booster-card-cont-main">
                <div className="proficiency-status">Yay! <span style={{ display: 'block' }}>
                    You've become proficient in the topic “Comparison of large numbers”.  Time to achieve mastery!
                </span></div>

                <div className="booster-progress-container">

                    <div className="booster-progress-stage">
                        <Image src={BostPlant} alt="Development" />
                        <p>Development</p>
                    </div>
                    <div className="booster-progress-arrow">
                        <Image src={BostArrow} alt="Arrow" />
                    </div>
                    <div className="booster-progress-stage">
                        <Image src={BostTree} alt="Proficient" />
                        <p>Proficient</p>
                    </div>
                </div>
            </div>
            <div className="btn-container">
                <button className="btn-lft">Go to Journey</button>
                <button className="btn-rgt">Boost</button>
            </div>

 */}



            {/* ============================================================ */}
            {/* ------------------------------------------------------------ */}
            {/* ============================================================ */}
{/* 


            <div className="booster-card-cont-main">
                <div className="proficiency-status"> Yay!  <span style={{ display: 'block' }}>
                You are proficient in the topic “Comparison of large numbers”. Time to achieve mastery!
                </span></div>

                <div className="booster-progress-container" style={{ margin: '0px' }}>
                    <div>
                        <Image src={BoosterTree} alt="Development" width={250} height={250}/>
                    </div>
                </div>
            </div>
            <div className="btn-container">
                <button className="btn-lft">Go to Journey</button>
                <button className="btn-rgt">Boost</button>
            </div>

 */}




            {/* ============================================================ */}
            {/* ------------------------------------------------------------ */}
            {/* ============================================================ */}


{/*             
                <div className="booster-card-cont-main">
                    <div className="proficiency-status"> Awesome! <span style={{ display: 'block' }}>
                        You’ve mastered the topic ‘Comparison of Large Numbers’ like a pro!
                    </span></div>

                    <div className="booster-progress-container" style={{ margin: '0px' }}>
                        <div>
                            <Image src={BoosterTreeApple} alt="Development" width={250} height={250} />
                        </div>
                    </div>
                </div>
                <div className="btn-container">
                    <button className="btn-lft">Go to Journey</button>
                    <button className="btn-rgt">Boost</button>
                </div>

            */}


        </div>
    );
};

export default BoosterTestEnvironment;
