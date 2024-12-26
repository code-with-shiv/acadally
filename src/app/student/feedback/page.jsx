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
import { useRouter, useSearchParams } from 'next/navigation';
import Loader from '../../components/studentcomponent/Loader';
import popupImg from '../../../../public/images/studentimg/CoinSparc.svg';
import Coin from "../../../../public/images/studentimg/Coin.svg";
const Feedback = () => {
    const [quizFeedback, setQuizFeedback] = useState(null);

    const router = useRouter();
    const searchParams = useSearchParams();
    const [chapterId, setChapterId] = useState(0);
    const [courseId, setCourseId] = useState(0);
    const [sectionId, setSectionId] = useState(0);
    const [topicId, setTopicId] = useState(0);
    const [schoolId, setSchoolId] = useState(0);
    const [popupType, setPopupType] = useState('');
    const [isLoader, setIsLoader] = useState(false);
    const [reviewPopClaimShow, setReviewPopClaimShow] = useState(false);

    const chapterIdparam = searchParams.get('chapter_id');
    const courseIdparam = searchParams.get('course_id');
    const sectionIdparam = searchParams.get('section_id');
    const topicIdparam = searchParams.get('topic_id');
    const popupTypeparam = searchParams.get('test_type');
    const schoolIdparam = searchParams.get('school_id');

    // console.log(schoolNameParam);
    // localStorage.removeItem("quizResponses");
      useEffect(() => {
        // Set state based on query parameters
        (schoolIdparam)? setSchoolId(schoolIdparam):0;
        (chapterIdparam)? setChapterId(chapterIdparam):0;
        (courseIdparam)? setCourseId(courseIdparam):0;
        (sectionIdparam)? setSectionId(sectionIdparam):0;
        (topicIdparam)? setTopicId(topicIdparam):0;
        (popupTypeparam)? setPopupType(popupTypeparam):'';
      }, [chapterIdparam,courseIdparam,sectionIdparam,topicIdparam,popupTypeparam,schoolIdparam]); //


    useEffect(() => {
        if (typeof window !== 'undefined') {
            const feedback = localStorage.getItem('quizfeedback');
            setQuizFeedback(feedback ? JSON.parse(feedback) : null);
        }
    }, []);

    // school_id=80&section_id=140&course_id=59&test_type=PE&chapter_id=319&topic_id=1106

    console.log('quizFeedback',quizFeedback);

   const handleGoHome = () => {
    setIsLoader(true);
        router.push('/student');
    }

    const handlereview = () => {
        setIsLoader(true);
        console.log('handleReview');
        let quiz_type = popupType == "Quest" ? "PE" : popupType == "Milestone" ? "CLT" : popupType == "Readiness" ? "CRQ" : '';

        console.log('schoolId',schoolId);
        console.log('sectionId',sectionId);
        console.log('courseId',courseId);

        router.push(`/student/reviewmyattempt?school_id=${schoolId}&section_id=${sectionId}&course_id=${courseId}&test_type=${quiz_type}&chapter_id=${chapterId}&topic_id=${topicId}`);

    }

    // const reviewData = localStorage.getItem("review");
    // if(reviewData) {
    //     setReviewPopClaimShow(true);
    // }else{
    //     setReviewPopClaimShow(false);
    // }

    useEffect(() => {
        // Access localStorage only in the browser
        const reviewData = localStorage.getItem("review");
        if (reviewData) {
            setReviewPopClaimShow(true);
        } else {
            setReviewPopClaimShow(false);
        }
    }, []); 
    // console.log('reviewData',reviewData);
    const handleCloseClaimShow = () => {
        setReviewPopClaimShow(false);
        localStorage.removeItem("review");
    }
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
                        <button className="feedback-btn-lft" onClick={handleGoHome}>Go to journey</button>
                        <button className="feedback-btn-rgt" onClick={handlereview}>Review my attempt</button>
                    </div>
                </div>
            ) : (
                <p>No feedback available. Please try again later.</p>
            )}
             {isLoader ? <Loader /> : ''}

             {reviewPopClaimShow && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="modal-body">
                            <h2>Congratulations!</h2>
                            {/* <p>You have earned a new badge!</p> */}
                            <Image src={popupImg} alt="Badge Popup" className="popup-img" />
                            <h3 className="modal-badge-title">
                            <span>
                            <Image src={Coin} alt="Discovery Coins" width={25} height={25} />+
                            { localStorage.getItem("review")}
                          </span>
                            </h3>
                            <p className="modal-badge-description">
                            You’ve earned { localStorage.getItem("review")} discovery coins for reviewing your attempt.
                            </p>
                            <button className="claim-btn" onClick={handleCloseClaimShow} >Claim</button>
                            {/* onClick={handleCloseClaimShow} */}
                            {/* setReviewPopClaimShow */}
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default Feedback;
