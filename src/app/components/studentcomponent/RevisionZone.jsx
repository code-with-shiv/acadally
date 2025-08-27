"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import left from "../../../../public/images/studentimg/left.svg";
import RaiseBook from "../../../../public/images/studentimg/RaiseBook.svg";
import RevisionReview from "../../../../public/images/studentimg/revisionReview.svg";
import RevisionResume from "../../../../public/images/studentimg/revisionResume.svg";
import RevisionStart from "../../../../public/images/studentimg/revisionStart.svg";
import studentlamp from "../../../../public/images/studentimg/studentlamp.svg";
import studentlampgrey from "../../../../public/images/studentimg/studentlampgrey.svg";
import studentmaths from "../../../../public/images/studentimg/studentmaths.svg";
import studentmathsgrey from "../../../../public/images/studentimg/studentmathsgrey.svg";
import studentscience from "../../../../public/images/studentimg/studentscience.svg";
import studentsciencegrey from "../../../../public/images/studentimg/studentsciencegrey.svg";
import studentbio from "../../../../public/images/studentimg/studentbio.svg";
import studentbiogrey from "../../../../public/images/studentimg/studentbiogrey.svg";
import studentchemistry from "../../../../public/images/studentimg/studentchemistry.svg";
import studentchemistrygrey from "../../../../public/images/studentimg/studentchemistrygrey.svg";
import studentphysics from "../../../../public/images/studentimg/studentphysics.svg";
import studentphysicsgrey from "../../../../public/images/studentimg/studentphysicsgrey.svg";
import reviewflashcard from "../../../../public/images/studentimg/reviewflashcard.svg";
import NewRevisionAdd from "../../../../public/images/studentimg/newRevisionAdd.svg";
import { useRouter, useSearchParams } from "next/navigation";
import Loader from "../../components/studentcomponent/Loader";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { FaBookmark, FaRegBookmark } from "react-icons/fa";
import FlashcardLI from "../../../../public/images/studentimg/flashcardLI.svg";
import StdVideo from "../../../../public/images/studentimg/stdVideo.svg";
import { MathJax, MathJaxContext } from "better-react-mathjax";
import { FaPlay, FaPlus, FaChevronRight, FaPause } from "react-icons/fa";
import DOMPurify from "dompurify";
import FlashcardApp from "../../components/studentcomponent/FlashcardApp";
import NoRevision from "../../../../public/images/studentimg/NoRevision.svg";
import axiosInstance from "../../auth";

import UnlockVideo from "../../../../public/images/studentimg/UnlockVideo.svg";
import UpgradeAcadally from "../../../../public/images/studentimg/upgradeAcadally.svg";
import Feature1 from "../../../../public/images/studentimg/Feature1.svg";
import Feature2 from "../../../../public/images/studentimg/Feature2.svg";
import Feature3 from "../../../../public/images/studentimg/Feature3.svg";
import Feature4 from "../../../../public/images/studentimg/Feature4.svg";

import BlueCloud from "../../../../public/images/studentimg/blueCloud.svg";
import Link from "next/link";
import Originalpriceline from "../../../../public/images/studentimg/originalpriceline.svg";
import { useVasSubscriptionPay } from "../../components/studentcomponent/studentapi/useVasSubscriptionPay";
import SuccesPopup from "../../../../public/images/studentimg/purchaseComplete.svg";

