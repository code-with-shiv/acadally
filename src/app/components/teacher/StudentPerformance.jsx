'use client';
import '../../../../public/style/teacher.css';
import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import {useRouter } from "next/navigation";
import ProgressBar from 'react-bootstrap/ProgressBar';
import 'bootstrap/dist/css/bootstrap.min.css';
import { student_performance, chapter_student_performance_breakdown , get_student_insights, get_student_individual_report_pdf } from '../../api/teacherAPI';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import Issue from '../../../../public/images/teacher/Issue.svg';
import Left from '../../../../public/images/teacher/left.svg';
import ReportSearch from '../../../../public/images/teacher/Graysearch.svg';
import ReportChapter from '../../../../public/images/teacher/ReportChapter.svg';
import ReportFlag from '../../../../public/images/teacher/ReportFlag.svg';
import ReportBadge from '../../../../public/images/teacher/ReportBadge.svg';
import ReportBtn from '../../../../public/images/teacher/ReportBtn.svg';
import { Modal } from "react-bootstrap";
import ReportVector from '../../../../public/images/teacher/ReportVector.svg';
import Loader from "../../components/teacher/Loader";
import ReportShot from '../../../../public/images/teacher/ReportShot.svg';
import { RxCross2 } from "react-icons/rx";
import ReportBlurMan from '../../../../public/images/teacher/ReportBlurMan.svg';
import ReportRedMan from '../../../../public/images/teacher/ReportRedMan.svg';
import Skeleton from '../../components/Skeleton';
import ReportGrow from '../../../../public/images/teacher/ReportGrow.svg';
import DownloadPopup from '../../../../public/images/teacher/downloadPopupIcon.svg';
import Ai_button from '../../../../public/images/teacher/Ai_Button.svg';
import ProficiencyPopupModal from './modals/ProficiencyPopupModal';
import SubtopicBox from './modals/SubtopicBox';


