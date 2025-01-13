'use client';

import React, { useEffect, useState } from 'react';
import Sidebar from '../components/studentcomponent/Sidebar';
import MainContent from '../components/studentcomponent/MainContent';
import RightSection from '../components/studentcomponent/RightSection';

// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import HomeAssignedChapter from '../components/studentcomponent/HomeAssignedChapter';
import Progress from '../components/studentcomponent/Progress';
import Quiz from './testenvironment/page';
import useApi from '../hooks/studentApiCall.js';
import ProgressChapter from '../components/studentcomponent/ProgressChapter';
import ProgressRight from '../components/studentcomponent/ProgressRight';
import Resources from '../components/studentcomponent/Resources';
import axiosInstance from '../auth';
import Loader from "../components/studentcomponent/Loader";
import { useSearchParams } from 'next/navigation';
import { RxCross2 } from "react-icons/rx";
import Gem from "../../../public/images/studentimg/Gems.svg";
import CoinFrame from "../../../public/images/studentimg/CoinFrame.svg";
import Image from 'next/image';
import Coin from "../../../public/images/studentimg/Coin.svg";
import Gems from "../../../public/images/studentimg/Gems.svg";
import PlantPopup from "../../../public/images/studentimg/PlantPopup.svg";
import TreePopup from "../../../public/images/studentimg/TreePopup.svg";
import JinnyLamp from "../../../public/images/studentimg/JinnyLamp.svg";
import Oops from "../../../public/images/studentimg/oops.svg";
import Right from "../../../public/images/studentimg/right.svg";
export default function StudentWeb() {

  const searchParams = useSearchParams();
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

  const [newChapterId, setNewChapterId] = useState(0);
  const [chapterStatus, seChapterStatus] = useState(0);
  const [newCourseId, setNewCourseId] = useState(0);
  const [isPopupOpenBuy, setIsPopupOpenBuy] = useState(false);
  const [buyMoreGems, setBuyMoreGems] = useState(0);
  const [buyStatus, setBuyStatus] = useState(true);
  const [remainingCoinsStatus, setRemainingCoinsStatus] = useState(0);
  const [balanceDataFetch, setBalanceDataFetch] = useState(0);
  const [gemCount, setGemCount] = useState(1);
  const [infoCoin, setInfoCoin] = useState(false);
  const [infoGems, setInfoGems] = useState(false);
  const [userName, setUserName] = useState('');
  const chapterIdparam = searchParams.get('chapterId');
  const courseIdparam = searchParams.get('courseId');
  const statusparam = searchParams.get('status');
  const [key, setKey] = useState(0);
    useEffect(() => {
      // Set state based on query parameters
      (chapterIdparam)? setNewChapterId(chapterIdparam):0;
      (courseIdparam)? setNewCourseId(courseIdparam):0;
      (statusparam)? seChapterStatus(statusparam):0;

    }, [chapterIdparam,courseIdparam,statusparam]);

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
  }, [reCallCard,key]);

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
      if(newCourseId){
      setCourseId(newCourseId);
      }
    }
    console.log('testaa',subjectData);
  }, [subjectData,key]);


