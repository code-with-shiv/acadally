'use client';
import React, { useState, useEffect } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Label } from 'recharts';

import Image from 'next/image';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import ReportIcon from '../../../../public/images/teacher/ReportIcon.svg';
import BookAlt from '../../../../public/images/teacher/book-alt.svg';
import CLTIcon from '../../../../public/images/teacher/CLTIcon.svg';
import Skeleton from '../../components/Skeleton';
import { useRouter } from "next/navigation";
import { TodoListUpdate, QuickEndChapter, fetchcriticaltaskslist, fetchQuickEndChapterData } from '../../api/teacherAPI';

import { useTeacherClasses } from '../../hooks/teacher/useTeacherClasses';
import { useTeacherAssignedChapter } from '../../hooks/teacher/useTeacherAssignedChapter';
import { useMilestonePopupData } from '../../hooks/teacher/useMilestonePopupData';
import ProgressBar from 'react-bootstrap/ProgressBar';
import 'bootstrap/dist/css/bootstrap.min.css';
import UnlockIcon from '../../../../public/images/teacher/UnlockIcon.svg';
import EndChapterModal from './modals/EndChapterModal';
import Loader from "../../components/teacher/Loader";

const criticalTasksData = [
  { title: "New Chapter Alert", description: "Have you started any new chapter in Class?", class: "6A - Maths" },
  { title: "New Chapter Alert", description: "Have you started any new chapter in Class?", class: "6A - Maths" },
  { title: "New Chapter Alert", description: "Have you started any new chapter in Class?", class: "6A - Maths" },
  { title: "New Chapter Alert", description: "Have you started any new chapter in Class?", class: "6A - Maths" }
];

