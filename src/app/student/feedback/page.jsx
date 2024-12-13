'use client';
import '../../../../public/style/student.css';
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import '../../../../public/style/student.css';
import { RxCross1 } from "react-icons/rx";
import { FiFlag } from "react-icons/fi";
import QuizIcon from '../../../../public/images/studentimg/Quiz.svg';

import QuizCoin from '../../../../public/images/studentimg/quizcoin.svg';


import ProficientIcon from '../../../../public/images/studentimg/ProficientIcon.svg';
import BeginnerIcon from '../../../../public/images/studentimg/BeginnerIcon.svg';
import DevelopingIcon from '../../../../public/images/studentimg/DevelopingIcon.svg';



// import Coin from '../../../../public/imgs/studentimg/Coin.svg';
// import Accuracy from '../../../../public/imgs/studentimg/Accuracy.svg';
// import Time from '../../../../public/imgs/studentimg/Time.svg';
// import Correct from '../../../../public/imgs/studentimg/Correct.svg';


// Component for rendering the question and handling quiz logic
const Feedback = () => {

    if (typeof window !== 'undefined') {

   let quizfeedback = localStorage.getItem('quizfeedback');
   console.log('quizfeedback',quizfeedback);
    }
    return (
        <div className="quiz-container">

            <div className="question-section">

                <div className="feedback-head">
                    <div className='progress-head-icon'>
                        <Image src={QuizIcon} alt="Readiness" className="progress-show" />
                    </div>
                    <div className="progress-details" style={{ alignItems: 'center' }}>
                        <div className="progress-info">
                            <span style={{ color: '#FF8A00' }}>Properties of Addition of Integers</span>
                            {/* <p>Properties of Addition of Integers</p> */}
                        </div>

                    </div>
                </div>




                <div class="banner">
                    <p>You need to work on these 3 concepts for better understanding.</p>
                </div>


                <div style={{ display: 'flex', gap: '30px', marginBottom: '25px' }}>

                    <div className="feedback-top-card">
                        <div className="progress-icon">
                            <Image src={BeginnerIcon} alt="Beginner Icon" />
                        </div>
                        <div className="progress-content">
                            <span className="progress-title">Beginner</span>
                            <span className="progress-count">30</span>
                        </div>

                    </div>

                    <div className="feedback-top-card">
                        <div className="progress-icon">
                            <Image src={ProficientIcon} alt="Beginner Icon" />
                        </div>
                        <div className="progress-content" >
                            <span className="progress-title">Proficient</span>
                            <span className="progress-count">30</span>
                        </div>
                    </div>

                    <div className="feedback-top-card">
                        <div className="progress-icon">
                            <Image src={DevelopingIcon} alt="Beginner Icon" />
                        </div>
                        <div className="progress-content">
                            <span className="progress-title">Developing</span>
                            <span className="progress-count">30</span>
                        </div>
                    </div>


                </div>

















                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }} >

                    <div className="progress-card" style={{ justifyContent: 'left', gap: '15px' }}>
                        <div className="progress-icon">
                            <Image src={BeginnerIcon} alt="Beginner Icon" />
                        </div>
                        <div className="progress-content">
                            <span className="progress-title">Commutative property of addition of integers</span>
                        </div>

                    </div>

                    <div className="progress-card" style={{ justifyContent: 'left', gap: '15px' }}>
                        <div className="progress-icon">
                            <Image src={ProficientIcon} alt="Beginner Icon" />
                        </div>
                        <div className="progress-content" >
                            <span className="progress-title">Two Types of Diseases - Communicable and Non-Communicable Diseases</span>
                        </div>
                    </div>


                    <div className="progress-card" style={{ justifyContent: 'left', gap: '15px' }}>
                        <div className="progress-icon">
                            <Image src={DevelopingIcon} alt="Beginner Icon" />
                        </div>
                        <div className="progress-content">
                            <span className="progress-title">Sequence of Steps (Ingestion, Digestion, Absorption, Assimilation, Egestion) involved in obtaining nutrition in humansSequence of Steps (Ingestion, Digestion, Absorption, Assimilation, Egestion) involved in obtaining nutrition in humans</span>
                        </div>
                    </div>


                </div>


                <div className="button-section">
                    <button className="feedback-btn-lft">
                        Go to journey
                    </button>
                    <button className="feedback-btn-rgt">
                        Review my attempt
                    </button>
                </div>
            </div>

        </div>
    );
};

export default Feedback;
