'use client';
import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/studentcomponent/Sidebar';
import '../../../../public/style/student.css';
import ProgressChapter from '../../components/studentcomponent/ProgressChapter';
import ProgressRight from '../../components/studentcomponent/ProgressRight';
import axiosInstance from '../../auth';
import { useSearchParams } from 'next/navigation';
import Loader from '../../components/studentcomponent/Loader';
import { RxCross2 } from "react-icons/rx";
import Gem from "../../../../public/images/studentimg/Gems.svg";
import CoinFrame from "../../../../public/images/studentimg/CoinFrame.svg";
import Image from 'next/image';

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
  const [isPopupOpenBuy, setIsPopupOpenBuy] = useState(false);
  const [buyMoreGems, setBuyMoreGems] = useState(0);
  const [buyStatus, setBuyStatus] = useState(true);
  const [remainingCoinsStatus, setRemainingCoinsStatus] = useState(0);
  const [balanceDataFetch, setBalanceDataFetch] = useState(0);
  const [gemCount, setGemCount] = useState(1);
  const [callBuyHome, setCallBuyHome] = useState(false);
  const [key, setKey] = useState(0);
  const [showBeginner, setShowBeginner] = useState(true);
  const [showProficient, setShowProficient] = useState(true);
  const [showDeveloping, setShowDeveloping] = useState(true);
  const [showList, setShowList] = useState(false);
  const[showKey,setShowKey]=useState(0);
  const [userName, setUserName] = useState('');
  const chapterIdparam = searchParams.get('chapterid');
  const courseIdparam = searchParams.get('courseid');
  const testTypeparam = searchParams.get('test_type');
 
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

    console.log('11111',progressChapterData);
     console.log('22222',progressChapterDataTab);

     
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
  // setIsLoader(true);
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
    // setIsLoader(false);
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

      {/* <Sidebar isCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar} /> */}

      <Sidebar isCollapsed={isSidebarCollapsed} activeTab={activeTab} setActiveTab={setActiveTab} toggleSidebar={toggleSidebar} balanceData={balanceData} coinStatus={coin} gemStatus={gems} increaseValue={increase} decreaseValue={decrease} increaseGemsValue={increaseGems}
            decreaseGemsValue={decreaseGems} setCoin={setCoin} setGems={setGems} setDecreaseValue={setDecrease} setIncreaseGemsValue={setIncreaseGems} reCallCoins={reCallCoins} setReCallCoins={setReCallCoins} setShouldFetchBalance={setShouldFetchBalance} shouldFetchBalance={shouldFetchBalance} setIsPopupOpenBuy={setIsPopupOpenBuy} handleBuyGem={handleBuyGem} setKey={setKey} setUserName={setUserName}/>

      <div className={`main-right-container ${isSidebarCollapsed ? 'collapsed' : ''}`}>


      {/* {activeTab == 'progress' && progressChapterData.status == 'Success' &&( */}
      {progressChapterData && progressChapterData.status == 'Success' && progressChapterDataTab && progressChapterDataTab.status == 'Success' ? (
  <ProgressChapter progressChapterData={progressChapterData} progressChapterDataTab={progressChapterDataTab} setProgressChapterRight={setProgressChapterRight} testType={testType} chapterId={chapterId} courseId={courseId} balanceData={balanceData} showBeginner={showBeginner} setShowBeginner={setShowBeginner} showProficient={showProficient} setShowProficient={setShowProficient} showDeveloping={showDeveloping} setShowDeveloping={setShowDeveloping} showList={showList} setShowList={setShowList} progressChapterRight={progressChapterRight} showKey={showKey} setShowKey={setShowKey}/>
) :  <Loader /> }

  {/* {activeTab == 'progress' && progressData && progressData.status == 'Success' ? (
  <Progress progressData={progressData} courseId={courseId}/>
  // <ProgressChapter />
) :  <Loader /> } */}

  <ProgressRight progressChapterData={progressChapterData} progressChapterDataTab={progressChapterDataTab} progressChapterRight={progressChapterRight} chapterId={chapterId} courseId={courseId} showBeginner={showBeginner} setShowBeginner={setShowBeginner} showProficient={showProficient} setShowProficient={setShowProficient} showDeveloping={showDeveloping} setShowDeveloping={setShowDeveloping} setShowList={setShowList} showKey={showKey} setShowKey={setShowKey}/>

        {/* <ProgressChapter/>

        <ProgressRight/> */}
         {(isPopupOpenBuy || callBuyHome) && (
                <div className="popup-overlay" onClick={handleOverlayClick}>
                    <div className="popup-box">
                    {/* <div className="popup-header">
                <button className="close-btn" onClick={() => setIsPopupOpenBuy(false)}> <RxCross2 /> </button>
            </div> */}
                        <div className="popup-header buygem">
                            <h2>Cost of a Gem</h2>
                            <div className="gem-cost-section">
                                <span className="gem-info">
                                    <Image src={Gem} alt="Gem" width={35} height={35} />
                                    <span className="text">1 gem</span>
                                </span>
                                <span className="equals">=</span>
                                <span className="coin-info">
                                    <Image src={CoinFrame} alt="Coins" width={50} height={50} />
                                    <span className="text">50 coins</span>
                                </span>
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
      </div>
    </div>
  );
}
