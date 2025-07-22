"use client";
import Image from "next/image";
import React, { useState, useRef, useEffect } from "react";
import SubscriptionPopup from "../../components/studentcomponent/modal/SubscriptionPopup";
import { useRouter } from "next/navigation";
import Loader from "../../components/studentcomponent/Loader";
import ProgressPlant from "../../../../public/images/studentimg/ProgressNewPlant.svg";
import ProgressHalfPlant from "../../../../public/images/studentimg/ProgressHalfPlant.svg";
import ProgressTree from "../../../../public/images/studentimg/ProgressNewTree.svg";
import ProgressFruitTree from "../../../../public/images/studentimg/ProgressFruitTree.svg";
import InfoTooltip from "../../../../public/images/studentimg/InfoTooltip.svg";
import NoIcon from "../../../../public/images/studentimg/NoIcon.svg";
import ProficientIcon from "../../../../public/images/studentimg/ProficientIcon.svg";
import BeginnerIcon from "../../../../public/images/studentimg/BeginnerIcon.svg";
import DevelopingIcon from "../../../../public/images/studentimg/DevelopingIcon.svg";
import MasterIcon from "../../../../public/images/studentimg/MasterIcon.svg";
import ChapterLoading from "../../../../public/images/studentimg/chapterLoading.svg";

import axiosInstance from "../../auth";
import { RxCross2 } from "react-icons/rx";
import Bookrocket from "../../../../public/images/studentimg/bookrocket.svg";
import SubscriptionEnded from "../../../../public/images/studentimg/subscriptionEnded.svg";
import SubscriptionSuccessPopup from "../../components/studentcomponent/modal/SubscriptionSuccessPopup";
import { useSubscriptionPayment } from "../../components/studentcomponent/studentapi/useSubscriptionPayment";
import ErrorPopup from "../../components/studentcomponent/modal/ErrorPopup";
import { reportIssueApi } from "../../components/studentcomponent/studentapi/reportIssueApi";
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

const Progress = ({
  progressData,
  setProgressChapterData,
  setProgressChapterDataTab,
  setProgressChapterRight,
  courseId,
  studentId,
  setNewCourseId,
  setProgressCall,
  setReCallCard,
}) => {
  const router = useRouter();
  const [isLoader, setIsLoader] = useState(false);
  const [isPopupOpenTooltip, setIsPopupOpenTooltip] = useState(false);
  const [userData, setUserData] = useState([]);
  const [btcpopupstartchapter, setBtcPopupStartChapter] = useState(false);
  const [reamingTopics, setReamingTopics] = useState(0);
  const [reamingChapter, setReamingChapter] = useState("");
  const [popUpStatus, setPopUpStatus] = useState(false);
  const popupStartChapterRef = useRef(null);
  const [btcPopupStartChapterDetails, setBtcPopupStartChapterDetails] =
    useState([]);
  const [freeTrialBtc2, setFreeTrialBtc2] = useState(false);
  const [reCallUserData, setReCallUserData] = useState(0);
  const [isSubscriptionEndedPopUp, setIsSubscriptionEndedPopUp] =
    useState(false);
  const [subscribeSuccessfulPopup, setSubscribeSuccessfulPopup] =
    useState(false);
  const [planData, setPlanData] = useState(null);
  const [chapterIdStatus, setChapterIdStatus] = useState(0);
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoaderApi, setIsLoaderApi] = useState(false);

  // Mapping sequence values to images
  const imageMap = {
    0: ProgressPlant,
    1: ProgressHalfPlant,
    2: ProgressTree,
    3: ProgressFruitTree,
  };
  const popupRef = useRef(null);

  const [isSubscriptionsPopup, setIsSubscriptionsPopup] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("yearly");
  const [isSubscriptionsData, setIsSubscriptionsData] = useState([]);
