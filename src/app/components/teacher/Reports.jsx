"use client";
import '../../../../public/style/teacher.css';
import React, { useState } from 'react';
import Image from 'next/image';
import Select from 'react-select';
import { RxCross2 } from "react-icons/rx";
import { FiChevronDown } from 'react-icons/fi';
import ProgressBar from 'react-bootstrap/ProgressBar';
import 'bootstrap/dist/css/bootstrap.min.css';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import Issue from '../../../../public/images/teacher/Issue.svg';
import ReportGrow from '../../../../public/images/teacher/ReportGrow.svg';
import ReportVector from '../../../../public/images/teacher/ReportVector.svg';
import BookAlt from '../../../../public/images/teacher/book-alt.svg';
import ReportTeacher from '../../../../public/images/teacher/ReportTeacher.svg';


import ReportBlurMan from '../../../../public/images/teacher/ReportBlurMan.svg';
import ReportRedMan from '../../../../public/images/teacher/ReportRedMan.svg';


import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Label } from 'recharts';
import { Modal } from "react-bootstrap";
import { X } from "lucide-react";



// Sample Data for chapters
const ongoingChapters = [
    {
        name: "Knowing Our Numbers",
        class: "Class6A- Maths",
        assignedTopics: "08 / 08",
        learningIndex: [20, 25, 25, 30],
        completion: 30,
    },
    {
        name: "Algebra Basics",
        class: "Class7A- Maths",
        assignedTopics: "05 / 05",
        learningIndex: [30, 40, 20, 10],
        completion: 50,
    },
];

const endedChapters = [
    {
        name: "Geometry Essentials",
        class: "Class6B- Maths",
        assignedTopics: "06 / 06",
        learningIndex: [50, 20, 20, 10],
        completion: 80,
    },
    {
        name: "Statistics Intro",
        class: "Class7B- Maths",
        assignedTopics: "04 / 04",
        learningIndex: [40, 30, 20, 10],
        completion: 60,
    },
];

// Sample data for the chart
const chartData = [
    { name: 'Knowing Our Numbers', Class6A: 60, Class6B: 70, Class6C: 80 },
    { name: 'Whole Numbers', Class6A: 70, Class6B: 80, Class6C: 90 },
    { name: 'Playing with Numbers', Class6A: 65, Class6B: 75, Class6C: 85 },
    { name: 'Basic Geometrical...', Class6A: 60, Class6B: 80, Class6C: 70 },
    { name: 'Understanding Elements...', Class6A: 75, Class6B: 85, Class6C: 90 },
    { name: 'Integers', Class6A: 70, Class6B: 80, Class6C: 75 },
    { name: 'Fractions', Class6A: 65, Class6B: 70, Class6C: 80 },
    { name: 'Decimals', Class6A: 75, Class6B: 85, Class6C: 90 },
];



