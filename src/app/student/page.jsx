"use client";

import React, { useEffect, useState } from "react";
import Sidebar from "../components/studentcomponent/Sidebar";
import MainContent from "../components/studentcomponent/MainContent";
import RightSection from "../components/studentcomponent/RightSection";
import HomeAssignedChapter from "../components/studentcomponent/HomeAssignedChapter";
import axiosInstance from "../auth";
import Loader from "../components/studentcomponent/Loader";
import { useSearchParams } from "next/navigation";
import Gem from "../../../public/images/studentimg/Gems.svg";
import CoinFrame from "../../../public/images/studentimg/CoinFrame.svg";
import Image from "next/image";
import Coin from "../../../public/images/studentimg/Coin.svg";
import Gems from "../../../public/images/studentimg/Gems.svg";


import Chatboticon from "../../../public/images/studentimg/chatbot_icon.svg";
import Ally from "../../../public/images/studentimg/ally.svg";
import Sliders from "../../../public/images/studentimg/sliders.svg";
import Solvedoubts from "../../../public/images/studentimg/solvedoubts-Icon.svg";
import Exploreknowledge from "../../../public/images/studentimg/exploreknowledge-Icon.svg";
import Mascot1 from "../../../public/images/studentimg/mascot1.svg";
import Mascot2 from "../../../public/images/studentimg/mascot2.svg";
import Mascot3 from "../../../public/images/studentimg/mascot3.svg";
import ChatbotStar from "../../../public/images/studentimg/chatbot-star.svg";
import ChatbotCopy from "../../../public/images/studentimg/chatbotcopy.svg";
import ChatbotEdit from "../../../public/images/studentimg/chatbotedit.svg";
import ChatbotOrangeCopy from "../../../public/images/studentimg/chatbotorangecopy.svg";
import ChatbotThumbDown from "../../../public/images/studentimg/chatbotthumbdown.svg";
import ChatbotThumbUp from "../../../public/images/studentimg/chatbotthumbup.svg";
import ChatbotAttachment from "../../../public/images/studentimg/chatbotattachment.svg";
import ChatbotImages from "../../../public/images/studentimg/chatbotImage.svg";
import ChatbotFiles from "../../../public/images/studentimg/chatbotFiles.svg";


import Chatbotcuriosity from "../../../public/images/studentimg/chatbotcuriosity.svg";
import Chatbotnewchat from "../../../public/images/studentimg/chatbotnewchat.svg";


import Chatbotchatedit from "../../../public/images/studentimg/chatbotchatedit.svg";
import Chatbotshare from "../../../public/images/studentimg/chatbotshare.svg";
import Chatbotdelete from "../../../public/images/studentimg/chatbotdelete.svg";





import quizard_full from "../../../public/images/studentimg/quizard_full.svg";
import gogetter_full from "../../../public/images/studentimg/gogetter_full.svg";
import mastermarvel_full from "../../../public/images/studentimg/mastermarvel_full.svg";
import ninja_full from "../../../public/images/studentimg/ninja_full.svg";
import rockstar_full from "../../../public/images/studentimg/rockstar_full.svg";
import Right from "../../../public/images/studentimg/RightArrow.svg";
import B2cpopupOption1 from "../../../public/images/studentimg/b2cpopupOption1.svg";
import B2cpopupOption2 from "../../../public/images/studentimg/b2cpopupOption2.svg";
import B2cpopupOption3 from "../../../public/images/studentimg/b2cpopupOption3.svg";
import B2cpopupOption4 from "../../../public/images/studentimg/b2cpopupOption4.svg";
import B2cpopupOption5 from "../../../public/images/studentimg/b2cpopupOption5.svg";
import B2cpopupOptionCheck from "../../../public/images/studentimg/b2cpopupOptionCheck.svg";
import { RxCross2 } from "react-icons/rx";
import { IoChevronForward } from "react-icons/io5";
import Bookrocket from "../../../public/images/studentimg/bookrocket.svg";
import TrialEnded from "../../../public/images/studentimg/trialEnded.svg";
import WelcomePopupimg from "../../../public/images/studentimg/welcomePopup.svg";
import ErrorPopup from "../components/studentcomponent/modal/ErrorPopup";
import { reportIssueApi } from "../components/studentcomponent/studentapi/reportIssueApi";

