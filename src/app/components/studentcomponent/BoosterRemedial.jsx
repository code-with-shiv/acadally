"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import BoosterUpArrow from "../../../../public/images/studentimg/BoosterUpArrow.svg";
import BoosterUpBigArrow from "../../../../public/images/studentimg/BoosterUpBigArrow.svg";
import SubscriptionPopup from "../../components/studentcomponent/modal/SubscriptionPopup";
import v2BoosterUpArrow from "../../../../public/images/studentimg/v2BoosterUpArrow.svg";
import v2BoosterUpBigArrow from "../../../../public/images/studentimg/v2BoosterUpBigArrow.svg";
import { useRouter } from "next/navigation";
import ProgressTree from "../../../../public/images/studentimg/ProgressNewTree.svg";
import ProgressNewPlant from "../../../../public/images/studentimg/ProgressNewPlant.svg";
import ProgressFruitTree from "../../../../public/images/studentimg/ProgressFruitTree.svg";
import LockedPaa from "../../../../public/images/studentimg/lockedPaa.svg";
import ProgressHalfPlant from "../../../../public/images/studentimg/ProgressHalfPlant.svg";
import Resourcebox from "../../../../public/images/studentimg/resourcebox.svg";
import opacitytree1 from "../../../../public/images/studentimg/opacitytree1.svg";
import opacitytree2 from "../../../../public/images/studentimg/opacitytree2.svg";
import opacitytree3 from "../../../../public/images/studentimg/opacitytree3.svg";
import LoaderPaa from "../../components/studentcomponent/LoaderPaa";
import { RxCross2 } from "react-icons/rx";
import { FiArrowLeft } from "react-icons/fi";
import BoosterPopupVideo from "../../../../public/images/studentimg/boosterpopupvideo.svg";
import BoosterPopupFlashcard from "../../../../public/images/studentimg/boosterpopupflashcard.svg";
import SaplingPopup from "../../../../public/images/studentimg/SaplingPopup.svg";
import PlantPopup from "../../../../public/images/studentimg/PlantPopup.svg";
import TreePopup from "../../../../public/images/studentimg/TreePopup.svg";
import MasterPopup from "../../../../public/images/studentimg/MasterPopup.svg";
import FreetrialOFF from "../../../../public/images/studentimg/freetrialOFF.svg";
import lucircle from "../../../../public/images/studentimg/lucircle.svg";
import axiosInstance from "../../auth";
import SubscriptionEnded from "../../../../public/images/studentimg/subscriptionEnded.svg";
import SubscriptionSuccessPopup from "../../components/studentcomponent/modal/SubscriptionSuccessPopup";
import { useSubscriptionPayment } from "../../components/studentcomponent/studentapi/useSubscriptionPayment";
import ErrorPopup from "../../components/studentcomponent/modal/ErrorPopup";
import { reportIssueApi } from "../../components/studentcomponent/studentapi/reportIssueApi";
import SnapNotes from "../../components/studentcomponent/modal/SnapNotes";
import { useVasSubscriptionPay } from "../../components/studentcomponent/studentapi/useVasSubscriptionPay";
import SuccesPopup from "../../../../public/images/studentimg/purchaseComplete.svg";
import moengage from "@moengage/web-sdk";
import UnlockVideoPopup from "../../components/studentcomponent/modal/UnlockVideoPopup";
import AcadallyProPopup from "../../components/studentcomponent/modal/AcadallyProPopup";
import ShowPlanPopupVas from "../../components/studentcomponent/modal/ShowPlanPopupVas";
import Boostergiveup from "../../../../public/images/studentimg/boostergiveup.svg";
import Coin from "../../../../public/images/studentimg/Coin.svg";
import { createPortal } from "react-dom";






