
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { HiFlag } from "react-icons/hi";
import left from "../../../../public/images/teacher/left.svg";
import { fetchtodotaskslist } from '../../api/teacherAPI';
import {TodoListUpdate} from '../../api/teacherAPI';
import { useRouter } from 'next/navigation';
const statsData = [
    { title: "High", value: 47 },
    { title: "Medium", value: 15 },
    { title: "Low", value: 15 },
];

const Todo = () => {
    const router = useRouter();
    const [activePriority, setActivePriority] = useState(null);
    const [recallTodo, setRecallTodo] = useState(0);
    const [todoTasksListData,setTodoTasksListData]= useState([]);
    const handleCardClick = (priority) => {
        setActivePriority(priority);
    };

    useEffect(() => {
        const fetchData = async () => {
          try {
            const response = await fetchtodotaskslist();
      
            console.log('API Response: fetchcriticaltaskslist', response);
            // Optionally set your state if you want to use the response data:
            // console.log();
            setTodoTasksListData(response);
            // setNotificationsCount(response.message.data.notification.length);
            // setIsModalOpen(true);
      
          } catch (err) {
            console.error('Error fetching chapter details:', err);
            // Optionally show a toast error if needed:
            // toast.error('Error chapter details. Please try again.');
          } finally {
            // Optionally handle any cleanup or set loading state here
            // setIsLoading(false);
            // setIsAssignModalOpen(false);
          }
        };
      
          fetchData();
        
      }, [recallTodo]); 

      const handleTodoList = async (type,class_id,course_id,chapter_id,school_id,header,case_message) => {
 
        if(type == 1){
          router.push(`/teacher/class_overview/upcoming_chapters?class_id=${class_id}&course_id=${course_id}`);
        }else if(type == 2 || type == 3){  
          router.push(`/teacher/chapter_details?chapter_id=${chapter_id}&class_id=${class_id}&course_id=${course_id}`);
      }else{
        // TodoListUpdate
        try {
          const response = await TodoListUpdate(school_id,
            header,
          case_message,
          class_id,  
            course_id,
            chapter_id);
      
          // setQuickChapterData(response);
          console.log('API Response: TodoListUpdate', response);
          // setIsModalOpen(true);
      
         
      
        } catch (err) {
          // toast.error('Error chapter details. Please try again.');
          console.error('Error TodoListUpdate', err);
        } finally {
          setRecallTodo((pre) => (pre === 0 ? 1 : 0));
          // setIsLoading(false);
          // setIsAssignModalOpen(false);
        }
      }
      }

    return (
        <div className="main-content">
            <div className="class-overview-header">
                <div className="classheading">
                    <span>
                        <Image src={left} alt="Left Icon" width={20} height={20} />
                    </span>
                    <h2>My Priority Tasks</h2>
                </div>
            </div>

            <div className="my-classes-section">
                <p className="mb20 col4">Stay ahead by completing all tasks promptly</p>
                <div className="classes-container" style={{ width: '75%' }}>
                    {statsData.map((stat, index) => {
                        const getClassNames = () => {
                            if (stat.title === "High") return { cardClass: 'red', bgClass: 'bg1' };
                            if (stat.title === "Medium") return { cardClass: 'brown', bgClass: 'bg2' };
                            if (stat.title === "Low") return { cardClass: 'gray', bgClass: 'bg4' };
                            return { cardClass: '', bgClass: '' };
                        };

                        const { cardClass, bgClass } = getClassNames();
                        const isActive = activePriority === stat.title;

                        return (
                            <div
                                key={index}
                                className={`stat-card ${cardClass} ${isActive ? 'active' : ''}`}
                                onClick={() => handleCardClick(stat.title)}
                                style={{
                                    display: 'flex',
                                    gap: '15px',
                                    padding: '10px',
                                    backgroundColor: isActive ? `var(--${cardClass}-active-bg)` : '',
                                    color: isActive ? `var(--${cardClass}-active-color)` : '',
                                }}
                            >
                                <div
                                    className={`icon-container ${bgClass}`}
                                    style={{
                                        backgroundColor: isActive ? `var(--${bgClass}-active-bg)` : '',
                                        color: isActive ? `var(--${bgClass}-active-color)` : '',
                                    }}
                                >
                                    <HiFlag />
                                </div>
                                <div className="class-cont" style={{ textAlign: 'left' }}>
                                    <p style={{ fontSize: '13px' }}>{stat.title}</p>
                                    <h4 className="fw" style={{ fontSize: '20px' }}>{stat.value}</h4>
                                </div>
                            </div>
                        );
                    })}
                </div>

             {todoTasksListData?.message?.data?.notification?.map((task, index) => (
  <div key={index} className='chart-section mb20 mt20' filter={task.priority}>
    <div className='dfjs todocardtop high-head'>
      <p>{task.header}</p>
      <span>{task.class_name}</span>
    </div>
    <div className='dfjs highborder'>
      <div className='df ml10'>
        <p className="chapter-name" style={{ fontSize: '18px', color: '#6166AE' }}>
        {task.notification_message.title}
        </p>
        <p className="subheading">{task.notification_message.message}</p>
      </div>
      <div className='df' style={{ gap: '10px', flexDirection: 'row' }}>

{task.header_condition === 'start_chapter' ? (
  <>
    <button className="modal-no-button" onClick={() => handleTodoList(0,task.section_id,task.course_id,task.chapter_id,task.school_id,task.header,task.case)}
      >Not Yet, Starting Soon</button>
    <button className="modal-yes-button" onClick={() => handleTodoList(1,task.section_id,task.course_id,task.chapter_id,task.school_id,task.header,task.case)}>Yes, Start Now</button>
  </>
) : task.header_condition === 'end_chapter' ? (
  <>
    <button className="modal-no-button" onClick={() => handleTodoList(0,task.section_id,task.course_id,task.chapter_id,task.school_id,task.header,task.case)}
      >Not Yet, Ending Soon</button>
    <button className="modal-yes-button" onClick={() => handleTodoList(2,task.section_id,task.course_id,task.chapter_id,task.school_id,task.header,task.case)}>Yes, End Now</button>
  </>
) : task.header_condition === 'assign_more_topics' ? (
  <>
    <button className="modal-no-button" onClick={() => handleTodoList(0,task.section_id,task.course_id,task.chapter_id,task.school_id,task.header,task.case)}
      >No, End Chapter</button>
    <button className="modal-yes-button" onClick={() => handleTodoList(3,task.section_id,task.course_id,task.chapter_id,task.school_id,task.header,task.case)}>Yes, Assign Topics</button>
  </>
) : task.header_condition === 'general_reminders' ? (
  <>
    {/* <button className="modal-no-button">No, End Chapter</button> */}
    <button className="modal-yes-button" onClick={() => handleTodoList(0,task.section_id,task.course_id,task.chapter_id,task.school_id,task.header,task.case)}>Ok, Got it</button>
  </>
) : task.header_condition === 'appreciation_messages' ? (
  <>
    {/* <button className="modal-no-button">No, End Chapter</button> */}
    <button className="modal-yes-button" onClick={() => handleTodoList(0,task.section_id,task.course_id,task.chapter_id,task.school_id,task.header,task.case)}>Ok, Thank you</button>
  </>
) : task.header_condition === 'reports' ? (
  <>
    {/* <button className="modal-no-button">No, End Chapter</button> */}
    <button className="modal-yes-button" >View Reports</button>
  </>
) : null}  
      </div>
    </div>
  </div>
))}

            </div>
        </div>
    );
};

export default Todo;