const MainContent = () => {
  const router = useRouter();
  const [checkAssigned, setCheckAssigned] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [classId, setClassId] = useState(0); // Example class ID
  const [courseId, setCourseId] = useState(0); // Example course ID
  const [chapterId, setChapterId] = useState(0); // Example chapter ID
  const [classNamePopup, setClassName] = useState(''); // Example course ID
  const [chapterNamePopup, setChapterName] = useState('');
  const [criticalTasksListData, setCriticalTasksListData] = useState([]);
  const [notificationsCount, setNotificationsCount] = useState(0);
  const { chapterData, loading, error, fetchData } = useMilestonePopupData();
  const [isClient, setIsClient] = useState(false);
  const [activeTab, setActiveTab] = useState("ongoing");
  const [recallTodo, setRecallTodo] = useState(0);
  // const [isModalOpen, setIsModalOpen] = useState(false);
  const [quickChapterData, setQuickChapterData] = useState([]);
  const [isLoader, setIsLoader] = useState(false);
  const [isAssigned, setIsAssigned] = useState(false);
  const [isCheckboxVisible, setIsCheckboxVisible] = useState(false);
  const [isVisible, setIsvisible] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);

  const { classes, loading: classesLoading, error: classesError } = useTeacherClasses();
  const { AssignedChapter, loading: assignedChapterLoading, error: assignedChapterError, refetch } = useTeacherAssignedChapter();

  useEffect(() => {
    // setIsLoader(true);
    const fetchData = async () => {
      try {
        const response = await fetchcriticaltaskslist();
        setCriticalTasksListData(response);
        setNotificationsCount(response.message.data.notification.length);
        // setIsModalOpen(true);

      } catch (err) {
        console.error('Error fetching chapter details:', err);
        // toast.error('Error chapter details. Please try again.');
      } finally {
        // setIsLoader(false);
      }
    };

    fetchData();

  }, [recallTodo]);

  useEffect(() => {
    if (AssignedChapter?.ongoing_chapters?.length > 0) {
      setChapterName(AssignedChapter.ongoing_chapters[0].chapter_name);
      setClassName(AssignedChapter.ongoing_chapters[0].class_name);
    }

    if (!assignedChapterLoading) {
      setIsLoader(false); // Set the loader state to false when loading is done
    }
  }, [AssignedChapter]); // Runs only when AssignedChapter changes


  const ongoingChaptersData = AssignedChapter?.ongoing_chapters?.map((chapter) => ({
    id: chapter.chapter_id,
    name: chapter.chapter_name,
    class: chapter.class_name,
    classId: chapter.section_id,
    courseId: chapter.course_id,
    assignedTopics: `${chapter.assigned_topic_count} / ${chapter.total_topic_count}`,
    learningIndex: chapter.learning_index,
    completion: chapter.completion,
    icon: chapter.icon,
    proficiency_level: chapter.proficiency_level,
    grade: chapter.grade
  })) || [];


  const endedChaptersData = AssignedChapter?.recent_ended_chapters?.map((chapter) => ({
    id: chapter.chapter_id,
    name: chapter.chapter_name,
    class: chapter.class_name,
    classId: chapter.section_id,
    courseId: chapter.course_id,
    assignedTopics: `${chapter.assigned_topic_count} / ${chapter.total_topic_count}`,
    learningIndex: chapter.learning_index,
    completion: chapter.completion,
    icon: chapter.icon,
    proficiency_level: chapter.proficiency_level,
    grade: chapter.grade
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


  const CustomXAxisTick = (activeTab) => {
    const TickComponent = ({ x, y, payload }) => {
      const { value } = payload;
      const isEnded = activeTab === "ended";
      // const barCount = isEnded ? 3 : 2;
      const barCount = 2;
      const barWidth = 12;
      const spacing = barWidth * 2;
      const startX = -((barCount - 1) * spacing) / 2;

      return (
        <g transform={`translate(${x},${y})`}>
          {Array.from({ length: barCount }, (_, i) => (
            <text
              key={i}
              x={startX + i * spacing}
              y={10}
              textAnchor="middle"
              fill="#666"
              fontSize="11"
              fontWeight="500"
            >
              {i + 1}
            </text>
          ))}
          <text
            fontSize="12"
            x={0}
            y={0}
            dy={22}
            textAnchor="end"
            fill="#666"
            transform="rotate(-30)"
          >
            {value}
          </text>
        </g>
      );
    };

    TickComponent.displayName = 'CustomXAxisTick'; // ✅ This line fixes the lint error

    return TickComponent;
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

  const handleRedirect = (chapterid, classId, courseId) => {
    router.push(`/teacher/chapter_details?chapter_id=${chapterid}&class_id=${classId}&course_id=${courseId}`);
  }

  const handleQuickEndDetails = async (chapterId, classId, courseId, chapterName, className) => {
    console.log('chapterName', chapterName);
    // setIsLoader(true);
    setClassId(classId);
    setCourseId(courseId);
    setChapterId(chapterId);
    setChapterId(chapterId);
    setClassName(className);
    setChapterName(chapterName);
    try {


      const response = await fetchQuickEndChapterData(classId, courseId, chapterId);
      const hasUnassignedTopics = response.data.topics.some(topic => topic.topic_assigned === false);

      setCheckAssigned(hasUnassignedTopics);
      setIsAssigned(response.data.is_assigned);
      setIsCheckboxVisible(response.data.is_checkbox_visible);
      setIsvisible(response.data.is_visible);
      setIsDisabled(response.data.is_disabled);
      setQuickChapterData(response);
      setIsModalOpen(true);

    } catch (err) {
      toast.error('Error chapter details. Please try again.');
      console.error('Error chapter details', err);
    } finally {
      setIsLoader(false);
      // setIsAssignModalOpen(false);
    }

    // const response = await updateEndedChapter(chapterId, courseId, classId, topic_ids, isCLTChecked, isMilestoneVisible);

  }

  const handleQuickEndChapter = async (chapterId, classId, courseId, isAssigned) => {
    // setIsLoader(true);
    const topicIds = quickChapterData?.data?.topics?.filter(topic => topic.topic_assigned === false).map(topic => topic.topic_id) || [];

    try {

      const response = await QuickEndChapter(classId, chapterId, topicIds, isAssigned);

    } catch (err) {
      // toast.error('Error chapter details. Please try again.');
      console.error('Error chapter details', err);
    } finally {
      // setIsLoader(false);
      refetch();
      setIsModalOpen(false);
    }
    setIsModalOpen(false);
  }

  const handleTodoList = async (type, class_id, course_id, chapter_id, school_id, header, case_message, grade = 0) => {
    // setIsLoader(true);
    if (type == 1) {
      router.push(`/teacher/class_overview/upcoming_chapters?class_id=${class_id}&course_id=${course_id}`);
    } else if (type == 2 || type == 3) {
      router.push(`/teacher/chapter_details?chapter_id=${chapter_id}&class_id=${class_id}&course_id=${course_id}`);
    } else if (type == 4) {
      try {
        const response = await TodoListUpdate(
          school_id,
          header,
          case_message,
          class_id,
          course_id,
          chapter_id
        );
      } catch (err) {
        console.error("Error TodoListUpdate", err);
      } finally {
        setRecallTodo((pre) => (pre === 0 ? 1 : 0));
        const baseUrl = `reports/chapterdetails/?class_id=${class_id}&course_id=${course_id}&chapter_id=${chapter_id}&grade=${grade}`;

        let url = baseUrl;

        if (case_message === "REPORTS_7") {
          url += "&tab=performance&childtab=student";
        } else if (case_message === "REPORTS_2") {
          url += "&childtab=student";
        } else if (case_message === "REPORTS_4") {
          url += "&tab=performance";
        } else {
          url += "&tab=performance";
        }
        router.push(url);
      }
    } else {

      try {
        const response = await TodoListUpdate(school_id,
          header,
          case_message,
          class_id,
          course_id,
          chapter_id);
      } catch (err) {
        // toast.error('Error chapter details. Please try again.');
        console.error('Error TodoListUpdate', err);
      } finally {
        setRecallTodo((pre) => (pre === 0 ? 1 : 0));
        // setIsLoader(false);
        // setIsAssignModalOpen(false);
      }

    }
  }

  const handleChapterReportClick = (classId, courseId, chapterid, grade) => {
    router.push(`reports/chapterdetails/?class_id=${classId}&course_id=${courseId}&chapter_id=${chapterid}&grade=${grade}&tab=performance`);
  };

  const chapters = activeTab === "ongoing" ? ongoingChaptersData : endedChaptersData;


  return (
    <div className="main-content">
      <div className="my-classes-section">
        <h3 className="section-title">My Classes</h3>
        <div className="classes-container">
          {classesLoading ? (
            // Shimmer effect for loading
            <div className="class-card shimmer" style={{ height: "100px", marginBottom: "15px" }}>
              <div style={{ display: "flex", gap: "5px", padding: "10px" }}>
                <div style={{ height: '40px', width: '50px', marginLeft: '-5px' }} />
                <div className="class-cont" style={{ flex: 1 }}>
                  <div style={{ width: '100%', height: '20px', background: '#ddd', marginBottom: '8px' }} />
                  <div style={{ width: '60%', height: '15px', background: '#ddd' }} />
                </div>
              </div>
              <p className="class-chapters" style={{ width: '80%', height: '15px', background: '#ddd' }} />
            </div>
          ) : (
            classes?.classes?.map((classItem, index) => (
              <div
                key={index}
                className="class-card"
                onClick={() => handleClassClick(classItem.section_id, classItem.course_id)}
                style={{ cursor: "pointer" }}
              >
                <div style={{ display: "flex", gap: "5px" }}>
                  <div style={{ height: '40px', width: '50px', marginLeft: '-5px' }} >
                    <Image
                      src={`${classItem.icon}`}
                      alt={`${classItem.class_name} Icon`}
                      width={50}
                      height={50}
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
          )}
        </div>
      </div>

      {/* Toggle Buttons */}
      <div className="toggle-buttons">
        <button
          onClick={() => setActiveTab("ongoing")}
          className={`toggle-button ${activeTab === "ongoing" ? "active" : ""}`}
        >
          Ongoing Chapter ({AssignedChapter?.total_ongoing_chapters})
        </button>
        <button
          onClick={() => setActiveTab("ended")}
          className={`toggle-button ${activeTab === "ended" ? "active" : ""}`}
        >
          Last Ended Chapter({AssignedChapter?.total_recent_ended_chapters})
        </button>
      </div>


      <div className="chapter-cards">
        {/* {(activeTab === "ongoing" ? ongoingChaptersData : endedChaptersData).map( */}
        {/* // (chapter, index) => ( */}
        {assignedChapterLoading ? (
          Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="chapter-card" style={{ width: '25%' }}>
              <Skeleton width="30px" height="30px" />
              <Skeleton width="120px" height="20px" />
              <Skeleton width="80%" height="15px" style={{ marginTop: '10px' }} />
              <Skeleton width="90%" height="15px" style={{ marginTop: '10px' }} />
              <Skeleton circle width="50px" height="50px" style={{ marginTop: '15px' }} />
            </div>
          ))
        ) : (

          chapters.length === 0 ? (
            <div className="unlock-box">
              {activeTab === "ongoing" && (
                <div className="unlock-content">
                  <div className="unlock-icon">
                    <Image src={UnlockIcon} alt='unlock icon' width={40} height={40} />
                  </div>
                  <div className="unlock-text">
                    <h3>Unlock the Chapter</h3>
                    <p>You currently have no ongoing chapters. Start a new chapter to get going!</p>
                  </div>
                </div>
              )}
              {activeTab === "ended" && (
                <div className="unlock-content">
                  <div className="unlock-icon">
                    <Image src={UnlockIcon} alt='unlock icon' width={40} height={40} />
                  </div>
                  <div className="unlock-text">
                    <p>You have not ended any chapter yet!</p>
                  </div>
                </div>
              )}
            </div>
          ) : (
            chapters.map((chapter, index) => (


              <div key={index} className="chapter-card">

                <div className='dfjs' style={{ width: '100%', alignItems: 'flex-start' }}>
                  <div style={{ display: 'flex', gap: '2px' }}>
                    <div style={{ height: '40px', width: '50px', marginLeft: '-5px' }} >
                      <Image src={chapter.icon} alt={`${chapter.name} Icon`} width={50} height={50} />
                    </div>
                    <div>
                      <h4 className="chapter-name" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', width: '130px', display: 'inline-block' }}>{chapter.name}</h4>
                      <p className="class-students">{chapter.class}</p>
                    </div>
                  </div>
                  <div className='cp' style={{ position: 'relative', right: '0px' }} >
                    <Image src={ReportIcon} alt="Assignment Icon" width={30} height={30} onClick={() => handleChapterReportClick(chapter.classId, chapter.courseId, chapter.id, chapter.grade)} />
                  </div>
                </div>
                <div className="chapter-details">
                  <p className="class-chapters">
                    <Image src={BookAlt} alt='book' width={15} height={15} /> Assigned Topics: {chapter.assignedTopics}
                  </p>
                  {/* Progress Bars */}
                  <div className="teacher-progress" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>

                    <div style={{ flex: 1 }}>

                      <div className='df'>
                        <p className="learning-index-label" style={{ fontSize: "12px" }}>Proficiency</p>
                        <div style={{ width: '100%' }}>
                          <ProgressBar style={{ height: '15px', borderRadius: '5px' }}>
                            <ProgressBar now={chapter.proficiency_level?.master * 100} style={{ backgroundColor: '#24AD60' }} label={<span style={{ fontSize: '10px', fontWeight: '700' }}>{Math.floor(chapter.proficiency_level?.master * 100)}%</span>} />
                            <ProgressBar now={chapter.proficiency_level?.proficiency * 100} style={{ backgroundColor: '#9DCA45' }} label={<span style={{ fontSize: '10px', fontWeight: '700' }}>{Math.floor(chapter.proficiency_level?.proficiency * 100)}%</span>} />
                            <ProgressBar now={chapter.proficiency_level?.developing * 100} style={{ backgroundColor: '#FFCA28' }} label={<span style={{ fontSize: '10px', fontWeight: '700' }}>{Math.floor(chapter.proficiency_level?.developing * 100)}%</span>} />
                            <ProgressBar now={chapter.proficiency_level?.critical * 100} style={{ backgroundColor: '#FD6845' }} label={<span style={{ fontSize: '10px', fontWeight: '700' }}>{Math.floor(chapter.proficiency_level?.critical * 100)}%</span>} />
                          </ProgressBar>
                        </div>
                      </div>

                    </div>
                    {/* Circular Progress Bar for Completion */}
                    <div style={{ width: '40px' }}>
                      <CircularProgressbar
                        value={chapter.completion != null ? (chapter.completion * 100) : 0}
                        text={chapter.completion != null ? `${(chapter.completion * 100).toFixed(0)}%` : "N/A"}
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
                    {activeTab === "ongoing" ? (
                      <button
                        className="view-details-button"
                        onClick={() => handleRedirect(chapter.id, chapter.classId, chapter.courseId)}
                      >
                        View Details
                      </button>

                    ) : (
                      <button className="view-report-button" onClick={() => handleChapterReportClick(chapter.classId, chapter.courseId, chapter.id, chapter.grade)}>View Report</button>
                    )}
                    {activeTab === "ongoing" && (
                      <button className="end-chapter-button" onClick={() => handleQuickEndDetails(chapter.id, chapter.classId, chapter.courseId, chapter.name, chapter.class)}>End Chapter</button>
                    )}
                  </div>
                </div>
              </div>

            ))
          )
        )}
      </div>

      {/* Chart Section and Critical Task Box */}
      <div style={{ display: "flex", gap: "20px" }}>
        <div className="chart-section" style={{ flex: 3 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

            <h3 className="chart-title">
              {assignedChapterLoading ? (
                <Skeleton width="200px" height="20px" />
              ) : (
                `Student Attempts  (${activeTab === "ongoing" ? "Ongoing Chapter" : "Last Ended Chapter"})`
              )}
            </h3>

            {/* {AssignedChapter?.total_ongoing_chapters} */}

            <div className="chart-Legend" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              {activeTab === "ongoing" && (
                <>
                  <p style={{ fontSize: '9px' }}> <span>1</span> Readiness</p>
                  <p style={{ fontSize: '9px' }}> <span>2</span> Quest</p>
                  <p style={{ fontSize: '9px' }}><span style={{ backgroundColor: '#6166AE' }}></span> Attempted</p>
                  <p style={{ fontSize: '9px' }}><span style={{ backgroundColor: '#FF8A00' }}></span> Not Attempted</p>
                </>
              )}
              {activeTab === "ended" && (
                <>
                  <p style={{ fontSize: '9px' }}><span>1</span> Readiness</p>
                  <p style={{ fontSize: '9px' }}><span>2</span> Quest</p>
                  {/* <p style={{fontSize:'9px'}}><span>3</span> Milestone</p> */}
                  <p style={{ fontSize: '9px' }}><span style={{ backgroundColor: '#6166AE' }}></span> Attempted</p>
                  <p style={{ fontSize: '9px' }}><span style={{ backgroundColor: '#FF8A00' }}></span> Not Attempted</p>
                </>
              )}
            </div>


          </div>


          <ResponsiveContainer width="100%" height={375}>
            <BarChart
              data={activeTab === "ongoing" ? ongoingData : endedData}
              margin={{ top: 20, right: 30, bottom: 50 }}
              barCategoryGap="25%"
              barGap={5}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
              <XAxis dataKey="name" interval={0} tick={CustomXAxisTick(activeTab)} />
              <YAxis>
                <Label
                  value="No. of Students"
                  angle={-90}
                  position="outsideLeft"
                  dx={-20}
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
                      <p style={{ margin: '2px 0', fontSize: '12px', color: '#6166AE' }}><samp>Readiness Attempted :</samp>  {data.ReadinessAttempted}</p>
                      <p style={{ margin: '2px 0', fontSize: '12px', color: '#FF8A00' }}><samp>Readiness Not Attempted : </samp> {data.ReadinessNotAttempted}</p>
                      <p style={{ margin: '2px 0', fontSize: '12px', color: '#6166AE' }}><samp>Quest Attempted : </samp> {data.QuestAttempted}</p>
                      <p style={{ margin: '2px 0', fontSize: '12px', color: '#FF8A00' }}><samp> Quest Not Attempted :</samp> {data.QuestNotAttempted}</p>
                      {/* {activeTab === "ended" && (
                          <>
                            <p style={{ margin: '2px 0',fontSize: '12px', color: '#6166AE'  }}><samp>Milestone Attempted : </samp> {data.MilestoneAttempted}</p>
                            <p style={{ margin: '2px 0', fontSize: '12px', color: '#FF8A00' }}><samp>Milestone Not Attempted :</samp> {data.MilestoneNotAttempted}</p>
                          </>
                        )} */}


                    </div>
                  );
                }}
              />

              <Bar dataKey="ReadinessAttempted" stackId="readiness" fill="#6166AE" />
              <Bar dataKey="ReadinessNotAttempted" stackId="readiness" fill="#FF8A00" />
              <Bar dataKey="QuestAttempted" stackId="quest" fill="#6166AE" />
              <Bar dataKey="QuestNotAttempted" stackId="quest" fill="#FF8A00" />
              {/* {activeTab === "ended" && (
                <>
                  <Bar dataKey="MilestoneAttempted" stackId="milestone" fill="#6166AE" />
                  <Bar dataKey="MilestoneNotAttempted" stackId="milestone" fill="#FF8A00" />
                </>
              )}  */}

            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Critical Task Box */}
        <div className="critical-task-box" style={{ flex: 1 }}>

          <h3 style={{ color: "red", fontSize: "20px", fontWeight: "600" }}>Critical task ({criticalTasksListData?.message?.data?.notification?.length})</h3>
          <div className="critical-task-card">
            {criticalTasksListData?.message?.data?.notification
              ?.map((task, index) => (
                <div key={index} className="critical-task-item">
                  <div className="critical-task-head">
                    <p className="class-name" style={{ fontSize: "14px" }}>
                      {task.header}
                    </p>
                    <p className="class-chapters" style={{ fontSize: "13px", margin: "0px" }}>
                      {task.class_name}
                    </p>
                  </div>
                  <div className="critical-task-content">
                    <h4>{task.notification_message.title}</h4>
                    <p>{task.notification_message.message}</p>
                  </div>
                  <div className="critical-task-footer">

                    {task.header_condition === 'start_chapter' ? (
                      <>
                        <button className="starting-button" style={{ padding: '3px 5px', fontSize: '11px' }} onClick={() => handleTodoList(0, task.section_id, task.course_id, task.chapter_id, task.school_id, task.header, task.case)}
                        >Not Yet, Starting Soon</button>
                        <button className="start-task-button" style={{ padding: '3px 5px', fontSize: '11px' }} onClick={() => handleTodoList(1, task.section_id, task.course_id, task.chapter_id, task.school_id, task.header, task.case)}>Yes, Start Now</button>
                      </>
                    ) : task.header_condition === 'end_chapter' ? (
                      <>
                        <button className="starting-button" style={{ padding: '3px 5px', fontSize: '11px' }} onClick={() => handleTodoList(0, task.section_id, task.course_id, task.chapter_id, task.school_id, task.header, task.case)}
                        >Not Yet, Ending Soon</button>
                        <button className="start-task-button" style={{ padding: '3px 5px', fontSize: '11px' }} onClick={() => handleTodoList(2, task.section_id, task.course_id, task.chapter_id, task.school_id, task.header, task.case)}>Yes, End Now</button>
                      </>
                    ) : task.header_condition === 'assign_more_topics' ? (
                      <>
                        <button className="starting-button" style={{ padding: '3px 5px', fontSize: '11px' }} onClick={() => handleTodoList(3, task.section_id, task.course_id, task.chapter_id, task.school_id, task.header, task.case)}
                        >No, End Chapter</button>
                        <button className="start-task-button" style={{ padding: '3px 5px', fontSize: '11px' }} onClick={() => handleTodoList(3, task.section_id, task.course_id, task.chapter_id, task.school_id, task.header, task.case)}>Yes, Assign Topics</button>
                      </>
                    ) : task.header_condition === 'general_reminders' ? (
                      <>
                        {/* <button className="starting-button">No, End Chapter</button> */}
                        <button className="start-task-button" style={{ padding: '3px 5px', fontSize: '11px' }} onClick={() => handleTodoList(0, task.section_id, task.course_id, task.chapter_id, task.school_id, task.header, task.case)}>Ok, Got it</button>
                      </>
                    ) : task.header_condition === 'appreciation_messages' ? (
                      <>
                        {/* <button className="starting-button">No, End Chapter</button> */}
                        <button className="start-task-button" style={{ padding: '3px 5px', fontSize: '11px' }} onClick={() => handleTodoList(0, task.section_id, task.course_id, task.chapter_id, task.school_id, task.header, task.case)}>Ok, Thank you</button>
                      </>
                    ) : task.header_condition === 'reports' ? (
                      <>
                        {/* <button className="starting-button">No, End Chapter</button> */}
                        {/* <button className="start-task-button" style={{ padding: '3px 5px', fontSize: '11px' }} onClick={() => handleChapterReportClick(task.section_id, task.course_id, task.chapter_id, task.grade)} >View Reports</button> */}
                        <button className="start-task-button" style={{ padding: '3px 5px', fontSize: '11px' }} onClick={() => handleTodoList(4, task.section_id, task.course_id, task.chapter_id, task.school_id, task.header, task.case, task.grade)}>View Reports</button>
                      </>
                    ) : null}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>


      {isModalOpen && (
        <div className="tch-modal-overlay">
          <div className="tch-modal-content" style={{ padding: '0px' }}>
            <div className="tch-modal-content-header">
              <h2>
                {checkAssigned
                  ? "Unassigned topic won’t be in the milestone quiz. Do you want to end this chapter without assigning the milestone?"
                  : "Do you want to end this chapter and assign the milestone?"}
              </h2>
              <div className="chapter-title">
                <span style={{ color: '#fff' }}> {chapterNamePopup}</span>
                <span className="chapter-class">{classNamePopup}</span>
              </div>
            </div>
            <div className="chapter-topics-section chapter-info">

              {quickChapterData?.data?.topics?.map((topic, index) => (
                <div key={index} className="chapter-topics-line">
                  <p>{topic.topic_name}</p>

                  {(topic.topic_assigned == true) ?
                    <div className="concept-reach" >
                      <span>Completion Rate</span>
                      <div style={{ width: 40, height: 40 }}>

                        <CircularProgressbar
                          value={topic.topic_completion_reach == null ? 0 : topic.topic_completion_reach * 100}
                          text={topic.topic_completion_reach == null ? 'N/A' : `${topic.topic_completion_reach * 100}%`}
                          styles={buildStyles({
                            textSize: '24px',
                            pathColor: `#6166AE`,
                            textColor: '#6166AE',
                            trailColor: '#E0E0E0',
                          })}
                        />
                      </div>
                    </div>
                    : <div className="resources-info">
                      <span className="unassigned-btn" >Unassigned</span>
                    </div>
                  }

                </div>
              ))}

              {/* <div className="milestone-section topic-title mb20 mt20">
                <div className="assignment">
                  <Image src={CLTIcon} className="icon-container" alt="Assignment Icon" width={20} height={20} />
                  <div className='df'>
                    <p className="chapter-name" style={{ fontSize: '18px', color: '#5E5E5E' }}>Milestone</p>
                    <p className="subheading"> {quickChapterData?.data?.milestone_questions_count} Questions</p>
                  </div>
                </div>
                <input type="checkbox" className="select-topic-checkbox" disabled checked/>
              </div> */}
              {isVisible && (
                <div className="milestone-section topic-title mb20 mt20">
                  <div className="assignment">
                    <Image src={CLTIcon} className="icon-container" alt="Assignment Icon" width={20} height={20} />
                    <div className='df'>
                      <p className="chapter-name" style={{ fontSize: '18px', color: '#5E5E5E' }}>Milestone</p>
                      <p className="subheading"> {quickChapterData?.data?.milestone_questions_count} Questions</p>
                    </div>
                  </div>
                  {isCheckboxVisible && (
                    <input
                      type="checkbox"
                      className="select-topic-checkbox"
                      disabled={isDisabled}
                      checked={isAssigned}
                      onChange={(e) => setIsAssigned(e.target.value)}
                    />
                  )}
                </div>
              )}

            </div>
            <div className="modal-buttons" style={{ marginTop: '0px' }}>
              <button onClick={() => setIsModalOpen(false)} className="modal-no-button">No</button>
              <button onClick={() => { handleQuickEndChapter(chapterId, classId, courseId, isAssigned); }} className="modal-yes-button">Yes</button>
            </div>
          </div>
        </div>
      )}
      {isLoader ? <Loader /> : ""}
    </div>
  );
};

export default MainContent;

