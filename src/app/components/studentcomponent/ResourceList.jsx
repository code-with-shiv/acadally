"use client";
import React, { useEffect, useRef, useState } from "react";
import SubscriptionPopup from "../../components/studentcomponent/modal/SubscriptionPopup";
import Image from "next/image";
import backArrowImg from "../../../../public/images/studentimg/left.svg";
import Loader from "./Loader";
import Oops from "../../../../public/images/studentimg/oops.svg";
import Gems from "../../../../public/images/studentimg/Gems.svg";
import ResourceVideo from "../../../../public/images/studentimg/resourceVideo.svg";
import noResources from "../../../../public/images/studentimg/noResources.svg";
import ResourceFlashcard from "../../../../public/images/studentimg/resourceFlashcard.svg";
import ResourceReview from "../../../../public/images/studentimg/resourceReview.svg";
import { useRouter } from "next/navigation";
import axiosInstance from "../../auth";
import { RxCross2 } from "react-icons/rx";
import SuccesPopup from "../../../../public/images/studentimg/purchaseComplete.svg";
import ReviewQuest from "../../../../public/images/studentimg/ReviewQuest.svg";
import ReviewBooster from "../../../../public/images/studentimg/ReviewBooster.svg";
import ReviewMilestone from "../../../../public/images/studentimg/ReviewMilestone.svg";
import defaultProfileImage from "../../../../public/images/studentimg/userprofiledefault.svg";
import VideoTime from "../../../../public/images/studentimg/videoTime.svg";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";
import popupImg from "../../../../public/images/studentimg/CoinSparc.svg";
import Coin from "../../../../public/images/studentimg/Coin.svg";
import FreetrialOFF from "../../../../public/images/studentimg/freetrialOFF.svg";
import SubscriptionEnded from "../../../../public/images/studentimg/subscriptionEnded.svg";

// import SubscriptionSuccessPopup from "../../components/studentcomponent/modal/SubscriptionSuccessPopup";

import { useSubscriptionPayment } from "../../components/studentcomponent/studentapi/useSubscriptionPayment";
import ErrorPopup from "../../components/studentcomponent/modal/ErrorPopup";
import { reportIssueApi } from "../../components/studentcomponent/studentapi/reportIssueApi";

import SnapNotes from "../../components/studentcomponent/modal/SnapNotes";
import moengage from "@moengage/web-sdk";
import UnlockVideoPopup from "../../components/studentcomponent/modal/UnlockVideoPopup";

import ShowPlanPopupVas from "../../components/studentcomponent/modal/ShowPlanPopupVas";


import SubscriptionSuccessPopup from "../../components/studentcomponent/modal/SubscriptionSuccessPopup";
import ChatBotOpen from "../../components/studentcomponent/modal/ChatBotOpen";
import ChatBotScreen from "../../components/studentcomponent/modal/ChatBotScreen";
import { getStudentAllyIcon } from '../../components/studentcomponent/studentapi/studentapis';
import AcadallyProPopup from "../../components/studentcomponent/modal/AcadallyProPopup";
import { useVasSubscriptionPay } from "../../components/studentcomponent/studentapi/useVasSubscriptionPay";
import ResourceSuccessPopupVas from "../../components/studentcomponent/modal/ResourceSuccessVas";
import UpgradePlanPopup from "../../components/studentcomponent/modal/UpgradeSubscriptionPopup";
import { useUpgradeSubscription } from "../../components/studentcomponent/studentapi/useUpgradeSubscription";


