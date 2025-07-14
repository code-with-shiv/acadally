"use client";
import "../../../../public/style/student.css";
import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import SubscriptionPopup from "../../components/studentcomponent/modal/SubscriptionPopup";
import TopSvg from "../../../../public/images/studentimg/top-svg.svg";
import BtmSvg from "../../../../public/images/studentimg/btm-svg.svg";
import MagicLamp from "../../../../public/images/studentimg/MagicLamp.svg";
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
import JinnyLampbgImg from "../../../../public/images/studentimg/JinnyLampbgImg.svg";
import TooltipLock from "../../../../public/images/studentimg/TooltipLock.svg";
import Resourcebox from "../../../../public/images/studentimg/resourcebox.svg";
import FreeTrialHomebanner from "../../../../public/images/studentimg/FreeTrialHomebanner.svg";
import BestValue from "../../../../public/images/studentimg/bestValue_banner.svg";
import Originalpriceline from "../../../../public/images/studentimg/originalpriceline.svg";
import FreetrialOFF from "../../../../public/images/studentimg/freetrialOFF.svg";
import FreetrialON from "../../../../public/images/studentimg/freetrialON.svg";
import SubscriptionEnded from "../../../../public/images/studentimg/subscriptionEnded.svg";
import SubscriptionSuccessPopup from "../../components/studentcomponent/modal/SubscriptionSuccessPopup";

