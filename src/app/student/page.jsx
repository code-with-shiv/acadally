'use client';
import React, { useEffect, useState } from 'react';
import Sidebar from '../components/studentcomponent/Sidebar';
import MainContent from '../components/studentcomponent/MainContent';
import RightSection from '../components/studentcomponent/RightSection';

import HomeAssignedChapter from '../components/studentcomponent/HomeAssignedChapter';
import Progress from '../components/studentcomponent/Progress';
import Quiz from './testenvironment/page';
import useApi from '../hooks/studentApiCall.js';
import ProgressChapter from '../components/studentcomponent/ProgressChapter';
import ProgressRight from '../components/studentcomponent/ProgressRight';
import Resources from '../components/studentcomponent/Resources';

export default function StudentWeb() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [courseId, setCourseId] = useState(0);
  const [shouldFetchBalance, setShouldFetchBalance] = useState(false);
  const [reCall, setReCall] = useState(0);
  const [coin, setCoin] = useState(false);
  const [gems, setGems] = useState(false);

  const [increase, setIncrease] = useState(false);
  const [decrease, setDecrease] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [progressChapterData, setProgressChapterData] = useState([]);
  const [progressChapterDataTab, setProgressChapterDataTab] = useState([]);
  const [progressChapterRight, setProgressChapterRight] = useState(true);
  // setUserLoginvalue(userLoginData)
  const [UserLoginvalue, setUserLoginvalue] = useState('');

  
// Function to toggle the sidebar
const toggleSidebar = () => {
  setIsSidebarCollapsed(!isSidebarCollapsed);
};

const { data: balanceData, loading: balanceLoading, error: balanceError } = useApi(
  {
    url: `studentapis/get_balance`,
  },
  [shouldFetchBalance]
);
console.log('Balance Data:', balanceData);
//   const [userLoginData, setUserLoginData] = useState([{
//     "status": "success",
//     "message": "Done",
//     "data": {
//         "old_gems": 51,
//         "old_coins": 895,
//         "cur_gems": 51,
//         "cur_coins": 895,
//         "today_login_flag": false,
//         "first_time": true
//     }
// }]);

   // API call to get_subject_card
   const {
     data: subjectData,
     loading: subjectLoading,
     error: subjectError,
   } = useApi(
     {
       url: `studentapis/get_subject_card`,
     },
     [] // Empty dependency array to fetch once on component mount
   );

  useEffect(() => {
    if (subjectData && subjectData.data.length > 0) {
      console.log('testaa',subjectData);
      // Example logic: setting courseId based on the first item in subjectData
       const firstSubject = subjectData.data[0];
       console.log('firstSubject',firstSubject);
       console.log('firstSubject',firstSubject.course_id);
      if (firstSubject.course_id) {
        setCourseId(firstSubject.course_id);
      }
    }
  }, [subjectData]);

const { data, loading, error, refetch } = useApi(
  {
    url: `studentapis/get_home_data?course_id=${courseId}`,
    // url: `/get_home_data?student_id=2&course_id=${courseId}`,
  },
  [courseId] // Re-run the API call when courseId changes
);

console.log('new',data);

  // API call to get balance

  useEffect(() => {
    if (typeof window !== "undefined") {
      // Access `localStorage` only if `window` is defined
      const storedFirstTime = localStorage.getItem("firstTime");  // Store the result as a boolean
      const storedTodayLogin = localStorage.getItem("todayLogin");
      const storedReview = localStorage.getItem("review");
      localStorage.removeItem("firstTime");
      localStorage.removeItem("todayLogin");
      localStorage.removeItem("review");
      // Store the result as a boolean
      console.log("storedFirstTime");
      console.log(storedFirstTime);
      console.log(storedTodayLogin);

      // Set the state based on the conditions
      if (storedFirstTime || storedTodayLogin || storedReview) {
        console.log("storedFirstTimestoredFirstTime");
        
        setCoin(true);
        setIncrease(true);
        setDecrease(false); 
        setShouldFetchBalance(true);
        
        if(storedFirstTime){
          setGems(true);
        }else{
          setGems(false);
        }
        setGems(true);
        // localStorage.removeItem("review");
      } else {
        setGems(false);
        setCoin(false);
        setIncrease(false);
        setDecrease(false);
        setShouldFetchBalance(false);
      }
    }
  }, [reCall]); // This effect should run only once on mount (when the component is loaded)