export default function StudentWeb() {
  const searchParams = useSearchParams();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [recallUserApi, setRecallUserApi] = useState(0);
  const [courseId, setCourseId] = useState(0);
  const [shouldFetchBalance, setShouldFetchBalance] = useState(1);
  const [reCall, setReCall] = useState(0);
  const [coin, setCoin] = useState(false);
  const [gems, setGems] = useState(false);
  const [increase, setIncrease] = useState(0);
  const [decrease, setDecrease] = useState(0);
  const [increaseGems, setIncreaseGems] = useState(false);
  const [decreaseGems, setDecreaseGems] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const [isLoader, setIsLoader] = useState(false);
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
  const [chapterStatus, setChapterStatus] = useState(0);
  const [newCourseId, setNewCourseId] = useState(0);
  const [isPopupOpenBuy, setIsPopupOpenBuy] = useState(false);
  const [buyMoreGems, setBuyMoreGems] = useState(0);
  const [buyStatus, setBuyStatus] = useState(true);
  const [remainingCoinsStatus, setRemainingCoinsStatus] = useState(0);
  const [balanceDataFetch, setBalanceDataFetch] = useState(0);
  const [gemCount, setGemCount] = useState(1);
  const [infoCoin, setInfoCoin] = useState(false);
  const [infoGems, setInfoGems] = useState(false);
  const [userName, setUserName] = useState("");
  const [welcomeBackPopup, setWelcomeBackPopup] = useState(false);
  const [welcomePopup, setWelcomePopup] = useState(false);
  const [discoveryCoinsPopup, setDiscoveryCoinsPopup] = useState(false);
  const [btcNochapter, setBtcNochapter] = useState(false);
  const [discoveryGemsPopup, setDiscoveryGemsPopup] = useState(false);
  const [visibleBadges, setVisibleBadges] = useState([]);
  const [studentId, setStudentid] = useState(0);
  const [badgesData, setBadgesData] = useState([]);
  const chapterIdparam = searchParams.get("chapterId");
  const courseIdparam = searchParams.get("courseId");
  const statusparam = searchParams.get("status");
  const [key, setKey] = useState(0);
  const [loginCompleted, setLoginCompleted] = useState(false);


  const [selectedImage, setSelectedImage] = useState(null);
  const [imageError, setImageError] = useState('');
  const [isImageLoading, setIsImageLoading] = useState(false);




  const [selectedOptions, setSelectedOptions] = useState([]); // holds selected option indices
  const [freeTrialBtc, setFreeTrialBtc] = useState(false);
  const [freeTrialBtc1, setFreeTrialBtc1] = useState(false);
  const [freeTrialBtc2, setFreeTrialBtc2] = useState(false);
  const [freeTrialBtc3, setFreeTrialBtc3] = useState(false);
  const [userData, setUserData] = useState(null);
  const [deletewelcomeback, setDeletewelcomeback] = useState(false);
  const usageOptions = [
    "Personalised improvement paths",
    "Challenge my concepts",
    "Scholarship/Olympiad Preparation",
    "Revision and Exam preparation",
    "Extra practice",
  ];

  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoaderApi, setIsLoaderApi] = useState(false);

  useEffect(() => {
    chapterIdparam ? setNewChapterId(chapterIdparam) : 0;
    courseIdparam ? setNewCourseId(courseIdparam) : 0;
    statusparam ? setChapterStatus(statusparam) : 0;
  }, [chapterIdparam, courseIdparam, statusparam]);

  const handleReportIssue = async (errorMessage) => {
    setIsLoaderApi(true);
    try {
      await reportIssueApi({
        studentData: studentId,
        reportedQuestionId: "001",
        popupType: "001",
        reviewChapterName: newChapterId ? newChapterId : "001",
        reviewTopicName: "001",
        reviewSubjectName: courseId,
        description: errorMessage,
      });
      setShowErrorPopup(false);
      window.location.reload();
    } catch (error) {
      console.error("Error submitting the issue:", error);
    } finally {
      setIsLoaderApi(false);
    }
  };

  const showApiError = (apiUrl, error, requestData = null) => {
    let msg = `API Error: ${apiUrl}`;
    if (error?.response?.data?.message) {
      msg += `\nMessage: ${error.response.data.message}`;
    } else if (error?.message) {
      msg += `\nMessage: ${error.message}`;
    }
    if (requestData) {
      msg += `\nRequest Data: ${JSON.stringify(requestData)}`;
    }
    setErrorMessage(msg);
    setShowErrorPopup(true);
  };





  const [aiOpen, setAiOpen] = useState(false);
  const [aiSettingsOpen, setAiSettingsOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [showAttachmentMenu, setShowAttachmentMenu] = useState(false);



  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const [showSharePopup, setShowSharePopup] = useState(false);
  const [shareInput, setShareInput] = useState("https://acadally.com/shared-chat");




  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [selectedFeedbackOptions, setSelectedFeedbackOptions] = useState([]);
  const [additionalFeedback, setAdditionalFeedback] = useState("");
  const toggleAi = () => setAiOpen((v) => !v);
  const toggleAiSettings = (e) => {
    e.stopPropagation();
    setAiSettingsOpen((v) => !v);
  };

  // Close AI settings dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (aiSettingsOpen && !event.target.closest('.ai-settings-container')) {
        setAiSettingsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [aiSettingsOpen]);

  // AI Settings handlers
  const handleNewChat = () => {
    setChatMessage('');
    setSelectedImage(null);
    setImageError('');
    setAiSettingsOpen(false);
    // Add any additional chat reset logic here
  };


  
  // Delete confirmation handlers
  const handleDeleteClick = () => {
    setShowDeletePopup(true);
  };

  const handleDeleteConfirm = () => {
    setShowDeletePopup(false);
  };

  const handleDeleteCancel = () => {
    setShowDeletePopup(false);
  };

  // Share handlers
  const handleShareClick = () => {
    setShowSharePopup(true);
  };

  const handleShareClose = () => {
    setShowSharePopup(false);
  };

  const handleCopyShare = async () => {
    try {
      await navigator.clipboard.writeText(shareInput);
      alert("Link copied to clipboard!");
    } catch (err) {
      console.error('Failed to copy: ', err);
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = shareInput;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      alert("Link copied to clipboard!");
    }
  };





  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        // If no cached data, make API call
        const response = await axiosInstance.get(
          "/studentapis/fetch_user_detail"
        );
        if (response?.data?.status?.toLowerCase() == "success") {
          localStorage.setItem("userData", JSON.stringify(response.data.data));
          setUserData(response.data.data);
        }
      } catch (err) {
        showApiError("/studentapis/fetch_user_detail", err);
        console.error("Error fetching user details:", err);
      }
    };

    fetchUserDetails();
  }, []);

  // Function to toggle the sidebar
  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  useEffect(() => {
    const callWelcomeBackRead = async () => {
      try {
        const response = await axiosInstance.post(
          "/studentapis/welcome_back_read"
        );

        if (response?.data && response?.data?.data?.flag == true) {
          setDeletewelcomeback(true);
        }
      } catch (error) {
        showApiError("/studentapis/welcome_back_read", error);
        console.error("Error calling welcome_back_read:", error);
      }
    };
    callWelcomeBackRead();
  }, []);

  useEffect(() => {
    localStorage.removeItem("logintodayLogin");
    localStorage.removeItem("loginfirstTime");
    localStorage.removeItem("UserLoginvaluedata");
    const fetchData = async () => {
      setLoading(true); // Set loading state
      try {
        const response = await axiosInstance.get(
          `studentapis/gamification_login`
        );
        console.timeEnd("gamification_login API");
        const storedLoginData = JSON.parse(
          localStorage.getItem("UserLoginvaluedata")
        );
        setLoginCompleted(true);
        if (response.status == 201) {
          setUserLoginvalue(response.data);
        }
        if (
          response.data.data &&
          (response.data.data.today_login_flag == true ||
            response.data.data.first_time == true)
        ) {
          localStorage.setItem(
            "UserLoginvaluedata",
            JSON.stringify(response.data)
          );
        } // Store the API response data
      } catch (err) {
        showApiError("/studentapis/gamification_login", err);
        console.error("API call failed:", err); // Log the error
      } finally {
        setLoading(false); // Reset loading state
        setBalanceDataFetch((prevState) => (prevState === 0 ? 1 : 0));
        setLoginCall((prevState) => (prevState === 0 ? 1 : 0));
      }
    };
    fetchData(); // Invoke the function to fetch data
  }, []);

  useEffect(() => {
    const fetchSubjectCard = async () => {
      setLoading(true); // Start loading
      try {
        const response = await axiosInstance.get(
          `studentapis/get_subject_card`
        );
        setSubjectData(response.data); // Update with API data
      } catch (error) {
        showApiError("/studentapis/get_subject_card", error);
        console.log(error);
      } finally {
        setLoading(false); // Stop loading
      }
    };
    fetchSubjectCard(); // Call the API when the component mounts
  }, [reCallCard, key]);

  useEffect(() => {
    if (subjectData && subjectData.data && subjectData.data.length > 0) {
      // Example logic: setting courseId based on the first item in subjectData
      const firstSubject = subjectData.data[0];
      if (firstSubject.course_id && courseId < 1) {
        setCourseId(firstSubject.course_id);
      }
    }
  }, [subjectData, key]);

  useEffect(() => {
    if (newCourseId) {
      setCourseId(newCourseId);
    }
  }, [newCourseId]);

  useEffect(() => {
    // Function to fetch balance data
    const fetchHomeData = async () => {
      setCardLoading(true); // Start loading
      let apiurl;
      try {
        if (chapterStatus == 1) {
          setCourseId(newCourseId);
          apiurl = `studentapis/get_home_data?course_id=${newCourseId}`;
        } else {
          apiurl = `studentapis/get_home_data?course_id=${courseId}`;
        }
        const response = await axiosInstance.get(apiurl);
        setData(response.data); // Update with API data
      } catch (error) {
        showApiError(apiurl, error);
        console.log(error);
      } finally {
        setCardLoading(false); // Stop loading
      }
    };

    if (courseId > 0) {
      fetchHomeData();
    } // Call the API when the component mounts
  }, [courseId, newChapterId, chapterStatus, newCourseId, key]);

  // API call to get balance
  useEffect(() => {
    const fetchBadge = async () => {
      setLoading(true); // Set loading state
      try {
        const response = await axiosInstance.get(`studentapis/badge_flag`);

        if (response.status == 200) {
          setBadgesData(response.data);
        }
      } catch (err) {
        showApiError("/studentapis/badge_flag", err);
        console.error("API call failed:", err); // Log the error
      } finally {
        setLoading(false); // Reset loading state
      }
    };
    fetchBadge(); // Invoke the function to fetch data
  }, []);

  useEffect(() => {
    if (badgesData?.status?.toLowerCase() == "success") {
      // Get all badges with flag: true
      setVisibleBadges(badgesData.data.filter((badge) => badge.flag));
    }
  }, [badgesData]);

  useEffect(() => {
    if (loginCompleted) {
      // Function to fetch balance data
      const fetchBalance = async () => {
        setBalanceLoading(true); // Start loading
        setBalanceError(null); // Reset error
        try {
          const response = await axiosInstance.get(`studentapis/get_balance`);
          setBalanceData(response.data); // Update with API data
        } catch (error) {
          showApiError("/studentapis/get_balance", error);
          setBalanceError(error); // Capture error
        } finally {
          setBalanceLoading(false); // Stop loading
        }
      };
      fetchBalance(); // Call the API when the component mounts
    }
  }, [loginCompleted, shouldFetchBalance]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedFirstTime = localStorage.getItem("firstTime");
      const storedTodayLogin = localStorage.getItem("todayLogin");
      const storedReview = localStorage.getItem("storedReviewclaim");

      // Set the state based on the conditions
      if (storedFirstTime || storedTodayLogin || storedReview) {
        setCoin(true);
        setDecrease(false);
        if (storedFirstTime) {
          setIncrease(50);
        } else if (storedTodayLogin) {
          setIncrease(10);
        }
        if (storedReview) {
          setIncrease(storedReview);
        }
        if (storedFirstTime) {
          setGems(true);
          setIncreaseGems(50);
        } else {
          setGems(false);
          setIncreaseGems(0);
          setDecreaseGems(0);
        }
      } else {
        setGems(false);
        setCoin(false);
        setIncrease(0);
        setDecrease(0);
        setIncreaseGems(0);
        setDecreaseGems(0);
      }
    }
  }, [reCall]);

  if (UserLoginvalue?.status?.toLowerCase() == "success") {
    localStorage.setItem("user_id", UserLoginvalue.data.student_id);
  }

  const handleBuyGem = async () => {
    const fetchBalance = async () => {
      try {
        const response = await axiosInstance.get(`studentapis/get_balance`);
        if (response?.data?.status?.toLowerCase() == "success") {
          setBalanceDataFetch(response.data.data.cur_coins); // Update with API data
          return response.data.data.cur_coins; // Return the current coins
        }
        return 0; // Default to 0 if status is not success
      } catch (error) {
        showApiError("/studentapis/get_balance", error);
        console.error("Error fetching balance:", error);
        return 0; // Return 0 on error
      }
    };

    const fetchcoins = await fetchBalance(); // Await the balance fetch
    let show_msg = true;
    if (fetchcoins >= 50) {
      show_msg = true;
    } else {
      show_msg = false;
    }
    setBuyStatus(show_msg);

    const calculateMoreGems = (gemCost, studentBalance) => {
      const remainingCoins = Math.abs(gemCost * 1 - studentBalance);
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
    setBuyMoreGems(moreGems);
    setIsPopupOpenBuy(true);
  };

  const handleGemChange = async (increment) => {
    if (gemCount + increment >= 1) {
      let totalCount = gemCount + increment;
      setGemCount(gemCount + increment);

      let show_msg = true;
      let count_val = (gemCount + increment) * 50;
      if (balanceDataFetch >= count_val) {
        show_msg = true;
      } else {
        show_msg = false;
      }
      setBuyStatus(show_msg);

      const calculateMoreGems = (gemCost, studentBalance, totalCount) => {
        const remainingCoins = Math.abs(gemCost * totalCount - studentBalance);
        setRemainingCoinsStatus(remainingCoins);
        let moreGems = 0;

        if (remainingCoins >= gemCost) {
          moreGems = Math.floor(remainingCoins / gemCost);
        }
        return moreGems;
      };

      const gemCost = 50; // Cost of 1 gem in coins
      const studentBalance = balanceDataFetch; // Example student balance
      const moreGems = calculateMoreGems(gemCost, studentBalance, totalCount);
      setBuyMoreGems(moreGems);
    }
  };

  const handleBuyGemsFromCoins = async () => {
    setIsLoader(true);
    try {
      const response = await axiosInstance.get(
        `/studentapis/convert_coin_to_gems?gem_count=${gemCount}`
      );
      setIsPopupOpenBuy(false);
      setCoin(true);
      setGems(true);
      setDecrease(gemCount * 50);
      setIncreaseGems(gemCount);
      setIncrease(false);
      setReCallCoins((prevCoin) => (prevCoin === 1 ? 0 : 1));
      return response.data;
    } catch (error) {
      setIsPopupOpenBuy(false);
      showApiError(
        `/studentapis/convert_coin_to_gems?gem_count=${gemCount}`,
        error
      );
      console.error(
        "Error converting coins to gems:",
        error.response ? error.response.data : error.message
      );
      throw error;
    } finally {
      setIsLoader(false);
      setIsPopupOpenBuy(false);
      setCallBuyHome(false);
      setGemCount(1);
    }
  };

  const handleOverlayClick = (e) => {
    if (
      e.target.classList.contains("popup-overlay") ||
      e.target.classList.contains("modal-overlay")
    ) {
      setIsPopupOpenBuy(false);
      setCallBuyHome(false);
      setGemCount(1);
      setDiscoveryCoinsPopup(false);
      setDiscoveryGemsPopup(false);
      setInfoCoin(false);
      setInfoGems(false);
      if (e.target.classList.contains("modal-overlay")) {
        const badgeIndex = visibleBadges.findIndex((badge, idx) =>
          e.target
            .closest(".modal-overlay")
            .contains(document.querySelectorAll(".modal-overlay")[idx])
        );

        if (badgeIndex !== -1) {
          const badgeToRemove = visibleBadges[badgeIndex];
          handleClaim(
            badgeToRemove.medal_name,
            badgeToRemove.chapter_id,
            badgeToRemove.count,
            badgeToRemove.course_id,
            badgeToRemove.section_id,
            badgeToRemove.month,
            badgeToRemove.student_id,
            badgeToRemove.year
          );
        }
      }
    }
  };

  useEffect(() => {
    let firstTime = false;
    let todayLogin = false;
    const storedData1 = localStorage.getItem("UserLoginvaluedata");
    if (storedData1) {
      const storedDatauserLoginData = JSON.parse(storedData1);

      if (storedDatauserLoginData) {
        firstTime = storedDatauserLoginData.data?.first_time;
        todayLogin = storedDatauserLoginData.data?.today_login_flag;
      }

      if (firstTime == true) {
        const loginfirstTime = localStorage.setItem(
          "loginfirstTime",
          firstTime
        );

        setWelcomePopup(true);
      } else if (todayLogin == true) {
        const logintodayLogin = localStorage.setItem(
          "logintodayLogin",
          todayLogin
        );
        setWelcomeBackPopup(true);
      } else {
        console.log("No login data found in localStorage.");
      }
    }
  }, [loginCall]);

  const handleWelcomeBackContinue = async () => {
    try {
      await axiosInstance.post("/studentapis/welcome_back_set");
      setDeletewelcomeback(false);
      // Optionally, refresh data or show a message here
    } catch (error) {
      setDeletewelcomeback(false);
      showApiError("/studentapis/welcome_back_set", error);
      console.error("Error calling welcome_back_set:", error);
    }
  };

  const handleLoginClick = (value) => {
    if (value == "firsttime") {
      localStorage.setItem("firstTime", true);
    } else if (value == "todaylogin") {
      localStorage.setItem("todayLogin", true);
    }
    setReCall((prevState) => (prevState === 0 ? 1 : 0));
  };

  // Handle Claim button click (hide the popup)
  const handleClaim = async (
    medalName,
    chapterId,
    count,
    courseId,
    sectionId,
    month,
    studentid,
    year
  ) => {
    setIsLoader(true);
    try {
      const response = await axiosInstance.post(
        `/studentapis/badge_flag_seen`,
        {
          medal_name: medalName,
          student_id: studentid,
          section_id: sectionId,
          course_id: courseId,
          chapter_id: chapterId,
          count: count,
          month: month,
          year: year,
        }
      );
    } catch (error) {
      showApiError("/studentapis/badge_flag_seen", error, {
        medal_name: medalName,
        student_id: studentid,
        section_id: sectionId,
        course_id: courseId,
        chapter_id: chapterId,
        count: count,
        month: month,
        year: year,
      });
      console.error(
        "Error",
        error.response ? error.response.data : error.message
      );
    } finally {
      setVisibleBadges((prevBadges) =>
        prevBadges.filter((badge) => badge.medal_name !== medalName)
      );
      setIsLoader(false);
    }
  };

  const handleWelcomeBackLogin = () => {
    handleLoginClick("todaylogin");
    setWelcomeBackPopup(false);

    if (
      userData?.is_b2c === true &&
      userData?.start_on !== null &&
      userData?.subscription_id == null
    ) {
      const trialPeriodSeconds = 14 * 24 * 60 * 60; // 14 days in seconds
      const startTimestamp = userData.start_on * 1000; // convert to ms
      const endTimestamp = startTimestamp + trialPeriodSeconds * 1000;
      const now = Date.now();

      if (now < endTimestamp) {
        setFreeTrialBtc1(false);
        setFreeTrialBtc(true);
      } else {
        setFreeTrialBtc(false);
        setFreeTrialBtc1(true);
      }
    }
    localStorage.removeItem("logintodayLogin");
    localStorage.removeItem("loginfirstTime");
    localStorage.removeItem("UserLoginvaluedata");
  };
  const handleWelcomeLogin = () => {
    setWelcomePopup(false);
    setDiscoveryCoinsPopup(true);
    localStorage.removeItem("logintodayLogin");
    localStorage.removeItem("loginfirstTime");
    localStorage.removeItem("UserLoginvaluedata");
  };

  const handleSubmitUsageFeedback = async () => {
    const selectedTexts = selectedOptions.map((i) => usageOptions[i]);
    try {
      const response = await axiosInstance.post(
        "/studentapis/insert_info_feedback",
        { items: selectedTexts },
        { headers: { "Content-Type": "application/json" } }
      );

      // Optionally show a success message here
    } catch (error) {
      showApiError("/studentapis/insert_info_feedback", error, {
        items: selectedTexts,
      });
      console.error("Feedback submit error:", error);
      // Optionally show an error message here
    } finally {
      setBtcNochapter(false); // Close the popup
    }
  };

  // Feedback handling functions
  const handleFeedbackOptionSelect = (option) => {
    // Single selection - replace the current selection
    setSelectedFeedbackOptions([option]);
  };



  
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB
        setImageError('Image size should be less than 5MB');
        setSelectedImage(null);
      } else {
        setIsImageLoading(true);
        setImageError('');
        const reader = new FileReader();
        reader.onloadend = () => {
          setSelectedImage(reader.result);
          setIsImageLoading(false);
        };
        reader.readAsDataURL(file);
      }
    }
  };





  const handleSubmitFeedback = () => {
    console.log('Selected feedback options:', selectedFeedbackOptions);
    console.log('Additional feedback:', additionalFeedback);
    // Here you would typically send the feedback to your API
    setShowFeedbackModal(false);
    setSelectedFeedbackOptions([]);
    setAdditionalFeedback("");
  };

  useEffect(() => {
    const getUserData = () => {
      try {
        const storedData = localStorage.getItem("userData");
        if (storedData) {
          const parsedData = JSON.parse(storedData);
          setUserData(parsedData);
        }
      } catch (error) {
        console.error("Error loading user data:", error);
      }
    };

    getUserData();
  }, []);

  // Close attachment menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showAttachmentMenu && !event.target.closest('.attachment-container')) {
        setShowAttachmentMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showAttachmentMenu]);

  return (
    <div className="student_container">
      <Sidebar
        keyvalue={balanceData?.data?.cur_coins}
        isCollapsed={isSidebarCollapsed}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        toggleSidebar={toggleSidebar}
        balanceData={balanceData}
        coinStatus={coin}
        gemStatus={gems}
        increaseValue={increase}
        decreaseValue={decrease}
        increaseGemsValue={increaseGems}
        decreaseGemsValue={decreaseGems}
        setCoin={setCoin}
        setGems={setGems}
        setDecreaseValue={setDecrease}
        setIncreaseGemsValue={setIncreaseGems}
        reCallCoins={reCallCoins}
        setReCallCoins={setReCallCoins}
        setShouldFetchBalance={setShouldFetchBalance}
        shouldFetchBalance={shouldFetchBalance}
        setIsLoader={setIsLoader}
        setIsPopupOpenBuy={setIsPopupOpenBuy}
        handleBuyGem={handleBuyGem}
        setKey={setKey}
        setUserName={setUserName}
        setChapterStatus={setChapterStatus}
        recallUserApi={recallUserApi}
        setStudentid={setStudentid}
        courseIdActive={courseId}
      />

      <div
        className={`main-right-container ${
          isSidebarCollapsed ? "collapsed" : ""
        }`}
      >
        <>
          {/* activeTab == "home" && */}
          {data &&
          data?.status?.toLowerCase() == "success" &&
          data.data.default == true ? (
            <MainContent courseId={courseId} studentId={studentId} />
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
              chapterStatus={chapterStatus}
              handleBuyGem={handleBuyGem}
              reCallCard={reCallCard}
              freeTrialBtc1={freeTrialBtc1}
              freeTrialBtc={freeTrialBtc}
              studentId={studentId}
              setFreeTrialBtc={setFreeTrialBtc}
              setFreeTrialBtc1={setFreeTrialBtc1}
            />
          )}

          {subjectData?.status?.toLowerCase() == "success" && (
            <RightSection
              keyvalue={balanceData?.data?.cur_coins}
              activeTab={activeTab}
              balanceData={balanceData}
              subjectData={subjectData}
              setCourseId={setCourseId}
              coinStatus={coin}
              gemStatus={gems}
              increaseValue={increase}
              decreaseValue={decrease}
              courseIdActive={courseId}
              increaseGemsValue={increaseGems}
              decreaseGemsValue={decreaseGems}
              setCoin={setCoin}
              setGems={setGems}
              setDecreaseValue={setDecrease}
              setIncreaseGemsValue={setIncreaseGems}
              reCallCoins={reCallCoins}
              setReCallCoins={setReCallCoins}
              setShouldFetchBalance={setShouldFetchBalance}
              shouldFetchBalance={shouldFetchBalance}
              setReCallCard={setReCallCard}
              setIsLoader={setIsLoader}
              callBuyHome={callBuyHome}
              setCallBuyHome={setCallBuyHome}
              chapterStatus={chapterStatus}
              setIsPopupOpenBuy={setIsPopupOpenBuy}
              handleBuyGem={handleBuyGem}
              setInfoCoin={setInfoCoin}
              setInfoGems={setInfoGems}
              newCourseId={newCourseId}
              newChapterId={newChapterId}
            />
          )}
        </>
      </div>

      {showErrorPopup && (
        <ErrorPopup
          message={errorMessage}
          onClose={() => setShowErrorPopup(false)}
          onReportIssue={handleReportIssue}
          loading={isLoaderApi}
        />
      )}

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
            <div className="popup-body" style={{ margin: "20px 0px" }}>
              <div className="gem-purchase-section">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "20px",
                    paddingBottom: "20px",
                    borderBottom: "1px solid #EDEDED",
                  }}
                >
                  <label
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                      fontSize: "18px",
                      fontWeight: "800",
                      color: "#5E5E5E",
                    }}
                  >
                    <Image src={Gem} alt="Gems" width={30} height={30} />
                    Buy gem(s)
                  </label>
                  <div className="gem-counter">
                    <button onClick={() => handleGemChange(-1)}>-</button>
                    <span>{gemCount}</span>
                    <button onClick={() => handleGemChange(1)}>+</button>
                  </div>
                </div>
                {buyStatus ? (
                  <>
                    <p
                      style={{
                        color: "#383838",
                        fontSize: "13px",
                        fontWeight: "700",
                        marginBottom: "10px",
                      }}
                    >
                      The cost of these {gemCount} gems equals {gemCount * 50}{" "}
                      discovery points.
                    </p>
                    <p style={{ color: "#949494", fontSize: "14px" }}>
                      You can buy {buyMoreGems} more gem(s) with the remaining
                      discovery coins.
                    </p>
                  </>
                ) : (
                  <>
                    <p
                      style={{
                        color: "#FD6845",
                        fontSize: "13px",
                        fontWeight: "700",
                        marginBottom: "10px",
                      }}
                    >
                      Not enough discovery coins available.
                    </p>
                    <p style={{ color: "#FD6845", fontSize: "14px" }}>
                      You need {remainingCoinsStatus} more discovery coins to
                      buy {gemCount} gem.
                    </p>
                  </>
                )}
              </div>
              <div className="quick-purchase-buttons">
                {[5, 10, 20, 25].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => {
                      setGemCount(amount);
                      handleGemChange(amount);
                    }}
                  >
                    <Image src={Gem} alt="Gems" width={20} height={20} />+
                    {amount}
                  </button>
                ))}
              </div>
            </div>
            <div className="popup-footer">
              <button
                className="understood-btn"
                disabled={!buyStatus}
                onClick={handleBuyGemsFromCoins}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      )}

      {infoCoin && (
        <div className="popup-overlay" onClick={handleOverlayClick}>
          <div className="popup-box bg-gradian backgroundImage2">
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
              <p style={{ fontSize: "14px", fontWeight: "700" }}>
                You can earn these by completing quizzes, levelling up your
                concepts, and reviewing your attempts.
              </p>
              <p
                style={{
                  fontSize: "14px",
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
        <div className="popup-overlay" onClick={handleOverlayClick}>
          <div className="popup-box bg-gradian backgroundImage3">
            <div className="popup-header">
              <h2 style={{ color: "#00A763" }}>Gems</h2>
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
              <p style={{ fontSize: "14px", fontWeight: "700" }}>
                You spend these to take on chapter quizzes like Readiness,
                Quests, and Milestones.
              </p>
              <p
                style={{
                  fontSize: "14px",
                  fontWeight: "700",
                  color: "#00A763",
                  margin: "20px 0",
                }}
              >
                You can buy more gems using discovery coins.
              </p>
            </div>
            <div className="popup-footer">
              <button
                className="circular-button-gems"
                onClick={() => {
                  setInfoGems(false);
                }}
              >
                <Image src={Right} alt="Coins Icon" width={40} height={40} />{" "}
              </button>
            </div>
          </div>
        </div>
      )}

      {welcomeBackPopup && (
        <div className="popup-overlay" onClick={handleOverlayClick}>
          <div className="popup-box bg-gradian backgroundImage2">
            <div className="popup-header">
              <h2 style={{ color: "#CE9000" }}> Welcome back, {userName}</h2>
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
                <span>+10 Coins</span>
              </div>
            </div>
            <div className="popup-content" style={{ margin: "40px 0px" }}>
              <p style={{ fontSize: "18px", fontWeight: "700" }}>
                You’ve earned 10 discovery coins.
              </p>
            </div>
            <div className="popup-footer">
              <button
                className="circular-button-coin"
                onClick={() => handleWelcomeBackLogin()}
              >
                <Image src={Right} alt="Coins Icon" width={40} height={40} />
              </button>
            </div>
          </div>
        </div>
      )}

      {welcomePopup && (
        <div className="popup-overlay" onClick={handleOverlayClick}>
          <div className="popup-box bg-gradian backgroundImage1">
            <div className="popup-header">
              <h2>Welcome to AcadAlly!</h2>
            </div>
            <div className="popup-content" style={{ marginTop: "20px" }}>
              <p>
                For hopping on, you have earned 50 discovery coins and 50 gems.
              </p>
            </div>
            <div className="rewards-container">
              <div className="coin-reward-item">
                <Image src={Coin} alt="Coins Icon" width={50} height={50} />
                <span>+50 Coins</span>
              </div>
              <div className="gems-reward-item">
                <Image src={Gems} alt="Gems Icon" width={50} height={50} />
                <span>+50 Gems</span>
              </div>
            </div>
            <div className="popup-footer">
              <button
                onClick={() => handleWelcomeLogin()}
                className="understood-btn"
              >
                Start
              </button>
            </div>
          </div>
        </div>
      )}

      {discoveryCoinsPopup && (
        <div className="popup-overlay">
          <div className="popup-box bg-gradian backgroundImage2">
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
              <p style={{ fontSize: "14px", fontWeight: "700" }}>
                You can earn these by completing quizzes, levelling up your
                concepts, and reviewing your attempts.
              </p>
              <p
                style={{
                  fontSize: "14px",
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
                onClick={() => {
                  setDiscoveryCoinsPopup(false);
                  setDiscoveryGemsPopup(true);
                }}
              >
                <Image src={Right} alt="Coins Icon" width={40} height={40} />
              </button>
            </div>
          </div>
        </div>
      )}

      {btcNochapter && (
        <div className="popup-overlay">
          <div className="quiz-popup-box">
            <h2 className="usage-survey-title">Why are you using AcadAlly?</h2>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "20px",
              }}
            >
              <p className="usage-survey-subtitle">Select all that apply</p>
              <button
                className="usage-skip-btn"
                onClick={() => {
                  setBtcNochapter(false);
                }}
              >
                Skip
              </button>
            </div>
            <div className="usage-options-container">
              {usageOptions.map((option, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setSelectedOptions((prev) =>
                      prev.includes(index)
                        ? prev.filter((i) => i !== index)
                        : [...prev, index]
                    );
                  }}
                  className={`usage-option-btn usage-option-${index + 1} ${
                    selectedOptions.includes(index) ? "active" : ""
                  }`}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <Image
                      src={
                        index === 0
                          ? B2cpopupOption1
                          : index === 1
                          ? B2cpopupOption2
                          : index === 2
                          ? B2cpopupOption3
                          : index === 3
                          ? B2cpopupOption4
                          : B2cpopupOption5
                      }
                      alt="Plant Icon"
                      width={25}
                      height={25}
                    />
                    <span className="option-text">{option}</span>
                  </div>
                  <div className="check-image-container">
                    <Image
                      src={B2cpopupOptionCheck}
                      alt="Check Icon"
                      width={20}
                      height={20}
                      className="check-image"
                    />
                  </div>
                </button>
              ))}
            </div>
            <div className="popup-footer">
              <button
                className="understood-btn"
                disabled={selectedOptions.length == 0}
                onClick={() => {
                  handleSubmitUsageFeedback();
                }}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {freeTrialBtc3 && (
        <div className="modal-overlay">
          <div className="b2c-modalPopup">
            <div className="popup-header">
              <h2></h2>
              <button
                className="close-btn"
                style={{ top: "0px" }}
                onClick={() => setFreeTrialBtc3(false)}
              >
                <RxCross2 />
              </button>
            </div>
            <Image
              src={TrialEnded}
              alt="PlantPopup"
              style={{ marginTop: "30px" }}
            />
            <div className="popup-content">
              <h3
                style={{
                  color: "#5E5E5E",
                  marginBottom: "12px",
                  fontSize: "20px",
                }}
              >
                You&apos;ve reached the end of your free trial.
              </h3>
              <p style={{ margin: "10px 0px" }}>
                Subscribe now to continue using AcadAlly.
              </p>
            </div>
            <div className="popup-footer">
              <button className="understood-btn">Subscribe Now</button>
            </div>
          </div>
        </div>
      )}
      {freeTrialBtc2 && (
        <div className="modal-overlay">
          <div className="b2c-modalPopup">
            <div className="popup-header">
              <h2></h2>
              <button
                className="close-btn"
                style={{ top: "0px" }}
                onClick={() => setFreeTrialBtc2(false)}
              >
                <RxCross2 />
              </button>
            </div>
            <Image
              src={Bookrocket}
              alt="PlantPopup"
              style={{ marginTop: "30px" }}
            />
            <div className="popup-content">
              <h3
                style={{
                  color: "#5E5E5E",
                  marginBottom: "12px",
                  fontSize: "21px",
                  width: "95%",
                  margin: "0 auto",
                }}
              >
                You’ve completed the chapter under your free trial.
              </h3>
              <p style={{ margin: "10px 0px" }}>
                Subscribe to unlock the full experience
              </p>
            </div>
            <div className="popup-footer">
              <button className="understood-btn">Subscribe Now</button>
            </div>
          </div>
        </div>
      )}
      {deletewelcomeback && (
        <div className="modal-overlay">
          <div
            className="std-modal-content"
            style={{ maxWidth: "450px", maxHeight: "95vh" }}
          >
            <div className="modal-body">
              <h2 style={{ margin: "15px 0", fontSize: "30px" }}>
                Welcome Back!
              </h2>
              <p>We’re delighted to have you onboard!</p>
              <Image
                src={WelcomePopupimg}
                alt="Badge Popup"
                className="popup-img"
              />
              <p
                className="modal-badge-description"
                style={{
                  color: "#535353",
                  width: "70%",
                  margin: "0 auto",
                  marginBottom: "20px",
                  fontSize: "18px",
                }}
              >
                Thank you for coming back and cancelling your deletion.
              </p>
              <button className="claim-btn" onClick={handleWelcomeBackContinue}>
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
      {discoveryGemsPopup && (
        <div className="popup-overlay">
          <div className="popup-box bg-gradian backgroundImage3">
            <div className="popup-header">
              <h2 style={{ color: "#00A763" }}> Gems</h2>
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
              <p style={{ fontSize: "14px", fontWeight: "700" }}>
                You spend these to take on chapter quizzes like Readiness,
                Quests, and Milestones.
              </p>
              <p
                style={{
                  fontSize: "14px",
                  fontWeight: "700",
                  color: "#00A763",
                  margin: "20px 0",
                }}
              >
                You can buy more gems using discovery coins.
              </p>
            </div>
            <div className="popup-footer">
              <button
                className="circular-button-gems"
                onClick={() => {
                  handleLoginClick("firsttime");
                  setDiscoveryGemsPopup(false);

                  {
                    userData?.is_b2c == true && setBtcNochapter(true);
                  }
                }}
              >
                <Image src={Right} alt="Coins Icon" width={40} height={40} />{" "}
              </button>
            </div>
          </div>
        </div>
      )}

      {visibleBadges.map((badge, index) => (
        <div className="modal-overlay" key={index} onClick={handleOverlayClick}>
          <div className="std-modal-content">
            <div className="modal-body">
              <h2>Congratulations!</h2>
              <Image
                src={
                  badge.medal_name == "book"
                    ? quizard_full
                    : badge.medal_name == "go"
                    ? gogetter_full
                    : badge.medal_name == "rockstar"
                    ? rockstar_full
                    : badge.medal_name == "marvel"
                    ? mastermarvel_full
                    : badge.medal_name == "ninja"
                    ? ninja_full
                    : ""
                }
                alt="Badge Popup"
                className="popup-img"
              />
              <h3 className="modal-badge-title">
                {badge.medal_name == "book"
                  ? "Quizard"
                  : badge.medal_name == "go"
                  ? "Go Getter"
                  : badge.medal_name == "rockstar"
                  ? "Rockstar"
                  : badge.medal_name == "marvel"
                  ? "Master Marvel"
                  : badge.medal_name == "ninja"
                  ? "Review Ninja"
                  : ""}
              </h3>
              <p className="modal-badge-description">
                {badge.medal_name == "book"
                  ? "Great! You have completed a total of 50 quizzes."
                  : badge.medal_name == "go"
                  ? "Wonderful! You have earned 1500 coins this month."
                  : badge.medal_name == "rockstar"
                  ? `Yay! You have completed all the quizzes of ${badge.chapter_name}.`
                  : badge.medal_name == "marvel"
                  ? `Superb! You are proficient in ${badge.chapter_name}`
                  : badge.medal_name == "ninja"
                  ? `Awesome! You have reviewed all your quizzes of ${badge.chapter_name}.`
                  : ""}
              </p>
              <button
                className="claim-btn"
                onClick={() =>
                  handleClaim(
                    badge.medal_name,
                    badge.chapter_id,
                    badge.count,
                    badge.course_id,
                    badge.section_id,
                    badge.month,
                    badge.student_id,
                    badge.year
                  )
                }
              >
                Claim
              </button>
            </div>
          </div>
        </div>
      ))}






      <div className={`ai-widget ${aiOpen ? "open" : ""}`}>
        <button
          className="ai-fab"
          onClick={toggleAi}
          aria-label="Open AI assistant"
          title="Ask AcadAlly AI"
        >
          <Image src={Chatboticon} alt="Coins Icon" width={40} height={40} />
        </button>
      </div>

      {aiOpen && (
        <div className="popup-overlay" onClick={toggleAi}>
          <div className="ai-chat-card" onClick={(e) => e.stopPropagation()}>
            
            
            {/* Header */}
            <div className="ai-panel-header">
              <div className="ai-header-content">
                <Image src={Ally} alt="Coins Icon" width={30} height={30} />
                <span>Ally</span>
              </div>
              <div className="ai-header-btns">
                <div className="ai-settings-container">
                  <button className="ai-settings" onClick={toggleAiSettings} aria-label="Open AI settings"><Image src={Sliders} alt="Settings Icon" width={20} height={20} /></button>
                  {aiSettingsOpen && (
                    <div className="ai-settings-dropdown">

                      <div>
                        <button className="ai-newchat-option" onClick={handleNewChat}> <Image src={Chatbotnewchat} alt="New Chat Icon" width={20} height={20} />  New Chat</button>
                      </div>

                      <div className="ai-settings-section">
                        <h3>Chats</h3>
                        <button className="ai-settings-option" >
                          
                          <span>Help & Suppokkkkkkk   dsldkjsljdlksj slkdjslkdjs lksjdlkjlksd lkdsjlkjlkdrt</span> 
                          <div className="ai-chatedit">
                            <button> <Image src={Chatbotchatedit} alt="Chatbot Edit" width={15} height={15} /></button>
                            <button onClick={handleShareClick}> <Image src={Chatbotshare} alt="Chatbot Share" width={15} height={15} /></button>
                            <button onClick={handleDeleteClick}> <Image src={Chatbotdelete} alt="Chatbot Delete" width={15} height={15} /></button>
                          </div>
                          
                        </button>
                        <button className="ai-settings-option" >Chat History</button>
                        <button className="ai-settings-option" >Clear Chat</button>
                        <button className="ai-settings-option" >Settings</button>
                      </div>

                    </div>
                  )}
                </div>
                <button className="ai-close" onClick={toggleAi} aria-label="Close AI panel"><RxCross2 /></button>
              </div>
            </div>

            {/* Middle Section */}
            <div className="ai-panel-middle">
              <div className="ai-queries-section">
                <div className="ai-queries-content">
                  <div className="ai-star-icon">
                    <Image src={ChatbotStar} alt="Coins Icon" width={20} height={20} />
                  </div>
                  <span className="ai-queries-text">0/5 queries left today</span>
                </div>
                <button className="ai-subscribe-btn">
                  Subscribe for More
                </button>
              </div>
            </div>

            {/* Body Section */}
            <div className="ai-panel-body">

              {/* <div className="chatbot-first-screen">

                <div className="ai-greeting">
                  <h2>Hi there!</h2>
                  <p>I'm here to help you learn, practice, or just explore.</p>
                </div>

                <div className="ai-mascot-section">
                  <div className="ai-mascot-images">
                    <div className="ai-mascot-item mascot-1">
                      <Image src={Mascot1} alt="Mascot 1" width={90} height={80} />
                    </div>
                    <div className="ai-mascot-item mascot-2">
                      <Image src={Mascot2} alt="Mascot 2" width={150} height={130} />
                    </div>
                    <div className="ai-mascot-item mascot-3">
                      <Image src={Mascot3} alt="Mascot 3" width={90} height={80} />
                    </div>
                  </div>
                </div>

                <div className="ai-actions">
                  <button
                    className="ai-action-btn solve-doubts"
                  >
                    <div className="action-content">
                      <div className="action-icon-box">
                        <span className="action-icon">
                        <Image src={Solvedoubts} alt="Solve Doubts Icon" width={30} height={30} />  
                        </span>
                      </div>
                      <span className="action-text">Solve <br/> Doubts</span>
                    </div>
                    <IoChevronForward className="action-arrow" />
                  </button>


                  <button
                    className="ai-action-btn explore-knowledge"
                  >
                    <div className="action-content">
                      <div className="action-icon-box">
                        <span className="action-icon">
                          <Image src={Exploreknowledge} alt="Explore Knowledge Icon" width={30} height={30} />
                        </span>
                      </div>
                      <span className="action-text">Explore <br/> Knowledge</span>
                    </div>

                    <IoChevronForward className="action-arrow" />
                  </button>
                </div>
  
              </div> */}


             




              {/* ================================ */}
              {/* ===== Chatbot Second Screen ==== */}
              {/* ================================ */}

              <div className="chatbot-second-screen">

                {/* <div className="chatbot-chat-messages">
                  <div className="chatbot-message user-message">
                    <div className="message-content">
                      <p> How can i make a robot?</p>
                    </div>
                    <div className="message-actions">
                      <button className="message-action-btn">
                        <Image src={ChatbotCopy} alt="Copy Message Icon" width={15} height={15} />  
                      </button>
                      <button className="message-action-btn">
                        <Image src={ChatbotEdit} alt="Edit Message Icon" width={15} height={15} />
                      </button>
                    </div>
                  </div>

                  <div className="chatbot-message ai-message">
                    <div className="message-content">
                      Cool question!<br/>
                      "Making a robot" can mean different things depending on what type of robot you want:<br/>
                      A physical robot (moves, senses, interacts in the real world).<br/>
                      A chatbot/AI robot (like the one you're building in your app).<br/><br/>
                      I'll explain the physical robot path first (since that's what most people mean when they say "robot"), then the chatbot way.<br/><br/>
                      Do you want me to give you a step-by-step beginner project plan (like "Line Follower Robot" or "Obstacle Avoiding Robot") that you can actually build at home?
                    </div>
                    <div className="message-actions">
                      <button className="message-action-btn">
                        <Image src={ChatbotOrangeCopy} alt="Copy Message Icon" width={15} height={15} />
                      </button>
                      <button className="message-action-btn">
                        <Image src={ChatbotThumbUp} alt="Thumbs Up Icon" width={15} height={15} />
                      </button>
                      <button 
                        className="message-action-btn"
                        onClick={() => {
                          // Navigate to feedback screen or show feedback form
                          console.log('Show feedback form');
                        }}
                      >
                        <Image src={ChatbotThumbDown} alt="Thumbs Down Icon" width={15} height={15} />
                      </button>
                    </div>
                  </div>

                  <div className="chatbot-button-container">
                    <div className="chatbot-button-row">
                      <button className="chatbot-option-button ">7mmmmmm</button>
                      <button className="chatbot-option-button ">7n+1</button>
                      <button className="chatbot-option-button ">7n+1</button>
                      <button className="chatbot-option-button ">7n+1</button>
                    </div>
                    <div className="chatbot-button-row">
                      <button className="chatbot-action-button">Give me the solution</button>
                      <button className="chatbot-action-button">Help me solve it</button>
                    </div>
                  </div>              

                  <div className="chatbot-message user-message">
                    <div className="message-content">
                      How can i make a robot?
                    </div>
                    <div className="message-actions">
                      <button className="message-action-btn">
                        <Image src={ChatbotCopy} alt="Copy Message Icon" width={15} height={15} />  
                      </button>
                      <button className="message-action-btn">
                        <Image src={ChatbotEdit} alt="Edit Message Icon" width={15} height={15} />
                      </button>
                    </div>
                  </div>

                  <div className="chatbot-message ai-message">
                    <div className="message-content">
                      Cool question!<br/>
                      "Making a robot" can mean different things depending on what type of robot you want:<br/>
                      A physical robot (moves, senses, interacts in the real world).<br/>
                      A chatbot/AI robot (like the one you're building...)
                    </div>
                    <div className="message-actions">
                      <button className="message-action-btn">
                        <Image src={ChatbotOrangeCopy} alt="Copy Message Icon" width={15} height={15} />
                      </button>
                      <button className="message-action-btn">
                        <Image src={ChatbotThumbUp} alt="Thumbs Up Icon" width={15} height={15} />
                      </button>
                      <button className="message-action-btn">
                        <Image src={ChatbotThumbDown} alt="Thumbs Down Icon" width={15} height={15} />
                      </button>
                    </div>
                  </div>
                </div> */}

                <div className="chatbot-chat-messages">
                  <h3 className="chatbot-curiosity-title">Curiosity Sparks here!</h3>

                  <Image src={ Chatbotcuriosity} alt="Selected"  className="chatbot-curiosity-image" width={300} height={250} />
                  
                  <div className="chatbot-curiosity-buttons">
                    <button className="chatbot-curiosity-button">How can i make a robot?</button>
                    <button className="chatbot-curiosity-button">How do airplanes stay in the sky?</button>
                    <button className="chatbot-curiosity-button">What causes earthquakes?</button>
                    <button className="chatbot-curiosity-button">How does Wi-fi work?</button>
                    <button className="chatbot-curiosity-button">How can i make a robot?</button>
                  </div>
                </div>




                <div className="chat-input-section">


                  {isImageLoading && <div className="image-loading">Loading...</div>}
                  {imageError && <div className="image-error" style={{color: 'red' , marginBottom: '10px'}}>{imageError}</div>}
                  {selectedImage && !isImageLoading && (
                    <div className="chatbot-image-container">
                      <Image src={selectedImage} alt="Selected" className="selected-image-preview"  width={80} height={80} />
                      <button className="chatbotremove-image-btn" onClick={() => {
                        setSelectedImage(null);
                        setImageError('');
                      }}>
                        <RxCross2 />
                      </button>
                    </div>
                  )}

                  <div className="chat-input-container">
                    <input 
                      type="text" 
                      placeholder="Type Message..." 
                      className="chat-input"
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                    />
                    <div className="attachment-container">
                      <button 
                        className="chat-send-btn"
                        onClick={() => setShowAttachmentMenu(!showAttachmentMenu)}
                      >
                        <Image src={ChatbotAttachment} alt="Attachment Icon" width={20} height={20} />
                      </button>
                      {showAttachmentMenu && (
                        <div className="attachment-menu">
                          <button 
                            className="attachment-option"
                            onClick={() => {
                              document.getElementById('file-input').click();
                              setShowAttachmentMenu(false);
                            }}
                          >
                            <Image src={ChatbotImages} alt="Thumbs Up Icon" width={20} height={20} />
                            <span className="attachment-option-text">Add Image</span>
                          </button>
                        </div>
                      )}
                      <input 
                        type="file" 
                        id="file-input" 
                        style={{ display: 'none' }}
                        onChange={handleImageChange}
                        accept="image/jpg, image/jpeg, image/png, image/gif"
                      />
                      
                    </div>
                  </div>

                  <div className="chat-disclaimer">
                    Ally can make mistakes. Check important information.
                  </div>
                </div>
              </div>




              {/* =============================== */}
              {/* ===== Chatbot Third Screen ==== */}
              {/* =============================== */}

              {/* 
              <div className="chatbot-third-screen">
                <div className="chatbot-feedback-header">
                  Share Your Feedback
                </div>
                
                <div className="chatbot-feedback-content">
                  <div className="chatbot-feedback-options">
                    <button 
                      className={`chatbot-feedback-option ${selectedFeedbackOptions.includes("didnt-understand") ? "chatbot-selected" : ""}`}
                      onClick={() => handleFeedbackOptionSelect("didnt-understand")}
                    >
                      <span className="chatbot-feedback-emoji">🤔</span>
                      <span className="chatbot-feedback-text">Didn't understand the explanation</span>
                    </button>
                    
                    <button 
                      className={`chatbot-feedback-option ${selectedFeedbackOptions.includes("dont-like-style") ? "chatbot-selected" : ""}`}
                      onClick={() => handleFeedbackOptionSelect("dont-like-style")}
                    >
                      <span className="chatbot-feedback-emoji">😕</span>
                      <span className="chatbot-feedback-text">Don't like the style</span>
                    </button>
                    
                    <button 
                      className={`chatbot-feedback-option ${selectedFeedbackOptions.includes("answer-incorrect") ? "chatbot-selected" : ""}`}
                      onClick={() => handleFeedbackOptionSelect("answer-incorrect")}
                    >
                      <span className="chatbot-feedback-emoji">⚠️</span>
                      <span className="chatbot-feedback-text">Answer is incorrect</span>
                    </button>
                    
                    <button 
                      className={`chatbot-feedback-option ${selectedFeedbackOptions.includes("language-confusing") ? "chatbot-selected" : ""}`}
                      onClick={() => handleFeedbackOptionSelect("language-confusing")}
                    >
                      <span className="chatbot-feedback-emoji">🤷</span>
                      <span className="chatbot-feedback-text">Language is confusing</span>
                    </button>
                    
                    <button 
                      className={`chatbot-feedback-option ${selectedFeedbackOptions.includes("not-related") ? "chatbot-selected" : ""}`}
                      onClick={() => handleFeedbackOptionSelect("not-related")}
                    >
                      <span className="chatbot-feedback-emoji">❌</span>
                      <span className="chatbot-feedback-text">Not related to my question</span>
                    </button>
                  </div>
                  
                  <div className="chatbot-feedback-textarea-section">
                    <textarea 
                      className="chatbot-feedback-textarea"
                      placeholder="(Optional) Provide additional feedback to help us improve."
                      value={additionalFeedback}
                      onChange={(e) => setAdditionalFeedback(e.target.value)}
                      rows="4"
                    />
                  </div>
                  
                  
                </div>
                  <div className="chatbot-feedback-submit-section">
                    <button className="chatbot-feedback-submit-btn" onClick={handleSubmitFeedback}>
                      Submit
                    </button>
                  </div>
              </div> 
              */}




            </div>


          </div>
        </div>
      )}

      {/* Delete Popup */}
      {showDeletePopup && (

        <div className="popup-overlay" onClick={handleDeleteCancel} >
          <div className="quiz-popup-box" onClick={(e) => e.stopPropagation()}>
            <h3>Confirm Delete</h3>
            <p>Are you sure you want to delete this chat?</p>
            <div className="quiz-popup-btn">
              <button
                onClick={handleDeleteCancel}
                className="cancel-btn"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="yes-btn"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Share Popup */}
      {showSharePopup && (
        <div className="popup-overlay" onClick={handleShareClose}>
          <div className="popup-box" onClick={(e) => e.stopPropagation()}>
            <div className="popup-header">
              <h2>Share Chat</h2>
            </div>
            <div className="popup-content" style={{ marginTop: "20px" }}>
              <p style={{ fontSize: "14px", fontWeight: "500", color: "#5E5E5E", marginBottom: "15px" }}>
                Share this chat with others using the link below:
              </p>
              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <input
                  type="text"
                  value={shareInput}
                  readOnly
                  style={{
                    flex: 1,
                    padding: "10px",
                    border: "1px solid #ddd",
                    borderRadius: "5px",
                    fontSize: "14px",
                    backgroundColor: "#f5f5f5",
                    cursor: "default"
                  }}
                  placeholder="Enter share link"
                />
                <button
                  onClick={handleCopyShare}
                  style={{
                    padding: "10px 15px",
                    backgroundColor: "#535353",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: "500"
                  }}
                >
                  Copy
                </button>
              </div>
            </div>
            <div className="popup-footer">
              <button
                className="understood-btn"
                onClick={handleShareClose}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {isLoader || isLoaderApi || cardLoading ? <Loader /> : ""}
    </div>
  );
}
