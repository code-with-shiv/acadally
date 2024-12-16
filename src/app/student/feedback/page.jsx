'use client';
import '../../../../public/style/student.css';
import React, { useState, useEffect } from 'react';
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

const Feedback = () => {
    const [quizFeedback, setQuizFeedback] = useState(null);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const feedback = localStorage.getItem('quizfeedback');
            setQuizFeedback(feedback ? JSON.parse(feedback) : null);
        }
    }, []);

    // school_id=80&section_id=140&course_id=59&test_type=PE&chapter_id=319&topic_id=1106

    console.log('quizFeedback',quizFeedback);
    return (
        <div className="quiz-container">
            {quizFeedback && quizFeedback.status == 'Success' ? (
                <div className="question-section">

                    <div className="feedback-head">
                        <div className="progress-head-icon">
                            <Image src={quizFeedback.data.icon} width={50} height={50} alt="Readiness" className="progress-show" />
                        </div>
                        <div className="progress-details" style={{ alignItems: 'center' }}>
                            <div className="progress-info">
                                <span style={{ color: '#FF8A00' }}>{quizFeedback.data.title}</span>
                            </div>
                        </div>
                    </div>

                    {/* {quizFeedback.data.feedback.map((item, index) => ( */}

                    <div className="banner">
                        <p>{quizFeedback.data.feedback.feedback_msg}</p>
                    </div>

                        {/* ))} */}

                    <div style={{ display: 'flex', gap: '30px', marginBottom: '25px' }}>
                        {[
                            { icon: BeginnerIcon, title: 'Beginner', count: quizFeedback.data.feedback.beginner_count},
                            { icon: ProficientIcon, title: 'Proficient', count: quizFeedback.data.feedback.developing_count},
                            { icon: DevelopingIcon, title: 'Developing', count: quizFeedback.data.feedback.proficient_count},
                        ].map((item, index) => (
                            <div key={index} className="feedback-top-card">
                                <div className="progress-icon">
                                    <Image src={item.icon} alt={`${item.title} Icon`} />
                                </div>
                                <div className="progress-content">
                                    <span className="progress-title">{item.title}</span>
                                    <span className="progress-count">{item.count}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* [

{
    icon: BeginnerIcon,
    title: 'Commutative property of addition of integers',
},
{
    icon: ProficientIcon,
    title: 'Two Types of Diseases - Communicable and Non-Communicable Diseases',
},
{
    icon: DevelopingIcon,
    title: 'Sequence of Steps (Ingestion, Digestion, Absorption, Assimilation, Egestion) involved in obtaining nutrition in humans',
},

] */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        {quizFeedback.data.feedback.lu_list.map((item, index) => (
                            <div key={index} className="progress-card" style={{ justifyContent: 'left', gap: '15px' }}>
                                <div className="progress-icon">
                                    <Image src={item.lu_status == 'beginner' ? BeginnerIcon : item.lu_status == 'developing' ? DevelopingIcon : ProficientIcon } alt='Icon' />
                                </div>
                                <div className="progress-content">
                                    <span className="progress-title">{item.lu_name}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="button-section">
                        <button className="feedback-btn-lft">Go to journey</button>
                        <button className="feedback-btn-rgt">Review my attempt</button>
                    </div>
                </div>
            ) : (
                <p>No feedback available. Please try again later.</p>
            )}
        </div>
    );
};

export default Feedback;