import { useSubscriptionPayment } from "../../components/studentcomponent/studentapi/useSubscriptionPayment";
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
  const [boosterResponseIsLoader, setBoosterResponseIsLoader] = useState(false);
  const [startPaaLoader, setstartPaaLoader] = useState(false);
  const [progress, setProgress] = useState(0);
  const [visibleTooltipId, setVisibleTooltipId] = useState(null);
  const [userData, setUserData] = useState(null);
  const [reCallUserData, setReCallUserData] = useState(0);
  const [isTooltipVisible, setIsTooltipVisible] = useState(false);
  // Reference for the tooltip container
  const tooltipRef = useRef(null);
  const buttonRef = useRef(null);
  const [trialCountdown, setTrialCountdown] = useState("");
  const [showCountdown, setShowCountdown] = useState(false);
  const [isSubscriptionsPopup, setIsSubscriptionsPopup] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("yearly");
  const [isSubscriptionsData, setIsSubscriptionsData] = useState([]);
  const [subscribeSuccessfulPopup, setSubscribeSuccessfulPopup] =
    useState(false);
  const [planData, setPlanData] = useState(null);

  const { handlePayNow, isApiLoader } = useSubscriptionPayment({
    onSuccess: (plan) => {
      setPlanData(plan);
      setSubscribeSuccessfulPopup(true);
      setIsSubscriptionsPopup(false);
    },
    onError: (msg) => {
      // Show toast or error popup
      console.error(msg);
    },
    onUserUpdate: (user) => {
      setReCallUserData((prev) => (prev === 1 ? 0 : 1));
    },
    getPlans: () => isSubscriptionsData?.data?.available_plans || [],
  });

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
  };
  // const handleTooltipToggle = () => {
  //   setIsTooltipVisible(!isTooltipVisible);
  // };

  // 2. Update toggle function to take an ID parameter
  const handleTooltipToggle = (tooltipId) => {
    if (visibleTooltipId === tooltipId) {
      setVisibleTooltipId(null); // Close if already open
    } else {
      setVisibleTooltipId(tooltipId); // Open this specific tooltip
    }
  };

  const [isBoostersectionId, setIsBoostersectionId] = useState(0);
  const [isBoostercourseId, setIsBoostercourseId] = useState(0);
  const [isBoosterchapterId, setIsBoosterchapterId] = useState(0);
  const [isBoostertopicId, setIsBoostertopicId] = useState(0);
  const [isBoosterlu_ids, setIsBoosterlu_ids] = useState([]);
  const [isBoostersubjectName, setIsBoostersubjectName] = useState("");
  const [isBoosterchapterName, setIsBoosterchapterName] = useState("");
  const [isBoosterheading, setIsBoosterheading] = useState("");
  const [isBoosterVersion, setIsBoosterVersion] = useState(0);
  const [freeTrialBtcNew1, setFreeTrialBtcNew1] = useState(false);
  const [freeTrialBtcNew, setFreeTrialBtcNew] = useState(false);
  const [isSubscriptionEndedPopUp, setIsSubscriptionEndedPopUp] =
    useState(false);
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

  useEffect(() => {
    if (freeTrialBtc1 == true) {
      console.log("Free Trial BTC 1 is true");
      setFreeTrialBtcNew1(true);
    } else {
      console.log("Free Trial BTC 1 is false");
      setFreeTrialBtcNew1(false);
    }
  }, [freeTrialBtc1]);

  useEffect(() => {
    if (freeTrialBtc == true) {
      console.log("Free Trial BTC is true");
      setFreeTrialBtcNew(true);
    } else {
      console.log("Free Trial BTC is false");
      setFreeTrialBtcNew(false);
    }
  }, [freeTrialBtc]);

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
        // Handle your response here
        console.log("Plans:", response.data);
        setIsSubscriptionsData(response.data);
      } catch (error) {
        console.error("Error fetching plans:", error);
      }
    };

    fetchPlans();
  }, [reCallUserData]);

  //   useEffect(() => {
  //     if(startPaaLoader == true){
  //     if(boosterResponseIsLoader == true){
  //       // setIsLoader(true);
  //       alert("Booster Response is loading");
  //     }else if(boosterResponseIsLoader == false){
  //       alert("Booster Response");
  //   }
  // }
  //     // const storedReview = localStorage.getItem("review");
  //     // if (storedReview) {
  //     //   setReviewPopClaimShow(true);
  //     //
  //   }, [startPaaLoader,boosterResponseIsLoader]);

  useEffect(() => {
    const getUserData = () => {
      setIsLoader(true);
      try {
        const storedData = localStorage.getItem("userData");
        // if (storedData) {
        //   const parsedData = JSON.parse(storedData);

        // --- STATIC TESTING BLOCK START ---
        // Simulate trial started 0 days ago (shows 14 Days Left)
        // parsedData.start_on = Math.floor(Date.now() / 1000);

        // Simulate trial started 13 days ago (shows 1 Day Left)
        // parsedData.start_on = Math.floor(Date.now() / 1000) - (13 * 24 * 60 * 60);

        // Simulate trial started 13 days and 23 hours ago (shows countdown)
        // parsedData.start_on = Math.floor(Date.now() / 1000) - (13 * 24 * 60 * 60) - (23 * 60 * 60);

        // Simulate trial expired (shows Trial Expired)
        // parsedData.start_on = Math.floor(Date.now() / 1000) - (14 * 24 * 60 * 60) - 1;
        // --- STATIC TESTING BLOCK END ---
        if (storedData) {
          const parsedData = JSON.parse(storedData);
          setUserData(parsedData);
        } else {
          setUserData([]); // fallback to empty object
        }

        // setUserData(parsedData);
        // }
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
      // setBoosterResponseIsLoader(true);
      setIsBoosterPopupOpen(true);

      setIsBoostersectionId(sectionId);
      setIsBoostercourseId(courseId);
      setIsBoosterchapterId(chapterId);
      setIsBoostertopicId(topicId);
      setIsBoosterlu_ids(lu_ids);
      setIsBoostersubjectName(subjectName);
      setIsBoosterchapterName(chapterName);
      setIsBoosterheading(heading);
      console.log(boosterVersion);
      setIsBoosterVersion(boosterVersion);
      // const startPaaTest = async () => {
      //   try {
      //     const response = await axiosInstance.post(
      //       "/test_generator/start_paa",
      //       {
      //         section_id: sectionId,
      //         course_id: courseId,
      //         chapter_id: chapterId,
      //         topic_id: topicId,
      //         lu_ids: lu_ids,
      //         subject_name: subjectName,
      //         chapter_name: chapterName,
      //         topic_name: heading,
      //       }
      //     );
      //     if (response.data.status == "Success") {
      //       localStorage.setItem("paa", JSON.stringify(response.data));
      //       setBoosterResponseIsLoader(false);
      //       // setIsBoosterPopupOpen(false);
      //       // router.push(`/student/booster?home=1`);
      //     }
      //   } catch (error) {
      //     setBoosterResponseIsLoader(false);
      //     setIsBoosterPopupOpen(false);
      //     console.error("Error starting PAA test:", error);
      //   }
      // };
      // startPaaTest();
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

    // if (
    //   userData?.is_b2c == false ||
    //   (userData?.is_valid_plan == true && userData?.is_b2c == true)
    // ) {
    //   if (is_submit == false && totalGems < start_gems) {
    //     setOopspopShow(true);
    //   } else if (is_submit == false) {
    //     setShowPopup({ ...showPopup, [popupType]: true });
    //   } else {
    //     setReviewPopShow(true);
    //   }
    // } else {
    //   if (is_submit == false) {
    //     // setShowPopup({ ...showPopup, [popupType]: true });
    //     if (userData?.subscription_id == null) {
    //       setFreeTrialBtcNew1(true);
    //     } else {
    //       // setFreeTrialBtcNew(true);
    //       setIsSubscriptionEndedPopUp(true);
    //     }
    //   } else {
    //     setReviewPopShow(true);
    //   }
    // }

    try {
      const response = await axiosInstance.get(
        "/studentapis/fetch_user_detail"
      );
      if (response.data.status === "SUCCESS") {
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
          } else if (is_submit === false) {
            setShowPopup({ ...showPopup, [popupType]: true });
          } else {
            setReviewPopShow(true);
          }
        } else {
          if (is_submit === false) {
            if (user?.subscription_id == null) {
              setFreeTrialBtcNew1(true);
            } else {
              setIsSubscriptionEndedPopUp(true);
            }
          } else {
            setReviewPopShow(true);
          }
        }
      }
    } catch (err) {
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

      if (response.data.status === "Success") {
        localStorage.setItem("paa", JSON.stringify(response.data));
        // setBoosterResponseIsLoader(false);
        // Optional routing if needed:
        // setIsBoosterPopupOpen(false);
        // setIsLoader(false);
        router.push(`/student/booster?home=1&showstaticpopup=1`);
      }
    } catch (error) {
      // setBoosterResponseIsLoader(false);
      setIsBoosterPopupOpen(false);
      setIsLoader(false);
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

  // useEffect(() => {
  //   if (isBoosterPopupOpen) {
  //     const interval = setInterval(() => {
  //       setProgress((oldProgress) => {
  //         if (oldProgress >= 100) {
  //           return 0; // Restart progress from 0 when it reaches 100
  //         }
  //         return Math.min(oldProgress + 2, 100);
  //       });
  //     }, 100); // Adjust speed of progress

  //     return () => clearInterval(interval); // Cleanup interval on unmount
  //   }
  // }, [isBoosterPopupOpen]);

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

  //   if (userData == null && typeof window !== "undefined") {
  //   return <Loader />;
  // }

  // const checkSubscriptionStatus = async (subscriptionId) => {
  //   try {
  //     const response = await axiosInstance.get(
  //       `/studentapis/get_subscription_status?subscription_id=${subscriptionId}`
  //     );
  //     return response.data;
  //   } catch (error) {
  //     console.error("Error checking subscription status:", error);
  //     return null;
  //   }
  // };
  // const storePaymentDetails = async (payment_id, signature, subscription_id) => {
  //   try {
  //     const response = await axiosInstance.post(
  //       "/studentapis/store_payment_details",
  //       {
  //         payment_id,
  //         signature,
  //         subscription_id,
  //       }
  //     );
  //     return response.data;
  //   } catch (error) {
  //     console.error("Error storing payment details:", error);
  //     return null;
  //   }
  // };

  // const handlePayNow = async () => {
  //   if (!selectedPlan) return;
  //   setIsLoader(true);
  //   try {
  //     const response = await axiosInstance.post(
  //       "/studentapis/create_subscription",
  //       { plan_name: selectedPlan }
  //     );
  //     if (
  //       response.data &&
  //       response.data.status === "Success" &&
  //       response.data.data &&
  //       response.data.data.subscription_id &&
  //       response.data.data.key_id
  //     ) {
  //       // Open Razorpay Checkout
  //       const razorpayOptions = {
  //         key: response.data.data.key_id,
  //         subscription_id: response.data.data.subscription_id,
  //         name: response.data.data.user_details.name,
  //         description: response.data.data.plan_details.description,
  //         image: "/logo.png", // Optional: your logo
  //         handler: function (paymentResponse) {
  //           // Handle success (you can verify payment on backend)
  //           alert("Payment successful!");
  //         },
  //         prefill: {
  //           name: response.data.data.user_details.name,
  //           email: response.data.data.user_details.email,
  //           contact: response.data.data.user_details.phone,
  //         },
  //         theme: {
  //           color: "#FF8A00",
  //         },
  //       };
  //       const rzp = new window.Razorpay(razorpayOptions);
  //       rzp.open();
  //       setIsSubscriptionsPopup(false);
  //     } else {
  //       alert("Failed to create subscription. Please try again.");
  //     }
  //   } catch (error) {
  //     alert("Error creating subscription. Please try again.");
  //     console.error(error);
  //   } finally {
  //     setIsLoader(false);
  //   }
  // };

  // const handlePayNow = async () => {
  //   if (!selectedPlan) return;
  //   setIsLoader(true);
  //   try {
  //     const response = await axiosInstance.post(
  //       "/studentapis/create_subscription",
  //       { plan_name: selectedPlan }
  //     );
  //     if (
  //       response.data &&
  //       response.data.status === "Success" &&
  //       response.data.data &&
  //       response.data.data.subscription_id &&
  //       response.data.data.key_id
  //     ) {
  //       const subscriptionId = response.data.data.subscription_id;

  //       // Open Razorpay Checkout
  //       const razorpayOptions = {
  //         key: response.data.data.key_id,
  //         subscription_id: subscriptionId,
  //         name: response.data.data.user_details.name,
  //         description: response.data.data.plan_details.description,
  //         image: "/logo.png",
  //         handler: async function (paymentResponse) {
  //           // 1. Always check subscription status after payment
  //           const statusData = await checkSubscriptionStatus(subscriptionId);

  //           // 2. If payment is successful, call upgrade API
  //           if (statusData && statusData.status === "Success" && statusData.data && statusData.data.status === "active") {
  //             // Replace with the correct current_subscription_id if needed
  //             await upgradeSubscription(subscriptionId, selectedPlan);
  //             alert("Subscription upgraded successfully!");
  //           } else {
  //             alert("Payment received, but subscription not active yet.");
  //           }
  //         },
  //         prefill: {
  //           name: response.data.data.user_details.name,
  //           email: response.data.data.user_details.email,
  //           contact: response.data.data.user_details.phone,
  //         },
  //         theme: {
  //           color: "#FF8A00",
  //         },
  //       };
  //       const rzp = new window.Razorpay(razorpayOptions);
  //       rzp.open();
  //       setIsSubscriptionsPopup(false);

  //       // Always check subscription status after opening Razorpay
  //       await checkSubscriptionStatus(subscriptionId);

  //     } else {
  //       alert("Failed to create subscription. Please try again.");
  //     }
  //   } catch (error) {
  //     alert("Error creating subscription. Please try again.");
  //     console.error(error);
  //   } finally {
  //     setIsLoader(false);
  //   }
  // };

  // const handlePayNow = async () => {
  //   if (!selectedPlan) return;
  //   setIsLoader(true);
  //   try {
  //     const response = await axiosInstance.post(
  //       "/studentapis/create_subscription",
  //       { plan_name: selectedPlan }
  //     );
  //     if (
  //       response.data &&
  //       response.data.status === "Success" &&
  //       response.data.data &&
  //       response.data.data.subscription_id &&
  //       response.data.data.key_id
  //     ) {
  //       const subscriptionId = response.data.data.subscription_id;

  //       // Open Razorpay Checkout
  //       const razorpayOptions = {
  //         key: response.data.data.key_id,
  //         subscription_id: subscriptionId,
  //         name: response.data.data.user_details.name,
  //         description: response.data.data.plan_details.description,
  //         // image: "/logo.png",
  //         handler: async function (paymentResponse) {
  //           // Call store_payment_details API after payment
  //           console.log("Payment Response:", paymentResponse);
  //           const { razorpay_payment_id, razorpay_signature, razorpay_subscription_id } = paymentResponse;
  //           // const statusData = await checkSubscriptionStatus(razorpay_subscription_id);

  //           // const storeResult = await storePaymentDetails(
  //           //   razorpay_payment_id,
  //           //   razorpay_signature,
  //           //   razorpay_subscription_id
  //           // );
  //           // if (storeResult && storeResult.status === "Success") {
  //           //   alert("Payment successful and details stored!");
  //           // } else {
  //           //   alert("Payment received, but failed to store payment details.");
  //           // }

  //           if (razorpay_payment_id && razorpay_signature && razorpay_subscription_id) {
  //     const storeResult = await storePaymentDetails(
  //       razorpay_payment_id,
  //       razorpay_signature,
  //       razorpay_subscription_id
  //     );
  //     if (storeResult && storeResult.status == "Success") {
  //       alert("Payment successful and details stored!");
  //     } else {
  //       alert("Payment received, but failed to store payment details.");
  //     }

  //      // Call checkSubscriptionStatus after 2 seconds
  //     setTimeout(async () => {
  //       const statusData = await checkSubscriptionStatus(razorpay_subscription_id);
  //       console.log("Subscription Status after 2s:", statusData);
  //       // Optionally, handle statusData here (show alert, update UI, etc.)

  // setIsLoader(true);
  //     try {
  //         const response = await axiosInstance.get('/studentapis/fetch_user_detail');
  //         if (response.data.status == "SUCCESS") {

  //           localStorage.setItem('userData', JSON.stringify(response.data.data));
  //           setReCallUserData(prev => (prev === 1 ? 0 : 1));
  //           // Optionally: setUserData(response.data.data);
  //         } else {
  //           // Optionally handle error
  //         }
  //       } catch (err) {
  //         console.error("Error fetching user details:", err);
  //       }finally{
  //         setIsLoader(false);
  //       }

  //         }, 2000);
  //     // Optionally, check subscription status here if needed
  //     // const statusData = await checkSubscriptionStatus(razorpay_subscription_id);
  //   } else {
  //     alert("Payment was not successful.");
  //   }
  //         },
  //         prefill: {
  //           name: response.data.data.user_details.name,
  //           email: response.data.data.user_details.email,
  //           contact: response.data.data.user_details.phone,
  //         },
  //         theme: {
  //           color: "#FF8A00",
  //         },
  //       };
  //       const rzp = new window.Razorpay(razorpayOptions);
  //       rzp.open();
  //       setIsSubscriptionsPopup(false);
  //     } else {
  //       alert("Failed to create subscription. Please try again.");
  //     }
  //   } catch (error) {
  //     alert("Error creating subscription. Please try again.");
  //     console.error(error);
  //   } finally {
  //     setIsLoader(false);
  //   }
  // };

  // const handlePayNow = async () => {
  //   if (!selectedPlan) return;
  //   setIsLoader(true);
  //   try {
  //     const response = await axiosInstance.post(
  //       "/studentapis/create_subscription",
  //       { plan_name: selectedPlan }
  //     );
  //     if (
  //       response.data &&
  //       response.data.status === "Success" &&
  //       response.data.data &&
  //       response.data.data.subscription_id &&
  //       response.data.data.key_id
  //     ) {
  //       const subscriptionId = response.data.data.subscription_id;

  //       // Open Razorpay Checkout
  //       const razorpayOptions = {
  //         key: response.data.data.key_id,
  //         subscription_id: subscriptionId,
  //         name: response.data.data.user_details.name,
  //         description: response.data.data.plan_details.description,
  //         handler: async function (paymentResponse) {
  //           const {
  //             razorpay_payment_id,
  //             razorpay_signature,
  //             razorpay_subscription_id,
  //           } = paymentResponse;

  //           if (
  //             razorpay_payment_id &&
  //             razorpay_signature &&
  //             razorpay_subscription_id
  //           ) {
  //             const storeResult = await storePaymentDetails(
  //               razorpay_payment_id,
  //               razorpay_signature,
  //               razorpay_subscription_id
  //             );
  //             if (storeResult && storeResult.status == "Success") {
  //               // Call checkSubscriptionStatus after 2 seconds
  //               setTimeout(async () => {
  //                 const statusData = await checkSubscriptionStatus(
  //                   razorpay_subscription_id
  //                 );
  //                 try {
  //                   const userResponse = await axiosInstance.get(
  //                     "/studentapis/fetch_user_detail"
  //                   );
  //                   if (userResponse.data.status == "SUCCESS") {
  //                     localStorage.setItem(
  //                       "userData",
  //                       JSON.stringify(userResponse.data.data)
  //                     );
  //                     setReCallUserData((prev) => (prev === 1 ? 0 : 1));
  //                     // Set plan and show success popup only after all APIs succeed
  //                     const plan = isSubscriptionsData?.data?.available_plans?.find(
  //                       (p) => p.name === selectedPlan
  //                     );
  //                     setPlanData(plan);
  //                     setSubscribeSuccessfulPopup(true);
  //                   }
  //                 } catch (err) {
  //                   console.error("Error fetching user details:", err);
  //                 } finally {
  //                   setIsLoader(false);
  //                 }
  //               }, 2000);
  //             } else {
  //               // Payment received, but failed to store payment details
  //               setIsLoader(false);
  //             }
  //           } else {
  //             // Payment was not successful
  //             setIsLoader(false);
  //           }
  //         },
  //         prefill: {
  //           name: response.data.data.user_details.name,
  //           email: response.data.data.user_details.email,
  //           contact: response.data.data.user_details.phone,
  //         },
  //         theme: {
  //           color: "#FF8A00",
  //         },
  //       };
  //       const rzp = new window.Razorpay(razorpayOptions);
  //       rzp.open();
  //       setIsSubscriptionsPopup(false);
  //     } else {
  //       // Failed to create subscription
  //       setIsLoader(false);
  //     }
  //   } catch (error) {
  //     console.error(error);
  //     setIsLoader(false);
  //   }
  // };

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
                  width={80}
                  height={80}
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
                  // onClick={() => setIsSubscriptionsPopup(true)}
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
                    // setFreeTrialBtcNew1(false);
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
          // console.log("chapter", chapter),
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
              <div className="progress-head">
                <div
                  className="progress-head-icon"
                  style={{ backgroundColor: "rgba(255, 138, 0, 0.1)" }}
                >
                  <Image
                    src={chapter.icon}
                    alt="Ongoing Maths"
                    className="progress-show"
                    width={30}
                    height={30}
                  />
                </div>
                <div className="progress-details">
                  <div className="progress-info" style={{ width: "50%" }}>
                    <span>
                      {userData?.is_b2c == true
                        ? chapter.chapter_id > 0
                          ? chapter.chapter_name
                          : "Start your next chapter"
                        : chapter.chapter_name}
                    </span>
                    {userData?.is_b2c == true ? (
                      <p>{chapter.chapter_id > 0 ? null : null}</p>
                    ) : (
                      <p>
                        {chapter.chapter_id > 0
                          ? chapter.due_date
                          : chapter.chapter_dec}
                      </p>
                    )}
                  </div>

                  <div style={{ display: "flex", gap: "10px", width: "45%" }}>
                    <div className="chapter-info" style={{ width: "82%" }}>
                      {/* <button className="previous-chapter-btn">
                        {chapter.status.charAt(0).toUpperCase() +
                          chapter.status.slice(1) ==
                        "Completed"
                          ? "Previous"
                          : chapter.status.charAt(0).toUpperCase() +
                              chapter.status.slice(1) ==
                            "Upcoming"
                          ? "Upcoming"
                          : "Ongoing"}
                      </button> */}

                      <button
                        className={
                          chapter.status &&
                          chapter.status.toLowerCase() === "upcoming" &&
                          userData?.is_b2c === true
                            ? "understood-btn"
                            : "previous-chapter-btn"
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
                          if (
                            status === "upcoming" &&
                            userData?.is_b2c === true
                          )
                            return "Start Chapter";
                          if (status === "upcoming") return "Upcoming";
                          return "Ongoing";
                        })()}
                      </button>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
                        {chapter.chapter_id > 0 && (
                          <div>
                            <p>
                              <span
                                style={{ color: "#FF8A00", fontSize: "12px" }}
                              >
                                {chapter.total_activity_completion}/
                                {chapter.total_activity}
                              </span>{" "}
                              Quizzes
                            </p>
                          </div>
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
                          width={40}
                          height={40}
                          alt="Resource Icon"
                        />
                      </button>
                    )}
                    {/* <button className="resource-btn" onClick={() => handleChapterRedirect(chapter.chapter_id,chapter.section_id,chapter.course_id,chapter.chapter_name)}>
                      <Image
                        src={Resourcebox}
                        width={40}
                        height={40}
                        alt="Image"
                      />
                    </button> */}
                  </div>
                </div>
              </div>
            </div>

            {chapter.crq && chapter.crq.length > 0 && (
              <div className="stage">
                <div className={isTopSvg ? "stage-icon1" : "stage-icon2"}>
                  <div
                    style={{ fontSize: "12px", cursor: "pointer" }}
                    // onClick={chapter.chapter_id == -1 ? handleTooltipToggle : null}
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

                      {/* {isTooltipVisible && ( */}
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
                  <div className="topic-name-container">
                    <div className="topicline"></div>
                    <div className="topic-name-box">{topic.name}</div>
                    <div className="topicline"></div>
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
                              {/* <span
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
                                    activity?.lu_ids ? activity?.lu_ids : []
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
                                    className="progress-icon"
                                    alt="Image"
                                  />
                                ) : (
                                  <Image
                                    src={activity.icon}
                                    width={200}
                                    height={70}
                                    className="progress-icon"
                                    alt="Image"
                                    style={{
                                      left: "-40px",
                                      position: "relative",
                                    }}
                                  />
                                )}
                              </span> */}

                              <div
                                style={{ fontSize: "12px", cursor: "pointer" }}
                                // onClick={chapter.chapter_id == -1 ? handleTooltipToggle : null}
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

                                  {/* {isTooltipVisible && ( */}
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
                      // onClick={chapter.chapter_id == -1 ? handleTooltipToggle : null}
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
                  {/* {chapter.paa && chapter.paa.length > 0 && (
                    <Image
                      className={isTopSvg ? "magicright" : "magicleft"}
                      src={MagicLamp}
                      alt="Magic Lamp"
                      style={{
                        position: "relative",
                        left: "-35%",
                        top: "-15px",
                        cursor: "pointer",
                      }}
                      onClick={() => handleIconClick("magicLamp")}
                    />
                  )} */}
                  {(isTopSvg = !isTopSvg)}
                </div>
              </>
            )}
          </div>
        ))
      ) : (
        <Loader />
      )}
      {/* Popups Section - Add refs to each popup container */}
      {(showPopup.Readiness || showPopup.Milestone || showPopup.Quest) && (
        <div className="popup-overlay">
          <div className="popup-box" ref={modalRef}>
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
        </div>
      )}
      {oopspopShow && (
        <div className="popup-overlay">
          <div className="popup-box oops-popup" ref={oopsPopupRef}>
            <OopsPopUp
              handleBuyGem={handleBuyGem}
              setOopspopShow={setOopspopShow}
              setCallBuyHome={setCallBuyHome}
            />
          </div>
        </div>
      )}
      {showPopup.magicLamp && (
        <div className="popup-overlay">
          <div
            className="popup-box"
            ref={modalRef}
            style={{ background: "#FDF4DB" }}
          >
            <MagicLampPopupBox handleClosePopup={handleClosePopup} />
          </div>
        </div>
      )}
      {showPopup.readinessblue && (
        <div className="popup-overlay">
          <div className="popup-box" ref={modalRef}>
            <ReadinessBluePopupBox handleClosePopup={handleClosePopup} />
          </div>
        </div>
      )}
      {showPopup.plant && (
        <div className="popup-overlay">
          <div className="popup-box" ref={modalRef}>
            <PlantPopupBox handleClosePopup={handleClosePopup} />
          </div>
        </div>
      )}
      {showPopup.tree && (
        <div className="popup-overlay">
          <div className="popup-box" ref={modalRef}>
            <TreePopupBox handleClosePopup={handleClosePopup} />
          </div>
        </div>
      )}
      {reviewPopClaimShow && (
        <div className="modal-overlay">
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
                You have earned {localStorage.getItem("review")} discovery coins
                for reviewing your attempt.
              </p>
              <button className="claim-btn" onClick={handleCloseClaimShow}>
                Claim
              </button>
            </div>
          </div>
        </div>
      )}
      {reviewPopShow && (
        <div className="popup-overlay">
          <div className="popup-box" ref={reviewPopupRef}>
            <div
              className="popup-header"
              style={{ justifyContent: "space-between" }}
            >
              <div className="popup-header-left">
                <h2>{popType}</h2>
                <span>{chapterName}</span>
              </div>

              <button
                className="close-btn"
                onClick={() => setReviewPopShow(false)}
                style={{ position: "relative" }}
              >
                {" "}
                <RxCross2 />{" "}
              </button>
            </div>
            <div className="popup-center">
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
                <div className="accuracy-text">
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
        </div>
      )}

      {isSubscriptionEndedPopUp && (
        <div className="modal-overlay">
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
                // onClick={() => {setIsSubscriptionEndedPopUp(false);setIsSubscriptionsPopup(true)}}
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
                          (a, b) => (order[b.name] || 0) - (order[a.name] || 0)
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
        </div>
      )}
      {/* {isBoosterPopupOpen && (
        <div className="popup-overlay">
          <div
            className="quiz-popup-box"
            ref={boosterPopupRef}
            style={{ width: "450px" }}
          >
            <h3 style={{ marginBottom: "20px" }}>
              Hey Explorer, we are loading your progress for this topic:
            </h3>
            <p>{reviewTopicName}</p>
            <div className="quiz-popup-btn" style={{ marginTop: "30px" }}>
              <div className=" customProgressWrapper">
                <div
                  className="customProgressBar"
                  style={{
                    width: `${progress}%`,
                  }}
                >
                  {/* {progress}% */}
      {/* </div>
              </div>
            </div>
          </div>
        </div>
      )} */}

      {freeTrialBtcNew && (
        <div className="modal-overlay">
          <div className="b2c-modalPopup">
            <div className="popup-header">
              <h2></h2>
              <button
                className="close-btn"
                style={{ top: "0px" }}
                onClick={() => setFreeTrialBtcNew(false)}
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
                // onClick={() => {setFreeTrialBtcNew(false);setIsSubscriptionsPopup(true)}}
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
                          (a, b) => (order[b.name] || 0) - (order[a.name] || 0)
                        )[0]?.name || "yearly";
                  }
                  setSelectedPlan(highestPlan);
                  setIsSubscriptionsPopup(true);
                  setFreeTrialBtcNew(false);
                }}
              >
                Subscribe Now
              </button>
            </div>
          </div>
        </div>
      )}

      {freeTrialBtcNew1 && (
        <div className="modal-overlay">
          <div className="b2c-modalPopup">
            <div className="popup-header">
              <h2></h2>
              <button
                className="close-btn"
                style={{ top: "0px" }}
                onClick={() => setFreeTrialBtcNew1(false)}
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
                // onClick={() => {setFreeTrialBtcNew1(false);setIsSubscriptionsPopup(true)}}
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
                          (a, b) => (order[b.name] || 0) - (order[a.name] || 0)
                        )[0]?.name || "yearly";
                  }
                  setSelectedPlan(highestPlan);
                  setIsSubscriptionsPopup(true);
                  setFreeTrialBtcNew1(false);
                }}
              >
                Subscribe Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* {isSubscriptionsPopup && isSubscriptionsData && isSubscriptionsData.data && isSubscriptionsData.data.available_plans && (
  <div className="popup-overlay">
    <div className="quiz-popup-box" style={{ minWidth: "500px", maxHeight: "95vh" }}>
      <div className="popup-header" style={{ justifyContent: "flex-start" }}>
        <h2>Subscriptions</h2>
        <button className="close-btn" onClick={() => setIsSubscriptionsPopup(false)}>
          <RxCross2 />
        </button>
      </div>
      <div className="subscription-content">
        <div className="early-bird-offer">
          <p>
            Upto <span className="discount-text">60% off</span> on Early Bird Offers!
          </p>
        </div>
        {isSubscriptionsData?.data?.available_plans.map((plan) => (
          <div
            key={plan.name}
            className={`subscription-card ${plan.name.replace("_", "-")}-card ${selectedPlan === plan.name ? "active" : ""}`}
            onClick={() => handlePlanSelect(plan.name)}
          >
            <div className="subscription-card-left">
              <h3>{plan.title}</h3>
              <p className="duration">{plan.config.duration_months} Months</p>
              <p className="savings">
                You save{" "}
                <span className="percentage">
                  ₹{plan.config.original_price - plan.config.discounted_price} (
                  {Math.round(
                    ((plan.config.original_price - plan.config.discounted_price) /
                      plan.config.original_price) *
                      100
                  )}
                  % off)
                </span>
              </p>
            </div>
            <div className="card-right">
              {plan.name === "yearly" && (
                <div className="best-value-badge">
                  <Image src={BestValue} alt="Best Value" width={120} height={70} />
                </div>
              )}
              <div className="pricing-box">
                <div className="original-price-container">
                  <span className="original-price">₹{plan.config.original_price.toLocaleString()}</span>
                  <Image
                    src={Originalpriceline}
                    alt="strikethrough"
                    width={60}
                    height={8}
                    className="price-strikethrough-img"
                  />
                </div>
                <div className="price-current-container">
                  <div className="current-price">₹{plan.config.discounted_price.toLocaleString()}</div>
                  <div className="per-month">₹{plan.per_month} / month</div>
                </div>
              </div>
            </div>
          </div>
        ))}
        <div className="total-section">
          <div className="total-line">
            <span>Total (incl. taxes)</span>
            <span className="total-amount">
              ₹
              {(() => {
                const selected = isSubscriptionsData?.data?.available_plans.find((p) => p.name === selectedPlan);
                return selected ? selected.config.discounted_price.toLocaleString() : "";
              })()}
            </span>
          </div>
        </div>
      </div>
      <div className="popup-footer">
        <button className="understood-btn" onClick={handlePayNow}>Pay Now</button>
      </div>
    </div>
  </div>
)} */}

      {/* {isSubscriptionsPopup && isSubscriptionsData && isSubscriptionsData.data && isSubscriptionsData.data.available_plans && (
  <div className="popup-overlay">
    <div className="quiz-popup-box" style={{ minWidth: "500px", maxHeight: "95vh" }}>
      <div className="popup-header" style={{ justifyContent: "flex-start" }}>
        <h2>Subscriptions</h2>
        <button className="close-btn" onClick={() => setIsSubscriptionsPopup(false)}>
          <RxCross2 />
        </button>
      </div>
      <div className="subscription-content">
        <div className="early-bird-offer">
          <p>
            Upto <span className="discount-text">60% off</span> on Early Bird Offers!
          </p>
        </div>
        {isSubscriptionsData?.data?.available_plans
          .slice() // Make a copy to avoid mutating original
          .sort((a, b) => {
            const order = { yearly: 1, half_yearly: 2, quarterly: 3 };
            return (order[a.name] || 99) - (order[b.name] || 99);
          })
          .map((plan) => (
            <div
              key={plan.name}
              className={`subscription-card ${plan.name.replace("_", "-")}-card ${selectedPlan === plan.name ? "active" : ""}`}
              onClick={() => handlePlanSelect(plan.name)}
            >
              <div className="subscription-card-left">
                <h3>{plan.title}</h3>
                <p className="duration">{plan.config.duration_months} Months</p>
                <p className="savings">
                  You save{" "}
                  <span className="percentage">
                    ₹{plan.config.original_price - plan.config.discounted_price} (
                    {Math.round(
                      ((plan.config.original_price - plan.config.discounted_price) /
                        plan.config.original_price) *
                        100
                    )}
                    % off)
                  </span>
                </p>
              </div>
              <div className="card-right">
                {plan.name === "yearly" && (
                  <div className="best-value-badge">
                    <Image src={BestValue} alt="Best Value" width={120} height={70} />
                  </div>
                )}
                <div className="pricing-box">
                  <div className="original-price-container">
                    <span className="original-price">₹{plan.config.original_price.toLocaleString()}</span>
                    <Image
                      src={Originalpriceline}
                      alt="strikethrough"
                      width={60}
                      height={8}
                      className="price-strikethrough-img"
                    />
                  </div>
                  <div className="price-current-container">
                    <div className="current-price">₹{plan.config.discounted_price.toLocaleString()}</div>
                    <div className="per-month">₹{plan.per_month} / month</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        <div className="total-section">
          <div className="total-line">
            <span>Total (incl. taxes)</span>
            <span className="total-amount">
              ₹
              {(() => {
                const selected = isSubscriptionsData?.data?.available_plans.find((p) => p.name === selectedPlan);
                return selected ? selected.config.discounted_price.toLocaleString() : "";
              })()}
            </span>
          </div>
        </div>
      </div>
      <div className="popup-footer">
        <button className="understood-btn" onClick={handlePayNow}>Pay Now</button>
      </div>
    </div>
  </div>
)} */}
      {isBoosterPopupOpen && (
        <div className="popup-overlay">
          <div
            className="booster-popup-box bg-gradian"
            ref={boosterPopupRef}
            style={{
              backgroundImage: `url('../images/studentimg/booster-gini-bg.png')`,
              minWidth: "500",
              minHeight: "450px",
            }}
          >
            <Image
              src={JinnyLampbgImg}
              alt="Accuracy"
              width={200}
              height={200}
            />
            <div style={{ width: "80%", margin: "0 auto" }}>
              <h5 style={{ marginBottom: "20px" }}>
                {/* {isBoosterVersion == 2 
                      ? "Take a moment to revisit your progress on the topic:"
                      : "Launching your personalized journey to boost mastery of the topic"
                    } */}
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
            {/* <div className="quiz-popup-btn" style={{ marginTop: "30px" }}>
              <div className=" customProgressWrapper">
                <div
                  className="customProgressBar"
                  style={{
                    width: `${progress}%`,
                  }}
                >
                </div>
              </div>
            </div> */}
          </div>
        </div>
      )}

      {isSubscriptionsPopup && (
        <SubscriptionPopup
          open={isSubscriptionsPopup}
          onClose={() => setIsSubscriptionsPopup(false)}
          plansData={isSubscriptionsData.data}
          selectedPlan={selectedPlan}
          onSelectPlan={handlePlanSelect}
          // onPayNow={handlePayNow}
          onPayNow={() => handlePayNow(selectedPlan, userData)}
        />
      )}

      {subscribeSuccessfulPopup && planData && (
        <SubscriptionSuccessPopup
          open={subscribeSuccessfulPopup}
          onClose={() => setSubscribeSuccessfulPopup(false)}
          plan={planData} // pass the plan object for the bought plan
          type="buy"
        />
      )}
      {isLoader || isApiLoader ? <Loader /> : ""}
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
    <div className="popup-header" style={{ justifyContent: "space-between" }}>
      <div className="popup-header-left">
        <h2>{popType}</h2>
        <span>{chapterName}</span>
      </div>
      <button
        className="close-btn"
        onClick={() => handleClosePopup("Readiness")}
        style={{ position: "relative" }}
      >
        {" "}
        <RxCross2 />{" "}
      </button>
    </div>
    <div className="popup-center">
      <span>
        <Image src={Coin} alt="Discovery Coins" width={25} height={25} />+
        {rewardawarded}
      </span>
      <Image
        src={ReadinessPink}
        alt="Readiness Pink"
        className="progress-popup-icon"
      />
    </div>
    <div className="popup-content" style={{ marginTop: "0px" }}>
      <h3>{heading}</h3>
      <p>{subHeading}</p>
    </div>
    <div className="popup-footer">
      <div style={{ display: "flex", gap: "10px", width: "100%" }}>
        {/* <button className="next-btn" style={{width:'70px'}}>
          <Image src={Resourcebox} alt="Discovery Coins" width={30} height={30} />
        </button> */}

        {/* {popType == "Quest" && (
        <button className="next-btn" style={{width:'70px'}} onClick={() => {
            handleQuestionRedirect(1);
          }}>
          <Image src={Resourcebox} alt="Discovery Coins" width={30} height={30} />
        </button>
)} */}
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
  <>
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
  </>
);

