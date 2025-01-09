'use client';
import React, { useState } from 'react';
import Image from 'next/image';

import backArrowImg from '../../../../public/images/studentimg/left.svg';
import mainImg from '../../../../public/images/studentimg/Main-img.svg';
import popupImg from '../../../../public/images/studentimg/popup-img.svg';
import { useRouter } from 'next/navigation';

const AchievementsPage = ({ subjectData }) => {
    const router = useRouter();
    const [showModal, setShowModal] = useState(false);

    const handleShowModal = () => {
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
    };

    const handleback = () => {
        router.back();
    };
    return (
        <div className="achievements-container">
            <div className="achievements-back-arrow">
                <span style={{cursor: 'pointer'}}>
                    <Image src={backArrowImg} alt="Back" onClick={handleback}/>
                </span>
                <h4>You’ve collected this badge in:</h4>
            </div>

            <div className="achievements-content">
                {/* Badge List Section */}
                <div className="achievements-badge-list-container">
                    {subjectData && subjectData.badge_data && subjectData.badge_data.medals.map((badge, index) => (
                        <div key={index} className="achievements-badge-item">
                            <span>
                                <Image src={badge.icon} alt={badge.chapter_name} className="achievements-badge-image" width={50} height={50} />
                            </span>
                            <div className="achievements-badge-content">
                                <h5 className="achievements-badge-title">{badge.chapter_name}</h5>
                                <p className="achievements-badge-date">{badge.time}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Profile Right Image Section */}
                <div className="achievements-profile-right-container">
                    {subjectData && subjectData.badge_data && subjectData.badge_data.head.length > 0 && (
                        <>
                            <div className="achievements-profile-background-1">
                                <div 
                                    className="achievements-profile-background-2"
                                    onClick={handleShowModal} // Show modal on click
                                >
                                    <Image src={subjectData.badge_data.head[0].icon} width={80} height={80} alt="Achievement Image" className="achievements-inner-image" />
                                </div>
                            </div>
                            <div className="achievements-badge-info">
                                <h3 className="achievements-badge-name">{subjectData.badge_data.head[0].name}</h3>
                                <p className="achievements-badge-description">
                                    {subjectData.badge_data.head[0].info}
                                </p>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Modal Popup */}
            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="modal-body">
                            <h2>Congratulations!</h2>
                            <p>You have earned a new badge!</p>
                            <Image src={popupImg} alt="Badge Popup" className="popup-img" />
                            <h3 className="modal-badge-title">{subjectData.badge_data.head[0].name}</h3>
                            <p className="modal-badge-description">
                                Yay! You have completed all the quizzes of {subjectData.badge_data.medals[0].chapter_name} .
                            </p>
                            <button className="claim-btn" onClick={handleCloseModal}>Claim</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AchievementsPage;
