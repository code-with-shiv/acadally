
'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiArrowLeft } from 'react-icons/fi';
import { RxCross1 } from "react-icons/rx";
import VideoCamera from '../../../../public/images/studentimg/VideoCamera.svg';
import HexagonCheck from '../../../../public/images/studentimg/HexagonCheck.svg';
import SmallArrow from '../../../../public/images/studentimg/SmallArrow.svg';
import BigArrow from '../../../../public/images/studentimg/BigArrow.svg';
import VeryBigArrow from '../../../../public/images/studentimg/VeryBigArrow.svg';
import BoosterTree from '../../../../public/images/studentimg/BoosterTree.png';
import BoosterTreeApple from '../../../../public/images/studentimg/BoosterTreeApple.png';
import BoosterUpArrow from '../../../../public/images/studentimg/BoosterUpArrow.svg';
import BoosterUpBigArrow from '../../../../public/images/studentimg/BoosterUpBigArrow.svg';



// Component for rendering the question and handling quiz logic
const BoosterRemedial = () => {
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

            <div class="boosterGrowingContainer" data-bg="2">
                <div className="boosterGrowingContainertext">Difference between temperature and thermometers</div>
            </div>





            <div className="booster-card-main">


                {/* 

                <div className="question-onefeedback">

                    <div className=" d-flex feedback-needscard1">
                        <div className="flexarrow">
                            <Image src={SmallArrow} alt="Coin Icon" />
                        </div>
                        <div className="booster-feedback-topcard2">
                            <div className="dfac1">
                                <button className="needspractice"> Needs Practice</button>
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div>

                    <div className=" d-flex feedback-needscard1">
                         <div className="flexarrow" style={{top:'-235px'}}>
                            <Image src={BigArrow} alt="Coin Icon" />
                        </div>
                        <div className="booster-feedback-topcard2">
                            <div className="dfac1">
                                <button className="needspractice"> Needs Practice</button>
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div>

                    <div className=" d-flex feedback-needscard1">
                         <div className="flexarrow" style={{top:'-235px'}}>
                            <Image src={BigArrow} alt="Coin Icon" />
                        </div>

                        <div className="booster-feedback-topcard2">
                            <div className="dfac1">
                                <button className="needspractice"> Needs Practice</button>
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div>
                </div>


 */}



                <div className="question-onefeedback" style={{ position: 'relative', top: '20px' }}>

                    <div className=" d-flex feedback-needscard1">
                        <div className="flexarrow" >
                            <Image src={SmallArrow} alt="Coin Icon" />
                        </div>
                        <div className="booster-feedback-topcard2">
                            <div className="dfac1">
                                <button className="proficient">Proficient</button>
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div>

                    <div className=" d-flex feedback-needscard1">
                        <div className="flexarrow" style={{ top: '-20px', left: '30px' }}>
                            <Image src={BoosterUpArrow} alt="Coin Icon" />
                        </div>

                        <div className="booster-feedback-topcard3">
                            <div className="dfac1">
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>

                    </div>

                    <div className="d-flex feedback-needscard1">
                        <div className="flexarrow" style={{ top: '-20px', left: '30px' }}>
                            <Image src={BoosterUpArrow} alt="Coin Icon" />
                        </div>

                        <div className="booster-feedback-topcard4">
                            <div className="dfac1">
                                <button className="needspractice"> Needs Practice</button>
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div>

                    {/* ================================================ */}
                    {/* ------------------------------------------------ */}
                    {/* ================================================ */}

                    <div className="d-flex feedback-needscard1">
                        <div className="flexarrow" style={{ top: '-330px' }}>
                            <Image src={VeryBigArrow} alt="Coin Icon" />
                        </div>
                        <div className="booster-feedback-topcard2">
                            <div className="dfac1">
                                <button className="needspractice"> Needs Practice</button>
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div>

                    {/* ---------------------- */}

                    <div className=" d-flex feedback-needscard1">
                        <div className="flexarrow" style={{ top: '-20px', left: '30px' }}>
                            <Image src={BoosterUpArrow} alt="Coin Icon" />
                        </div>
                        <div className="booster-feedback-topcard3">
                            <div className="dfac1">
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div>

                    {/* ---------------------- */}

                    {/* <div className="d-flex feedback-needscard1">
                        <div className="flexarrow" style={{ top: '-20px', left: '30px' }}>
                            <Image src={BoosterUpArrow} alt="Coin Icon" />
                        </div>
                        <div className="booster-feedback-topcard4">
                            <div className="dfac1">
                                <button className="needspractice"> Needs Practice</button>
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div> */}
                    <div className=" d-flex feedback-needscard1">
                        <div className="flexarrow" style={{ top: '-170px', left: '30px' }}>
                            <Image src={BoosterUpBigArrow} alt="Coin Icon" />
                        </div>
                        <div className="booster-feedback-topcard3">
                            <div className="dfac1">
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div>


                    {/* ================================================ */}
                    {/* ------------------------------------------------ */}
                    {/* ================================================ */}

                    <div className="d-flex feedback-needscard1">
                        <div className="flexarrow" style={{ top: '-330px' }}>
                            <Image src={VeryBigArrow} alt="Coin Icon" />
                        </div>
                        <div className="booster-feedback-topcard2">
                            <div className="dfac1">
                                <button className="needspractice"> Needs Practice</button>
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div>
                    {/* ---------------------- */}
                    <div className=" d-flex feedback-needscard1">
                        <div className="flexarrow" style={{ top: '-20px', left: '30px' }}>
                            <Image src={BoosterUpArrow} alt="Coin Icon" />
                        </div>

                        <div className="booster-feedback-topcard3">
                            <div className="dfac1">
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>

                    </div>

                    {/* ---------------------- */}
                    <div className="d-flex feedback-needscard1">
                        <div className="flexarrow" style={{ top: '-20px', left: '30px' }}>
                            <Image src={BoosterUpArrow} alt="Coin Icon" />
                        </div>
                        <div className="booster-feedback-topcard4">
                            <div className="dfac1">
                                <button className="needspractice"> Needs Practice</button>
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div>




                    <div className="d-flex feedback-needscard1">
                        <div className="flexarrow" style={{ top: '-20px', left: '30px' }}>
                            <Image src={BoosterUpArrow} alt="Coin Icon" />
                        </div>
                        <div className="booster-feedback-topcard5">
                            <div className="dfac1">
                                <button className="needspractice"> Needs Practice</button>
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div>


                    
                </div>
            </div>


            <div className="btn-container" style={{ marginTop: '50px' }}>
                <button className="btn-lft">Go to Journey</button>
                <button className="btn-rgt">Boost</button>
            </div>


        </div >
    );
};

export default BoosterRemedial