useEffect(() => {
  // Function to fetch balance data
  // setIsLoader(true);
  const fetchHomeData = async () => {
    setCardLoading(true); // Start loading
    // setBalanceError(null); // Reset error
    console.log('in fetchSubjectCard');
    try {
      let apiurl ;
      if(chapterStatus){
        setCourseId(newCourseId);
        // newChapterId,chapterStatus,newCourseId
        apiurl = `studentapis/get_home_data?course_id=${newCourseId}&chapter_id=${newChapterId}`
      }else{
       
        apiurl = `studentapis/get_home_data?course_id=${courseId}`
      }
      const response = await axiosInstance.get(`${apiurl}`);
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
}, [courseId,newChapterId,chapterStatus,newCourseId,key]);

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
          // setLoginCall((prevState) => (prevState === 0 ? 1 : 0));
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
        setLoginCall((prevState) => (prevState === 0 ? 1 : 0));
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

const handleBuyGem = async () => {
  const fetchBalance = async () => {
    try {
      const response = await axiosInstance.get(`studentapis/get_balance`);
      console.log('testdata', response.data.status);
      if (response.data.status === 'Success') {
        setBalanceDataFetch(response.data.data.cur_coins); // Update with API data
        return response.data.data.cur_coins; // Return the current coins
      }
      return 0; // Default to 0 if status is not success
    } catch (error) {
      console.error("Error fetching balance:", error);
      return 0; // Return 0 on error
    }
  };

  const fetchcoins = await fetchBalance(); // Await the balance fetch
  console.log("Fetched coins:", fetchcoins);

  let show_msg = true;

  if (fetchcoins >= 50) {
    show_msg = true;
  } else {
      show_msg = false;
  }
  setBuyStatus(show_msg);
  // $remaining_coins = abs((50 * 1) - $student_balancedata);
  //             if ($remaining_coins >= 50) {
  //                 $more_gems = floor($remaining_coins / 50);
  //             } else {
  //                 $more_gems = 0;
  //             }

              const calculateMoreGems = (gemCost, studentBalance) => {
                const remainingCoins = Math.abs((gemCost * 1) - studentBalance);
                setRemainingCoinsStatus(remainingCoins);
                let moreGems = 0;

                if (remainingCoins >= gemCost) {
                  moreGems = Math.floor(remainingCoins / gemCost);
                }

                return moreGems;
              };

              // Example usage:
              const gemCost = 50; // Cost of 1 gem in coins
              const studentBalance = fetchcoins; // Example student balance

              const moreGems = calculateMoreGems(gemCost, studentBalance);
              console.log('moreGems',moreGems);

              setBuyMoreGems(moreGems);
            console.log('show_msg',show_msg);
            // Show the popup after fetching the balance
            setIsPopupOpenBuy(true);
};

const handleGemChange = (increment) => {
  if (gemCount + increment >= 1) {
    let totalCount =gemCount + increment;
      setGemCount(gemCount + increment);
  
  console.log('balanceDataFetchcount',balanceDataFetch); // Update with API data


  let show_msg = true;
  let count_val = (gemCount + increment) * 50;
  if (balanceDataFetch >= count_val) {
    show_msg = true;
  } else {
    show_msg = false;
  }
  setBuyStatus(show_msg);
  console.log('show_msgincre',show_msg);
  

              const calculateMoreGems = (gemCost, studentBalance,totalCount) => {
                const remainingCoins = Math.abs((gemCost * totalCount) - studentBalance);
                setRemainingCoinsStatus(remainingCoins);
                let moreGems = 0;

                if (remainingCoins >= gemCost) {
                  moreGems = Math.floor(remainingCoins / gemCost);
                }

                return moreGems;
              };

              // Example usage:
              const gemCost = 50; // Cost of 1 gem in coins
              const studentBalance = balanceDataFetch; // Example student balance

              const moreGems = calculateMoreGems(gemCost, studentBalance,totalCount);
              console.log('moreGems',moreGems);

              setBuyMoreGems(moreGems);
            console.log('show_msg',show_msg);
            }

};


const handleBuyGemsFromCoins = async() => {
  setIsLoader(true);
  console.log('handleBuyGems',gemCount);

  try {
    const response = await axiosInstance.get(`/studentapis/convert_coin_to_gems?gem_count=${gemCount}`);

    console.log('API Response:', response.data);
    setIsPopupOpenBuy(false);

    // setDecrease(gemCount * 50);
    // setIncreaseGems(gemCount);

    setCoin(true);
    setGems(true);
    setDecrease(gemCount * 50);
    setIncreaseGems(gemCount);

    setIncrease(false);
    setReCallCoins((prevCoin) => (prevCoin === 1 ? 0 : 1));
    setShouldFetchBalance((prevCoin) => (prevCoin === 1 ? 0 : 1));
    return response.data;
  } catch (error) {
    setIsPopupOpenBuy(false);
    console.error('Error converting coins to gems:', error.response ? error.response.data : error.message);
    throw error;
  } finally {
    setIsLoader(false);
    setIsPopupOpenBuy(false);
    setCallBuyHome(false);
  }

}

const handleOverlayClick = (e) => {
  if (e.target.classList.contains('popup-overlay')) {
    setIsPopupOpenBuy(false);
    setCallBuyHome(false);
  }
};

  return (
    <div className="student_container">
      <Sidebar isCollapsed={isSidebarCollapsed} activeTab={activeTab} setActiveTab={setActiveTab} toggleSidebar={toggleSidebar} balanceData={balanceData} coinStatus={coin} gemStatus={gems} increaseValue={increase} decreaseValue={decrease} increaseGemsValue={increaseGems}
            decreaseGemsValue={decreaseGems} setCoin={setCoin} setGems={setGems} setDecreaseValue={setDecrease} setIncreaseGemsValue={setIncreaseGems} reCallCoins={reCallCoins} setReCallCoins={setReCallCoins} setShouldFetchBalance={setShouldFetchBalance} shouldFetchBalance={shouldFetchBalance} setIsLoader={setIsLoader} setIsPopupOpenBuy={setIsPopupOpenBuy} handleBuyGem={handleBuyGem} setKey={setKey} setUserName={setUserName}/>
      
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
      newChapterId={newChapterId}
      userName={userName}
    />
  )
) }

