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

const Sidebar = ({ setProgressChapterData,isCollapsed,activeTab,setActiveTab, toggleSidebar,balanceData,coinStatus,
    gemStatus,
    increaseValue,
    decreaseValue }) => {

    const [curGems, setCurGems] = useState(null);
    const [curCoins, setCurCoins] = useState(null); // Initially set to null
    const [increase, setIncrease] = useState(false); // State to control the increment
    const [decrease, setDecrease] = useState(false);
    const [increaseGems, setIncreaseGems] = useState(false); // State to control the increment for gems
    const [decreaseGems, setDecreaseGems] = useState(false); // State to control the decrement for gems

    const router = useRouter();

    const handleGoBack = () => {
        router.push(
            `/student/profile?student_id=1`
          );
      };
      // className={`navLink ${activeTab === 'home' ? 'active' : ''}`} onClick={() => setActiveTab('home')}
    useEffect(() => {
  
      // coinStatus, gemStatus,increaseValue,decreaseValue
      console.log('test');
      console.log(coinStatus);
      console.log(gemStatus);
      console.log(increaseValue);
      console.log(decreaseValue);
      console.log('test');
      if(coinStatus){
  
          setIncrease(increaseValue);
          setDecrease(decreaseValue);
          // setIncreaseGems(increaseValue);
          // setDecreaseGems(decreaseValue);
  
      }
      if(gemStatus){
  
          // setIncrease(increaseValue);
          // setDecrease(decreaseValue);
          setIncreaseGems(increaseValue);
          setDecreaseGems(decreaseValue);
      }
      // setIncrease(coinStatus);
      // setDecrease(false);
      // setIncreaseGems(gemStatus);
      // setDecreaseGems(false);
    }, [coinStatus, gemStatus,increaseValue,decreaseValue]);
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
        setCurCoins(balanceData?.data?.cur_coins); // Set curCoins to balanceData value only once
      }
      if (balanceData?.data?.cur_gems !== undefined && curGems === null) {
        setCurGems(balanceData?.data?.cur_gems); // Set curGems to balanceData value only once
      }
    }, [balanceData, curCoins, curGems]);
  
    // Auto-increment curCoins only if increase is true and curCoins is less than 100
    useEffect(() => {
      let timer;
      if (increase && curCoins !== null && curCoins < 100) {
        timer = setInterval(() => {
          setCurCoins((prevCoins) => Math.min(prevCoins + 1, 100)); // Increment by 1 but not above 100
        }, 100); // Adjust interval as needed (100ms here)
      } else {
          if (curCoins == 100 && typeof window !== "undefined") {
              console.log("localstorage");
              localStorage.removeItem("firstTime");
              localStorage.removeItem("todayLogin");
          }
        clearInterval(timer); // Stop incrementing when 100 is reached or increase is false
      }
  
      return () => clearInterval(timer); // Cleanup interval on component unmount
    }, [curCoins, increase]); // Only run when curCoins or increase changes
  
    useEffect(() => {
      let timer;
      if (decrease && curCoins !== null && curCoins > 0) {
        timer = setInterval(() => {
          setCurCoins((prevCoins) => Math.max(prevCoins - 1, 0)); // Decrement by 1 but not below 0
        }, 100); // Adjust interval as needed (100ms here)
      } else {
        clearInterval(timer); // Stop decrementing when 0 is reached or decrease is false
      }
  
      return () => clearInterval(timer); // Cleanup interval on component unmount
    }, [curCoins, decrease]); // Only run when curCoins or decrease changes
  
    // Auto-increment curGems only if increaseGems is true and curGems is less than 100
    useEffect(() => {
      let timer;
      if (increaseGems && curGems !== null && curGems < 100) {
        timer = setInterval(() => {
          setCurGems((prevGems) => Math.min(prevGems + 1, 100)); // Increment by 1 but not above 100
        }, 100); // Adjust interval as needed (100ms here)
      } else {
        clearInterval(timer); // Stop incrementing when 100 is reached or increaseGems is false
      }
  
      return () => clearInterval(timer); // Cleanup interval on component unmount
    }, [curGems, increaseGems]);
  
    // Auto-decrement curGems only if decreaseGems is true and curGems is greater than 0
    useEffect(() => {
      let timer;
      if (decreaseGems && curGems !== null && curGems > 0) {
        timer = setInterval(() => {
          setCurGems((prevGems) => Math.max(prevGems - 1, 0)); // Decrement by 1 but not below 0
        }, 100); // Adjust interval as needed (100ms here)
      } else {
        clearInterval(timer); // Stop decrementing when 0 is reached or decreaseGems is false
      }
  
      return () => clearInterval(timer); // Cleanup interval on component unmount
    }, [curGems, decreaseGems]);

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
                    <Image src={User_img} alt="User Avatar" className="avatar" />
                    <h3>Jane Doe</h3>
                    <p>Delhi Public School Harni</p>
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
                        <IoAddCircle />
                    </div>
                </div>
            </div>

            <nav className="navMenu">
                <button className={`navLink ${activeTab == 'home' ? 'active' : ''}`} 
               onClick={() => {
                setActiveTab('home'); 
                setProgressChapterData([]);
              }}
                > <HiOutlineHome />  <span>Home</span> </button>
                <button className={`navLink ${activeTab == 'progress' ? 'active' : ''}`} 
                
                onClick={() => {setActiveTab('progress')
                  console.log('progress');
                  setProgressChapterData([]);
                }
                  
                }><LuBarChart4 />  <span> Progress</span> </button>
                <button className={`navLink ${activeTab == 'resources' ? 'active' : ''}`} 
                 onClick={() => {
                  setActiveTab('resources'); 
                  setProgressChapterData([]);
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