import FreetrialOFF from "../../../../public/images/studentimg/freetrialOFF.svg";
import SubscriptionEnded from "../../../../public/images/studentimg/subscriptionEnded.svg";
import SubscriptionSuccessPopup from "../../components/studentcomponent/modal/SubscriptionSuccessPopup";
import { useSubscriptionPayment } from "../../components/studentcomponent/studentapi/useSubscriptionPayment";
import SubscriptionPopup from "./modal/SubscriptionPopup";
import lockVideoIcon from "../../../../public/images/studentimg/lockVideoIcon.svg";
import { readUrl } from "../../components/studentcomponent/studentapi/videoslist";
import moengage from "@moengage/web-sdk";
import UnlockVideoPopup from '../../components/studentcomponent/modal/UnlockVideoPopup';
import AcadallyProPopup from '../../components/studentcomponent/modal/AcadallyProPopup';
import ShowPlanPopupVas from '../../components/studentcomponent/modal/ShowPlanPopupVas';
const RevisionZone = ({
  userData,
  myRevisionTests,
  teacherAssignedTests,
  subjectList,
  chapterList,
  setRstudentRecall,
  setUserData,
  revTabValue = "teacher", // Default to "teacher" if not provided
}) => {
  const router = useRouter();
  const [isLoader, setIsLoader] = useState(false);
  const [activeTab, setActiveTab] = useState("teacher"); // "teacher" or "revision"

  // Popup states
  const [showCreatePopup, setShowCreatePopup] = useState(false);
  const [currentStep, setCurrentStep] = useState(1); // 1 for subject, 2 for chapters
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedChapters, setSelectedChapters] = useState([]);
  const [rFeedbackData, setRfeedbackData] = useState([]);
  const [showFlashcard, setShowFlashcard] = useState(false);
  const [testText, setTestText] = useState("Start Test");
  const [currentRevId, setCurrentRevId] = useState(null); // Add this
  const [currentSectionId, setCurrentSectionId] = useState(null);
  const [reviewSubjectName, setReviewSubjectName] = useState("");
  const [reviewchapterName, setReviewchapterName] = useState("");

  const [showUpgardePopup, setShowUpgradePopup] = useState(false);
  const [acadAllyProPopup, setAcadAllyProPopup] = useState(false);
  const [showPlanPopup, setShowPlanPopup] = useState(false);
  const [resourceSuccessPopUp, setResourceSuccessPopUp] = useState(false);
  const [isSubscriptionEndedPopUp, setIsSubscriptionEndedPopUp] =
    useState(false);
  const [freeTrialBtcNew1, setFreeTrialBtcNew1] = useState(false);
  const [subscribeSuccessfulPopup, setSubscribeSuccessfulPopup] =
    useState(false);
  const [isSubscriptionsPopup, setIsSubscriptionsPopup] = useState(false);
  const [isSubscriptionsData, setIsSubscriptionsData] = useState([]);
  const [reCallUserData, setReCallUserData] = useState(0);
  const [planData, setPlanData] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState("yearly");


    const resourcesuccessPopupRef = useRef(null);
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

  // const [timer, setTimer] = useState({
  //   hours: "00",
  //   minutes: "00",
  //   seconds: "00",
  // });

  // const [activeTooltip, setActiveTooltip] = useState(null);
  // const [videoUrlData, setVideoUrlData] = useState(null);

  // const tooltipRef = useRef(null);
  // const iconRefs = useRef({});
  // const handleTooltipClick = (id, e) => {
  //   e.stopPropagation();
  //   setActiveTooltip((prev) => (prev === id ? null : id));
  // };
  // // Close tooltip when clicking outside
  // useEffect(() => {
  //   const handleClickOutside = (event) => {
  //     if (tooltipRef.current && !tooltipRef.current.contains(event.target)) {
  //       setActiveTooltip(null);
  //     }
  //   };
  //   document.addEventListener("mousedown", handleClickOutside);
  //   return () => {
  //     document.removeEventListener("mousedown", handleClickOutside);
  //   };
  // }, []);

  // const handleReadUrlCall = async () => {
  //   try {
  //     setIsLoader(true);
  //     const response = await readUrl();

  //     if (response && response.status.toLowerCase() == "success") {
  //       console.log("URL read successfully:", response);
  //       setVideoUrlData(response.data); // Store the data
  //     }
  //   } catch (error) {
  //     console.error("Error reading URL:", error);
  //   } finally {
  //     setIsLoader(false);
  //   }
  // };

  useEffect(() => {
    // Set active tab based on revTabValue prop
    if (revTabValue) {
      setActiveTab(revTabValue);
    }
  }, [revTabValue]);

  // useEffect(() => {
  //   if (!showPlanPopup) return;
  //   const updateTimer = () => {
  //     const now = new Date();
  //     const tomorrow = new Date();
  //     tomorrow.setHours(24, 0, 0, 0); // next midnight
  //     const diff = tomorrow - now;

  //     const hours = String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(
  //       2,
  //       "0"
  //     );
  //     const minutes = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(
  //       2,
  //       "0"
  //     );
  //     const seconds = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");

  //     setTimer({ hours, minutes, seconds });
  //   };

  //   updateTimer();
  //   const interval = setInterval(updateTimer, 1000);
  //   return () => clearInterval(interval);
  // }, [showPlanPopup]);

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
  }, [reCallUserData]);

  // const handleGetAmountByGrade = async () => {
  //   try {
  //     setIsLoader(true);
  //     const response = await axiosInstance.post(
  //       "/studentapis/get_amount_by_grade"
  //     );
  //     // Handle the response as needed
  //     console.log("Amount by grade:", response.data);
  //     setAmountGrade(response.data);
  //     // You can set state here if you want to show the amount in the UI
  //   } catch (error) {
  //     // showApiError(`/studentapis/get_amount_by_grade`, error);
  //   } finally {
  //     setIsLoader(false);
  //   }
  // };

  const { handlePayNow: handleVasPayNow, isApiLoader: isVasApiLoader } =
    useVasSubscriptionPay({
      onSuccess: () => {
        // Handle success (e.g., show a success popup, refresh user data, etc.)
        // setPlanData(plan);
        // setSubscribeSuccessfulPopup(true);
        setShowFlashcard(false);
        setReCallUserData((prev) => (prev === 1 ? 0 : 1));
        setRstudentRecall((prev) => (prev == 0 ? 1 : 0));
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

  const { handlePayNow, isApiLoader } = useSubscriptionPayment({
    onSuccess: (plan) => {

      moengage.track_event("subscription_successful", {
        user_id: userData?.student_id || "",
        platform: "Web",
      });

      setShowFlashcard(false);
      setReCallUserData((prev) => (prev === 1 ? 0 : 1));
      setRstudentRecall((prev) => (prev == 0 ? 1 : 0));
      setIsSubscriptionsPopup(false);
      setPlanData(plan);

      setSubscribeSuccessfulPopup(true);
    },
    onError: (msg, endpoint, param = null) => {
      // showApiError(endpoint, msg, param);
      console.error(endpoint, msg);
    },
    onUserUpdate: (user) => {
      setReCallUserData((prev) => (prev === 1 ? 0 : 1));
    },
    getPlans: () => isSubscriptionsData?.data?.available_plans || [],
  });

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const response = await axiosInstance.get("/studentapis/get_plans");
        // Handle your response here

        setIsSubscriptionsData(response.data);
      } catch (error) {
        // showApiError(`/studentapis/get_plans`, error);
        console.error("Error fetching plans:", error);
      }
    };

    fetchPlans();
  }, [reCallUserData]);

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
  const subjects = subjectList.map((name, idx) => ({
    id: name,
    name,
  }));

  // Filter chapters by selected subject name
  const getChaptersBySubject = (subjectName) => {
    return chapterList
      .filter((ch) => ch.subject_name === subjectName)
      .map((ch) => ({
        id: ch.chapter_id,
        name: ch.chapter_name,
        // Optionally, add icon logic here if you want icons per subject
      }));
  };

  // Get current tests based on active tab
  const getCurrentTests = () => {
    return activeTab === "teacher" ? teacherAssignedTests : myRevisionTests;
  };

  const handleGoBack = () => {
    setIsLoader(true);
    router.push("/student/prepare");
  };

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
  };
  const handleCreateRevisionTest = () => {
    if (userData?.is_b2c === true && userData?.is_valid_plan === false) {
      // B2C user without valid plan - show subscription popup
      const plans = isSubscriptionsData?.data?.available_plans || [];
      let highestPlan = "yearly";
      if (plans.length) {
        const order = { yearly: 3, half_yearly: 2, quarterly: 1 };
        highestPlan =
          plans
            .slice()
            .sort((a, b) => (order[b.name] || 0) - (order[a.name] || 0))[0]
            ?.name || "yearly";
      }
      setSelectedPlan(highestPlan);

      // B2C user without valid plan - show appropriate popup based on subscription status
      if (userData?.subscription_id == null) {
        setFreeTrialBtcNew1(true);
      } else {
        setIsSubscriptionEndedPopUp(true);
      }

      // setIsSubscriptionsPopup(true);
      return; // Exit early, don't proceed with test creation
    }
    setShowCreatePopup(true);
    setCurrentStep(1);
    setSelectedSubject("");
    setSelectedChapters([]);
  };

  const handleClosePopup = () => {
    setShowCreatePopup(false);
    setCurrentStep(1);
    setSelectedSubject("");
    setSelectedChapters([]);
  };

  const handleSubjectSelect = (subject) => {
    setSelectedSubject(subject);
  };

  const handleChapterSelect = (chapter) => {
    if (selectedChapters.find((ch) => ch.id === chapter.id)) {
      // Remove if already selected
      setSelectedChapters((prev) => prev.filter((ch) => ch.id !== chapter.id));
    } else if (selectedChapters.length < 3) {
      // Add if under limit
      setSelectedChapters((prev) => [...prev, chapter]);
    }
  };
  const getCourseIdBySubject = (subjectName) => {
    const chapter = chapterList.find((ch) => ch.subject_name === subjectName);
    return chapter ? chapter.course_id : null;
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";

    const date = new Date(dateString);
    const options = {
      day: "numeric",
      month: "short",
      year: "numeric",
    };
    return date.toLocaleDateString("en-GB", options);
  };

  const handleContinue = async () => {
    setIsLoader(true);
    if (currentStep === 1 && selectedSubject) {
      setCurrentStep(2);
      setIsLoader(false);
    } else if (currentStep === 2 && selectedChapters.length > 0) {
      setIsLoader(true);
      const courseId = getCourseIdBySubject(selectedSubject);
      // Get section_id from the first selected chapter (or however you want to select it)
      const sectionId = chapterList.find(
        (ch) => ch.chapter_id === selectedChapters[0].id
      )?.section_id;

      const chapterIds = selectedChapters.map((ch) => ch.id);

      try {
        const res = await axiosInstance.post(
          "/studentapis/initialize-revision-test",
          {
            course_id: courseId,
            section_id: sectionId,
            chapter_ids: chapterIds,
          }
        );
        // Optionally, refresh revision tests or show a success message here
        handleClosePopup();
        setRstudentRecall((prev) => (prev == 0 ? 1 : 0));
        fetchRevisionFeedback(
          courseId,
          sectionId,
          res?.data.data?.rev_id,
          res?.data.data?.test_name,
          res?.data.data?.subject_name,
          chapterIds.join(",")
        );
      } catch (error) {
        // Handle error (show error message, etc.)
        console.error("Failed to initialize revision test", error);
      } finally {
        setIsLoader(false);
      }
    }
  };

  const canContinue = () => {
    if (currentStep === 1) return selectedSubject !== "";
    if (currentStep === 2) return selectedChapters.length > 0;
    return false;
  };

  // Update the getRevisionIcon function (around line 281)
  const getRevisionIcon = (is_open, session_status) => {
    // Handle API-based test conditions
    if (is_open !== null && session_status !== null) {
      if (is_open === true && session_status == "active") {
        return RevisionResume; // Resume Test - paused/in-progress
      }
      if (is_open === true && session_status == "completed") {
        return RevisionReview; // Review Attempt - completed test
      }
      if (is_open === false && session_status == "active") {
        return RevisionStart; // Start Test - new test
      }
    }

    // Fallback for legacy status-based logic (if still needed)
    return RevisionReview; // Default fallback
  };

  const getActionButtons = (
    is_open = null,
    session_status = null,
    rev_id = null,
    section_id,
    review_name,
    chapter_ids = []
  ) => {
    // For API-based tests (myRevisionTests)
    const chapterData = chapterList.find((ch) => ch.chapter_id === section_id);
    const sectionId = chapterData?.section_id;
    const courseId = chapterData?.course_id; // Add course_id

    // Convert chapter_ids to string format for API call
    const chapterIdsString = Array.isArray(chapter_ids)
      ? chapter_ids.join(",")
      : chapter_ids;

    // Get subject name from chapter list
    const subjectName = chapterData?.subject_name || "";

    if (is_open !== null && session_status !== null) {
      if (is_open === true && session_status == "active") {
        return (
          <button
            className="revision-btn"
            // onClick={() => {
            //   setIsLoader(true);
            //   router.push(
            //     `/student/revisiontest?revid=${rev_id}&section_id=${sectionId}&review_name=${review_name}&subject_name=${encodeURIComponent(
            //       subjectName
            //     )}`
            //   );
            // }}
            onClick={() => {
              fetchRevisionFeedback(
                courseId,
                sectionId,
                rev_id,
                review_name,
                subjectName,
                chapterIdsString,
                "Resume Test"
              );
            }}
          >
            Resume Test <FaChevronRight />
          </button>
        );
      }
      if (is_open === true && session_status == "completed") {
        return (
          <button
            className="revision-btn"
            onClick={() => {
              setIsLoader(true);
              router.push(
                `/student/revisionreview?tabvalue=${activeTab}&revid=${rev_id}&section_id=${sectionId}&review_name=${review_name}&subject_name=${encodeURIComponent(
                  subjectName
                )}`
              );
            }}
          >
            Review Attempt <FaChevronRight />
          </button>
        );
      }
      if (is_open === false && session_status == "active") {
        return (
          <button
            className="revision-btn"
            onClick={() => {
              fetchRevisionFeedback(
                courseId,
                sectionId,
                rev_id,
                review_name,
                subjectName,
                chapterIdsString,
                "Start Test"
              );
            }}
          >
            Start Test <FaChevronRight />
          </button>
        );
      }
      // Add more conditions if needed
      return null;
    }
  };

  const getSubjectIcon = (subjectName) => {
    switch (subjectName.toLowerCase()) {
      case "math":
      case "maths":
        return studentmaths;
      case "science":
        return studentscience;
      case "biology":
        return studentbio;
      case "chemistry":
        return studentchemistry;
      case "physics":
        return studentphysics;
      default:
        return studentlamp; // fallback icon
    }
  };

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
  }, [rFeedbackData]);

  const fetchRevisionFeedback = async (
    courseId,
    sectionId,
    rev_id,
    review_name,
    subjectName,
    chapterIdsString,
    testtext = "Start Test"
  ) => {
    setIsLoader(true);
    try {
      const response = await axiosInstance.get(
        `studentapis/show_flash_card?chapter_ids=${chapterIdsString}&course_id=${courseId}&revision_test=true`
      );

      if (response?.data?.status?.toLowerCase() == "success") {
        const feedbackData = response?.data?.data?.learning_units;
        if (!feedbackData || feedbackData.length < 1) {
          // setIsLoader(true);
          // Start quiz directly - navigate to revision test
          const chapterData = chapterList.find(
            (ch) => ch.chapter_id === sectionId
          );
          const actualSectionId = sectionId;
              if(testtext == "review") {

                        router.push(
                              `/student/revisionreview?tabvalue=${activeTab}&revid=${rev_id}&section_id=${actualSectionId}&review_name=${review_name}&subject_name=${encodeURIComponent(
                                subjectName
                              )}`
                            );

                        return; // Exit early, don't show flashcard
              }else{
              router.push(
                          `/student/revisiontest?tabvalue=${activeTab}&revid=${rev_id}&section_id=${actualSectionId}&review_name=${review_name}&subject_name=${encodeURIComponent(
                            subjectName
                          )}`
                        );
                        return; // Exit early, don't show flashcard
              }
          
        }
        // Store the current revision data
        setCurrentRevId(rev_id);
        setCurrentSectionId(sectionId);
        setRfeedbackData(feedbackData);
        setTestText(testtext);
        setShowFlashcard(true);
        setReviewSubjectName(subjectName);
        setReviewchapterName(review_name);
      }
      setIsLoader(false);
    } catch (err) {
      setIsLoader(false);
      console.error("Error fetching revision feedback:", err);
      // Optionally show error
      // showApiError("/studentapis/rfeedback", err);
    }
  };

  // fetchRevisionFeedback();
  return (
    <div className="revisionZone">
      <div className="profile-back-arrow">
        <span style={{ cursor: "pointer" }} onClick={handleGoBack}>
          <Image src={left} alt="Back Icon" />
        </span>
        <h4>Revision Zone</h4>
      </div>

      <div className="revision-main-container">
        <div className="revision-header">
          <div className="revision-tabs">
            {userData?.is_b2c !== true && (
              <button
                className={`revision-tab ${
                  activeTab === "teacher" ? "active" : ""
                }`}
                onClick={() => setActiveTab("teacher")}
              >
                Assigned by Teacher
              </button>
            )}
            <button
              className={`revision-tab ${
                activeTab === "revision" ? "active" : ""
              }`}
              onClick={() => {
                userData?.is_b2c == false ? setActiveTab("revision") : null;
              }}
              style={
                userData?.is_b2c === true
                  ? { cursor: "default", pointerEvents: "none" }
                  : {}
              }
            >
              My Revision
            </button>
          </div>

          {(activeTab === "revision" || userData?.is_b2c === true) && (
            <button
              className="revision-create-btn"
              onClick={handleCreateRevisionTest}
            >
              <Image
                src={NewRevisionAdd}
                alt="New Revision Icon"
                width={30}
                height={30}
              />
              Create New Revision Test
            </button>
          )}
        </div>
        <div className="revision-tests-container">
          {userData?.is_b2c === true ? (
            myRevisionTests.length > 0 ? (
              myRevisionTests.map(
                (test) => (
                  (
                    <div key={test.rev_id} className="revision-test-card">
                      <div>
                        <div className="revision-test-header">
                          <Image
                            src={getRevisionIcon(
                              test.is_open,
                              test.session_status
                            )}
                            alt="Revision Icon"
                            className="revision-header-icon"
                          />
                          <div className="revision-test-info">
                            <h3 className="revision-test-title">
                              {test.test_name}
                            </h3>
                            {/* <p className="revision-test-subtitle">
                            {test.is_open == false ||
                            test.session_status == "active"
                              ? "Assigned on: 12 Aug 20225"
                              : "Submitted on: 12 Aug 20225"}
                          </p> */}

                            <p className="revision-test-subtitle">
                              {test.is_open == false ||
                              test.session_status == "active"
                                ? `Assigned on: ${formatDate(test.assigned_at)}`
                                : `Submitted on: ${formatDate(
                                    test.assigned_at
                                  )}`}
                            </p>
                          </div>
                          {/* Conditional rendering based on status */}
                          {(test.is_open == true && test.session_status == "completed") && (
                              <>
                                <div className="revision-accuracy-percentage">
                                  <span className="revision-accuracy-percentage-txt">
                                    {test.total_questions > 0
                                      ? Math.round(
                                          (test.total_correct /
                                            test.total_questions) *
                                            100
                                        )
                                      : 0}
                                    %
                                  </span>
                                  <p
                                    style={{
                                      fontSize: "12px",
                                      color: "#7CB342",
                                      fontWeight: "600",
                                      margin: "0",
                                    }}
                                  >
                                    Accuracy
                                  </p>
                                </div>

                                <div
                                  className="revision-accuracy-percentage-openflashcard"
                                  style={{ cursor: "pointer" }}
                                  onClick={() => {
                                    // Open flashcard for completed test
                                    const chapterData = chapterList.find(
                                      (ch) =>
                                        ch.chapter_id === test.chapter_ids[0]
                                    );
                                    const courseId = chapterData?.course_id;
                                    const sectionId = chapterData?.section_id;
                                    const chapterIdsString =
                                      test.chapter_ids.join(",");
                                    const subjectName =
                                      chapterData?.subject_name || "";

                                    fetchRevisionFeedback(
                                      courseId,
                                      sectionId,
                                      test.rev_id,
                                      test.test_name,
                                      subjectName,
                                      chapterIdsString,
                                      "review"
                                    );
                                  }}
                                >
                                  <Image
                                    src={reviewflashcard}
                                    width={40}
                                    height={40}
                                  />
                                </div>
                              </>
                            )}
                          {test.is_open == true &&
                            test.session_status == "active" && (
                              <button className="revision-play-icon">
                                <FaPause />
                              </button>
                            )}
                        </div>
                        <div className="revision-topics-list">
                          {test.chapter_names.map((topic, index) => (
                            <div key={index} className="revision-topic-item">
                              <Image
                                src={RaiseBook}
                                alt="Raise Book Icon"
                                className="revision-topic-icon"
                              />
                              <span>{topic}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="revision-action-buttons">
                        {getActionButtons(
                          test.is_open,
                          test.session_status,
                          test.rev_id,
                          test.chapter_ids[0],
                          test.test_name,
                          test.chapter_ids
                        )}
                      </div>
                    </div>
                  )
                )
              )
            ) : (
              <div className="revision-empty-state">
                <div className="progress-chapter-static">
                  <div className="popup-center">
                    <Image
                      src={NoRevision}
                      alt="Chapter loading"
                      className="progress-popup-icon"
                      width={300}
                      height={300}
                    />
                  </div>
                  <div className="progress-chapter-static-content">
                    <h3>Hey Explorer!</h3>
                    <p>You have not created any revision tests yet.</p>
                  </div>
                </div>
              </div>
            )
          ) : activeTab === "teacher" ? (
            // Show Teacher Assigned Tests
            teacherAssignedTests.length > 0 ? (
              teacherAssignedTests.map((test) => (
                <div
                  key={test.rev_id || test.id}
                  className="revision-test-card"
                >
                  <div>
                    <div className="revision-test-header">
                      <Image
                        src={getRevisionIcon(test.is_open, test.session_status)}
                        alt="Revision Icon"
                        className="revision-header-icon"
                      />
                      <div className="revision-test-info">
                        <h3 className="revision-test-title">
                          {test.test_name || test.title}
                        </h3>
                        {/* <p className="revision-test-subtitle">
                        Assigned on: 12 Aug 2025

                      </p> */}

                        <p className="revision-test-subtitle">
                          {test.is_open == false ||
                          test.session_status == "active"
                            ? `Assigned on: ${formatDate(test.assigned_at)}`
                            : `Submitted on: ${formatDate(test.assigned_at)}`}
                        </p>
                      </div>
                      {/* Show accuracy for teacher assigned tests */}
                      {/* {test.is_open === true &&
                        test.session_status == "completed" && (
                          <div className="revision-accuracy-percentage">
                            <span className="revision-accuracy-percentage-txt">
                              {test.total_questions > 0
                                ? Math.round(
                                    (test.total_correct /
                                      test.total_questions) *
                                      100
                                  )
                                : test.accuracy || 0}
                              %
                            </span>
                            <p
                              style={{
                                fontSize: "12px",
                                color: "#7CB342",
                                fontWeight: "600",
                                margin: "0",
                              }}
                            >
                              Accuracy
                            </p>
                          </div>
                        )} */}


{(test.is_open == true && test.session_status == "completed") && (
                              <>
                                <div className="revision-accuracy-percentage">
                                  <span className="revision-accuracy-percentage-txt">
                                    {test.total_questions > 0
                                      ? Math.round(
                                          (test.total_correct /
                                            test.total_questions) *
                                            100
                                        )
                                      : 0}
                                    %
                                  </span>
                                  <p
                                    style={{
                                      fontSize: "12px",
                                      color: "#7CB342",
                                      fontWeight: "600",
                                      margin: "0",
                                    }}
                                  >
                                    Accuracy
                                  </p>
                                </div>

                                <div
                                  className="revision-accuracy-percentage-openflashcard"
                                  style={{ cursor: "pointer" }}
                                  onClick={() => {
                                    // Open flashcard for completed test
                                    const chapterData = chapterList.find(
                                      (ch) =>
                                        ch.chapter_id === test.chapter_ids[0]
                                    );
                                    const courseId = chapterData?.course_id;
                                    const sectionId = chapterData?.section_id;
                                    const chapterIdsString =
                                      test.chapter_ids.join(",");
                                    const subjectName =
                                      chapterData?.subject_name || "";

                                    fetchRevisionFeedback(
                                      courseId,
                                      sectionId,
                                      test.rev_id,
                                      test.test_name,
                                      subjectName,
                                      chapterIdsString,
                                      "review"
                                    );
                                  }}
                                >
                                  <Image
                                    src={reviewflashcard}
                                    width={40}
                                    height={40}
                                  />
                                </div>
                              </>
                            )}

                      {test.is_open === true &&
                        test.session_status == "active" && (
                          <button className="revision-play-icon">
                            <FaPause />
                          </button>
                        )}
                    </div>
                    <div className="revision-topics-list">
                      {(test.chapter_names || test.topics || []).map(
                        (topic, index) => (
                          <div key={index} className="revision-topic-item">
                            <Image
                              src={RaiseBook}
                              alt="Raise Book Icon"
                              className="revision-topic-icon"
                            />
                            <span>{topic}</span>
                          </div>
                        )
                      )}
                    </div>
                  </div>

                  <div className="revision-action-buttons">
                    {test.rev_id ? (
                      getActionButtons(
                        test.is_open,
                        test.session_status,
                        test.rev_id,
                        test.chapter_ids?.[0],
                        test.test_name,
                        test.chapter_ids
                      )
                    ) : (
                      <button className="revision-btn">
                        Start Test <FaChevronRight />
                      </button>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="revision-empty-state">
                <div className="progress-chapter-static">
                  <div className="popup-center">
                    <Image
                      src={NoRevision}
                      alt="Chapter loading"
                      className="progress-popup-icon"
                      width={300}
                      height={300}
                    />
                  </div>
                  <div className="progress-chapter-static-content">
                    <h3>Hey Explorer!</h3>
                    <p>
                      Currently there are no revision tests assigned by your
                      teacher.
                      </p>
                      <p>
                      Hop over to{" "}
                      <span className="highlight" style={{fontWeight:"700"}}>My Revision</span> to create
                      your own test and start revising!
                    </p>
                  </div>
                </div>
              </div>
            )
          ) : // Show My Revision Tests for B2B users
          myRevisionTests.length > 0 ? (
            myRevisionTests.map((test) => (
              <div key={test.rev_id} className="revision-test-card">
                <div>
                  <div className="revision-test-header">
                    <Image
                      src={getRevisionIcon(test.is_open, test.session_status)}
                      alt="Revision Icon"
                      className="revision-header-icon"
                    />
                    <div className="revision-test-info">
                      <h3 className="revision-test-title">{test.test_name}</h3>
                      <p className="revision-test-subtitle">
                        {test.is_open == false ||
                        test.session_status == "active"
                          ? `Created on: ${formatDate(test.assigned_at)}`
                          : `Submitted on: ${formatDate(test.assigned_at)}`}
                      </p>
                    </div>
                    {/* Conditional rendering based on status */}

                    {/* {test.is_open === true &&
                      test.session_status == "completed" && (
                        <div className="revision-accuracy-percentage">
                          <span className="revision-accuracy-percentage-txt">
                            {test.total_questions > 0
                              ? Math.round(
                                  (test.total_correct / test.total_questions) *
                                    100
                                )
                              : 0}
                            %
                          </span>
                          <p
                            style={{
                              fontSize: "12px",
                              color: "#7CB342",
                              fontWeight: "600",
                              margin: "0",
                            }}
                          >
                            Accuracy
                          </p>
                        </div>
                      )} */}


                      {(test.is_open == true && test.session_status == "completed") && (
                              <>
                                <div className="revision-accuracy-percentage">
                                  <span className="revision-accuracy-percentage-txt">
                                    {test.total_questions > 0
                                      ? Math.round(
                                          (test.total_correct /
                                            test.total_questions) *
                                            100
                                        )
                                      : 0}
                                    %
                                  </span>
                                  <p
                                    style={{
                                      fontSize: "12px",
                                      color: "#7CB342",
                                      fontWeight: "600",
                                      margin: "0",
                                    }}
                                  >
                                    Accuracy
                                  </p>
                                </div>

                                <div
                                  className="revision-accuracy-percentage-openflashcard"
                                  style={{ cursor: "pointer" }}
                                  onClick={() => {
                                    // Open flashcard for completed test
                                    const chapterData = chapterList.find(
                                      (ch) =>
                                        ch.chapter_id === test.chapter_ids[0]
                                    );
                                    const courseId = chapterData?.course_id;
                                    const sectionId = chapterData?.section_id;
                                    const chapterIdsString =
                                      test.chapter_ids.join(",");
                                    const subjectName =
                                      chapterData?.subject_name || "";

                                    fetchRevisionFeedback(
                                      courseId,
                                      sectionId,
                                      test.rev_id,
                                      test.test_name,
                                      subjectName,
                                      chapterIdsString,
                                      "review"
                                    );
                                  }}
                                >
                                  <Image
                                    src={reviewflashcard}
                                    width={40}
                                    height={40}
                                  />
                                </div>
                              </>
                            )}
                    {test.is_open === true &&
                      test.session_status == "active" && (
                        <button className="revision-play-icon">
                          <FaPause />
                        </button>
                      )}
                  </div>
                  <div className="revision-topics-list">
                    {test.chapter_names.map((topic, index) => (
                      <div key={index} className="revision-topic-item">
                        <Image
                          src={RaiseBook}
                          alt="Raise Book Icon"
                          className="revision-topic-icon"
                        />
                        <span>{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="revision-action-buttons">
                  {getActionButtons(
                    test.is_open,
                    test.session_status,
                    test.rev_id,
                    test.chapter_ids[0],
                    test.test_name,
                    test.chapter_ids
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="revision-empty-state">
              <div className="progress-chapter-static">
                <div className="popup-center">
                  <Image
                    src={NoRevision}
                    alt="Chapter loading"
                    className="progress-popup-icon"
                    width={300}
                    height={300}
                  />
                </div>
                <div className="progress-chapter-static-content">
                  <h3>Hey Explorer!</h3>
                  <p>You have not created any revision tests yet.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {showCreatePopup && (
        <div className="popup-overlay">
          <div
            className="b2c-subscription-action"
            style={{ maxHeight: "95vh" }}
          >
            <div
              className="popup-header"
              style={{ justifyContent: "space-between" }}
            >
              <h2>
                {currentStep === 1 ? "Select Subject" : "Select Chapters"}
              </h2>
              <button className="close-btn" onClick={handleClosePopup}>
                <RxCross2 />
              </button>
            </div>
            <p className="chapter-instruction">
              {userData?.is_b2c === true
                ? "Choose 1 chapter to begin your revision."
                : "Choose upto 3 chapters to begin your revision."}
            </p>

            {/* Progress indicator */}
            <div className="revision-progress-indicator">
              <div>
                <span className="revision-progress-step">{currentStep} </span>
                <span className="revision-progress-text"> of 2</span>
              </div>

              <div className="revision-progress-bar-container">
                <div
                  className="revision-progress-bar-filled"
                  style={{ width: "50%" }}
                ></div>
                <div
                  className="revision-progress-bar-filled"
                  style={{
                    width: "50%",
                    backgroundColor: currentStep === 2 ? "#6FCF97" : "#D1D1D1",
                  }}
                ></div>
              </div>
            </div>

            <div className="revisionZone-content">
              {currentStep === 1 && (
                <div className="subject-selection">
                  {subjects.map((subject) => (
                    <div
                      key={subject.id}
                      className={`subject-item ${
                        selectedSubject === subject.name ? "selected" : ""
                      }`}
                      onClick={() => handleSubjectSelect(subject.name)}
                    >
                      {subject.name}
                    </div>
                  ))}
                </div>
              )}
              {currentStep === 2 && (
                <div>
                  {getChaptersBySubject(selectedSubject).map((chapter) => {
                    const isSelected = selectedChapters.find(
                      (ch) => ch.id === chapter.id
                    );
                    // const isDisabled = !isSelected && selectedChapters.length >= 3;
                    const maxChapters =
                      userData?.is_b2c && userData?.free ? 1 : 3;
                    const isDisabled =
                      !isSelected && selectedChapters.length >= maxChapters;

                    return (
                      <div
                        key={chapter.id}
                        className={`revision-chapter-item ${
                          isSelected ? "selected" : ""
                        } ${isDisabled ? "disabled" : ""}`}
                        onClick={() => {
                          if (!isDisabled) {
                            handleChapterSelect(chapter);
                          }
                        }}
                        style={{
                          cursor: isDisabled ? "not-allowed" : "pointer",
                          opacity: isDisabled ? 0.5 : 1,
                          pointerEvents: isDisabled ? "none" : "auto",
                        }}
                      >
                        <div className="revision-chapter-content">
                          <div className="cardimg">
                            <Image
                              src={getSubjectIcon(selectedSubject)}
                              alt="chapter-icon"
                              className="avatar"
                              width={30}
                              height={30}
                              style={{ opacity: isDisabled ? 0.5 : 1 }}
                            />
                          </div>
                          <span
                            className="chapter-name"
                            style={{ opacity: isDisabled ? 0.5 : 1 }}
                          >
                            {chapter.name}
                          </span>
                        </div>
                        <div className="revision-chapter-checkbox">
                          {isSelected ? (
                            <div className="revision-checkbox-selected">✓</div>
                          ) : (
                            <div
                              className="revision-checkbox-unselected"
                              style={{ opacity: isDisabled ? 0.3 : 1 }}
                            ></div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="popup-footer" style={{ marginTop: "40px" }}>
              <button
                className="claim-btn"
                onClick={handleContinue}
                disabled={!canContinue()}
                style={{
                  width: "100%",
                  opacity: canContinue() ? 1 : 0.5,
                  cursor: canContinue() ? "pointer" : "not-allowed",
                }}
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
      <FlashcardApp
        isOpen={showFlashcard}
        onClose={() => {
          setShowFlashcard(false);
          setRstudentRecall((prev) => (prev == 0 ? 1 : 0));
        }}
        rFeedbackData={rFeedbackData}
        revId={currentRevId}
        sectionId={currentSectionId}
        setIsLoader={setIsLoader}
        review_name={reviewchapterName}
        subject_name={reviewSubjectName}
        userData={userData}
        setFreeTrialBtcNew1={setFreeTrialBtcNew1}
        setIsSubscriptionEndedPopUp={setIsSubscriptionEndedPopUp}
        setShowUpgradePopup={setShowUpgradePopup}
        testText={testText}
        activeTab={activeTab}
      />

      {isSubscriptionsPopup && (
        <SubscriptionPopup
          open={isSubscriptionsPopup}
          onClose={() => setIsSubscriptionsPopup(false)}
          plansData={isSubscriptionsData.data}
          selectedPlan={selectedPlan}
          onSelectPlan={handlePlanSelect}
          // onPayNow={handlePayNow}
          // onPayNow={() => handlePayNow(selectedPlan, userData)}
          onPayNow={(appliedCoupon) => handlePayNow(selectedPlan, userData, appliedCoupon)}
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

      {subscribeSuccessfulPopup && planData && (
        <SubscriptionSuccessPopup
          open={subscribeSuccessfulPopup}
          onClose={() => setSubscribeSuccessfulPopup(false)}
          plan={planData} // pass the plan object for the bought plan
          type="buy"
        />
      )}



<UnlockVideoPopup
  open={showUpgardePopup}
  onClose={() => setShowUpgradePopup(false)}
  setAcadAllyProPopup={setAcadAllyProPopup}
/>

<AcadallyProPopup
  open={acadAllyProPopup}
  onClose={() => setAcadAllyProPopup(false)}
  setShowPlanPopup={setShowPlanPopup}
/>

<ShowPlanPopupVas
  open={showPlanPopup}
  onClose={() => setShowPlanPopup(false)}
  handleVasPayNow={handleVasPayNow}
  isVasApiLoader={isVasApiLoader}
/>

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
      {/* {showUpgardePopup && (
        <div className="modal-overlay">
          <div className="resources-unlockVideo">
            <div className="popup-header">
              <h2></h2>
              <button
                className="close-btn"
                style={{ top: "0px" }}
                onClick={() => setShowUpgradePopup(false)}
              >
                <RxCross2 />
              </button>
            </div>

            <div className="notassignedpopupimg" style={{ marginTop: "70px" }}>
              <Image
                src={UnlockVideo}
                alt="PlantPopup"
                className="progress-popup-icon"
              />
            </div>

            <div className="popup-content">
              <h3
                style={{
                  color: "#5E5E5E",
                  marginBottom: "12px",
                  fontSize: "24px",
                }}
              >
                Unlock Video!
              </h3>
              <p>Watch all videos with AcadAlly Pro.</p>
            </div>

            <div className="popup-footer">
              <button
                className="understood-btn"
                onClick={() => {
                  handleReadUrlCall();
                  handleGetAmountByGrade();
                  setShowUpgradePopup(false);
                  setAcadAllyProPopup(true);
                }}
              >
                Upgrade
              </button>
            </div>
          </div>
        </div>
      )} */}

      {/* {acadAllyProPopup && (
        <div className="modal-overlay">
          <div className="b2c-subscription-action">
            <div className="popup-header">
              <h2></h2>
              <button
                className="close-btn"
                style={{ top: "0px" }}
                onClick={() => {
                  setAcadAllyProPopup(false);
                }}
              >
                <RxCross2 />
              </button>
            </div>
            <Image src={UpgradeAcadally} alt="PlantPopup" />
            <h3 className="upgrade-description">
              Achieving mastery is about to become a lot{" "}
              <span style={{ color: "#FF8A00" }}>easier</span> with access to
              all premium content and features.
            </h3>
            <div className="features-container">
              <h3 className="features-title">With Pro, You Can:</h3>
              <div className="feature-item">
                <Image
                  src={Feature1}
                  alt="Video Icon"
                  width={40}
                  height={40}
                  className="feature-icon"
                />
                <div className="feature-content">
                  <h4 className="feature-title">Get Unlimited Video Access</h4>
                  <p className="feature-description">
                    All concepts, anytime, anywhere
                  </p>
                </div>
              </div>
              <div className="feature-item">
                <Image
                  src={Feature2}
                  alt="Clock Icon"
                  width={40}
                  height={40}
                  className="feature-icon"
                />
                <div className="feature-content">
                  <h4 className="feature-title">Rewatch Anytime</h4>
                  <p className="feature-description">
                    Learn at your pace, revisit when needed
                  </p>
                </div>
              </div>
              <div className="feature-item">
                <Image
                  src={Feature3}
                  alt="Brain Icon"
                  width={40}
                  height={40}
                  className="feature-icon"
                />
                <div className="feature-content">
                  <h4 className="feature-title">
                    Achieve Stronger Conceptual Clarity
                  </h4>
                  <p className="feature-description">
                    Visual learning that stays with you
                  </p>
                </div>
              </div>
              <div className="feature-item">
                <Image
                  src={Feature4}
                  alt="Calendar Icon"
                  width={40}
                  height={40}
                  className="feature-icon"
                />
                <div className="feature-content">
                  <h4 className="feature-title">1-Year Validity</h4>
                  <p className="feature-description">
                    Continuous access throughout the school year
                  </p>
                </div>
              </div>
              <p className="terms-text">
                By proceeding, you agree to our{" "}
                <span className="terms-link">
                  <Link
                    style={{ color: "#ff8a00" }}
                    href={"/login/term?id=1"}
                    className="policy-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Terms and Conditions
                  </Link>
                </span>
                .
              </p>
            </div>

            <div className="popup-footer">
              <button
                className="understood-btn"
                onClick={() => {
                  setAcadAllyProPopup(false);
                  setShowPlanPopup(true);
                }}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      )} */}

      {/* {acadAllyProPopup && (
        <div className="modal-overlay">
          <div className="b2c-subscription-action">
            <div className="popup-header">
              <h2></h2>
              <button
                className="close-btn"
                style={{ top: "0px" }}
                onClick={() => {
                  setAcadAllyProPopup(false);
                }}
              >
                <RxCross2 />
              </button>
            </div>
            <Image src={UpgradeAcadally} alt="PlantPopup" />
            <h3 className="upgrade-description">
              Achieving mastery is about to become a lot{" "}
              <span style={{ color: "#FF8A00" }}>easier</span> with access to
              all premium content and features.
            </h3>
            <div className="features-container">
              <h3 className="features-title">With Pro, You Can:</h3>
              <div className="feature-item">
                <Image
                  src={Feature1}
                  alt="Video Icon"
                  width={40}
                  height={40}
                  className="feature-icon"
                />
                <div className="feature-content">
                  <h4 className="feature-title">Get Unlimited Video Access</h4>
                  <p className="feature-description">
                    <div
                      className="resourceDescriptionText"
                      style={{ display: "inline" }}
                    >
                      <span
                        ref={(el) =>
                          (iconRefs.current["videos-tooltip-1"] = el)
                        }
                        onClick={(e) =>
                          handleTooltipClick("videos-tooltip-1", e)
                        }
                        style={{
                          cursor: "pointer",
                          textDecoration: "underline",
                          color: "#949494",
                          fontWeight: 700,
                          marginRight: "5px",
                        }}
                      >
                        {videoUrlData?.lu_name?.length} bite-sized Videos
                      </span>
                      
                      {activeTooltip === "videos-tooltip-1" && (
                        <div className="locktooltip-container-click">
                          <div
                            className="locktooltip-click1"
                            ref={tooltipRef}
                            style={{
                              top: "15px",
                              left: "0px",
                              position: "absolute",
                              zIndex: 1000,
                            }}
                          >
                           
                            <div className="locktooltip-content-video">
                              {videoUrlData?.lu_name?.map((luName, index) => (
                                <div className="locktooltip-row" key={index}>
                                  <div className="locktooltip-icon">
                                    <Image
                                      src={lockVideoIcon}
                                      alt="Video Icon"
                                      width={15}
                                      height={15}
                                    />
                                  </div>
                                  <span className="locktooltip-text">
                                    {luName && luName.length > 60
                                      ? `${luName.substring(0, 60)}...`
                                      : luName}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                    and
                    
                    <div
                      className="resourceDescriptionText"
                      style={{ display: "inline" }}
                    >
                      <span
                        ref={(el) =>
                          (iconRefs.current["videos-tooltip-2"] = el)
                        }
                        onClick={(e) =>
                          handleTooltipClick("videos-tooltip-2", e)
                        }
                        style={{
                          cursor: "pointer",
                          textDecoration: "underline",
                          color: "#949494",
                          fontWeight: 700,
                          marginLeft: "5px",
                        }}
                      >
                        {videoUrlData?.topic_list?.length} long-form Videos
                      </span>
                     
                      {activeTooltip === "videos-tooltip-2" && (
                        <div className="locktooltip-container-click">
                          <div
                            className="locktooltip-click2"
                            ref={tooltipRef}
                            style={{
                              top: "15px",
                              right: "50px",
                              position: "absolute",
                              zIndex: 1000,
                            }}
                          >
                            <div className="locktooltip-content-video">
                              {videoUrlData?.topic_list?.map(
                                (topicName, index) => (
                                  <div className="locktooltip-row" key={index}>
                                    <div className="locktooltip-icon">
                                      <Image
                                        src={lockVideoIcon}
                                        alt="Video Icon"
                                        width={15}
                                        height={15}
                                      />
                                    </div>
                                    <span className="locktooltip-text">
                                      {topicName && topicName.length > 60
                                        ? `${topicName.substring(0, 60)}...`
                                        : topicName}
                                    </span>
                                  </div>
                                )
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </p>
                </div>
              </div>
              <div className="feature-item">
                <Image
                  src={Feature2}
                  alt="Clock Icon"
                  width={40}
                  height={40}
                  className="feature-icon"
                />
                <div className="feature-content">
                  <h4 className="feature-title">Rewatch Anytime</h4>
                  <p className="feature-description">
                    Learn at your pace, revisit when needed
                  </p>
                </div>
              </div>
              <div className="feature-item">
                <Image
                  src={Feature3}
                  alt="Brain Icon"
                  width={40}
                  height={40}
                  className="feature-icon"
                />
                <div className="feature-content">
                  <h4 className="feature-title">
                    Achieve Stronger Conceptual Clarity
                  </h4>
                  <p className="feature-description">
                    Visual learning that stays with you
                  </p>
                </div>
              </div>
              <div className="feature-item">
                <Image
                  src={Feature4}
                  alt="Calendar Icon"
                  width={40}
                  height={40}
                  className="feature-icon"
                />
                <div className="feature-content">
                  <h4 className="feature-title">1-Year Validity</h4>
                  <p className="feature-description">
                    Continuous access throughout the school year
                  </p>
                </div>
              </div>
              <p className="terms-text">
                By proceeding, you agree to our{" "}
                <span className="terms-link">
                  <Link
                    style={{ color: "#ff8a00" }}
                    href={"/login/term?id=1"}
                    className="policy-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Terms and Conditions
                  </Link>
                </span>
                .
              </p>
            </div>

            <div className="popup-footer">
              <button
                className="understood-btn"
                onClick={() => {
                  setAcadAllyProPopup(false);
                  setShowPlanPopup(true);
                }}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      )} */}

      {/* {showPlanPopup && (
        <div className="popup-overlay">
          <div className="b2c-subscription-action">
            <div
              className="popup-header"
              style={{ justifyContent: "flex-start" }}
            >
              <h2>Confirm Your Subscription</h2>
              <button
                className="close-btn"
                onClick={() => setShowPlanPopup(false)}
              >
                <RxCross2 />
              </button>
            </div>
            <div className="subscription-content">
              <div className="subscription-card b2byear-card">
              
                <div>
                  <p
                    className="cardyear"
                    style={{
                      fontWeight: 800,
                      marginBottom: "10px",
                      fontSize: "16px",
                    }}
                  >
                    1 Year Plan
                  </p>

                  <div className="card-right">
                    <div
                      className="pricing-box"
                      style={{ textAlign: "center" }}
                    >
                      <div className="original-price-container">
                        <span className="original-price">
                          ₹{amountGrade?.data?.total_amount ?? 2000}
                        </span>
                        <Image
                          src={Originalpriceline}
                          alt="strikethrough"
                          width={60}
                          height={8}
                          className="price-strikethrough-img"
                        />
                      </div>
                      <div
                        className="price-current-container"
                        style={{ justifyContent: "center" }}
                      >
                        <div className="current-price">
                          ₹{amountGrade?.data?.final_amount ?? 999}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="subscription-card-left">
                  <div className="discount-cloud-container">
                    <div className="cloud-background-with-image">
                      <Image
                        src={BlueCloud}
                        alt="Cloud Background"
                        width={60}
                        height={30}
                        className="cloud-background-img"
                      />
                      <div className="discount-content">
                        <div className="discount-percentage">
                          {amountGrade?.data?.discount_percent ?? 50}%
                        </div>
                        <div className="discount-text">Discount</div>
                      </div>
                    </div>
                    <div className="countdown-timer">
                      <div className="timer-box">
                        <div className="timer-number">{timer.hours}</div>
                      </div>
                      <div className="timer-separator">:</div>
                      <div className="timer-box">
                        <div className="timer-number">{timer.minutes}</div>
                      </div>
                      <div className="timer-separator">:</div>
                      <div className="timer-box">
                        <div className="timer-number">{timer.seconds}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="order-summary-container">
                <h4 className="order-summary-header">Order Summary</h4>
                <div className="order-summary-content">
                  <div className="order-summary-item">
                    <span className="order-item-label">Acadally Pro</span>
                    <span className="order-item-price">
                      Rs. {amountGrade?.data?.total_amount ?? 2000}
                    </span>
                  </div>
                  <div className="order-summary-item">
                    <span className="order-item-label">
                      Limited Time Discount
                    </span>
                    <span className="order-item-price order-item-discount">
                      -Rs. {amountGrade?.data?.discount_amount ?? 1001}
                    </span>
                  </div>
                  <div className="order-summary-item">
                    <span className="order-total-label">Total</span>
                    <span className="order-total-price">
                      Rs. {amountGrade?.data?.final_amount ?? 999}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="popup-footer">
              <button
                className="understood-btn"
                onClick={handleVasPayNow}
                disabled={isVasApiLoader}
              >
                Pay Now
              </button>
            </div>
          </div>
        </div>
      )} */}

      {resourceSuccessPopUp && (
        <div className="success-popup-overlay">
          <div className="success-popup" ref={resourcesuccessPopupRef} style={{ width: "450px" }}>
            <div className="success-popup-content">
              <Image
                src={SuccesPopup}
                alt="Success Icon"
                width={300}
                height={120}
              />
              <h3>Thank you for your Purchase!</h3>
              <p>
                The Payment receipt has been sent to your Email Id and Mobile
                Number.{" "}
              </p>
            </div>
          </div>
        </div>
      )}

      {isLoader || isApiLoader || isVasApiLoader ? <Loader /> : ""}
    </div>
  );
};
export default RevisionZone;
