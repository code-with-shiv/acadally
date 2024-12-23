'use client';
import React, { useState, useEffect } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Label } from 'recharts';

import Image from 'next/image';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import ProgressBar from '@ramonak/react-progress-bar';

import ChemistryIcon from '../../../../public/images/teacher/Chemistry.svg';
import ScienceIcon from '../../../../public/images/teacher/Science.svg';
import PhysicsIcon from '../../../../public/images/teacher/Chemistry.svg';
import MathsIcon from '../../../../public/images/teacher/Maths.svg';
import BookAlt from '../../../../public/images/teacher/book-alt.svg';
// import { useTeacher } from '../../context/TeacherContext';
import Skeleton from '../../components/Skeleton';
import { useRouter } from "next/navigation";

import { useTeacherClasses } from '../../hooks/teacher/useTeacherClasses';
import { useTeacherAssignedChapter } from '../../hooks/teacher/useTeacherAssignedChapter';
import { useMilestonePopupData } from '../../hooks/teacher/useMilestonePopupData';

// import BaseModal from './modals/BaseModal';
import EndChapterModal from './modals/EndChapterModal';
import Loader from "../Loader";

const criticalTasksData = [
  { title: "New Chapter Alert", description: "Have you started any new chapter in Class?", class: "6A - Maths" },
  { title: "New Chapter Alert", description: "Have you started any new chapter in Class?", class: "6A - Maths" },
  { title: "New Chapter Alert", description: "Have you started any new chapter in Class?", class: "6A - Maths" },
  { title: "New Chapter Alert", description: "Have you started any new chapter in Class?", class: "6A - Maths" }
];

