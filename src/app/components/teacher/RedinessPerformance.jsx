'use client';
import '../../../../public/style/teacher.css';

import React, { useEffect, useState, useMemo } from 'react';
import Select from 'react-select';
import { FiChevronDown } from 'react-icons/fi';
import { FaChevronRight } from "react-icons/fa6";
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
import ReportVector from '../../../../public/images/teacher/ReportVector.svg';
import ReportGrow from '../../../../public/images/teacher/ReportGrow.svg';

import { getChapter_Crq_Performance, getChapterPerformance} from '../../api/teacherAPI';
import ClassDropdown from "./ClassDropdown";
import { set } from 'date-fns';


const RedinessPerformance = () => {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState("subtopic");
    const [selectedClass, setSelectedClass] = useState(null);
    const [performanceData, setPerformanceData] = useState(null);
    const [loading, setLoading] = useState(true);

    const [class_id, setClassId] = useState(null);
    const [course_id, setCourseId] = useState(null);
    const [chapter_id, setChapterId] = useState(null);

    useEffect(() => {
        const searchParams = new URLSearchParams(window.location.search);
        const class_id2 = parseInt(searchParams.get('class_id'), 10);
        const course_id2 = parseInt(searchParams.get('course_id'), 10);
        const chapter_id2 = parseInt(searchParams.get('chapter_id'), 10);

        if (class_id2 && course_id2 && chapter_id2) {
            setClassId(class_id2);
            setCourseId(course_id2);
            setChapterId(chapter_id2);
        }
    }, []);

    const assignments = [
        {
            title: "Area of General Quadrilaterals, trapezium and rhombus",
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


    const [selectedChapter, setSelectedChapter] = useState("readiness");
    const handleChapterSelection = (chapter) => {
        setSelectedChapter(chapter);
    };

    const handleClassSelect = (newSectionId, newCourseId, selectedOption) => {
        setClassId(newSectionId);
        setCourseId(newCourseId);
        setSelectedClass(selectedOption); 
    };


    // Fetch API based on selectedChapter state
    useEffect(() => {
        if (class_id === null || course_id === null || chapter_id === null) return;

        const fetchData = async () => {
            try {
                setLoading(true); // Set loading before fetching data
                let response;
                if (selectedChapter === "readiness") {
                    response = await getChapter_Crq_Performance(class_id, course_id, chapter_id);
                } else if (selectedChapter === "performance") {
                    response = await getChapterPerformance(class_id, course_id, chapter_id);
                }
                console.log(`API Response for ${selectedChapter}:`, response);
                setPerformanceData(response?.data || null);
            } catch (error) {
                console.error(`Error fetching ${selectedChapter} data:`, error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [class_id, course_id, chapter_id, selectedChapter]); // ✅ Added selectedChapter as a dependency


    console.log('performanceData - ', performanceData);
    
    const { chapter_name, chapter_proficiency_level, completion, accuracy, sub_topics = [], topics = [], students, non_attempted_students } = performanceData || {};
    const displayedTopics = selectedChapter === "readiness" ? sub_topics : topics;
    return (
        <div className="class-overview-container">
            <div className="class-overview-header">
                <div className="classheading" >
                    <span onClick={() => router.back()} style={{ cursor: 'pointer' }}>
                        <Image src={Left} alt="Back Icon" width={20} height={20} />
                    </span>
                    <h2>Understanding Elementary Shapes</h2>
                </div>
                <div className="dropdown-container">
                    <ClassDropdown onClassChange={handleClassSelect} />
                </div>
            </div>
            <div className="gradetab-toggle mb30" style={{ justifyContent: 'flex-start' }}>
                <div className={`chapters ${selectedChapter === "readiness" ? "active" : ""}`} onClick={() => handleChapterSelection("readiness")} >
                    Chapter Readiness
                </div>
                <div className={`chapters ${selectedChapter === "performance" ? "active" : ""}`} onClick={() => handleChapterSelection("performance")}>
                    Chapter Performance
                </div>
            </div>


            <div className="classes-container mb30">

                <div className="class-card" style={{ width: '58%' }}>
                    <div className='dfa mb20' style={{ gap: '5px' }}>
                        <span className='chapter-name' style={{ fontSize: '16px', color: '#535353' }}>Concept Proficiency Level</span>
                        <Image src={Issue} alt="book" width={20} height={20} />
                    </div>
                    <div style={{ width: '100%' }}>
                        <ProgressBar style={{ height: '40px', borderRadius: '10px' }}>
                            <ProgressBar now={chapter_proficiency_level?.proficiency * 100} style={{ backgroundColor: '#9DCA45' }} label={<span style={{ fontSize: '14px', fontWeight: '700' }}>{chapter_proficiency_level?.proficiency * 100}%</span>} />
                            <ProgressBar now={chapter_proficiency_level?.developing * 100} style={{ backgroundColor: '#FFCA28' }} label={<span style={{ fontSize: '14px', fontWeight: '700' }}>{chapter_proficiency_level?.developing * 100}%</span>} />
                            <ProgressBar now={chapter_proficiency_level?.critical * 100} style={{ backgroundColor: '#FD6845' }} label={<span style={{ fontSize: '14px', fontWeight: '700' }}>{chapter_proficiency_level?.critical * 100}%</span>} />
                        </ProgressBar>
                    </div>
                </div>

                <div className='dfjs' style={{ gap: '15px', width: '40%' }}>
                    <div className="class-card" style={{ width: '100%' }}>
                        <div className='dfa mb20' style={{ gap: '5px' }} >
                            <span className='chapter-name' style={{ fontSize: '14px', color: '#535353' }}>Completion</span>
                            <Image src={Issue} alt="Issue" width={20} height={20} />
                        </div>
                        <div className='dfjs reportmainpercent'>
                            <p style={{ color: '#3EA8FF' }}>{(completion * 100).toFixed(0)}%</p>
                            <div style={{ width: 45, height: 45 }}>

                                <CircularProgressbar value={completion * 100} strokeWidth={25} styles={buildStyles({ pathColor: '#3EA8FF' })} />
                            </div>
                        </div>
                    </div>

                    <div className="class-card" style={{ width: '100%' }}>
                        <div className='dfa mb20' style={{ gap: '5px' }}>
                            <span className='chapter-name' style={{ fontSize: '14px', color: '#535353' }}>Accuracy</span>
                            <Image src={Issue} alt="Issue" width={20} height={20} />
                        </div>
                        <div className='dfjs reportmainpercent'>
                            <p style={{ color: '#1C4CC3' }}>{((accuracy?.overall_accuracy || 0) * 100).toFixed(0)}%</p>
                            <Image src={ReportVector} alt="ReportVector" width={40} height={40} />
                        </div>
                    </div>

                    <div className="class-card" style={{ width: '100%' }}>
                        <div className='dfa mb20' style={{ gap: '5px' }}>
                            <span className='chapter-name' style={{ fontSize: '14px', color: '#535353' }}>Growth</span>
                            <Image src={Issue} alt="Issue" width={20} height={20} />
                        </div>
                        <div className='dfjs reportmainpercent'>
                            <p style={{ color: '#24AD60' }}>4  <span style={{ fontWeight: '400', fontSize: '10px', color: '#535353' }}>level up(s)</span></p>
                            <Image src={ReportGrow} alt="ReportGrow" width={40} height={40} />
                        </div>
                    </div>

                </div>
            </div>
            <div className='dfjs' style={{ marginBottom: '20px' }}>
                <div className="toggle-buttons" style={{ borderRadius: '20px' }}>
                    <button
                        onClick={() => setActiveTab("subtopic")}
                        className={`toggle-button ${activeTab === "subtopic" ? "active" : ""}`}
                        style={{ borderRadius: '20px', padding: '10px 45px' }}
                    >
                        Sub Topics ({displayedTopics?.length})
                    </button>
                    <button
                        onClick={() => setActiveTab("student")}
                        className={`toggle-button ${activeTab === "student" ? "active" : ""}`}
                        style={{ borderRadius: '20px', padding: '10px 45px' }}
                    >
                        Students ({students?.length})
                    </button>
                </div>
                <div className="chart-Legend" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <p style={{ fontSize: '12px' }}><Image src={ReportSearch} alt="Issue" width={20} height={20} /> Search </p>
                    <p style={{ fontSize: '12px' }}> <Image src={Issue} alt="Issue" width={20} height={20} />Sort by </p>
                    <button className="reportNotAttempt">Not Attempted <FaChevronRight /> </button>
                </div>
            </div>
            <div>
            {activeTab === "subtopic" ? (
            displayedTopics?.map((sub, index) => {
                const level = selectedChapter === "readiness" ? sub.subtopic_proficiency_level : sub.topic_proficiency_level;
                const name = selectedChapter === "readiness" ? sub.subtopic_name : sub.topic_name;

                      return( <div key={index} className="chart-section topic-title mb20">
                            <div className="assignment" style={{ width: '20%' }}>
                                <p className="chapter-name">{name}</p>
                            </div>
                            <div className='dfjs' style={{ gap: '10px', width: '15%' }}>

                                {sub.flag && <Image src={ReportFlag} alt="Flag" width={20} height={20} />}
                                {sub.badge && <Image src={ReportBadge} alt="Badge" width={20} height={20} />}

                                <span className="subheading" style={{ fontSize: "12px" }}>Completion</span>
                                <div style={{ width: 40, height: 40 }}>
                                    <CircularProgressbar
                                        value={sub.completion}
                                        text={`${sub.completion}%`}
                                        strokeWidth={10}
                                        styles={buildStyles({
                                            textSize: '24px',
                                            pathColor: `#6166AE`,
                                            textColor: '#6166AE',
                                            trailColor: '#E0E0E0',
                                        })}
                                    />
                                </div>
                            </div>

                            <div style={{ width: '1.5px', height: '50px', backgroundColor: '#EDEDED', margin: 'auto 10px' }}></div>

                            <div className='df' style={{ width: '40%' }}>
                                <p className="subheading" style={{ fontSize: "14px" }}>Proficiency</p>
                                <div style={{ width: '100%' }}>
                                    <ProgressBar style={{ height: '25px', borderRadius: '5px' }}>

                                        <ProgressBar now={level.proficiency * 100} style={{ backgroundColor: '#9DCA45' }} label={<span style={{ fontSize: '12px', fontWeight: '700' }}>{level.proficiency * 100}%</span>} />

                                        <ProgressBar now={level.developing * 100} style={{ backgroundColor: '#FFCA28' }} label={<span style={{ fontSize: '12px', fontWeight: '700' }}>{level.developing * 100}%</span>} />

                                        <ProgressBar now={level.critical * 100} style={{ backgroundColor: '#FD6845' }} label={<span style={{ fontSize: '12px', fontWeight: '700' }}>{level.critical * 100}%</span>} />

                                    </ProgressBar>
                                </div>
                            </div>

                            <div style={{ width: '10%', marginTop: '25px' }}>
                                <button className='viewReportBtn'>
                                    View Details
                                    <Image src={ReportBtn} alt="Issue" width={20} height={20} />
                                </button>
                            </div>
                        </div>
                        );
                    })
                ) : (
                    students.map((student, index) => (
                        <div key={index} className="chart-section topic-title mb20">
                            <div className="assignment" style={{ width: '20%' }}>
                                <p className="chapter-name">{student.student_name}</p>
                            </div>
                            <div className='dfjs' style={{ gap: '10px', width: '15%' }}>
                                {student.flag && <Image src={ReportFlag} alt="Flag" width={20} height={20} />}
                                {student.badge && <Image src={ReportBadge} alt="Badge" width={20} height={20} />}
                                <span className="subheading" style={{ fontSize: "12px" }}>Completion</span>
                                <div style={{ width: 40, height: 40 }}>
                                    <CircularProgressbar
                                        value={student.completion}
                                        text={`${student.completion}%`}
                                        strokeWidth={10}
                                        styles={buildStyles({
                                            textSize: '24px',
                                            pathColor: `#6166AE`,
                                            textColor: '#6166AE',
                                            trailColor: '#E0E0E0',
                                        })}
                                    />
                                </div>
                            </div>

                            <div style={{ width: '1.5px', height: '50px', backgroundColor: '#EDEDED', margin: 'auto 10px' }}></div>

                            <div className='df' style={{ width: '40%' }}>
                                <p className="subheading" style={{ fontSize: "14px" }}>Proficiency</p>
                                <div style={{ width: '100%' }}>
                                    <ProgressBar style={{ height: '25px', borderRadius: '5px' }}>
                                        {student.proficiency?.map((value, idx) => {
                                            const colors = ['#24AD60', '#9DCA45', '#FFCA28', '#FD6845'];
                                            return (
                                                <ProgressBar
                                                    now={value}
                                                    key={idx}
                                                    style={{ backgroundColor: colors[idx] }}
                                                    label={<span style={{ fontSize: '12px', fontWeight: '700' }}>{value}%</span>}
                                                />
                                            );
                                        })}
                                    </ProgressBar>
                                </div>
                            </div>

                            <div style={{ width: '10%', marginTop: '25px' }}>
                                <button className='viewReportBtn'>
                                    View Details
                                    <Image src={ReportBtn} alt="Issue" width={20} height={20} />
                                </button>
                            </div>
                        </div>
                      ))
                )}
            </div>
        </div>
    );
};

export default RedinessPerformance;