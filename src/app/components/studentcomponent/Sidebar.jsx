'use client';
import React, { useEffect, useState } from 'react';
import { HiOutlineHome } from "react-icons/hi2";
import { LuBarChart4 } from "react-icons/lu";
import { HiOutlineVideoCamera } from "react-icons/hi2";
import { IoAddCircle } from "react-icons/io5";
import Link from 'next/link';
import Image from 'next/image';
import User_img from '../../../../public/images/studentimg/sidebar_logo.svg';
import Coin from '../../../../public/images/studentimg/Coin.svg';
import Diamond from '../../../../public/images/studentimg/Gems.svg';
import Bell from '../../../../public/images/studentimg/bell.svg';
import Faq from '../../../../public/images/studentimg/faq.svg';
import Help from '../../../../public/images/studentimg/help.svg';

import sidebarLeft from '../../../../public/images/studentimg/sidebarLeft.svg';
import sidebarRight from '../../../../public/images/studentimg/sidebarRight.svg';
import { useRouter } from 'next/navigation';

import Gem from "../../../../public/images/studentimg/Gems.svg";
import CoinFrame from "../../../../public/images/studentimg/CoinFrame.svg";
import axiosInstance from '../../auth';
const Sidebar = ({isCollapsed,activeTab,setActiveTab, toggleSidebar,balanceData,coinStatus,
    gemStatus,
    increaseValue,
    decreaseValue,
    increaseGemsValue,
    decreaseGemsValue,
    setCoin,setGems,setDecreaseValue,setIncreaseGemsValue,
    reCallCoins,setReCallCoins,
    setShouldFetchBalance,shouldFetchBalance,
    setIsLoader,
    setIsPopupOpenBuy,
    handleBuyGem,
    setKey,
    setUserName
  }) => {

    const [curGems, setCurGems] = useState(null);
    const [curCoins, setCurCoins] = useState(null); // Initially set to null
    const [increase, setIncrease] = useState(false); // State to control the increment
    const [decrease, setDecrease] = useState(false);
    const [increaseGems, setIncreaseGems] = useState(false); // State to control the increment for gems
    const [decreaseGems, setDecreaseGems] = useState(false); // State to control the decrement for gems

    // const [isPopupOpenBuy, setIsPopupOpenBuy] = useState(false);
    const [gemCount, setGemCount] = useState(1);
    const [initialCoin, setinitialCoin] = useState(0);
    const [initialGems, setinitialGems] = useState(0);
    const [buyMoreGems, setBuyMoreGems] = useState(0);
    const [buyStatus, setBuyStatus] = useState(true);
    const [remainingCoinsStatus, setRemainingCoinsStatus] = useState(0);
    const [balanceDataFetch, setBalanceDataFetch] = useState(0);
    const[studentData, setStudentData] = useState([]);
    const router = useRouter();
console.log('aaaaaaa',curCoins);
    
useEffect(() => {
  const fetchStudentInfo = async () => {
    try {
      const response = await axiosInstance.get("studentapis/get_student_info");
      if(response.data.status == "Success"){
      setStudentData(response.data.data);
      setUserName(response.data.data.username);
      console.log('studentData',response.data.data); // Update with API data
      }
    } catch (err) {
      console.error("Error fetching student info:", err);
      // setError(err.message);
    } finally {
      // setIsLoading(false);
    }
  };

  fetchStudentInfo();
}, []);

    const handleGoBack = () => {
      setIsLoader(true);
        router.push(
            `/student/profile`
            // `/student/profile?student_id=1`
          );
      };
      // className={`navLink ${activeTab === 'home' ? 'active' : ''}`} onClick={() => setActiveTab('home')}
     
     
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

      useEffect(() => {
        // coinStatus, gemStatus,increaseValue,decreaseValue
        console.log("test");
        console.log("checkvalue", coinStatus);
        console.log(gemStatus);
        console.log("checkvalue", increaseValue);
        console.log(decreaseValue);
        console.log("test");

        if (coinStatus) {
          setIncrease(increaseValue);
          setDecrease(decreaseValue);
          // setIncreaseGems(increaseValue);
          // setDecreaseGems(decreaseValue);
        }
        if (gemStatus) {
          
          // setDecrease(decreaseValue);
          // increaseGemsValue,
          // decreaseGemsValue
          setIncreaseGems(increaseGemsValue);
          setDecreaseGems(decreaseGemsValue);
        }
        
        // setDecrease(false);
        // setIncreaseGems(gemStatus);
        // setDecreaseGems(false);
      }, [coinStatus, gemStatus, increaseValue, decreaseValue,increaseGemsValue,decreaseGemsValue]);
    const studentbaseUrl = process.env.NEXT_PUBLIC_STUDENT_API_URL;
    console.log("coinStatus", coinStatus);
    console.log("gemStatus", gemStatus);
    // Set initial activeCourseId to the first course ID in subjectData on component mount
    // useEffect(() => {
    //   if (subjectData && subjectData.data.length > 0) {
    //     setActiveCourseId(subjectData.data[0].course_id);
    //   }
    // }, [subjectData]);
  
    // Set curCoins and curGems to balanceData values only if they haven't been set yet
    useEffect(() => {
      if (balanceData?.data?.cur_coins !== undefined && curCoins === null) {
        const review_coin= localStorage.getItem("review");
        if(review_coin > 0){
          setCurCoins(balanceData?.data?.cur_coins - review_coin ); // Set curCoins to balanceData value only once
          setinitialCoin(balanceData?.data?.cur_coins - review_coin);
        }else{
          setCurCoins(balanceData?.data?.cur_coins); // Set curCoins to balanceData value only once
          setinitialCoin(balanceData?.data?.cur_coins);
          console.log(balanceData?.data?.cur_coins);
          console.log('checking11',balanceData?.data?.cur_coins);
        }

      }
      if (balanceData?.data?.cur_gems !== undefined && curGems === null) {
        setCurGems(balanceData?.data?.cur_gems); // Set curGems to balanceData value only once
        setinitialGems(balanceData?.data?.cur_gems);
      }
    }, [shouldFetchBalance,balanceData, curCoins, curGems]);
  
    // Auto-increment curCoins only if increase is true and curCoins is less than 100
    useEffect(() => {
      localStorage.removeItem("firstTime");
      localStorage.removeItem("todayLogin");
      localStorage.removeItem("storedReviewclaim");

      // localStorage.removeItem("review");
      // localStorage.removeItem("todayLogin");

  let timer;

  console.log('initialCoin1',initialCoin);
  console.log('curCoinscurCoins',curCoins);
  console.log('initialCoin1increase',increase);

  if (increase && curCoins !== null && curCoins < (initialCoin+ Number(increase))) {
    console.log('initialCoin+increase');
    timer = setInterval(() => {
      setCurCoins((prevCoins) => Math.min(prevCoins + 1)); // Increment by 1 but not above 100
    }, 100); // Adjust interval as needed (100ms here)
  } else {
    // if (curCoins == 100 && typeof window !== "undefined") {
    //   // console.log("localstorage");
    //   // localStorage.removeItem("firstTime");
    //   // localStorage.removeItem("todayLogin");
    // }
    clearInterval(timer);
    if(increase){
      setIncrease(false);
    }
    // setinitialCoin(initialCoin+ Number(increase));// Stop incrementing when 100 is reached or increase is false
  }

  return () => clearInterval(timer); // Cleanup interval on component unmount
}, [curCoins, increase]); // Only run when curCoins or increase changes


useEffect(() => {
  console.log("useEffect triggered with:33333", { curCoins, decrease, reCallCoins });
console.log("initialCoininitialCoin",initialCoin);
console.log("curCoinscurCoins22",curCoins);
  let timer;
  // const oldCoins = initialCoin;
  if (decrease && curCoins > initialCoin - decrease) {
    timer = setInterval(() => {
      setCurCoins((prevCoins) => Math.max(prevCoins - 1, 0));
      // setinitialCoin((prevCoins) => Math.max(prevCoins - 1, 0));
      console.log('curCoins1212',curCoins);
      if(curCoins-1 == (initialCoin - decrease)){
        // console.log('curCoins');
      }
    }, 100); // Adjust interval as needed
  } else {
    
    clearInterval(timer); 
    if(decrease){
    setinitialCoin(initialCoin - decrease);
  }// Stop the timer if conditions are not met
  }
  console.log('sssssssss');
  return () => {
    console.log("Cleaning up interval");
    // setinitialCoin(initialCoin - decrease);
    clearInterval(timer); // Clean up on dependency change
  };
  // initialCoin,

 
}, [curCoins, decrease, reCallCoins]);

// decreaseGemsValue
// Auto-increment curGems only if increaseGems is true and curGems is less than 100
useEffect(() => {
  let timer;
  localStorage.removeItem("firstTime");
  localStorage.removeItem("todayLogin");
  // increaseGems
  if (increaseGems && curGems < (initialGems+increaseGems)) {
    timer = setInterval(() => {
      setCurGems((prevGems) => Math.min(prevGems + 1)); // Increment by 1 but not above 100
    }, 100); // Adjust interval as needed (100ms here)
  } else {
    clearInterval(timer);
    if(increaseGems){
    setinitialGems(initialGems+increaseGems) 
    }// Stop incrementing when 100 is reached or increaseGems is false
  }

  return () => clearInterval(timer); // Cleanup interval on component unmount
}, [curGems, increaseGems,reCallCoins]);

// Auto-decrement curGems only if decreaseGems is true and curGems is greater than 0
useEffect(() => {
  let timer;
  if (decreaseGems && curGems > 0) {
    timer = setInterval(() => {
      setCurGems((prevGems) => Math.max(prevGems - 1, 0)); // Decrement by 1 but not below 0
    }, 100); // Adjust interval as needed (100ms here)
  } else {
    clearInterval(timer); 
    // setinitialGems();// Stop decrementing when 0 is reached or decreaseGems is false
  }

  return () => clearInterval(timer); // Cleanup interval on component unmount
}, [curGems, decreaseGems]);

    const handleRedirect = (path) => {
      console.log('test path',path);
// if(!path){
//   router.push(`/student`);
setKey((prevKey) => prevKey + 1);

// }else{
  router.push(`/${path}`);
  
// }
     // Redirect to the specified path
    };
  
    const handleBuyGemBuy = () => {
      setIsPopupOpenBuy(true); // Open popup
      handleBuyGem(); // Execute the logic passed as a parameter
    };

    return (
        <div className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
            <div className="sidebar-toggle" onClick={toggleSidebar}>
                {isCollapsed ? (
                    <Image src={sidebarRight} alt="Expand Sidebar" className="toggle-icon"  width={40} height={40} />
                ) : (
                    <Image src={sidebarLeft} alt="Collapse Sidebar" className="toggle-icon"  width={40} height={40} />
                )}
            </div>

            <div className='side-top'>
                <div className="userInfo" onClick={handleGoBack} 
                style={{ cursor: 'pointer' }}>
                    <Image src={studentData.profile_url ? studentData.profile_url : User_img} alt="User Avatar" className="avatar" width={20} height={20} />
                    <h3>{studentData.username}</h3>
                    <p>{studentData.school_name}</p>
                </div>

                <div className="coin-diamond">
                    <div className='cod-1'>
                        <Image src={Coin} alt="Coin Icon" />
                        <span> 
                            {/* {balanceData && balanceData.data && balanceData.data.cur_coins ? (
                            balanceData.data.cur_coins
                        ) : (
                            0
                        )} */}
                        {curCoins !== null ? curCoins : "..."}{" "}
                        </span>
                    </div>
                    <div className='cod-2'>
                        <Image src={Diamond} alt="Gems Icon" />
                        <span> 
                            {/* {balanceData && balanceData.data && balanceData.data.cur_gems ? (
                            balanceData.data.cur_gems
                        ) : (
                            0
                        )} */}
                         {curGems !== null ? curGems : "..."}
                        </span>
                        <IoAddCircle 
                        // onClick={handleBuyGem} 
                        onClick={() => handleBuyGemBuy()}
                        style={{ cursor: "pointer"}}/>
                    </div>
                </div>
            </div>

            <nav className="navMenu">
                <button className={`navLink ${activeTab == 'home' ? 'active' : ''}`} 
               onClick={() => {
                // setActiveTab('home');
                handleRedirect('student');
                // setProgressChapterData([]);
              }}
                > <HiOutlineHome />  <span>Home</span> </button>
                <button className={`navLink ${activeTab == 'progress' ? 'active' : ''}`} 
                
                onClick={() => {
                  // setActiveTab('progress')
                  // console.log('progress');
                  handleRedirect('student/progress');
                  // setProgressChapterData([]);
                }
                  
                }><LuBarChart4 />  <span> Progress</span> </button>
                <button className={`navLink ${activeTab == 'resources' ? 'active' : ''}`} 
                 onClick={() => {
                  setActiveTab('resources'); 
                  // setProgressChapterData([]);
                }}
                > <HiOutlineVideoCamera /> <span>Resources</span>  </button>
            </nav>

            <div className="bottom-icons">
                <Link href="/" className="bottom-cards"> <Image src={Bell} alt="Bell Icon" width={25} /> </Link>
                <Link href="/" className="bottom-cards"> <Image src={Faq} alt="Faq Icon" width={25} /></Link>
                <Link href="/" className="bottom-cards"> <Image src={Help} alt="Help Icon" width={25} /></Link>
            </div>
           
        </div>
    );
};

export default Sidebar;