const StudentPerformance = () => {
    const router = useRouter();
    // const [activeTab, setActiveTab] = useState("ongoing");
    const [selectedClass, setSelectedClass] = useState(null);
    const [isStudentPopupOpen, setStudentPopupOpen] = useState(false);
    const [class_id, setClassId] = useState(null);
    const [course_id, setCourseId] = useState(null);
    const [student_id, setChapterId] = useState(null);
    const [isLoader, setIsLoader] = useState(false);
    const [isTooltipVisible, setIsTooltipVisible] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null);
    const [borderCardLu, setBorderCardShowLu] = useState("");
    const tooltipRef = useRef(null);
    const buttonRef = useRef(null);
    const [accuracyModalData, setAccuracyModalData] = useState(null);
    const [showAccuracyModal, setShowAccuracyModal] = useState(false);
    const [isDownloading, setIsDownloading] = useState(false);

    // Update the click handlers
    const handleOverallAccuracyClick = () => {
        setAccuracyModalData({
            title: "Overall Accuracy",
            data: studentPerformance?.accuracy
        });
        setShowAccuracyModal(true);
    };

    const handleTopicAccuracyClick = () => {
        setAccuracyModalData({
            title: "Chapter Accuracy",
            data: TopicAccuracy
        });
        setShowAccuracyModal(true);
    };



    // Options to display in the tooltip
    const options = [
        { id: 'badged-first', label: 'Badged first' },
        { id: 'flagged-first', label: 'Flagged first' },
        { id: 'proficiency-high-to-low', label: 'Proficiency - High to Low' },
        { id: 'proficiency-low-to-high', label: 'Proficiency - Low to High' },
        { id: 'completion-high-to-low', label: 'Completion - High to Low' },
        { id: 'completion-low-to-high', label: 'Completion - Low to High' },
    ];

    const handleTooltipToggle = () => {
        setIsTooltipVisible(!isTooltipVisible);
    };

    const handleSelectOption = (option) => {
        setSelectedOption(option);
        setIsTooltipVisible(false); // Close the tooltip after selecting
        sortData(option);
    };

    // Add this helper function above sortData
    const isAllProficiencyEmpty = (level) =>
        (!level?.master && !level?.proficiency && !level?.developing && !level?.critical);

    const sortData = (option) => {
        let sortedChapters = [...filteredChapters];

        switch (option) {
            case 'badged-first':
                sortedChapters.sort((a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0));
                break;

            case 'flagged-first':
                sortedChapters.sort((a, b) => (b.flag ? 1 : 0) - (a.flag ? 1 : 0));
                break;

            case 'proficiency-high-to-low':
                sortedChapters.sort((a, b) => {
                    const levelA = a.chapter_proficiency_level || {};
                    const levelB = b.chapter_proficiency_level || {};
                    
                    // Check if either level is completely null/undefined
                    const isAEmpty = !levelA || (!levelA.master && !levelA.proficiency && !levelA.developing && !levelA.critical);
                    const isBEmpty = !levelB || (!levelB.master && !levelB.proficiency && !levelB.developing && !levelB.critical);
                    
                    // If one is empty and other has critical, prioritize the one with critical
                    if (isAEmpty && levelB?.critical) return 1;
                    if (isBEmpty && levelA?.critical) return -1;
                    
                    // If both are empty, maintain original order
                    if (isAEmpty && isBEmpty) return 0;
                    
                    // Main score: master + proficiency
                    const scoreA = (levelA?.master || 0) + (levelA?.proficiency || 0);
                    const scoreB = (levelB?.master || 0) + (levelB?.proficiency || 0);
                    
                    if (scoreB !== scoreA) {
                        return scoreB - scoreA;
                    }
                    
                    // If equal, prefer higher developing
                    if ((levelB?.developing || 0) !== (levelA?.developing || 0)) {
                        return (levelB?.developing || 0) - (levelA?.developing || 0);
                    }
                    
                    // If still equal, prefer lower critical
                    return (levelA?.critical || 0) - (levelB?.critical || 0);
                });
                break;

            case 'proficiency-low-to-high':
                sortedChapters.sort((a, b) => {
                    const levelA = a.chapter_proficiency_level || {};
                    const levelB = b.chapter_proficiency_level || {};
                    
                    // Check if either level is completely null/undefined
                    const isAEmpty = !levelA || (!levelA.master && !levelA.proficiency && !levelA.developing && !levelA.critical);
                    const isBEmpty = !levelB || (!levelB.master && !levelB.proficiency && !levelB.developing && !levelB.critical);
                    
                    // If one is empty and other has critical, prioritize the one with critical
                    if (isAEmpty && levelB?.critical) return 1;
                    if (isBEmpty && levelA?.critical) return -1;
                    
                    // If both are empty, maintain original order
                    if (isAEmpty && isBEmpty) return 0;
                    
                    const scoreA = (levelA?.master || 0) + (levelA?.proficiency || 0);
                    const scoreB = (levelB?.master || 0) + (levelB?.proficiency || 0);
                    
                    if (scoreA !== scoreB) {
                        return scoreA - scoreB;
                    }
                    
                    // If equal, prefer higher critical, then higher developing
                    if ((levelB?.critical || 0) !== (levelA?.critical || 0)) {
                        return (levelB?.critical || 0) - (levelA?.critical || 0);
                    }
                    if ((levelB?.developing || 0) !== (levelA?.developing || 0)) {
                        return (levelB?.developing || 0) - (levelA?.developing || 0);
                    }
                    return 0;
                });
                break;

            case 'completion-high-to-low':
                sortedChapters.sort((a, b) => (b.completion || 0) - (a.completion || 0));
                break;

            case 'completion-low-to-high':
                sortedChapters.sort((a, b) => (a.completion || 0) - (b.completion || 0));
                break;

            default:
                break;
        }

        // Update the sorted chapters only if they've changed
        if (JSON.stringify(sortedChapters) !== JSON.stringify(filteredChapters)) {
            setFilteredChapters(sortedChapters);
        }
    };



    // Single useEffect to handle all popup closures
    useEffect(() => {
        const handleClickOutside = (event) => {
            // Handle triangle popup overlay clicks
            if (event.target.classList.contains('triangle-popup-overlay')) {
                if (isStudentPopupOpen) {
                    setStudentPopupOpen(false);
                    setActiveSubtopicId(null);
                }
            }
            
            // Handle tooltip clicks outside
            if (
                isTooltipVisible &&
                tooltipRef.current && 
                !tooltipRef.current.contains(event.target) &&
                buttonRef.current && 
                !buttonRef.current.contains(event.target)
            ) {
                setIsTooltipVisible(false);
            }
        };

        // Add event listener if any popup/tooltip is open
        if (isStudentPopupOpen || isTooltipVisible) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isStudentPopupOpen, isTooltipVisible]);

    // Close the tooltip if clicked outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                tooltipRef.current && !tooltipRef.current.contains(event.target) &&
                buttonRef.current && !buttonRef.current.contains(event.target)
            ) {
                setIsTooltipVisible(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);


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

    const [studentPerformance, setStudentPerformance] = useState(null);

    useEffect(() => {
        const fetchPerformanceData = async () => {
            setIsLoader(true);
            try {
                const response = await student_performance(class_id, course_id, student_id);
                if (response?.status === "success" && response.data) {
                    setStudentPerformance(response.data);
                    setIsLoader(false);
                } else {
                    setIsLoader(false);
                }
            } catch (error) {
                console.error("Error fetching student performance:", error);
            }
        };

        fetchPerformanceData();
    }, [class_id, course_id, student_id]);
    

    const [activeSubtopicId, setActiveSubtopicId] = useState(null);
    const toggleSubtopic = (id) => {
        setActiveSubtopicId(prev => prev === id ? null : id);
    };



    const [studentData, setStudentData] = useState({
        chapter_name: "",
        student_name: "",
        student_proficiency_level: {},
        completion: 0,
        accuracy: {},
        growth: 0,
        topics: [],
        show_growth: false,
    });

    const [TopicAccuracy, setTopicAccuracy] = useState(null);

    const handleStudentClick = async (class_id, course_id, chapter_id, student_id) => {
        setStudentPopupOpen(true);
        setActiveSubtopicId(null);
        setIsLoader(true);
        try {
            const response = await chapter_student_performance_breakdown(class_id, course_id, chapter_id, student_id);

            if (response?.status === "success" && response.data) {
                console.log("Response data:", response.data);
                // const { chapter_id,chapter_name, student_name, student_proficiency_level, completion, accuracy, growth, topics } = response.data;

                // setStudentData({
                //     chapter_id,
                //     chapter_name,
                //     student_name,
                //     student_proficiency_level,
                //     completion,
                //     accuracy,
                //     growth,
                //     topics,
                // });

                // Use the chapter_id parameter if it's not in the response
                const responseChapterId = response.data.chapter_id || chapter_id;
                
                const { chapter_name, student_name, student_proficiency_level, completion, accuracy, growth, topics, show_growth } = response.data;

                setStudentData({
                    chapter_id: responseChapterId, // Use the parameter value as fallback
                    chapter_name,
                    student_name,
                    student_proficiency_level,
                    completion,
                    accuracy,
                    growth,
                    topics,
                    show_growth,
                });

                setTopicAccuracy(accuracy);
                console.log("Student performance data:", response.data);      
            }
        } catch (error) {
            console.error("Error fetching topic performance:", error);
        } finally {
            setIsLoader(false);
        }
    };


    const handleGoBack = () => {
        setIsLoader(true);
        router.back();
    };


    const [searchQuery, setSearchQuery] = useState('');
    const [filteredChapters, setFilteredChapters] = useState(studentPerformance?.chapters || []);

    useEffect(() => {
        if (searchQuery.trim() === '') {
            setFilteredChapters(studentPerformance?.chapters || []);
        } else {
            const filtered = studentPerformance?.chapters.filter((chapter) =>
                chapter.chapter_name.toLowerCase().includes(searchQuery.toLowerCase())
            );
            setFilteredChapters(filtered);
        }
    }, [searchQuery, studentPerformance?.chapters]);



    const isFirstRender = useRef(true);
    useEffect(() => {
        if (isFirstRender.current) {
            if (filteredChapters?.length > 0) {
                sortData('completion-high-to-low');
                setSelectedOption('completion-high-to-low');
                isFirstRender.current = false; // Set to false after the first render
            }
        }
    }, [filteredChapters]);




    const [activePopup, setActivePopup] = useState({
        show: false,
        type: null
    });
    const [insightsData, setInsightsData] = useState(null);
    const [showChapterInsightPopup, setShowChapterInsightPopup] = useState(false);
    const [activeInsight, setActiveInsight] = useState(null);
    const [currentInsightType, setCurrentInsightType] = useState(null);

    const handleOpenPopup = async (type) => {
        setIsLoader(true);
        const insightType = "student_overall_level";
        setCurrentInsightType(insightType); 
        
        try {
            const chapter_id = studentPerformance?.chapters?.[0]?.chapter_id || null;
            
            if (class_id && course_id && student_id && chapter_id) {
                const response = await get_student_insights(class_id, course_id, chapter_id, student_id, 0, insightType);
                if (response?.status === "success" && response.data) {
                    setInsightsData(response.data);
                } else {
                    console.error("Error fetching student insights:", response?.message || "Unknown error");
                }
            }
        } catch (error) {
            console.error("Error fetching student insights:", error);
        } finally {
            setIsLoader(false);
            setActivePopup({
                show: true,
                type
            });
        }
    };

    const handleChapterInsightPopup = async (type) => {
        console.log("Fetching chapter insights for type:", type);
        setIsLoader(true);
        const insightType = "student_chapter_level";
        setCurrentInsightType(insightType);
        
        try {
            const chapter_id = studentData.chapter_id;
            if (class_id && course_id && student_id && chapter_id) {
                const response = await get_student_insights(class_id, course_id, chapter_id, student_id, 0, insightType);
                if (response?.status === "success" && response.data) {
                const updatedInsightsData = {
                    ...response.data,
                    chapter_id: parseInt(chapter_id) // Ensure it's a number
                };
                console.log("Setting insights data with chapter_id:", updatedInsightsData.chapter_id);
                setInsightsData(updatedInsightsData);
            } else {
                console.error("Error fetching student insights:", response?.message || "Unknown error");
            }
            }
        } catch (error) {
            console.error("Error fetching student insights:", error);
        } finally {
            setIsLoader(false);
            setActivePopup({
                show: true,
                type
            });
        }
    };
                
    

    useEffect(() => {
        if (activePopup.show && activePopup.type && insightsData) {
        if (insightsData.insights && Array.isArray(insightsData.insights)) {
            const clickedInsight = insightsData.insights.find(
            insight => insight.label.toLowerCase() === activePopup.type.toLowerCase()
            );
            if (clickedInsight) {
            setActiveInsight(clickedInsight);
            }
        }
        }
    }, [activePopup, insightsData]);


    const handleDownloadIndividualReport = async () => {
        try {
            setIsDownloading(true);
            
            if (!class_id || !course_id || !student_id) {
                alert('Missing required parameters for PDF download');
                return;
            }

            console.log('Downloading individual report PDF with parameters:', {
                class_id,
                course_id,
                student_id
            });

            const response = await get_student_individual_report_pdf(class_id, course_id, student_id);

            console.log('PDF Download Response:', response);

            if (response?.status === 'success' && response.data?.url) {
                // Create a temporary link to download the PDF
                const link = document.createElement('a');
                link.href = response.data.url;
                link.download = `student_individual_report_${student_id}.pdf`;
                link.target = '_blank';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            } else {
                console.error('PDF download failed:', response);
                alert(`Failed to download PDF. ${response?.message || 'Please try again.'}`);
            }
        } catch (error) {
            console.error('Error downloading individual report PDF:', error);
            alert(`Error downloading PDF: ${error.message}`);
        } finally {
            setIsDownloading(false);
        }
    };


    const handleGoInsightsStudentOverall = () => {
        setIsLoader(true);
        const insightType = "student_overall_level";
        const firstChapterId = studentPerformance?.chapters?.[0]?.chapter_id;
        router.push(`/teacher/insights?class_id=${class_id}&course_id=${course_id}&student_id=${student_id}&chapter_id=${firstChapterId}&insight_type=${insightType}`);
    };

    const handleGoInsightsStudentChapter = () => {
        setIsLoader(true);
        const insightType = "student_chapter_level";
        const chapter_id = studentData.chapter_id;  
        router.push(`/teacher/insights?class_id=${class_id}&course_id=${course_id}&student_id=${student_id}&chapter_id=${chapter_id}&insight_type=${insightType}`);
    };


    return (
        <div className="child-page">
            <div className="class-overview-header">
                <div className="classheading">
                    <button onClick={handleGoBack} style={{ cursor: 'pointer' }}>
                        <Image src={Left} alt="Back Icon" width={20} height={20} />
                    </button>
                    {studentPerformance?.student_name ? (
                        <h2>{studentPerformance.student_name.charAt(0).toUpperCase() + studentPerformance.student_name.slice(1)}</h2>
                    ) : (
                        <Skeleton width="250px" height="40px" />
                    )}
                </div>
                <button 
                    className="popupDownloadbtn" 
                    onClick={handleDownloadIndividualReport}
                    disabled={isDownloading}
                    style={{ opacity: isDownloading ? 0.6 : 1 }}
                >
                    <Image src={DownloadPopup} alt="download" width={30} height={30} />
                </button>
            </div>

            {/* Overall Performance Cards */}
            <div className="reportpercent-main-container">
                {/* Proficiency Level */}
                <div className="reportpercentbg1" 
                onClick={() => handleOpenPopup('proficiency')}
                style={{cursor:'pointer'}} >
                    <div className='metric-title-container'>
                        <span className='metric-title'>Overall Proficiency Level</span>
                        <div className="tch_repo_tooltip-container">
                            <Image src={Issue} alt="Issue" width={20} height={20} />
                            <div className="tch_repo_tooltip" style={{ left: '-80px', width: '250px' }}>
                                <h3>Proficiency</h3>
                                <p style={{ fontSize: '11px' }}>Represents the distribution across different proficiency levels. Eg. -</p>
                                <ProgressBar style={{ height: '15px', borderRadius: '5px', margin: '5px 0px' }}>
                                    {studentPerformance?.school_version !== 2 && (
                                        <ProgressBar now={14} key={1} style={{ backgroundColor: '#24AD60' }} label={<span style={{ fontSize: '7px', fontWeight: '700' }}>14%</span>} />
                                    )}
                                    <ProgressBar now={7} key={2} style={{ backgroundColor: '#9DCA45' }} label={<span style={{ fontSize: '7px', fontWeight: '700' }}>7%</span>} />
                                    <ProgressBar now={15} key={3} style={{ backgroundColor: '#FFCA28' }} label={<span style={{ fontSize: '7px', fontWeight: '700' }}>15%</span>} />
                                    <ProgressBar now={64} key={4} style={{ backgroundColor: '#FD6845' }} label={<span style={{ fontSize: '7px', fontWeight: '700' }}>64%</span>} />
                                </ProgressBar>
                                <p style={{ fontSize: '11px' }}>
                                    The above figure means out of total attempted units, {studentPerformance?.school_version !== 2 ? '14% are Mastered, ' : ''}8% are Proficient, 15% are Developing and 64% are in Critical zone.
                                </p>
                                <p style={{ fontSize: '11px' }}> <b>Note:</b> Proficiency may not total 100% due to rounding.</p>
                            </div>
                        </div>
                    </div>

                    <div style={{ width: '100%' }}>
                    {studentPerformance ? (
                        <ProgressBar className="report-progress-bar">
                            {studentPerformance?.school_version !== 2 && (
                                <ProgressBar now={studentPerformance?.student_proficiency_level.master * 100} style={{ backgroundColor: '#24AD60' }} label={Math.floor(studentPerformance?.student_proficiency_level.master * 100) >= 10 ? <span style={{ fontSize: '14px', fontWeight: '700' }} >{Math.floor(studentPerformance?.student_proficiency_level.master * 100)}% </span> : ''} />
                            )}
                            <ProgressBar now={studentPerformance?.student_proficiency_level.proficiency * 100} style={{ backgroundColor: '#9DCA45' }} label={Math.floor(studentPerformance?.student_proficiency_level.proficiency * 100) >= 10 ? <span style={{ fontSize: '14px', fontWeight: '700' }} >{Math.floor(studentPerformance?.student_proficiency_level.proficiency * 100)}% </span> : ''} />
                            <ProgressBar now={studentPerformance?.student_proficiency_level.developing * 100} style={{ backgroundColor: '#FFCA28' }} label={Math.floor(studentPerformance?.student_proficiency_level.developing * 100) >= 10 ? <span style={{ fontSize: '14px', fontWeight: '700' }} >{Math.floor(studentPerformance?.student_proficiency_level.developing * 100)}% </span> : ''} />
                            <ProgressBar now={studentPerformance?.student_proficiency_level.critical * 100} style={{ backgroundColor: '#FD6845' }} label={Math.floor(studentPerformance?.student_proficiency_level.critical * 100) >= 10 ? <span style={{ fontSize: '14px', fontWeight: '700' }} >{Math.floor(studentPerformance?.student_proficiency_level.critical * 100)}% </span> : ''} />
                        </ProgressBar>
                    ) : (
                        <Skeleton width="100%" height="40px" />
                    )}
                    </div>

                    <div className="Report-chart-Legend">
                        {studentPerformance?.school_version !== 2 && (
                            <p style={{ fontSize: '12px' }}><span style={{ backgroundColor: '#24AD60' }}></span>Master</p>
                        )}
                        <p style={{ fontSize: '12px' }}><span style={{ backgroundColor: '#9DCA45' }}></span> Proficient</p>
                        <p style={{ fontSize: '12px' }}><span style={{ backgroundColor: '#FFCA28' }}></span> Developing</p>
                        <p style={{ fontSize: '12px' }}><span style={{ backgroundColor: '#FD6845' }}></span> Critical</p>
                    </div>
                </div>


                <div className="reportpercent-two-container">

                    <div className="reportpercentbg2"
                    onClick={() => handleOpenPopup('completion')}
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
                        {studentPerformance ? (
                            <div className='dfjs reportmainpercent'>
                                <p style={{ color: "#3EA8FF" }}>{Math.floor((studentPerformance?.completion * 100).toFixed(0))}% </p>
                                <div  className='completioncircle'>
                                    <CircularProgressbar
                                        value={studentPerformance?.completion * 100}
                                        strokeWidth={25}
                                        styles={buildStyles({ 
                                        pathColor: `#3EA8FF`, 
                                        textColor: '#3EA8FF', 
                                        trailColor: '#DAE1E8' 
                                        })}
                                    />
                                </div>
                            </div>
                        ) : (
                            <Skeleton width="100%" height="40px" />
                        )}
                    </div>

                    <div className="reportpercentbg3" 
                    // onClick={() => handleOpenPopup('accuracy')}
                    onClick={handleOverallAccuracyClick}
                    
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

                        {studentPerformance? (
                            <div className='dfjs reportmainpercent'>
                                <p style={{ color: '#1C4CC3' }}>{Math.floor(studentPerformance?.accuracy.overall_accuracy * 100)}% </p>
                                <Image src={ReportVector} alt="ReportVector" width={50} height={50} />
                            </div>
                        ) : (
                            <Skeleton width="100%" height="40px" />
                        )}
                    </div>

                    {studentPerformance?.show_growth && (
                        <div className="reportpercentbg4"
                        onClick={() => handleOpenPopup('growth')}
                        style={{cursor:'pointer'}} >
                            <div className='metric-title-container'>
                                <span  className='metric-title'>Growth</span>
                                <div className="tch_repo_tooltip-container">
                                    <Image src={Issue} alt="Issue" width={20} height={20} />
                                    <div className="tch_repo_tooltip">
                                        <h3>Growth</h3>
                                        <p>% increase in proficiency level</p>
                                    </div>
                                </div>
                            </div>
                            {studentPerformance ? (
                                <div className='dfjs reportmainpercent'>
                                    <p style={{ color: '#24AD60' }}>{Math.floor((studentPerformance?.growth * 100).toFixed(2))}%</p>
                                    <Image src={ReportGrow} alt="ReportGrow" width={40} height={40} />
                                </div>
                            ) : (
                                <Skeleton width="100%" height="40px" />
                            )}
                        </div>
                    )}

                </div>
            </div>

            {/* Chapters Section */}
            <div className='report-filters-tabs'>
                <h3 className='triangle-popup-heading'>Chapters ({studentPerformance?.chapters.length})</h3>
                <div className="chart-Legend" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>

                    <div className="report-search-container">
                        <div className="report-search-icon"><Image src={ReportSearch} alt="Issue" width={20} height={20} /></div>
                        <input type="text" className="report-search-input" placeholder="Search" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                    </div>

                    <div style={{ fontSize: '12px' , cursor:'pointer' }}  onClick={handleTooltipToggle}>
                        <div className="tch_repo_tooltip-container-click" style={{ marginRight: '5px' }} ref={buttonRef}>
                            <Image src={ReportShot}
                                alt="Issue"
                                width={15}
                                height={15}
                            />

                            {isTooltipVisible && (
                                <div className="tch_repo_tooltip-click" ref={tooltipRef}>
                                    <div
                                        className="chart-Legend"
                                        style={{
                                            display: 'flex',
                                            alignItems: 'flex-start',
                                            flexDirection: 'column',
                                        }}
                                    >
                                        {options.map((option, index) => (
                                            <p
                                                key={index}
                                                id={option.id}
                                                className={selectedOption === option.id ? 'active' : ''}
                                                style={{ fontSize: '13px', cursor: 'pointer', padding: '8px', width: '100%', margin: '0px' }}
                                                onClick={() => handleSelectOption(option.id)}
                                            >
                                                {option.label}
                                            </p>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                        Sort by
                    </div>

                    <button className="insights-button" onClick={handleGoInsightsStudentOverall}>
                        <Image src={Ai_button} alt="Ai button" width={28} height={28} />
                        <p style={{ margin: 0, fontSize: '14px', color: '#fff' }}>Insights</p>
                    </button>
                </div>
            </div>

            {/* Chapters List */}
            <div>
                {filteredChapters.length > 0 ? (
                    filteredChapters.map((chapter, index) => (
                        <div key={index} className="chart-section topic-title mb20" onClick={() => handleStudentClick(class_id, course_id, chapter.chapter_id, student_id)} style={{ cursor: 'pointer' }}>
                            <div className="assignment" style={{ width: '30%' }}>
                                <div className="textnone" style={{ height: '40px', width: '50px', marginLeft: '-5px' }}>
                                    <Image src={ReportChapter} alt="Chapter Icon" width={50} height={50} />
                                </div>
                                <p className="report-chapter-name">{chapter.chapter_name}</p>
                            </div>

                            {/* Completion */}
                            <div className='dfa' style={{ gap: '10px', width: '15%' }}>
                                
                                <div className='textnone dfa' style={{ gap: '10px'}} >
                                    {(chapter.flag || chapter.badge) ? (
                                        <>
                                            {chapter.flag && (
                                                <div className="tch_repo_tooltip-container">
                                                    <Image src={ReportFlag} alt="Flag" width={20} height={20} />
                                                    <div className="tch_repo_tooltip">
                                                        <h3>Flag</h3>
                                                        <p>Areas/Students needing improvement</p>
                                                    </div>
                                                </div>
                                            )}
                                            {chapter.badge && (
                                                <div className="tch_repo_tooltip-container">
                                                    <Image src={ReportBadge} alt="Badge" width={20} height={20} />
                                                    <div className="tch_repo_tooltip">
                                                        <h3>Badges</h3>
                                                        <p>Areas/Students with excellent completion and proficiency</p>
                                                    </div>
                                                </div>
                                            )}
                                        </>
                                    ) : (
                                        <div style={{ width: '20px', height: '20px' }} />
                                    )}

                                    <span className="subheading" style={{ fontSize: '12px' }}>Completion</span>
                                </div>
                                
                                <div style={{ width: 40 }}>
                                    <CircularProgressbar
                                        value={chapter.completion * 100}
                                        text={`${(chapter.completion * 100).toFixed(0)}%`}
                                        strokeWidth={10}
                                        styles={buildStyles({ textSize: '24px', pathColor: `#6166AE`, textColor: '#6166AE', trailColor: '#E0E0E0' })}
                                    />
                                </div>
                            </div>

                            {/* Proficiency */}

                            <div className='df' style={{ width: '30%' }}>
                                <p className="subheading" style={{ fontSize: "12px" }}>Proficiency</p>
                                <div style={{ width: '100%' }}>
                                    <ProgressBar style={{ height: '20px', borderRadius: '5px' }}>
                                        {studentPerformance?.school_version !== 2 && (
                                            <ProgressBar now={chapter?.chapter_proficiency_level.master * 100} style={{ backgroundColor: '#24AD60' }} label={Math.floor(chapter?.chapter_proficiency_level.master * 100) >= 10 ? <span style={{ fontSize: '12px', fontWeight: '700' }} >{Math.floor(chapter?.chapter_proficiency_level.master * 100)}% </span> : ''} />
                                        )}
                                        <ProgressBar now={chapter?.chapter_proficiency_level.proficiency * 100} style={{ backgroundColor: '#9DCA45' }} label={Math.floor(chapter?.chapter_proficiency_level.proficiency * 100) >= 10 ? <span style={{ fontSize: '12px', fontWeight: '700' }}>{Math.floor(chapter?.chapter_proficiency_level.proficiency * 100)}% </span> : ''} />
                                        <ProgressBar now={chapter?.chapter_proficiency_level.developing * 100} style={{ backgroundColor: '#FFCA28' }} label={Math.floor(chapter?.chapter_proficiency_level.developing * 100) >= 10 ? <span style={{ fontSize: '12px', fontWeight: '700' }}>{Math.floor(chapter?.chapter_proficiency_level.developing * 100)}% </span> : ''} />
                                        <ProgressBar now={chapter?.chapter_proficiency_level.critical * 100} style={{ backgroundColor: '#FD6845' }} label={Math.floor(chapter?.chapter_proficiency_level.critical * 100) >= 10 ? <span style={{ fontSize: '12px', fontWeight: '700' }}>{Math.floor(chapter?.chapter_proficiency_level.critical * 100)}% </span> : ''} />
                                    </ProgressBar>
                                </div>
                            </div>


                            <div style={{ width: '13%', marginTop: '25px' }}>
                                <button className='viewReportBtn'>
                                    View Reports
                                    <Image className='textnone' src={ReportBtn} alt="Issue" width={20} height={20} />
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p style={{ textAlign: 'center', marginTop: '20px' }}>No chapters found.</p>
                )}
            </div>


            {/* ========================================================== */}
            {/* --------------- Student Performance Popup ---------------- */}
            {/* ========================================================== */}
            {isStudentPopupOpen && (
                <div className="triangle-popup-overlay">
                    <div className="triangle-popup-box">
                        <div >
                            <div className="dfjs " style={{ marginBottom: '30px' }}>
                                <h3 className="dfa triangle-popup-heading">
                                    {/* add chapter name here */}
                                    {studentData.chapter_name}
                                    {/* <b>{studentData.student_name} </b> &nbsp; | {studentData.chapter_name} */}
                                    <div className="tch_repo_tooltip-container" style={{ marginLeft: '10px' }}>
                                        <Image src={Issue} alt="Issue" width={20} height={20} />
                                        <div className="tch_repo_tooltip" style={{ left: '100px', width: '270px' }}>
                                                <h3>Proficiency</h3>
                                                <p style={{ fontSize: '11px' }}>Represents the distribution across different proficiency levels. Eg. -</p>
                                                <ProgressBar style={{ height: '15px', borderRadius: '5px', margin: '5px 0px' }}>
                                                    {studentPerformance?.school_version !== 2 && (
                                                        <ProgressBar now={14} key={1} style={{ backgroundColor: '#24AD60' }} label={14 >= 10 ? <span style={{ fontSize: '7px', fontWeight: '700' }}>14%</span> : ''} />
                                                    )}
                                                    <ProgressBar now={7} key={2} style={{ backgroundColor: '#9DCA45' }} label={7 >= 10 ? <span style={{ fontSize: '7px', fontWeight: '700' }}>7%</span> : ''} />
                                                    <ProgressBar now={15} key={3} style={{ backgroundColor: '#FFCA28' }} label={15 >= 10 ? <span style={{ fontSize: '7px', fontWeight: '700' }}>15%</span> : ''} />
                                                    <ProgressBar now={64} key={4} style={{ backgroundColor: '#FD6845' }} label={64 >= 10 ? <span style={{ fontSize: '7px', fontWeight: '700' }}>64%</span> : ''} />
                                                </ProgressBar>
                                                <p style={{ fontSize: '11px' }}>
                                                    The above figure means out of total attempted units, {studentPerformance?.school_version !== 2 ? '14% are Mastered, ' : ''}8% are Proficient, 15% are Developing and 64% are in Critical zone.
                                                </p>
                                                <p style={{ fontSize: '11px' }}> <b>Note:</b> Proficiency may not total 100% due to rounding.</p>

                                                <div style={{ margin: '5px 0px' }}>
                                                    <h3 style={{ margin: '0px' }}>Completion</h3>
                                                    <p>% of units completed out of total assigned units</p>
                                                </div>
                                                <div style={{ margin: '5px 0px' }}>
                                                    <h3 style={{ margin: '0px' }}>Accuracy</h3>
                                                    <p>% of correct attempts out of total attempts in it</p>
                                                </div>
                                                {studentData?.show_growth && (
                                                    <div style={{ margin: '5px 0px' }}>
                                                        <h3 style={{ margin: '0px' }}>Growth</h3>
                                                        <p>% increase in proficiency level</p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                </h3>
                                <button
                                    className="close-button"
                                    onClick={() => {
                                        setStudentPopupOpen(false);
                                        setActiveSubtopicId(null); // Reset toggle state when closing popup
                                    }}
                                >
                                    {" "}
                                    <RxCross2 />{" "}
                                </button>
                            </div>

                            {/* Chapter Performance */}
                            <div className="reportpercent-main-container ">


                                <div className="reportpercentbg1"
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => handleChapterInsightPopup('proficiency')}
                                >
                                    <div className='metric-title-container'>
                                        <span className='metric-title'>Chapter Proficiency Level</span>
                                    </div>
                                    <div style={{ width: '100%' }}>
                                        <ProgressBar className='report-progress-bar'>
                                            {studentPerformance?.school_version !== 2 && (
                                                <ProgressBar
                                                    now={studentData.student_proficiency_level.master * 100}
                                                    key={1}
                                                    style={{ backgroundColor: '#24AD60' }}
                                                    label={Math.floor(studentData?.student_proficiency_level.master * 100) >= 10 ? <span style={{ fontSize: '14px', fontWeight: '700' }}>
                                                        {Math.floor(studentData?.student_proficiency_level.master * 100)}%</span> : ''}
                                                />
                                            )}
                                            <ProgressBar
                                                now={studentData.student_proficiency_level.proficiency * 100}
                                                key={2}
                                                style={{ backgroundColor: '#9DCA45' }}
                                                label={Math.floor(studentData?.student_proficiency_level.proficiency * 100) >= 10 ? <span style={{ fontSize: '14px', fontWeight: '700' }}>  {Math.floor(studentData?.student_proficiency_level.proficiency * 100)}%</span> : ''}
                                            />
                                            <ProgressBar
                                                now={studentData.student_proficiency_level.developing * 100}
                                                key={3}
                                                style={{ backgroundColor: '#FFCA28' }}
                                                label={Math.floor(studentData?.student_proficiency_level.developing * 100) >= 10 ? <span style={{ fontSize: '14px', fontWeight: '700' }}> {Math.floor(studentData?.student_proficiency_level.developing * 100)}%</span> : ''}
                                            />
                                            <ProgressBar
                                                now={studentData.student_proficiency_level.critical * 100}
                                                key={4}
                                                style={{ backgroundColor: '#FD6845' }}
                                                label={Math.floor(studentData?.student_proficiency_level.critical * 100) >= 10 ? <span style={{ fontSize: '14px', fontWeight: '700' }}>{Math.floor(studentData?.student_proficiency_level.critical * 100)}%</span> : ''}
                                            />
                                        </ProgressBar>
                                    </div>

                                    
                                    <div className="chart-Legend" style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%', justifyContent: 'flex-end' }}>
                                        {studentPerformance?.school_version !== 2 && (
                                            <p style={{ fontSize: '12px' }}><span style={{ backgroundColor: '#24AD60' }}></span>Master</p>
                                        )}
                                        <p style={{ fontSize: '12px' }}><span style={{ backgroundColor: '#9DCA45' }}></span> Proficient</p>
                                        <p style={{ fontSize: '12px' }}><span style={{ backgroundColor: '#FFCA28' }}></span> Developing</p>
                                        <p style={{ fontSize: '12px' }}><span style={{ backgroundColor: '#FD6845' }}></span> Critical</p>
                                    </div>
                                </div>


                                <div className="reportpercent-two-container">

                                    <div  className="reportpercentbg2" 
                                    style={{ cursor: 'pointer' }}
                                     onClick={() => handleChapterInsightPopup('completion')}
                                    >
                                        <div className='metric-title-container'  >
                                            <span className='metric-title'>Completion</span>
                                        </div>
                                        <div className='dfjs reportmainpercent'>
                                            <p style={{ color: '#3EA8FF' }}>{Math.floor((studentData.completion * 100).toFixed(2))}%</p>
                                            <div  className='completioncircle'>
                                                <CircularProgressbar
                                                    value={studentData.completion * 100}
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

                                    <div className="reportpercentbg3" 
                                    // onClick={() => handleChapterInsightPopup('accuracy')}
                                    onClick={handleTopicAccuracyClick}
                                    
                                    >
                                        <div className='metric-title-container'>
                                            <span className='metric-title'>Accuracy</span>
                                        </div>
                                        <div className='dfjs reportmainpercent'>
                                            <p style={{ color: '#1C4CC3' }}>{Math.floor((studentData.accuracy.overall_accuracy * 100).toFixed(2))}%</p>
                                            <Image src={ReportVector} alt="ReportVector" width={40} height={40} />
                                        </div>
                                    </div>

                                
                                    {studentData?.show_growth && (
                                        <div className="reportpercentbg4"
                                        style={{ cursor: 'pointer' }}
                                         onClick={() => handleChapterInsightPopup('growth')}
                                        >
                                            <div className='metric-title-container'>
                                                <span  className='metric-title'>Growth</span>
                                            </div>
                                            <div className='dfjs reportmainpercent'>
                                                <p style={{ color: '#24AD60' }}>{Math.floor((studentData.growth * 100).toFixed(2))}%</p>
                                                <Image src={ReportGrow} alt="ReportGrow" width={40} height={40} />
                                            </div>
                                        </div>
                                    )}

                                </div>
                            </div>

                            {/* Subtopics */}
                            <div className="triangle-popup-subtopics mt20 mb20">
                                <div className="dfjs mb20">
                                    <h3 className="triangle-popup-heading">Topics ({studentData.topics.length})</h3>
                                    <button className="insights-button" onClick={handleGoInsightsStudentChapter}>
                                        <Image src={Ai_button} alt="Ai button" width={28} height={28} />
                                        <p style={{ margin: 0, fontSize: '14px', color: '#fff' }}>Insights</p>
                                    </button>
                                </div>
                                <div className="subtopic-container">
                                    {studentData.topics.map((topic) => (
                                        <SubtopicBox
                                            key={topic.topic_id}
                                            id={topic.topic_id}
                                            title={topic.topic_name}
                                            status={topic.category === "master" ? "mastery" : topic.category}
                                            activeSubtopicId={activeSubtopicId}
                                            toggleSubtopic={toggleSubtopic}
                                            paaFeedback={topic.paa_feedback}
                                            preCategory={topic.pre_category}
                                            lu_ids={topic.lu_ids}
                                            studentData={studentData}
                                            borderCardLu={borderCardLu}
                                        />
                                    ))}
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            )}

            <ProficiencyPopupModal
                show={activePopup.show}
                onHide={() => setActivePopup({ show: false, type: null })}
                type={activePopup.type}
                insightsData={insightsData}
                activeInsight={activeInsight}
                insight_type={currentInsightType}
            />



            {/* Accuracy Popup */}
            <Modal show={showAccuracyModal} onHide={() => setShowAccuracyModal(false)} centered>
                <div className="tch-modal-content-accuracy">
                    <div className="dfjs">
                        <h3>{accuracyModalData?.title || "Accuracy"}</h3>
                        <button
                            className="close-button"
                            onClick={() => setShowAccuracyModal(false)}
                        >
                            <RxCross2 />
                        </button>
                    </div>

                    <div className="summary">
                        <p>Total Question Attempted <span className="highlight">{accuracyModalData?.data?.total_questions_attempted}</span></p>
                        <p>Overall Accuracy <span className="highlight">{Math.floor(accuracyModalData?.data?.overall_accuracy * 100)}%</span></p>
                    </div>

                    <div className="accuracy-container">
                        <div className="accuracy-box-blue">
                            <div className="accuracy-text">
                                <Image src={ReportBlurMan} alt='book' width={50} height={50} />
                                <div>
                                    <span className="accuracy-text-span">{Math.floor(accuracyModalData?.data?.level_1_accuracy * 100)}%</span>
                                    <p className="accuracy-text-p">Remember & Understand (Basic)</p>
                                </div>
                            </div>
                        </div>
                        <div className="accuracy-box-orange">
                            <div className="accuracy-text">
                                <Image src={ReportRedMan} alt='book' width={50} height={50} />
                                <div>
                                    <span className="accuracy-text-span">{Math.floor(accuracyModalData?.data?.level_2_accuracy * 100)}%</span>
                                    <p className="accuracy-text-p">Apply & Analyze (Advanced)</p>
                                </div>               
                            </div>
                        </div>
                    </div>
                </div>
            </Modal>




            {isLoader ? <Loader /> : ""}
        </div>
    );

};

export default StudentPerformance;