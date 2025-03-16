import React, { useEffect, useState, useMemo } from 'react';
import Select from 'react-select';
// import { FiChevronDown } from 'react-icons/fi';
import Image from 'next/image';
import { useSearchParams, useRouter } from "next/navigation";
import ProgressBar from 'react-bootstrap/ProgressBar';
import 'bootstrap/dist/css/bootstrap.min.css';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import Issue from '../../../../public/images/teacher/Issue.svg';
import Left from '../../../../public/images/teacher/left.svg';
import ReportSearch from '../../../../public/images/teacher/ReportSearch.svg';
import { RxCross2 } from "react-icons/rx";

import ReportGrow from '../../../../public/images/teacher/ReportGrow.svg';
import ReportVector from '../../../../public/images/teacher/ReportVector.svg';
import ReportChapter from '../../../../public/images/teacher/ReportChapter.svg';
import ReportFlag from '../../../../public/images/teacher/ReportFlag.svg';
import ReportBtn from '../../../../public/images/teacher/ReportBtn.svg';
import ReportBadge from '../../../../public/images/teacher/ReportBadge.svg';

import ReportBoosterArrow1 from '../../../../public/images/teacher/ReportBoosterArrow1.png';
import ReportBoosterArrow2 from '../../../../public/images/teacher/ReportBoosterArrow2.png';

import { FiChevronDown, FiChevronUp } from 'react-icons/fi'; // Chevron icons for toggle

import ReportShot from '../../../../public/images/teacher/ReportShot.svg';




import { getChapters, getStudents, getTeacherClassPerformance } from '../../api/teacherAPI'; // Import your API functions
import ClassDropdown from "./ClassDropdown";
// import Loader from "../../components/Loader";

