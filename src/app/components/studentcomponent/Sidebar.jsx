"use client";
import React, { useEffect, useState } from "react";
import { IoAddCircle } from "react-icons/io5";
import Image from "next/image";
import { AiOutlineSetting } from "react-icons/ai";
import { PiDotsThreeOutlineVerticalFill } from "react-icons/pi";
import Ellipse from "../../../../public/images/studentimg/Ellipse.svg";
import Coin from "../../../../public/images/studentimg/Coin.svg";
import Diamond from "../../../../public/images/studentimg/Gems.svg";
import Bell from "../../../../public/images/studentimg/bell.svg";
import Help from "../../../../public/images/studentimg/help.svg";
import "react-toastify/dist/ReactToastify.css";
import Home from "../../../../public/images/studentimg/HomeWhite.svg";
import BarChart from "../../../../public/images/studentimg/BarChartWhite.svg";
import Prepare from "../../../../public/images/studentimg/PrepareWhite.svg";
import { useRouter } from "next/navigation";
import axiosInstance from "../../auth";
import userprofiledefault from "../../../../public/images/studentimg/userprofiledefault.svg";
import CoinPopup from "./modal/CoinPopup";

const Sidebar = ({
  keyvalue,
  isCollapsed,
  activeTab,
  setActiveTab,
  toggleSidebar,
  balanceData,
  coinStatus,
  gemStatus,
  increaseValue,
  decreaseValue,
  increaseGemsValue,
  decreaseGemsValue,
  setCoin,
  setGems,
  setDecreaseValue,
  setIncreaseGemsValue,
  reCallCoins,
  setReCallCoins,
  setShouldFetchBalance,
  shouldFetchBalance,
  setIsLoader,
  setIsPopupOpenBuy,
  handleBuyGem,
  setKey,
  setUserName,
  setChapterStatus,
  recallUserApi,
  setStudentid,
  courseIdActive,
}) => {
  const [curGems, setCurGems] = useState(null);
  const [curCoins, setCurCoins] = useState(null);
  const [increase, setIncrease] = useState(false);
  const [decrease, setDecrease] = useState(false);
  const [increaseGems, setIncreaseGems] = useState(false);
  const [decreaseGems, setDecreaseGems] = useState(false);
  const [initialCoin, setinitialCoin] = useState(0);
  const [initialGems, setinitialGems] = useState(0);
  const [studentData, setStudentData] = useState([]);
  const [newCourseid, setNewCourseid] = useState(0);
  const [notificationCount, setNotificationCount] = useState(0);
  const [infoCoin, setInfoCoin] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (courseIdActive > 0) {
      setNewCourseid(courseIdActive);
    }
  }, [courseIdActive]);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  useEffect(() => {
    const fetchStudentInfo = async () => {
      try {
        const response = await axiosInstance.get(
          "studentapis/get_student_info"
        );
        if (response?.data?.status?.toLowerCase() == "success") {
          setStudentData(response.data.data);
          setUserName(
            response.data.data.first_name.charAt(0).toUpperCase() +
              response.data.data.first_name.slice(1) +
              " " +
              response.data.data.last_name
          );
          setStudentid(response.data.data);
        }
      } catch (err) {
        console.error("Error fetching student info:", err);
      }
    };
    fetchStudentInfo();
  }, [recallUserApi]);

  const handleGoBack = () => {
    setIsLoader(true);
    router.push(`/student/profile`);
  };

  const handleRaiseTicket = () => {
    setIsLoader(true);
    router.push(`/student/raiseticket`);
  };

  const handleNotification = () => {
    setIsLoader(true);
    router.push(`/student/notification`);
  };

  useEffect(() => {
    if (coinStatus) {
      setIncrease(increaseValue);
      setDecrease(decreaseValue);
    }
    if (gemStatus) {
      setIncreaseGems(increaseGemsValue);
      setDecreaseGems(decreaseGemsValue);
    }
  }, [
    coinStatus,
    gemStatus,
    increaseValue,
    decreaseValue,
    increaseGemsValue,
    decreaseGemsValue,
  ]);

  useEffect(() => {
    if (balanceData?.data?.cur_coins !== undefined) {
      const review_coin = Number(localStorage.getItem("review"));
      const firstTimeLogin = localStorage.getItem("loginfirstTime");
      const todayLogin = localStorage.getItem("logintodayLogin");

      let newCoins = Number(balanceData.data.cur_coins);
      let newGems = Number(balanceData.data.cur_gems);

      if (review_coin > 0) {
        newCoins = Math.max(
          0,
          Number(balanceData.data.cur_coins) - review_coin
        );
      } else if (firstTimeLogin) {
        let valuecheck = Number(balanceData.data.cur_coins) - 50;
        newCoins = Math.max(0, Number(balanceData.data.cur_coins) - 50);
        newGems = Math.max(0, Number(balanceData.data.cur_gems) - 50);
      } else if (todayLogin) {
        newCoins = Math.max(0, Number(balanceData.data.cur_coins) - 10);
      }

      setCurCoins(newCoins);
      setinitialCoin(newCoins);
      setCurGems(newGems);
      setinitialGems(newGems);
    }
  }, [balanceData]);

  useEffect(() => {
    let timer;
    localStorage.removeItem("firstTime");
    localStorage.removeItem("todayLogin");
    localStorage.removeItem("storedReviewclaim");

    if (increase && curCoins < initialCoin + Number(increase)) {
      timer = setInterval(() => {
        setCurCoins((prevCoins) => Math.min(prevCoins + 1));
      }, 10);
    } else {
      clearInterval(timer);
      if (increase) {
        setinitialCoin(initialCoin + Number(increase));
        setIncrease(false);
        setTimeout(() => {
          setShouldFetchBalance((prevCoin) => (prevCoin == 1 ? 0 : 1));
        }, 200);
      }
    }

    return () => clearInterval(timer);
  }, [curCoins, increase, initialCoin]);

  useEffect(() => {
    let timer;
    if (decrease && curCoins > initialCoin - decrease) {
      timer = setInterval(() => {
        setCurCoins((prevCoins) => Math.max(prevCoins - 1, 0));
        if (curCoins - 1 == initialCoin - decrease) {
        }
      }, 10);
    } else {
      clearInterval(timer);
      if (decrease) {
        setinitialCoin(initialCoin - decrease);
        setTimeout(() => {
          setShouldFetchBalance((prevCoin) => (prevCoin == 1 ? 0 : 1));
        }, 200);
      }
    }
    return () => {
      clearInterval(timer);
    };
  }, [curCoins, decrease, reCallCoins]);

  useEffect(() => {
    let timer;
    localStorage.removeItem("firstTime");
    localStorage.removeItem("todayLogin");

    if (increaseGems && curGems < initialGems + increaseGems) {
      timer = setInterval(() => {
        setCurGems((prevGems) => Math.min(prevGems + 1));
      }, 10);
    } else {
      clearInterval(timer);
      if (increaseGems) {
        setinitialGems(initialGems + increaseGems);
      }
    }
    return () => clearInterval(timer);
  }, [curGems, increaseGems, reCallCoins]);

  useEffect(() => {
    let timer;
    if (decreaseGems && curGems > 0) {
      timer = setInterval(() => {
        setCurGems((prevGems) => Math.max(prevGems - 1, 0));
      }, 10);
    } else {
      clearInterval(timer);
    }

    return () => clearInterval(timer);
  }, [curGems, decreaseGems]);

  const handleRedirect = (path) => {
    setKey((prevKey) => prevKey + 1);
    router.push(`/${path}`);
  };

  const handleBuyGemBuy = () => {
    setIsPopupOpenBuy(true);
    handleBuyGem();
  };

  const handleCoinClick = () => {
    setInfoCoin(true);
  };

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const response = await axiosInstance.get(
          "/studentapis/read_notification"
        );

        if (
          response.data.status === "SUCCESS" &&
          Array.isArray(response.data.data)
        ) {
          const enabledCount = response.data.data.filter(
            (item) => item.enable === 1
          ).length;
          setNotificationCount(enabledCount);
        } else {
          setNotificationCount(0);
          console.warn("No data received or not in expected format");
        }
      } catch (error) {
        console.error("Error fetching notifications:", error);
      } finally {
      }
    };

    fetchNotifications();
  }, []);

  return (
    <>
      {/* Desktop & Tablet Sidebar */}
      <div
        className={`
          hidden sm:flex sm:flex-col sm:fixed sm:top-0 sm:left-0 sm:h-full
          bg-[#FF8A00]
          ${isCollapsed ? 'sm:w-[8%] sm:p-2.5' : 'sm:w-[22%] md:w-[20%] lg:w-[18%] p-2 sm:p-2.5 md:p-3 lg:p-5'}
          transition-all duration-300 ease-in-out z-[100]
        `}
      >
        {/* Top Section */}
        <div
          className="flex-shrink-0 pb-2.5"
          style={{ borderBottom: '2px solid rgba(255, 255, 255, 0.2)' }}
        >
          {/* User Info */}
          <div
            className={`
              text-center bg-white rounded-lg p-2.5 mx-auto mb-2.5 cursor-pointer
              flex items-center relative
              ${isCollapsed ? 'flex-col w-full' : 'flex-col w-[95%]'}
            `}
            onClick={handleGoBack}
          >
            <Image
              src={studentData?.profile_url ? studentData?.profile_url : userprofiledefault}
              alt="User Avatar"
              className="w-auto"
              width={isCollapsed ? 40 : 50}
              height={isCollapsed ? 40 : 50}
              priority
              style={{ objectFit: "contain" }}
            />
            <div className={`${isCollapsed ? 'hidden' : 'block'}`}>
              <h3 className="text-[#535353] font-bold text-base mt-2.5 mb-0">
                {studentData?.first_name
                  ? studentData?.first_name?.charAt(0).toUpperCase() +
                    studentData?.first_name?.slice(1)
                  : ""}{" "}
                {studentData?.last_name}
              </h3>
              <p className="text-[#949494] font-normal text-xs m-0">
                {studentData?.school_name
                  ? studentData.school_name.split(" b2c")[0]
                  : ""}
              </p>
            </div>
          </div>

          {/* Coins & Gems */}
          <div
            className={`
              flex my-2.5 gap-1.5
              ${isCollapsed ? 'flex-col gap-1.5 justify-center' : 'flex-col lg:flex-row lg:gap-1.5 lg:justify-center'}
            `}
          >
            <div
              className={`
                flex items-center gap-1.5 bg-[#FEF3E1] rounded-lg p-1
                border border-[#CE9000]
                ${isCollapsed ? 'w-full flex-col' : 'w-full lg:w-[45%] justify-center lg:justify-start'}
              `}
            >
              <Image src={Coin} alt="Coin Icon" className="w-auto" />
              <span className="text-xs font-bold text-[#535353]">
                {curCoins !== null ? curCoins : "..."}
              </span>
            </div>
            <div
              className={`
                flex items-center gap-1.5 bg-[#FEF3E1] rounded-lg p-1
                border border-[#00A763]
                ${isCollapsed ? 'w-full flex-col' : 'w-full lg:w-[45%] justify-center lg:justify-start'}
              `}
            >
              <Image src={Diamond} alt="Gems Icon" className="w-auto" />
              <span className="text-xs font-bold text-[#535353]">
                {curGems !== null ? curGems : "..."}
              </span>
              <IoAddCircle
                onClick={() => handleBuyGemBuy()}
                className="text-[#00A763] text-[22px] cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="mt-2.5 flex-grow">
          <button
            className={`
              w-full flex items-center my-1.5 !rounded-lg p-1.5 sm:p-2 md:p-2.5 border-none cursor-pointer
              transition-all duration-200
              ${activeTab == "home"
                ? 'bg-white text-[#FF8A00] font-extrabold'
                : 'bg-transparent text-white hover:bg-[#ff7a00]'}
              ${isCollapsed ? 'justify-center' : ''}
            `}
            onClick={() => {
              const url = newCourseid > 0 ? `student?courseId=${newCourseid}` : `student`;
              handleRedirect(url);
            }}
          >
            <Image
              src={Home}
              alt="Home"
              className={`
                mr-1 sm:mr-1.5 w-auto
                ${activeTab == "home" ? 'hover-image1-active' : 'hover-image1'}
              `}
              style={{
                content: activeTab == "home"
                  ? "url('/images/studentimg/Home.svg')"
                  : "url('/images/studentimg/HomeWhite.svg')"
              }}
            />
            <span className={`${isCollapsed ? 'hidden' : 'block text-sm sm:text-sm md:text-base'}`}>Home</span>
          </button>
          <button
            className={`
              w-full flex items-center my-1.5 !rounded-lg p-1.5 sm:p-2 md:p-2.5 border-none cursor-pointer
              transition-all duration-200
              ${activeTab == "progress"
                ? 'bg-white text-[#FF8A00] font-extrabold'
                : 'bg-transparent text-white hover:bg-[#ff7a00]'}
              ${isCollapsed ? 'justify-center' : ''}
            `}
            onClick={() => {
              const url = newCourseid > 0
                ? `student/progress?courseid=${newCourseid}`
                : `student/progress`;
              handleRedirect(url);
            }}
          >
            <Image
              src={BarChart}
              alt="Bar Chart"
              className={`
                mr-1 sm:mr-1.5 w-auto
                ${activeTab == "progress" ? 'hover-image2-active' : 'hover-image2'}
              `}
              style={{
                content: activeTab == "progress"
                  ? "url('/images/studentimg/BarChart.svg')"
                  : "url('/images/studentimg/BarChartWhite.svg')"
              }}
            />
            <span className={`${isCollapsed ? 'hidden' : 'block text-sm sm:text-sm md:text-base'}`}>Progress</span>
          </button>
          <button
            className={`
              w-full flex items-center my-1.5 !rounded-lg p-1.5 sm:p-2 md:p-2.5 border-none cursor-pointer
              transition-all duration-200
              ${activeTab == "prepare"
                ? 'bg-white text-[#FF8A00] font-extrabold'
                : 'bg-transparent text-white hover:bg-[#ff7a00]'}
              ${isCollapsed ? 'justify-center' : ''}
            `}
            onClick={() => {
              const url = newCourseid > 0
                ? `student/prepare?courseid=${newCourseid}`
                : `student/prepare`;
              handleRedirect(url);
            }}
          >
            <Image
              src={Prepare}
              alt="Prepare"
              className={`
                mr-1 sm:mr-1.5 w-auto
                ${activeTab == "prepare" ? 'hover-image4-active' : 'hover-image4'}
              `}
              style={{
                content: activeTab == "prepare"
                  ? "url('/images/studentimg/Prepare.svg')"
                  : "url('/images/studentimg/PrepareWhite.svg')"
              }}
            />
            <span className={`${isCollapsed ? 'hidden' : 'block text-sm sm:text-sm md:text-base'}`}>Prepare</span>
          </button>
        </nav>

        {/* Bottom Icons */}
        <div
          className={`
            relative w-full flex justify-around pt-2.5
            ${isCollapsed ? 'flex-col items-center gap-1' : ''}
          `}
          style={{ borderTop: isCollapsed ? 'none' : '2px solid rgba(255, 255, 255, 0.2)' }}
        >
          <button
            className={`
              flex justify-center items-center bg-white !rounded-lg relative cursor-pointer border-none
              ${isCollapsed ? 'w-10 h-10 my-1.5' : 'w-10 h-10 p-2'}
            `}
            onClick={handleNotification}
          >
            <Image src={Bell} alt="Bell Icon" className="w-6 h-6" />
            <span
              className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold rounded-full px-1.5 py-0.5 min-w-[18px] text-center"
            >
              {notificationCount}
            </span>
          </button>
          <button
            className={`
              flex justify-center items-center bg-white !rounded-lg cursor-pointer border-none
              ${isCollapsed ? 'w-10 h-10 my-1.5' : 'w-10 h-10 p-2'}
            `}
            onClick={handleRaiseTicket}
          >
            <Image src={Help} alt="Help Icon" className="w-6 h-6" />
          </button>
        </div>

        {/* Toggle Sidebar Button */}
        <button
          className="bg-transparent border-none text-white p-2.5 absolute top-1/2 -translate-y-1/2 right-[-30px] cursor-pointer"
          onClick={toggleSidebar}
        >
          <div className="relative">
            <Image
              src={Ellipse}
              alt="Expand Sidebar"
              className="transition-transform duration-300"
              width={40}
              height={40}
            />
            <div className="absolute inset-0 rounded-full border border-black/30 [clip-path:inset(0_50%_0_0)]"></div>
          </div>
        </button>
      </div>

      {/* Mobile Sidebar */}
      <div className="sm:hidden fixed top-0 left-0 right-0 z-[100] bg-[#FF8A00] p-2.5 flex items-center justify-between">
        {/* User Info with Settings Icon Overlay */}
        <div
          className="relative cursor-pointer"
          onClick={handleGoBack}
        >
          <Image
            src={studentData?.profile_url ? studentData?.profile_url : userprofiledefault}
            alt="User Avatar"
            className="w-10 h-10 rounded-md border border-white"
            width={40}
            height={40}
            priority
            style={{ objectFit: "contain" }}
          />
          <AiOutlineSetting
            className="absolute -top-2 right-0 text-sm text-white cursor-pointer bg-[#FF8A00] rounded-full p-0.5"
            style={{
              fontSize: '16px',
              transform: 'translate(25%, 25%)'
            }}
          />
        </div>

        {/* Right section: Coins, Gems & Bell */}
        <div className="flex items-center gap-2">
          {/* Coins & Gems */}
          <div className="flex items-center gap-1.5">
            <div 
              className="flex items-center justify-center gap-1 bg-[#FEF3E1] !rounded-md p-1 border border-[#CE9000] min-w-[60px] h-[30px] cursor-pointer"
              onClick={handleCoinClick}
            >
              <Image src={Coin} alt="Coin Icon" className="w-4 h-4" />
              <span className="text-[10px] font-bold text-[#535353]">
                {curCoins !== null ? curCoins : "..."}
              </span>
            </div>
            <div className="flex items-center justify-center gap-1 bg-[#FEF3E1] !rounded-md p-1 border border-[#00A763] min-w-[60px] h-[30px]">
              <Image src={Diamond} alt="Gems Icon" className="w-4 h-4" />
              <span className="text-[10px] font-bold text-[#535353]">
                {curGems !== null ? curGems : "..."}
              </span>
              <IoAddCircle
                onClick={() => handleBuyGemBuy()}
                className="text-[#00A763] text-base cursor-pointer"
              />
            </div>
          </div>

          {/* Bell Icon */}
          <button
            className="flex justify-center items-center bg-white !rounded-md w-[30px] h-[30px] p-1 relative cursor-pointer border-none"
            onClick={handleNotification}
          >
            <Image src={Bell} alt="Bell Icon" className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] rounded-full p-0.5 text-center">
              {notificationCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-[9999] bg-[#FF8A00] flex justify-around items-center pt-2" style={{ paddingBottom: 'calc(8px + env(safe-area-inset-bottom))' }}>
        <button
          className={`
            flex flex-col items-center justify-center border-none cursor-pointer text-xs rounded-lg px-2 py-1 flex-1 mx-1
            transition-all duration-200
            ${activeTab == "home"
              ? 'bg-white text-[#FF8A00] font-extrabold'
              : 'bg-transparent text-white hover:bg-[#ff7a00]'}
          `}
          onClick={() => {
            const url = newCourseid > 0 ? `student?courseId=${newCourseid}` : `student`;
            handleRedirect(url);
          }}
        >
          <Image
            src={Home}
            alt="Home"
            className="w-6 h-6 mb-1"
            style={{
              content: activeTab == "home"
                ? "url('/images/studentimg/Home.svg')"
                : "url('/images/studentimg/HomeWhite.svg')"
            }}
          />
          <span>Home</span>
        </button>
        <button
          className={`
            flex flex-col items-center justify-center border-none cursor-pointer text-xs rounded-lg px-2 py-1 flex-1 mx-1
            transition-all duration-200
            ${activeTab == "progress"
              ? 'bg-white text-[#FF8A00] font-extrabold'
              : 'bg-transparent text-white hover:bg-[#ff7a00]'}
          `}
          onClick={() => {
            const url = newCourseid > 0
                ? `student/progress?courseid=${newCourseid}`
                : `student/progress`;
            handleRedirect(url);
          }}
        >
          <Image
            src={BarChart}
            alt="Bar Chart"
            className="w-6 h-6 mb-1"
            style={{
              content: activeTab == "progress"
                ? "url('/images/studentimg/BarChart.svg')"
                : "url('/images/studentimg/BarChartWhite.svg')"
            }}
          />
          <span>Progress</span>
        </button>
        <button
          className={`
            flex flex-col items-center justify-center border-none cursor-pointer text-xs rounded-lg px-2 py-1 flex-1 mx-1
            transition-all duration-200
            ${activeTab == "prepare"
              ? 'bg-white text-[#FF8A00] font-extrabold'
              : 'bg-transparent text-white hover:bg-[#ff7a00]'}
          `}
          onClick={() => {
            const url = newCourseid > 0
                ? `student/prepare?courseid=${newCourseid}`
                : `student/prepare`;
            handleRedirect(url);
          }}
        >
          <Image
            src={Prepare}
            alt="Prepare"
            className="w-6 h-6 mb-1"
            style={{
              content: activeTab == "prepare"
                ? "url('/images/studentimg/Prepare.svg')"
                : "url('/images/studentimg/PrepareWhite.svg')"
            }}
          />
          <span>Prepare</span>
        </button>
      </nav>

      <style jsx>{`
        .hover-image1-active,
        .hover-image2-active,
        .hover-image4-active {
          filter: brightness(0) saturate(100%) invert(53%) sepia(96%) saturate(2394%) hue-rotate(1deg) brightness(102%) contrast(104%);
        }
      `}</style>

      {/* Coin Popup */}
      <CoinPopup infoCoin={infoCoin} setInfoCoin={setInfoCoin} />
    </>
  );
};

export default Sidebar;