{subjectData.status == 'Success' &&(
            <RightSection activeTab={activeTab} balanceData={balanceData} subjectData={subjectData} setCourseId={setCourseId} coinStatus={coin} gemStatus={gems} increaseValue={increase} decreaseValue={decrease} courseIdActive={courseId} increaseGemsValue={increaseGems}
            decreaseGemsValue={decreaseGems} setCoin={setCoin} setGems={setGems} setDecreaseValue={setDecrease} setIncreaseGemsValue={setIncreaseGems} reCallCoins={reCallCoins} setReCallCoins={setReCallCoins} setShouldFetchBalance={setShouldFetchBalance} shouldFetchBalance={shouldFetchBalance} setReCallCard={setReCallCard} setIsLoader={setIsLoader} callBuyHome={callBuyHome} setCallBuyHome={setCallBuyHome} chapterStatus={chapterStatus} setIsPopupOpenBuy={setIsPopupOpenBuy} handleBuyGem={handleBuyGem} setInfoCoin={setInfoCoin} setInfoGems={setInfoGems}/>
)}
          </>
        {/* ) : (
          ''
        )} */}

      </div>

       {/* <div className="popup-header">
                <button className="close-btn" onClick={() => setIsPopupOpenBuy(false)}> <RxCross2 /> </button>
            </div> */}

      {isLoader ? <Loader /> : ''}
      {(isPopupOpenBuy || callBuyHome) && (
                <div className="popup-overlay" onClick={handleOverlayClick}>
                    <div className="popup-box">
                        <div className="popup-header buygem">
                            <h2>Cost of a Gem</h2>
                            <div className="gem-cost-section">
                                <div className="gem-info">
                                    <Image src={Gem} alt="Gem" width={35} height={35} />
                                    <span className="text">1 gem</span>
                                </div>
                                <div className="equals">=</div>
                                <div className="coin-info">
                                    <Image src={CoinFrame} alt="Coins" width={50} height={50} />
                                    <span className="text">50 coins</span>
                                </div>
                            </div>
                        </div>
                        <div className="popup-body" style={{ margin: '20px 0px' }}>
                            <div className="gem-purchase-section">
                                <div style={{ display: "flex", justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', paddingBottom: '20px', borderBottom: '1px solid #EDEDED' }}>
                                    <label style={{ display: "flex", alignItems: 'center', gap: '5px', fontSize: '18px', fontWeight: '800', color: '#5E5E5E' }} >
                                        <Image src={Gem} alt="Gems" width={30} height={30} />
                                        Buy gem(s)
                                    </label>
                                    <div className="gem-counter">
                                        <button onClick={() => handleGemChange(-1)}>-</button>
                                        <span>{gemCount}</span>
                                        <button onClick={() => handleGemChange(1)}>+</button>
                                    </div>
                                </div>

                                {/* <p style={{ color: '#383838', fontSize: '13px', fontWeight: '700' }} >The cost of these {gemCount} gems equals {gemCount * gemCost} discovery points.</p>
                                <p style={{ color: '#949494', fontSize: '14px' }} >You can buy 1 more gem(s) with the remaining discovery coins.</p>
                                 */}
                       {buyStatus ? (
                      <>
                        <p style={{ color: '#383838', fontSize: '13px', fontWeight: '700', marginBottom:'10px'  }}>
                          The cost of these {gemCount} gems equals {gemCount * 50} discovery points.
                        </p>
                        <p style={{ color: '#949494', fontSize: '14px' }}>
                          You can buy {buyMoreGems} more gem(s) with the remaining discovery coins.
                        </p>
                      </>
                    ) : (
                      <>
                        <p style={{ color: '#FD6845', fontSize: '13px', fontWeight: '700' , marginBottom:'10px' }}>
                        Not enough discovery coins available.
                        </p>
                        <p style={{ color: '#FD6845', fontSize: '14px' }}>
                        {/* You need more discovery coins to buy  gem. */}
                        You need {remainingCoinsStatus} more discovery coins to buy {buyMoreGems} gem.
                        {/* ${result.remaining_coins} */}
                        </p>
                      </>
                     )}
                            </div>
                            <div className="quick-purchase-buttons">
                                {[5, 10, 20, 25].map((amount) => (
                                    <button key={amount} 
                                    onClick={() =>{ setGemCount(amount)
                                      handleGemChange(amount)
                                    }}>
                                        <Image src={Gem} alt="Gems" width={20} height={20} />
                                        +{amount}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="popup-footer">
                            <button className="understood-btn" 
                             disabled={!buyStatus}
                             onClick={handleBuyGemsFromCoins}
                            >Buy Now</button>
                        </div>
                    </div>
                </div>
            )}

            {infoCoin && (
            <div className="popup-overlay">
                <div
                  className="popup-box bg-gradian"
                  style={{
                    backgroundColor: "#FFFFFF",
                    backgroundImage: `url('../images/studentimg/coin-bg.png')`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "center",
                  }}
                >
                  <div className="popup-header">
                    <h2 style={{ color: "#CE9000" }}> Discovery Coins</h2>
                  </div>
                  <div
                    className="rewards-container"
                    style={{ width: "70%", minHeight: "150px" }}
                  >
                    <div className="coin-reward-item">
                      <Image
                        src={Coin}
                        alt="Coins Icon"
                        width={80}
                        height={80}
                        style={{ maxHeight: "100px", maxWidth: "100px" }}
                      />
                    </div>
                  </div>
                  <div className="popup-content" style={{ marginTop: "20px" }}>
                    <p style={{ fontSize: "12px", fontWeight: "700" }}>
                      You can earn these by exploring fun activities like quizzes, watching
                      videos, or reviewing your attempts.
                    </p>
                    <p
                      style={{
                        fontSize: "12px",
                        fontWeight: "700",
                        color: "#CE9000",
                        margin: "20px 0",
                      }}
                    >
                      The more you explore, the more coins you collect!
                    </p>
                  </div>
                  <div className="popup-footer">
                    <button
                      className="circular-button-coin"
                      onClick={() => setInfoCoin(false)}
                    >
                      <Image src={Right} alt="Coins Icon" width={40} height={40} />
                    </button>
                  </div>
                </div>
              </div>
              )}
{infoGems && (
<div className="popup-overlay">
    <div
      className="popup-box bg-gradian"
      style={{
        backgroundColor: "#FFFFFF",
        backgroundImage: `url('../images/studentimg/gems-bg.png')`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <div className="popup-header">
        <h2 style={{ color: "#00A763" }}> Discovery Gems</h2>
      </div>
      <div
        className="rewards-container"
        style={{ width: "70%", minHeight: "150px" }}
      >
        <div className="gems-reward-item">
          <Image
            src={Gems}
            alt="Gems Icon"
            width={80}
            height={80}
            style={{ maxHeight: "100px", maxWidth: "100px" }}
          />
        </div>
      </div>
      <div className="popup-content" style={{ marginTop: "20px" }}>
        <p style={{ fontSize: "12px", fontWeight: "700" }}>
          You can earn these by exploring fun activities like quizzes, watching
          videos, or reviewing your attempts.
        </p>
        <p
          style={{
            fontSize: "12px",
            fontWeight: "700",
            color: "#00A763",
            margin: "20px 0",
          }}
        >
          The more you explore, the more coins you collect!
        </p>
      </div>
      <div className="popup-footer">
        <button className="circular-button-gems"
          onClick={() => {setInfoGems(false)}}

        >
          <Image src={Right} alt="Coins Icon" width={40} height={40} />{" "}
        </button>
      </div>
    </div>
  </div>
  )}
    </div>
    // <Quiz/>
  );
}
