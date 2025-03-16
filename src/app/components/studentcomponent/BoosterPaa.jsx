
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
const BoosterPaa = () => {
    const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
    const [showSubmitPopup, setShowSubmitPopup] = useState(false);
    const [videoUrl, setVideoUrl] = useState('');
    const [showVideoPopup, setShowVideoPopup] = useState(false);

    const [showReportPopup, setShowReportPopup] = useState(false);

    return (
        <div className="booster-container">
            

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
export default BoosterPaa;

