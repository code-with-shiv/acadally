'use client';
import '../../../../public/style/teacher.css';
import React, { useEffect, useState, useRef, useMemo } from 'react';
import Image from 'next/image';
import { useRouter } from "next/navigation";
import { fetchRevisionTestDetails } from "../../api/teacherAPI";
import Loader from './Loader';
import { MathJax, MathJaxContext } from 'better-react-mathjax';
import CLTIcon from '../../../../public/images/teacher/CLTIcon.svg';
import RightBlueArrow from "../../../../public/images/teacher/rightBlueArrow.svg";
import Left from '../../../../public/images/teacher/left.svg';

const RevisionQuestion = () => {
    const router = useRouter();
    const [isLoader, setIsLoader] = useState(false);
    const [revisionTestData, setRevisionTestData] = useState(null);
    const [selectedFilterChapter, setSelectedFilterChapter] = useState(null);
    const [selectedDifficultyFilter, setSelectedDifficultyFilter] = useState(null);
    const [showAnswers, setShowAnswers] = useState(false);

    // Get revision_test_id from URL params
    const getRevisionTestId = () => {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get('revision_test_id');
    };

    // MathJax configuration
    const mathJaxConfig = {
        tex: {
            inlineMath: [["$", "$"], ["\\(", "\\)"]],
        },
        startup: {
            typeset: true,
        },
        options: {
            enableMenu: false,
            renderActions: {
                addMenu: [],
            }
        }
    };

    // Get chapter name by chapter_id
    const getChapterName = (chapterId) => {
        const chapter = revisionTestData?.meta?.chapter_summary?.find(ch => ch.chapter_id === chapterId);
        return chapter ? chapter.name : '';
    };

    // Filter questions based on selected chapter and difficulty
    const getFilteredQuestions = () => {
        if (!revisionTestData?.questions) return [];
        
        let filtered = revisionTestData.questions;

        // Filter by chapter if selected
        if (selectedFilterChapter) {
            filtered = filtered.filter(question => question.chapter_id === selectedFilterChapter);
        }

        // Filter by difficulty if selected
        if (selectedDifficultyFilter) {
            filtered = filtered.filter(question => question.level === selectedDifficultyFilter);
        }

        return filtered;
    };

    // Handle chapter filter click
    const handleChapterFilterClick = (chapterId) => {
        setSelectedFilterChapter(selectedFilterChapter === chapterId ? null : chapterId);
    };

    // Handle difficulty filter click
    const handleDifficultyFilterClick = (difficulty) => {
        setSelectedDifficultyFilter(selectedDifficultyFilter === difficulty ? null : difficulty);
    };

    // Fetch revision test data
    const fetchRevisionData = async () => {
        const revisionTestId = getRevisionTestId();
        if (!revisionTestId) {
            console.error('No revision test ID found');
            return;
        }

        try {
            setIsLoader(true);
            const response = await fetchRevisionTestDetails(revisionTestId);
            console.log('Revision test details:', response);
            
            if (response && response.data) {
                setRevisionTestData(response.data);
            }
        } catch (error) {
            console.error('Error fetching revision test details:', error);
        } finally {
            setIsLoader(false);
        }
    };

    // Fetch data on component mount
    useEffect(() => {
        fetchRevisionData();
    }, []);

    const handleGoBack = () => {
        router.back();
    };

    
    return (
        <MathJaxContext config={mathJaxConfig}>
            <div className="class-overview-container">
                <div className="class-overview-header">
                    <div className="classheading">
                        <button onClick={handleGoBack} style={{ cursor: 'pointer' }}>
                            <Image src={Left} alt="Back Icon" width={20} height={20} />
                        </button>
                        <h2>View Questions</h2>
                    </div>
                </div>

                {/* ================   case 4        ==================== */}
                <div className="generate-revision-content">
                    {isLoader ? (
                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '300px', width: '100%' }}>
                            <Loader />
                        </div>
                    ) : revisionTestData ? (
                        <>
                            {/* <h2 style={{marginBottom:'20px'}}>Review Questions</h2> */}
                            <div className="questions-overview">
                                <div>
                                    <h5>Questions Overview</h5>
                                    <p>{revisionTestData.meta?.total_question_count } Questions</p>
                                    <div className="question-filters">
                                        <button 
                                            className={`filter-btn-green ${selectedDifficultyFilter === 'basic' ? 'active' : ''}`} 
                                            style={{padding:'5px 10px'}}
                                            onClick={() => handleDifficultyFilterClick('basic')}
                                        >
                                            {revisionTestData.meta?.basic_questions_count || 0} Basic
                                        </button>
                                        <button 
                                            className={`filter-btn-blue ${selectedDifficultyFilter === 'advanced' ? 'active' : ''}`} 
                                            style={{padding:'5px 10px'}}
                                            onClick={() => handleDifficultyFilterClick('advanced')}
                                        >
                                            {revisionTestData.meta?.advance_questions_count || 0} Advanced
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    {revisionTestData.meta?.chapter_summary?.map((chapter, index) => (
                                        <div 
                                            key={index} 
                                            className={`overview-item ${selectedFilterChapter === chapter.chapter_id ? 'active' : ''}`}
                                            onClick={() => handleChapterFilterClick(chapter.chapter_id)}
                                            style={{ cursor: 'pointer' }}
                                        >
                                            <span>{chapter.name}</span>
                                            <span className="question-count">{chapter.chapter_question_count} Questions <Image src={RightBlueArrow} alt="Right Arrow" width={20} height={20} /></span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="dfjs" style={{marginBottom:'20px'}}>
                                {/* <h3 className="subSection-title">Question List </h3> */}
                                <div className="subSection-title">
                                    Displaying {getFilteredQuestions().length}/{revisionTestData.meta?.total_question_count }  Questions
                                </div>
                                <div className="dfa g10">
                                    <h4 
                                        className="section-title"
                                        style={{ margin: "0px", fontSize: "16px", color: "#6166AE" }}
                                    >
                                        Show Answers
                                    </h4>
                                    <label className="switch">
                                        <input 
                                            type="checkbox" 
                                            className="select-topic-checkbox" 
                                            checked={showAnswers}
                                            onChange={(e) => setShowAnswers(e.target.checked)}
                                        />
                                        <span className="slider"></span>
                                    </label>
                                </div>
                            </div>

                            <div className="questions-list">
                                {getFilteredQuestions()?.map((item, index) => (
                                    <div key={item.question_id || index} className="question-card">
                                        <div className="question-header">
                                            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                                <Image src={item.icon} alt="Assignment Icon" width={50} height={50} />
                                                <div className="revision-details" style={{gap:'0px'}}>
                                                    <h3> {getChapterName(item.chapter_id)}
                                                        <button className={`filter-btn-${item.level === 'basic' ? 'green' : 'blue'}`} style={{padding:'5px 10px' , marginLeft:'10px'}}>
                                                            {item.level === 'basic' ? 'Basic' : 'Advanced'}
                                                        </button>
                                                    </h3>
                                                    <p>Subtopic : {item.lu_name}</p>
                                                </div>
                                            </div>
                                        </div>

                                         <div className="question-summary-content">
                                            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                                            <div
                                                className="question-number"
                                                style={{
                                                fontWeight: 700,
                                                color: '#222',
                                                minWidth: 28,
                                                textAlign: 'right'
                                                }}
                                            >
                                                {index + 1}.
                                            </div>
                                        <div className="question">
                                            {item.question_text?.map((qItem, qIdx) =>
                                                qItem.type === "text" && qItem.content ? (
                                                    <MathJax
                                                        key={qIdx}
                                                        dynamic
                                                        style={{
                                                            fontSize: "18px",
                                                            fontFamily: "'Times New Roman', Times, serif",
                                                            color: "#222",
                                                        }}
                                                    >
                                                        <span dangerouslySetInnerHTML={{ __html: qItem.content }} />
                                                    </MathJax>
                                                ) : qItem.type === "image" && qItem.content ? (
                                                    <img
                                                        key={qIdx}
                                                        src={qItem.content}
                                                        alt="Question"
                                                        style={{ maxWidth: 200, marginTop: 10 }}
                                                    />
                                                ) : null
                                            )}
                                        </div>
                                        </div>
                                        </div>


                                        <div className="options-grid">
                                            {item.options?.map((optionArr, optIdx) => (
                                                <div
                                                    key={optIdx}
                                                    className={`option-item ${
                                                        showAnswers && item.correctoption === String.fromCharCode(65 + optIdx) ? "correct" : ""
                                                    }`}
                                                >
                                                    <div
                                                        style={{
                                                            display: "flex",
                                                            alignItems: "center",
                                                            gap: "10px",
                                                        }}
                                                    >
                                                        <span className="option-marker">
                                                            {String.fromCharCode(65 + optIdx)}
                                                        </span>
                                                        <span className="option-text questionOption">
                                                            {optionArr?.map((optChild, childIdx) =>
                                                                optChild.type === "text" && optChild.content ? (
                                                                    <MathJax
                                                                        key={childIdx}
                                                                        dynamic
                                                                        style={{
                                                                            fontSize: "16px",
                                                                            fontFamily: "'Times New Roman', Times, serif",
                                                                            color: "#333",
                                                                        }}
                                                                    >
                                                                        <span dangerouslySetInnerHTML={{ __html: optChild.content }} />
                                                                    </MathJax>
                                                                ) : optChild.type === "image" && optChild.content ? (
                                                                    <img
                                                                        key={childIdx}
                                                                        src={optChild.content}
                                                                        alt="Option"
                                                                        style={{ maxWidth: 200, marginTop: 10 }}
                                                                    />
                                                                ) : null
                                                            )}
                                                        </span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                            <p>No revision test data found</p>
                        </div>
                    )}
                </div>
                 <div className="generate-revision-footer">
                    <button className="modal-no-button" style={{width:'170px'}} onClick={handleGoBack}>
                        Back
                    </button>
                 </div>

                {isLoader && <Loader />}
            </div>
        </MathJaxContext>
    );
};

export default RevisionQuestion;