'use client';
import '../../../../public/style/teacher.css';
import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import {useRouter } from "next/navigation";
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import Issue from '../../../../public/images/teacher/Issue.svg';
import Left from '../../../../public/images/teacher/left.svg';
import ReportVector from '../../../../public/images/teacher/ReportVector.svg';
import DownloadPopup from '../../../../public/images/teacher/downloadPopupIcon.svg';


const RevisionReport = () => {



   const chaptersData = [
        {
            title: 'Algebraic Expressions',
            accuracy: 25,
            conceptsPerformingWell: [
                'Basic variable variation',
                'Simple equation solving',
            ],
            conceptsNeedingImprovement: [
                'Basic variable variation',
                'Simple equation solving',
            ],
            studentsPerformingWell: Array(12).fill('Jenny Wilson'),
            studentsNeedingImprovement: Array(12).fill('Jenny Wilson'),
        },
        {
            title: 'Algebraic Expressions',
            accuracy: 25,
            conceptsPerformingWell: [
                'Basic variable variation',
                'Simple equation solving',
            ],
            conceptsNeedingImprovement: [
                'Basic variable variation',
                'Simple equation solving',
            ],
            studentsPerformingWell: Array(12).fill('Jenny Wilson'),
            studentsNeedingImprovement: Array(12).fill('Jenny Wilson'),
        },
        {
            title: 'Algebraic Expressions',
            accuracy: 25,
            conceptsPerformingWell: [
                'Basic variable variation',
                'Simple equation solving',
            ],
            conceptsNeedingImprovement: [
                'Basic variable variation',
                'Simple equation solving',
            ],
            studentsPerformingWell: Array(12).fill('Jenny Wilson'),
            studentsNeedingImprovement: Array(12).fill('Jenny Wilson'),
        },
        // Add more chapters if needed
    ];


    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);

    const handleGoBack = () => {
        // setIsLoader(true);
        router.back();
    };

    return (
        <div className="class-overview-container">
            
            <div className="class-overview-header">
                <div className="classheading">
                    <span onClick={handleGoBack} style={{ cursor: 'pointer' }}>
                        <Image src={Left} alt="Back Icon" width={20} height={20} />
                    </span>
                    <h2> Reports</h2>
                </div>
                <div className='dfa' style={{ gap: '10px' }}>
                    <div className="dropdown-container">
                        {/* <ClassDropdown onClassChange={handleClassSelect} /> */}
                    </div>
                </div>
            </div>


            <div className="reportpercent-main-container">
                <div className="reportpercent-two-container">
                    <div className="reportpercentbg2"
                    style={{cursor:'pointer'}} >
                        <div className='metric-title-container'>
                            <span className='metric-title'>Completion</span>
                            <div className="tch_repo_tooltip-container">
                                <Image src={Issue} alt="Issue" width={20} height={20} />
                                <div className="tch_repo_tooltip">
                                    <h3>Completion</h3>
                                    <p>% of units completed out of total assigned units</p>
                                </div>
                            </div>
                        </div>
                        <div className='dfjs reportmainpercent'>
                                <p style={{ color: "#3EA8FF" }}>60% </p>
                                <div style={{ width: 50 }}>
                                    <CircularProgressbar
                                        value={60}
                                        strokeWidth={25}
                                        styles={buildStyles({ 
                                        pathColor: `#3EA8FF`, 
                                        textColor: '#3EA8FF', 
                                        trailColor: '#DAE1E8' 
                                        })}
                                    />
                                </div>
                            </div>
                    </div>

                    <div className="reportpercentbg3" 
                        style={{ cursor: 'pointer' }}>
                        <div className='metric-title-container'>
                            <span className='metric-title'>Accuracy</span>
                            <div className="tch_repo_tooltip-container">
                                <Image src={Issue} alt="Issue" width={20} height={20} />
                                <div className="tch_repo_tooltip">
                                    <h3>Accuracy</h3>
                                    <p>% of correct attempts out of total attempts in it</p>
                                </div>
                            </div>
                        </div>

                        <div className='dfjs reportmainpercent'>
                            <p style={{ color: '#1C4CC3' }}>88% </p>
                            <Image src={ReportVector} alt="ReportVector" width={50} height={50} />
                        </div>
                    </div>            
                </div>

                <div className="reportpercentbg1" 
                style={{cursor:'pointer'}} >
                    <div className='metric-title-container'>
                        <span className='metric-title'>Overall Proficiency Level</span>
                        
                    </div>
        
                </div>

            </div>


            <div className='report-filters-tabs'>
                <h3 className='triangle-popup-heading'>Chapters </h3>
                <button className="modal-yes-button" style={{width:'170px'}} >Download</button>
            </div>


            {/* Chapters  */}
            <div className="revision-items" style={{ marginTop: 24 }}>
                {chaptersData.map((chapter, idx) => (
                    
                    
                    
                    <div key={idx} class="revision-item">
                        <div className="revision-item-left">
                            <Image src={ReportVector} className="icon-container" alt="Assignment Icon" width={20} height={20} />
                            <div className="revision-details">
                                <h3>{chapter.title}</h3>
                                <p>Accuracy <span>{chapter.accuracy}%</span></p>
                            </div>
                        </div>

                        
                        {/* Concepts performing well */}
                        <div style={{ marginTop: 24, background: '#F8FBF5', borderRadius: 8, padding: 16 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, color: '#7CB342', fontSize: 16 }}>
                                <span style={{ display: 'inline-block', width: 20, height: 20, background: '#E6F4EA', borderRadius: '50%', textAlign: 'center', lineHeight: '20px' }}>🌱</span>
                                Concepts performing well
                            </div>
                            <div style={{ display: 'flex', gap: 32, marginTop: 8 }}>
                                <ul style={{ flex: 1, color: '#4CAF50', fontWeight: 500 }}>
                                    {chapter.conceptsPerformingWell.map((c, i) => (
                                        <li key={i}>{c}</li>
                                    ))}
                                </ul>
                                <ul style={{ flex: 1, color: '#4CAF50', fontWeight: 500 }}>
                                    {chapter.conceptsPerformingWell.map((c, i) => (
                                        <li key={i}>{c}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        {/* Concepts needing improvement */}
                        <div style={{ marginTop: 16, background: '#FFF6F6', borderRadius: 8, padding: 16 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, color: '#E53935', fontSize: 16 }}>
                                <span style={{ display: 'inline-block', width: 20, height: 20, background: '#FDEAEA', borderRadius: '50%', textAlign: 'center', lineHeight: '20px' }}>🚩</span>
                                Concepts needing improvement
                            </div>
                            <div style={{ display: 'flex', gap: 32, marginTop: 8 }}>
                                <ul style={{ flex: 1, color: '#E53935', fontWeight: 500 }}>
                                    {chapter.conceptsNeedingImprovement.map((c, i) => (
                                        <li key={i}>{c}</li>
                                    ))}
                                </ul>
                                <ul style={{ flex: 1, color: '#E53935', fontWeight: 500 }}>
                                    {chapter.conceptsNeedingImprovement.map((c, i) => (
                                        <li key={i}>{c}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        {/* Students performing well */}
                        <div style={{ marginTop: 16, background: '#F8FBF5', borderRadius: 8, padding: 16 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, color: '#7CB342', fontSize: 16 }}>
                                <span style={{ display: 'inline-block', width: 20, height: 20, background: '#E6F4EA', borderRadius: '50%', textAlign: 'center', lineHeight: '20px' }}>🌱</span>
                                Students performing well
                            </div>
                            <div style={{ marginTop: 8 }}>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 }}>
                                    {chapter.studentsPerformingWell.map((student, i) => (
                                        <div key={i} style={{ background: '#E6F4EA', color: '#388E3C', borderRadius: 4, padding: 8, textAlign: 'center', fontWeight: 500 }}>{student}</div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        {/* Students needing improvement */}
                        <div style={{ marginTop: 16, background: '#FFF6F6', borderRadius: 8, padding: 16 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, color: '#E53935', fontSize: 16 }}>
                                <span style={{ display: 'inline-block', width: 20, height: 20, background: '#FDEAEA', borderRadius: '50%', textAlign: 'center', lineHeight: '20px' }}>🚩</span>
                                Students needing improvement
                            </div>
                            <div style={{ marginTop: 8 }}>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 }}>
                                    {chapter.studentsNeedingImprovement.map((student, i) => (
                                        <div key={i} style={{ background: '#FDEAEA', color: '#E53935', borderRadius: 4, padding: 8, textAlign: 'center', fontWeight: 500 }}>{student}</div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default RevisionReport;