const [showSetupPopup, setShowSetupPopup] = useState(false);
const [currentSetupStep, setCurrentSetupStep] = useState(1);
const [setupProgress, setSetupProgress] = useState(25);
const pollIntervalRef = useRef(null);
  // Add this data array for the setup steps
const setupSteps = [
  { id: 1, title: "Setting up Readiness Quiz", progress: 25 },
  { id: 2, title: "Preparing Milestone", progress: 50 },
  { id: 3, title: "Creating Topic Quests", progress: 75 },
  { id: 4, title: "Building Chapter Journey", progress: 100 }
];
const [setupStatusData, setSetupStatusData] = useState(null);

const [blinkingDots, setBlinkingDots] = useState(".");

useEffect(() => {
  const dotsArr = [".", "..", "..."];
  let idx = 0;
  const interval = setInterval(() => {
    idx = (idx + 1) % dotsArr.length;
    setBlinkingDots(dotsArr[idx]);
  }, 500); // Change speed as needed

  return () => clearInterval(interval);
}, []);

// useEffect(() => {
//   if (showSetupPopup) {
//     const interval = setInterval(() => {
//       setCurrentSetupStep(prev => {
//         if (prev < 4) {
//           const nextStep = prev + 1;
//           setSetupProgress(setupSteps[nextStep - 1].progress);
//           return nextStep;
//         } else {
//           clearInterval(interval);
//           return prev;
//         }
//       });
//     }, 2000); // 2 seconds per step
//     return () => clearInterval(interval);
//   }
// }, [showSetupPopup]);
// Add this function to trigger the popup (you can call this from any button/action)
const handleShowSetupPopup = () => {
  setCurrentSetupStep(1);
  setSetupProgress(25);
  setShowSetupPopup(true);
};







  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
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

  const showApiError = (apiUrl, error, requestData = null) => {
    console.log(error);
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
        reviewChapterName: "001",
        reviewTopicName: "001",
        reviewSubjectName: courseId,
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
        console.log("Plans:", response.data);
        setIsSubscriptionsData(response.data);
      } catch (error) {
        showApiError(`/studentapis/get_plans`, error);
        console.error("Error fetching plans:", error);
      }
    };

    fetchPlans();
  }, [reCallUserData]);

  const { handlePayNow, isApiLoader } = useSubscriptionPayment({
    onSuccess: (plan) => {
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

  useEffect(() => {
    function handleClickOutside(event) {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setIsPopupOpenTooltip(false);
      }
    }

    if (isPopupOpenTooltip) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isPopupOpenTooltip]);

  const handleChapterClick = async (chapter) => {
    setIsLoader(true);
    router.push(
      `/student/progresschapter?chapterid=${chapter.chapter_id}&courseid=${courseId}`
    );
  };
useEffect(() => {
  if (chapterIdStatus > 0) {
    const chapterId = chapterIdStatus;

    const getSetupStepFromCurrentStep = (currentStep) => {
      if (
        [
          "validation",
          "plan_check",
          "plan_update",
          "topic_preparation",
        ].includes(currentStep)
      ) {
        return 1;
      }
      if (["crq_generation", "clt_generation"].includes(currentStep)) {
        return 2;
      }
      if (["pe_generation"].includes(currentStep)) {
        return 3;
      }
      if (["chapter_initialization", "complete"].includes(currentStep)) {
        return 4;
      }
      return 1; // default to step 1
    };

    const pollStatus = async () => {
      try {
        const res = await axiosInstance.get(
          `/studentapis/get_chapter_start_status?chapter_id=${chapterId}`
        );
        const data = res.data.data;
        setSetupStatusData(data);
        if (data?.current_step) {
          const step = getSetupStepFromCurrentStep(data.current_step);
          setShowSetupPopup(data.current_step.toLowerCase() !== "complete");
          setCurrentSetupStep(step);
          setSetupProgress(setupSteps[step - 1].progress);

          // Stop polling and close popup if complete
          if (data.current_step.toLowerCase() === "completed") {
            setChapterIdStatus(0);
  if (pollIntervalRef.current) {
    clearInterval(pollIntervalRef.current);
    pollIntervalRef.current = null;
  }
  setShowSetupPopup(false)
  // setTimeout(() => setShowSetupPopup(false), 1000);
   // <--- This stops the effect from running again
  return;
}
        }
      } catch (err) {
        console.error("get_chapter_start_status error:", err);
      }
    };

    // Only set interval if not already set
    if (!pollIntervalRef.current) {
      pollIntervalRef.current = setInterval(() => {
        pollStatus();
      }, 3000);
    }

    // Call immediately on mount
    pollStatus();

    return () => {
      if (pollIntervalRef.current) {
        clearInterval(pollIntervalRef.current);
        pollIntervalRef.current = null;
      }
    };
  }
}, [chapterIdStatus]);
// useEffect(() => {
//   if (chapterIdStatus > 0) {
//     const chapterId = chapterIdStatus;

//     // Map API step to setup step
//     const getSetupStepFromCurrentStep = (currentStep) => {
//       if (
//         [
//           "validation",
//           "plan_check",
//           "plan_update",
//           "topic_preparation",
//         ].includes(currentStep)
//       ) {
//         return 1;
//       }
//       if (["crq_generation", "clt_generation"].includes(currentStep)) {
//         return 2;
//       }
//       if (["pe_generation"].includes(currentStep)) {
//         return 3;
//       }
//       if (["complete"].includes(currentStep)) {
//         return 4;
//       }
//       return 1; // default to step 1
//     };

//     const pollStatus = async () => {
//       try {
//         const res = await axiosInstance.get(
//           `/studentapis/get_chapter_start_status?chapter_id=${chapterId}`
//         );
//         const data = res.data.data;
//         console.log("get_chapter_start_status:", data);

//         // Dynamically set setup popup and step
//         if (data?.current_step) {
//           setShowSetupPopup(true);
//           setCurrentSetupStep(getSetupStepFromCurrentStep(data.current_step));
//           setSetupProgress(setupSteps[getSetupStepFromCurrentStep(data.current_step) - 1].progress);
//         }
//         // Optionally, close popup if complete
//       if (data?.current_step && data?.current_step?.toLowerCase() === "complete") {
//         setTimeout(() => setShowSetupPopup(false), 1000);
//       }
//       } catch (err) {
//         console.error("get_chapter_start_status error:", err);
//       }
//     };

//     const interval = setInterval(() => {
//       pollStatus();
//     }, 3000);

//     // Call immediately on mount
//     pollStatus();

//     return () => clearInterval(interval);
//   }
// }, [chapterIdStatus]);

// useEffect(() => {
//   if (chapterIdStatus > 0) {
//     const chapterId = chapterIdStatus;

//     const pollStatus = async () => {
//       try {
//         const res = await axiosInstance.get(`/studentapis/get_chapter_start_status?chapter_id=${chapterId}`);
//         console.log("get_chapter_start_status:", res.data);
//         setShowSetupPopup(true);
//       } catch (err) {
//         console.error("get_chapter_start_status error:", err);
//       }
//     };

//     const interval = setInterval(() => {
//       pollStatus();
//     }, 3000);

//     // Call immediately on mount
//     pollStatus();

//     return () => clearInterval(interval);
//   }
// }, [chapterIdStatus]);


const handleContinueChapter = async () => {
  const chapterId = btcPopupStartChapterDetails?.chapter_id;
    // || chapterIdStatus;
setChapterIdStatus(chapterId);
  try {
    const response = await axiosInstance.post(
      "studentapis/continue_chapter_start",
      { chapter_id: chapterId },
    );

    // Handle the response as needed
    console.log("Continue Chapter API response:", response.data);
    // Optionally update state/UI here

  } catch (error) {
    console.error("Error calling continue chapter API:", error);
    // Optionally show error to user
  }
};

  // Add this useEffect after other useEffect hooks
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
  }, [reCallUserData]);

  const handleStartChapter = async (btcPopupStartChapterDetails) => {
    // setChapterIdStatus(btcPopupStartChapterDetails?.chapter_id);
    try {
      setIsLoader(true);
      const response = await axiosInstance.post("/studentapis/start_chapter_complete", {
        chapter_id: btcPopupStartChapterDetails?.chapter_id,
        course_id: Number(courseId),
        section_id: studentId?.section_id,
        school_id: studentId?.school_id,
      });

      const handleCardClick = async (courseId, sectionId) => {
        try {
          const response = await axiosInstance.post(
            "studentapis/update_subject_card",
            {
              section_id: sectionId,
              course_id: Number(courseId),
            }
          );
          setReCallCard((prevValue) => (prevValue == 1 ? 0 : 1));
        } catch (error) {
          showApiError(`/studentapis/update_subject_card`, error, {
            section_id: sectionId,
            course_id: Number(courseId),
          });
          if (error.response) {
            console.error("API call failed:", error.response.status);
          } else {
            console.error("Error making API call:", error.message);
          }
        } finally {
          setIsLoader(false);
        }
      };
      handleCardClick(courseId, studentId?.section_id);
      if (response.status == 200) {
        setNewCourseId(Number(courseId));
        setProgressCall((prev) => (prev == 0 ? 1 : 0));
        console.log("Chapter started successfully:", response);

        const fetchUserDetails = async () => {
          try {
            // If no cached data, make API call
            const response = await axiosInstance.get(
              "/studentapis/fetch_user_detail"
            );
            if (response?.data?.status?.toLowerCase() == "success") {
              // Store in localStorage
              localStorage.setItem(
                "userData",
                JSON.stringify(response.data.data)
              );
              setUserData(response.data.data);
            }
          } catch (err) {
            showApiError(`/studentapis/fetch_user_detail`, err);
            console.error("Error fetching user details:", err);
          }
        };
        fetchUserDetails();
      }
    } catch (error) {
      showApiError(`/studentapis/start_chapter_complete`, error, {
        chapter_id: btcPopupStartChapterDetails?.chapter_id,
        course_id: Number(courseId),
        section_id: studentId?.section_id,
        school_id: studentId?.school_id,
      });
      console.error("Error starting chapter:", error);
    } finally {
      setIsLoader(false);
      setBtcPopupStartChapter(false);
    }
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        popupStartChapterRef.current &&
        !popupStartChapterRef.current.contains(event.target)
      ) {
        setBtcPopupStartChapter(false);
      }
    }
    if (btcpopupstartchapter) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [btcpopupstartchapter]);

  useEffect(() => {
    // if (progressData && progressData.data) {
    const latestChapter = progressData?.data?.find(
      (chapter) => chapter?.latest == true
    );
    if (latestChapter) {
      console.log("if", progressData);
      console.log("Latest Chapter Data:", latestChapter);
      setPopUpStatus(true);
      const completionPercent =
        (latestChapter.total_activity_completion /
          latestChapter.total_activity) *
        100;
      const remainingTopics =
        latestChapter.total_activity - latestChapter.total_activity_completion;
      const remainingChapterName = latestChapter.chapter_name;
      setReamingTopics(remainingTopics);
      setReamingChapter(remainingChapterName);
      console.log("Remaining Topics:", completionPercent);
      if (userData?.is_b2c == true && userData?.subscription_id) {
        if (completionPercent > 50) {
          console.log("Completion Percent:11111", completionPercent);
          setPopUpStatus(false);
        } else {
          console.log("Completion Percent:2222", completionPercent);
          setPopUpStatus(true);
        }
      }
    } else {
      console.log("else", progressData);
      setPopUpStatus(false);
      setReamingTopics(0);
    }
    // }
  }, [progressData, userData]);

  return (
    <div className="progress-container">
      <h2 className="progresstitle">
        All Chapters (
        {progressData?.data?.length > 0 ? progressData?.data?.length : 0})
        <div className="std_repo_tooltip-container">
          <button
            onClick={() => setIsPopupOpenTooltip(true)}
            style={{ background: "none", border: "none", cursor: "pointer" }}
          >
            <Image src={InfoTooltip} alt="Info" width={20} height={20} />
          </button>
          {isPopupOpenTooltip && (
            <div className="popup-overlay">
              <div
                ref={popupRef}
                className="quiz-popup-box std_repo_tooltip"
                style={{ width: "450px" }}
              >
                <div className="tooltiphead">
                  <h3>
                    The chapter progress bar shows your performance across
                    topics and how far you’ve progressed in each topic.
                  </h3>
                </div>

                <div
                  className="chart-Legend"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    padding: "5px 0px",
                    maxHeight: "400px",
                    overflowY: "auto",
                  }}
                >
                  {[
                    {
                      icon: NoIcon,
                      title: "Unattempted",
                      desc: "This topic hasn’t been attempted yet.",
                    },
                    {
                      icon: BeginnerIcon,
                      title: "Sapling - Beginner",
                      desc: "You need more practice to understand the basics of this topic.",
                    },
                    {
                      icon: DevelopingIcon,
                      title: "Plant - Developing",
                      desc: "You understand the basics and are making progress.",
                    },
                    {
                      icon: ProficientIcon,
                      title: "Tree - Proficient",
                      desc: "You have a solid grasp and understanding of this topic.",
                    },
                    {
                      icon: MasterIcon,
                      title: "Tree with fruits - Master",
                      desc: "You’ve mastered this topic and can tackle advanced questions.",
                    },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="dfa"
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "10px",
                        borderBottom: "1px solid #D1D1D1",
                        justifyContent: "flex-start",
                      }}
                    >
                      <div className="progress-icon">
                        <Image src={item.icon} alt={item.title} />
                      </div>
                      <div
                        className="df tootltipContentText"
                        style={{ alignItems: "flex-start" }}
                      >
                        <h5>{item.title}</h5>
                        <p>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </h2>

      <div className="chapterList">
        {progressData && progressData.data
  ? (() => {
      // 1. Separate chapters by status and latest
      const assignedOrOngoingOrCompleted = [];
      const latestChapters = [];
      const upcomingChapters = [];

      progressData.data.forEach((chapter) => {
        if (chapter.status === "upcoming") {
          upcomingChapters.push(chapter);
        } else if (chapter.latest === true) {
          latestChapters.push(chapter);
        } else {
          assignedOrOngoingOrCompleted.push(chapter);
        }
      });

      // 2. Merge: assigned/ongoing/completed, then latest, then upcoming
      const orderedChapters = [
        ...latestChapters,
        ...assignedOrOngoingOrCompleted,        
        ...upcomingChapters,
      ];

      // 3. Render as before
      return orderedChapters.map((chapter, index) => {
        const totaltopiccount = chapter?.sequence.length;
        const noAttemptCount = chapter?.sequence?.filter(
          (topic) => topic == -1
        ).length;
        const finalCount = totaltopiccount - noAttemptCount;

        const progressPercentage =
          totaltopiccount == 0 ? 0 : (finalCount / totaltopiccount) * 100;
        const validSequence = chapter.sequence.filter((num) =>
          [0, 1, 2, 3].includes(num)
        );

        return (
          <button
            key={index}
            style={{
              textDecoration: "none",
              border: "none",
              background: "none",
              cursor:
                chapter.status === "ongoing" ||
                chapter.status === "completed"
                  ? "pointer"
                  : "",
            }}
            onClick={() => {
              if (
                chapter.status === "ongoing" ||
                chapter.status === "completed"
              ) {
                handleChapterClick(chapter);
              }
            }}
          >
            <div
              className={
                chapter.status == "upcoming"
                  ? "progressCardupcoming"
                  : "progressCard"
              }
            >
              <div style={{ width: "100%", padding: "10px 10px 5px" }}>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px",
                    width: "100%",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span className="chapterTitle">
                      {chapter.chapter_name}
                    </span>
                    {userData?.is_b2c == false ? (
                      chapter.status !== "upcoming" && (
                        <div
                          className={
                            chapter.status === "completed"
                              ? "statusOngoingcompleted"
                              : "statusOngoing"
                          }
                        >
                          {chapter.status == "completed"
                            ? "Assigned"
                            : "Ongoing"}
                        </div>
                      )
                    ) : chapter.status !== "upcoming" ? (
                      <div
                        className={
                          chapter.status == "completed"
                            ? "statusOngoingcompletedBtC"
                            : "statusOngoingcompletedBtC"
                        }
                      >
                        {chapter.status == "completed"
                          ? "Active Chapter"
                          : "Active Chapter"}
                      </div>
                    ) : (
                      <div
                        className="b2cStartChapter"
                        onClick={(e) => {
                          e.stopPropagation();

                          if (
                            userData?.free == true &&
                            popUpStatus == true
                          ) {
                            setFreeTrialBtc2(true);
                          } else {
                            if (userData?.is_valid_plan == true) {
                              setBtcPopupStartChapterDetails(chapter);
                              setBtcPopupStartChapter(true);
                            } else {
                              if (userData?.subscription_id) {
                                setIsSubscriptionEndedPopUp(true);
                              } else {
                                setFreeTrialBtc2(true);
                              }
                            }
                          }
                        }}
                      >
                        Start Chapter
                      </div>
                    )}
                  </div>
                </div>
                {chapter.status !== "upcoming" && (
                  <>
                    <p
                      className="quizInfo"
                      style={{ textAlign: "left", margin: "0px" }}
                    >
                      {chapter.total_activity_completion} /{" "}
                      {chapter.total_activity} Topics Attempted{" "}
                    </p>
                  </>
                )}
              </div>
              <div className="progressChapterContent">
                {validSequence.length > 0 ? (
                  <div
                    className="progressChapterTreeBox"
                    style={{
                      width: `${progressPercentage}%`,
                    }}
                  >
                    {validSequence.map((num, i) => (
                      <div
                        key={i}
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          flex: 1,
                        }}
                      >
                        <Image
                          src={imageMap[num]}
                          alt="progress stage"
                          width={30}
                          height={30}
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={{ minHeight: "30px" }}></div>
                )}

                <div className="progress-flowerbar-background">
                  <div
                    className="progress-flowerbar-fill"
                    style={{ width: `${progressPercentage}%` }}
                  ></div>
                </div>

                <div className="std-progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${progressPercentage}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </button>
        );
      });
    })()
  : (<div className="progress-chapter-static">
              <div className="popup-center">
                <Image
                  src={ChapterLoading}
                  alt="Chapter loading"
                  className="progress-popup-icon"
                  width={350}
                  height={350}
                />
              </div>
              <div className="progress-chapter-static-content">
                <h3>
                  Chapters loading soon!
                </h3>
                <p> Your course is still being set up. Come back shortly to begin your learning adventure.
                </p>
              </div>
            </div>





)}
        {/* {progressData && progressData.data
          ? progressData.data.map((chapter, index) => {
              console.log("Chapter Data:", chapter);
              const totaltopiccount = chapter?.sequence.length;
              const noAttemptCount = chapter?.sequence?.filter(
                (topic) => topic == -1
              ).length;
              const finalCount = totaltopiccount - noAttemptCount;

              const progressPercentage =
                totaltopiccount == 0 ? 0 : (finalCount / totaltopiccount) * 100;
              const validSequence = chapter.sequence.filter((num) =>
                [0, 1, 2, 3].includes(num)
              );

              return (
                <button
                  key={index}
                  style={{
                    textDecoration: "none",
                    border: "none",
                    background: "none",
                    cursor:
                      chapter.status === "ongoing" ||
                      chapter.status === "completed"
                        ? "pointer"
                        : "",
                  }}
                  onClick={() => {
                    if (
                      chapter.status === "ongoing" ||
                      chapter.status === "completed"
                    ) {
                      handleChapterClick(chapter);
                    }
                  }}
                >
                  <div
                    className={
                      chapter.status == "upcoming"
                        ? "progressCardupcoming"
                        : "progressCard"
                    }
                  >
                    <div style={{ width: "100%", padding: "10px 10px 5px" }}>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "5px",
                          width: "100%",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <span className="chapterTitle">
                            {chapter.chapter_name}
                          </span>
                          {userData?.is_b2c == false ? (
                            chapter.status !== "upcoming" && (
                              <div
                                className={
                                  chapter.status === "completed"
                                    ? "statusOngoingcompleted"
                                    : "statusOngoing"
                                }
                              >
                                {chapter.status == "completed"
                                  ? "Assigned"
                                  : "Ongoing"}
                              </div>
                            )
                          ) : chapter.status !== "upcoming" ? (
                            <div
                              className={
                                chapter.status == "completed"
                                  ? "statusOngoingcompletedBtC"
                                  : "statusOngoingcompletedBtC"
                              }
                            >
                              {chapter.status == "completed"
                                ? "Active Chapter"
                                : "Active Chapter"}
                            </div>
                          ) : (
                            <div
                              className="b2cStartChapter"
                              onClick={(e) => {
                                e.stopPropagation();

                                if (
                                  userData?.free == true &&
                                  popUpStatus == true
                                ) {
                                  setFreeTrialBtc2(true);
                                } else {
                                  if (userData?.is_valid_plan == true) {
                                    setBtcPopupStartChapterDetails(chapter);
                                    setBtcPopupStartChapter(true);
                                  } else {
                                    if (userData?.subscription_id) {
                                      setIsSubscriptionEndedPopUp(true);
                                    } else {
                                      setFreeTrialBtc2(true);
                                    }
                                  }
                                }
                              }}
                            >
                              Start Chapter
                            </div>
                          )}
                        </div>
                      </div>
                      {chapter.status !== "upcoming" && (
                        <>
                          <p
                            className="quizInfo"
                            style={{ textAlign: "left", margin: "0px" }}
                          >
                            {chapter.total_activity_completion} /{" "}
                            {chapter.total_activity} Topics Attempted{" "}
                          </p>
                        </>
                      )}
                    </div>
                    <div className="progressChapterContent">
                      {validSequence.length > 0 ? (
                        <div
                          className="progressChapterTreeBox"
                          style={{
                            width: `${progressPercentage}%`,
                          }}
                        >
                          {validSequence.map((num, i) => (
                            <div
                              key={i}
                              style={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                flex: 1,
                              }}
                            >
                              <Image
                                src={imageMap[num]}
                                alt="progress stage"
                                width={30}
                                height={30}
                              />
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div style={{ minHeight: "30px" }}></div>
                      )}

                      <div className="progress-flowerbar-background">
                        <div
                          className="progress-flowerbar-fill"
                          style={{ width: `${progressPercentage}%` }}
                        ></div>
                      </div>

                      <div className="std-progress-bar">
                        <div
                          className="progress-fill"
                          style={{ width: `${progressPercentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })
          : ""} */}
        {btcpopupstartchapter == true && popUpStatus == false && (
          <div className="popup-overlay">
            <div
              className="quiz-popup-box"
              style={{ maxWidth: "400px" }}
              ref={popupStartChapterRef}
            >
              <h3>Ready to try this chapter?</h3>
              <p style={{ margin: "25px 0" }}>
                Make sure you&apos;ve learned it in school first before
                starting!
              </p>
              <div className="quiz-popup-btn">
                <button
                  className="cancel-btn"
                  onClick={() => {
                    setBtcPopupStartChapter(false);
                  }}
                >
                  No, Not yet
                </button>
                <button
                  className="yes-btn"
                  onClick={() => {
                    setChapterIdStatus(btcPopupStartChapterDetails?.chapter_id);
                    handleStartChapter(btcPopupStartChapterDetails);
                  }}
                >
                  Yes, Start Chapter
                </button>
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
                  You’ve covered the chapter under your free trial.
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
                    setFreeTrialBtc2(false);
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

        {btcpopupstartchapter == true && popUpStatus == true && (
          <div className="popup-overlay">
            <div
              className="quiz-popup-box"
              style={{ maxWidth: "400px" }}
              ref={popupStartChapterRef}
            >
              <h3>
                You still have {reamingTopics} quizzes pending for{" "}
                {reamingChapter}
              </h3>
              <p style={{ margin: "25px 0" }}>
                Do you want to finish them now?
              </p>
              <div className="quiz-popup-btn">
                <button
                  className="cancel-btn"
                  onClick={() => {
                    setChapterIdStatus(btcPopupStartChapterDetails?.chapter_id);
                    handleStartChapter(btcPopupStartChapterDetails);
                  }}
                >
                  Start New Chapter
                </button>
                <button
                  className="yes-btn"
                  onClick={() => {
                    setBtcPopupStartChapter(false);
                  }}
                >
                  Yes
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


{showSetupPopup && (
  <div className="popup-overlay">
    <div className="setup-popup-box">
      <div className="setup-content">
        <div className="setup-progress-container">
          {currentSetupStep === 1 && (
            <>
              <div className="setup-progress-line-right"></div>
              <div className="setup-progress-right-circle">2</div>
            </>
          )}
          {currentSetupStep === 2 && (
            <>
              <div className="setup-progress-line-left"></div>
              <div className="setup-progress-line-right"></div>
              <div className="setup-progress-left-circle">1</div>
              <div className="setup-progress-right-circle">3</div>
            </>
          )}
          {currentSetupStep === 3 && (
            <>
              <div className="setup-progress-line-left"></div>
              <div className="setup-progress-line-right"></div>
              <div className="setup-progress-left-circle">2</div>
              <div className="setup-progress-right-circle">4</div>
            </>
          )}
          {currentSetupStep === 4 && (
            <>
              <div className="setup-progress-line-left"></div>
              <div className="setup-progress-left-circle">3</div>
            </>
          )}
          <div className="setup-progress-bar-wrapper">
            <CircularProgressbar
              strokeWidth={12}
              value={setupProgress}
              styles={buildStyles({
                textSize: '24px',
                pathColor: '#FF8A00',
                textColor: '#FF8A00',
                trailColor: '#E0E0E0',
              })}
            />
          </div>
        </div>
        {/* Step title */}
        {/* <h3 className="setup-title">
          {setupSteps[currentSetupStep - 1]?.title}
        </h3> */}
        <h3 className="setup-title">
  {setupSteps[currentSetupStep - 1]?.title}
  <span style={{ display: "inline-block", minWidth: "1.5em" }}>{blinkingDots}</span>
</h3>
            {/* <button
              className="claim-btn"
              onClick={() => setShowSetupPopup(false)}
            >
              Try Again
            </button> */}

            {(
  setupStatusData?.current_step?.toLowerCase() !== "complete" &&
  Array.isArray(setupStatusData?.error_messages) &&
  setupStatusData.error_messages.length > 0
) && (
  <button
    className="claim-btn"
    onClick={() => {handleContinueChapter()}}
  >
    Try Again
  </button>
)}
          
      </div>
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
      </div>
      {isLoader || isApiLoader ? <Loader /> : ""}
    </div>
  );
};
export default Progress;
