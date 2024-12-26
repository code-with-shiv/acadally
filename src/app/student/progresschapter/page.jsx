'use client';
import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/studentcomponent/Sidebar';
import '../../../../public/style/student.css';
import ProgressChapter from '../../components/studentcomponent/ProgressChapter';
import ProgressRight from '../../components/studentcomponent/ProgressRight';
import axiosInstance from '../../auth';
import { useSearchParams } from 'next/navigation';

export default function ProgressChpt() {

  const searchParams = useSearchParams();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const [increase, setIncrease] = useState(false);
  const [decrease, setDecrease] = useState(false);
  const [activeTab, setActiveTab] = useState('progress');
  const [reCall, setReCall] = useState(0);
  const [coin, setCoin] = useState(false);
  const [gems, setGems] = useState(false);
  const [shouldFetchBalance, setShouldFetchBalance] = useState(false);
  const [balanceData, setBalanceData] = useState(null);
  const [balanceLoading, setBalanceLoading] = useState(false);
  const [balanceError, setBalanceError] = useState(null);

  const [cardLoading, setCardLoading] = useState(false);
  const [subjectData, setSubjectData] = useState([]);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [courseId, setCourseId] = useState(0);
  const [progressData, setProgressData] = useState([]);
  const [progressChapterData, setProgressChapterData] = useState([]);
  const [progressChapterDataTab, setProgressChapterDataTab] = useState([]);
  const [progressChapterRight, setProgressChapterRight] = useState(true);

 
  const [increaseGems, setIncreaseGems] = useState(false);
  const [decreaseGems, setDecreaseGems] = useState(false);
  const [reCallCoins, setReCallCoins] = useState(1);
  
  const [chapterId, setChapterId] = useState(0);
  const [testType, setTestType] = useState('');
  // const [courseId, setCourseId] = useState(0);

  const chapterIdparam = searchParams.get('chapterid');
  const courseIdparam = searchParams.get('courseid');
  const testTypeparam = searchParams.get('test_type');
 
  // const router = useRouter();
  // console.log(schoolNameParam);
  // localStorage.removeItem("quizResponses");
    useEffect(() => {
      // Set state based on query parameters
     
      (chapterIdparam)? setChapterId(chapterIdparam):0;
      (courseIdparam)? setCourseId(courseIdparam):0;
      (testTypeparam)? setTestType(testTypeparam):'';
    
    }, [chapterIdparam,courseIdparam,testTypeparam]); // 
  // Function to toggle the sidebar
  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  useEffect(() => {
    // Function to fetch balance data
    const fetchBalance = async () => {
      setBalanceLoading(true); // Start loading
      setBalanceError(null); // Reset error
      try {
        const response = await axiosInstance.get(`studentapis/get_balance`);
        setBalanceData(response.data); // Update with API data
      } catch (error) {
        setBalanceError(error); // Capture error
      } finally {
        setBalanceLoading(false); // Stop loading
      }
    };
  
    fetchBalance(); // Call the API when the component mounts
  }, [shouldFetchBalance]); 


  useEffect(() => {
      const fetchChapterDataTab1 = async () => {
        try {
          console.log('courseId:', courseId);
          const response = await axiosInstance.get(
            `studentapis/get_student_report_data?course_id=${courseId}&chapter_id=${chapterId}&tab=2`
          );
          const data = response.data;
          console.log('Tab 1 Data:', data);
          setProgressChapterDataTab(data);
          // Simulate setting chapter data
          // setProgressChapterDataTab1(data);
        } catch (error) {
          console.error('Error fetching Tab 1 data:', error);
        }
      };
  
      if (courseId && chapterId) {
        fetchChapterDataTab1();
      }
    }, [chapterId, courseId]); // Dependency array ensures the effect runs when chapterId or courseId changes
  
    // Fetch data for Tab 2
    useEffect(() => {
      const fetchChapterDataTab2 = async () => {
        try {
          const response = await axiosInstance.get(
            `studentapis/get_student_report_data?course_id=${courseId}&chapter_id=${chapterId}&tab=1`
          );
          const data = response.data;
          console.log('Tab 2 Data:', data);
          setProgressChapterData(data)

          // Simulate setting chapter data
          // setProgressChapterDataTab2(data);
        } catch (error) {
          console.error('Error fetching Tab 2 data:', error);
        }
      };
  
      if (courseId && chapterId) {
        fetchChapterDataTab2();
      }
    }, [chapterId, courseId]);

  return (

    <div className="student_container">

      {/* <Sidebar isCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar} /> */}

      <Sidebar isCollapsed={isSidebarCollapsed} activeTab={activeTab} setActiveTab={setActiveTab} toggleSidebar={toggleSidebar} balanceData={balanceData} coinStatus={coin} gemStatus={gems} increaseValue={increase} decreaseValue={decrease} increaseGemsValue={increaseGems}
            decreaseGemsValue={decreaseGems} setCoin={setCoin} setGems={setGems} setDecreaseValue={setDecrease} setIncreaseGemsValue={setIncreaseGems} reCallCoins={reCallCoins} setReCallCoins={setReCallCoins} setShouldFetchBalance={setShouldFetchBalance} shouldFetchBalance={shouldFetchBalance}/>

      <div className={`main-right-container ${isSidebarCollapsed ? 'collapsed' : ''}`}>

      {/* {activeTab == 'progress' && progressChapterData.status == 'Success' &&( */}

  <ProgressChapter progressChapterData={progressChapterData} progressChapterDataTab={progressChapterDataTab} setProgressChapterRight={setProgressChapterRight} testType={testType} chapterId={chapterId} courseId={courseId} balanceData={balanceData}/>

  <ProgressRight progressChapterData={progressChapterData} progressChapterDataTab={progressChapterDataTab} progressChapterRight={progressChapterRight}/>

        {/* <ProgressChapter/>

        <ProgressRight/> */}
      </div>
    </div>
  );
}