const GradeSection = () => {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState("chapters");
    const [selectedClass, setSelectedClass] = useState(null);
    const [chapters, setChapters] = useState([]);
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isPopupOpen, setPopupOpen] = useState(false);

    const [class_id, setClassId] = useState(null); // Class ID for fetching data
    const [course_id, setCourseId] = useState(null); // Course ID for fetching data
    // Separate the two categories:
    const studentsNeedingAttention = ["notAttempted", "critical", "developing"];
    const studentsDoingWell = ["master", "proficient"];


    // const [isPopupOpen, setPopupOpen] = useState(false);

    const handleClosePopup = () => {
        setPopupOpen(false);
    };


    const studentData = {
        "notAttempted": {
            "title": "Not Attempted (10)",
            "color": "#949494",
            "oddRowColor": "#EFEFEF",
            "students": ["Arsh Jijotiya", "Arsh Jijotiya", "Arsh Jijotiya", "Arsh Jijotiya ", "Arsh Jijotiya", "Arsh Jijotiya",]
        },
        "critical": {
            "title": "Critical (10)",
            "color": "#E95436",
            "oddRowColor": "#FFE1DA",
            "students": ["Arsh Jijotiya", "Arsh Jijotiya", "Arsh Jijotiya", "Arsh Jijotiya"]
        },
        "developing": {
            "title": "Developing (10)",
            "color": "#FFCA28",
            "oddRowColor": "#FFF4D4",
            "students": ["Arsh Jijotiya", "Arsh Jijotiya", "Arsh Jijotiya", "Arsh Jijotiya"]
        },
        "master": {
            "title": "Master (10)",
            "color": "#24AD60",
            "oddRowColor": "#BDE6CF",
            "students": ["Arsh Jijotiya", "Arsh Jijotiya", "Arsh Jijotiya", "Arsh Jijotiya"]
        },
        "proficient": {
            "title": "Proficient (10)",
            "color": "#9DCA45",
            "oddRowColor": "#E2EFC7",
            "students": ["Arsh Jijotiya", "Arsh Jijotiya", "Arsh Jijotiya", "Arsh Jijotiya"]
        }
    };



    useEffect(() => {
        const searchParams = new URLSearchParams(window.location.search);
        const class_id2 = parseInt(searchParams.get('class_id'), 10);
        const course_id2 = parseInt(searchParams.get('course_id'), 10);

        if (class_id2 && course_id2) {
            setClassId(class_id2);
            setCourseId(course_id2);
        }
    }, []);

    // Sample class options (this would be dynamic or based on data)
    const classOptions = [
        { value: 'class6A', label: 'Class 6A' },
        { value: 'class6B', label: 'Class 6B' },
        { value: 'class6C', label: 'Class 6C' },
        { value: 'class7A', label: 'Class 7A' },
        { value: 'class7B', label: 'Class 7B' },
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

    // Handle the class selection dropdown change
    const handleDropdownChange = (selectedOption) => {
        setSelectedClass(selectedOption);
    };

    // Fetch data when component is mounted or class/course changes
    useEffect(() => {
        setLoading(true);
        if (!class_id || !course_id) return; // Ensure class_id and course_id are available

        // Fetch chapters
        const fetchChapters = async () => {
            try {
                const response = await getChapters(class_id, course_id);
                setChapters(response.data.chapters || []);
            } catch (error) {
                console.error('Error fetching chapters:', error);
            }

            setLoading(false);
        };

        // Fetch students
        const fetchStudents = async () => {
            try {
                const response = await getStudents(class_id, course_id);
                setStudents(response.data.students || []);
            } catch (error) {
                console.error('Error fetching students:', error);
            }

            setLoading(false);
        };

        fetchChapters();
        fetchStudents();

    }, [class_id, course_id]);

    const handleClassSelect = (newSectionId, newCourseId, selectedOption) => {
        setClassId(newSectionId);
        setCourseId(newCourseId);
        setSelectedClass(selectedOption);
    };


    // const [toggleState, setToggleState] = useState({});

    // const toggleSubtopic = (index) => {
    //     setToggleState(prevState => ({
    //         ...prevState,
    //         [index]: !prevState[index]
    //     }));
    // };


    // const SubtopicBox = ({ status, title, index, toggleState, toggleSubtopic }) => {
    //     return (
    //         <div className={`BoosterReportsubtopic ${status.toLowerCase()}`} style={{ marginBottom: '10px' }}>
    //             <div className="dfa g5" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
    //                 <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
    //                     <span className="subtopic-line" style={{ height: '50px' }}></span>
    //                     <p className="df g5">
    //                         {title}
    //                         <span className={`status-badge ${status}`}>{status}</span>
    //                     </p>
    //                 </div>

    //                 <div
    //                     className="subtopic-toggle-icon"
    //                     style={{ cursor: 'pointer', fontSize: '24px' }}
    //                     onClick={() => toggleSubtopic(index)}
    //                 >
    //                     {toggleState[index] ? <FiChevronUp /> : <FiChevronDown />}
    //                 </div>
    //             </div>

    //             {toggleState[index] && (
    //                 <div className="subtopic-content">


    //                     <div className='reportfeedbackCard1'>
    //                         <div className='report-boosterPaa'>
    //                             <button class="reportBtnProficient">Proficient</button>
    //                             Difference between temperature and thermometers
    //                         </div>
    //                     </div>



    //                     <div className='reportfeedbackCard2'>
    //                         <div class="flexarrow">
    //                             <Image src={ReportBoosterArrow1} alt="Assignment Icon" width={60} height={60} />
    //                         </div>

    //                         <div className='report-boosterPaa'>
    //                             <button class="reportBtnProficient">Proficient</button>
    //                             Difference between temperature and thermometers
    //                         </div>
    //                     </div>

    //                     <div className='reportfeedbackCard3'>
    //                         <div class="flexarrow">
    //                             <Image src={ReportBoosterArrow1} alt="Assignment Icon" width={60} height={60} />
    //                         </div>

    //                         <div className='report-boosterPaa'>
    //                             <button class="reportBtnNeedspractice">Need Practice</button>
    //                             Difference between temperature and thermometers
    //                         </div>
    //                     </div>


    //                     <div className='reportfeedbackCard3'>
    //                         <div class="flexarrow" style={{ top: '-80px', left: '18px' }}>
    //                             <Image src={ReportBoosterArrow2} alt="Assignment Icon" width={60} height={140} />
    //                         </div>

    //                         <div className='report-boosterPaa'>
    //                             <button class="reportBtnProficient">Proficient</button>
    //                             Difference between temperature and thermometers
    //                         </div>
    //                     </div>

    //                     <div className='reportfeedbackCard3'>
    //                         <div class="flexarrow" style={{ top: '-80px', left: '18px' }}>
    //                             <Image src={ReportBoosterArrow2} alt="Assignment Icon" width={60} height={140} />
    //                         </div>

    //                         <div className='report-boosterPaa'>
    //                             <button class="reportBtnProficient">Proficient</button>
    //                             Difference between temperature and thermometers
    //                         </div>
    //                     </div>


    //                 </div>
    //             )}
    //         </div>
    //     );
    // };


    // const subtopics = [
    //     { title: "Numerical expansion of whole numbers", status: "Developing" },
    //     { title: "Understanding fractions", status: "Critical" },
    //     { title: "Basic Algebra", status: "Mastery" },
    //     { title: "Advanced Equations", status: "Proficient" }
    // ];




    // Search State
    
    
    
    const [searchQuery, setSearchQuery] = useState("");

    // Filtered Chapters & Students
    const filteredChapters = chapters.filter((chapter) =>
        chapter.chapter_name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const filteredStudents = students.filter((student) =>
        student.student_name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return (
        <div className="class-overview-container">
            {/* {loading ? <Loader /> : ''} */}
            <div className="class-overview-header">
                <div className="classheading">
                    <span onClick={() => router.back()} style={{ cursor: 'pointer' }}>
                        <Image src={Left} alt="Back Icon" width={20} height={20} />
                    </span>
                    <h2>Grade 7P Science Reports</h2>
                </div>
                <div className='dfa' style={{ gap: '10px' }}>
                    <div className="chart-Legend" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                       
                        <div class="report-search-container">
                            <div class="report-search-icon"><Image src={ReportSearch} alt="Issue" width={20} height={20} /></div>
                            <input type="text" class="report-search-input" placeholder="Search" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}/>
                        </div>

                        <p style={{ fontSize: '12px' }}> <Image src={ReportShot} alt="Report Shot" width={15} height={15} /> Sort by </p>
                    
                    </div>
                    <div className="dropdown-container">
                        <ClassDropdown onClassChange={handleClassSelect} />
                    </div>
                </div>

            </div>

            <div className='dfjs' style={{ marginBottom: '20px' }}>
                {/* Toggle Buttons */}
                <div className="toggle-buttons" style={{ borderRadius: '20px' }}>
                    <button
                        onClick={() => setActiveTab("chapters")}
                        className={`toggle-button ${activeTab === "chapters" ? "active" : ""}`}
                        style={{ borderRadius: '20px', padding: '10px 45px' }}
                    >
                        Chapters
                    </button>
                    <button
                        onClick={() => setActiveTab("students")}
                        className={`toggle-button ${activeTab === "students" ? "active" : ""}`}
                        style={{ borderRadius: '20px', padding: '10px 45px' }}
                    >
                        Student
                    </button>
                </div>

                {/* Toggle Content */}
                <div className="chart-Legend" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <p style={{ fontSize: '12px' }}><span style={{ backgroundColor: '#24AD60' }}></span>Master</p>
                    <p style={{ fontSize: '12px' }}><span style={{ backgroundColor: '#9DCA45' }}></span> Proficent</p>
                    <p style={{ fontSize: '12px' }}><span style={{ backgroundColor: '#FFCA28' }}></span> Developing</p>
                    <p style={{ fontSize: '12px' }}><span style={{ backgroundColor: '#FD6845' }}></span> Critical</p>
                </div>
            </div>

            {/* Chapters or Students Data Display */}
            <div>
                {/* Render Chapters Tab */}
                {activeTab === "chapters" && (
                    <div>
                        {filteredChapters.map((chapter, index) => (
                            <div key={index} className="chart-section topic-title mb20" onClick={() => setPopupOpen(true)}>
                                <div className="assignment" style={{ width: '30%' }}>
                                    <div style={{ height: '40px', width: '50px', marginLeft: '-5px' }}>
                                        <Image src={chapter.icon} alt="Assignment Icon" width={50} height={50} />
                                    </div>
                                    <div className="df" style={{ gap: '5px' }}>
                                        <p className="chapter-name" style={{ fontSize: "16px", fontWeight: '500' }}>
                                            {chapter.chapter_name}
                                        </p>
                                        <p className="subheading" style={{ fontSize: "12px" }}>
                                            Assigned Topics :
                                            <span style={{ color: "#6166AE", fontWeight: "600", marginLeft: '5px' }}>
                                                {chapter.topics_count}
                                            </span>
                                        </p>
                                    </div>
                                </div>

                                <div className='dfjs' style={{ gap: '10px', width: '15%' }}>
                                    <Image src={ReportFlag} alt="Flag" width={20} height={20} />
                                    <span className="subheading" style={{ fontSize: "12px" }}>Completion</span>
                                    <div style={{ width: 40, height: 40 }}>
                                        <CircularProgressbar
                                            value={chapter.completion_rate}
                                            text={`${chapter.completion_rate}%`}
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

                                <div style={{
                                    width: '1.5px',
                                    height: '50px',
                                    backgroundColor: '#EDEDED',
                                    margin: 'auto 10px'
                                }}></div>

                                <div className='df' style={{ width: '30%' }}>
                                    <p className="subheading" style={{ fontSize: "14px" }}>Proficiency</p>
                                    <div style={{ width: '100%' }}>
                                        <ProgressBar style={{ height: '25px', borderRadius: '5px' }}>
                                            {chapter.proficiency && chapter.proficiency.map((value, idx) => {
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
                                        View Reports
                                        <Image src={ReportBtn} alt="Report Btn" width={20} height={20} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Render Students Tab */}
                {activeTab === "students" && (
                    <div>
                        {filteredStudents.map((student, index) => (
                            <div key={index} className="chart-section topic-title mb20">
                                <div className="assignment" style={{ width: '30%' }}>
                                    <div style={{ height: '40px', width: '50px', marginLeft: '-5px' }}>
                                        <Image src={student.icon} alt="Student Icon" width={50} height={50} />
                                    </div>
                                    <div className="df" style={{ gap: '5px' }}>
                                        <p className="chapter-name" style={{ fontSize: "16px", fontWeight: '500' }}>
                                            {student.student_name}
                                        </p>
                                        <p className="subheading" style={{ fontSize: "12px" }}>
                                            Activity: {student.activity_log}
                                        </p>
                                    </div>
                                </div>
                                
                                <div className='dfjs' style={{ gap: '10px', width: '15%' }}>
                                    <Image src={ReportFlag} alt="Flag" width={20} height={20} />
                                    <span className="subheading" style={{ fontSize: "12px" }}>Completion</span>
                                    <div style={{ width: 40, height: 40 }}>
                                        <CircularProgressbar
                                            value={student.completion*100}
                                            text={`${student.completion*100}%`}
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
                                
                                <div style={{
                                    width: '1.5px',
                                    height: '50px',
                                    backgroundColor: '#EDEDED',
                                    margin: 'auto 10px'
                                }}></div>

                                <div className="df" style={{ width: '30%' }}>
                                    <p className="subheading" style={{ fontSize: "14px" }}>Proficiency</p>
                                    <div style={{ width: '100%' }}>
                                        <ProgressBar style={{ height: '20px', borderRadius: '5px' }}>
                                            <ProgressBar now={student.proficiency_level?.master * 100} style={{ backgroundColor: '#24AD60' }} label={<span style={{ fontSize: '12px', fontWeight: '700' }}>{student.proficiency_level?.master * 100}%</span>} />
                                            <ProgressBar now={student.proficiency_level?.proficiency * 100} style={{ backgroundColor: '#9DCA45' }} label={<span style={{ fontSize: '12px', fontWeight: '700' }}>{student.proficiency_level?.proficiency * 100}%</span>} />
                                            <ProgressBar now={student.proficiency_level?.developing * 100} style={{ backgroundColor: '#FFCA28' }} label={<span style={{ fontSize: '12px', fontWeight: '700' }}>{student.proficiency_level?.developing * 100}%</span>} />
                                            <ProgressBar now={student.proficiency_level?.critical * 100} style={{ backgroundColor: '#FD6845' }} label={<span style={{ fontSize: '12px', fontWeight: '700' }}>{student.proficiency_level?.critical * 100}%</span>} />
                                        </ProgressBar>
                                    </div>
                                </div>
                                


                                <div style={{ width: '10%', marginTop: '25px' }}>
                                    <button className='viewReportBtn' onClick={() => router.push(`studentdetails/?class_id=${class_id}&course_id=${course_id}&student_id=${student.student_id}`)}>
                                        View Reports
                                        <Image src={ReportBtn} alt="Report Button" width={20} height={20} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>








{/* 

            {isPopupOpen && (

            <div className="triangle-popup-overlay">
                <div className="triangle-popup-box">

                    <div className="dfjs " style={{ marginBottom: '30px' }}>
                        <h3 className="dfa triangle-popup-heading" style={{ gap: '10px' }}>Understanding Elementary Shapes <Image src={Issue} alt="Issue" width={20} height={20} /></h3>
                        <button
                            className="close-button"
                            onClick={handleClosePopup}
                        >
                            {" "}
                            <RxCross2 />{" "}
                        </button>
                    </div>
                    <div className="classes-container">

                        <div className="class-card" style={{ width: '50%' }}>
                            <div className='dfa mb20' style={{ gap: '5px' }}>
                                <span className='chapter-name' style={{ fontSize: '16px', color: '#535353' }}>Chapter Proficiency Level</span>
                                <Image src={Issue} alt="book" width={20} height={20} />
                            </div>
                            <div style={{ width: '100%' }}>
                                <ProgressBar style={{ height: '40px', borderRadius: '10px' }}>
                                    <ProgressBar
                                        now={30}
                                        key={1}
                                        style={{ backgroundColor: '#9DCA45' }}
                                        label={<span style={{ fontSize: '14px', fontWeight: '700' }}>30%</span>}
                                    />
                                    <ProgressBar
                                        now={35}
                                        key={2}
                                        style={{ backgroundColor: '#FFCA28' }}
                                        label={<span style={{ fontSize: '14px', fontWeight: '700' }}>30%</span>}
                                    />
                                    <ProgressBar
                                        now={35}
                                        key={3}
                                        style={{ backgroundColor: '#FD6845' }}
                                        label={<span style={{ fontSize: '14px', fontWeight: '700' }}>30%</span>}
                                    />
                                </ProgressBar>
                            </div>
                        </div>

                        <div className="class-card  reportpercentbg1">
                            <div className='dfa mb20' style={{ gap: '5px' }} >
                                <span className='chapter-name' style={{ fontSize: '14px', color: '#535353' }}>Completion</span>
                                <Image src={Issue} alt="Issue" width={20} height={20} />
                            </div>
                            <div className='dfjs reportmainpercent'>
                                <p style={{ color: '#3EA8FF' }}>85% </p>
                                <div style={{ width: 40, height: 40 }}>
                                    <CircularProgressbar
                                        value={30}
                                        strokeWidth={25}
                                        styles={buildStyles({
                                            pathColor: `#3EA8FF`,
                                            textColor: '#3EA8FF',
                                            trailColor: '#DAE1E8',
                                        })}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="class-card reportpercentbg2">
                            <div className='dfa mb20' style={{ gap: '5px' }}>
                                <span className='chapter-name' style={{ fontSize: '14px', color: '#535353' }}>Accuracy</span>
                                <Image src={Issue} alt="Issue" width={20} height={20} />
                            </div>
                            <div className='dfjs reportmainpercent'>
                                <p style={{ color: '#1C4CC3' }}>85% </p>
                                <Image src={ReportVector} alt="ReportVector" width={40} height={40} />
                            </div>
                        </div>

                        <div className="class-card reportpercentbg3">
                            <div className='dfa mb20' style={{ gap: '5px' }}>
                                <span className='chapter-name' style={{ fontSize: '14px', color: '#535353' }}>Growth</span>
                                <Image src={Issue} alt="Issue" width={20} height={20} />
                            </div>
                            <div className='dfjs reportmainpercent'>
                                <p style={{ color: '#24AD60' }}>4  <span style={{ fontWeight: '400', fontSize: '11px', color: '#535353' }}>level up(s)</span></p>
                                <Image src={ReportGrow} alt="ReportGrow" width={40} height={40} />
                            </div>
                        </div>

                    </div>
                    <div className="triangle-popup-subtopics mt20 mb20">
                        <div className='dfjs mb20'>
                            <h3 className='triangle-popup-heading'>Topics (03)</h3>

                            <div className='dfa' style={{ gap: '5px' }}>
                                <Image src={ReportShot} alt="Report Shot" width={20} height={20} />
                                Sort by
                            </div>
                        </div>

                        <div className="subtopic-container">
                            {subtopics.map((subtopic, index) => (
                                <SubtopicBox
                                    key={index}
                                    index={index}
                                    title={subtopic.title}
                                    status={subtopic.status}
                                    toggleState={toggleState}
                                    toggleSubtopic={toggleSubtopic}
                                />
                            ))}
                        </div>

                    </div>
                </div>
            </div>
            )} 
 */}

        </div>
    );
};

export default GradeSection;
