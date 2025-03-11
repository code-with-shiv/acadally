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
import ReportBtn from '../../../../public/images/teacher/ReportBtn.svg';
import ReportVector from '../../../../public/images/teacher/ReportVector.svg';
import ReportGrow from '../../../../public/images/teacher/ReportGrow.svg';


const RedinessPerformance = () => {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState("ongoing");
    const [selectedClass, setSelectedClass] = useState(null);


    const classOptions = [
        { value: 'class6A', label: 'Class 6A' },
        { value: 'class6B', label: 'Class 6B' },
        { value: 'class6C', label: 'Class 6C' },
        { value: 'class7A', label: 'Class 7A' },
        { value: 'class7B', label: 'Class 7B' },
    ];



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


    const [selectedChapter, setSelectedChapter] = useState("readiness"); // Manage the selected chapter

    // Handle Chapter Selection Change
    const handleChapterSelection = (chapter) => {
        setSelectedChapter(chapter);
    };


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
                    <Select
                        instanceId="class-select"
                        value={selectedClass}
                        onChange={handleDropdownChange}
                        options={classOptions}
                        placeholder="Select Class"
                        styles={customStyles}
                        isSearchable={false}
                        components={{ DropdownIndicator: () => <FiChevronDown /> }}
                    />
                </div>
            </div>



            {/* Chapter Readiness / Performance Tab Section */}
            <div className="gradetab-toggle mb30" style={{ justifyContent: 'flex-start' }}>
                <div
                    className={`chapters ${selectedChapter === "readiness" ? "active" : ""}`}
                    onClick={() => handleChapterSelection("readiness")}
                >
                    Chapter Readiness
                </div>
                <div
                    className={`chapters ${selectedChapter === "performance" ? "active" : ""}`}
                    onClick={() => handleChapterSelection("performance")}
                >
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

                <div className='dfjs' style={{ gap: '15px', width:'40%' }}>



                    <div className="class-card" style={{ width: '100%' }}>
                        {/* <div className="class-card  reportpercentbg1" style={{ width: '18%' }}> */}
                        <div className='dfa mb20' style={{ gap: '5px' }} >
                            <span className='chapter-name' style={{ fontSize: '14px', color: '#535353' }}>Completion</span>
                            <Image src={Issue} alt="Issue" width={20} height={20} />
                        </div>
                        <div className='dfjs reportmainpercent'>
                            <p style={{ color: '#3EA8FF' }}>85% </p>
                            <div style={{ width: 45, height: 45 }}>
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


                    <div className="class-card"  style={{ width: '100%' }}>
                        {/* <div className="class-card reportpercentbg2" style={{ width: '18%' }}> */}
                        <div className='dfa mb20' style={{ gap: '5px' }}>
                            <span className='chapter-name' style={{ fontSize: '14px', color: '#535353' }}>Accuracy</span>
                            <Image src={Issue} alt="Issue" width={20} height={20} />
                        </div>
                        <div className='dfjs reportmainpercent'>
                            <p style={{ color: '#1C4CC3' }}>85% </p>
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
                        onClick={() => setActiveTab("ongoing")}
                        className={`toggle-button ${activeTab === "ongoing" ? "active" : ""}`}
                        style={{ borderRadius: '20px', padding: '10px 45px' }}
                    >
                        Sub Topics (12)
                    </button>
                    <button
                        onClick={() => setActiveTab("ended")}
                        className={`toggle-button ${activeTab === "ended" ? "active" : ""}`}
                        style={{ borderRadius: '20px', padding: '10px 45px' }}
                    >
                        Students (23)
                    </button>
                </div>

                <div className="chart-Legend" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <p style={{ fontSize: '12px' }}><Image src={ReportSearch} alt="Issue" width={20} height={20} /> Search </p>
                    <p style={{ fontSize: '12px' }}> <Image src={Issue} alt="Issue" width={20} height={20} />Sort by </p>
                    <button class="reportNotAttempt">Not Attempted <FaChevronRight /> </button>
                </div>

            </div>




            <div>
                {assignments.map((assignment, index) => (
                    <div key={index} className="chart-section topic-title mb20">
                        <div className="assignment" style={{ width: '20%' }}>
                            <p className="chapter-name" style={{ fontSize: "16px", fontWeight: '500' }}>
                                {assignment.title}
                            </p>
                        </div>

                        <div className='dfjs' style={{ gap: '10px', width: '15%' }}>
                            <Image src={ReportFlag} alt="Issue" width={20} height={20} />
                            <span className="subheading" style={{ fontSize: "12px" }}>Completion</span>
                            <div style={{ width: 40, height: 40 }}>
                                <CircularProgressbar
                                    value={assignment.completion}
                                    text={`${assignment.completion}%`}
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

                        <div className='df' style={{ width: '40%' }}>
                            <p className="subheading" style={{ fontSize: "14px" }}>Proficiency</p>
                            <div style={{ width: '100%' }}>
                                <ProgressBar style={{ height: '25px', borderRadius: '5px' }}>
                                    {assignment.proficiency.map((value, idx) => {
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
                                <Image src={ReportBtn} alt="Issue" width={20} height={20} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>



        </div>
    );
};

export default RedinessPerformance;