const Reports = () => {
    const [activeTab, setActiveTab] = useState("ongoing"); // Manage the active tab
    const [data, setData] = useState(ongoingChapters); // Default data (Ongoing chapters)
    const [selectedClass, setSelectedClass] = useState(null);
    const [showPopup, setShowPopup] = useState(false);



    const handleClassSelect = (selectedOption) => {
        setSelectedClass(selectedOption);
    };
    const [selectedGrade, setSelectedGrade] = useState("grade6"); // Manage the selected grade

    // Handle Grade Selection Change
    const handleGradeSelection = (grade) => {
        setSelectedGrade(grade);
    };



    const classOptions = [
        { value: 'class6A', label: 'Class 6A' },
        { value: 'class7A', label: 'Class 7A' },
        // Add more options as needed
    ];
    const handleTabChange = (tab) => {
        setActiveTab(tab);
        // Switch data based on the active tab
        if (tab === "ongoing") {
            setData(ongoingChapters);
        } else {
            setData(endedChapters);
        }
    };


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



    const CustomXAxisTick = ({ x, y, payload, index }) => {
        const { value } = payload;

        const truncatedValue = value.length > 12 ? `${value.substring(0, 12)}...` : value;

        return (
            <g transform={`translate(${x},${y})`}>
                <text
                    x={0}
                    y={0}
                    dy={16}
                    textAnchor="middle"
                    fill="#666"
                    transform="rotate(-35)"
                    style={{ fontSize: '14px', whiteSpace: 'nowrap' }}
                >
                    <tspan x="0" dy="30">{truncatedValue}</tspan>
                </text>
            </g>
        );
    };



    return (
        <div className="class-overview-container">
            {/* Header Section */}
            <div className="class-overview-header">
                <div className="classheading">
                    <h2>Performance Overview</h2>
                </div>
            </div>

            <div className="classes-container">

                <div className="class-card" style={{ width: '50%' }}>
                    <div className='dfa mb20' style={{ gap: '5px' }}>
                        <span className='chapter-name' style={{ fontSize: '16px', color: '#535353' }}>Overall Proficiency Level</span>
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

                <div className="class-card  reportpercentbg1" onClick={() => setShowPopup(true)}>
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
                        <p style={{ color: '#24AD60' }}>4  <span style={{ fontWeight: '400', fontSize: '14px', color: '#535353' }}>level up(s)</span></p>
                        <Image src={ReportGrow} alt="ReportGrow" width={40} height={40} />
                    </div>
                </div>

            </div>

            <div className="class-overview-header mt20">
                <div className="classheading">
                    <h2>Subject Overview</h2>
                </div>
                <div className="dropdown-container">

                    <Select
                        instanceId="class-select"
                        value={selectedClass}
                        onChange={handleClassSelect}
                        options={classOptions}
                        placeholder="Select Subject:"
                        styles={customStyles}
                        isSearchable={false}
                        components={{ DropdownIndicator: () => <FiChevronDown /> }}
                    />
                </div>
            </div>


            {/* Grade Tab Section */}
            <div className="gradetab-toggle">
                <div
                    className={`grades ${selectedGrade === "grade6" ? "active" : ""}`}
                    onClick={() => handleGradeSelection("grade6")}
                >
                    Grade 6
                </div>
                <div
                    className={`grades ${selectedGrade === "grade7" ? "active" : ""}`}
                    onClick={() => handleGradeSelection("grade7")}
                >
                    Grade 7
                </div>
                <div
                    className={`grades ${selectedGrade === "grade8" ? "active" : ""}`}
                    onClick={() => handleGradeSelection("grade8")}
                >
                    Grade 8
                </div>
            </div>


            {/* Bar Chart Section */}
            <div className="bar-chart-container">

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h3 className="chart-title" style={{ margin: '0px', fontSize: '16px', fontWeight: '700', color: '#6166AE' }}>
                        Grade 6
                    </h3>
                    <div class="class-tabs">
                        <button class="tab-button active">All</button>
                        <button class="tab-button">Class 6A</button>
                        <button class="tab-button">Class 6B</button>
                        <button class="tab-button">Class 6C</button>
                    </div>
                </div>
                <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={chartData}
                        margin={{ top: 20, right: 30, bottom: 50 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                        <XAxis dataKey="name" interval={0} tick={<CustomXAxisTick />} />
                        <YAxis>
                            <Label
                                value="Proficiency"
                                angle={-90}
                                position="outsideLeft"
                                dx={-10}
                                style={{
                                    textAnchor: "middle",
                                    fill: "#6166AE",
                                    fontWeight: "700",
                                }}
                            />
                        </YAxis>
                        <Tooltip
                            cursor={{ fill: 'transparent' }}
                            content={({ payload }) => {
                                if (!payload || payload.length === 0) return null;
                                const data = payload[0].payload;
                                return (
                                    <div style={{ padding: '10px', backgroundColor: '#fff', borderRadius: '5px', boxShadow: '0 2px 5px rgba(0,0,0,0.15)' }}>
                                        <p style={{ textAlign: 'center' }}>{data.name}</p>
                                        <p style={{ margin: '2px 0', fontSize: '13px', color: '#6166AE' }}><samp> Class 6A :</samp>{data.Class6A} </p>
                                        <p style={{ margin: '2px 0', fontSize: '13px', color: '#9DCA45' }}><samp> Class 6B : </samp> {data.Class6B} </p>
                                        <p style={{ margin: '2px 0', fontSize: '13px', color: '#FF8A00' }}><samp>  Class 6C :</samp>{data.Class6C} </p>
                                    </div>
                                );
                            }}
                        />
                        <Bar dataKey="Class6A" fill="#6166AE" />
                        <Bar dataKey="Class6B" fill="#9DCA45" />
                        <Bar dataKey="Class6C" fill="#FF8A00" />
                    </BarChart>
                </ResponsiveContainer>

                <div className="chart-Legend" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <p style={{ fontSize: '12px' }}><span style={{ backgroundColor: '#6166AE' }}></span> Class 6A</p>
                    <p style={{ fontSize: '12px' }}><span style={{ backgroundColor: '#9DCA45' }}></span> Class 6B</p>
                    <p style={{ fontSize: '12px' }}><span style={{ backgroundColor: '#FF8A00' }}></span>Class 6C</p>
                </div>
            </div>


            <h2 className='gradeclassbox'>
                My Classes (06)
            </h2>

            <div className="chapter-cards">


                <div class="custom-class-card">
                    <div class="custom-card-content">
                        <div class="custom-icon-container">
                            <Image src={ReportTeacher} alt="ReportTeacher" width={40} height={40} />
                        </div>
                        <div class="custom-text-container">
                            <h3 class="custom-class-name">6A - Maths</h3>
                        </div>
                    </div>
                </div>
                <div class="custom-class-card">
                    <div class="custom-card-content">
                        <div class="custom-icon-container">
                            <Image src={ReportTeacher} alt="ReportTeacher" width={40} height={40} />
                        </div>
                        <div class="custom-text-container">
                            <h3 class="custom-class-name">6A - Maths</h3>
                        </div>
                    </div>
                </div>
                <div class="custom-class-card">
                    <div class="custom-card-content">
                        <div class="custom-icon-container">
                            <Image src={ReportTeacher} alt="ReportTeacher" width={40} height={40} />
                        </div>
                        <div class="custom-text-container">
                            <h3 class="custom-class-name">6A - Maths</h3>
                        </div>
                    </div>
                </div>
                <div class="custom-class-card">
                    <div class="custom-card-content">
                        <div class="custom-icon-container">
                            <Image src={ReportTeacher} alt="ReportTeacher" width={40} height={40} />
                        </div>
                        <div class="custom-text-container">
                            <h3 class="custom-class-name">6A - Maths</h3>
                        </div>
                    </div>
                </div>
            </div>


            <div className="toggle-buttons mt20 mb20">
                <button
                    className={`toggle-button ${activeTab === "ongoing" ? "active" : ""}`}
                    onClick={() => handleTabChange("ongoing")}
                >
                    Ongoing Chapters (04)
                </button>
                <button
                    className={`toggle-button ${activeTab === "ended" ? "active" : ""}`}
                    onClick={() => handleTabChange("ended")}
                >
                    Recently Ended Chapter (03)
                </button>
            </div>


            {/* Display Cards Based on Active Tab */}
            <div className="chapter-cards">
                {data.map((chapter, index) => (
                    <div key={index} className="chapter-card">
                        <div className='dfjs' style={{ width: '100%', alignItems: 'flex-start' }}>
                            <div style={{ display: 'flex', gap: '2px' }}>
                                <div style={{ height: '40px', width: '50px', marginLeft: '-5px' }}>
                                    <Image src={Issue} alt="book" width={30} height={30} />
                                </div>
                                <div>
                                    <h4 className="chapter-name">{chapter.name}</h4>
                                    <p className="class-students">{chapter.class}</p>
                                </div>
                            </div>
                        </div>
                        <div className="chapter-details">
                            <p className="class-chapters">
                                <Image src={BookAlt} alt='book' width={15} height={15} /> Assigned Topics: <span style={{ color: '#6166AE' }}>{chapter.assignedTopics}</span>
                            </p>
                            <div className="teacher-progress" style={{ display: 'flex', alignItems: 'center', gap: '20px', marginTop: '10px' }}>
                                <div style={{ flex: 1 }}>
                                    <div className="progress-header">
                                        <p className="learning-index-label">Learning Index</p>
                                    </div>
                                    <div style={{ width: '100%' }}>
                                        <ProgressBar style={{ height: '20px', borderRadius: '5px' }}>
                                            {chapter.learningIndex.map((percent, i) => (
                                                <ProgressBar
                                                    key={i}
                                                    now={percent}
                                                     style={{
                                                        backgroundColor:
                                                            i === 0 ? '#24AD60' :
                                                                i === 1 ? '#9DCA45' :
                                                                    i === 2 ? '#FFCA28' : '#FD6845'
                                                    }}

                                                    // label={`${percent}%`}
                                                    label={<span style={{ fontSize: '12px' }}>{`${percent}%`}</span>}
                                                />
                                            ))}
                                        </ProgressBar>
                                    </div>
                                </div>
                                {/* Circular Progress Bar for Completion */}
                                <div style={{ width: '45px' }}>
                                    <CircularProgressbar
                                        value={chapter.completion}
                                        text={`${chapter.completion}%`}
                                        styles={buildStyles({
                                            textSize: '24px',
                                            pathColor: `#6166AE`,
                                            textColor: '#6166AE',
                                            trailColor: '#E0E0E0',
                                        })}
                                    />
                                </div>
                            </div>
                            <div className="chapter-card-buttons">
                                <button className="end-chapter-button">
                                    View Chapter Report
                                </button>
                            </div>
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

                    
                    {/* Summary */}
                    <div className="summary">
                        <p>Total Question Attempted <span className="highlight">452</span></p>
                        <p>Overall Accuracy <span className="highlight">45%</span></p>
                    </div>

                    {/* Accuracy Breakdown */}
                    <div className="accuracy-container">
                        <div className="accuracy-box blue">

                        <Image src={ReportBlurMan} alt='book' width={40} height={40} /> 
                            <div className="accuracy-text">
                                <span className="percent">45%</span>
                                <p>Remember & Understand</p>
                            </div>
                        </div>
                        <div className="accuracy-box orange">
                        <Image src={ReportRedMan} alt='book' width={40} height={40} /> 
                            <div className="accuracy-text">
                                <span className="percent">45%</span>
                                <p>Apply & Analyze</p>
                            </div>
                        </div>
                    </div>
                </div>
            </Modal>




        </div>
    );
};

export default Reports;
