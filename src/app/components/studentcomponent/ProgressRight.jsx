`use client`;
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ProficientIcon from '../../../../public/images/studentimg/ProficientIcon.svg';
import BeginnerIcon from '../../../../public/images/studentimg/BeginnerIcon.svg';
import DevelopingIcon from '../../../../public/images/studentimg/DevelopingIcon.svg';


const ProgressRight = () => {
    return (
        <div className="progress-right">
            {/* Beginner Card */}
            <div className="progress-card">
                <div className="progress-content">
                    <span className="progress-title">Beginner</span>
                    <span className="progress-count">3</span>
                </div>
                <div className="progress-icon">
                    <Image src={BeginnerIcon} alt="Beginner Icon" />

                </div>
            </div>

            {/* Developing Card */}
            <div className="progress-card">
                <div className="progress-content">
                    <span className="progress-title">Developing</span>
                    <span className="progress-count">1</span>
                </div>
                <div className="progress-icon">
                    <Image src={DevelopingIcon} alt="Developing Icon" />
                </div>
            </div>

            {/* Proficient Card */}
            <div className="progress-card">
                <div className="progress-content">
                    <span className="progress-title">Proficient</span>
                    <span className="progress-count">3</span>
                </div>
                <div className="progress-icon">
                    <Image src={ProficientIcon} alt="Proficient Icon" />
                </div>
            </div>

            {/* Chapter Progress Card */}
            <div className="chapter-progress-card">
                <div className="chapter-content">
                    <span>Your chapter progress</span>
                    <Link href="./assignedchapter"className="journey-button"> View Journey</Link>
                </div>
                {/* <div className="chapter-illustration">
                    
                </div> */}
            </div>

        </div>
    );
};

export default ProgressRight;
