'use client';
import Link from 'next/link';
import Image from 'next/image';
import React from 'react';

import OngoingMaths from '../../../../public/images/studentimg/OngoingMaths.svg';
import PendingMaths from '../../../../public/images/studentimg/PendingMaths.svg';
import ProgressTree from '../../../../public/images/studentimg/ProgressTree.svg';
import ProgressPlant from '../../../../public/images/studentimg/ProgressPlant.svg';


const Progress = () => {
    return (
        <div className="progress-container">
            <h2 className="progresstitle">All Chapters (8)</h2>
            <div className="chapterList">
                {chapters.map((chapter, index) => (
                    <Link href={"progresschapter"} key={index} style={{ textDecoration: 'none' }}>
                        <div className="chapterCard">
                            <div className="chapterInfo">
                                {/* Use PreviousMaths icon for both Ongoing and Previous statuses */}
                                {(chapter.status === 'Ongoing' || chapter.status === 'Previous') && (
                                    <div className="progress-p-icon previous-icon">
                                        <Image src={OngoingMaths} alt="Ongoing-Previous Icon" className="avatar" />
                                    </div>
                                )}

                                {chapter.status === 'Pending' && (
                                    <div className="progress-p-icon pending-icon">
                                        <Image src={PendingMaths} alt="Pending Icon" className="avatar" />
                                    </div>
                                )}

                                <div style={{display:'flex', flexDirection:'column', gap:'5px'}}>
                                    <span className="chapterTitle">{chapter.name}</span>
                                    {chapter.status !== 'Pending' && (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <p className="quizInfo">{chapter.quizzes} Quizzes Attempted </p>

                                            <div className={
                                                chapter.status === "Ongoing"
                                                    ? "statusOngoing"
                                                    : chapter.status === "Previous"
                                                        ? "statusOngoing"
                                                        : "statusPending"
                                            }>
                                                {chapter.status} Chapter
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                            {/* Add ProgressTree image for ongoing chapters */}
                            {chapter.status === 'Ongoing' && (
                                <Image src={ProgressTree} alt="Progress Tree" className="progress-tree" />
                            )}
                            {/* Add ProgressPlant image for previous chapters */}
                            {chapter.status === 'Previous' && (
                                <Image src={ProgressPlant} alt="Progress Plant" className="progress-plant" />
                            )}
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

const chapters = [
    { name: "Playing with Numbers", quizzes: "5/9", status: "Ongoing" },
    { name: "Playing with Numbers", quizzes: "5/9", status: "Previous" },
    { name: "Whole Numbers", quizzes: "3/3", status: "Previous" },
    { name: "Knowing Our Numbers", quizzes: "5/9", status: "Previous" },
    { name: "Integers", quizzes: "5/9", status: "Previous" },
    { name: "Visualising Solid Shapes", quizzes: "5/9", status: "Ongoing" },
    { name: "Understanding Elementary Shapes", quizzes: "0/0", status: "Pending" },
    { name: "Fractions and Decimals", quizzes: "0/0", status: "Pending" },
    { name: "Basic Geometrical Shapes", quizzes: "0/0", status: "Pending" },
];

export default Progress;