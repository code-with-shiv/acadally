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
import axiosInstance from '../auth';
import Loader from "../components/studentcomponent/Loader";
export default function StudentWeb() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [courseId, setCourseId] = useState(0);
  const [shouldFetchBalance, setShouldFetchBalance] = useState(1);
  const [reCall, setReCall] = useState(0);
  const [coin, setCoin] = useState(false);
  const [gems, setGems] = useState(false);

  const [increase, setIncrease] = useState(0);
  const [decrease, setDecrease] = useState(0);
  const [increaseGems, setIncreaseGems] = useState(false);
  const [decreaseGems, setDecreaseGems] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [progressChapterData, setProgressChapterData] = useState([]);
  const [progressChapterDataTab, setProgressChapterDataTab] = useState([]);
  const [progressChapterRight, setProgressChapterRight] = useState(true);
  const [isLoader, setIsLoader] = useState(false);
  // setUserLoginvalue(userLoginData)
  const [UserLoginvalue, setUserLoginvalue] = useState([]);

  const [balanceData, setBalanceData] = useState(null);
  const [balanceLoading, setBalanceLoading] = useState(false);
  const [cardLoading, setCardLoading] = useState(false);
  const [balanceError, setBalanceError] = useState(null);
  const [subjectData, setSubjectData] = useState([]);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loginCall, setLoginCall] = useState(0);
  const [reCallCoins, setReCallCoins] = useState(1);
  const [reCallCard, setReCallCard] = useState(1);
  const [callBuyHome, setCallBuyHome] = useState(false);

// Function to toggle the sidebar
const toggleSidebar = () => {
  setIsSidebarCollapsed(!isSidebarCollapsed);
};

useEffect(() => {
  // setIsLoader(true);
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
      // setIsLoader(false);
    }
  };

  fetchBalance(); // Call the API when the component mounts
}, [shouldFetchBalance]); 

   useEffect(() => {
    // Function to fetch balance data
    // setIsLoader(true);
    const fetchSubjectCard = async () => {
      setCardLoading(true); // Start loading
      // setBalanceError(null); // Reset error
      console.log('in fetchSubjectCard');
      try {
        const response = await axiosInstance.get(`studentapis/get_subject_card`);
        console.log('testcard',response);
        setSubjectData(response.data); // Update with API data
      } catch (error) {
        // setBalanceError(error); // Capture error
        console.log(error);
      } finally {
        setCardLoading(false); // Stop loading
        // setIsLoader(false);
      }
    };
  
    fetchSubjectCard(); // Call the API when the component mounts
  }, [reCallCard]);

console.log('checksubject',subjectData);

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


useEffect(() => {
  // Function to fetch balance data
  // setIsLoader(true);
  const fetchHomeData = async () => {
    setCardLoading(true); // Start loading
    // setBalanceError(null); // Reset error
    console.log('in fetchSubjectCard');
    try {
      const response = await axiosInstance.get(`studentapis/get_home_data?course_id=${courseId}`);
      console.log('subject card',response);
      setData(response.data); // Update with API data
    } catch (error) {
      // setBalanceError(error); // Capture error
      console.log(error);
    } finally {
      setCardLoading(false); // Stop loading
      // setIsLoader(false);
    }
  };

  if(courseId > 0){
  fetchHomeData();
  } // Call the API when the component mounts
}, [courseId]);

console.log('new',data);

  // API call to get balance

  useEffect(() => {
    // Function to call the API
    // setIsLoader(true);
    const fetchData = async () => {
      setLoading(true); // Set loading state
      try {
        const response = await axiosInstance.get(`studentapis/gamification_login`);
        console.log('testnew',response);
        // if (UserLoginvalue.data && UserLoginvalue.data.data && UserLoginvalue.data.data.length > 0) {
        console.log('newcheckdata',UserLoginvalue);
        console.log('localStoragelocalStorage',localStorage.getItem('UserLoginvaluedata'));

        const storedLoginData  =JSON.parse(localStorage.getItem('UserLoginvaluedata'));
        // localStorage.removeItem('UserLoginvaluedata');
        // !storedLoginData || 
        // storedLoginData.data && (storedLoginData.data.today_login_flag == false || storedLoginData.data.first_time == false
        if(response.data.data && (response.data.data.today_login_flag == true || response.data.data.first_time == true)){
          console.log('222222222222');
          console.log(response.data);
          localStorage.setItem('UserLoginvaluedata',JSON.stringify(response.data));
          // setLoginCall
          setLoginCall((prevState) => (prevState === 0 ? 1 : 0));
          // setUserLoginvalue(response);
          console.log('1111');
         } // Store the API response data
        // }

      } catch (err) {
        // setError(err.message || 'Something went wrong'); // Handle error
        console.error('API call failed:', err); // Log the error
      } finally {
        setLoading(false); // Reset loading state
        // setIsLoader(false);
      }
    };

    fetchData(); // Invoke the function to fetch data

  }, []);

