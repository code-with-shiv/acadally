`use client`;
import React, { useState } from 'react';
import Image from 'next/image';
import { FiArrowLeft } from 'react-icons/fi';
import Link from 'next/link';
import ProficientIcon from '../../../../public/images/studentimg/ProficientIcon.svg';
import BeginnerIcon from '../../../../public/images/studentimg/BeginnerIcon.svg';
import DevelopingIcon from '../../../../public/images/studentimg/DevelopingIcon.svg';
import { IoChevronDownOutline, IoChevronUpOutline } from "react-icons/io5";


const ProgressChapter = () => {
    // State to manage the active tab (readiness or performance)
    const [activeTab, setActiveTab] = useState('readiness');
    const [expandedIndexes, setExpandedIndexes] = useState([]);

    // Dummy data for Chapter Readiness and Chapter Performance
    const readinessData = [
        "Classification of triangles (isosceles and scalene) based on angles",
        "Two Types of Diseases - Communicable and Non-Communicable Diseases",
        "Classification of triangles (isosceles and scalene) based on angles",
        "Two Types of Diseases - Communicable and Non-Communicable Diseases",
        "Classification of triangles (isosceles and scalene) based on angles",
        "Two Types of Diseases - Communicable and Non-Communicable Diseases",
        "Classification of triangles (isosceles and scalene) based on angles",
        "Two Types of Diseases - Communicable and Non-Communicable Diseases",
        "Classification of triangles (isosceles and scalene) based on angles",
        "Two Types of Diseases - Communicable and Non-Communicable Diseases",
    ];

    const performanceData = [
        {
            title: "Classification of triangles (based on sides)",
            details: [
                "Definition of an equilateral triangle",
                "Definition of an isosceles triangle"
            ],
            buttons: []
        },
        {
            title: "Measuring line segments",
            details: [
                "Definition of an equilateral triangle",
                "Definition of an isosceles triangle"
            ],
            buttons: ["Attempt Quest"]
        },
        {
            title: "Classification of triangles (based on sides)",
            details: [
                "Definition of an equilateral triangle",
                "Definition of an isosceles triangle"
            ],
            buttons: ["Attempt Booster", "Review Questions"]
        },
        {
            title: "Classification of triangles (isosceles and scalene) based on angles",
            details: [
                "Definition of an equilateral triangle",
                "Definition of an isosceles triangle"
            ],
            buttons: ["Practice", "Review Questions"]
        }
    ];

    // Function to toggle the expand/collapse state for items
    const toggleExpand = (index) => {
        if (expandedIndexes.includes(index)) {
            setExpandedIndexes(expandedIndexes.filter((i) => i !== index));
        } else {
            setExpandedIndexes([...expandedIndexes, index]);
        }
    };

    return (
        <div className="progress-chapter-container">
            {/* Header Section */}
            <div className="progressheader">
                <Link href="/studentweb/progress" style={{ display: 'flex' }}>
                    <FiArrowLeft className="back-icon" />
                </Link>
                <h2>Understanding Elementary Shapes</h2>
            </div>

            {/* Tabs for Chapter Readiness and Performance */}
            <div className="tabs">
                <div className='swift-tab'>
                    <button
                        className={`tab ${activeTab === 'readiness' ? 'active' : ''}`}
                        onClick={() => setActiveTab('readiness')}
                    >
                        Chapter Readiness
                    </button>
                    <button
                        className={`tab ${activeTab === 'performance' ? 'active' : ''}`}
                        onClick={() => setActiveTab('performance')}
                    >
                        Chapter Performance
                    </button>
                </div>
            </div>

            {/* Content Section */}
            <div className="content">
                {activeTab === 'readiness' && (
                    <div className="readiness-content">
                        {readinessData.map((item, index) => (
                            <div key={index} className="chapter-item">
                                <div className="chapter-icon">
                                    <Image src={ProficientIcon} alt="Chapter Icon" width={25} height={25} />
                                    {/* <Image src={BeginnerIcon} alt="Chapter Icon" width={25} height={25} /> */}
                                    {/* <Image src={DevelopingIcon} alt="Chapter Icon" width={25} height={25} /> */}
                                </div>
                                <span className="chapter-text">{item}</span>
                            </div>
                        ))}
                    </div>
                )}


                {activeTab === 'performance' && (
                    <div className="performance-content">
                        {performanceData.map((item, index) => (
                            <div key={index} className={`chapter-item ${expandedIndexes.includes(index) ? 'expanded' : ''}`} style={{ flexDirection: 'column', alignItems: 'start' }}>
                                <div className="chapter-header" onClick={() => toggleExpand(index)}>
                                    <div className="updown-icon">
                                        {expandedIndexes.includes(index) ? <IoChevronUpOutline size={25} /> : <IoChevronDownOutline size={25} />}
                                    </div>
                                    <span className="chapter-text">{item.title}</span>
                                </div>
                                {expandedIndexes.includes(index) && (
                                    <div style={{width:'100%'}} >
                                        {item.details.length > 0 && (
                                            <div className="chapter-details">
                                                {item.details.map((detail, idx) => (
                                                    <div key={idx} className="detail-item">
                                                        <div className="chapter-icon">
                                                            <Image src={BeginnerIcon} alt="Chapter Icon" width={25} height={25} />
                                                        </div>
                                                        <span className="detail-text">{detail}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                    </div>
                                )}

                                {item.buttons.length > 0 && (
                                    <div className="chapter-actions">
                                        {item.buttons.map((buttonText, btnIdx) => (
                                            <button key={btnIdx} className={`action-btn ${buttonText.toLowerCase().replace(/\s/g, '-')}`}>{buttonText}</button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProgressChapter;
