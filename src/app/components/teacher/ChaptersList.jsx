'use client';
import '../../../../public/style/teacher.css';
import React, { useState, useEffect } from 'react';
import Select from 'react-select';
import { FiChevronDown } from 'react-icons/fi';
import Image from 'next/image';
import Left from '../../../../public/images/teacher/left.svg';
import Chapter from '../../../../public/images/teacher/Chapter.svg';
import { useChaptersList } from '../../hooks/teacher/useChaptersList';
import { useSearchParams, useRouter } from "next/navigation";
import ClassDropdown from "./ClassDropdown";
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import ProgressBar from '@ramonak/react-progress-bar';
import StartChapterModal from './modals/StartChapterModal';
import { useChapterData } from '../../hooks/teacher/useChapterData';
// import Loader from "../Loader";
import Skeleton from '../../components/Skeleton';

const ChaptersList = () => {
    const router = useRouter();
    const [activeModal, setActiveModal] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedClass, setSelectedClass] = useState(null);
    const [classId, setClassId] = useState(null); // Class ID for fetching data
    const [courseId, setCourseId] = useState(null); // Course ID for fetching data

    useEffect(() => {
        const searchParams = new URLSearchParams(window.location.search);
        const class_id = parseInt(searchParams.get('class_id'), 10);
        const course_id = parseInt(searchParams.get('course_id'), 10);

        if (class_id && course_id) {
            setClassId(class_id);
            setCourseId(course_id);
        }
    }, []);

    const { ChaptersList, loading: chaptersLoading, error: chaptersError } = useChaptersList(classId, courseId);
    const { ChapterData, loading, error, fetchData } = useChapterData();

    const handleClassSelect = (newSectionId, newCourseId, selectedOption) => {
        setClassId(newSectionId);
        setCourseId(newCourseId);
        setSelectedClass(selectedOption);  // Update selected class
    };

    const chapterData = ChaptersList?.chapters?.map((chapter) => ({
        name: chapter.chapter_name,
        number: chapter.topics_count.toString(),       // Topics count
        completion_rate: chapter.completion_rate, // Assignments count
        learning_index: chapter.learning_index   // Multimedia count
    }));

    const chapters_count = ChaptersList?.chapters_count;


    const handleStartChapterClick = (chapter) => {
        setActiveModal('startChapter');
        fetchData(classId, courseId, chapter.chapter_id, chapter.chapter_name);
    };

    const closeModal = () => {
        setActiveModal(null);
    };

    const handleViewDetails = (chapterId, classId, courseId) => {
        router.push(`/teacher/chapter_details?chapter_id=${chapterId}&class_id=${classId}&course_id=${courseId}`);
    };

    return (
        <div className="class-overview-container">
            {/* {chaptersLoading ? <Loader /> : ''} */}
            <div className="class-overview-header">
                <div className="classheading">
                    <span onClick={() => router.back()} style={{ cursor: 'pointer' }}>
                        <Image src={Left} alt="Back Icon" width={20} height={20} />
                    </span>
                    <h2>Total Chapters ({chapters_count})</h2>
                </div>

                <ClassDropdown onClassChange={handleClassSelect} />
            </div>

            {/* Students Table Section */}
            <div className="students-table-container">
                <table className="students-table">
                    <thead>
                        <tr>
                            <th style={{textAlign:'left'}}>Chapter name</th>
                            <th>Completion Rate (C.R.)</th>
                            <th>Learning Index (L.I.)</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {chaptersLoading ? (
                            Array.from({ length: 5 }).map((_, index) => (
                                <tr key={index}>
                                    <td className="student-name">
                                        <div className="student-info">
                                            <div className="icon-container">
                                                <Skeleton width="30px" height="30px" borderRadius="50%" />
                                            </div>
                                            <Skeleton width="100px" height="20px" style={{ marginLeft: '10px' }} />
                                        </div>
                                    </td>
                                    <td className="concept-reach">
                                        <Skeleton width="50px" height="50px" borderRadius="50%" />
                                    </td>
                                    <td className="learning-index">
                                        <Skeleton width="80px" height="10px" style={{ marginBottom: '5px' }} />
                                        <Skeleton width="100%" height="10px" />
                                    </td>
                                    <td className="class-students">
                                        <Skeleton width="120px" height="15px" />
                                    </td>
                                </tr>
                            ))
                        ) : (
                            ChaptersList?.chapters?.map((chapter, index) => (
                                <tr key={index}>
                                    <td className="student-name">
                                        <div className="student-info">
                                            <div className="icon-container">
                                                <Image src={Chapter} alt="Student Icon" width={30} height={30} />
                                            </div>
                                            <span className="class-name" style={{ cursor: 'pointer' }}  onClick={() => handleViewDetails(chapter.chapter_id, classId, courseId)}>{chapter.chapter_name}</span>
                                        </div>
                                    </td>
                                    <td >
                                        <div className='dfjc'>
                                            <div className="circular-progress-container">
                                                <CircularProgressbar
                                                    value={chapter.completion_rate}
                                                    text={chapter.completion_rate == null ? 'N/A':`${chapter.completion_rate}%`}
                                                    styles={buildStyles({
                                                        textSize: '24px',
                                                        pathColor: '#6166AE',
                                                        textColor: '#6166AE',
                                                        trailColor: '#e0e0e0',
                                                    })}
                                                    style={{ width: '30px' }} 
                                                />
                                            </div>
                                        </div>
                                    </td>
                                    <td className="learning-index">
                                        <div className="progress-header">
                                            <span className="learning-index-label">Learning Index</span>
                                            <span className="learning-index-percentage">
                                                
                                            {chapter.learning_index == null ? 'N/A':`${chapter.learning_index}%`}
                                                
                                                {/* {chapter.learning_index}% */}
                                                </span>
                                        </div>
                                        <ProgressBar
                                            completed={chapter.learning_index}
                                            height="10px"
                                            bgColor="#6166AE"
                                            baseBgColor="#e0e0e0"
                                            isLabelVisible={false}
                                            labelColor="#6166AE"
                                            maxCompleted={100}
                                        />
                                    </td>
                                    <td className="action" style={{display:'flex', justifyContent:'flex-end', marginTop:'10px'}}>
                                        {/* Conditionally render buttons based on chapter status */}
                                        {chapter.status === "upcoming" && (
                                            <>
                                                <button
                                                    className="starting-button"
                                                    onClick={() => handleViewDetails(chapter.chapter_id, classId, courseId)}
                                                >
                                                    Manual Assign
                                                </button>
                                                <button
                                                    className="start-task-button"
                                                    onClick={() =>
                                                        handleStartChapterClick({
                                                            chapter_id: chapter.chapter_id,
                                                            chapter_name: chapter.chapter_name,
                                                        })
                                                    }
                                                >
                                                    Start Chapter
                                                </button>
                                            </>
                                        )}
                                        {(chapter.status === "completed" || chapter.status === "ongoing") && (
                                           
                                           <>
                                           <div>

                                           </div>

                                           <button
                                                className="view-report-button"
                                                onClick={() => handleViewReportClick(chapter.chapter_id)}
                                            >
                                                View Report
                                            </button>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* End Chapter Modal */}
            {activeModal === 'startChapter' && (
                <StartChapterModal
                    isOpen={true}
                    onClose={closeModal}
                    ChapterData={ChapterData}
                />
            )}
        </div>
    );
};

export default ChaptersList;