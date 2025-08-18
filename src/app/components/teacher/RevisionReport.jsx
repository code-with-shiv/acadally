'use client';
import '../../../../public/style/teacher.css';
import React, { useEffect, useState, useRef, useMemo } from 'react';
import Image from 'next/image';
import { useRouter } from "next/navigation";
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import Issue from '../../../../public/images/teacher/Issue.svg';
import Left from '../../../../public/images/teacher/left.svg';
import ReportVector from '../../../../public/images/teacher/ReportVector.svg';
import DownloadPopup from '../../../../public/images/teacher/downloadPopupIcon.svg';
import ConceptPerformance from '../../../../public/images/teacher/conceptPerformance.svg';
import ConceptNeeding from '../../../../public/images/teacher/conceptNeeding.svg';
import StudentNotAttempt from '../../../../public/images/teacher/StudentNotAttempt.svg';
import { fetchRevisionTestSections, fetchRevisionTestSectionReports } from '../../api/teacherAPI';
import Select from "react-select";
import { FiChevronDown } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import { Modal } from 'react-bootstrap';
import Loader from './Loader';


const RevisionReport = () => {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [sections, setSections] = useState([]);
    const [selectedSection, setSelectedSection] = useState(null);
    const [isLoadingSections, setIsLoadingSections] = useState(false);
    const [reportData, setReportData] = useState(null);
    const [isLoadingReport, setIsLoadingReport] = useState(false);
    const [showPopup, setShowPopup] = useState(false);

    // Get revision_test_id from URL params
    const getRevisionTestId = () => {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get('revision_test_id');
    };

    // Function to fetch sections from API
    const fetchSections = async () => {
        const revisionTestId = getRevisionTestId();
        if (!revisionTestId) {
            console.error('No revision test ID found');
            return;
        }

        try {
            setIsLoadingSections(true);
            const response = await fetchRevisionTestSections(revisionTestId);
            console.log('Sections data:', response);
            
            if (response && response.data && response.data.length > 0) {
                setSections(response.data);
                // Auto-select the first section
                const firstSection = {
                    value: response.data[0].section_name,
                    label: response.data[0].section_name,
                    section_id: response.data[0].section_id
                };
                setSelectedSection(firstSection);
                // Fetch report data for the first section
                fetchReportData(revisionTestId, response.data[0].section_id);
            }
        } catch (error) {
            console.error('Error fetching sections:', error);
        } finally {
            setIsLoadingSections(false);
        }
    };

    // Function to fetch report data
    const fetchReportData = async (revisionTestId, sectionId) => {
        if (!revisionTestId || !sectionId) {
            console.error('Missing revision test ID or section ID');
            return;
        }

        try {
            setIsLoadingReport(true);
            const response = await fetchRevisionTestSectionReports(revisionTestId, sectionId);
            console.log('Report data:', response);
            
            if (response && response.data) {
                setReportData(response.data);
            }
        } catch (error) {
            console.error('Error fetching report data:', error);
        } finally {
            setIsLoadingReport(false);
        }
    };

    // Generate section options for the dropdown
    const sectionOptions = useMemo(() => {
        return sections?.map((sectionData) => ({
            value: sectionData.section_name,
            label: sectionData.section_name,
            section_id: sectionData.section_id
        })) || [];
    }, [sections]);

    // Custom styles for react-select (same as ClassDropdown)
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

    // Handle section dropdown change
    const handleSectionChange = (selectedOption) => {
        console.log('Section selected:', selectedOption);
        setSelectedSection(selectedOption);
        
        // Fetch report data for the new section
        const revisionTestId = getRevisionTestId();
        if (revisionTestId && selectedOption.section_id) {
            fetchReportData(revisionTestId, selectedOption.section_id);
        }
    };

    // Fetch sections on component mount
    useEffect(() => {
        fetchSections();
    }, []);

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
                    <h2>{reportData ? `${reportData.test_code} - ${reportData.test_name} - ${reportData.section_name}` : 'Reports'}</h2>
                </div>
                <div className='dfa' style={{ gap: '10px' }}>
                    <div className="dropdown-container">
                        <Select
                            instanceId="section-select"
                            value={selectedSection}
                            onChange={handleSectionChange}
                            options={sectionOptions}
                            placeholder="Select Section"
                            styles={customStyles}
                            isSearchable={false}
                            components={{ DropdownIndicator: () => <FiChevronDown /> }}
                            isLoading={isLoadingSections}
                        />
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
                            <p style={{ color: "#3EA8FF" }}>{reportData ? Math.round(reportData.completion * 100) : 0}% </p>
                            <div style={{ width: 50 }}>
                                <CircularProgressbar
                                    value={reportData ? Math.round(reportData.completion * 100) : 0}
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
                            <p style={{ color: '#1C4CC3' }}>{reportData ? Math.round(reportData.accuracy.overall_accuracy * 100) : 0}% </p>
                            <Image src={ReportVector} alt="ReportVector" width={50} height={50} />
                        </div>
                    </div>            
                </div>

                <div className="reportpercentbg1" 
                    style={{cursor:'pointer'}} >
                    <div className='metric-title-container'>
                        <span className='metric-title'>Action Required</span>
                    </div>
                    <div className='dfjs' style={{width: '100%'}}>
                        <p className='nudge-info'> 
                            <span 
                                onClick={() => setShowPopup(true)}
                                style={{ cursor: 'pointer', textDecoration: 'underline' }}
                            >
                                {reportData?.nudge_info?.student_names?.length || 0} students 
                            </span> {" "}
                             haven&apos;t attempted the assessment
                        </p>
                        <button className="modal-yes-button">Send  Reminder</button> 
                    </div>
                </div>
            </div>


            <div className='report-filters-tabs'>
                <h3 className='triangle-popup-heading'>Chapters </h3>
                {/* <button className="modal-yes-button" style={{width:'170px'}} >Download</button> */}
            </div>


            <div className="revision-items" style={{ marginTop: 24 }}>
                {isLoadingReport ? (
                    <Loader />
                ) : reportData && reportData.chapters ? (
                    reportData.chapters.map((chapter, idx) => (  
                        <div key={idx} className="revision-item">
                            <div className="revision-item-left" style={{marginBottom: '15px'}}>
                                <Image src={reportData.icon } alt="Assignment Icon" width={50} height={50} />
                                <div className="revision-details">
                                    <h3 style={{color:'#666666' , fontSize: '16px'}}>{chapter.name}</h3>
                                    <p>Accuracy <span style={{color:'#6166AE'}}>{Math.round(chapter.accuracy * 100)}%</span></p>
                                </div>
                            </div>

                            {/* Concepts performing well */}
                            {chapter.flagged_lus && chapter.flagged_lus.length > 0 && (
                                <div className='conceptList'>
                                    <div className="revision-item-left" style={{alignItems: 'center',}}>
                                        <Image src={ConceptPerformance} alt="Concept Performance" width={40} height={40} />
                                        <div className="revision-details">
                                            <h3 style={{color: '#535353'}}>Concepts performing well</h3>
                                        </div>
                                    </div>

                                    <div className="concepts-container">
                                        <div className="concepts-list">
                                            {chapter.flagged_lus.filter((_, i) => i % 2 === 0).map((c, i) => (
                                                <span key={i}>{c}</span>
                                            ))}
                                        </div>
                                        <div className="concepts-list">
                                            {chapter.flagged_lus.filter((_, i) => i % 2 === 1).map((c, i) => (
                                                <span key={i}>{c}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Concepts needing improvement */}
                            {chapter.badged_lus && chapter.badged_lus.length > 0 && (
                                <div className='conceptList'>
                                    <div className="revision-item-left" style={{alignItems: 'center',}}>
                                        <Image src={ConceptNeeding} alt="Concept Needing Improvement" width={40} height={40} />
                                        <div className="revision-details">
                                            <h3 style={{color: '#535353'}}>Concepts needing improvement</h3>
                                        </div>
                                    </div>

                                    <div className="concepts-container">
                                        <div className="concepts-list improvement">
                                            {chapter.badged_lus.filter((_, i) => i % 2 === 0).map((c, i) => (
                                                <span key={i}>{c}</span>
                                            ))}
                                        </div>
                                        <div className="concepts-list improvement">
                                            {chapter.badged_lus.filter((_, i) => i % 2 === 1).map((c, i) => (
                                                <span key={i}>{c}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Students performing well */}
                            {chapter.flagged_students && chapter.flagged_students.length > 0 && (
                                <div className='conceptList'>
                                    <div className="revision-item-left" style={{alignItems: 'center',}}>
                                        <Image src={ConceptPerformance} alt="Concept Performance" width={40} height={40} />
                                        <div className="revision-details">
                                            <h3 style={{color: '#535353'}}>Students performing well</h3>
                                        </div>
                                    </div>

                                    <div className="students-grid-container">
                                        <table className="revision-student-table performing-well">
                                            <tbody>
                                                {Array.from({ length: Math.ceil(chapter.flagged_students.length / 6) }, (_, rowIndex) => (
                                                    <tr key={rowIndex}>
                                                        {chapter.flagged_students.slice(rowIndex * 6, (rowIndex + 1) * 6).map((student, colIndex) => (
                                                            <td key={colIndex}>{student}</td>
                                                        ))}
                                                        {Array.from({ length: 6 - chapter.flagged_students.slice(rowIndex * 6, (rowIndex + 1) * 6).length }, (_, emptyIndex) => (
                                                            <td key={`empty-${emptyIndex}`}></td>
                                                        ))}
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {/* Students needing improvement */}
                            {chapter.badged_students && chapter.badged_students.length > 0 && (
                                <div className='conceptList'>
                                    <div className="revision-item-left" style={{alignItems: 'center',}}>
                                        <Image src={ConceptNeeding} alt="Concept Needing Improvement" width={40} height={40} />
                                        <div className="revision-details">
                                            <h3 style={{color: '#535353'}}>Students needing improvement</h3>
                                        </div>
                                    </div>

                                    <div className="students-grid-container">
                                        <table className="revision-student-table needing-improvement">
                                            <tbody>
                                                {Array.from({ length: Math.ceil(chapter.badged_students.length / 6) }, (_, rowIndex) => (
                                                    <tr key={rowIndex}>
                                                        {chapter.badged_students.slice(rowIndex * 6, (rowIndex + 1) * 6).map((student, colIndex) => (
                                                            <td key={colIndex}>{student}</td>
                                                        ))}
                                                        {Array.from({ length: 6 - chapter.badged_students.slice(rowIndex * 6, (rowIndex + 1) * 6).length }, (_, emptyIndex) => (
                                                            <td key={`empty-${emptyIndex}`}></td>
                                                        ))}
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))
                ) : (
                    <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                        <p>No report data available</p>
                    </div>
                )}
            </div>

            <Modal show={showPopup} onHide={() => setShowPopup(false)} centered backdrop={true}>
                <div className="custom-modal tch-modal-content">

                    <div className="dfjs ">
                        <h3 className=" ">Students Not Attempted</h3>
                        <button
                            className="close-button"
                            onClick={() => setShowPopup(false)}
                        >
                            {" "}
                            <RxCross2 />{" "}
                        </button>
                    </div>

                    <div className="progress-list" style={{ marginTop: '20px' }}>
                        {reportData?.nudge_info?.student_names?.map((item, index) => (
                            <div key={index} className="progress-item">
                                <div className="progress-info" style={{ width: '80%' }}>
                                    <div style={{ height: '30px', width: '50px', marginLeft: '-5px' }}>
                                        <Image src={StudentNotAttempt} alt="book" width={40} height={40} />
                                    </div>
                                    <span className="ReportPopupTitle" style={{ textAlign: 'left' }}>{item}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </Modal>
        </div>
    );
};
export default RevisionReport;
