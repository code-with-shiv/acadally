'use client';
import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/studentcomponent/Sidebar';
import '../../../../public/style/student.css';
import Progress from '../../components/studentcomponent/Progress';
import RightSection from '../../components/studentcomponent/RightSection';
import axiosInstance from '../../auth';

export default function StudentWeb() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const [increase, setIncrease] = useState(false);
  const [decrease, setDecrease] = useState(false);
  const [activeTab, setActiveTab] = useState('progress');
  const [reCall, setReCall] = useState(0);
  const [coin, setCoin] = useState(false);
  const [gems, setGems] = useState(false);
  const [increaseGems, setIncreaseGems] = useState(false);
  const [decreaseGems, setDecreaseGems] = useState(false);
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
  const [reCallCoins, setReCallCoins] = useState(1);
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
    // Function to fetch balance data
    const fetchSubjectCard = async () => {
      setCardLoading(true); // Start loading
      // setBalanceError(null); // Reset error
      console.log('in fetchSubjectCard');
      try {
        const response = await axiosInstance.get(`studentapis/get_subject_card`);
        console.log('subject card',response);
        setSubjectData(response.data); // Update with API data
      } catch (error) {
        // setBalanceError(error); // Capture error
        console.log(error);
      } finally {
        setCardLoading(false); // Stop loading
      }
    };
  
    fetchSubjectCard(); // Call the API when the component mounts
  }, []);

console.log('checksubject',subjectData);


useEffect(() => {
  // Function to fetch balance data
  const fetchProgress = async () => {
    setCardLoading(true); // Start loading
    // setBalanceError(null); // Reset error
    console.log('in fetchProgress');
    try {
      const response = await axiosInstance.get(`studentapis/get_progress_data?course_id=${courseId}`);
      console.log('subject card',response);
      setProgressData(response.data); // Update with API data
    } catch (error) {
      // setBalanceError(error); // Capture error
      console.log(error);
    } finally {
      setCardLoading(false); // Stop loading
    }
  };

  fetchProgress(); // Call the API when the component mounts
}, [courseId]);

// const { data:progressData, loading:progressLoading, error:progressError, refetch:progressreRefetch } = useApi(
//   {
//     url: `studentapis/get_progress_data?course_id=${courseId}`,
//     // url: `/get_home_data?student_id=2&course_id=${courseId}`,
//   },
//   [courseId] // Re-run the API call when courseId changes
// );

  useEffect(() => {
    if (subjectData && subjectData.data && subjectData.data.length > 0) {
      console.log('testaa',subjectData);
      // Example logic: setting courseId based on the first item in subjectData
       const firstSubject = subjectData.data[0];
       console.log('firstSubject',firstSubject);
       console.log('firstSubject',firstSubject.course_id);
      if (firstSubject.course_id) {
        setCourseId(firstSubject.course_id);
      }
    }
    console.log('testaa',subjectData);
  }, [subjectData]);

  return (
    <div className="student_container">

       <Sidebar isCollapsed={isSidebarCollapsed} activeTab={activeTab} setActiveTab={setActiveTab} toggleSidebar={toggleSidebar} balanceData={balanceData} coinStatus={coin} gemStatus={gems} increaseValue={increase} decreaseValue={decrease} increaseGemsValue={increaseGems} decreaseGemsValue={decreaseGems} setCoin={setCoin} setGems={setGems} setDecreaseValue={setDecrease} setIncreaseGemsValue={setIncreaseGems} reCallCoins={reCallCoins} setReCallCoins={setReCallCoins} setShouldFetchBalance={setShouldFetchBalance} shouldFetchBalance={shouldFetchBalance} />

      <div className={`main-right-container ${isSidebarCollapsed ? 'collapsed' : ''}`}>
{/*       
        <Progress/>
        <RightSection/> */}

{activeTab == 'progress' && progressData && progressData.status == 'Success' &&(
  <Progress progressData={progressData} courseId={courseId}/>
  // <ProgressChapter />
)}

{subjectData.status == 'Success' &&(
            // <RightSection activeTab={activeTab} balanceData={balanceData} subjectData={subjectData} setCourseId={setCourseId} coinStatus={coin} gemStatus={gems} increaseValue={increase} decreaseValue={decrease} courseIdActive={courseId}/>
            <RightSection activeTab={activeTab} balanceData={balanceData} subjectData={subjectData} setCourseId={setCourseId} coinStatus={coin} gemStatus={gems} increaseValue={increase} decreaseValue={decrease} courseIdActive={courseId} increaseGemsValue={increaseGems}
            decreaseGemsValue={decreaseGems} setCoin={setCoin} setGems={setGems} setDecreaseValue={setDecrease} setIncreaseGemsValue={setIncreaseGems} reCallCoins={reCallCoins} setReCallCoins={setReCallCoins} setShouldFetchBalance={setShouldFetchBalance} shouldFetchBalance={shouldFetchBalance}/>
)}
      </div>
    </div>
  );
}
