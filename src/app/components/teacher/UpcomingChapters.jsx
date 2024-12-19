'use client';
import React, { useState, useEffect, useMemo } from 'react';
import Select from 'react-select';
import { FiChevronDown } from 'react-icons/fi';
import Image from 'next/image';
import Left from '../../../../public/images/teacher/left.svg';
import Chapter from '../../../../public/images/teacher/Chapter.svg';
import { useUpcomingChapters } from '../../hooks/teacher/useUpcomingChapters';
import { useSearchParams, useRouter } from "next/navigation";
import StartChapterModal from './modals/StartChapterModal';
import { useChapterData } from '../../hooks/teacher/useChapterData';
import ClassDropdown from "./ClassDropdown";

const UpcomingChapter = () => {
    const router = useRouter();
    const [activeModal, setActiveModal] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedClass, setSelectedClass] = useState(null); // Holds the selected dropdown value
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
    
    const { UpcomingChaptersList, loading: UpcomingChapterLoading, error: UpcomingChapterError } = useUpcomingChapters(classId, courseId);
    const { ChapterData, loading, error, fetchData } = useChapterData();
    
    const chapterList = UpcomingChaptersList?.upcoming_chapters.map((chapter) => ({
        chapter_id: chapter.chapter_id,
        name: chapter.chapter_name,
        number: chapter.topics_count.toString(),       // Topics count
        assignment: chapter.assignments_count.toString(), // Assignments count
        multimedia: chapter.multimedia_count.toString()   // Multimedia count
    }));

    const upcoming_chapters_count = UpcomingChaptersList?.upcoming_chapters_count;

    const handleStartChapterClick = (chapter) => {
        setActiveModal('startChapter');
        fetchData(classId, courseId, chapter.chapter_id, chapter.chapter_name, selectedClass.label);
    };

    const closeModal = () => {
        setActiveModal(null);
    };

    const handleViewDetails = (chapterId, classId, courseId) => {
        router.push(`/teacher/chapter_details?chapter_id=${chapterId}&class_id=${classId}&course_id=${courseId}`);
      };


      const handleClassSelect = (newSectionId, newCourseId, selectedOption) => {
        setClassId(newSectionId);
        setCourseId(newCourseId);
        setSelectedClass(selectedOption);  // Update selected class
    };
    return (
        <div className="class-overview-container">
            {/* Header Section */}
            <div className="class-overview-header">
                <div className="classheading">
                    <span onClick={() => router.back()} style={{ cursor: 'pointer' }}>
                        <Image src={Left} alt="Back Icon" width={20} height={20} />
                    </span>
                    <h2>Upcoming Chapters ({upcoming_chapters_count})</h2>
                </div>
                
                <ClassDropdown onClassChange={handleClassSelect} />
            </div>

            {/* Students Table Section */}
            <div className="students-table-container">
                <table className="students-table">
                    <thead>
                        <tr>
                            <th>Chapter name</th>
                            <th># of Topics</th>
                            <th># of Resources</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {chapterList?.map((chapter, index) => (
                            <tr key={index}>
                                <td className="student-name">
                                    <div className="student-info">
                                        <div className="icon-container">
                                            <Image src={Chapter} alt="Student Icon" width={30} height={30} />
                                        </div>
                                        <span className="class-name">{chapter.name}</span>
                                    </div>
                                </td>
                                <td className="learning-index">
                                    <span className="class-students">{chapter.number}</span>
                                </td>
                                <td className="class-students">
                                    <div className="resources-info">
                                        <span> Assignment - {chapter.assignment}</span>
                                        <span className="vertical-line"></span>
                                        <span> Multimedia - {chapter.multimedia}</span>
                                    </div>
                                </td>
                                <td className="action">
                                    <button className="starting-button" onClick={() => handleViewDetails(chapter.chapter_id, classId, courseId) }>Manual Assign</button>

                                    <button className="start-task-button" onClick={() =>
                                        handleStartChapterClick({
                                            chapter_id: chapter.chapter_id,
                                            chapter_name: chapter.name,
                                        })
                                    }>Start Chapter</button>
                                </td>
                            </tr>
                        ))}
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

export default UpcomingChapter;