const MainContent = () => {
  const router = useRouter();

  const [activeModal, setActiveModal] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [classId, setClassId] = useState(42); // Example class ID
  const [courseId, setCourseId] = useState(35); // Example course ID
  const [chapterId, setChapterId] = useState(23); // Example chapter ID

  const { chapterData, loading, error, fetchData } = useMilestonePopupData();

  const [isClient, setIsClient] = useState(false);
  const [activeTab, setActiveTab] = useState("ongoing");

  const { classes, loading: classesLoading, error: classesError } = useTeacherClasses();
  const { AssignedChapter, loading: assignedChapterLoading, error: assignedChapterError } = useTeacherAssignedChapter();

  console.log("AssignedChapter", AssignedChapter);
  const ongoingChaptersData = AssignedChapter?.ongoing_chapters?.map((chapter) => ({
    id: chapter.chapter_id,
    name: chapter.chapter_name,
    class: chapter.class_name,
    classId: chapter.section_id,
    courseId: chapter.course_id,
    assignedTopics: `${chapter.assigned_topic_count} / ${chapter.total_topic_count}`,
    learningIndex: chapter.learning_index,
    completion: chapter.completion_rate,
    icon: chapter.icon,
  })) || [];

  const endedChaptersData = AssignedChapter?.recent_ended_chapters?.map((chapter) => ({
    id: chapter.chapter_id,
    name: chapter.chapter_name,
    class: chapter.class_name,
    classId: chapter.section_id,
    courseId: chapter.course_id,
    assignedTopics: `${chapter.assigned_topic_count} / ${chapter.total_topic_count}`,
    learningIndex: chapter.learning_index,
    completion: chapter.completion_rate,
    icon: chapter.icon,
  })) || [];


  const ongoingAttemptData = AssignedChapter?.ongoing_chapter_student_attempts;
  const endedAttemptData = AssignedChapter?.recent_ended_chapters_students_attempts;

  const ongoingData = ongoingAttemptData?.map((item, index) => ({
    name: item.class_name, // Assuming class name is not provided, generating it for example
    ReadinessAttempted: item.students_attempted_readiness ? item.students_attempted_readiness.length : 0,
    ReadinessNotAttempted: item.students_not_attempted_readiness ? item.students_not_attempted_readiness.length : 0,
    QuestAttempted: item.students_attempted_quest ? item.students_attempted_quest.length : 0,
    QuestNotAttempted: item.students_not_attempted_quest ? item.students_not_attempted_quest.length : 0,
  }));

  // Mapping for ended data
  const endedData = endedAttemptData?.map((item, index) => ({
    name: item.class_name, // Assuming class name is not provided, generating it for example
    ReadinessAttempted: item.students_attempted_readiness ? item.students_attempted_readiness.length : 0,
    ReadinessNotAttempted: item.students_not_attempted_readiness ? item.students_not_attempted_readiness.length : 0,
    QuestAttempted: item.students_attempted_quest ? item.students_attempted_quest.length : 0,
    QuestNotAttempted: item.students_not_attempted_quest ? item.students_not_attempted_quest.length : 0,
    MilestoneAttempted: item.students_attempted_milestone ? item.students_attempted_milestone.length : 0,
    MilestoneNotAttempted: item.students_not_attempted_milstone ? item.students_not_attempted_milstone.length : 0,
  }));


  const showReadiness = ongoingAttemptData?.some(item =>
    [item.students_attempted_readiness, item.students_not_attempted_readiness].some(field => field !== null)
  );

  const showQuest = ongoingAttemptData?.some(item =>
    [item.students_attempted_quest, item.students_not_attempted_quest].some(field => field !== null)
  );

  const endedshowReadiness = endedAttemptData?.some(item =>
    [item.students_attempted_readiness, item.students_not_attempted_readiness].some(field => field !== null)
  );

  const endedshowQuest = endedAttemptData?.some(item =>
    [item.students_attempted_quest, item.students_not_attempted_quest].some(field => field !== null)
  );

  const endedshowMilestone = endedAttemptData?.some(item =>
    [item.students_attempted_milestone, item.students_not_attempted_milstone].some(field => field !== null)
  );

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Custom X-Axis Tick Component
  const CustomXAxisTick = ({ x, y, payload }) => {
    const { value } = payload;

    return (
      <g transform={`translate(${x},${y})`}>
        <text x={0} y={0} dy={16} textAnchor="middle" fill="#666">
          <tspan x="0" dy="10">{activeTab === 'ongoing' ? '1 2' : '1 2 3'}</tspan>
          <tspan x="0" dy="30">{value}</tspan>
        </text>
      </g>
    );
  };


  if (!isClient) {
    return null;
  }


  const handleClassClick = (sectionId, courseId) => {
    router.push(`/teacher/class_overview?class_id=${sectionId}&course_id=${courseId}`);
  };

  const handleViewDetails = (chapterId, classId, courseId) => {
    router.push(`/teacher/chapter_details?chapter_id=${chapterId}&class_id=${classId}&course_id=${courseId}`);
  };



  const handleEndChapterClick = (chapter) => {
    setActiveModal('endChapter');
    fetchData(chapter.classId, chapter.courseId, chapter.chapterId, chapter.chapterName, chapter.className);
  };

  const closeModal = () => {
    setActiveModal(null);
  };


  return (
    <div className="main-content">

      {classesLoading || assignedChapterLoading || loading ? <Loader /> : ''}        
      <div className="my-classes-section">
        <h3 className="section-title">My Classes</h3>
        <div className="classes-container">
          {classes ? (
            classes.classes.map((classItem, index) => (
              <div
                key={index}
                className="class-card"
                onClick={() => handleClassClick(classItem.section_id, classItem.course_id)}
                style={{ cursor: 'pointer' }}
              >
                <div style={{ display: 'flex', gap: '10px' }}>
                  <div className="icon-container">
                    <Image
                      src={`${classItem.icon}`}
                      alt={`${classItem.class_name} Icon`}
                      width={30}
                      height={30}
                    />
                  </div>
                  <div className="class-cont">
                    <h4 className="class-name">{classItem.class_name}</h4>
                    <p className="class-students">Total Students: {classItem.student_count}</p>
                  </div>
                </div>
                <p className="class-chapters">
                  <Image src={BookAlt} alt="book" width={15} height={15} />
                  Remaining Chapters: {classItem.upcoming_chapters_count}
                </p>
              </div>
            ))
          ) : (
            // Shimmer placeholders
            Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="class-card">
                <div style={{ display: 'flex', gap: '10px' }}>
                  <div className="icon-container">
                    <Skeleton width="30px" height="30px" borderRadius="50%" />
                  </div>
                  <div className="class-cont">
                    <Skeleton width="100px" height="20px" />
                    <Skeleton width="140px" height="15px" style={{ marginTop: '5px' }} />
                  </div>
                </div>
                <Skeleton width="180px" height="15px" style={{ marginTop: '10px' }} />
              </div>
            ))
          )}
        </div>
      </div>

      {/* Toggle Buttons for Ongoing and Ended Chapters */}
      <div className="toggle-buttons">
        <button
          onClick={() => setActiveTab("ongoing")}
          className={`toggle-button ${activeTab === "ongoing" ? "active" : ""}`}
        >
          Ongoing Chapters
        </button>
        <button
          onClick={() => setActiveTab("ended")}
          className={`toggle-button ${activeTab === "ended" ? "active" : ""}`}
        >
          Last Ended Chapter
        </button>
      </div>

      {/* Display Cards Based on Active Tab */}
      <div className="chapter-cards">
        {/* {assignedChapterLoading ? (
          <Loader /> // Show loader only when assignedChapterLoading is true
        ) : ( */}
          {(activeTab === "ongoing" ? ongoingChaptersData : endedChaptersData).map((chapter, index) => (
            <div key={index} className="chapter-card">
              <div style={{ display: 'flex', gap: '10px' }}>
                <div className="icon-container">
                  <Image src={chapter.icon} alt={`${chapter.name} Icon`} width={30} height={30} />
                </div>
                <div>
                  <h4 className="chapter-name">{chapter.name}</h4>
                  <p className="class-students">{chapter.class}</p>
                </div>
              </div>

              <div className="chapter-details">
                <p className="class-chapters">
                  <Image src={BookAlt} alt='book' width={15} height={15} /> Assigned Topics: {chapter.assignedTopics}
                </p>

                {/* Progress Bars */}
                <div className="progress" style={{ display: 'flex', alignItems: 'center', gap: '20px', marginTop: '10px' }}>
                  {/* Horizontal Progress Bar for Learning Index */}
                  {/* if learningIndex null then do not show  */}
                  <div style={{ flex: 1 }}>
                    {chapter.learningIndex === null ? null : (
                      <>
                        <div className="progress-header">
                          <p className="learning-index-label">Learning Index</p>
                          <span className="learning-index-percentage">{chapter.learningIndex}%</span>
                        </div>

                        <ProgressBar
                          completed={chapter.learningIndex}
                          height="10px"
                          bgColor="#6166AE"
                          baseBgColor="#e0e0e0"
                          isLabelVisible={false}
                          labelColor="#6166AE"
                          maxCompleted={100}
                        />
                      </>
                    )}
                  </div>

                  {/* Circular Progress Bar for Completion */}
                  
                  {chapter.completion === null ? null : (
                    <div style={{ width: 50, height: 50 }}>
                      <CircularProgressbar
                        value={chapter.completion}
                        text={`${chapter.completion}%`}
                        styles={buildStyles({
                          textSize: '24px',
                          pathColor: `#6166AE`,
                          textColor: '#6166AE',
                          trailColor: '#e0e0e0',
                        })}
                      />
                  </div>
                  )}

                </div>

                <div className="chapter-card-buttons">
                  {activeTab === "ongoing" ? (
                    <button className="view-details-button" onClick={() => handleViewDetails(chapter.id, chapter.classId, chapter.courseId)}>
                      View Details
                    </button>
                  ) : (
                    <button className="view-report-button">View Report</button>
                  )}
                  {activeTab === "ongoing" && (
                    <button className="end-chapter-button" onClick={() =>
                      handleEndChapterClick({
                        classId: chapter.classId,
                        courseId: chapter.courseId,
                        chapterId: chapter.id,
                        chapterName: chapter.name,
                        className: chapter.class,
                      })
                    }>End Chapter</button>
                  )}
                </div>
              </div>
            </div>
           ))
          }
      </div>

      {/* Chart Section and Critical Task Box */}
      <div style={{ display: 'flex', gap: '20px' }}>


        {/* Chart Section */}
        <div style={{ width: '70%', display: 'flex', gap: '20px' }}>
          <div className="chart-section" style={{ flex: 3 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 className="chart-title">Student Not Attempted ({activeTab === "ongoing" ? "Ongoing Chapter" : "Last Ended Chapter"})</h3>
              <div className="chart-Legend" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                {activeTab === "ongoing" && (
                  <>
                    {showReadiness && (
                      <p>
                        <span>1</span> Readiness
                      </p>
                    )}

                    {showQuest && (
                      <p>
                        <span>{showReadiness ? 2 : 1}</span> Quest
                      </p>
                    )}
                    <p><span style={{ backgroundColor: '#6166AE' }}></span> Attempted</p>
                    <p><span style={{ backgroundColor: '#FF8A00' }}></span> Not Attempted</p>
                  </>
                )}
                {activeTab === "ended" && (
                  <>
                    {endedshowReadiness && (
                      <p>
                        <span>1</span> Readiness
                      </p>
                    )}

                    {endedshowQuest && (
                      <p>
                        <span>{showReadiness ? 2 : 1}</span> Quest
                      </p>
                    )}

                    {endedshowMilestone && (
                      <p>
                        <span>{endedshowReadiness && endedshowQuest ? 3 : endedshowReadiness || endedshowQuest ? 2 : 1}</span> Milestone
                      </p>
                    )}
                    {/* <p><span>3</span> Milestone</p> */}
                    <p><span style={{ backgroundColor: '#6166AE' }}></span> Attempted</p>
                    <p><span style={{ backgroundColor: '#FF8A00' }}></span> Not Attempted</p>
                  </>
                )}
              </div>
            </div>

            <ResponsiveContainer width="100%" height={375}>
              <BarChart
                data={activeTab === "ongoing" ? ongoingData : endedData}
                margin={{ top: 20, right: 30, bottom: 40 }}
                barCategoryGap="25%"
                barGap={5}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                <XAxis dataKey="name" interval={0} tick={<CustomXAxisTick />} />
                <YAxis>
                  <Label value="# of Students" angle={-90} position="insideLeft" style={{ textAnchor: 'middle', fill: '#6166AE', fontWeight: '700' }} />
                </YAxis>
                <Tooltip />
                <Bar dataKey="ReadinessAttempted" stackId="readiness" fill="#6166AE" />
                <Bar dataKey="ReadinessNotAttempted" stackId="readiness" fill="#FF8A00" />
                <Bar dataKey="QuestAttempted" stackId="quest" fill="#6166AE" />
                <Bar dataKey="QuestNotAttempted" stackId="quest" fill="#FF8A00" />
                <Bar dataKey="MilestoneAttempted" stackId="milestone" fill="#6166AE" />
                <Bar dataKey="MilestoneNotAttempted" stackId="milestone" fill="#FF8A00" />
                {activeTab === "ended" && (
                  <>
                    <Bar dataKey="MilestoneAttempted" stackId="milestone" fill="#6166AE" />
                    <Bar dataKey="MilestoneNotAttempted" stackId="milestone" fill="#FF8A00" />
                  </>
                )}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Critical Task Box */}
        <div className="critical-task-box" style={{ flex: 1 }}>
          <h3 className="critical-task-title">Critical Task (04)</h3>
          <div className="critical-task-card">
            {criticalTasksData.map((task, index) => (
              <div key={index} className="critical-task-item">
                <div className="critical-task-head">
                  <p className='class-name' style={{ fontSize: '16px' }} >Partially Assign</p>
                  <p className='class-chapters' style={{ fontSize: '13px', margin: '0px' }}>6A - Maths</p>
                </div>
                <div className="critical-task-content">
                  <h4>{task.title}</h4>
                  <p>{task.description}</p>
                </div>
                <div className="critical-task-footer">
                  <button className="starting-button">Starting Soon</button>
                  <button className="start-task-button">Start Now</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* End Chapter Modal */}
      {activeModal === 'endChapter' && (
        <EndChapterModal
          isOpen={true}
          onClose={closeModal}
          chapterData={chapterData}
          loading={loading}
          error={error}
        />
      )}
    </div>
  );
};

export default MainContent;