const ResourceList = ({
  resourceData,
  topicName,
  chapterId,
  courseId,
  sectionId,
  home,
  topicId,
  chapterName,
  schoolId,
  subjectName,
  balanceData,
  setCallBuyHome,
  handleBuyGem,
  resourceValue,
  pageStatus,
  setReCall,
  studentId,
  setRecallResource,
  luId,
}) => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_LEAP_API_URL;
  const router = useRouter();
  const [isLoader, setIsloader] = useState(false);
  const [showAttemptPopup, setShowAttemptPopup] = useState(false);
  const [showBoosterPopup, setShowBoosterPopup] = useState(false);
  const [showreviewPopup, setShowReviewPopup] = useState(false);
  // const [showUpgardePopup, setShowUpgradePopup] = useState(false);
  const [reviewPopClaimShow, setReviewPopClaimShow] = useState(false);
  const [oopspopShow, setOopspopShow] = useState(false);
  const oopsPopupRef = useRef(null);
  const attemptPopupRef = useRef(null);
  const boosterPopupRef = useRef(null);
  const reviewPopupRef = useRef(null);
  const [showVideoPlayer, setShowVideoPlayer] = useState(false);
  const [showDownloadPopup, setShowDownloadPopup] = useState(false);
  const [currentDownloadIndex, setCurrentDownloadIndex] = useState(0);
  const [cardAnimation, setCardAnimation] = useState(""); // "slide-left" or "slide-right"
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isSubscriptionEndedPopUp, setIsSubscriptionEndedPopUp] =
    useState(false);
  const [freeTrialBtcNew1, setFreeTrialBtcNew1] = useState(false);
  // const [reCallUserData, setReCallUserData] = useState(0);
  // const [userData, setUserData] = useState(null);
  const [subscribeSuccessfulPopup, setSubscribeSuccessfulPopup] =
    useState(false);
  const [planData, setPlanData] = useState(null);
  const [isSubscriptionsPopup, setIsSubscriptionsPopup] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("yearly");
  const [isSubscriptionsData, setIsSubscriptionsData] = useState([]);
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoaderApi, setIsLoaderApi] = useState(false);
  
  // const [showPlanPopup, setShowPlanPopup] = useState(false);
  // const [resourceSuccessPopUp, setResourceSuccessPopUp] = useState(false);
  const [showFlashcard, setShowFlashcard] = useState(false);
  
  // const resourcesuccessPopupRef = useRef(null);
  
  
  // const [aiOpen, setAiOpen] = useState(false);
  //   const [acadAllyProPopup, setAcadAllyProPopup] = useState(false);
  //   const [allyIconUpdateTrigger, setAllyIconUpdateTrigger] = useState(0);
  //     const [chatIconUrl, setChatIconUrl] = useState(null);




  
                      const [aiOpen, setAiOpen] = useState(false);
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
                              console.log("Current ally icon:", iconData);
                               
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

  //   const fetchAllyIcon = async () => {
  //     try {
  //       const iconData = await getStudentAllyIcon();
  //       console.log("Current ally icon:", iconData);
         
  //       if (iconData?.status?.toLowerCase() === 'success' && iconData?.data) {
  //         setChatIconUrl(iconData.data); // Set the URL from the data field
  //       }
    
        
  //     } catch (error) {
  //       console.error("Failed to fetch ally icon:", error);
  //     }
  //   };
    
    
  //   useEffect(() => {
  //       fetchAllyIcon();
  //   }, [allyIconUpdateTrigger]); // Runs when userData changes
    
  

  // useEffect(() => {
  //   function handleClickOutside(event) {
  //     if (
  //       resourcesuccessPopupRef.current &&
  //       !resourcesuccessPopupRef.current.contains(event.target)
  //     ) {
  //       setResourceSuccessPopUp(false);
  //     }
  //   }
  //   if (resourceSuccessPopUp) {
  //     document.addEventListener("mousedown", handleClickOutside);
  //   }
  //   return () => {
  //     document.removeEventListener("mousedown", handleClickOutside);
  //   };
  // }, [resourceSuccessPopUp]);

  useEffect(() => {
    // We only need to manually trigger typesetting in special cases
    const timer = setTimeout(() => {
      const container = document.getElementById("mathjax-options-wrapper");
      if (
        container &&
        window.MathJax &&
        typeof window.MathJax.typesetPromise === "function"
      ) {
        window.MathJax.typesetPromise([container]).catch((err) =>
          console.error("MathJax typesetting failed:", err)
        );
      }
    }, 200); // Small delay to ensure content is rendered

    return () => clearTimeout(timer);
  }, [resourceData]);

  const { handlePayNow, isApiLoader } = useSubscriptionPayment({
    onSuccess: (plan) => {
      

      setReCallUserData((prev) => (prev == 1 ? 0 : 1));
      setShowFlashcard(false);
      setPlanData(plan);
      setSubscribeSuccessfulPopup(true);
      setIsSubscriptionsPopup(false);
      moengage.track_event("subscription_successful", {
        user_id: userData?.student_id || "",
        platform: "Web",
      });
    },
    onError: (msg, endpoint, param = null) => {
      // showApiError(endpoint, msg, param);
      console.error(endpoint, msg);
    },
    onUserUpdate: (user) => {
      setReCallUserData((prev) => (prev == 1 ? 0 : 1));
    },
    getPlans: () => isSubscriptionsData?.data?.available_plans || [],
  });

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
  };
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
          setRecallResource((prev) => (prev === 1 ? 0 : 1));
          setResourceSuccessPopUp(false);
        }, 1000);
      },
      onError: (msg, endpoint, param) => {
        // showApiError(endpoint, msg, param);
      },
    });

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
    const fetchPlans = async () => {
      try {
        const response = await axiosInstance.get("/studentapis/get_plans");
        // Handle your response here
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
      setIsloader(true);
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
      } catch (error) {
        setUserData([]);
        console.error("Error loading user data:", error);
      } finally {
        setIsloader(false);
      }
    };

    getUserData();
  }, [reCallUserData]);

  const reviewClaimPopupRef = useRef(null);
  useEffect(() => {
    const storedReview = localStorage.getItem("review");
    if (storedReview) {
      setReviewPopClaimShow(true);
    }
  }, []);

  const handleCloseClaimShow = () => {
    const storedReviewClaim = localStorage.getItem("review");

    if (storedReviewClaim) {
      localStorage.setItem("storedReviewclaim", storedReviewClaim);
      setReCall((prevState) => (prevState === 0 ? 1 : 0));
    }
    localStorage.removeItem("review");
    setReviewPopClaimShow(false);
  };

  const handleGoBack = () => {
    const resourceInfo = resourceData?.data[0];

    if (!resourceInfo) {
      handleResourceNavigation();
      return;
    }
    handleResourceNavigation();
  };

  const handleVideos = () => {
    const resourceInfo = resourceData?.data[0];
    if (resourceInfo.having_PE) {
      setShowAttemptPopup(true);
    } else if (
      resourceInfo.having_PAA &&
      resourceInfo.topic_state !== "master"
    ) {
      setShowBoosterPopup(true);
    } else {
      setShowVideoPlayer(false);
    }
  };
  // Add this helper function to handle navigation
  const handleResourceNavigation = () => {
    if (pageStatus == "booster") {
      handleBoosterRedirect();
    } else if (pageStatus == "progress") {
      setIsloader(true);
      const queryParams = new URLSearchParams({
        chapterid: chapterId,
        courseid: courseId,
      });
      // pageStatus
      router.push(`/student/progresschapter?${queryParams.toString()}`);
    } else if (pageStatus == "homequest") {
      setIsloader(true);
      router.push(`/student?courseId=${courseId}&chapterId=${topicId}1`);
    } else {
      setIsloader(true);
      const queryParams = new URLSearchParams({
        chapterid: chapterId,
        sectionid: sectionId,
        courseid: courseId,
        chaptername: chapterName,
        home: resourceValue,
        schoolid: schoolId,
        subjectname: subjectName,
      });
      // pageStatus
      router.push(`/student/resources?${queryParams.toString()}`);
    }
  };
  const handleQuestQuiz = async (
    topicId,
    required_gem,
    rewardAwarded,
    topicName,
    schoolId,
    sectionId,
    is_topic_submit,
    is_topic_saved,
    chapterName,
    subjectName
  ) => {
    setIsloader(true);
    const userid = localStorage.getItem("user_id");
    const key = `${userid}_${schoolId}_${chapterId}_${topicId}_Quest`;
    localStorage.removeItem(`quizResponses_${key}`);
    localStorage.setItem("reward_awarded", rewardAwarded);
    const totalGems = balanceData?.data?.cur_gems;

    let redirectUrl = `/student/testenvironment?schoolId=${schoolId}&&chapterId=${chapterId}&courseId=${courseId}&sectionId=${sectionId}&startGems=${required_gem}&topicId=${topicId}&popupType=Quest&home=3&resourceValue=${resourceValue}&chapterName=${chapterName}&topic=${topicName}&pagestatus=${pageStatus}&subject=${subjectName}`;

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
          if (is_topic_submit == false && totalGems < required_gem) {
            setIsloader(false);
            setOopspopShow(true);
          } else{
            // if (is_topic_submit == false) {
            router.push(redirectUrl);
          }
        } else {
          if (is_topic_submit == false) {
            if (user?.subscription_id == null) {
              setFreeTrialBtcNew1(true);
            } else {
              setIsSubscriptionEndedPopUp(true);
            }
          }
        }
      }
    } catch (err) {
      showApiError(`/studentapis/fetch_user_detail`, err);
      console.error("Error fetching user details:", err);
    }
  };
  useEffect(() => {
    function handleClickOutside(event) {
      if (isLoader) {
        return;
      }
      // For oops popup
      if (
        oopspopShow &&
        oopsPopupRef.current &&
        !oopsPopupRef.current.contains(event.target)
      ) {
        setOopspopShow(false);
      }
      // For attempt popup
      if (
        showAttemptPopup &&
        attemptPopupRef.current &&
        !attemptPopupRef.current.contains(event.target)
      ) {
        setShowAttemptPopup(false);
      }
      // For booster popup
      if (
        showBoosterPopup &&
        boosterPopupRef.current &&
        !boosterPopupRef.current.contains(event.target)
      ) {
        setShowBoosterPopup(false);
      }
      if (
        showreviewPopup &&
        reviewPopupRef.current &&
        !reviewPopupRef.current.contains(event.target)
      ) {
        setShowReviewPopup(false);
      }

      if (
        reviewPopClaimShow &&
        reviewClaimPopupRef.current &&
        !reviewClaimPopupRef.current.contains(event.target)
      ) {
        handleCloseClaimShow();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [
    oopspopShow,
    showAttemptPopup,
    showBoosterPopup,
    isLoader,
    reviewPopClaimShow,
  ]);

  const handleBoosterRedirect = async () => {
    setIsloader(true);
    const isBoosterlu_ids = (() => {
      const topicLus = resourceData?.data[0]?.topic_lus;
      if (!Array.isArray(topicLus)) return [];

      // Check if first element is a string or object
      if (typeof topicLus[0] === "string") {
        // Array of strings: ['LU005313']
        return topicLus;
      } else if (topicLus[0]?.lu_id) {
        // Array of objects: [{lu_id: 'LU005313'}]
        return topicLus.map((lu) => lu.lu_id);
      }

      return [];
    })();
    try {
      const response = await axiosInstance.post("/test_generator/start_paa", {
        section_id: sectionId,
        course_id: courseId,
        chapter_id: chapterId,
        topic_id: topicId,
        lu_ids: isBoosterlu_ids,
        subject_name: subjectName,
        chapter_name: chapterName,
        topic_name: topicName,
      });

      if (response?.data?.status?.toLowerCase() == "success") {
        localStorage.setItem("paa", JSON.stringify(response.data));
        const url = `/student/booster?home=3&resourceValue=${resourceValue}&pagestatus=${pageStatus}&showstaticpopup=1${
          luId ? `&lu_id=${luId}` : ""
        }`;
        router.push(url);
      }
    } catch (error) {
      setIsloader(false);
      showApiError(`/test_generator/start_paa`, error, {
        section_id: sectionId,
        course_id: courseId,
        chapter_id: chapterId,
        topic_id: topicId,
        lu_ids: isBoosterlu_ids,
        subject_name: subjectName,
        chapter_name: chapterName,
        topic_name: topicName,
      });
      console.error("Error starting PAA test:", error);
    }
  };
  const reviewCardIcons = {
    PE: ReviewQuest,
    PAA: ReviewBooster,
    CLT: ReviewMilestone,
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleDateString("en-GB");
  };

  const handleReviewClick = (testType) => {
    setIsloader(true);
    if (testType == "PE") {
      router.push(
        `/student/reviewmyattempt?school_id=${schoolId}&section_id=${sectionId}&course_id=${courseId}&test_type=${testType}&chapter_id=${chapterId}&topic_id=${topicId}&home=3&resourceValue=${resourceValue}&chapterName=${chapterName}&topic=${topicName}&pagestatus=${pageStatus}&subject=${subjectName}`
      );
    } else if (testType == "CLT") {
      // Handle both formats: array of strings or array of objects with lu_id
      const lu_ids_on_that_topic = (() => {
        const topicLus = resourceData?.data[0]?.topic_lus;
        if (!Array.isArray(topicLus)) return "";

        // Check if first element is a string or object
        if (typeof topicLus[0] == "string") {
          return topicLus.join(",");
        } else if (topicLus[0]?.lu_id) {
          return topicLus.map((lu) => lu.lu_id).join(",");
        }
        return "";
      })();
      router.push(
        `/student/reviewquestion?schoolId=${schoolId}&&chapterId=${chapterId}&courseId=${courseId}&sectionId=${sectionId}&home=3&resourceValue=${resourceValue}&topicId=${topicId}&lu_ids=${lu_ids_on_that_topic}&topicname=${topicName}&chapterName=${chapterName}&pagestatus=${pageStatus}&subject=${subjectName}`
      );
    } else if (testType == "PAA") {
      const url = `/student/boosterreview?&chapterid=${chapterId}&sectionid=${sectionId}&courseid=${courseId}&topicid=${topicId}&home=3&resourceValue=${resourceValue}&pagestatus=${pageStatus}&chapterName=${chapterName}&topic=${topicName}&subject=${subjectName}${
        luId ? `&lu_id=${luId}` : ""
      }`;
      router.push(url);
    }
  };
  // for video
  const videoList =
    resourceData?.data[0]?.video_urls.map((url, index) => ({
      title: `${resourceData.data[0].topic_name} - Part ${index + 1}`,
      videoUrl: url,
    })) || [];

  const [current, setCurrent] = useState(0);
  const [thumbnails, setThumbnails] = useState(
    Array(videoList.length).fill("")
  );
  const [durations, setDurations] = useState(Array(videoList.length).fill(""));
  const hiddenVideoRef = useRef(null);

  useEffect(() => {
    videoList.forEach((video, idx) => {
      const vid = document.createElement("video");
      vid.src = video.videoUrl;
      vid.crossOrigin = "anonymous";
      vid.onloadedmetadata = () => {
        // Duration
        const d = vid.duration;
        const min = Math.floor(d / 60);
        const sec = Math.floor(d % 60)
          .toString()
          .padStart(2, "0");
        setDurations((durations) => {
          const copy = [...durations];
          copy[idx] = `${min}:${sec}`;
          return copy;
        });
        // Thumbnail
        vid.currentTime = 3;
      };
      vid.onseeked = () => {
        const canvas = document.createElement("canvas");
        canvas.width = vid.videoWidth;
        canvas.height = vid.videoHeight;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(vid, 0, 0, canvas.width, canvas.height);
        const thumb = canvas.toDataURL("image/png");
        setThumbnails((thumbnails) => {
          const copy = [...thumbnails];
          copy[idx] = thumb;
          return copy;
        });
      };
    });
  }, []);

  // Dummy download cards data (replace with your real data)
  const downloadCards = [
    {
      title: "Commutative Property of Addition of Integers (LU ame)",
      description:
        "A number ‘s’ is called irrational, if it can not be written in the form p/q. Where, p and q are integers and q (is not equal to) 0.",
      image: defaultProfileImage,
    },
    {
      title: "Another Download Card",
      description:
        "Description for another download cardnumber ‘s’ is called irrational, if it can not be written in the form p/q. Where, p and q .",
      image: defaultProfileImage,
    },
    {
      title: "Commutative Property of Addition of Integers (LU ame)",
      description:
        "A number ‘s’ is called irrational, if it can not be written in the form p/q. Where, p and q are integers and q (is not equal to) 0.",
      image: defaultProfileImage,
    },
    {
      title: "Another Download Card",
      description:
        "Description for another download cardnumber ‘s’ is called irrational, if it can not be written in the form p/q. Where, p and q .",
      image: defaultProfileImage,
    },
  ];
  const handlePrevDownload = () => {
    setCardAnimation("slide-right");
    setTimeout(() => {
      setCurrentDownloadIndex((prev) =>
        prev === 0 ? downloadCards.length - 1 : prev - 1
      );
      setCardAnimation("active");
    }, 350);
  };

  const handleNextDownload = () => {
    setCardAnimation("slide-left");
    setTimeout(() => {
      setCurrentDownloadIndex((prev) =>
        prev === downloadCards.length - 1 ? 0 : prev + 1
      );
      setCardAnimation("active");
    }, 350);
  };

  // On popup open, always set to active
  useEffect(() => {
    if (showDownloadPopup) setCardAnimation("active");
  }, [showDownloadPopup]);

  return resourceData?.data[0]?.video_count == 0 &&
    resourceData?.data[0]?.review_card?.length == 0 &&
    resourceData?.data[0]?.topic_lus?.length == 0 ? (
    <div className="profile-container">
      <div className="profile-back-arrow">
        <span onClick={handleGoBack} style={{ cursor: "pointer" }}>
          <Image src={backArrowImg} alt="Back" />
        </span>
        <h2 className="progresstitle" style={{ margin: "0px" }}>
          {topicName}
        </h2>
      </div>
      <div className="popup-center">
        <Image
          src={noResources}
          alt="Readiness Pink"
          className="progress-popup-icon"
          width={250}
          height={250}
        />
      </div>

      <div className="progress-chapter-static-content" width="40%">
        <h3>Hey Explorer!</h3>
        <p>
          Once you attempt quizzes on this topic, you&apos;ll be able to review
          your attempts here.
        </p>
      </div>
    </div>
  ) : (
    <>
      <div className="profile-container">
        {showVideoPlayer ? (
          <>
            <div
              className="profile-back-arrow"
              style={{
                position: "relative",
                zIndex: "1",
                margin: "0px",
                top: "20px",
                left: "20px",
              }}
            >
              <span
                style={{ cursor: "pointer" }}
                onClick={() => handleVideos()}
              >
                <Image src={backArrowImg} alt="Back" />
              </span>
            </div>
            <div className="resourceVideoContainer">
              <video
                width="100%"
                height="400"
                src={videoList[current].videoUrl}
                controls
                controlsList="nodownload"
                style={{
                  display: "block",
                  width: "100%",
                  background: "#222",
                  border: "none",
                }}
                title={videoList[current].title}
              ></video>
            </div>
            <h2 className="videoTitle">{videoList[current].title}</h2>
            <video
              ref={hiddenVideoRef}
              src={videoList[current].videoUrl}
              style={{ display: "none" }}
              crossOrigin="anonymous"
            />

            {videoList
              .map((video, idx) => ({ ...video, idx }))
              .filter((video) => video.idx !== current)
              .map((video) => (
                <div
                  key={video.idx}
                  className="videoBoxCard"
                  style={{
                    border:
                      video.idx === current ? "2px solid #2196f3" : "none",
                  }}
                  onClick={() => setCurrent(video.idx)}
                >
                  <Image
                    src={
                      thumbnails[video.idx] ||
                      "/images/studentimg/default-thumb.png"
                    }
                    alt="thumbnail"
                    className="videoBoxImage"
                  />

                  <div className="videoBoxCardcontent" style={{ flex: 1 }}>
                    <p>{video.title}</p>

                    <div
                      className="videoTime"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        marginTop: 4,
                        gap: "5px",
                      }}
                    >
                      <Image
                        src={VideoTime}
                        alt="Time"
                        width={20}
                        height={20}
                      />
                      <span style={{ fontSize: 14, color: "#888" }}>
                        {durations[video.idx] || "--:--"}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
          </>
        ) : (
          <>
            <div className="profile-back-arrow">
              <span onClick={handleGoBack} style={{ cursor: "pointer" }}>
                <Image src={backArrowImg} alt="Back" />
              </span>
              <h2 className="progresstitle" style={{ margin: "0px" }}>
                {topicName}
              </h2>
            </div>
            {resourceData?.data[0]?.video_count > 0 && (
              <div className="resourcesContainerTopic">
                <div style={{ display: "flex", alignItems: "center" }}>
                  <Image
                    src={ResourceVideo}
                    alt="icon"
                    width={120}
                    height={100}
                    style={{ marginRight: 5 }}
                  />
                  <div style={{ width: "100%", padding: "20px" }}>
                    <div className="resourceTitle">Videos</div>

                    <div className="resourceDescription">
                      <div className="resourceDescriptionText">
                        <p> Video: {resourceData?.data[0]?.video_count}</p>
                      </div>
                      {/* resourceData?.data[0]?.is_valid_plan  */}
                      {resourceData?.data[0]?.video_count > 0 && (
                        <button
                          className="viewResourceButton"
                          onClick={() => {
                            if (
                              userData?.is_b2c == true &&
                              userData?.is_valid_plan == false
                            ) {
                              // Check if video_urls is empty
                              const videoUrls =
                                resourceData?.data[0]?.video_urls;
                              if (
                                Array.isArray(videoUrls) &&
                                videoUrls.length === 0
                              ) {
                                if (userData?.subscription_id == null) {
                                  setFreeTrialBtcNew1(true); // Show free trial expired popup
                                } else {
                                  setIsSubscriptionEndedPopUp(true); // Show subscription ended popup
                                }
                                return;
                              }
                            }
                            // // Default logic
                            // resourceData?.data[0]?.is_valid_plan
                            //   ? setShowVideoPlayer(true)
                            //   : setShowUpgradePopup(true);

                             // B2B user logic (when is_b2c is false) - Your current case
                        if (resourceData?.data[0]?.is_valid_plan && resourceData?.data[0]?.video_access) {
                          // User has valid plan and video access - play video
                          setShowVideoPlayer(true);
                        } else {
                          // User doesn't have valid plan or video access - show upgrade popup
                          setShowUpgradePopup(true);
                        }
                          }}
                        >
                          <span>
                            Watch Videos
                            <FiChevronRight
                              style={{ color: "#FF8A00", fontSize: 18 }}
                            />
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {resourceData?.data[0]?.lus?.length > 0 && (
              <div className="resourcesContainerTopic">
                <div style={{ display: "flex", alignItems: "center" }}>
                  <Image
                    src={ResourceFlashcard}
                    alt="icon"
                    width={120}
                    height={100}
                    style={{ marginRight: 5 }}
                  />
                  <div style={{ width: "100%", padding: "20px" }}>
                    <div className="resourceTitle">SnapNotes</div>

                    <div className="resourceDescription">
                      <div className="resourceDescriptionText">
                        <p>{resourceData?.data[0]?.lus?.length} SnapNotes</p>
                      </div>
                      {resourceData?.data[0]?.lus?.length > 0 && (
                        <button
                          className="viewResourceButton"
                          onClick={() => setShowFlashcard(true)}
                        >
                          <span>
                            View Snap Notes
                            <FiChevronRight
                              style={{ color: "#FF8A00", fontSize: 18 }}
                            />
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
            {resourceData?.data[0]?.review_card?.length > 0 && (
              <div className="resourcesContainerTopic">
                <div style={{ display: "flex", alignItems: "center" }}>
                  <Image
                    src={ResourceReview}
                    alt="icon"
                    width={120}
                    height={100}
                    style={{ marginRight: 5 }}
                  />
                  <div style={{ width: "100%", padding: "20px" }}>
                    <div className="resourceTitle">Review Attempts</div>

                    <div className="resourceDescription">
                      <div className="resourceDescriptionText">
                        <p>
                          Activity: {resourceData?.data[0]?.review_card?.length}
                        </p>
                      </div>
                      {resourceData?.data[0]?.review_card?.length > 0 && (
                        <button
                          className="viewResourceButton"
                          onClick={() => setShowReviewPopup(true)}
                        >
                          <span>
                            Review Attempts
                            <FiChevronRight
                              style={{ color: "#FF8A00", fontSize: 18 }}
                            />
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "50px",
          }}
        >
          <div></div>
          {(resourceData?.data[0]?.having_PE ||
            resourceData?.data[0]?.having_PAA) && (
            <>
              {(() => {
                if (resourceData?.data[0]?.having_PE) {
                  return (
                    <button
                      className="understood-btn"
                      style={{ width: "250px" }}
                      onClick={() =>
                        handleQuestQuiz(
                          topicId,
                          resourceData.data[0].required_gem,
                          resourceData.data[0].reward_awarded,
                          resourceData.data[0].topic_name,
                          schoolId,
                          sectionId,
                          resourceData.data[0].is_topic_submit,
                          resourceData.data[0].is_topic_open,
                          chapterName,
                          subjectName
                        )
                      }
                    >
                      {resourceData?.data[0]?.is_topic_open ? (
                        "Resume Quest"
                      ) : (
                        <span className="quest-button-content">
                          Start Quest 
                          (Use {resourceData?.data[0]?.required_gem}
                          <Image
                            src={Gems}
                            alt="Gems"
                            width={15}
                            height={15}
                            style={{
                              verticalAlign: "middle",
                              marginLeft: "4px",
                            }}
                          />
                          )
                        </span>
                      )}
                    </button>
                  );
                } else if (
                  // Demo environment: only check having_PAA
                  API_BASE_URL && (API_BASE_URL.includes("demo") || API_BASE_URL.includes("emrs"))
                    ? resourceData?.data[0]?.having_PAA
                    : // Production environment: check both having_PAA and topic_button_disable
                      resourceData?.data[0]?.having_PAA &&
                      resourceData?.data[0]?.topic_button_disable == false
                ) {
                  return (
                    <button
                      className="btn-rgt"
                      style={{ width: "200px" }}
                      onClick={() => handleBoosterRedirect()}
                    >
                      Start Booster
                    </button>
                  );
                }
              })()}
            </>
          )}
        </div>
        <SnapNotes
          isOpen={showFlashcard}
          onClose={() => setShowFlashcard(false)}
          rFeedbackData={resourceData?.data[0]?.lus || []}
          // Add these new props:
          revId={topicId}
          sectionId={sectionId}
          setIsLoader={setIsloader}
          review_name={topicName}
          subject_name={subjectName}
          // Props for quest/booster functionality:
          resourceData={resourceData}
          handleQuestQuiz={handleQuestQuiz}
          handleBoosterRedirect={handleBoosterRedirect}
          balanceData={balanceData}
          chapterId={chapterId}
          courseId={courseId}
          schoolId={schoolId}
          chapterName={chapterName}
          userData={userData}
          setFreeTrialBtcNew1={setFreeTrialBtcNew1}
          setIsSubscriptionEndedPopUp={setIsSubscriptionEndedPopUp}
          setShowVideoPlayer={setShowVideoPlayer}
          setShowUpgradePopup={setShowUpgradePopup}
        />

        <UnlockVideoPopup
          open={showUpgardePopup}
          onClose={() => setShowUpgradePopup(false)}
          setAcadAllyProPopup={setAcadAllyProPopup}
        />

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

      <ChatBotScreen isOpen={aiOpen} onToggle={() => setAiOpen(!aiOpen)} chatIconUrl={chatIconUrl} onAllyIconUpdate={() => setAllyIconUpdateTrigger(prev => prev + 1)} setAcadAllyProPopup ={setAcadAllyProPopup} userData={userData} setIsSubscriptionsPopup={setIsSubscriptionsPopup} 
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
          onPayNow={(new_plan_id,appliedCoupon,amount) =>
            handlePayNowUpgrade(new_plan_id,appliedCoupon, amount)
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



        {showAttemptPopup && (
          <div className="popup-overlay">
            <div
              className="quiz-popup-box"
              style={{ maxWidth: "350px" }}
              ref={attemptPopupRef}
            >
              <h3>Hey Explorer!</h3>
              <p>
                Now that you’ve prepared this topic, do you want to attempt its
                quest?
              </p>

              <div className="quiz-popup-btn">
                <button
                  onClick={() => {
                    setShowVideoPlayer(false);
                    setShowAttemptPopup(false);
                  }}
                  className="cancel-btn"
                >
                  Later
                </button>
                <button
                  onClick={() =>
                    handleQuestQuiz(
                      topicId,
                      resourceData.data[0].required_gem,
                      resourceData.data[0].reward_awarded,
                      resourceData.data[0].topic_name,
                      schoolId,
                      sectionId,
                      resourceData.data[0].is_topic_submit,
                      resourceData.data[0].is_topic_open,
                      chapterName,
                      subjectName
                    )
                  }
                  className="yes-btn"
                >
                  Attempt
                </button>
              </div>
            </div>
          </div>
        )}

        {oopspopShow && (
          <div className="popup-overlay">
            <div className="popup-box oops-popup" ref={oopsPopupRef}>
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
                  You need 1 gems to attempt this quiz. Buy them using discovery
                  coins.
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
          </div>
        )}

        {/* Second Popup */}
        {showBoosterPopup && (
          <div className="popup-overlay">
            <div
              className="quiz-popup-box"
              style={{ maxWidth: "350px" }}
              ref={boosterPopupRef}
            >
              <h3>Hey Explorer!</h3>
              <p>
                Now that you’ve prepared this topic, do you want to attempt its
                booster?
              </p>
              {/* handleResourceNavigation() */}
              <div className="quiz-popup-btn">
                <button
                  onClick={() => {
                    setShowVideoPlayer(false);
                    setShowBoosterPopup(false);
                  }}
                  className="btn-lft"
                >
                  Later
                </button>
                <button
                  onClick={() => handleBoosterRedirect()}
                  className="btn-rgt"
                >
                  Boost
                </button>
              </div>
            </div>
          </div>
        )}

        {showreviewPopup && (
          <div className="popup-overlay">
            <div className="popup-box" style={{ maxWidth: "450px" }}>
              <div
                className="popup-header"
                style={{ justifyContent: "space-between" }}
                ref={reviewPopupRef}
              >
                <h2>{topicName}</h2>
                <button
                  className="close-btn"
                  style={{ position: "relative" }}
                  onClick={() => setShowReviewPopup(false)}
                >
                  <RxCross2 />
                </button>
              </div>
              <div>
                {resourceData?.data[0]?.review_card?.map((review, index) => (
                  <div
                    className="reviewPopupQuizList"
                    key={`${review.test_type}-${index}`}
                  >
                    <div className="reviewPopupQuizListContent-box">
                      <div className="cardimg">
                        <Image
                          src={reviewCardIcons[review.test_type]}
                          alt={`${review.test_type} Icon`}
                          width={30}
                          height={30}
                          className="responsive-img1"
                        />
                      </div>
                      <div className="reviewPopupQuizListContent">
                        <p>
                          {review.test_type == "PE"
                            ? "Quest"
                            : review.test_type == "PAA"
                            ? "Booster"
                            : review.test_type == "CLT"
                            ? "Milestone"
                            : ""}
                        </p>
                        <span>{formatTimestamp(review.timestamp)}</span>
                      </div>
                    </div>
                    <button
                      className="next-btn"
                      style={{ padding: "7px", width: "100px" }}
                      onClick={() =>
                        handleReviewClick(review.test_type, review.timestamp)
                      }
                    >
                      Review
                    </button>
                  </div>
                ))}
              </div>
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
                  You have earned {localStorage.getItem("review")} discovery
                  coins for reviewing your attempt.
                </p>
                <button className="claim-btn" onClick={handleCloseClaimShow}>
                  Claim
                </button>
              </div>
            </div>
          </div>
        )}

        {isSubscriptionsPopup && (
          <SubscriptionPopup
            // open={isSubscriptionsPopup}
            // onClose={() => setIsSubscriptionsPopup(false)}
            // plansData={isSubscriptionsData.data}
            // selectedPlan={selectedPlan}
            // onSelectPlan={handlePlanSelect}
            // // onPayNow={handlePayNow}
            // // onPayNow={() => handlePayNow(selectedPlan, userData)}
            // onPayNow={(appliedCoupon) =>
            //   handlePayNow(selectedPlan, userData, appliedCoupon)
            // }
            open={isSubscriptionsPopup}
    onClose={() => setIsSubscriptionsPopup(false)}
    plansData={isSubscriptionsData.data}
    onPayNow={(planId,appliedCoupon,amount) => {
      console.log('Received planId in HomeAssignedChapter:', planId);
      console.log('Type of planId:', typeof planId);
      handlePayNow(planId,appliedCoupon,amount);
    }}
          />
        )}
        {freeTrialBtcNew1 && (
          <div className="modal-overlay">
            <div className="b2c-modalPopup">
              <div className="popup-header">
                <h2></h2>
                <button
                  className="close-btn"
                  style={{ top: "0px" }}
                  onClick={() => {
                    setFreeTrialBtcNew1(false);
                    setIsloader(false);
                  }}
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
                    setFreeTrialBtcNew1(false);
                    setIsloader(false);
                  }}
                >
                  Subscribe Now
                </button>
              </div>
            </div>
          </div>
        )}

        {subscribeSuccessfulPopup && planData && (
          <SubscriptionSuccessPopup
            open={subscribeSuccessfulPopup}
            onClose={() => setSubscribeSuccessfulPopup(false)}
            plan={planData} // pass the plan object for the bought plan
            type="buy"
          />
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
          </div>
        )}

        {showErrorPopup && (
          <ErrorPopup
            message={errorMessage}
            onClose={() => setShowErrorPopup(false)}
            onReportIssue={handleReportIssue}
            loading={isLoaderApi}
          />
        )}

        {showDownloadPopup && (
          <div className="popup-overlay">
            {/* Left Arrow */}
            <button onClick={handlePrevDownload} className="flashCardLeftBtn">
              <FiChevronLeft />
            </button>

            <div
              className={`flashcard-popup-box  flashcard-animate ${
                cardAnimation || "active"
              }`}
            >
              <div
                className="popup-header"
                style={{ justifyContent: "space-between" }}
              >
                <div className="popup-header-left">
                  <h3
                    style={{
                      color: "#FF8A00",
                      textAlign: "center",
                      marginBottom: 12,
                    }}
                  >
                    {downloadCards[currentDownloadIndex].title}
                  </h3>
                </div>

                <button
                  className="close-btn"
                  onClick={() => setShowDownloadPopup(false)}
                  style={{ position: "relative" }}
                >
                  <RxCross2 />
                </button>
              </div>

              <div style={{ flex: 1, width: "100%" }}>
                <p style={{ textAlign: "center", marginBottom: 24 }}>
                  {downloadCards[currentDownloadIndex].description}
                </p>
                {/* Place your image or other content here if needed */}
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <Image
                    src={downloadCards[currentDownloadIndex].image}
                    alt="Download"
                    width={180}
                    height={180}
                    style={{ objectFit: "contain", borderRadius: 12 }}
                  />
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  width: "100%",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginTop: "auto", // This pushes it to the bottom
                  paddingBottom: 10,
                }}
              >
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    gap: "10px",
                  }}
                >
                  <div>
                    {downloadCards.map((_, idx) => (
                      <span
                        key={idx}
                        style={{
                          display: "inline-block",
                          width: idx === currentDownloadIndex ? 20 : 8,
                          height: 8,
                          borderRadius: 8,
                          background:
                            idx === currentDownloadIndex ? "#FF8A00" : "#ccc",
                          margin: "0 3px 0px 0",
                          transition: "width 0.2s",
                        }}
                      />
                    ))}
                  </div>

                  <span
                    className={`bookmark-icon ${isBookmarked ? "active" : ""}`}
                    onClick={() => setIsBookmarked((prev) => !prev)}
                  >
                    {isBookmarked ? (
                      <BsBookmarkFill color="#FF8A00" />
                    ) : (
                      <BsBookmark color="#FF8A00" />
                    )}
                  </span>
                </div>
                <div
                  style={{
                    flex: 2,
                    display: "flex",
                    justifyContent: "flex-end",
                    alignItems: "center",
                  }}
                >
                  <button className="btn-lft" style={{ width: "160px" }}>
                    Attempt Quest
                  </button>
                </div>
              </div>
            </div>

            <button onClick={handleNextDownload} className="flashCardRightBtn">
              <FiChevronRight />
            </button>
          </div>
        )}
        {isLoader || isApiLoader || isVasApiLoader || isApiLoaderUp ? <Loader /> : ""}
        
      </div>
    </>
  );
};

export default ResourceList;
