
'use client';
import React, { useState, useEffect } from 'react';
import Select from 'react-select';
import { FiChevronDown, FiChevronRight } from 'react-icons/fi';
import Image from 'next/image';
import Left from '../../../../public/images/teacher/left.svg';
import AssignmentIcon from '../../../../public/images/teacher/CRQ.svg';
import VideoIcon from '../../../../public/images/teacher/CRQ.svg';
import Up from '../../../../public/images/teacher/up.svg';
import Down from '../../../../public/images/teacher/Down.svg';
import DataAnalytics from '../../../../public/images/teacher/DataAnalyticsHover.svg';
import { useSearchParams, useRouter } from "next/navigation";

import { useChapterData } from '../../hooks/teacher/useChapterData';
import { toast } from 'react-toastify'; // Importing toast
import { startChapter } from '../../api/teacherAPI'; // Importing the startChapter function

const Mensuration = () => {
    const router = useRouter();
    const [selectedClass, setSelectedClass] = useState(null);
    const [expandedTopic, setExpandedTopic] = useState(null);
    const [dueDate, setDueDate] = useState('');
    const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
    const [isAssignChapterModalOpen, setIsAssignChapterModalOpen] = useState(false); // Modal state

    const { ChapterData, loading, error, fetchData } = useChapterData();
    const [isLoading, setIsLoading] = useState(false);
    const [selectedTopicIds, setSelectedTopicIds] = useState([]);

    // State to store chapter_id, course_id, and class_id
    const [chapterId, setChapterId] = useState(null);
    const [classId, setClassId] = useState(null);
    const [courseId, setCourseId] = useState(null);


    useEffect(() => {
        const searchParams = new URLSearchParams(window.location.search);
        const class_id = parseInt(searchParams.get('class_id'), 10);
        const course_id = parseInt(searchParams.get('course_id'), 10);
        const chapter_id = parseInt(searchParams.get('chapter_id'), 10);

        if (class_id && course_id && chapter_id) {
            // Set the values into state
            setClassId(class_id);
            setCourseId(course_id);
            setChapterId(chapter_id);

            // Directly call the fetchData function with updated class_id, course_id, and chapter_id
            fetchData(class_id, course_id, chapter_id);
        }
    }, []);  // Empty dependency array, so this effect runs only once on mount



    const openAssignModal = () => {
        setIsAssignModalOpen(true);
    };
    // Function to close the modal
    const closeAssignModal = () => {
        setIsAssignModalOpen(false);
    };

    const openAssignChapterModal = () => {
        setIsAssignChapterModalOpen(true);
    };
    // Function to close the modal
    const closeAssignChapterModal = () => {
        setIsAssignChapterModalOpen(false);
    };

    const handleDropdownChange = (selectedOption) => {
        setSelectedClass(selectedOption);
    };

    const toggleTopic = (index) => {
        setExpandedTopic(index === expandedTopic ? null : index);
    };




    const handleStartChapter = async () => {
        setIsLoading(true);
        // Debugging log to check ChapterData
        console.log("chapter_id", chapterId, "course_id", courseId, "class_id", classId);

        try {

            const topic_ids = selectedTopicIds;

            if (!topic_ids.length) {
                console.warn('No topics selected, sending an empty topic_ids array');
            }

            const payload = {
                chapter_id: chapterId,
                course_id: courseId,
                section_id: classId,
                topic_ids,
                ...(ChapterData.crq?.is_visible && { is_CRQ_available: true }),
                ...(dueDate && { chapter_due_date: dueDate }),
            };

            console.log("Sending payload:", payload);
            const response = await startChapter(classId, courseId, chapterId, payload);

            toast.success('Chapter started successfully!');
            console.log('API Response:', response);

            onClose();
        } catch (err) {
            toast.error('Error starting chapter. Please try again.');
            console.error('Error starting chapter:', err);
        } finally {
            setIsLoading(false); // Ensure loading state is reset after request is finished
        }
    };

    const handleTopicSelection = (event, topicId) => {
        // If checkbox is checked, add the topic ID to the selectedTopicIds array
        if (event.target.checked) {
            setSelectedTopicIds(prevSelected => [...prevSelected, topicId]);
        } else {
            // If checkbox is unchecked, remove the topic ID from the array
            setSelectedTopicIds(prevSelected => prevSelected.filter(id => id !== topicId));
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
                ? 'rgba(253, 229, 202, 1)'
                : isFocused
                    ? 'rgba(246, 246, 246, 1)'
                    : 'white',
            color: isSelected ? '#6166AE' : '#000',
            cursor: 'pointer',
            ':hover': {
                backgroundColor: 'rgba(253, 229, 202, 1)',
                color: '#6166AE',
            },
        }),

    };

    const classOptions = [
        { value: 'Class 6A - Maths', label: 'Class 6A - Maths' },
        { value: 'Class 8A - Science', label: 'Class 8A - Science' },
        { value: 'Class 7P - Science', label: 'Class 7P - Science' },
        { value: 'Class 7P - Maths', label: 'Class 7P - Maths' },
    ];
    // console.log("ChapterData", ChapterData);
    return (
        <div className="class-overview-container">
            {/* Header Section */}
            <div className="class-overview-header">
                <div className="classheading">
                    <span onClick={() => router.back()} style={{ cursor: 'pointer' }}>
                        <Image src={Left} alt="Back Icon" width={20} height={20} />
                    </span>
                    <h2>{ChapterData?.chapter_name}</h2> {/* Display chapter name from API */}
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                    <div className="toggle-section-right">
                        <Image src={DataAnalytics} alt="Data Analytics Icon" width={25} height={25} />
                        <span>View Reports</span>
                    </div>

                    <div className="dropdown-container">
                        {/* Assuming you're setting class options dynamically */}
                        <Select
                            instanceId="class-select"
                            value={selectedClass}
                            onChange={(selected) => setSelectedClass(selected)}
                            options={classOptions} // You need to set this dynamically
                            placeholder="Select Class"
                            styles={customStyles}
                            isSearchable={false}
                            components={{ DropdownIndicator: () => <FiChevronDown /> }}
                        />
                    </div>
                </div>
            </div>
            <div className="chart-section topic-title mb20">
                {ChapterData?.crq?.is_visible && (  // Check if CRQ is visible
                    <>
                        <div className="assignment">
                            <Image src={AssignmentIcon} className="icon-container" alt="Assignment Icon" width={20} height={20} />
                            <div className="df">
                                <p className="chapter-name" style={{ fontSize: '18px', color: '#6166AE' }}>
                                    {ChapterData?.crq?.name} {/* Display the CRQ name */}
                                </p>
                                <p className="subheading">
                                    Mensuration - <span style={{ color: '#6166AE', fontWeight: '600' }}>
                                        {ChapterData?.crq?.questions_count} Questions {/* Display the number of questions */}
                                    </span>
                                </p>
                            </div>
                        </div>
                        <input
                            type="checkbox"
                            className="select-topic-checkbox"
                            defaultChecked={ChapterData?.crq?.is_assigned}  // Checkbox checked if assigned
                            disabled={ChapterData?.crq?.is_disabled}  // Disable checkbox if disabled
                        />
                    </>
                )}
            </div>
            {/* Topics Section */}
            <div className="topics-section">
                <h3 className="section-title">Topics ({ChapterData?.topics.length})</h3>
                <div className="topics-container">
                    {ChapterData?.topics?.map((topic, index) => (
                        <div key={index} className="topic-item chart-section">
                            <div className="topic-header">
                                <div className="topic-title" onClick={() => setExpandedTopic(expandedTopic === index ? null : index)}>
                                    <Image
                                        src={expandedTopic === index ? Up : Down}
                                        className={`toggle-icon icon-container ${expandedTopic === index ? 'expanded' : ''}`}
                                        alt={expandedTopic === index ? 'Collapse Icon' : 'Expand Icon'}
                                        width={20}
                                        height={20}
                                    />
                                    <span className="chapter-name" style={{ fontSize: '18px', color: '#535353' }}>{topic.topic_name}</span>
                                </div>
                                <div className="topic-info">
                                    <div className="resources-info">
                                        <span className="class-students fw"> Assignment - {topic.assignments.length}</span>
                                        <span className="vertical-line"></span>
                                        <span className="class-students fw"> Multimedia - {topic.multimedias.length}</span>
                                    </div>
                                    <input
                                        type="checkbox"
                                        className="select-topic-checkbox"
                                        onChange={(e) => handleTopicSelection(e, topic.topic_id)} 
                                        // checked={selectedTopicIds.includes(topic.topic_id) || topic.is_assigned} 
                                        //  checked
                                        disabled={topic.is_disabled}
                                    />
                                </div>
                            </div>
                            {expandedTopic === index && (
                                <div className="topic-details">
                                    <div className="assignments">
                                        <h4 className="chapter-name" style={{ fontSize: '14px', color: '#949494', margin: '10px 0' }}>Assignments</h4>
                                        {topic.assignments.map((assignment, idx) => (
                                            <div key={idx} className="assignment">
                                                <Image src={AssignmentIcon} className="icon-container" alt="Assignment Icon" width={20} height={20} />
                                                <div className="df">
                                                    <p className="chapter-name" style={{ fontSize: '18px', color: '#6166AE' }}>{assignment.title}</p>
                                                    <p className="subheading">{assignment.description}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="multimedia">
                                        <h4 className="chapter-name" style={{ fontSize: '14px', color: '#949494', margin: '10px 0' }}>Multimedia</h4>
                                        {topic.multimedias.map((media, idx) => (
                                            <div key={idx} className="media-item">
                                                <Image src={VideoIcon} className="icon-container" alt="Multimedia Icon" width={20} height={20} />
                                                <div className="df">
                                                    <p className="chapter-name" style={{ fontSize: '18px', color: '#6166AE' }}>{media.title}</p>
                                                    <p className="subheading">{media.description}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Due Date and Start & Assign Button */}
            <div className="action-section topic-title mt30">
                <div className="due-date df">
                    <label htmlFor="due-date">Due Date</label>
                    <input
                        type="date"
                        id="due-date"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                    />
                </div>
                <button onClick={openAssignModal} className="start-task-button" style={{ marginTop: '25px', fontSize: '15px', padding: '10px 40px' }} >Start & Assign</button>
            </div>

            {/* Assign Modal Confirmation Section */}
            {isAssignModalOpen && (
                <div className="modal-overlay ">
                    <div className="modal-content" style={{ padding: '20px' }}>
                        <h2 style={{ color: '#6166AE' }}>Are you sure you want to start & Assign this chapter?</h2>
                        <div className="modal-buttons">
                            <button onClick={closeAssignModal} className="modal-no-button">No</button>
                            <button onClick={handleStartChapter} className="modal-yes-button">Assign Chapter</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Assign Chapter Modal Section */}
            {isAssignChapterModalOpen && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="modal-content-header">
                            <h2>Are you sure you want to assign all the Topics to below chapter?</h2>
                            <div className="chapter-title">
                                <span style={{ color: '#fff' }}> Mensuration</span>
                                <span className="chapter-class">6A - Math</span>
                            </div>
                        </div>
                        <div className="chapter-info">
                            <div className="chapter-topics">
                                <div className="chapter-topics-line">
                                    <p>Chapter Readiness Quiz</p>
                                </div>
                                <div className="chapter-topics-line">
                                    <p>T1 - Factors and Multiples</p>
                                    <div className="resources-info">
                                        <span> Assignment - 01 </span>
                                        <span className="vertical-line"></span>
                                        <span> Multimedia - 02 </span>
                                    </div>
                                </div>
                                <div className="chapter-topics-line">
                                    <p>T1 - Factors and Multiples</p>
                                    <div className="resources-info">
                                        <span> Assignment - 01 </span>
                                        <span className="vertical-line"></span>
                                        <span> Multimedia - 02 </span>
                                    </div>
                                </div>
                                <div className="chapter-topics-line">
                                    <p>T1 - Factors and Multiples</p>
                                    <div className="resources-info">
                                        <span> Assignment - 01</span>
                                        <span className="vertical-line"></span>
                                        <span>Multimedia - 02 </span>
                                    </div>
                                </div>
                            </div>
                            <div className="due-date">
                                <label>Due Date</label>
                                <input type="date" />
                            </div>
                        </div>

                        <div className="modal-buttons">
                            <button onClick={closeAssignChapterModal} className="modal-no-button">No</button>
                            <button onClick={closeAssignChapterModal} className="modal-yes-button">Assign Chapter</button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default Mensuration;