const { data: userLoginData, loading: loginLoading, error: loginError } = useApi(
  { url: `studentapis/gamification_login` },
  [] // Empty array to fetch once on mount
);

useEffect(() => {
  if (userLoginData && !UserLoginvalue) {
    // Set the user login value only if it's not already set
    setUserLoginvalue(userLoginData);
  }
}, [userLoginData, UserLoginvalue]);


console.log('UserLoginvalue',UserLoginvalue);

if(UserLoginvalue.status == 'Success') {
  console.log('UserLoginvalue2',UserLoginvalue.data.student_id);
  localStorage.setItem('user_id',UserLoginvalue.data.student_id);
}
const isDataValid = data && (Array.isArray(data) ? data.length > 0 : Object.keys(data).length > 0);
console.log("coin",coin);

const { data:progressData, loading:progressLoading, error:progressError, refetch:progressreRefetch } = useApi(
  {
    url: `studentapis/get_progress_data?course_id=${courseId}`,
    // url: `/get_home_data?student_id=2&course_id=${courseId}`,
  },
  [courseId] // Re-run the API call when courseId changes
);

if (loading || progressLoading || loginLoading || subjectLoading || balanceLoading) {
  return <div>Loading...</div>;
}


console.log('progressData',progressData);
console.log('testactiveTab',activeTab);
console.log('progressChapterData',progressChapterData);
console.log('courseIdcourseIdcourseId',courseId);
  return (
    <div className="student_container">
      <Sidebar setProgressChapterData={setProgressChapterData} isCollapsed={isSidebarCollapsed} activeTab={activeTab} setActiveTab={setActiveTab} toggleSidebar={toggleSidebar} balanceData={balanceData} coinStatus={coin} gemStatus={gems} increaseValue={increase} decreaseValue={decrease}/>
      
      <div className={`main-right-container ${isSidebarCollapsed ? 'collapsed' : ''}`}>
        {/* <MainContent/> */}
        {/* {isDataValid ? ( */}
          <>
            {/* Pass valid data to HomeAssignedChapter */}

            {activeTab == 'home' && (
  data && data.status == 'Success' && data.data.default == true ? (
    <MainContent />
  ) : (
    <HomeAssignedChapter
      chapterData={data}
      balanceData={balanceData}
      userLoginData={UserLoginvalue}
      setReCall={setReCall}
    />
  )
) }

{activeTab == 'progress' && progressData && progressData.status == 'Success' && progressChapterData.status !== 'Success' &&(
  <Progress progressData={progressData} setProgressChapterData={setProgressChapterData} setProgressChapterDataTab={setProgressChapterDataTab} setProgressChapterRight={setProgressChapterRight} courseId={courseId}/>
  // <ProgressChapter />
)}

{activeTab == 'progress' && progressChapterData.status == 'Success' &&(
  // <Progress progressData={progressData} setProgressChapterData={setProgressChapterData}/>
  <ProgressChapter progressChapterData={progressChapterData} setProgressChapterData={setProgressChapterData} progressChapterDataTab={progressChapterDataTab} setProgressChapterRight={setProgressChapterRight}/>
)}

{activeTab == 'resources' && (
  <Resources />
)}

{activeTab == 'progress' && progressChapterData.status == 'Success' &&(
 <ProgressRight progressChapterData={progressChapterData} progressChapterDataTab={progressChapterDataTab} progressChapterRight={progressChapterRight}/>
)}

{progressChapterData.status !== 'Success' &&(
            <RightSection activeTab={activeTab} balanceData={balanceData} subjectData={subjectData} setCourseId={setCourseId} coinStatus={coin} gemStatus={gems} increaseValue={increase} decreaseValue={decrease} courseIdActive={courseId}/>
)}
          </>
        {/* ) : (
          ''
        )} */}

      </div>

    </div>
    // <Quiz/>
  );
}
