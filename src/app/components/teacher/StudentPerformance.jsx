
'use client';
import '../../../../public/style/teacher.css';
import React, { useEffect, useState, useMemo } from 'react';
import Select from 'react-select';
import { FiChevronDown } from 'react-icons/fi';
import Image from 'next/image';
import { useSearchParams, useRouter } from "next/navigation";
import ProgressBar from 'react-bootstrap/ProgressBar';
import 'bootstrap/dist/css/bootstrap.min.css';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import Issue from '../../../../public/images/teacher/Issue.svg';
import Left from '../../../../public/images/teacher/left.svg';
import ReportSearch from '../../../../public/images/teacher/ReportSearch.svg';
import ReportChapter from '../../../../public/images/teacher/ReportChapter.svg';
import ReportFlag from '../../../../public/images/teacher/ReportFlag.svg';
import ReportBadge from '../../../../public/images/teacher/ReportBadge.svg';
import ReportBtn from '../../../../public/images/teacher/ReportBtn.svg';
import { Modal } from "react-bootstrap";
import ReportVector from '../../../../public/images/teacher/ReportVector.svg';
import ReportGrow from '../../../../public/images/teacher/ReportGrow.svg';
import {chapter_student_performance_breakdown} from '../../api/teacherAPI';
import ReportStudent from '../../../../public/images/teacher/ReportStudent.svg';


import { RxCross2 } from "react-icons/rx";

