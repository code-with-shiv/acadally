"use client";
import "../../../../public/style/student.css";
import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";

import TopSvg from "../../../../public/images/studentimg/top-svg.svg";
import BtmSvg from "../../../../public/images/studentimg/btm-svg.svg";
import ReadinessPink from "../../../../public/images/studentimg/ReadinessPink.svg";
import Coin from "../../../../public/images/studentimg/Coin.svg";
import Gems from "../../../../public/images/studentimg/Gems.svg";
import ReadinessBlue from "../../../../public/images/studentimg/ReadinessBlue.svg";
import PlantPopup from "../../../../public/images/studentimg/PlantPopup.svg";
import TreePopup from "../../../../public/images/studentimg/TreePopup.svg";
import JinnyLamp from "../../../../public/images/studentimg/JinnyLamp.svg";
import Oops from "../../../../public/images/studentimg/oops.svg";
import PEillustration from "../../../../public/images/studentimg/PEillustration.svg";
import ReviewAccuracy from "../../../../public/images/studentimg/reviewAccuracy.svg";
import { useRouter } from "next/navigation";
import popupImg from "../../../../public/images/studentimg/CoinSparc.svg";
import Loader from "../../components/studentcomponent/Loader";
import axiosInstance from "../../auth";
// import JinnyLampbgImg from "../../../../public/images/studentimg/JinnyLampbgImg.svg";
import TooltipLock from "../../../../public/images/studentimg/TooltipLock.svg";
import Resourcebox from "../../../../public/images/studentimg/resourcebox.svg";
import FreeTrialHomebanner from "../../../../public/images/studentimg/FreeTrialHomebanner.svg";
import FreetrialOFF from "../../../../public/images/studentimg/freetrialOFF.svg";
import FreetrialON from "../../../../public/images/studentimg/freetrialON.svg";
import SubscriptionEnded from "../../../../public/images/studentimg/subscriptionEnded.svg";
// import SubscriptionSuccessPopup from "../../components/studentcomponent/modal/SubscriptionSuccessPopup";
import { useSubscriptionPayment } from "../../components/studentcomponent/studentapi/useSubscriptionPayment";
import ErrorPopup from "../../components/studentcomponent/modal/ErrorPopup";
import { reportIssueApi } from "../../components/studentcomponent/studentapi/reportIssueApi";
import moengage from "@moengage/web-sdk";
// import ChatBotOpen from "../../components/studentcomponent/modal/ChatBotOpen";
// import ChatBotScreen from "../../components/studentcomponent/modal/ChatBotScreen";
// import { getStudentAllyIcon } from '../../components/studentcomponent/studentapi/studentapis';
// import AcadallyProPopup from "../../components/studentcomponent/modal/AcadallyProPopup";
// import { useVasSubscriptionPay } from "../../components/studentcomponent/studentapi/useVasSubscriptionPay";
// import ResourceSuccessPopupVas from "../../components/studentcomponent/modal/ResourceSuccessVas";

import SubscriptionPopup from "../../components/studentcomponent/modal/SubscriptionPopup";
import SubscriptionSuccessPopup from "../../components/studentcomponent/modal/SubscriptionSuccessPopup";
import ChatBotOpen from "../../components/studentcomponent/modal/ChatBotOpen";
import ChatBotScreen from "../../components/studentcomponent/modal/ChatBotScreen";
import { getStudentAllyIcon } from "../../components/studentcomponent/studentapi/studentapis";
import AcadallyProPopup from "../../components/studentcomponent/modal/AcadallyProPopup";
import { useVasSubscriptionPay } from "../../components/studentcomponent/studentapi/useVasSubscriptionPay";
import ResourceSuccessPopupVas from "../../components/studentcomponent/modal/ResourceSuccessVas";
import UpgradePlanPopup from "../../components/studentcomponent/modal/UpgradeSubscriptionPopup";
import { useUpgradeSubscription } from "../../components/studentcomponent/studentapi/useUpgradeSubscription";
import { createPortal } from "react-dom";