const MagicLampPopupBox = ({ handleClosePopup }) => (
  <>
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
  </>
);

const ReadinessBluePopupBox = ({ handleClosePopup }) => (
  <>
    <div className="popup-header" style={{ justifyContent: "space-between" }}>
      <div className="popup-header-left">
        <h2>Readiness</h2>
        <span>Knowing Our Numbers</span>
      </div>
      <button
        className="close-btn"
        onClick={() => handleClosePopup("readinessblue")}
        style={{ position: "relative" }}
      >
        {" "}
        <RxCross2 />{" "}
      </button>
    </div>
    <div className="popup-center">
      <span>
        <Image src={Coin} alt="Discovery Coins" width={25} height={25} />
        +150
      </span>
      <Image
        src={ReadinessBlue}
        alt="Readiness Pink"
        className="progress-popup-icon"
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
        Start (Use 2{" "}
        <Image src={Gems} alt="Discovery Coins" width={20} height={20} /> ){" "}
      </button>
      <div className="three-dots">
        <span style={{ color: "#FD6845", fontWeight: "700", fontSize: "14" }}>
          {" "}
          P.S. You cannot attempt quests after attempting this milestone.
        </span>
      </div>
    </div>
  </>
);

{
  /* Plant Popup */
}
const PlantPopupBox = ({ handleClosePopup }) => (
  <>
    <div className="popup-header">
      <h2>Plant</h2>
      <button className="close-btn" onClick={() => handleClosePopup("plant")}>
        {" "}
        <RxCross2 />{" "}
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
  </>
);

const TreePopupBox = ({ handleClosePopup }) => (
  <>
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
  </>
);
export default HomeAssignedChapter;