import ReportBlurMan from '../../../../public/images/teacher/ReportBlurMan.svg';
import ReportRedMan from '../../../../public/images/teacher/ReportRedMan.svg';
const StudentPerformance = () => {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState("ongoing");
    const [selectedClass, setSelectedClass] = useState(null);
        const [showPopup, setShowPopup] = useState(false);

        const [class_id, setClassId] = useState(null);
        const [course_id, setCourseId] = useState(null);
        const [student_id, setChapterId] = useState(null);
    
        useEffect(() => {
            const searchParams = new URLSearchParams(window.location.search);
            const class_id2 = parseInt(searchParams.get('class_id'), 10);
            const course_id2 = parseInt(searchParams.get('course_id'), 10);
            const student_id2 = parseInt(searchParams.get('student_id'), 10);
    
            if (class_id2 && course_id2 && student_id2) {
                setClassId(class_id2);
                setCourseId(course_id2);
                setChapterId(student_id2);
            }
        }, []);

    const classOptions = [
        { value: 'class6A', label: 'Class 6A' },
        { value: 'class6B', label: 'Class 6B' },
        { value: 'class6C', label: 'Class 6C' },
        { value: 'class7A', label: 'Class 7A' },
        { value: 'class7B', label: 'Class 7B' },
    ];

    const assignments = [
        {
            title: "Understanding Elementary Shapes",
            assignedTopics: "4/8",
            completion: 24,
            proficiency: [32, 32, 32, 32]
        },
        {
            title: "Basic Geometry",
            assignedTopics: "5/8",
            completion: 40,
            proficiency: [20, 30, 25, 25]
        },
        {
            title: "Algebra Basics",
            assignedTopics: "6/8",
            completion: 50,
            proficiency: [35, 25, 20, 20]
        },
        {
            title: "Understanding Elementary Shapes ",
            assignedTopics: "4/8",
            completion: 24,
            proficiency: [32, 32, 32, 32]
        },
        {
            title: "Basic Geometry",
            assignedTopics: "5/8",
            completion: 40,
            proficiency: [20, 30, 25, 25]
        },
        {
            title: "Algebra Basics",
            assignedTopics: "6/8",
            completion: 50,
            proficiency: [35, 25, 20, 20]
        },
    ];

    const customStyles = {
        control: (base) => ({
            ...base,
            border: '1px solid #6166AE',
            boxShadow: '0px 2px 5px rgba(0, 0, 0, 0.1)',
            borderRadius: '8px',
            padding: '5px',
            cursor: 'pointer',
            '&:hover': {
                borderColor: '#6166AE',
            },
        }),

        valueContainer: (base) => ({
            ...base,
            padding: '5px 15px',
        }),
        placeholder: (base) => ({
            ...base,
            color: '#949494',
            fontSize: '16px',
            overflow: "hidden",
            whiteSpace: "nowrap",
            textOverflow: "ellipsis",
        }),
        singleValue: (base) => ({
            ...base,
            color: '#3B3B3B',
            fontSize: '16px',
        }),
        dropdownIndicator: (base) => ({
            ...base,
            color: '#6166AE',
        }),
        indicatorSeparator: () => ({
            display: 'none',
        }),

        option: (styles, { isSelected, isFocused }) => ({
            ...styles,
            backgroundColor: isSelected
                ? '#6166AE26'
                : isFocused
                    ? 'rgba(246, 246, 246, 1)'
                    : 'white',
            color: isSelected ? '#6166AE' : '#000',
            cursor: 'pointer',
            ':hover': {
                backgroundColor: '#6166AE26',
                color: '#6166AE',
            },
        }),

    };

    const handleDropdownChange = (selectedOption) => {
        setSelectedClass(selectedOption);
    };


    const [studentPerformance, setStudentPerformance] = useState(null);

    useEffect(() => {
    const fetchPerformanceData = async () => {
            try {
                const response = await chapter_student_performance_breakdown(class_id, course_id, student_id);
                if (response?.status === "success" && response.data) {
                    setStudentPerformance(response.data);
                }
            } catch (error) {
                console.error("Error fetching student performance:", error);
            }
        };

        fetchPerformanceData();
    }, [class_id, course_id, student_id]);



    const progressData = [
        { status: "Proficient", color: "Mastery" },
        { status: "Critical", color: "Critical" },
        { status: "Developing", color: "Developing " },
        { status: "Unattempted", color: "Unattempted" },
        { status: "Proficient", color: "Mastery" },
        { status: "Mastery", color: "Proficient" },
        { status: "Developing", color: "Developing " },
        { status: "Critical", color: "Critical" },
        { status: "Developing", color: "Developing " },
        { status: "Unattempted", color: "Unattempted" },
        { status: "Proficient", color: "Mastery" },
        { status: "Mastery", color: "Proficient" },
    ];

    return (
        <div className="class-overview-container">
            <div className="class-overview-header">
                <div className="classheading">
                    <span onClick={() => router.back()} style={{ cursor: 'pointer' }}>
                        <Image src={Left} alt="Back Icon" width={20} height={20} />
                    </span>
                    <h2>{studentPerformance?.student_name}</h2>
                </div>
            </div>

            {/* Overall Performance Cards */}
            <div className="classes-container">
                {/* Proficiency Level */}
                <div className="class-card" style={{ width: '50%' }}>
                    <div className='dfa mb20' style={{ gap: '5px' }}>
                        <span className='chapter-name'>Overall Proficiency Level</span>
                        <Image src={Issue} alt="book" width={20} height={20} />
                    </div>

                    <div style={{ width: '100%' }}>
                        <ProgressBar style={{ height: '40px', borderRadius: '10px' }}>
                            <ProgressBar now={studentPerformance?.student_proficiency_level.master * 100} style={{ backgroundColor: '#24AD60' }} label="Mastery" />
                            <ProgressBar now={studentPerformance?.student_proficiency_level.proficiency * 100} style={{ backgroundColor: '#9DCA45' }} label="Proficiency" />
                            <ProgressBar now={studentPerformance?.student_proficiency_level.developing * 100} style={{ backgroundColor: '#FFCA28' }} label="Developing" />
                            <ProgressBar now={studentPerformance?.student_proficiency_level.critical * 100} style={{ backgroundColor: '#FD6845' }} label="Critical" />
                        </ProgressBar>
                    </div>
                </div>

                {/* Completion */}
                <div className="class-card  reportpercentbg1">
                    <div className='dfa mb20' style={{ gap: '5px' }} >
                        <span className='chapter-name'>Completion</span>
                        <Image src={Issue} alt="Issue" width={20} height={20} />
                    </div>
                    <div className='dfjs reportmainpercent'>
                        <p style={{ color: "#3EA8FF" }}>{(studentPerformance?.completion * 100).toFixed(0)}% </p>
                        <div style={{ width: 40, height: 40 }}>
                            <CircularProgressbar
                                value={studentPerformance?.completion * 100}
                                strokeWidth={25}
                                styles={buildStyles({ pathColor: `#3EA8FF`, textColor: '#3EA8FF', trailColor: '#DAE1E8' })}
                            />
                        </div>
                    </div>
                </div>

                <div className="class-card reportpercentbg2" onClick={() => setShowPopup(true)}>
                    <div className='dfa mb20' style={{ gap: '5px',cursor: 'pointer' }}>
                        <span className='chapter-name' style={{ fontSize: '14px', color: '#535353' }}>Accuracy</span>
                        <Image src={Issue} alt="Issue" width={20} height={20} />
                    </div>
                    <div className='dfjs reportmainpercent'>
                        <p style={{ color: '#1C4CC3' }}>{studentPerformance?.accuracy.overall_accuracy*100}% </p>
                        <Image src={ReportVector} alt="ReportVector" width={40} height={40} />
                    </div>
                </div>

                {/* Growth */}
                <div className="class-card reportpercentbg3">
                    <div className='dfa mb20' style={{ gap: '5px' }}>
                        <span className='chapter-name'>Growth</span>
                        <Image src={Issue} alt="Issue" width={20} height={20} />
                    </div>
                    <div className='dfjs reportmainpercent'>
                        <p style={{ color: "#24AD60" }}>{studentPerformance?.growth} <span style={{ fontWeight: "400", fontSize: "11px", color: "#535353" }}>level up(s)</span></p>
                        <Image src={ReportGrow} alt="ReportGrow" width={40} height={40} />
                    </div>
                </div>
            </div>

            {/* Chapters Section */}
            <div className='dfjs mt20' style={{ marginBottom: '20px' }}>
                <h3 className='triangle-popup-heading'>Chapters ({studentPerformance?.chapters.length})</h3>
            </div>

            {/* Chapters List */}
            <div>
                {studentPerformance?.chapters.map((chapter, index) => (
                    <div key={index} className="chart-section topic-title mb20">
                        <div className="assignment" style={{ width: '30%' }}>
                            <div style={{ height: '40px', width: '50px', marginLeft: '-5px' }}>
                                <Image src={ReportChapter} alt="Chapter Icon" width={50} height={50} />
                            </div>
                            <p className="chapter-name">{chapter.chapter_name}</p>
                        </div>

                        {/* Completion */}
                        <div className='dfjs' style={{ gap: '10px', width: '13%' }}>
                            {/* <Image src={ReportFlag} alt="Issue" width={20} height={20} /> */}
                            {chapter.flag && <Image src={ReportFlag} alt="Flag" width={20} height={20} />}
                            {chapter.badge && <Image src={ReportBadge} alt="Badge" width={20} height={20} />}
                            
                            <span className="subheading">Completion</span>
                            <div style={{ width: 40, height: 40 }}>
                                <CircularProgressbar
                                    value={chapter.completion * 100}
                                    text={`${(chapter.completion * 100).toFixed(0)}%`}
                                    strokeWidth={10}
                                    styles={buildStyles({ pathColor: `#6166AE`, textColor: '#6166AE', trailColor: '#E0E0E0' })}
                                />
                            </div>
                        </div>

                        {/* Proficiency */}
                        <div style={{ width: '30%' }}>
                            <ProgressBar style={{ height: '25px', borderRadius: '5px' }}>
                                <ProgressBar now={chapter.chapter_proficiency_level.master * 100} style={{ backgroundColor: "#24AD60" }} label="Mastery" />
                                <ProgressBar now={chapter.chapter_proficiency_level.proficiency * 100} style={{ backgroundColor: "#9DCA45" }} label="Proficiency" />
                                <ProgressBar now={chapter.chapter_proficiency_level.developing * 100} style={{ backgroundColor: "#FFCA28" }} label="Developing" />
                                <ProgressBar now={chapter.chapter_proficiency_level.critical * 100} style={{ backgroundColor: "#FD6845" }} label="Critical" />
                            </ProgressBar>
                        </div>

                        <div style={{ width: '10%', marginTop: '25px' }}>
                            <button className='viewReportBtn'>
                                View Reports
                                <Image src={ReportBtn} alt="Issue" width={20} height={20} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal Popup */}
            <Modal show={showPopup} onHide={() => setShowPopup(false)} centered>
                <div className="custom-modal">

                    <div className="dfjs ">
                        <h3 className=" ">Overall Accuracy</h3>
                        <button
                            className="close-button"
                            onClick={() => setShowPopup(false)}
                        >
                            {" "}
                            <RxCross2 />{" "}
                        </button>
                    </div>

                    <div className="summary">
                        <p>Total Question Attempted <span className="highlight">{studentPerformance?.accuracy.total_questions_attempted}</span></p>
                        <p>Overall Accuracy <span className="highlight">{studentPerformance?.accuracy.overall_accuracy * 100}%</span></p>
                    </div>

                    <div className="accuracy-container">
                        <div className="accuracy-box blue">

                            <Image src={ReportBlurMan} alt='book' width={40} height={40} />
                            <div className="accuracy-text">
                                <span className="percent">{studentPerformance?.accuracy.level_1_accuracy * 100}%</span>
                                <p>Remember & Understand</p>
                            </div>
                        </div>
                        <div className="accuracy-box orange">
                            <Image src={ReportRedMan} alt='book' width={40} height={40} />
                            <div className="accuracy-text">
                                <span className="percent">{studentPerformance?.accuracy.level_2_accuracy * 100}%</span>
                                <p>Apply & Analyze</p>
                            </div>
                        </div>
                    </div>
                </div>
            </Modal> 
           
        </div>
    );
};

export default StudentPerformance;