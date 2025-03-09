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

import ReportBtn from '../../../../public/images/teacher/ReportBtn.svg';




const GradeSection = () => {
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



    return (
        <div className="class-overview-container">
            <div className="class-overview-header">
                <div className="classheading" >
                    <span onClick={() => router.back()} style={{ cursor: 'pointer' }}>
                        <Image src={Left} alt="Back Icon" width={20} height={20} />
                    </span>
                    <h2>Grade 7P Science Reports</h2>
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




            <div className='dfjs' style={{marginBottom:'20px'}}>

                {/* Toggle Buttons */}
                <div className="toggle-buttons" style={{ borderRadius: '20px' }}>
                    <button
                        onClick={() => setActiveTab("ongoing")}
                        className={`toggle-button ${activeTab === "ongoing" ? "active" : ""}`}
                        style={{ borderRadius: '20px', padding: '10px 45px' }}
                    >
                        Chapters
                    </button>
                    <button
                        onClick={() => setActiveTab("ended")}
                        className={`toggle-button ${activeTab === "ended" ? "active" : ""}`}
                        style={{ borderRadius: '20px', padding: '10px 45px' }}
                    >
                        Student
                    </button>
                </div>

                <div className="chart-Legend" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <p style={{ fontSize: '12px' }}><span style={{ backgroundColor: '#24AD60' }}></span>Master</p>
                    <p style={{ fontSize: '12px' }}><span style={{ backgroundColor: '#9DCA45' }}></span> Proficent</p>
                    <p style={{ fontSize: '12px' }}><span style={{ backgroundColor: '#FFCA28' }}></span> Developing</p>
                    <p style={{ fontSize: '12px' }}><span style={{ backgroundColor: '#FD6845' }}></span> Critical</p>
                    <p style={{ fontSize: '12px' }}><Image src={ReportSearch} alt="Issue" width={20} height={20} /> Search </p>
                    <p style={{ fontSize: '12px' }}> <Image src={Issue} alt="Issue" width={20} height={20} />Sort by </p>
                </div>

            </div>
 
            <div>
                {assignments.map((assignment, index) => (
                    <div key={index} className="chart-section topic-title mb20">
                        <div className="assignment" style={{ width: '30%' }}>
                            <div style={{ height: '40px', width: '50px', marginLeft: '-5px' }}>
                                <Image src={ReportChapter} alt="Assignment Icon" width={50} height={50} />
                            </div>
                            <div className="df" style={{ gap: '10px' }}>
                                <p className="chapter-name" style={{ fontSize: "16px", fontWeight: '500' }}>
                                    {assignment.title}
                                </p>
                                <p className="subheading" style={{ fontSize: "12px" }}>
                                    Assigned Topics :
                                    <span style={{ color: "#6166AE", fontWeight: "600", marginLeft: '5px' }}>
                                        {assignment.assignedTopics}
                                    </span>
                                </p>
                            </div>
                        </div>

                        <div className='dfjs' style={{ gap: '10px', width: '13%' }}>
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

                        <div className='df' style={{ width: '30%' }}>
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

export default GradeSection;