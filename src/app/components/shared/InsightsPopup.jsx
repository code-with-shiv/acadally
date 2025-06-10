'use client';
import React from 'react';
import Image from 'next/image';
import { RxCross2 } from 'react-icons/rx';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import ComplitionPopupBook from '../../../../public/images/studentimg/ComplitionPopupBook.svg';

const InsightsPopup = ({ isOpen, onClose, data }) => {
    if (!isOpen || !data) return null;

    const renderGrowthSummary = (item) => {
        const { children } = item;
        return (
            <div className="growth-summary" style={{ color: children.hexcode }}>
                <h4>{item.title}</h4>
                {children.profiles?.map((profile, index) => (
                    <div key={index} className="profile-summary">
                        {profile.progression ? (
                            <div className="progression-info">
                                {profile.progression.map((prog, i) => (
                                    <div key={i} className="status-change">
                                        <span>{prog.base_status} → {prog.current_status}</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="level-info">
                                <span>Base Level: {profile.base_level}</span>
                                <span>Current Level: {profile.current_level}</span>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        );
    };

    const renderConceptList = (item) => {
        const { children } = item;
        return (
            <div className="concept-list" style={{ color: children.hexcode }}>
                <h4>{item.title}</h4>
                {children.concepts?.map((concept, index) => (
                    <div key={index} className="concept-item">
                        <h5>{concept.concept_title}</h5>
                        <ul>
                            {concept.sub_concepts?.map((sub, i) => (
                                <li key={i}>{sub}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        );
    };

    const renderStudentList = (item) => {
        const { children } = item;
        return (
            <div className="student-list" style={{ color: children.hexcode }}>
                <h4>{item.title}</h4>
                <ul>
                    {children.student_names?.map((name, index) => (
                        <li key={index}>{name}</li>
                    ))}
                </ul>
            </div>
        );
    };

    const renderCompletionProgress = () => (
        <div className="progress-list" style={{ marginTop: '20px' }}>
            <div className="progress-item">
                <div className="progress-info">
                    <div>
                        <Image src={ComplitionPopupBook} alt="book" width={40} height={40} />
                    </div>
                    <p className="ReportPopupTitle" style={{ textAlign: 'left' }}>
                        Total Questions Attempted: <span style={{fontWeight:'800', color:'#6166AE'}}>{data.popup_data?.total_questions || 0}</span>
                    </p>
                </div>
                <div>
                    <div style={{ width: 40 }}>
                        <CircularProgressbar
                            strokeWidth={14}
                            value={data.popup_data?.completion_percentage || 0}
                            text={`${data.popup_data?.completion_percentage || 0}%`}
                            styles={buildStyles({
                                textSize: '24px',
                                pathColor: '#6166AE',
                                textColor: '#6166AE',
                                trailColor: '#E0E0E0',
                            })}
                        />
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="modal-overlay">
            <div className="progress-modal-content-progressbar">
                <div className="dfjs">
                    <h3>{data.label}</h3>
                    <button className="close-button" onClick={onClose}>
                        <RxCross2 />
                    </button>
                </div>
                
                {data.label === 'Completion' && renderCompletionProgress()}

                {data.popup_data?.items?.map((item, index) => (
                    <div key={index}>
                        {item.type === 'growth_summary' && renderGrowthSummary(item)}
                        {item.type === 'concept_list' && renderConceptList(item)}
                        {item.type === 'student_list' && renderStudentList(item)}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default InsightsPopup;
