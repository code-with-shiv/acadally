"use client";
import React, { useEffect, useState } from "react";
import Sidebar from "../../components/studentcomponent/Sidebar";
import "../../../../public/style/student.css";
import ResourceList from "../../components/studentcomponent/ResourceList";
import axiosInstance from "../../auth";
import { useRouter, useSearchParams } from "next/navigation";
import Loader from "../../components/studentcomponent/Loader";
import Gem from "../../../../public/images/studentimg/Gems.svg";
import CoinFrame from "../../../../public/images/studentimg/CoinFrame.svg";
import Image from "next/image";
import quizard_full from "../../../../public/images/studentimg/quizard_full.svg";
import gogetter_full from "../../../../public/images/studentimg/gogetter_full.svg";
import mastermarvel_full from "../../../../public/images/studentimg/mastermarvel_full.svg";
import ninja_full from "../../../../public/images/studentimg/ninja_full.svg";
import rockstar_full from "../../../../public/images/studentimg/rockstar_full.svg";
import ErrorPopup from "../../components/studentcomponent/modal/ErrorPopup";
import { reportIssueApi } from "../../components/studentcomponent/studentapi/reportIssueApi";
import BuyGems from "../../components/studentcomponent/modal/BuyGems";
import ChatBotOpen from "../../components/studentcomponent/modal/ChatBotOpen";
import ChatBotScreen from "../../components/studentcomponent/modal/ChatBotScreen";
import { getStudentAllyIcon } from '../../components/studentcomponent/studentapi/studentapis';
import { createPortal } from "react-dom";
export default function ProgressChpt() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [increase, setIncrease] = useState(false);
  const [decrease, setDecrease] = useState(false);
  const [activeTab, setActiveTab] = useState("");
  const [recallUserApi, setRecallUserApi] = useState(0);
  const [recallResource, setRecallResource] = useState(0);
  const [studentId, setStudentid] = useState(0);
  const [reCall, setReCall] = useState(0);
  const [coin, setCoin] = useState(false);
  const [gems, setGems] = useState(false);
  const [shouldFetchBalance, setShouldFetchBalance] = useState(false);
  const [balanceData, setBalanceData] = useState(null);
  const [balanceLoading, setBalanceLoading] = useState(false);
  const [balanceError, setBalanceError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [increaseGems, setIncreaseGems] = useState(false);
  const [decreaseGems, setDecreaseGems] = useState(false);
  const [reCallCoins, setReCallCoins] = useState(1);
  const [courseId, setCourseId] = useState(0);
  const [chapterId, setChapterId] = useState(0);
  const [topicId, settTopicId] = useState(0);
  const [isPopupOpenBuy, setIsPopupOpenBuy] = useState(false);
  const [buyMoreGems, setBuyMoreGems] = useState(0);
  const [buyStatus, setBuyStatus] = useState(true);
  const [remainingCoinsStatus, setRemainingCoinsStatus] = useState(0);
  const [balanceDataFetch, setBalanceDataFetch] = useState(0);
  const [gemCount, setGemCount] = useState(1);
  const [callBuyHome, setCallBuyHome] = useState(false);
  const [key, setKey] = useState(0);
  const [isLoader, setIsLoader] = useState(false);
  const [visibleBadges, setVisibleBadges] = useState([]);
  const [userName, setUserName] = useState("");
  const [topicName, setTopicName] = useState(0);
  const [badgesData, setBadgesData] = useState([]);
  const [chapterStatus, setChapterStatus] = useState(0);
  const chapterIdparam = searchParams.get("chapterid");
  const courseIdparam = searchParams.get("courseid");
  const sectionIdparam = searchParams.get("sectionid");
  const homeparam = searchParams.get("home");
  const topicnameparam = searchParams.get("topicname");
  const chapternameparam = searchParams.get("chaptername");
  const topicIdparam = searchParams.get("topicid");
  const schoolidparam = searchParams.get("schoolid");
  const subjectnameparam = searchParams.get("subjectname");
  const [resourceValue, setResourceValue] = useState(0);
  const resourceValueparam = searchParams.get("resourceValue");
  const pagestatusparam = searchParams.get("pagestatus");
  const lu_idparam = searchParams.get("lu_id");
  const luIdListParam = searchParams.get("lu_list");
  const [luId, setsetluId] = useState(0);
  const [luIdList, setsetluIdList] = useState("");
  const [pageStatus, setPageStatus] = useState("");

  const [sectionId, setSectionId] = useState(0);
  const [chapterName, setChapterName] = useState("");
  const [home, setHome] = useState(0);
  // Add this near your other state declarations
  const [resourceData, setResourceData] = useState(null);
  const [subjectName, setSubjectName] = useState("");
  const [schoolId, setSchoolId] = useState(0);
  const [userData, setUserData] = useState([]);

  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoaderApi, setIsLoaderApi] = useState(false);


  useEffect(() => {
    // Set state based on query parameters
    chapterIdparam ? setChapterId(chapterIdparam) : 0;
    courseIdparam ? setCourseId(courseIdparam) : 0;
    sectionIdparam ? setSectionId(sectionIdparam) : 0;
    homeparam ? setHome(homeparam) : 1;
    topicnameparam ? setTopicName(topicnameparam) : "";
    topicIdparam ? settTopicId(topicIdparam) : 0;
    chapternameparam ? setChapterName(chapternameparam) : 0;
    subjectnameparam ? setSubjectName(subjectnameparam) : "";
    schoolidparam ? setSchoolId(schoolidparam) : 0;
    resourceValueparam ? setResourceValue(resourceValueparam) : 0;
    pagestatusparam ? setPageStatus(pagestatusparam) : "";
    lu_idparam ? setsetluId(lu_idparam) : "";
    luIdListParam ? setsetluIdList(luIdListParam) : "";
  }, [
    luIdListParam,
    chapterIdparam,
    courseIdparam,
    sectionIdparam,
    homeparam,
    topicnameparam,
    topicIdparam,
    chapternameparam,
    schoolidparam,
    subjectnameparam,
    resourceValueparam,
    pagestatusparam,
    lu_idparam,
  ]);

  const [aiOpen, setAiOpen] = useState(false);

  const [allyIconUpdateTrigger, setAllyIconUpdateTrigger] = useState(0);
  const [chatIconUrl, setChatIconUrl] = useState(null);
  const fetchAllyIcon = async () => {
    try {
      const iconData = await getStudentAllyIcon();

      if (iconData?.status?.toLowerCase() === 'success' && iconData?.data) {
        setChatIconUrl(iconData.data); // Set the URL from the data field
      }


    } catch (error) {
      console.error("Failed to fetch ally icon:", error);
    }
  };


  useEffect(() => {
    fetchAllyIcon();
  }, [allyIconUpdateTrigger]); // Runs when userData changes


  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const showApiError = (apiUrl, error, requestData = null) => {
    console.log(error);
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

  const handleReportIssue = async (errorMessage) => {
    setIsLoaderApi(true);
    try {
      await reportIssueApi({
        studentData: studentId,
        reportedQuestionId: "001",
        popupType: "001",
        reviewChapterName: chapterName,
        reviewTopicName: topicName,
        reviewSubjectName: subjectName,
        description: errorMessage,
      });

      setShowErrorPopup(false);
      router.push("/student");
    } catch (error) {
      console.error("Error submitting the issue:", error);
    } finally {
      setIsLoaderApi(false);
    }
  };

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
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
  }, [recallResource]);
  useEffect(() => {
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
  }, [shouldFetchBalance]);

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
        showApiError(`studentapis/get_balance`, error);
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

      // Example usage:
      const gemCost = 50; // Cost of 1 gem in coins
      const studentBalance = balanceDataFetch; // Example student balance
      const moreGems = calculateMoreGems(gemCost, studentBalance, totalCount);
      setBuyMoreGems(moreGems);
    }
  };

  const handleBuyGemsFromCoins = async () => {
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
      setIsPopupOpenBuy(false);
      setCallBuyHome(false);
      setGemCount(1);
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains("popup-overlay")) {
      setIsPopupOpenBuy(false);
      setCallBuyHome(false);
      setGemCount(1);
    }
  };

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
        showApiError(`studentapis/badge_flag`, err);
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
      showApiError(`/studentapis/badge_flag_seen`, error, {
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

  // Add this useEffect
  useEffect(() => {
    const fetchResources = async () => {
      setIsLoader(true);
      try {
        const response = await axiosInstance.get(
          `/studentapis/get_resource?course_id=${courseId}&chapter_id=${chapterId}&section_id=${sectionId}&topic_id=${topicId}${luId ? `&lu_id=${luId}` : ""
          }`
        );
        if (response.status == 200) {
          setResourceData(response.data);
        }
      } catch (error) {
        showApiError(
          `/studentapis/get_resource?course_id=${courseId}&chapter_id=${chapterId}&section_id=${sectionId}&topic_id=${topicId}${luId ? `&lu_id=${luId}` : ""
          }`,
          error
        );
        console.error("Error fetching resources:", error);
      } finally {
        setIsLoader(false);
      }
    };

    // Only fetch if we have all required IDs
    if (courseId && chapterId && sectionId && topicId) {
      fetchResources();
    }
  }, [courseId, chapterId, sectionId, topicId, recallResource, luId]); // Dependencies array

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedFirstTime = localStorage.getItem("firstTime"); // Store the result as a boolean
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
        className={`main-right-container ${isSidebarCollapsed ? "collapsed" : ""
          }`}
      >
        {resourceData?.status?.toLowerCase() == "success" ? (
          <ResourceList
            resourceData={resourceData}
            topicName={topicName}
            chapterId={chapterId}
            courseId={courseId}
            sectionId={sectionId}
            home={home}
            topicId={topicId}
            chapterName={chapterName}
            schoolId={schoolId}
            subjectName={subjectName}
            balanceData={balanceData}
            setCallBuyHome={setCallBuyHome}
            handleBuyGem={handleBuyGem}
            resourceValue={resourceValue}
            pageStatus={pageStatus}
            setReCall={setReCall}
            studentId={studentId}
            setRecallResource={setRecallResource}
            luId={luId}
            luIdList={luIdList}
          />
        ) : (
          <Loader />
        )}
        {showErrorPopup && (
          <ErrorPopup
            message={errorMessage}
            onClose={() => setShowErrorPopup(false)}
            onReportIssue={handleReportIssue}
            loading={isLoaderApi}
          />
        )}
        {/* {(isPopupOpenBuy || callBuyHome) && (
          <div className="popup-overlay" onClick={handleOverlayClick}>
            <div className="popup-box">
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
        )} */}
        <BuyGems
          isOpen={isPopupOpenBuy}
          handleOverlayClick={handleOverlayClick}
          gemCount={gemCount}
          handleGemChange={handleGemChange}
          buyStatus={buyStatus}
          buyMoreGems={buyMoreGems}
          remainingCoinsStatus={remainingCoinsStatus}
          setGemCount={setGemCount}
          handleBuyGemsFromCoins={handleBuyGemsFromCoins}
        />


        {/* 
<ChatBotOpen
        aiOpen={aiOpen}
        onClick={() => setAiOpen(true)}
        // title="Chat with AI Assistant"
        ariaLabel="Toggle AI chat"
        chatIconUrl={chatIconUrl}
      />

      <ChatBotScreen isOpen={aiOpen} onToggle={() => setAiOpen(!aiOpen)} chatIconUrl={chatIconUrl} onAllyIconUpdate={() => setAllyIconUpdateTrigger(prev => prev + 1)}/> */}

        {visibleBadges.map((badge, index) => (
          createPortal(<div style={{ zIndex: 10000 }} className="modal-overlay" key={index}>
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
                          ? `Superb! You are proficient in ${badge.chapter_name}.`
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
          </div>, document.body)
        ))}
      </div>
    </div>
  );
}