console.log('UserLoginvalue',UserLoginvalue);
  useEffect(() => {
    if (typeof window !== "undefined") {
      // Access `localStorage` only if `window` is defined
      const storedFirstTime = localStorage.getItem("firstTime");  // Store the result as a boolean
      const storedTodayLogin = localStorage.getItem("todayLogin");

      // const storedReview = localStorage.getItem("review");

      const storedReview = localStorage.getItem("storedReviewclaim");;

      console.log('storedReviewstoredReview',storedReview);
      console.log('todayLogintodayLogintodayLogin',storedTodayLogin);
      // localStorage.removeItem("firstTime");
      // localStorage.removeItem("todayLogin");
      // localStorage.removeItem("review");
      // Store the result as a boolean
      console.log("storedFirstTime");
      console.log(storedFirstTime);
      console.log(storedTodayLogin);
      // storedReviewclaim
      // Set the state based on the conditions
      if (storedFirstTime || storedTodayLogin || storedReview) {
        console.log("storedFirstTimestoredFirstTime");
        
        setCoin(true);
        // setIncrease(80);
        setDecrease(false);
        // setShouldFetchBalance(true);
        setShouldFetchBalance((prevCoin) => (prevCoin === 1 ? 0 : 1));

        if(storedFirstTime || storedTodayLogin){
          setIncrease(10);
        }

        console.log("storedReview2222",storedReview);

        if(storedReview){
          setIncrease(storedReview);
        }
        if(storedFirstTime){
          setGems(true);
          setIncreaseGems(50);
          // setDecreaseGems();
        }else{
          setGems(false);
          setIncreaseGems(0);
          setDecreaseGems(0); 
        }
        // setGems(true);
        // localStorage.removeItem("review");
      } else {
        setGems(false);
        setCoin(false);
        setIncrease(0);
        setDecrease(0);
        setIncreaseGems(0);
          setDecreaseGems(0);
        // setShouldFetchBalance(false);
        setShouldFetchBalance((prevCoin) => (prevCoin === 1 ? 0 : 1));
      }
      
    }
  }, [reCall]); // This effect should run only once on mount (when the component is loaded)

if(UserLoginvalue.status == 'Success') {
  console.log('UserLoginvalue2',UserLoginvalue.data.student_id);
  localStorage.setItem('user_id',UserLoginvalue.data.student_id);
}

// if (loading || balanceLoading || cardLoading) {
//   return <div>Loading...</div>;
// }

// console.log('progressData',progressData);
console.log('testactiveTab',activeTab);
// console.log('progressChapterData',progressChapterData);
console.log('courseIdcourseIdcourseId',courseId);

  return (
    <div className="student_container">
      <Sidebar isCollapsed={isSidebarCollapsed} activeTab={activeTab} setActiveTab={setActiveTab} toggleSidebar={toggleSidebar} balanceData={balanceData} coinStatus={coin} gemStatus={gems} increaseValue={increase} decreaseValue={decrease} increaseGemsValue={increaseGems}
            decreaseGemsValue={decreaseGems} setCoin={setCoin} setGems={setGems} setDecreaseValue={setDecrease} setIncreaseGemsValue={setIncreaseGems} reCallCoins={reCallCoins} setReCallCoins={setReCallCoins} setShouldFetchBalance={setShouldFetchBalance} shouldFetchBalance={shouldFetchBalance} setIsLoader={setIsLoader}/>
      
      {/* const [coin, setCoin] = useState(false);
  const [gems, setGems] = useState(false);

  const [increase, setIncrease] = useState(0);
  const [decrease, setDecrease] = useState(0);
  const [increaseGems, setIncreaseGems] = useState(false);
  const [decreaseGems, setDecreaseGems] = useState(false); */}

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
      LoginCall={setLoginCall}
      loginCall={loginCall}
      setIsLoader={setIsLoader}
      isLoader={isLoader}
      setCallBuyHome={setCallBuyHome}
    />
  )
) }

{subjectData.status == 'Success' &&(
            <RightSection activeTab={activeTab} balanceData={balanceData} subjectData={subjectData} setCourseId={setCourseId} coinStatus={coin} gemStatus={gems} increaseValue={increase} decreaseValue={decrease} courseIdActive={courseId} increaseGemsValue={increaseGems}
            decreaseGemsValue={decreaseGems} setCoin={setCoin} setGems={setGems} setDecreaseValue={setDecrease} setIncreaseGemsValue={setIncreaseGems} reCallCoins={reCallCoins} setReCallCoins={setReCallCoins} setShouldFetchBalance={setShouldFetchBalance} shouldFetchBalance={shouldFetchBalance} setReCallCard={setReCallCard} setIsLoader={setIsLoader} callBuyHome={callBuyHome} setCallBuyHome={setCallBuyHome}/>
)}
          </>
        {/* ) : (
          ''
        )} */}

      </div>
      {isLoader ? <Loader /> : ''}
    </div>
    // <Quiz/>
  );
}