const HomeAssignedChapter = ({
  chapterData,
  balanceData,
  userLoginData,
  setReCall,
  setLoginCall,
  loginCall,
  setCallBuyHome,
  newChapterId,
  userName,
  chapterStatus,
  handleBuyGem,
  reCallCard,
  freeTrialBtc1,
  freeTrialBtc,
  studentId,
  setFreeTrialBtc,
  setFreeTrialBtc1,
}) => {
  const router = useRouter();
  const [isLoader, setIsLoader] = useState(false);
  const [chapterName, setChapterName] = useState("");
  const [heading, setHeading] = useState("");
  const [subHeading, setSubHeading] = useState("");
  const [requiredgem, setRequiredgem] = useState("");
  const [rewardawarded, setRewardawarded] = useState(0);
  const [popType, setPopType] = useState("");
  const [chapterId, setChapterId] = useState(0);
  const [courseId, setCourseId] = useState(0);
  const [sectionId, setSectionId] = useState(0);
  const [topicId, setTopicId] = useState(0);
  const [testUrl, setTestUrl] = useState("");
  const [schoolId, setschoolId] = useState(0);
  const [reviewPopShow, setReviewPopShow] = useState(false);
  const [noOfCorrect, setNoOfCorrect] = useState(0);
  const [totalQuestion, setTotalQuestion] = useState(0);
  const [percentage, setPercentage] = useState(0);
  const [reviewPopClaimShow, setReviewPopClaimShow] = useState(false);
  const [oopspopShow, setOopspopShow] = useState(false);
  const [startGems, setStartGems] = useState(0);
  const [reviewChapterName, setReviewChapterName] = useState("");
  const [reviewTopicName, setReviewTopicName] = useState("");
  const [reviewSubjectName, setReviewSubjectName] = useState("");
  const [isBoosterPopupOpen, setIsBoosterPopupOpen] = useState(false);
  const [visibleTooltipId, setVisibleTooltipId] = useState(null);

  const tooltipRef = useRef(null);
  const buttonRef = useRef(null);
  const [trialCountdown, setTrialCountdown] = useState("");
  const [showCountdown, setShowCountdown] = useState(false);

  const [selectedPlan, setSelectedPlan] = useState("yearly");

  const [isBoostersectionId, setIsBoostersectionId] = useState(0);
  const [isBoostercourseId, setIsBoostercourseId] = useState(0);
  const [isBoosterchapterId, setIsBoosterchapterId] = useState(0);
  const [isBoostertopicId, setIsBoostertopicId] = useState(0);
  const [isBoosterlu_ids, setIsBoosterlu_ids] = useState([]);
  const [isBoostersubjectName, setIsBoostersubjectName] = useState("");
  const [isBoosterchapterName, setIsBoosterchapterName] = useState("");
  const [isBoosterheading, setIsBoosterheading] = useState("");
  const [isBoosterVersion, setIsBoosterVersion] = useState(0);

  const [showPopup, setShowPopup] = useState({
    Readiness: false,
    // Quest: false,
    // Milestone: false,
    magicLamp: false,
    OopsPopUp: false,
    readinessblue: false,
    plant: false,
    tree: false,
    welcome: false,
    discoveryCoins: false,
    discoveryGems: false,
    welcomeback: false,
  });

  // Add refs for modal containers
  const modalRef = useRef(null);
  const reviewPopupRef = useRef(null);
  const oopsPopupRef = useRef(null);
  const boosterPopupRef = useRef(null);
  const reviewClaimPopupRef = useRef(null);
  const [planData, setPlanData] = useState(null);
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoaderApi, setIsLoaderApi] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [isSubscriptionsData, setIsSubscriptionsData] = useState([]);
  const [subscribeSuccessfulPopup, setSubscribeSuccessfulPopup] =
    useState(false);
  const [isSubscriptionsPopup, setIsSubscriptionsPopup] = useState(false);
  const [isSubscriptionEndedPopUp, setIsSubscriptionEndedPopUp] =
    useState(false);
  const [upgradePlanPopup, setUpgradePlanPopup] = useState(false);
  const [showUpgardePopup, setShowUpgradePopup] = useState(false);
  const [upgradeSuccessfulPopup, setUpgradeSuccessfulPopup] = useState(false);
  const [acadAllyProPopup, setAcadAllyProPopup] = useState(false);
  const [showPlanPopup, setShowPlanPopup] = useState(false);
  const [resourceSuccessPopUp, setResourceSuccessPopUp] = useState(false);
  const [allyIconUpdateTrigger, setAllyIconUpdateTrigger] = useState(0);
  const [userData, setUserData] = useState(null);
  const resourcesuccessPopupRef = useRef(null);
  const [reCallUserData, setReCallUserData] = useState(0);
  const [chatIconUrl, setChatIconUrl] = useState(null);

  useEffect(() => {
    // Only add if not already present
    if (!document.getElementById("razorpay-sdk")) {
      const script = document.createElement("script");
      script.id = "razorpay-sdk";
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const formatDate = (timestamp) => {
    if (!timestamp) return "-";
    return dayjs.unix(timestamp).format("DD MMM YYYY");
  };

  function calculateRemainingAmount(
    currentStart,
    currentEnd,
    discounted_price
  ) {
    const now = Math.floor(Date.now() / 1000); // current time in seconds

    if (now >= currentEnd) {
      return 0;
    }
    if (now <= currentStart) {
      return discounted_price;
    }

    const totalSeconds = currentEnd - currentStart;
    const remainingSeconds = currentEnd - now;
    const remainingAmount =
      (remainingSeconds / totalSeconds) * discounted_price;
    return Math.round(remainingAmount);
  }

  const { handlePayNowUpgrade, isApiLoaderUp } = useUpgradeSubscription({
    onSuccess: (plan) => {
      setPlanData(plan);
      setUpgradeSuccessfulPopup(true);
      setUpgradePlanPopup(false);
    },
    onError: (msg, endpoint, param = null) => {
      showApiError(endpoint, msg, param);
      console.error(endpoint, msg);
    },
    onUserUpdate: (user) => setReCallUserData((prev) => (prev === 1 ? 0 : 1)),
    getPlans: () => isSubscriptionsData?.data?.available_plans || [],
    getCurrentSubscriptionId: () =>
      isSubscriptionsData?.data?.current_plan?.subscription_id,
    getUserData: () => userData,
    onClosePopup: () => setUpgradePlanPopup(false),
  });

  const fetchAllyIcon = async () => {
    try {
      const iconData = await getStudentAllyIcon();
      if (iconData?.status?.toLowerCase() === "success" && iconData?.data) {
        setChatIconUrl(iconData.data); // Set the URL from the data field
      }
    } catch (error) {
      console.error("Failed to fetch ally icon:", error);
    }
  };

  useEffect(() => {
    fetchAllyIcon();
  }, [allyIconUpdateTrigger]); // Runs when userData changes

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        resourcesuccessPopupRef.current &&
        !resourcesuccessPopupRef.current.contains(event.target)
      ) {
        setResourceSuccessPopUp(false);
      }
    }
    if (resourceSuccessPopUp) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [resourceSuccessPopUp]);

  const { handlePayNow: handleVasPayNow, isApiLoader: isVasApiLoader } =
    useVasSubscriptionPay({
      onSuccess: () => {
        setAcadAllyProPopup(false);
        setShowUpgradePopup(false);
        // Handle success (e.g., show a success popup, refresh user data, etc.)
        setReCallUserData((prev) => (prev === 1 ? 0 : 1));
        setShowFlashcard(false);
        setResourceSuccessPopUp(true);
        setShowPlanPopup(false);
        setTimeout(() => {
          setResourceSuccessPopUp(false);
        }, 1000);
      },
      onError: (msg, endpoint, param) => {
        // showApiError(endpoint, msg, param);
      },
    });

  const showApiError = (apiUrl, error, requestData = null) => {
    let msg = `API Error: ${apiUrl}`;
    if (error?.response?.data?.message) {
      msg += `\nMessage: ${error.response.data.message}`;
    } else if (error?.message) {
      msg += `\nMessage: ${error.message}`;
    } else if (error) {
      msg += `\nResponse: ${error}`;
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
        reviewChapterName: newChapterId ? newChapterId : "001",
        reviewTopicName: "001",
        reviewSubjectName: "001",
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

  const { handlePayNow, isApiLoader } = useSubscriptionPayment({
    onSuccess: (plan) => {
      moengage.track_event("subscription_successful", {
        user_id: userData?.student_id || "",
        platform: "Web",
      });
      setPlanData(plan);

      setSubscribeSuccessfulPopup(true);
      setIsSubscriptionsPopup(false);
    },
    onError: (msg, endpoint, param = null) => {
      showApiError(endpoint, msg, param);
      console.error(endpoint, msg);
    },
    onUserUpdate: (user) => {
      setReCallUserData((prev) => (prev === 1 ? 0 : 1));
    },
    getPlans: () => isSubscriptionsData?.data?.available_plans || [],
  });

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
  };

  const handleTooltipToggle = (tooltipId) => {
    if (visibleTooltipId === tooltipId) {
      setVisibleTooltipId(null); // Close if already open
    } else {
      setVisibleTooltipId(tooltipId); // Open this specific tooltip
    }
  };
  useEffect(() => {
    // Only add if not already present
    if (!document.getElementById("razorpay-sdk")) {
      const script = document.createElement("script");
      script.id = "razorpay-sdk";
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  // startPaaLoader
  useEffect(() => {
    const storedReview = localStorage.getItem("review");
    if (storedReview) {
      setReviewPopClaimShow(true);
    }
  }, []);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const response = await axiosInstance.get("/studentapis/get_plans");

        setIsSubscriptionsData(response.data);
      } catch (error) {
        showApiError(`/studentapis/get_plans`, error);
        console.error("Error fetching plans:", error);
      }
    };

    fetchPlans();
  }, [reCallUserData]);

  useEffect(() => {
    const getUserData = () => {
      setIsLoader(true);
      try {
        const storedData = localStorage.getItem("userData");
        if (storedData) {
          const parsedData = JSON.parse(storedData);
          setUserData(parsedData);
        } else {
          setUserData([]); // fallback to empty object
        }
      } catch (error) {
        setUserData([]);
        console.error("Error loading user data:", error);
      } finally {
        setIsLoader(false);
      }
    };

    getUserData();
  }, [chapterData, reCallUserData]);

  const handleIconClick = async (
    popupType,
    heading,
    required_gem,
    reward_awarded,
    is_submit,
    schoolId,
    chapterId,
    sectionId,
    courseId,
    topicId = 0,
    no_of_correct,
    total_question,
    percentage,
    locked,
    start_gems,
    chapterName,
    subjectName,
    lu_ids,
    boosterVersion
  ) => {
    setReviewTopicName(heading);
    if (popupType == "Booster") {
      setIsBoosterPopupOpen(true);
      setIsBoostersectionId(sectionId);
      setIsBoostercourseId(courseId);
      setIsBoosterchapterId(chapterId);
      setIsBoostertopicId(topicId);
      setIsBoosterlu_ids(lu_ids);
      setIsBoostersubjectName(subjectName);
      setIsBoosterchapterName(chapterName);
      setIsBoosterheading(heading);
      setIsBoosterVersion(boosterVersion);
      return;
    }

    if (chapterId == -1 || locked) {
      return;
    }
    setStartGems(start_gems);
    setNoOfCorrect(no_of_correct);
    setTotalQuestion(total_question);
    let accuracy_num = percentage * 100;
    let accuracy_nums = parseFloat(accuracy_num.toFixed(2));
    setPercentage(accuracy_nums);
    localStorage.removeItem("reward_awarded");
    localStorage.setItem("reward_awarded", reward_awarded);
    setschoolId(schoolId);
    setChapterId(chapterId);
    setCourseId(courseId);
    setSectionId(sectionId);
    setTopicId(topicId);
    setChapterName(heading);
    setPopType(popupType);
    setRequiredgem(required_gem);
    setRewardawarded(reward_awarded);
    setReviewChapterName(chapterName);
    setReviewSubjectName(subjectName);
    let redirectUrl = `/student/testenvironment?schoolId=${schoolId}&&chapterId=${chapterId}&courseId=${courseId}&sectionId=${sectionId}&topicId=${topicId}&startGems=${start_gems}&popupType=${popupType}&home=1&status=${chapterStatus}&chapterName=${chapterName}&topic=${heading}&subject=${subjectName}`;
    setTestUrl(redirectUrl);

    if (popupType == "Readiness") {
      setHeading("Time to begin your learning adventure!");
      setSubHeading("Start this quiz to explore your chapter readiness.");
    } else if (popupType == "Quest") {
      setHeading("Discover the Explorer Within You!");
      setSubHeading("Start your quiz if you've studied this topic in class.");
    } else if (popupType == "Milestone") {
      setHeading("Ready to conquer your learning!");
      setSubHeading("Start this quiz to discover your understanding.");
    }

    let totalGems = balanceData?.data?.cur_gems || 0;

    try {
      const response = await axiosInstance.get(
        "/studentapis/fetch_user_detail"
      );
      if (response?.data?.status?.toLowerCase() == "success") {
        const user = response.data.data;
        // Store in localStorage if needed
        localStorage.setItem("userData", JSON.stringify(user));
        setUserData(user);

        if (
          user?.is_b2c === false ||
          (user?.is_valid_plan === true && user?.is_b2c === true)
        ) {
          if (is_submit === false && totalGems < start_gems) {
            setOopspopShow(true);
          }
          // if (is_submit == false) {
          //   setShowPopup({ ...showPopup, [popupType]: true });
          // } else
          else {
            if (is_submit == false) {
              setShowPopup({ ...showPopup, [popupType]: true });
            } else {
              setReviewPopShow(true);
            }
          }
        } else {
          if (is_submit === false) {
            if (user?.subscription_id == null) {
              setFreeTrialBtc1(true);
            } else {
              setIsSubscriptionEndedPopUp(true);
            }
          } else {
            setReviewPopShow(true);
          }
        }
      }
    } catch (err) {
      showApiError(`/studentapis/fetch_user_detail`, err);
      console.error("Error fetching user details:", err);
    }
  };

  const handleClosePopup = (popupType = null, nextPopupType = null) => {
    setShowPopup({
      Readiness: false,
    });
    if (popupType == "discoveryGems") {
      localStorage.removeItem("UserLoginvaluedata");
    }
    setShowPopup((prevState) => ({
      ...prevState,
      [popupType]: false,
      ...(nextPopupType ? { [nextPopupType]: true } : {}),
    }));
  };

  // boosterResponseIsLoader
  const handleBoosterRedirect = async () => {
    setIsLoader(true);
    try {
      const response = await axiosInstance.post("/test_generator/start_paa", {
        section_id: isBoostersectionId,
        course_id: isBoostercourseId,
        chapter_id: isBoosterchapterId,
        topic_id: isBoostertopicId,
        lu_ids: isBoosterlu_ids,
        subject_name: isBoostersubjectName,
        chapter_name: isBoosterchapterName,
        topic_name: isBoosterheading,
      });

      if (response?.data?.status?.toLowerCase() == "success") {
        localStorage.setItem("paa", JSON.stringify(response.data));
        router.push(`/student/booster?home=1&showstaticpopup=1`);
      }
    } catch (error) {
      setIsBoosterPopupOpen(false);
      setIsLoader(false);
      showApiError(`/test_generator/start_paa`, error, {
        section_id: isBoostersectionId,
        course_id: isBoostercourseId,
        chapter_id: isBoosterchapterId,
        topic_id: isBoostertopicId,
        lu_ids: isBoosterlu_ids,
        subject_name: isBoostersubjectName,
        chapter_name: isBoosterchapterName,
        topic_name: isBoosterheading,
      });
      console.error("Error starting PAA test:", error);
    }
  };

  const handleProgressRedirect = () => {
    let quiz_type =
      popType == "Quest"
        ? "PE"
        : popType == "Milestone"
        ? "CLT"
        : popType == "Readiness"
        ? "CRQ"
        : "";
    setIsLoader(true);
    router.push(
      `student/progresschapter?chapterid=${chapterId}&courseid=${courseId}&test_type=${quiz_type}`
    );
  };

  const handleReviewRedirect = () => {
    let quiz_type =
      popType == "Quest"
        ? "PE"
        : popType == "Milestone"
        ? "CLT"
        : popType == "Readiness"
        ? "CRQ"
        : "";
    setIsLoader(true);
    router.push(
      `/student/reviewmyattempt?school_id=${schoolId}&section_id=${sectionId}&course_id=${courseId}&test_type=${quiz_type}&chapter_id=${chapterId}&topic_id=${topicId}&home=1&status=${chapterStatus}&chapterName=${reviewChapterName}&topic=${reviewTopicName}&subject=${reviewSubjectName}`
    );
  };

  const handleQuestionRedirect = (status) => {
    if (status == 1) {
      setIsLoader(true);
      router.push(
        `/student/resourcelist?courseid=${courseId}&chapterid=${chapterId}&sectionid=${sectionId}&topicid=${topicId}&topicname=${heading}&chaptername=${chapterName}&subjectname=${reviewSubjectName}&schoolid=${schoolId}&pagestatus=homequest&home=3&resourceValue=1`
      );
    } else {
      const userid = localStorage.getItem("user_id");
      const key = `${userid}_${schoolId}_${chapterId}_${topicId}_${popType}`;
      localStorage.removeItem(`quizResponses_${key}`);
      setIsLoader(true);
      router.push(`${testUrl}`);
    }
  };

  const handleCloseClaimShow = () => {
    const storedReviewClaim = localStorage.getItem("review");

    if (storedReviewClaim) {
      localStorage.setItem("storedReviewclaim", storedReviewClaim);
      setReCall((prevState) => (prevState === 0 ? 1 : 0));
    }
    localStorage.removeItem("review");
    setReviewPopClaimShow(false);
  };
  let isTopSvg = true;

  useEffect(() => {
    const scrollToElement = (newChapterId) => {
      if (newChapterId == undefined || newChapterId == null) {
        return;
      }
      const targetElement = document.getElementById(String(newChapterId));
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        setTimeout(() => scrollToElement(newChapterId), 100); // Retry after 100ms
      }
    };
    if (newChapterId && newChapterId > 0) {
      scrollToElement(newChapterId);
    }
  }, [newChapterId]);

  useEffect(() => {
    const mainContent = document.querySelector(".mainContent");
    if (mainContent) {
      mainContent.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" }); // Fallback
    }
  }, [reCallCard]);

  useEffect(() => {
    if (
      userData &&
      userData?.is_b2c === true &&
      userData?.free === true &&
      userData?.start_on !== null
    ) {
      const trialPeriodSeconds = 14 * 24 * 60 * 60; // 14 days in seconds
      const startTimestamp = userData?.start_on * 1000; // convert to ms
      const endTimestamp = startTimestamp + trialPeriodSeconds * 1000;
      const updateCountdown = () => {
        const now = Date.now();
        const timeLeft = endTimestamp - now;
        const hoursLeft = timeLeft / (1000 * 60 * 60);

        if (hoursLeft > 24) {
          // More than 24 hours left, show days
          const daysLeft = Math.ceil(timeLeft / (1000 * 60 * 60 * 24));
          setTrialCountdown(`${daysLeft} Days Left`);
          setShowCountdown(false);
        } else if (timeLeft > 0) {
          // Less than 24 hours left, show hh:mm:ss
          const hours = Math.floor(timeLeft / (1000 * 60 * 60));
          const minutes = Math.floor(
            (timeLeft % (1000 * 60 * 60)) / (1000 * 60)
          );
          const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
          setTrialCountdown(
            `${hours.toString().padStart(2, "0")}:${minutes
              .toString()
              .padStart(2, "0")}:${seconds.toString().padStart(2, "0")} Left`
          );
          setShowCountdown(true);
        } else {
          setTrialCountdown("Trial Expired");
          setShowCountdown(false);
        }
      };

      updateCountdown();
      let interval = setInterval(updateCountdown, 1000);
      return () => clearInterval(interval);
    }
  }, [userData]);

  // Handle outside click for all popups
  useEffect(() => {
    function handleClickOutside(event) {
      if (isLoader) {
        return;
      }
      if (
        visibleTooltipId !== null &&
        tooltipRef.current &&
        !tooltipRef.current.contains(event.target) &&
        !buttonRef.current.contains(event.target)
      ) {
        setVisibleTooltipId(null);
      }
      // For regular popups (Readiness, Quest, Milestone, etc.)
      if (
        (showPopup.Readiness ||
          showPopup.Quest ||
          showPopup.Milestone ||
          showPopup.magicLamp ||
          showPopup.readinessblue ||
          showPopup.plant ||
          showPopup.tree) &&
        modalRef.current &&
        !modalRef.current.contains(event.target)
      ) {
        setShowPopup({
          Readiness: false,
          Quest: false,
          Milestone: false,
          magicLamp: false,
          readinessblue: false,
          plant: false,
          tree: false,
          welcome: false,
          discoveryCoins: false,
          discoveryGems: false,
          welcomeback: false,
        });
      }
      // For review popup
      if (
        reviewPopShow &&
        reviewPopupRef.current &&
        !reviewPopupRef.current.contains(event.target)
      ) {
        setReviewPopShow(false);
      }

      // For oops popup
      if (
        oopspopShow &&
        oopsPopupRef.current &&
        !oopsPopupRef.current.contains(event.target)
      ) {
        setOopspopShow(false);
      }

      // For booster popup
      if (
        isBoosterPopupOpen &&
        boosterPopupRef.current &&
        !boosterPopupRef.current.contains(event.target)
      ) {
        setIsBoosterPopupOpen(false);
      }

      // For review claim popup
      if (
        reviewPopClaimShow &&
        reviewClaimPopupRef.current &&
        !reviewClaimPopupRef.current.contains(event.target)
      ) {
        handleCloseClaimShow();
      }
    }

    // Add event listener
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      // Remove event listener on cleanup
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [
    showPopup,
    reviewPopShow,
    oopspopShow,
    isBoosterPopupOpen,
    reviewPopClaimShow,
    isLoader,
    visibleTooltipId,
  ]);

  const handleChapterRedirect = (
    chapterid,
    sectionid,
    courseid,
    chaptername,
    schoolid,
    subjectname
  ) => {
    setIsLoader(true);
    router.push(
      `/student/resources?chapterid=${chapterid}&sectionid=${sectionid}&courseid=${courseid}&chaptername=${chaptername}&home=1&schoolid=${schoolid}&subjectname=${subjectname}`
    );
  };

  return (
    <div className="mainContent">
      {/* Fixed Trial Banner */}
      {userData &&
        userData?.is_b2c == true &&
        userData?.free == true &&
        userData?.subscription_id == null && (
          <div className="fixed-trial-banner">
            <div className="trial-banner-container">
              <div className="trial-banner-left">
                <Image
                  src={FreeTrialHomebanner}
                  alt="Free Trial"
                  className="trial-banner-icon"
                />
                <div className="trial-text">
                  <h3>Free Trial Active</h3>
                  <p>Limited Content Available</p>
                </div>
              </div>
              <div className="trial-banner-right">
                {/* <p>14 Days Left</p> */}
                <p>{trialCountdown}</p>
                <button
                  className="cancel-btn"
                  onClick={() => {
                    // Find highest plan (assume yearly > half_yearly > quarterly)
                    const plans =
                      isSubscriptionsData?.data?.available_plans || [];
                    let highestPlan = "yearly";
                    if (plans.length) {
                      const order = { yearly: 3, half_yearly: 2, quarterly: 1 };
                      highestPlan =
                        plans
                          .slice()
                          .sort(
                            (a, b) =>
                              (order[b.name] || 0) - (order[a.name] || 0)
                          )[0]?.name || "yearly";
                    }
                    setSelectedPlan(highestPlan);
                    setIsSubscriptionsPopup(true);
                  }}
                  style={{ fontSize: "12px", width: "120px" }}
                >
                  Subscribe Now
                </button>
              </div>
            </div>
          </div>
        )}

      {chapterData && chapterData.data && chapterData.data.chapter_data ? (
        chapterData.data.chapter_data.map((chapter) => (
          <div key={chapter.chapter_id}>
            <div
              className="sticky"
              style={{
                top:
                  userData &&
                  userData?.is_b2c == true &&
                  userData?.free == true &&
                  userData?.subscription_id == null
                    ? "120px"
                    : undefined,
              }}
              id={chapter.chapter_id}
            >
              <div className="flex items-center p-3 bg-white rounded-lg shadow-[0_0_8px_0_rgba(0,0,0,0.12)]">
                <div className="hidden md:flex items-center mr-2.5 p-2 rounded-md bg-[rgba(255,138,0,0.1)]">
                  <Image
                    src={chapter.icon}
                    alt="Ongoing Maths"
                    className="w-6 h-6"
                    width={24}
                    height={24}
                  />
                </div>
                <div
                  className={`w-full flex flex-col sm:flex-row justify-between ${
                    userData?.is_b2c == true && chapter.chapter_id <= 0
                      ? "next-chapter-start"
                      : ""
                  }`}
                >
                  <div className="flex flex-col gap-0 justify-center">
                    <span className="font-extrabold text-base sm:text-lg text-[#535353]">
                      {userData?.is_b2c == true
                        ? chapter.chapter_id > 0
                          ? chapter.chapter_name
                          : "Start your next chapter"
                        : chapter.chapter_name}
                    </span>
                    {userData?.is_b2c == true ? (
                      <p className="text-xs font-bold text-[#949494]">{chapter.chapter_id > 0 ? null : null}</p>
                    ) : (
                      <p  className="text-xs font-bold text-[#949494]">
                        {chapter.chapter_id > 0
                          ? chapter.due_date
                          : chapter.chapter_dec}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex flex-col items-end gap-1">
                      {userData?.is_b2c === true ? (
                        chapter.status &&
                        chapter.status.toLowerCase() === "upcoming" && (
                          <button
                            className="b2cStart-btn"
                            onClick={() => {
                              router.push(
                                `/student/progress?courseid=${chapter.course_id}`
                              );
                            }}
                          >
                            Start Chapter
                          </button>
                        )
                      ) : (
                        // For non-B2C users, keep existing logic
                        <button
                          className={
                            chapter.status &&
                            chapter.status.toLowerCase() === "upcoming" &&
                            userData?.is_b2c === true
                              ? "bg-[#ff8a00] text-white border-none border-b-4 border-b-[#E68600] p-2 rounded-xs sm:rounded-md cursor-pointer w-full text-base font-bold no-underline"
                              : "bg-[#FF8A00] text-white font-bold text-xs px-4 py-1 rounded-xs sm:rounded-3xl no-underline inline-block border border-[#FF8A00]"
                          }
                          style={{
                            cursor:
                              chapter.status &&
                              chapter.status.toLowerCase() === "upcoming" &&
                              userData?.is_b2c === true
                                ? "pointer"
                                : "default",
                            width:
                              chapter.status &&
                              chapter.status.toLowerCase() === "upcoming" &&
                              userData?.is_b2c === true
                                ? "70%"
                                : undefined,
                          }}
                          onClick={() => {
                            // For B2C users, if status is upcoming, redirect to progress
                            if (
                              userData?.is_b2c === true &&
                              chapter.status &&
                              chapter.status.toLowerCase() === "upcoming"
                            ) {
                              router.push(
                                `/student/progress?courseid=${chapter.course_id}`
                              );
                            }
                          }}
                        >
                          {(() => {
                            const status = chapter.status
                              ? chapter.status.toLowerCase()
                              : "";
                            if (status === "completed") return "Previous";
                            if (status === "upcoming") return "Upcoming";
                            return "Ongoing";
                          })()}
                        </button>
                      )}
                      <div className=" flex items-center gap-2">
                        {chapter.chapter_id > 0 && (
                          <>
                            <p className="text-xs text-[#666666] flex items-center gap-1">
                              <span className="text-[#FF8A00] text-sm font-semibold">
                                {chapter.total_activity_completion}/
                                {chapter.total_activity}
                              </span>{" "}
                              Quizzes
                            </p>
                          </>
                        )}

                        {chapter.chapter_id > 0 && (
                          <div className="progress-bar-background">
                            <div
                              className="progress-bar-fill"
                              style={{
                                width: `${
                                  (chapter.total_activity_completion /
                                    chapter.total_activity) *
                                  100
                                }%`,
                              }}
                            ></div>
                          </div>
                        )}
                      </div>
                    </div>

                    {chapter.status.toLowerCase() !== "upcoming" && (
                      <button
                        className="resource-btn"
                        onClick={() =>
                          handleChapterRedirect(
                            chapter.chapter_id,
                            chapter.section_id,
                            chapter.course_id,
                            chapter.chapter_name,
                            chapter.school_id,
                            chapter.subject_name
                          )
                        }
                      >
                        <Image
                          src={Resourcebox}
                          className="w-10 h-10"
                          alt="Resource Icon"
                        />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {chapter.crq && chapter.crq.length > 0 && (
              <div className="stage">
                <div className={isTopSvg ? "stage-icon1" : "stage-icon2"}>
                  <div
                    style={{ fontSize: "12px", cursor: "pointer" }}
                    onClick={
                      chapter.chapter_id == -1
                        ? () =>
                            handleTooltipToggle(
                              `tooltip-readiness-${chapter.chapter_id}`
                            )
                        : null
                    }
                  >
                    <div
                      className="locktooltip-container-click"
                      style={{ marginRight: "5px" }}
                      ref={buttonRef}
                    >
                      <span
                        onClick={() =>
                          handleIconClick(
                            "Readiness",
                            chapter.chapter_name,
                            chapter.chapter_id == -1
                              ? -1
                              : chapter.crq[0].is_open,
                            chapter.chapter_id == -1
                              ? -1
                              : chapter.crq[0].reward_awarded,
                            chapter.crq[0].is_submit,
                            chapter.school_id,
                            chapter.chapter_id,
                            chapter.section_id,
                            chapter.course_id,
                            0,
                            chapter.crq[0].no_of_correct,
                            chapter.crq[0].total_question,
                            chapter.crq[0].percentage,
                            chapter.crq_locked,
                            chapter.crq[0].required_gem,
                            chapter.chapter_name,
                            chapter.subject_name,
                            [],
                            0
                          )
                        }
                        id={`${chapter.chapter_id}1`}
                      >
                        <Image
                          src={chapter.crq[0].icon}
                          width={70}
                          height={70}
                          alt="Image"
                          className="progress-icon responsive-img2"
                        />
                      </span>

                      {visibleTooltipId ===
                        `tooltip-readiness-${chapter.chapter_id}` && (
                        <div
                          className={
                            isTopSvg
                              ? "locktooltip-click1"
                              : "locktooltip-click2"
                          }
                          ref={tooltipRef}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "flex-start",
                              flexDirection: "row",
                              gap: "5px",
                            }}
                          >
                            <Image
                              src={TooltipLock}
                              alt="Issue"
                              width={50}
                              height={50}
                            />
                            <div className="locktooltip-content">
                              <h5>Readiness</h5>
                              <p>Stay tuned! This quiz will unlock soon.</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <p>{chapter.crq[0].module_name}</p>{" "}
                </div>
                <Image
                  src={isTopSvg ? TopSvg : BtmSvg}
                  alt="Top svg"
                  className="progress-show responsive-svg"
                  priority
                />
                {(isTopSvg = !isTopSvg)}{" "}
              </div>
            )}
            {chapter?.topics?.map((topic, index) => {
              return (
                <div
                  key={index}
                  className="std-progress"
                  style={{
                    position: "relative",
                    top: index === 0 ? "0px" : "-20px",
                  }}
                >
                  <div className="flex items-center justify-center my-5 w-full">
                    <div className="flex-1 h-0.5 bg-[#D1D1D1]"></div>
                    <div className="inline-block py-2 px-5 bg-white border-2 border-[#D1D1D1] rounded-3xl shadow-[0_0_8px_rgba(0,0,0,0.1)] font-bold text-[#383838] w-[400px] truncate text-center">{topic.name}</div>
                    <div className="flex-1 h-1 bg-[#D1D1D1]"></div>
                  </div>

                  {topic.activity &&
                    (Array.isArray(topic.activity)
                      ? topic.activity // If it's an array, use it as-is
                      : [topic.activity]
                    ) // If it's a single object, wrap it in an array
                      .map((activity, index) => {
                        const currentSvg = isTopSvg ? TopSvg : BtmSvg;
                        const currentPath = isTopSvg
                          ? "stage-icon1"
                          : "stage-icon2"; // Toggle icon path based on topic index
                        isTopSvg = !isTopSvg; // Toggle image for the next activity
                        return (
                          <div
                            key={index}
                            className="stage"
                            style={{ top: index === 0 ? "0px" : "-40px" }}
                          >
                            <div className={currentPath}>
                              <div
                                style={{ fontSize: "12px", cursor: "pointer" }}
                                onClick={
                                  chapter.chapter_id == -1
                                    ? () =>
                                        handleTooltipToggle(
                                          `tooltip-activity-${topic.id}-${index}`
                                        )
                                    : null
                                }
                              >
                                <div
                                  className="locktooltip-container-click"
                                  style={{ marginRight: "5px" }}
                                  ref={buttonRef}
                                >
                                  <span
                                    onClick={() =>
                                      handleIconClick(
                                        // "Quest",
                                        activity.module_name,
                                        topic.name,
                                        chapter.chapter_id === -1
                                          ? -1
                                          : activity.is_topic_open,
                                        chapter.chapter_id === -1
                                          ? -1
                                          : activity.reward_awarded,
                                        activity.is_topic_submit,
                                        chapter.school_id,
                                        chapter.chapter_id,
                                        chapter.section_id,
                                        chapter.course_id,
                                        topic.id,
                                        activity.no_of_correct,
                                        activity.total_question,
                                        activity.percentage,
                                        false,
                                        activity.required_gem,
                                        chapter.chapter_name,
                                        chapter.subject_name,
                                        activity?.lu_ids
                                          ? activity?.lu_ids
                                          : [],
                                        activity?.version
                                          ? activity?.version
                                          : 0
                                      )
                                    }
                                    id={
                                      activity.module_name == "Quest"
                                        ? `${topic.id}1`
                                        : `${topic.id}0`
                                    }
                                  >
                                    {activity.module_name == "Quest" ? (
                                      <Image
                                        src={activity.icon}
                                        width={70}
                                        height={70}
                                        className="progress-icon responsive-img2"
                                        alt="Image"
                                      />
                                    ) : (
                                      <Image
                                        src={activity.icon}
                                        width={200}
                                        height={70}
                                        className="progress-icon responsive-img3"
                                        alt="Image"
                                      />
                                    )}
                                  </span>

                                  {visibleTooltipId ===
                                    `tooltip-activity-${topic.id}-${index}` && (
                                    <div
                                      className={
                                        currentPath == "stage-icon1"
                                          ? "locktooltip-click1"
                                          : "locktooltip-click2"
                                      }
                                      ref={tooltipRef}
                                    >
                                      <div
                                        style={{
                                          display: "flex",
                                          alignItems: "flex-start",
                                          flexDirection: "row",
                                          gap: "5px",
                                        }}
                                      >
                                        <Image
                                          src={TooltipLock}
                                          alt="Issue"
                                          width={50}
                                          height={50}
                                        />
                                        <div className="locktooltip-content">
                                          <h5>Quest</h5>
                                          <p>
                                            Stay tuned! This quiz will unlock
                                            soon.
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </div>
                              <p>
                                {activity.module_name == "Quest"
                                  ? activity.module_name
                                  : null}
                              </p>
                            </div>
                            <Image
                              src={currentSvg}
                              className="progress-show responsive-svg"
                              alt="Image"
                            />
                          </div>
                        );
                      })}
                </div>
              );
            })}

            {chapter.clt && chapter.clt.length > 0 && (
              <>
                <div className="topic-name-container">
                  <div className="topicline"></div>
                  <div className="topic-name-box">Milestone</div>
                  <div className="topicline"></div>
                </div>
                <div className="stage">
                  <div className={isTopSvg ? "stage-icon1" : "stage-icon2"}>
                    <div
                      style={{ fontSize: "12px", cursor: "pointer" }}
                      onClick={
                        chapter.chapter_id == -1
                          ? () =>
                              handleTooltipToggle(
                                `tooltip-milestone-${chapter.chapter_id}`
                              )
                          : null
                      }
                    >
                      <div
                        className="locktooltip-container-click"
                        style={{ marginRight: "5px" }}
                        ref={buttonRef}
                      >
                        <span
                          onClick={() =>
                            handleIconClick(
                              "Milestone",
                              chapter.chapter_name,
                              chapter.chapter_id == -1
                                ? -1
                                : chapter.clt[0].is_clt_open,
                              chapter.chapter_id == -1
                                ? -1
                                : chapter.clt[0].reward_awarded,
                              chapter.clt[0].is_clt_submit,
                              chapter.school_id,
                              chapter.chapter_id,
                              chapter.section_id,
                              chapter.course_id,
                              0,
                              chapter.clt[0].no_of_correct,
                              chapter.clt[0].total_question,
                              chapter.clt[0].percentage,
                              chapter.clt_locked,
                              chapter.clt[0].required_gem,
                              chapter.chapter_name,
                              chapter.subject_name,
                              [],
                              0
                            )
                          }
                          id={`${chapter.chapter_id}0`}
                        >
                          <Image
                            src={chapter.clt[0].icon}
                            width={70}
                            height={70}
                            alt="Image"
                            className="progress-icon responsive-img2"
                          />
                        </span>

                        {visibleTooltipId ===
                          `tooltip-milestone-${chapter.chapter_id}` && (
                          <div
                            className={
                              isTopSvg
                                ? "locktooltip-click1"
                                : "locktooltip-click2"
                            }
                            ref={tooltipRef}
                          >
                            <div
                              style={{
                                display: "flex",
                                alignItems: "flex-start",
                                flexDirection: "row",
                                gap: "5px",
                              }}
                            >
                              <Image
                                src={TooltipLock}
                                alt="Issue"
                                width={50}
                                height={50}
                              />
                              <div className="locktooltip-content">
                                <h5>Milestone</h5>
                                <p>Stay tuned! This quiz will unlock soon.</p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <p>Milestone</p>
                  </div>
                  <Image
                    src={isTopSvg ? TopSvg : BtmSvg}
                    alt="Bottom Svg"
                    className="progress-show responsive-svg"
                    priority
                  />
                  {(isTopSvg = !isTopSvg)}
                </div>
              </>
            )}
          </div>
        ))
      ) : (
        <Loader />
      )}
      {(showPopup.Readiness || showPopup.Milestone || showPopup.Quest) &&
        createPortal(
          <div className="fixed top-0 left-0 w-full h-full bg-black/50 backdrop-blur-sm flex justify-center items-center z-[10000] text-center" >
            <div 
              className="absolute sm:relative bottom-0 sm:bottom-auto bg-white p-4 rounded-lg sm:max-w-[500px] w-full max-h-[90vh] overflow-y-auto shadow-[0_4px_8px_rgba(0,0,0,0.2)]"
              ref={modalRef}
            >
              <ReadinessPopupBox
                handleClosePopup={handleClosePopup}
                heading={heading}
                subHeading={subHeading}
                chapterName={chapterName}
                popType={popType}
                requiredgem={requiredgem}
                rewardawarded={rewardawarded}
                testUrl={testUrl}
                startGems={startGems}
                handleQuestionRedirect={handleQuestionRedirect}
              />
            </div>
          </div>,
          document.body
        )}
      {oopspopShow &&
        createPortal(
          <div style={{ zIndex: 10000 }} className="popup-overlay">
            <div className="popup-box oops-popup" ref={oopsPopupRef}>
              <OopsPopUp
                handleBuyGem={handleBuyGem}
                setOopspopShow={setOopspopShow}
                setCallBuyHome={setCallBuyHome}
              />
            </div>
          </div>,
          document.body
        )}
      {showPopup.magicLamp &&
        createPortal(
          <div style={{ zIndex: 10000 }} className="popup-overlay">
            <div
              className="popup-box"
              ref={modalRef}
              style={{ background: "#FDF4DB" }}
            >
              <MagicLampPopupBox handleClosePopup={handleClosePopup} />
            </div>
          </div>,
          document.body
        )}
      {showPopup.readinessblue &&
        createPortal(
          <div style={{ zIndex: 10000 }} className="popup-overlay">
            <div className="popup-box" ref={modalRef}>
              <ReadinessBluePopupBox handleClosePopup={handleClosePopup} />
            </div>
          </div>,
          document.body
        )}
      {showPopup.plant &&
        createPortal(
          <div style={{ zIndex: 10000 }} className="popup-overlay">
            <div className="popup-box" ref={modalRef}>
              <PlantPopupBox handleClosePopup={handleClosePopup} />
            </div>
          </div>,
          document.body
        )}
      {showPopup.tree &&
        createPortal(
          <div style={{ zIndex: 10000 }} className="popup-overlay">
            <div className="popup-box" ref={modalRef}>
              <TreePopupBox handleClosePopup={handleClosePopup} />
            </div>
          </div>,
          document.body
        )}
      {reviewPopClaimShow &&
        createPortal(
          <div style={{ zIndex: 10000 }} className="modal-overlay">
            <div className="std-modal-content">
              <div className="modal-body">
                <h2>Congratulations!</h2>
                <Image src={popupImg} alt="Badge Popup" className="popup-img" />
                <h3 className="modal-badge-title">
                  <span>
                    <Image
                      src={Coin}
                      alt="Discovery Coins"
                      width={25}
                      height={25}
                    />
                    +{localStorage.getItem("review")}
                  </span>
                </h3>
                <p className="modal-badge-description">
                  You have earned {localStorage.getItem("review")} discovery
                  coins for reviewing your attempt.
                </p>
                <button className="claim-btn" onClick={handleCloseClaimShow}>
                  Claim
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
      {reviewPopShow &&
        createPortal(
          <div 
            className="fixed top-0 left-0 w-full h-full bg-black/50 backdrop-blur-sm flex justify-center items-center z-[10000] text-center"
          >
            <div
              className="absolute sm:relative bottom-0 sm:bottom-auto bg-white p-4 rounded-lg sm:max-w-[500px] w-full max-h-[90vh] overflow-y-auto shadow-[0_4px_8px_rgba(0,0,0,0.2)]"
              ref={reviewPopupRef}
            >
              <div
                className="flex justify-between items-center mb-5 relative"
              >
                <div className="flex flex-col items-start text-left">
                  <h2 className="text-lg font-bold text-[#5E5E5E] m-0">
                    {popType}
                  </h2>
                  <span className="text-sm font-bold text-[#FF8A00]">{chapterName}</span>
                </div>

                <button
                  className="relative right-0 bg-[#D1D1D1] text-sm cursor-pointer p-2 border border-[#949494] border-b-4 rounded-md flex justify-center items-center"               
                  onClick={() => setReviewPopShow(false)}
                >
                  <RxCross2 />
                </button>
              </div>
              <div className="flex justify-center items-center mb-4">
                <Image
                  src={PEillustration}
                  alt="Readiness Pink"
                  className="progress-popup-icon"
                  width={230}
                  height={200}
                />
              </div>
              <div className="popup-content" style={{ marginTop: "0px" }}>
                <h3>Hey Explorer!</h3>
                <p>You have already attempted this quiz.</p>
              </div>
              <div className="accuracy-card">
                <div className="accuracy-info">
                  <div className="progress-p-icon previous-icon">
                    <Image
                      src={ReviewAccuracy}
                      alt="Accuracy"
                      width={30}
                      height={30}
                    />
                  </div>
                  <div className="std-accuracy-text">
                    <span className="title" style={{ color: "#666666" }}>
                      Accuracy
                    </span>
                    <span
                      className="subtitle"
                      style={{ color: "#9A9A9A", fontWeight: "700" }}
                    >
                      {noOfCorrect}/{totalQuestion} Correct
                    </span>
                  </div>
                </div>
                <div className="accuracy-percentage">{percentage}%</div>
              </div>
              <div className="popup-footer">
                <button
                  onClick={() => {
                    handleReviewRedirect();
                  }}
                  className="understood-btn gem-btn"
                >
                  Review my attempt
                </button>
                <button
                  style={{
                    color: "#FF8A00",
                    fontWeight: "800",
                    fontSize: "14",
                    backgroundColor: "transparent",
                    border: "none",
                    cursor: "pointer",
                    marginTop: "10px",
                  }}
                  onClick={() => {
                    handleProgressRedirect();
                  }}
                >
                  View progress
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {isSubscriptionEndedPopUp &&
        createPortal(
          <div style={{ zIndex: 10000 }} className="modal-overlay">
            <div className="b2c-modalPopup">
              <div className="popup-header">
                <h2></h2>
                <button
                  className="close-btn"
                  style={{ top: "0px" }}
                  onClick={() => {
                    setIsSubscriptionEndedPopUp(false);
                  }}
                >
                  <RxCross2 />
                </button>
              </div>
              <Image
                src={SubscriptionEnded}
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
                  Your subscription has ended!
                </h3>
                <p style={{ margin: "10px 0px" }}>
                  Subscribe to continue using AcadAlly.
                </p>
              </div>
              <div className="popup-footer">
                <button
                  className="understood-btn"
                  onClick={() => {
                    // Find highest plan (assume yearly > half_yearly > quarterly)
                    const plans =
                      isSubscriptionsData?.data?.available_plans || [];
                    let highestPlan = "yearly";
                    if (plans.length) {
                      const order = { yearly: 3, half_yearly: 2, quarterly: 1 };
                      highestPlan =
                        plans
                          .slice()
                          .sort(
                            (a, b) =>
                              (order[b.name] || 0) - (order[a.name] || 0)
                          )[0]?.name || "yearly";
                    }
                    setSelectedPlan(highestPlan);
                    setIsSubscriptionsPopup(true);
                    setIsSubscriptionEndedPopUp(false);
                  }}
                >
                  Subscribe Now
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {freeTrialBtc &&
        createPortal(
          <div style={{ zIndex: 10000 }} className="modal-overlay">
            <div className="b2c-modalPopup">
              <div className="popup-header">
                <h2></h2>
                <button
                  className="close-btn"
                  style={{ top: "0px" }}
                  onClick={() => setFreeTrialBtc(false)}
                >
                  <RxCross2 />
                </button>
              </div>
              <Image
                src={FreetrialON}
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
                  You’re on a free trial and can attempt only 1 chapter per
                  subject.
                </h3>
                <p style={{ margin: "10px 0px" }}>
                  Subscribe to unlock the full experience
                </p>
              </div>
              <div className="popup-footer">
                <button
                  className="understood-btn"
                  onClick={() => {
                    // Find highest plan (assume yearly > half_yearly > quarterly)
                    const plans =
                      isSubscriptionsData?.data?.available_plans || [];
                    let highestPlan = "yearly";
                    if (plans.length) {
                      const order = { yearly: 3, half_yearly: 2, quarterly: 1 };
                      highestPlan =
                        plans
                          .slice()
                          .sort(
                            (a, b) =>
                              (order[b.name] || 0) - (order[a.name] || 0)
                          )[0]?.name || "yearly";
                    }
                    setSelectedPlan(highestPlan);
                    setIsSubscriptionsPopup(true);
                    setFreeTrialBtc(false);
                  }}
                >
                  Subscribe Now
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
      {showErrorPopup && (
        <ErrorPopup
          message={errorMessage}
          onClose={() => setShowErrorPopup(false)}
          onReportIssue={handleReportIssue}
          loading={isLoaderApi}
        />
      )}
      {freeTrialBtc1 &&
        createPortal(
          <div style={{ zIndex: 10000 }} className="modal-overlay">
            <div className="b2c-modalPopup">
              <div className="popup-header">
                <h2></h2>
                <button
                  className="close-btn"
                  style={{ top: "0px" }}
                  onClick={() => setFreeTrialBtc1(false)}
                >
                  <RxCross2 />
                </button>
              </div>
              <Image
                src={FreetrialOFF}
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
                  Your free trial has expired!
                </h3>
                <p style={{ margin: "10px 0px" }}>
                  Subscribe to continue using AcadAlly.
                </p>
              </div>
              <div className="popup-footer">
                <button
                  className="understood-btn"
                  onClick={() => {
                    // Find highest plan (assume yearly > half_yearly > quarterly)
                    const plans =
                      isSubscriptionsData?.data?.available_plans || [];
                    let highestPlan = "yearly";
                    if (plans.length) {
                      const order = { yearly: 3, half_yearly: 2, quarterly: 1 };
                      highestPlan =
                        plans
                          .slice()
                          .sort(
                            (a, b) =>
                              (order[b.name] || 0) - (order[a.name] || 0)
                          )[0]?.name || "yearly";
                    }
                    setSelectedPlan(highestPlan);
                    setIsSubscriptionsPopup(true);
                    setFreeTrialBtc1(false);
                  }}
                >
                  Subscribe Now
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {isBoosterPopupOpen &&
        createPortal(
          <div 
            className="fixed top-0 left-0 w-full h-full bg-black/50 backdrop-blur-sm flex justify-center items-center z-[10000] text-center"
          >
            <div 
              // className="startPaaPopup-box" 
              className="absolute sm:relative bottom-0 sm:bottom-auto overflow-y-auto scrollbar-none text-[#535353] p-5 rounded-lg w-full max-w-[500px] h-auto sm:min-h-[450px] text-center bg-white sm:bg-transparent sm:bg-[url('/images/studentimg/booster-gini-bg.png')] bg-no-repeat bg-cover bg-center origin-top animate-slideDownFadeIn"
              ref={boosterPopupRef}
            >

              <Image
                src={JinnyLampbgImg}
                alt="Accuracy"
                className="w-[200px] h-auto mx-auto mb-4 mt-2 sm:mt-12"
              />
              <div className="w-full sm:w-[80%] mx-auto">
                <h5 className="mb-1 text-base font-semibold " >
                  Launching your personalized journey to boost mastery of the
                  topic
                </h5>
                <p>{isBoosterheading}</p>

                <div className="popup-footer">
                  <button
                    className="understood-btn"
                    onClick={() => handleBoosterRedirect()}
                  >
                    Let’s Go
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      {isSubscriptionsPopup && (
        <SubscriptionPopup
          open={isSubscriptionsPopup}
          onClose={() => setIsSubscriptionsPopup(false)}
          plansData={isSubscriptionsData.data}
          onPayNow={(planId, appliedCoupon, amount) => {
            handlePayNow(planId, appliedCoupon, amount);
          }}
        />
      )}

      <AcadallyProPopup
        open={acadAllyProPopup}
        onClose={() => setAcadAllyProPopup(false)}
        setShowPlanPopup={setShowPlanPopup}
        handleVasPayNow={handleVasPayNow}
        isVasApiLoader={isVasApiLoader}
      />

      <ChatBotOpen
        aiOpen={aiOpen}
        onClick={() => setAiOpen(true)}
        // title="Chat with AI Assistant"
        ariaLabel="Toggle AI chat"
        chatIconUrl={chatIconUrl}
      />

      <ChatBotScreen
        isOpen={aiOpen}
        onToggle={() => setAiOpen(!aiOpen)}
        chatIconUrl={chatIconUrl}
        onAllyIconUpdate={() => setAllyIconUpdateTrigger((prev) => prev + 1)}
        setAcadAllyProPopup={setAcadAllyProPopup}
        userData={userData}
        setIsSubscriptionsPopup={setIsSubscriptionsPopup}
        setUpgradePlanPopup={setUpgradePlanPopup}
      />

      <ResourceSuccessPopupVas
        isOpen={resourceSuccessPopUp}
        onClose={() => setResourceSuccessPopUp(false)}
      />

      {subscribeSuccessfulPopup && planData && (
        <SubscriptionSuccessPopup
          open={subscribeSuccessfulPopup}
          onClose={() => setSubscribeSuccessfulPopup(false)}
          plan={planData} // pass the plan object for the bought plan
          type="buy"
        />
      )}

      {upgradePlanPopup && (
        <UpgradePlanPopup
          open={upgradePlanPopup}
          onClose={() => setUpgradePlanPopup(false)}
          plansData={isSubscriptionsData.data}
          selectedPlan={selectedPlan}
          onSelectPlan={handlePlanSelect}
          // onPayNow={handlePayNow}
          onPayNow={(new_plan_id, appliedCoupon, amount) =>
            handlePayNowUpgrade(new_plan_id, appliedCoupon, amount)
          }
          formatDate={formatDate}
          calculateRemainingAmount={calculateRemainingAmount}
        />
      )}

      {upgradeSuccessfulPopup && planData && (
        <SubscriptionSuccessPopup
          open={upgradeSuccessfulPopup}
          onClose={() => setUpgradeSuccessfulPopup(false)}
          plan={planData}
          type="upgrade"
        />
      )}

      {/* {isLoader || isApiLoader ? <Loader /> : ""} */}
      {isLoader || isApiLoader || isVasApiLoader ? <Loader /> : ""}
    </div>
  );
};

const ReadinessPopupBox = ({
  handleClosePopup,
  popType,
  chapterName,
  heading,
  subHeading,
  requiredgem,
  rewardawarded,
  testUrl,
  startGems,
  handleQuestionRedirect,
}) => (
  <>
    
    <div
      className="flex justify-between items-center mb-5 relative"
    >
      <div className="flex flex-col items-start text-left">
        <h2 className="text-lg font-bold text-[#5E5E5E] m-0">
          {popType}
        </h2>
        <span className="text-sm font-bold text-[#FF8A00]">{chapterName}</span>
      </div>
      <button
        className="relative right-0 bg-[#D1D1D1] text-sm cursor-pointer p-2 border border-[#949494] border-b-4 rounded-md flex justify-center items-center"               
        onClick={() => handleClosePopup("Readiness")}
      >
        <RxCross2 />
      </button>
    </div>
    <div className="flex justify-center items-center mb-4">
      <span
        className="mt-8 flex items-center justify-center text-[#FF8A00] font-bold gap-2 text-lg"
      >
        <Image src={Coin} alt="Discovery Coins" width={25} height={25} />+
        {rewardawarded}
      </span>
      <Image
        src={ReadinessPink}
        alt="Readiness Pink"
        className="w-full max-w-[200px] h-auto"
      />
    </div>
    <div>
      <h3 className="text-lg text-[#5E5E5E] font-bold m-0">{heading}</h3>
      <p className="text-base text-[#5E5E5E] font-normal m-0">{subHeading}</p>
    </div>
    <div className="popup-footer">
      <div style={{ display: "flex", gap: "10px", width: "100%" }}>
        <button
          onClick={() => {
            handleQuestionRedirect(0);
          }}
          className="understood-btn gem-btn"
        >
          {requiredgem == false ? (
            <>
              Start (Use {startGems}{" "}
              <Image src={Gems} alt="Discovery Coins" width={20} height={20} />{" "}
              )
            </>
          ) : (
            "Resume"
          )}
        </button>
      </div>
      <div className="three-dots">
        <span style={{ color: "#FD6845", fontWeight: "700", fontSize: "14" }}>
          {" "}
          P.S. You can submit this quiz only once.
        </span>
      </div>
    </div>
  </>
);

const OopsPopUp = ({ handleBuyGem, setOopspopShow, setCallBuyHome }) => (
  <div>
    <div className="dfa">
      <Image
        src={Oops}
        alt="Icon"
        className="background-icon"
        style={{ marginLeft: "10%" }}
      />
    </div>
    <div className="popup-content">
      <h3 style={{ color: "#5E5E5E", marginBottom: "12px" }}>
        You need 1 gems to attempt this quiz. Buy them using discovery coins.
      </h3>
    </div>
    <div className="popup-footer">
      <button
        onClick={() => {
          handleBuyGem();
          setOopspopShow(false);
          setCallBuyHome(true);
        }}
        className="understood-btn"
      >
        Buy Now
      </button>
    </div>
  </div>
);

const MagicLampPopupBox = ({ handleClosePopup }) => (
  <div>
    <div className="popup-header">
      <button
        className="close-btn"
        onClick={() => handleClosePopup("magicLamp")}
        style={{ top: "5px" }}
      >
        {" "}
        <RxCross2 />{" "}
      </button>
    </div>
    <div className="dfa">
      <Image
        src={JinnyLamp}
        alt="BoosterPopup"
        className="progress-popup-icon"
      />
    </div>

    <div className="popup-content">
      <p>
        A booster strengthens your understanding of a concept. Watch a short
        video and take a quiz to quickly bridge any learning gaps.
      </p>
    </div>
    <div className="popup-footer">
      <button
        onClick={() => handleClosePopup("magicLamp")}
        className="understood-btn"
      >
        I Understand
      </button>
    </div>
  </div>
);

const ReadinessBluePopupBox = ({ handleClosePopup }) => (
  <div>
    <div className="popup-header" style={{ justifyContent: "space-between" }}>
      <div className="popup-header-left">
        <h2>Readiness</h2>
        <span>Knowing Our Numbers</span>
      </div>
      <button
         className="relative right-0 bg-[#D1D1D1] text-sm cursor-pointer p-2 border border-[#949494] border-b-4 rounded-md flex justify-center items-center"
        onClick={() => handleClosePopup("readinessblue")}
      >
        {" "}
        <RxCross2 />{" "}
      </button>
    </div>
    <div className="flex justify-center items-center mb-4">
      <span
        className="mt-8 flex items-center justify-center text-[#FF8A00] font-bold gap-2 text-lg"
      >
        <Image src={Coin} alt="Discovery Coins" width={25} height={25} />
        +150
      </span>
      <Image
        src={ReadinessBlue}
        alt="Readiness Pink"
        className="w-full max-w-[200px] h-auto"
      />
    </div>

    <div className="popup-content" style={{ marginTop: "0px" }}>
      <h3>Ready to conquer your learning!</h3>
      <p>Start this quiz to discover your understanding.</p>
    </div>
    <div className="popup-footer">
      <button
        onClick={() => handleClosePopup("Readiness")}
        className="understood-btn gem-btn"
      >
        Start
        {/* (Use 2{" "}
        <Image src={Gems} alt="Discovery Coins" width={20} height={20} /> ){" "} */}
      </button>
      <div className="three-dots">
        <span style={{ color: "#FD6845", fontWeight: "700", fontSize: "14" }}>
          {" "}
          P.S. You cannot attempt quests after attempting this milestone.
        </span>
      </div>
    </div>
  </div>
);
const PlantPopupBox = ({ handleClosePopup }) => (
  <div>
    <div style={{ zIndex: 10000 }} className="popup-header">
      <h2>Plant</h2>
      <button className="relative right-0 bg-[#D1D1D1] text-sm cursor-pointer p-2 border border-[#949494] border-b-4 rounded-md flex justify-center items-center" onClick={() => handleClosePopup("plant")}>
        <RxCross2 />
      </button>
    </div>
    <div className="dfa">
      <Image
        src={PlantPopup}
        alt="PlantPopup"
        className="progress-popup-icon"
      />
    </div>

    <div className="popup-content">
      <h3 style={{ color: "#5E5E5E" }}>You are developing!</h3>
      <p>
        You understand the basics and are making progress, but there is still
        room to grow.
      </p>
    </div>
    <div className="popup-footer">
      <button
        onClick={() => handleClosePopup("plant")}
        className="understood-btn"
      >
        I Understand
      </button>
      <div className="three-dots">
        <div className="dot"></div>
        <div className="dot middle"></div>
        <div className="dot"></div>
      </div>
    </div>
  </div>
);

const TreePopupBox = ({ handleClosePopup }) => (
  <div>
    <div className="popup-header">
      <h2>Tree</h2>
      <button className="close-btn" onClick={() => handleClosePopup("tree")}>
        {" "}
        <RxCross2 />{" "}
      </button>
    </div>
    <div className="dfa">
      {" "}
      <Image src={TreePopup} alt="TreePopup" className="progress-popup-icon" />
    </div>
    <div className="popup-content">
      <h3 style={{ color: "#5E5E5E" }}>You are Proficient!</h3>
      <p>
        A tree indicates you have a strong understanding of the sub-concept. You
        can easily apply your knowledge and skills effectively.
      </p>
    </div>
    <div className="popup-footer">
      <button
        onClick={() => handleClosePopup("tree")}
        className="understood-btn"
      >
        I Understand
      </button>
      <div className="three-dots">
        <div className="dot"></div>
        <div className="dot middle"></div>
        <div className="dot"></div>
      </div>
    </div>
  </div>
);
export default HomeAssignedChapter;