// Component for rendering the question and handling quiz logic
const BoosterRemedial = ({
  homeId,
  resourceValue,
  pageStatus,
  showStaticpopup,
  luId,
  setreCallUserDataApi,
}) => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_LEAP_API_URL;
  const [isLoader, setIsloader] = useState(true);
  const [paaData, setPaaData] = useState([]);
  const [progressPercentage, setProgressPercentage] = useState(0);
  const [progressLevel, setProgressLevel] = useState(0);
  const [infoCoin, setInfoCoin] = useState(false);
  const [borderCardLu, setBorderCardShowLu] = useState("");
  const [flashCardLuid, setFlashCardLuid] = useState("");
  const [advancedChallenges, setAdvancedChallenges] = useState(false);
  const [boosterVideocardpopup, setboosterVideocardpopup] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0); // Default to 24 hours in seconds
  const [isSubscriptionEndedPopUp, setIsSubscriptionEndedPopUp] = useState(false);
  const [showNoQuestionPopup, setShowNoQuestionPopup] = useState(false);
  const [userData, setUserData] = useState(null);
  const [freeTrialBtcNew1, setFreeTrialBtcNew1] = useState(false);
  const [reCallUserData, setReCallUserData] = useState(0);
  const hours = Math.floor(timeLeft / 3600)
    .toString()
    .padStart(2, "0");
  const minutes = Math.floor((timeLeft % 3600) / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (timeLeft % 60).toString().padStart(2, "0");
  const router = useRouter();
  const popupRef = useRef(null);
  const tooltipRefs = useRef({});
  const iconRefs = useRef({});
  const [showTooltip, setShowTooltip] = useState(false);
  const iconRef = useRef(null);
  const tooltipRef = useRef(null);
  const [isSubscriptionsPopup, setIsSubscriptionsPopup] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("yearly");
  const [isSubscriptionsData, setIsSubscriptionsData] = useState([]);
  const [subscribeSuccessfulPopup, setSubscribeSuccessfulPopup] =
    useState(false);
  const [planData, setPlanData] = useState(null);
  const [studentData, setStudentData] = useState(null);
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoaderApi, setIsLoaderApi] = useState(false);
  const [showFlashcard, setShowFlashcard] = useState(false);
  const [rFeedbackData, setRfeedbackData] = useState([]);
  const [showBoostInSnapNotes, setShowBoostInSnapNotes] = useState(false);
  const [showUpgardePopup, setShowUpgradePopup] = useState(false);
  const [acadAllyProPopup, setAcadAllyProPopup] = useState(false);
  const [showPlanPopup, setShowPlanPopup] = useState(false);
  const [resourceSuccessPopUp, setResourceSuccessPopUp] = useState(false);
  const resourcesuccessPopupRef = useRef(null);
  const [giveUpPopup, setGiveUpPopup] = useState(false);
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

  useEffect(() => {
    if (paaData?.data?.feedback) {
      // Look for the first enabled "Need Practice" item
      const findFirstNeedsPractice = (items) => {
        for (const item of items) {
          // Check current item
          if (item?.tag === "Need Practice" && item?.enable === true) {
            return item.lu_id;
          }
          // Check nested children recursively
          if (Array.isArray(item?.child) && item.child.length > 0) {
            const foundInChild = findFirstNeedsPractice(item.child);
            if (foundInChild) {
              return foundInChild;
            }
          }
        }
        return null;
      };

      const needsPracticeLuId = findFirstNeedsPractice(paaData.data.feedback);


      if (needsPracticeLuId) {
        setFlashCardLuid(needsPracticeLuId);
      } else {
        setFlashCardLuid(""); // Reset if no "Need Practice" item found
      }
    } else {
      console.log("No paaData feedback available");
    }
  }, [paaData?.data?.feedback]);

  const checkFlashCardExists = (luId) => {
    return paaData?.data?.flash_card?.includes(luId) || false;
  };

  const { handlePayNow: handleVasPayNow, isApiLoader: isVasApiLoader } =
    useVasSubscriptionPay({
      onSuccess: () => {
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

  const { handlePayNow, isApiLoader } = useSubscriptionPayment({
    onSuccess: (plan) => {
      moengage.track_event("subscription_successful", {
        user_id: userData?.student_id || "",
        platform: "Web",
      });
      setReCallUserData((prev) => (prev === 1 ? 0 : 1));
      setShowFlashcard(false);
      setPlanData(plan);
      setSubscribeSuccessfulPopup(true);
      setIsSubscriptionsPopup(false);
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
        studentData: studentData,
        reportedQuestionId: "001",
        popupType: "001",
        reviewChapterName: "001",
        reviewTopicName: "001",
        reviewSubjectName: "001",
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
    const fetchStudentInfo = async () => {
      try {
        const response = await axiosInstance.get(
          "studentapis/get_student_info"
        );
        if (response?.data?.status?.toLowerCase() == "success") {
          setStudentData(response.data.data);
        }
      } catch (err) {
        console.error("Error fetching student info:", err);
      } finally {
      }
    };
    fetchStudentInfo();
  }, []);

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
    showStaticpopup == 1
      ? setAdvancedChallenges(true)
      : setAdvancedChallenges(false);
  }, [showStaticpopup]);

  useEffect(() => {
    const getUserData = () => {
      setIsloader(true);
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
        setIsloader(false);
      }
    };

    getUserData();
  }, [reCallUserData]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        tooltipRef.current &&
        !tooltipRef.current.contains(event.target) &&
        iconRef.current &&
        !iconRef.current.contains(event.target)
      ) {
        setShowTooltip(false);
      }
    }
    if (showTooltip) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showTooltip]);

  const handleTooltipClick = (luId, parentIndex, itemIndex, event) => {
    event.stopPropagation();
    const uniqueId = `${luId}_${parentIndex}_${itemIndex}`; // Create unique ID combining lu_id and indexes
    setActiveTooltip(activeTooltip == uniqueId ? null : uniqueId);
  };

  useEffect(() => {
    function handleClickOutside(event) {
      // Check if click was outside any tooltip or icon
      const clickedOutsideBoth =
        Object.values(tooltipRefs.current).every(
          (tooltip) => !tooltip || !tooltip.contains(event.target)
        ) &&
        Object.values(iconRefs.current).every(
          (icon) => !icon || !icon.contains(event.target)
        );
      if (clickedOutsideBoth && activeTooltip !== null) {
        setActiveTooltip(null);
      }
    }
    if (activeTooltip !== null) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [activeTooltip]);

  const fetchStudentBookmarks = async (
    lu_list,
    hasNeedsPracticeBorder = false
  ) => {
    setIsloader(true);
    try {
      const lu_ids_string = Array.isArray(lu_list)
        ? lu_list.join(",")
        : lu_list;
      const response = await axiosInstance.get("/studentapis/show_flash_card", {
        params: {
          lu_ids: lu_ids_string,
        },
      });
      const feedbackData = response?.data?.data?.learning_units;

      if (!feedbackData || feedbackData.length < 1) {
        // Same logic as above for no lu_list

        if (hasNeedsPracticeBorder == true) {
          if (quizlength > 0 && paaData?.data?.booster_enable) {
            handleBoostClick();
          } else if (!(quizlength < 1 && paaData?.data?.version == 2)) {
            handleBoostClickpopup();
          } else {
            handleBoostClick();
          }
          return; // Exit early, don't show flashcard
        } else {
          setIsloader(false);
          return;
        }
      }

      setShowBoostInSnapNotes(hasNeedsPracticeBorder);
      setRfeedbackData(response?.data?.data?.learning_units || []);
      setShowFlashcard(true);
    } catch (error) {
      console.error("Error fetching bookmarks:", error);
    } finally {
      setIsloader(false);
    }
  };
  const handleBoostClick = async () => {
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
          setIsloader(true);
          const url = `/student/boosterquiz?home=${homeId}&start=1&resourceValue=${resourceValue}&pagestatus=${pageStatus}${luId ? `&lu_id=${luId}` : ""
            }`;
          router.push(url);
        } else {
          if (user?.subscription_id == null) {
            setFreeTrialBtcNew1(true);
          } else {
            setIsSubscriptionEndedPopUp(true);
          }
        }
      }
    } catch (err) {
      showApiError(`studentapis/fetch_user_detail`, err);
      console.error("Error fetching user details:", err);
    }
  };

  const handleBoostClickpopup = async () => {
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
          if (
            API_BASE_URL &&
            (API_BASE_URL.includes("demo") || API_BASE_URL.includes("emrs"))
          ) {
            setShowNoQuestionPopup(true);
          } else {
            setInfoCoin(true);
          }
        } else {
          if (user?.subscription_id == null) {
            setFreeTrialBtcNew1(true);
          } else {
            setIsSubscriptionEndedPopUp(true);
          }
        }
      }
    } catch (err) {
      showApiError(`studentapis/fetch_user_detail`, err);
      console.error("Error fetching user details:", err);
    }
  };
  // Add useEffect for click outside handler
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setAdvancedChallenges(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const storedPaa = localStorage.getItem("paa");
    if (storedPaa) {
      setIsloader(true);
      try {
        const parsedPaa = JSON.parse(storedPaa);
        if (parsedPaa?.status?.toLowerCase() === "success") {
          const currentTime = Math.floor(Date.now() / 1000);
          const targetTime = parsedPaa?.data?.lu_time?.time + 24 * 60 * 60;
          const timeDifference = targetTime - currentTime;
          setTimeLeft(timeDifference); // Always update timeLeft
          setPaaData(parsedPaa); // Only set paaData on initial load
          const progress =
            (parsedPaa?.data?.topic_bar?.topic_percentage / 100) * 100;
          setProgressPercentage(progress);
          setProgressLevel(parsedPaa?.data?.topic_bar?.label);
        }
      } catch (error) {
        console.error("Error parsing paa:", error);
      } finally {
        setIsloader(false);
      }
    }
    // Only set paaData, progress, etc. on initial mount
    // On infoCoin change, just update timeLeft
  }, [infoCoin]);

  // useEffect(() => {
  //   const storedPaa = localStorage.getItem("paa");
  //   if (storedPaa) {
  //     setIsloader(true);
  //     try {
  //       const parsedPaa = JSON.parse(storedPaa);
  //       if (parsedPaa?.status?.toLowerCase() == "success") {
  //         const currentTime = Math.floor(Date.now() / 1000); // Current time in epoch
  //         const targetTime = parsedPaa?.data?.lu_time?.time + 24 * 60 * 60;
  //         const timeDifference = targetTime - currentTime;
  //         setTimeLeft(timeDifference); // Set the time left in seconds
  //         setPaaData(parsedPaa);
  //         const progress =
  //           (parsedPaa?.data?.topic_bar?.topic_percentage / 100) * 100;
  //         setProgressPercentage(progress);
  //         setProgressLevel(parsedPaa?.data?.topic_bar?.label);
  //       }
  //       setIsloader(false);
  //     } catch (error) {
  //       setIsloader(false);
  //       console.error("Error parsing paa:", error);
  //     } finally {
  //     }
  //   }
  // }, []);

  // useEffect(() => {
  //   const storedPaa = localStorage.getItem("paa");
  //   if (storedPaa) {
  //     setIsloader(true);
  //     try {
  //       const parsedPaa = JSON.parse(storedPaa);
  //       if (parsedPaa?.status?.toLowerCase() == "success") {
  //         const currentTime = Math.floor(Date.now() / 1000); // Current time in epoch
  //         const targetTime = parsedPaa?.data?.lu_time?.time + 24 * 60 * 60;
  //         const timeDifference = targetTime - currentTime;
  //         setTimeLeft(timeDifference); // Set the time left in seconds
  //       }
  //       setIsloader(false);
  //     } catch (error) {
  //       setIsloader(false);
  //       console.error("Error parsing paa:", error);
  //     } finally {
  //     }
  //   }
  // }, [infoCoin]);

  const handleJourney = () => {
    setIsloader(true);
    if (homeId == 1) {
      router.push(
        `/student?chapterId=${paaData?.data?.topic_id}0&courseId=${paaData?.data?.course_id}`
      );
    } else if (homeId == 2) {
      router.push(
        `/student/progresschapter?chapterid=${paaData?.data?.chapter_id}&courseid=${paaData?.data?.course_id}`
      );
    } else if (homeId == 3) {
      const url = `/student/resourcelist?courseid=${paaData?.data?.course_id
        }&chapterid=${paaData?.data?.chapter_id}&sectionid=${paaData?.data?.section_id
        }&topicid=${paaData?.data?.topic_id}&topicname=${paaData?.data?.topic_name
        }&home=${homeId}&resourceValue=${resourceValue}&pagestatus=${pageStatus}&chaptername=${paaData?.data?.chapter_name
        }&subjectname=${paaData?.data?.subject_name}&schoolid=${paaData?.data?.school_id
        }${luId ? `&lu_id=${luId}` : ""}`;
      router.push(url);
    } else {
      router.push(`/student/`);
    }
  };

  const handletopicressourcesback = (lu_id = null) => {
    setIsloader(true);
    const baseUrl = `/student/resourcelist?courseid=${paaData?.data?.course_id}&chapterid=${paaData?.data?.chapter_id}&sectionid=${paaData?.data?.section_id}&topicid=${paaData?.data?.topic_id}&topicname=${paaData?.data?.topic_name}&home=${homeId}&resourceValue=${resourceValue}&chaptername=${paaData?.data?.chapter_name}&subjectname=${paaData?.data?.subject_name}&schoolid=${paaData?.data?.school_id}&pagestatus=booster`;
    const url = lu_id
      ? `${baseUrl}&lu_id=${lu_id}&lu_list=${paaData?.data?.lu_list}`
      : baseUrl;
    router.push(url);
  };

  const handleReview = () => {
    setIsloader(true);
    const url = `/student/boosterreview?booster_key=${paaData?.data?.booster_key
      }&chapterid=${paaData?.data?.chapter_id}&sectionid=${paaData?.data?.section_id
      }&courseid=${paaData?.data?.course_id}&topicid=${paaData?.data?.topic_id
      }&version=${paaData?.data?.version
      }&home=${homeId}&start=1&resourceValue=${resourceValue}&pagestatus=${pageStatus}${luId ? `&lu_id=${luId}` : ""
      }`;
    router.push(url);
  };
  const quizlength = paaData?.data?.booster_module?.length || 0;
  const getLuId = (boosterKey) => {
    return boosterKey?.split("_")?.pop() || "";
  };

  useEffect(() => {
    if (paaData?.data?.booster_key) {
      const luId = getLuId(paaData?.data?.booster_key);
      setBorderCardShowLu(luId);
    }
  }, [paaData?.data?.booster_key]);

  const checkLuIdExists = (luId) => {
    return paaData?.data?.lu_list?.includes(luId) || false;
  };

  useEffect(() => {
    if (timeLeft <= 0 || !infoCoin) {
      if (timeLeft <= 0) {
        setInfoCoin(false);
      }
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft((prev) => {
        const newTime = prev - 1;
        if (newTime === 0) {
          // Clear interval immediately
          clearInterval(timerId);
          setIsloader(true);

          // Call API when timer hits 0
          const callBoosterAPI = async () => {
            try {
              const response = await axiosInstance.post(
                "/test_generator/start_paa",
                {
                  section_id: paaData?.data?.section_id,
                  course_id: paaData?.data?.course_id,
                  chapter_id: paaData?.data?.chapter_id,
                  topic_id: paaData?.data?.topic_id,
                  lu_ids: paaData?.data?.lu_list,
                  subject_name: paaData?.data?.subject_name,
                  chapter_name: paaData?.data?.chapter_name,
                  topic_name: paaData?.data?.topic_name,
                }
              );

              if (response?.data?.status?.toLowerCase() == "success") {
                localStorage.removeItem("paa");
                localStorage.setItem("paa", JSON.stringify(response.data));

                const currentTime = Math.floor(Date.now() / 1000);
                const targetTime =
                  response.data?.data?.lu_time?.time + 24 * 60 * 60;
                const timeDifference = targetTime - currentTime;
                // setTimeLeft(timeDifference); // Set actual time difference
                setPaaData(response.data);
                const progress =
                  (response.data?.data?.topic_bar?.topic_percentage / 100) *
                  100;
                setProgressPercentage(progress);
                setProgressLevel(response.data?.data?.topic_bar?.label);
                setInfoCoin(false); // Close timer popup after successful API call
              }
            } catch (error) {
              showApiError(`/test_generator/start_paa`, error, {
                section_id: paaData?.data?.section_id,
                course_id: paaData?.data?.course_id,
                chapter_id: paaData?.data?.chapter_id,
                topic_id: paaData?.data?.topic_id,
                lu_ids: paaData?.data?.lu_list,
                subject_name: paaData?.data?.subject_name,
                chapter_name: paaData?.data?.chapter_name,
                topic_name: paaData?.data?.topic_name,
              });
              console.error("Error starting PAA test:", error);
            } finally {
              setIsloader(false);
            }
          };
          callBoosterAPI();
        }
        return newTime;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft, paaData?.data, infoCoin]); // Added paaData as dependency

  useEffect(() => {
    const storedValue = localStorage.getItem("show_first_time_topic_coin");
    if (storedValue && JSON.parse(storedValue) == true) {
      setGiveUpPopup(true);
      // Optionally clear the flag so popup only shows once:
      localStorage.removeItem("show_first_time_topic_coin");
    }
  }, []);

  return (
    <div
      className={
        paaData?.data?.version === 2
          ? "v2-booster-container"
          : "booster-container"
      }
    >
      <div className="progressheader">
        <span onClick={() => handleJourney()} style={{ display: "flex" }}>
          <FiArrowLeft
            className={
              paaData?.data?.version == 2
                ? "v2-booster-backicon"
                : "booster-backicon"
            }
          />
        </span>
        <h2>Booster</h2>
      </div>

      <div className="booster-progressCard">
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
              <span className="chapterTitle" style={{ color: "#8AB424" }}>
                {paaData?.data?.topic_name}
              </span>
              <span
                onClick={() => handletopicressourcesback()}
                style={{ cursor: "pointer" }}
              >
                <Image src={Resourcebox} alt="plant" width={25} height={25} />
              </span>
            </div>
          </div>
        </div>

        <div
          className="booster-flowerplant-box"
          style={{ cursor: "pointer", top: "5px" }}
          onClick={() => {
            setAdvancedChallenges(true);
          }}
        >
          <div className="booster-plant-container">
            <Image src={ProgressNewPlant} alt="plant" width={35} height={35} />

            <Image
              src={progressLevel >= 1 ? ProgressHalfPlant : opacitytree1}
              alt="plant"
              width={35}
              height={35}
            />
            <Image
              src={progressLevel >= 2 ? ProgressTree : opacitytree3}
              alt="plant"
              width={35}
              height={35}
            />
            <Image
              src={progressLevel >= 3 ? ProgressFruitTree : opacitytree2}
              alt="plant"
              width={35}
              height={35}
            />
          </div>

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

      <div className="booster-card-main">
        <div
          className="question-onefeedback"
          style={{ position: "relative", top: "20px" }}
        >
          {paaData?.data?.feedback?.map((group, index) => {
            return (
              <div key={index}>
                <div className=" d-flex feedback-needscard1">
                  <div
                    className="flexarrow"
                    style={index === 1 || index === 2 ? { top: "-330px" } : {}}
                  ></div>
                  <div
                    className={`booster-feedback-topcard2 
                      ${group?.enable == false
                        ? "lockedPaa-card"
                        : group?.tag == "Proficient"
                          ? group?.lu_id == borderCardLu
                            ? "proficient-card proficient-card-border"
                            : "proficient-card"
                          : group?.tag == "Need Practice"
                            ? group?.lu_id == borderCardLu
                              ? "needspractice-card needspractice-card-border"
                              : "needspractice-card"
                            : ""
                      }`}
                  >
                    <div className="dfac1">
                      <div className="paa-tag-button">
                        <div>
                          {group?.enable == true ? (
                            group?.tag ? (
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "5px",
                                }}
                              >
                                {!checkLuIdExists(group?.lu_id) && (
                                  <div className="locktooltip-container-click">
                                    <div
                                      ref={(el) =>
                                      (iconRefs.current[
                                        `${group.lu_id}_${index}_${index}`
                                      ] = el)
                                      }
                                      onClick={(e) =>
                                        handleTooltipClick(
                                          group.lu_id,
                                          index,
                                          index,
                                          e
                                        )
                                      }
                                      style={{ cursor: "pointer" }}
                                    >
                                      <Image
                                        src={lucircle}
                                        width={30}
                                        height={30}
                                      />
                                    </div>
                                    {activeTooltip ===
                                      `${group.lu_id}_${index}_${index}` && (
                                        <div
                                          className="locktooltip-click1"
                                          ref={tooltipRef}
                                          style={{ top: "40px", left: "110px" }}
                                        >
                                          <div
                                            style={{
                                              display: "flex",
                                              alignItems: "flex-start",
                                              flexDirection: "row",
                                              gap: "5px",
                                            }}
                                          >
                                            <div className="cardimg">
                                              <Image
                                                src={lucircle}
                                                alt="Subject Icon"
                                                width={25}
                                                height={25}
                                              />
                                            </div>
                                            <div className="locktooltip-content">
                                              <p>
                                                This is a prior knowledge concept
                                                that you need to learn first to
                                                understand this topic.
                                              </p>
                                            </div>
                                          </div>
                                        </div>
                                      )}
                                  </div>
                                )}
                                <button
                                  className={
                                    group?.tag === "Proficient"
                                      ? "std-proficient"
                                      : group?.tag === "Need Practice"
                                        ? "needspractice"
                                        : ""
                                  }
                                >
                                  {group?.tag}
                                </button>
                              </div>
                            ) : null
                          ) : (
                            <button className="lockedPaa">Locked</button>
                          )}
                        </div>
                        <div
                          onClick={() => {
                            if (group?.enable == true) {
                              const hasNeedsPracticeBorder =
                                group?.tag === "Need Practice" &&
                                group?.lu_id === borderCardLu;
                              fetchStudentBookmarks(
                                [group.lu_id],
                                hasNeedsPracticeBorder
                              );
                            }
                          }}
                          style={{
                            cursor:
                              group?.enable == true ? "pointer" : "not-allowed",
                          }}
                        >
                          {group?.enable == false ? (
                            <Image src={LockedPaa} width={30} height={30} />
                          ) : (
                            checkFlashCardExists(group?.lu_id) && (
                              <Image src={Resourcebox} width={30} height={30} />
                            )
                          )}
                        </div>
                      </div>
                      <p className="topcard-txt">
                        {group?.lu_name ?? "No data available"}
                      </p>
                    </div>
                  </div>
                </div>

                {Array.isArray(group?.child) &&
                  group?.child.map((item, itemIndex) => {
                    return (
                      <div key={itemIndex}>
                        {itemIndex == 0 && (
                          <div className="d-flex feedback-needscard1">
                            <div
                              className="flexarrow"
                              style={{ top: "-20px", left: "30px" }}
                            >
                              <Image
                                src={
                                  paaData?.data?.version == 2
                                    ? v2BoosterUpArrow
                                    : BoosterUpArrow
                                }
                                alt="Coin Icon"
                                className={
                                  paaData?.data?.version == 2
                                    ? "v2-booster-up-arrow"
                                    : "booster-up-arrow"
                                }
                              />
                            </div>
                            <div
                              className={`${{
                                0: "booster-feedback-topcard3 ",
                                1: "booster-feedback-topcard4 ",
                                2: "booster-feedback-topcard5 ",
                              }[itemIndex] || ""
                                } ${item?.enable == false
                                  ? "lockedPaa-card"
                                  : item?.tag == "Proficient"
                                    ? item?.lu_id == borderCardLu
                                      ? "proficient-card proficient-card-border"
                                      : "proficient-card"
                                    : item?.tag == "Need Practice"
                                      ? item?.lu_id == borderCardLu
                                        ? "needspractice-card needspractice-card-border"
                                        : "needspractice-card"
                                      : ""
                                }`}
                            >
                              <div className="dfac1">
                                <div className="paa-tag-button">
                                  <div>
                                    {item?.enable == true ? (
                                      item?.tag ? (
                                        <div
                                          style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "5px",
                                          }}
                                        >
                                          {!checkLuIdExists(item?.lu_id) && (
                                            <div className="locktooltip-container-click">
                                              <div
                                                ref={(el) =>
                                                (iconRefs.current[
                                                  `${item.lu_id}_${index}_${itemIndex}`
                                                ] = el)
                                                }
                                                onClick={(e) =>
                                                  handleTooltipClick(
                                                    item.lu_id,
                                                    index,
                                                    itemIndex,
                                                    e
                                                  )
                                                }
                                                style={{ cursor: "pointer" }}
                                              >
                                                <Image
                                                  src={lucircle}
                                                  width={30}
                                                  height={30}
                                                />
                                              </div>
                                              {activeTooltip ===
                                                `${item.lu_id}_${index}_${itemIndex}` && (
                                                  <div
                                                    className="locktooltip-click1"
                                                    ref={tooltipRef}
                                                    style={{
                                                      top: "40px",
                                                      left: "110px",
                                                    }}
                                                  >
                                                    <div
                                                      style={{
                                                        display: "flex",
                                                        alignItems: "flex-start",
                                                        flexDirection: "row",
                                                        gap: "5px",
                                                      }}
                                                    >
                                                      <div className="cardimg">
                                                        <Image
                                                          src={lucircle}
                                                          alt="Subject Icon"
                                                          width={25}
                                                          height={25}
                                                        />
                                                      </div>
                                                      <div className="locktooltip-content">
                                                        <p>
                                                          This is a prior
                                                          knowledge concept that
                                                          you need to learn first
                                                          to understand this
                                                          topic.
                                                        </p>
                                                      </div>
                                                    </div>
                                                  </div>
                                                )}
                                            </div>
                                          )}
                                          <button
                                            className={
                                              item?.tag === "Proficient"
                                                ? "std-proficient"
                                                : item?.tag === "Need Practice"
                                                  ? "needspractice"
                                                  : ""
                                            }
                                          >
                                            {item?.tag}
                                          </button>
                                        </div>
                                      ) : null
                                    ) : (
                                      <button className="lockedPaa">
                                        Locked
                                      </button>
                                    )}
                                  </div>
                                  <div
                                    onClick={() => {
                                      if (item?.enable == true) {
                                        const hasNeedsPracticeBorder =
                                          item?.tag === "Need Practice" &&
                                          item?.lu_id === borderCardLu;
                                        fetchStudentBookmarks(
                                          [item.lu_id],
                                          hasNeedsPracticeBorder
                                        );
                                      }
                                    }}
                                    style={{
                                      cursor:
                                        item?.enable == true
                                          ? "pointer"
                                          : "not-allowed",
                                    }}
                                  >
                                    {item?.enable == false ? (
                                      <Image
                                        src={LockedPaa}
                                        width={30}
                                        height={30}
                                      />
                                    ) : (
                                      checkFlashCardExists(item?.lu_id) && (
                                        <Image
                                          src={Resourcebox}
                                          width={30}
                                          height={30}
                                        />
                                      )
                                    )}
                                  </div>
                                </div>

                                <p className="topcard-txt">{item.lu_name}</p>
                              </div>
                            </div>
                          </div>
                        )}

                        {itemIndex > 0 && (
                          <div className="d-flex feedback-needscard1">
                            <div
                              className="flexarrow"
                              style={{
                                top: "-170px",
                                left: "30px",
                              }}
                            >
                              <Image
                                src={
                                  paaData?.data?.version == 2
                                    ? v2BoosterUpBigArrow
                                    : BoosterUpBigArrow
                                }
                                alt="Coin Icon"
                                className={
                                  paaData?.data?.version == 2
                                    ? "v2-booster-up-big-arrow"
                                    : "booster-up-big-arrow"
                                }
                              />
                            </div>
                            <div
                              className={`booster-feedback-topcard3
                                ${item?.enable == false
                                  ? "lockedPaa-card"
                                  : item?.tag === "Proficient"
                                    ? item?.lu_id === borderCardLu
                                      ? "proficient-card proficient-card-border"
                                      : "proficient-card"
                                    : item?.tag === "Need Practice"
                                      ? item?.lu_id === borderCardLu
                                        ? "needspractice-card needspractice-card-border"
                                        : "needspractice-card"
                                      : ""
                                }`}
                            >
                              <div className="dfac1">
                                <div className="paa-tag-button">
                                  <div>
                                    {item?.enable == true ? (
                                      item?.tag ? (
                                        <div
                                          style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "5px",
                                          }}
                                        >
                                          {!checkLuIdExists(item?.lu_id) && (
                                            <div className="locktooltip-container-click">
                                              <div
                                                ref={(el) =>
                                                (iconRefs.current[
                                                  `${item.lu_id}_${index}_${itemIndex}`
                                                ] = el)
                                                }
                                                onClick={(e) =>
                                                  handleTooltipClick(
                                                    item.lu_id,
                                                    index,
                                                    itemIndex,
                                                    e
                                                  )
                                                }
                                                style={{ cursor: "pointer" }}
                                              >
                                                <Image
                                                  src={lucircle}
                                                  width={30}
                                                  height={30}
                                                />
                                              </div>
                                              {activeTooltip ===
                                                `${item.lu_id}_${index}_${itemIndex}` && (
                                                  <div
                                                    className="locktooltip-click1"
                                                    ref={tooltipRef}
                                                    style={{
                                                      top: "40px",
                                                      left: "110px",
                                                    }}
                                                  >
                                                    <div
                                                      style={{
                                                        display: "flex",
                                                        alignItems: "flex-start",
                                                        flexDirection: "row",
                                                        gap: "5px",
                                                      }}
                                                    >
                                                      <div className="cardimg">
                                                        <Image
                                                          src={lucircle}
                                                          alt="Subject Icon"
                                                          width={25}
                                                          height={25}
                                                        />
                                                      </div>
                                                      <div className="locktooltip-content">
                                                        <p>
                                                          This is a prior
                                                          knowledge concept that
                                                          you need to learn first
                                                          to understand this
                                                          topic.
                                                        </p>
                                                      </div>
                                                    </div>
                                                  </div>
                                                )}
                                            </div>
                                          )}
                                          <button
                                            className={
                                              item?.tag === "Proficient"
                                                ? "std-proficient"
                                                : item?.tag === "Need Practice"
                                                  ? "needspractice"
                                                  : ""
                                            }
                                          >
                                            {item?.tag}
                                          </button>
                                        </div>
                                      ) : null
                                    ) : (
                                      <button className="lockedPaa">
                                        Locked
                                      </button>
                                    )}
                                  </div>

                                  <div
                                    onClick={() => {
                                      if (item?.enable == true) {
                                        const hasNeedsPracticeBorder =
                                          item?.tag === "Need Practice" &&
                                          item?.lu_id === borderCardLu;
                                        fetchStudentBookmarks(
                                          [item.lu_id],
                                          hasNeedsPracticeBorder
                                        );
                                      }
                                    }}
                                    style={{
                                      cursor:
                                        item?.enable == true
                                          ? "pointer"
                                          : "not-allowed",
                                    }}
                                  >
                                    {item?.enable == false ? (
                                      <Image
                                        src={LockedPaa}
                                        width={30}
                                        height={30}
                                      />
                                    ) : (
                                      checkFlashCardExists(item?.lu_id) && (
                                        <Image
                                          src={Resourcebox}
                                          width={30}
                                          height={30}
                                        />
                                      )
                                    )}
                                  </div>
                                </div>
                                <p className="topcard-txt">{item.lu_name}</p>
                              </div>
                            </div>
                          </div>
                        )}

                        {Array.isArray(item?.child) &&
                          item?.child.map((itemchild, itemIndexchild) => {
                            return (
                              <div key={itemIndexchild}>
                                {itemIndexchild == 0 && (
                                  <div className="d-flex feedback-needscard1">
                                    <div
                                      className="flexarrow"
                                      style={{ top: "-20px", left: "30px" }}
                                    >
                                      <Image
                                        src={
                                          paaData?.data?.version == 2
                                            ? v2BoosterUpArrow
                                            : BoosterUpArrow
                                        }
                                        alt="Coin Icon"
                                        className={
                                          paaData?.data?.version == 2
                                            ? "v2-booster-up-arrow"
                                            : "booster-up-arrow"
                                        }
                                      />
                                    </div>

                                    <div
                                      className={`${{
                                        0: "booster-feedback-topcard4 ",
                                        1: "booster-feedback-topcard5 ",
                                        2: "booster-feedback-topcard6 ",
                                      }[itemIndexchild] || ""
                                        } ${itemchild?.enable == false
                                          ? "lockedPaa-card"
                                          : itemchild?.tag === "Proficient"
                                            ? itemchild?.lu_id === borderCardLu
                                              ? "proficient-card proficient-card-border"
                                              : "proficient-card"
                                            : itemchild?.tag === "Need Practice"
                                              ? itemchild?.lu_id === borderCardLu
                                                ? "needspractice-card needspractice-card-border"
                                                : "needspractice-card"
                                              : ""
                                        }`}
                                    >
                                      <div className="dfac1">
                                        <div className="paa-tag-button">
                                          <div>
                                            {itemchild?.enable == true ? (
                                              itemchild?.tag ? (
                                                <div
                                                  style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: "5px",
                                                  }}
                                                >
                                                  {!checkLuIdExists(
                                                    itemchild?.lu_id
                                                  ) && (
                                                      <div className="locktooltip-container-click">
                                                        <div
                                                          ref={(el) =>
                                                          (iconRefs.current[
                                                            `${itemchild.lu_id}_${itemIndex}_${itemIndexchild}`
                                                          ] = el)
                                                          }
                                                          onClick={(e) =>
                                                            handleTooltipClick(
                                                              itemchild.lu_id,
                                                              itemIndex,
                                                              itemIndexchild,
                                                              e
                                                            )
                                                          }
                                                          style={{
                                                            cursor: "pointer",
                                                          }}
                                                        >
                                                          <Image
                                                            src={lucircle}
                                                            width={30}
                                                            height={30}
                                                          />
                                                        </div>
                                                        {activeTooltip ===
                                                          `${itemchild.lu_id}_${itemIndex}_${itemIndexchild}` && (
                                                            <div
                                                              className="locktooltip-click1"
                                                              ref={tooltipRef}
                                                              style={{
                                                                top: "40px",
                                                                left: "110px",
                                                              }}
                                                            >
                                                              <div
                                                                style={{
                                                                  display: "flex",
                                                                  alignItems:
                                                                    "flex-start",
                                                                  flexDirection:
                                                                    "row",
                                                                  gap: "5px",
                                                                }}
                                                              >
                                                                <div className="cardimg">
                                                                  <Image
                                                                    src={lucircle}
                                                                    alt="Subject Icon"
                                                                    width={25}
                                                                    height={25}
                                                                  />
                                                                </div>
                                                                <div className="locktooltip-content">
                                                                  <p>
                                                                    This is a prior
                                                                    knowledge
                                                                    concept that you
                                                                    need to learn
                                                                    first to
                                                                    understand this
                                                                    topic.
                                                                  </p>
                                                                </div>
                                                              </div>
                                                            </div>
                                                          )}
                                                      </div>
                                                    )}
                                                  <button
                                                    className={
                                                      itemchild?.tag ===
                                                        "Proficient"
                                                        ? "std-proficient"
                                                        : itemchild?.tag ===
                                                          "Need Practice"
                                                          ? "needspractice"
                                                          : ""
                                                    }
                                                  >
                                                    {itemchild?.tag}
                                                  </button>
                                                </div>
                                              ) : null
                                            ) : (
                                              <button className="lockedPaa">
                                                Locked
                                              </button>
                                            )}
                                          </div>

                                          <div
                                            onClick={() => {
                                              if (itemchild?.enable == true) {
                                                const hasNeedsPracticeBorder =
                                                  itemchild?.tag ===
                                                  "Need Practice" &&
                                                  itemchild?.lu_id ===
                                                  borderCardLu;
                                                fetchStudentBookmarks(
                                                  [itemchild.lu_id],
                                                  hasNeedsPracticeBorder
                                                );
                                              }
                                            }}
                                            style={{
                                              cursor:
                                                itemchild?.enable == true
                                                  ? "pointer"
                                                  : "not-allowed",
                                            }}
                                          >
                                            {itemchild?.enable == false ? (
                                              <Image
                                                src={LockedPaa}
                                                width={30}
                                                height={30}
                                              />
                                            ) : (
                                              checkFlashCardExists(
                                                itemchild?.lu_id
                                              ) && (
                                                <Image
                                                  src={Resourcebox}
                                                  width={30}
                                                  height={30}
                                                />
                                              )
                                            )}
                                          </div>
                                        </div>
                                        <p className="topcard-txt">
                                          {itemchild.lu_name}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                )}

                                {itemIndexchild > 0 && (
                                  <div className="d-flex feedback-needscard1">
                                    <div
                                      className="flexarrow"
                                      style={{
                                        top: "-170px",
                                        left: "30px",
                                      }}
                                    >
                                      <Image
                                        src={
                                          paaData?.data?.version == 2
                                            ? v2BoosterUpBigArrow
                                            : BoosterUpBigArrow
                                        }
                                        alt="Coin Icon"
                                        className={
                                          paaData?.data?.version == 2
                                            ? "v2-booster-up-big-arrow"
                                            : "booster-up-big-arrow"
                                        }
                                      />
                                    </div>
                                    <div
                                      className={`booster-feedback-topcard4
                                        ${itemchild?.enable == false
                                          ? "lockedPaa-card"
                                          : itemchild?.tag === "Proficient"
                                            ? itemchild?.lu_id === borderCardLu
                                              ? "proficient-card proficient-card-border"
                                              : "proficient-card"
                                            : itemchild?.tag === "Need Practice"
                                              ? itemchild?.lu_id === borderCardLu
                                                ? "needspractice-card needspractice-card-border"
                                                : "needspractice-card"
                                              : ""
                                        }`}
                                    >
                                      <div className="dfac1">
                                        <div className="paa-tag-button">
                                          <div>
                                            {itemchild?.enable == true ? (
                                              itemchild?.tag ? (
                                                <div
                                                  style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: "5px",
                                                  }}
                                                >
                                                  {!checkLuIdExists(
                                                    itemchild?.lu_id
                                                  ) && (
                                                      <div className="locktooltip-container-click">
                                                        <div
                                                          ref={(el) =>
                                                          (iconRefs.current[
                                                            `${itemchild.lu_id}_${itemIndex}_${itemIndexchild}`
                                                          ] = el)
                                                          }
                                                          onClick={(e) =>
                                                            handleTooltipClick(
                                                              itemchild.lu_id,
                                                              itemIndex,
                                                              itemIndexchild,
                                                              e
                                                            )
                                                          }
                                                          style={{
                                                            cursor: "pointer",
                                                          }}
                                                        >
                                                          <Image
                                                            src={lucircle}
                                                            width={30}
                                                            height={30}
                                                          />
                                                        </div>
                                                        {activeTooltip ===
                                                          `${itemchild.lu_id}_${itemIndex}_${itemIndexchild}` && (
                                                            <div
                                                              className="locktooltip-click1"
                                                              ref={tooltipRef}
                                                              style={{
                                                                top: "40px",
                                                                left: "110px",
                                                              }}
                                                            >
                                                              <div
                                                                style={{
                                                                  display: "flex",
                                                                  alignItems:
                                                                    "flex-start",
                                                                  flexDirection:
                                                                    "row",
                                                                  gap: "5px",
                                                                }}
                                                              >
                                                                <div className="cardimg">
                                                                  <Image
                                                                    src={lucircle}
                                                                    alt="Subject Icon"
                                                                    width={25}
                                                                    height={25}
                                                                  />
                                                                </div>
                                                                <div className="locktooltip-content">
                                                                  <p>
                                                                    This is a prior
                                                                    knowledge
                                                                    concept that you
                                                                    need to learn
                                                                    first to
                                                                    understand this
                                                                    topic.
                                                                  </p>
                                                                </div>
                                                              </div>
                                                            </div>
                                                          )}
                                                      </div>
                                                    )}
                                                  <button
                                                    className={
                                                      itemchild?.tag ===
                                                        "Proficient"
                                                        ? "std-proficient"
                                                        : itemchild?.tag ===
                                                          "Need Practice"
                                                          ? "needspractice"
                                                          : ""
                                                    }
                                                  >
                                                    {itemchild?.tag}
                                                  </button>
                                                </div>
                                              ) : null
                                            ) : (
                                              <button className="lockedPaa">
                                                Locked
                                              </button>
                                            )}
                                          </div>
                                          <div
                                            onClick={() => {
                                              if (itemchild?.enable == true) {
                                                const hasNeedsPracticeBorder =
                                                  itemchild?.tag ===
                                                  "Need Practice" &&
                                                  itemchild?.lu_id ===
                                                  borderCardLu;
                                                fetchStudentBookmarks(
                                                  [itemchild.lu_id],
                                                  hasNeedsPracticeBorder
                                                );
                                              }
                                            }}
                                            style={{
                                              cursor:
                                                itemchild?.enable == true
                                                  ? "pointer"
                                                  : "not-allowed",
                                            }}
                                          >
                                            {itemchild?.enable == false ? (
                                              <Image
                                                src={LockedPaa}
                                                width={30}
                                                height={30}
                                              />
                                            ) : (
                                              checkFlashCardExists(
                                                itemchild?.lu_id
                                              ) && (
                                                <Image
                                                  src={Resourcebox}
                                                  width={30}
                                                  height={30}
                                                />
                                              )
                                            )}
                                          </div>
                                        </div>
                                        <p className="topcard-txt">
                                          {itemchild.lu_name}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                )}

                                {Array.isArray(itemchild?.child) &&
                                  itemchild?.child.map((sub, itemsub) => {
                                    return (
                                      <div key={itemsub}>
                                        {itemsub == 0 && (
                                          <div className="d-flex feedback-needscard1">
                                            <div
                                              className="flexarrow"
                                              style={{
                                                top: "-20px",
                                                left: "30px",
                                              }}
                                            >
                                              <Image
                                                src={
                                                  paaData?.data?.version == 2
                                                    ? v2BoosterUpArrow
                                                    : BoosterUpArrow
                                                }
                                                alt="Coin Icon"
                                                className={
                                                  paaData?.data?.version == 2
                                                    ? "v2-booster-up-arrow"
                                                    : "booster-up-arrow"
                                                }
                                              />
                                            </div>

                                            <div
                                              className={`${{
                                                0: "booster-feedback-topcard5 ",
                                                1: "booster-feedback-topcard6 ",
                                                2: "booster-feedback-topcard7 ",
                                              }[itemsub] || ""
                                                }${sub?.enable == false
                                                  ? "lockedPaa-card"
                                                  : sub?.tag === "Proficient"
                                                    ? sub?.lu_id === borderCardLu
                                                      ? "proficient-card proficient-card-border"
                                                      : "proficient-card"
                                                    : sub?.tag === "Need Practice"
                                                      ? sub?.lu_id === borderCardLu
                                                        ? "needspractice-card needspractice-card-border"
                                                        : "needspractice-card"
                                                      : ""
                                                }
                                              `}
                                            >
                                              <div className="dfac1">
                                                <div className="paa-tag-button">
                                                  <div>
                                                    {sub?.enable == true ? (
                                                      sub?.tag ? (
                                                        <div
                                                          style={{
                                                            display: "flex",
                                                            alignItems:
                                                              "center",
                                                            gap: "5px",
                                                          }}
                                                        >
                                                          {!checkLuIdExists(
                                                            sub?.lu_id
                                                          ) && (
                                                              <div className="locktooltip-container-click">
                                                                <div
                                                                  ref={(el) =>
                                                                  (iconRefs.current[
                                                                    `${sub.lu_id}_${itemIndexchild}_${itemsub}`
                                                                  ] = el)
                                                                  }
                                                                  onClick={(e) =>
                                                                    handleTooltipClick(
                                                                      sub.lu_id,
                                                                      itemIndexchild,
                                                                      itemsub,
                                                                      e
                                                                    )
                                                                  }
                                                                  style={{
                                                                    cursor:
                                                                      "pointer",
                                                                  }}
                                                                >
                                                                  <Image
                                                                    src={lucircle}
                                                                    width={30}
                                                                    height={30}
                                                                  />
                                                                </div>
                                                                {activeTooltip ===
                                                                  `${sub.lu_id}_${itemIndexchild}_${itemsub}` && (
                                                                    <div
                                                                      className="locktooltip-click1"
                                                                      ref={
                                                                        tooltipRef
                                                                      }
                                                                      style={{
                                                                        top: "40px",
                                                                        left: "110px",
                                                                      }}
                                                                    >
                                                                      <div
                                                                        style={{
                                                                          display:
                                                                            "flex",
                                                                          alignItems:
                                                                            "flex-start",
                                                                          flexDirection:
                                                                            "row",
                                                                          gap: "5px",
                                                                        }}
                                                                      >
                                                                        <div className="cardimg">
                                                                          <Image
                                                                            src={
                                                                              lucircle
                                                                            }
                                                                            alt="Subject Icon"
                                                                            width={
                                                                              25
                                                                            }
                                                                            height={
                                                                              25
                                                                            }
                                                                          />
                                                                        </div>
                                                                        <div className="locktooltip-content">
                                                                          <p>
                                                                            This is
                                                                            a prior
                                                                            knowledge
                                                                            concept
                                                                            that you
                                                                            need to
                                                                            learn
                                                                            first to
                                                                            understand
                                                                            this
                                                                            topic.
                                                                          </p>
                                                                        </div>
                                                                      </div>
                                                                    </div>
                                                                  )}
                                                              </div>
                                                            )}
                                                          <button
                                                            className={
                                                              sub?.tag ===
                                                                "Proficient"
                                                                ? "std-proficient"
                                                                : sub?.tag ===
                                                                  "Need Practice"
                                                                  ? "needspractice"
                                                                  : ""
                                                            }
                                                          >
                                                            {sub?.tag}
                                                          </button>
                                                        </div>
                                                      ) : null
                                                    ) : (
                                                      <button className="lockedPaa">
                                                        Locked
                                                      </button>
                                                    )}
                                                  </div>

                                                  <div
                                                    onClick={() => {
                                                      if (sub?.enable == true) {
                                                        const hasNeedsPracticeBorder =
                                                          sub?.tag ===
                                                          "Need Practice" &&
                                                          sub?.lu_id ===
                                                          borderCardLu;
                                                        fetchStudentBookmarks(
                                                          [sub.lu_id],
                                                          hasNeedsPracticeBorder
                                                        );
                                                      }
                                                    }}
                                                    style={{
                                                      cursor:
                                                        sub?.enable == true
                                                          ? "pointer"
                                                          : "not-allowed",
                                                    }}
                                                  >
                                                    {sub?.enable == false ? (
                                                      <Image
                                                        src={LockedPaa}
                                                        width={30}
                                                        height={30}
                                                      />
                                                    ) : (
                                                      checkFlashCardExists(
                                                        sub?.lu_id
                                                      ) && (
                                                        <Image
                                                          src={Resourcebox}
                                                          width={30}
                                                          height={30}
                                                        />
                                                      )
                                                    )}
                                                  </div>
                                                </div>
                                                <p className="topcard-txt">
                                                  {sub.lu_name}
                                                </p>
                                              </div>
                                            </div>
                                          </div>
                                        )}

                                        {itemsub > 0 && (
                                          <div className="d-flex feedback-needscard1">
                                            <div
                                              className="flexarrow"
                                              style={{
                                                top: "-170px",
                                                left: "30px",
                                              }}
                                            >
                                              <Image
                                                src={
                                                  paaData?.data?.version == 2
                                                    ? v2BoosterUpBigArrow
                                                    : BoosterUpBigArrow
                                                }
                                                alt="Coin Icon"
                                                className={
                                                  paaData?.data?.version == 2
                                                    ? "v2-booster-up-big-arrow"
                                                    : "booster-up-big-arrow"
                                                }
                                              />
                                            </div>
                                            <div
                                              className={`booster-feedback-topcard5  
                                                ${sub?.enable == false
                                                  ? "lockedPaa-card"
                                                  : sub?.tag === "Proficient"
                                                    ? sub?.lu_id ===
                                                      borderCardLu
                                                      ? "proficient-card proficient-card-border"
                                                      : "proficient-card"
                                                    : sub?.tag ===
                                                      "Need Practice"
                                                      ? sub?.lu_id ===
                                                        borderCardLu
                                                        ? "needspractice-card needspractice-card-border"
                                                        : "needspractice-card"
                                                      : ""
                                                }                                               
                                              `}
                                            >
                                              <div className="dfac1">
                                                <div className="paa-tag-button">
                                                  <div>
                                                    {sub?.enable == true ? (
                                                      sub?.tag ? (
                                                        <div
                                                          style={{
                                                            display: "flex",
                                                            alignItems:
                                                              "center",
                                                            gap: "5px",
                                                          }}
                                                        >
                                                          {!checkLuIdExists(
                                                            sub?.lu_id
                                                          ) && (
                                                              <div className="locktooltip-container-click">
                                                                <div
                                                                  ref={(el) =>
                                                                  (iconRefs.current[
                                                                    `${sub.lu_id}_${itemIndexchild}_${itemsub}`
                                                                  ] = el)
                                                                  }
                                                                  onClick={(e) =>
                                                                    handleTooltipClick(
                                                                      sub.lu_id,
                                                                      itemIndexchild,
                                                                      itemsub,
                                                                      e
                                                                    )
                                                                  }
                                                                  style={{
                                                                    cursor:
                                                                      "pointer",
                                                                  }}
                                                                >
                                                                  <Image
                                                                    src={lucircle}
                                                                    width={30}
                                                                    height={30}
                                                                  />
                                                                </div>
                                                                {activeTooltip ===
                                                                  `${sub.lu_id}_${itemIndexchild}_${itemsub}` && (
                                                                    <div
                                                                      className="locktooltip-click1"
                                                                      ref={
                                                                        tooltipRef
                                                                      }
                                                                      style={{
                                                                        top: "40px",
                                                                        left: "110px",
                                                                      }}
                                                                    >
                                                                      <div
                                                                        style={{
                                                                          display:
                                                                            "flex",
                                                                          alignItems:
                                                                            "flex-start",
                                                                          flexDirection:
                                                                            "row",
                                                                          gap: "5px",
                                                                        }}
                                                                      >
                                                                        <div className="cardimg">
                                                                          <Image
                                                                            src={
                                                                              lucircle
                                                                            }
                                                                            alt="Subject Icon"
                                                                            width={
                                                                              25
                                                                            }
                                                                            height={
                                                                              25
                                                                            }
                                                                          />
                                                                        </div>
                                                                        <div className="locktooltip-content">
                                                                          <p>
                                                                            This is
                                                                            a prior
                                                                            knowledge
                                                                            concept
                                                                            that you
                                                                            need to
                                                                            learn
                                                                            first to
                                                                            understand
                                                                            this
                                                                            topic.
                                                                          </p>
                                                                        </div>
                                                                      </div>
                                                                    </div>
                                                                  )}
                                                              </div>
                                                            )}
                                                          <button
                                                            className={
                                                              sub?.tag ===
                                                                "Proficient"
                                                                ? "std-proficient"
                                                                : sub?.tag ===
                                                                  "Need Practice"
                                                                  ? "needspractice"
                                                                  : ""
                                                            }
                                                          >
                                                            {sub?.tag}
                                                          </button>
                                                        </div>
                                                      ) : null
                                                    ) : (
                                                      <button className="lockedPaa">
                                                        Locked
                                                      </button>
                                                    )}
                                                  </div>

                                                  <div
                                                    onClick={() => {
                                                      if (sub?.enable == true) {
                                                        const hasNeedsPracticeBorder =
                                                          sub?.tag ===
                                                          "Need Practice" &&
                                                          sub?.lu_id ===
                                                          borderCardLu;
                                                        fetchStudentBookmarks(
                                                          [sub.lu_id],
                                                          hasNeedsPracticeBorder
                                                        );
                                                      }
                                                    }}
                                                    style={{
                                                      cursor:
                                                        sub?.enable == true
                                                          ? "pointer"
                                                          : "not-allowed",
                                                    }}
                                                  >
                                                    {sub?.enable == false ? (
                                                      <Image
                                                        src={LockedPaa}
                                                        width={30}
                                                        height={30}
                                                      />
                                                    ) : (
                                                      checkFlashCardExists(
                                                        sub?.lu_id
                                                      ) && (
                                                        <Image
                                                          src={Resourcebox}
                                                          width={30}
                                                          height={30}
                                                        />
                                                      )
                                                    )}
                                                  </div>
                                                </div>
                                                <p className="topcard-txt">
                                                  {sub.lu_name}
                                                </p>
                                              </div>
                                            </div>
                                          </div>
                                        )}
                                      </div>
                                    );
                                  })}
                              </div>
                            );
                          })}
                      </div>
                    );
                  })}
              </div>
            );
          })}
        </div>
      </div>

      <div className="btn-container" style={{ marginTop: "50px" }}>
        {paaData?.data?.topic_bar?.label < 3 &&
          (paaData?.data?.review ? (
            <>
              {quizlength < 1 && paaData?.data?.version == 2 && <div></div>}

              <button
                className={
                  paaData?.data?.version == 2 ? "v2-btn-lft" : "btn-lft"
                }
                onClick={handleReview}
              >
                Review My Attempt
              </button>
            </>
          ) : (
            <div></div>
          ))}

        {paaData?.data?.topic_bar?.label == 3 ? (
          paaData?.data?.review ? (
            <>
              <div></div>
              <button
                className={
                  paaData?.data?.version == 2 ? "v2-btn-lft" : "btn-lft"
                }
                onClick={paaData?.data?.review ? handleReview : null}
              >
                Review My Attempt
              </button>
            </>
          ) : (
            <div></div>
          )
        ) : quizlength > 0 && paaData?.data?.booster_enable ? (
          <button
            className={paaData?.data?.version == 2 ? "v2-btn-rgt" : "btn-rgt"}
            onClick={() => {
              paaData?.data?.version == 1
                ? // Version 1: Use flashCardLuid if available, otherwise boost
                // flashCardLuid
                borderCardLu
                  ? fetchStudentBookmarks([borderCardLu], true)
                  : handleBoostClick()
                : // Version 2: Use full lu_list if available, otherwise boost
                paaData?.data?.lu_list?.length > 0
                  ? fetchStudentBookmarks(paaData?.data?.lu_list, true)
                  : handleBoostClick();
            }}
          >
            {paaData?.data?.version == 2 ? "Boost to Mastery" : "Boost"}
          </button>
        ) : (
          !(quizlength < 1 && paaData?.data?.version === 2) && (
            <button
              className="btn-rgt"
              onClick={() => {
                // flashCardLuid
                borderCardLu
                  ? fetchStudentBookmarks([borderCardLu], true)
                  : handleBoostClickpopup();
              }}
            >
              Boost
            </button>
          )
        )}
      </div>
      {infoCoin && (
        createPortal(<div className="popup-overlay" style={{ zIndex: 10000 }} onClick={() => setInfoCoin(false)}>
          <div className="bosster-gini-popup-box">
            <div
              className="popup-header"
              style={{ justifyContent: "space-between" }}
            >
              <div className="popup-header-left"></div>
              <button
                className="close-btn"
                style={{ position: "relative" }}
                onClick={() => setInfoCoin(false)}
              >
                <RxCross2 />
              </button>
            </div>
            <div
              style={{
                textAlign: "center",
                width: "80%",
                position: "relative",
                left: "70px",
                top: "-35px",
              }}
            >
              <h2
                style={{
                  fontWeight: "bold",
                  fontSize: "20px",
                  marginBottom: "10px",
                }}
              >
                Great job growing so far!
              </h2>
              <p
                style={{
                  color: "#5E5E5E",
                  fontSize: "14px",
                  marginBottom: "20px",
                }}
              >
                Prepare and revise this topic while you wait, your booster will
                be back soon.
              </p>
              <div className="popup-timer-container">
                <div className="popup-timer-box">{hours}</div>
                <div className="popup-timer-dot">:</div>
                <div className="popup-timer-box">{minutes}</div>
                <div className="popup-timer-dot">:</div>
                <div className="popup-timer-box">{seconds}</div>
              </div>
            </div>
          </div>
        </div>, document.body)
      )}

      {freeTrialBtcNew1 && (
        createPortal(<div className="modal-overlay" style={{ zIndex: 10000 }}>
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
        </div>, document.body)
      )}

      {showNoQuestionPopup && (
        createPortal(<div className="popup-overlay" style={{ zIndex: 10000 }}>
          <div
            className="quiz-popup-box"
            style={{
              width: "350px",
              minHeight: "180px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <h3 style={{ marginBottom: "20px", color: "#FF8A00" }}>
              No Question Found
            </h3>
            <p
              style={{
                color: "#5E5E5E",
                fontSize: "16px",
                textAlign: "center",
              }}
            >
              Sorry, there are no questions available for this topic at the
              moment.
            </p>
            <div className="quiz-popup-btn" style={{ marginTop: "30px" }}>
              <button
                className="btn-rgt"
                onClick={() => setShowNoQuestionPopup(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>, document.body)
      )}

      {isSubscriptionEndedPopUp && (
        createPortal(<div className="modal-overlay" style={{ zIndex: 10000 }}>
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
        </div>, document.body)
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

      <SnapNotes
        isOpen={showFlashcard}
        onClose={() => {
          setShowFlashcard(false);
        }}
        rFeedbackData={rFeedbackData}
        paaData={paaData}
        quizlength={quizlength}
        handleBoostClickpopup={handleBoostClickpopup}
        fetchStudentBookmarks={fetchStudentBookmarks}
        handleBoostClick={handleBoostClick}
        showBoostButton={showBoostInSnapNotes}
        userData={userData}
        setFreeTrialBtcNew1={setFreeTrialBtcNew1}
        setIsSubscriptionEndedPopUp={setIsSubscriptionEndedPopUp}
        setShowUpgradePopup={setShowUpgradePopup}
      />

      {subscribeSuccessfulPopup && planData && (
        <SubscriptionSuccessPopup
          open={subscribeSuccessfulPopup}
          onClose={() => setSubscribeSuccessfulPopup(false)}
          plan={planData} // pass the plan object for the bought plan
          type="buy"
        />
      )}
      {boosterVideocardpopup && (
        createPortal(<div className="popup-overlay" style={{ zIndex: 10000 }}>
          <div
            className="quiz-popup-box"
            style={{ minWidth: "450px", minHeight: "350px" }}
          >
            <div
              className="popup-header"
              style={{ justifyContent: "space-between" }}
            >
              <div className="popup-header-left">
                <h3
                  style={{
                    textAlign: "left",
                    marginBottom: 12,
                  }}
                >
                  Difference between temperature and thermometers (LU Name)
                </h3>
              </div>
              <button
                className="close-btn"
                style={{ position: "relative" }}
                onClick={() => setboosterVideocardpopup(false)}
              >
                <RxCross2 />
              </button>
            </div>
            <div className="orange-button-container">
              <button className="orange-button">Needs Practice</button>
            </div>
            <div className="learning-resources">
              <div className="resource-card">
                <Image
                  src={BoosterPopupVideo}
                  alt="Watch Video"
                  width={90}
                  height={90}
                />
                <div style={{ fontWeight: "bold" }}>Watch Video</div>
              </div>
              <div className="resource-card">
                <Image
                  src={BoosterPopupFlashcard}
                  alt="View Flashcard"
                  width={90}
                  height={90}
                />
                <div style={{ fontWeight: "bold" }}>View Flashcard</div>
              </div>
            </div>
            <div className="prepare-text">
              <p>Prepare this concept first to ace the Booster!</p>
            </div>
            <div className="quiz-popup-btn" style={{ marginTop: "40px" }}>
              <button className="btn-rgt" style={{ width: "100%" }}>
                Start Booster
              </button>
            </div>
          </div>
        </div>, document.body)
      )}

      {resourceSuccessPopUp && (
        createPortal(<div className="success-popup-overlay" style={{ zIndex: 10000 }}>
          <div
            className="success-popup"
            ref={resourcesuccessPopupRef}
          >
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
        </div>, document.body)
      )}

      {showErrorPopup && (
        <ErrorPopup
          message={errorMessage}
          onClose={() => setShowErrorPopup(false)}
          onReportIssue={handleReportIssue}
          loading={isLoaderApi}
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
      {giveUpPopup && (
        createPortal(<div className="popup-overlay" style={{ zIndex: 10000 }}>
          <div
            className="quiz-popup-box"
            style={{ width: "450px", minHeight: "350px" }}
          >
            <div
              className="popup-header"
            >
              <div className="popup-header-left">
                <h3 style={{ color: "#3EA8FF" }}>
                  Don’t Give Up!
                </h3>
              </div>
              <button
                className="close-btn"
                onClick={() => setGiveUpPopup(false)}
              >
                <RxCross2 />
              </button>
            </div>
            <p
              style={{
                fontSize: "18px",
                fontWeight: "700",
                width: "80%",
                margin: "0 auto",
                marginTop: "20px",
                color: "#666666",
              }}
            >
              Next time will be Your Time!
            </p>
            <div className="button-icon" style={{ marginTop: "20px" }}>
              <Image
                src={Boostergiveup}
                alt="Boost Icon"
                width={350}
                height={200}
              />
            </div>
            <div style={{ margin: '10px 0 ' }}>
              <h3 style={{ color: "#3EA8FF" }}>
                Here is a small reward for you
              </h3>
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "700",
                  fontSize: "18px",
                  color: "#535353",
                }}
              >
                <Image src={Coin} alt="Coin" style={{ marginRight: "6px" }} />{" "}
                10 Coins
              </span>
            </div>
            <div className="quiz-popup-btn" style={{ marginTop: "30px" }}>
              <button
                className="btn-rgt"
                style={{ width: "100%" }}
                onClick={() => setGiveUpPopup(false)}
              >
                Continue
              </button>
            </div>
          </div>
        </div>, document.body)

      )}
      {advancedChallenges && (
        createPortal(<div className="popup-overlay" style={{ zIndex: 10000 }}>
          <div className="booster-remedial-static" ref={popupRef}>
            <div
              className="popup-header"
              style={{ justifyContent: "space-between" }}
            >
              <h3> Hey Explorer! </h3>
              <button
                className="close-btn"
                style={{ position: "relative" }}
                onClick={() => setAdvancedChallenges(false)}
              >
                <RxCross2 />
              </button>
            </div>
            <div className="notassignedpopupimg">
              <Image
                src={
                  progressLevel == 0
                    ? SaplingPopup
                    : progressLevel == 1
                      ? PlantPopup
                      : progressLevel == 2
                        ? TreePopup
                        : progressLevel == 3
                          ? MasterPopup
                          : SaplingPopup
                }
                alt="TreePopup"
                className="progress-popup-icon"
              />
            </div>
            <div className="button-icon" style={{ marginTop: "30px" }}>
              <p
                style={{
                  color: "#5E5E5E",
                  fontSize: "18px",
                  fontWeight: "700",
                  width: "70%",
                  margin: "0 auto",
                }}
              >
                {progressLevel === 0
                  ? "You're just getting started!"
                  : progressLevel === 1
                    ? "You're almost there!"
                    : progressLevel === 2
                      ? "You're doing great!"
                      : progressLevel === 3
                        ? "Outstanding work!"
                        : "You're just getting started!"}
              </p>
              <p
                style={{
                  color: "#5E5E5E",
                  fontSize: "15px",
                  width: "80%",
                  margin: "0 auto",
                  textAlign: "center",
                }}
              >
                {progressLevel === 0
                  ? "You're a Beginner, focus on the concepts that need practice to build a strong foundation."
                  : progressLevel === 1
                    ? "You're at the Developing stage. With a bit more practice on a few concepts, you'll be on your way to becoming Proficient."
                    : progressLevel === 2
                      ? "You're Proficient with a solid grasp of all concepts. Now's the time to push yourself with advanced challenges and aim for Mastery."
                      : progressLevel === 3
                        ? "You're a Master in this topic, showing a strong understanding of both basic and advanced-level questions of all concepts."
                        : "You're a Beginner, focus on the concepts that need practice to build a strong foundation."}
              </p>
            </div>
          </div>
        </div>, document.body)
      )}

      {isLoader || isApiLoader || isVasApiLoader ? <LoaderPaa /> : ""}

    </div>
  );
};

export default BoosterRemedial;
