`use client`;
import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { RxCross2 } from "react-icons/rx";
import SubscriptionPopup from "../../components/studentcomponent/modal/SubscriptionPopup";
import Coin from "../../../../public/images/studentimg/Coin.svg";
import ReadinessPink from "../../../../public/images/studentimg/ReadinessPink.svg";
import Loader from "../../components/studentcomponent/Loader";
import Gems from "../../../../public/images/studentimg/Gems.svg";
import popupImg from "../../../../public/images/studentimg/CoinSparc.svg";
import Oops from "../../../../public/images/studentimg/oops.svg";
import ProgressChapter1 from "../../../../public/images/studentimg/ProgressChapter1.svg";
import ProgressChapter2 from "../../../../public/images/studentimg/ProgressChapter2.svg";
import ProgressChapter3 from "../../../../public/images/studentimg/ProgressChapter3.svg";
import ProgressChapter4 from "../../../../public/images/studentimg/ProgressChapter4.svg";
import ProgressChapter5 from "../../../../public/images/studentimg/ProgressChapter5.svg";
import ProgressAttempt from "../../../../public/images/studentimg/ProgressAttempt.svg";
import Resourcebox from "../../../../public/images/studentimg/resourcebox.svg";
import ProgressLamp from "../../../../public/images/studentimg/ProgressLamp.svg";
import ProgressPopupTree from "../../../../public/images/studentimg/ProgressPopupTree.svg";
import ProgressConcept from "../../../../public/images/studentimg/ProgressConcept.svg";
import ProgressTree from "../../../../public/images/studentimg/ProgressNewTree.svg";
import ProgressPlant from "../../../../public/images/studentimg/ProgressNewPlant.svg";
import ProgressHalfPlant from "../../../../public/images/studentimg/ProgressHalfPlant.svg";
import ProgressFruitTree from "../../../../public/images/studentimg/ProgressFruitTree.svg";
import feedback4 from "../../../../public/images/studentimg/feedbackPopupFruitTree.svg";
import feedback2 from "../../../../public/images/studentimg/feedbackPopupHalfPlant.svg";
import feedback1 from "../../../../public/images/studentimg/feedbackPopupPlan.svg";
import feedback3 from "../../../../public/images/studentimg/feedbackPopupTree.svg";
import ProficientIcon from "../../../../public/images/studentimg/ProficientIcon.svg";
import BeginnerIcon from "../../../../public/images/studentimg/BeginnerIcon.svg";
import DevelopingIcon from "../../../../public/images/studentimg/DevelopingIcon.svg";
import MasterIcon from "../../../../public/images/studentimg/MasterIcon.svg";
import backArrowImg from "../../../../public/images/studentimg/left.svg";
import axiosInstance from "../../auth";
import InfoTooltip from "../../../../public/images/studentimg/InfoTooltip.svg";
import NoIcon from "../../../../public/images/studentimg/NoIcon.svg";
import ProgressNewReadiness from "../../../../public/images/studentimg/ProgressNewReadiness.svg";
import ProgressNewMilestone from "../../../../public/images/studentimg/ProgressNewMilestone.svg";
import ProgressChapterStaticImg from "../../../../public/images/studentimg/ProgressChapterStaticImg.svg";
import JinnyLampbgImg from "../../../../public/images/studentimg/JinnyLampbgImg.svg";
import Typewriter from "typewriter-effect";
import SubscriptionEnded from "../../../../public/images/studentimg/subscriptionEnded.svg";

import FreeTrialHomebanner from "../../../../public/images/studentimg/FreeTrialHomebanner.svg";
import BestValue from "../../../../public/images/studentimg/bestValue_banner.svg";
import Originalpriceline from "../../../../public/images/studentimg/originalpriceline.svg";
import FreetrialOFF from "../../../../public/images/studentimg/freetrialOFF.svg";
import FreetrialON from "../../../../public/images/studentimg/freetrialON.svg";
import SubscriptionSuccessPopup from "../../components/studentcomponent/modal/SubscriptionSuccessPopup";
const Progress = ({
  progressChapterData,
  progressChapterDataTab,
  setProgressChapterRight,
  testType,
  chapterId,
  courseId,
  balanceData,
  showBeginner,
  setShowBeginner,
  showProficient,
  setShowProficient,
  showDeveloping,
  setShowDeveloping,
  showList,
  setShowList,
  progressChapterRight,
  showKey,
  setShowKey,
  tabValue,
  setCallBuyHome,
  handleBuyGem,
  setReCall,
  redirectValue,
  typeBadgeValue,
}) => {
  // State to manage the active tab (readiness or performance)
  const [activeTab, setActiveTab] = useState("readiness");
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [oopspopShow, setOopspopShow] = useState(false);
  const [questPopShow, setQuestPopShow] = useState(false);
  const [crqPopShow, setcrqPopShow] = useState(false);
  const [poptype, setPopType] = useState(0);
  const [expandedIndexes, setExpandedIndexes] = useState([]);
  const [topicName, setTopicName] = useState("");
  const [heading, setHeading] = useState("");
  const [subHeading, setSubHeading] = useState("");
  const [gems, setGems] = useState("");
  const [testUrl, setTestUrl] = useState("");
  const [isLoader, setIsloader] = useState(false);
  const [isSave, setIsSave] = useState(false);
  const [rewardPoint, setRewardPoint] = useState(0);
  const [isPopupOpenFeedbackClt, setIsPopupOpenFeedbackClt] = useState(false);
  const [showFilterDiv, setShowFilterDiv] = useState("");
  const [isBoosterPopupOpen, setIsBoosterPopupOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [feedbackData, setFeedbackData] = useState([]);
  const [popupTitle, setTitle] = useState("");
  const [feedbackType, setFeedbackType] = useState("");
  const [sectionId, setSectionId] = useState(0);
  const [schoolIdFeedback, setSchoolIdFeedback] = useState(0);
  const [isPopupOpenFeedback, setIsPopupOpenFeedback] = useState(false);
  const [topicNameBoost, setTopicNameBoost] = useState("");
  const [reviewPopClaimShow, setReviewPopClaimShow] = useState(false);
  const router = useRouter();
  const [validSequenceClt, setValidSequenceClt] = useState([]);
  const [progressClt, setProgressClt] = useState(0);
  const [isPopupOpenTooltip, setIsPopupOpenTooltip] = useState(false);
  const [isBoostersectionId, setIsBoostersectionId] = useState(0);
  const [isBoostercourseId, setIsBoostercourseId] = useState(0);
  const [isBoosterchapterId, setIsBoosterchapterId] = useState(0);
  const [isBoostertopicId, setIsBoostertopicId] = useState(0);
  const [isBoosterlu_ids, setIsBoosterlu_ids] = useState([]);
  const [isBoostersubjectName, setIsBoostersubjectName] = useState("");
  const [isBoosterchapterName, setIsBoosterchapterName] = useState("");
  const [isBoosterheading, setIsBoosterheading] = useState("");
  const [topicidResource, settopicidResource] = useState(0);
  const [isSubscriptionEndedPopUp, setIsSubscriptionEndedPopUp] =
    useState(false);
  const [freeTrialBtcNew1, setFreeTrialBtcNew1] = useState(false);
  const [freeTrialBtcNew, setFreeTrialBtcNew] = useState(false);
  const [reCallUserData, setReCallUserData] = useState(0);
  const [userData, setUserData] = useState(null);
  const [subscribeSuccessfulPopup, setSubscribeSuccessfulPopup] =
    useState(false);
  const [planData, setPlanData] = useState(null);

  // Add refs for modal containers
  const modalRef = useRef(null);
  const questPopupRef = useRef(null);
  const crqPopupRef = useRef(null);
  const oopsPopupRef = useRef(null);
  const feedbackPopupRef = useRef(null);
  const feedbackCltPopupRef = useRef(null);
  const boosterPopupRef = useRef(null);
  const reviewClaimPopupRef = useRef(null);

  const imageMap = {
    0: ProgressPlant,
    1: ProgressHalfPlant,
    2: ProgressTree,
    3: ProgressFruitTree,
  };

  const [isSubscriptionsPopup, setIsSubscriptionsPopup] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("yearly");
  const [isSubscriptionsData, setIsSubscriptionsData] = useState([]);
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

  const checkSubscriptionStatus = async (subscriptionId) => {
    try {
      const response = await axiosInstance.get(
        `/studentapis/get_subscription_status?subscription_id=${subscriptionId}`
      );
      return response.data;
    } catch (error) {
      console.error("Error checking subscription status:", error);
      return null;
    }
  };
  const storePaymentDetails = async (
    payment_id,
    signature,
    subscription_id
  ) => {
    try {
      const response = await axiosInstance.post(
        "/studentapis/store_payment_details",
        {
          payment_id,
          signature,
          subscription_id,
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error storing payment details:", error);
      return null;
    }
  };

  // const handlePayNow = async () => {
  //   if (!selectedPlan) return;
  //   setIsloader(true);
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
  //     setIsloader(false);
  //   }
  // };

  // const handlePayNow = async () => {
  //   if (!selectedPlan) return;
  //   setIsloader(true);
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
  //     setIsloader(false);
  //   }
  // };

  const handlePayNow = async () => {
    if (!selectedPlan) return;
    setIsloader(true);
    try {
      const response = await axiosInstance.post(
        "/studentapis/create_subscription",
        { plan_name: selectedPlan }
      );
      if (
        response.data &&
        response.data.status === "Success" &&
        response.data.data &&
        response.data.data.subscription_id &&
        response.data.data.key_id
      ) {
        const subscriptionId = response.data.data.subscription_id;

        // Open Razorpay Checkout
        const razorpayOptions = {
          key: response.data.data.key_id,
          subscription_id: subscriptionId,
          name: response.data.data.user_details.name,
          description: response.data.data.plan_details.description,
          handler: async function (paymentResponse) {
            const {
              razorpay_payment_id,
              razorpay_signature,
              razorpay_subscription_id,
            } = paymentResponse;

            if (
              razorpay_payment_id &&
              razorpay_signature &&
              razorpay_subscription_id
            ) {
              const storeResult = await storePaymentDetails(
                razorpay_payment_id,
                razorpay_signature,
                razorpay_subscription_id
              );
              if (storeResult && storeResult.status == "Success") {
                // Call checkSubscriptionStatus after 2 seconds
                setTimeout(async () => {
                  const statusData = await checkSubscriptionStatus(
                    razorpay_subscription_id
                  );
                  try {
                    const userResponse = await axiosInstance.get(
                      "/studentapis/fetch_user_detail"
                    );
                    if (userResponse.data.status == "SUCCESS") {
                      localStorage.setItem(
                        "userData",
                        JSON.stringify(userResponse.data.data)
                      );
                      setReCallUserData((prev) => (prev === 1 ? 0 : 1));
                      // Set plan and show success popup only after all APIs succeed
                      const plan =
                        isSubscriptionsData?.data?.available_plans?.find(
                          (p) => p.name === selectedPlan
                        );
                      setPlanData(plan);
                      setSubscribeSuccessfulPopup(true);
                    }
                  } catch (err) {
                    console.error("Error fetching user details:", err);
                  } finally {
                    setIsloader(false);
                  }
                }, 2000);
              } else {
                // Payment received, but failed to store payment details
                setIsloader(false);
              }
            } else {
              // Payment was not successful
              setIsloader(false);
            }
          },
          prefill: {
            name: response.data.data.user_details.name,
            email: response.data.data.user_details.email,
            contact: response.data.data.user_details.phone,
          },
          theme: {
            color: "#FF8A00",
          },
        };
        const rzp = new window.Razorpay(razorpayOptions);
        rzp.open();
        setIsSubscriptionsPopup(false);
      } else {
        // Failed to create subscription
        setIsloader(false);
      }
    } catch (error) {
      console.error(error);
      setIsloader(false);
    }
  };

  useEffect(() => {
    if (showKey) {
      setShowFilterDiv(
        showKey == 1
          ? "no_attempt"
          : showKey == 2
          ? "beginner"
          : showKey == 3
          ? "developing"
          : showKey == 4
          ? "proficient"
          : showKey == 5
          ? "master"
          : ""
      );
    } else {
      setShowFilterDiv("");
    }
  }, [showKey]);

  useEffect(() => {
    if (progressChapterDataTab?.data?.chapter_name) {
      setTitle(progressChapterDataTab?.data?.chapter_name);
    }

    if (progressChapterDataTab?.data?.section_id) {
      setSectionId(progressChapterDataTab?.data?.section_id);
    }
    //  setSectionId(progressChapterDataTab?.data?.section_id);
  }, [progressChapterDataTab]);
  useEffect(() => {
    if (progressChapterDataTab?.data?.tab?.topics) {
      // Set all indexes as expanded
      if (showList == true) {
        const allIndexes = progressChapterDataTab.data.tab.topics.map(
          (_, index) => index
        );
        setExpandedIndexes(allIndexes);
      }
    }
  }, [progressChapterDataTab, showList, progressChapterRight]);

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

        // setUserData(parsedData);
        // }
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
    setExpandedIndexes([0]);
  }, []);
  const toggleExpand = (index) => {
    setShowList(false);
    if (expandedIndexes.includes(index)) {
      setExpandedIndexes(expandedIndexes.filter((i) => i !== index));
    } else {
      setExpandedIndexes([...expandedIndexes, index]);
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
    // setIsloader(true);

    const userid = localStorage.getItem("user_id");
    const key = `${userid}_${schoolId}_${chapterId}_${topicId}_Quest`;
    localStorage.removeItem(`quizResponses_${key}`);

    localStorage.setItem("reward_awarded", rewardAwarded);
    setIsSave(is_topic_saved);
    setRewardPoint(rewardAwarded);
    setTopicName(topicName);
    setHeading("Discover the Explorer Within You!");
    setSubHeading("Start your quiz if you've studied this topic in class.");
    const totalGems = balanceData.data.cur_gems;

    setGems(required_gem);
    settopicidResource(topicId);
    let redirectUrl = `/student/testenvironment?schoolId=${schoolId}&&chapterId=${chapterId}&courseId=${courseId}&sectionId=${sectionId}&startGems=${required_gem}&topicId=${topicId}&popupType=Quest&home=2&chapterName=${chapterName}&topic=${topicName}&subject=${subjectName}`;
    setTestUrl(redirectUrl);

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
          if (is_topic_submit == false && totalGems < required_gem) {
            setOopspopShow(true);
          } else if (is_topic_submit == false) {
            setQuestPopShow(true);
          }
        } else {
          if (is_topic_submit == false) {
            // setShowPopup({ ...showPopup, [popupType]: true });
            if (user?.subscription_id == null) {
              setFreeTrialBtcNew1(true);
            } else {
              // setFreeTrialBtcNew(true);
              setIsSubscriptionEndedPopUp(true);
            }
          }
        }
      }
    } catch (err) {
      console.error("Error fetching user details:", err);
    }

    // if ((userData.is_b2c == false) || (userData.is_valid_plan == true && userData.is_b2c == true)) {
    //   // console.log("userDatasssss", userData);
    //   if (is_topic_submit == false && totalGems < required_gem) {
    //     setOopspopShow(true);
    //   } else if (is_topic_submit == false) {
    //     setQuestPopShow(true);
    //   }
    // } else {
    //   // console.log("userData1111", userData);
    //   if (is_topic_submit == false) {
    //     // setShowPopup({ ...showPopup, [popupType]: true });
    //     if (userData.subscription_id == null) {
    //       setFreeTrialBtcNew1(true);
    //     } else {
    //       // setFreeTrialBtcNew(true);
    //       setIsSubscriptionEndedPopUp(true);
    //     }
    //   }
    // }
  };

  const handleReviewQuestQuiz = (
    topic_id,
    topic_name,
    school_id,
    section_id,
    lu_ids_on_that_topic,
    chapterName,
    subject
  ) => {
    setIsloader(true);
    console.log("topic_id", topic_id);
    console.log("topic_name", topic_name);
    console.log("school_id", school_id);
    console.log("section_id", section_id);
    console.log("lu_ids_on_that_topic", lu_ids_on_that_topic);
    console.log("chapterName", chapterName);
    console.log("subject", subject);
    // router.push(
    //   `/student/reviewquestion?schoolId=${school_id}&&chapterId=${chapterId}&courseId=${courseId}&sectionId=${section_id}&topicId=${topic_id}&lu_ids=${lu_ids_on_that_topic}&topicname=${topic_name}&chapterName=${chapterName}&subject=${subject}`
    // );

    router.push(
      `/student/resourcelist?courseid=${courseId}&chapterid=${chapterId}&sectionid=${section_id}&topicid=${topic_id}&topicname=${topic_name}&chaptername=${chapterName}&subjectname=${subject}&schoolid=${school_id}&pagestatus=progress&home=3&resourceValue=1`
    );
    // home=${homeId}&resourceValue=${resourceValue}&
  };
  const handleClosePopup = () => {
    setQuestPopShow(false);
  };

  const totaltopiccount = progressChapterDataTab?.data?.topic_bar?.length;
  // Count occurrences of "no_attempt"
  const noAttemptCount = progressChapterDataTab?.data?.topic_bar?.filter(
    (topic) => topic == -1
  ).length;

  // Subtract "no_attempt" count
  const finalCount = totaltopiccount - noAttemptCount;
  const progressPercentage =
    totaltopiccount == 0 ? 0 : (finalCount / totaltopiccount) * 100;
  const validSequence = progressChapterDataTab?.data?.topic_bar?.filter((num) =>
    [0, 1, 2, 3].includes(num)
  );

  const handleCrq = async (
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
    const userid = localStorage.getItem("user_id");
    const key = `${userid}_${schoolId}_${chapterId}_${topicId}_Readiness`;
    localStorage.removeItem(`quizResponses_${key}`);

    setPopType(0);
    setSchoolIdFeedback(schoolId);
    localStorage.setItem("reward_awarded", rewardAwarded);
    setIsSave(is_topic_saved);
    setRewardPoint(rewardAwarded);
    setTopicName(topicName);
    setHeading("Time to begin your learning adventure!");
    setSubHeading("Start this quiz to explore your chapter readiness.");
    const totalGems = balanceData.data.cur_gems;

    setGems(required_gem);

    let redirectUrl = `/student/testenvironment?schoolId=${schoolId}&&chapterId=${chapterId}&courseId=${courseId}&sectionId=${sectionId}&startGems=${required_gem}&topicId=${topicId}&popupType=Readiness&home=2&chapterName=${chapterName}&topic=${topicName}&subject=${subjectName}`;
    setTestUrl(redirectUrl);

    // if ((userData.is_b2c == false) || (userData.is_valid_plan == true && userData.is_b2c == true)) {
    //   if (is_topic_submit == false && totalGems < required_gem) {
    //     setOopspopShow(true);
    //   } else if (is_topic_submit == false) {
    //     setQuestPopShow(true);
    //   }
    // } else {
    //   if (is_topic_submit == false) {
    //     // setShowPopup({ ...showPopup, [popupType]: true });
    //     if (userData.subscription_id == null) {
    //       setFreeTrialBtcNew1(true);
    //     } else {
    //       // setFreeTrialBtcNew(true);
    //       setIsSubscriptionEndedPopUp(true);
    //     }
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
          if (is_topic_submit == false && totalGems < required_gem) {
            setOopspopShow(true);
          } else if (is_topic_submit == false) {
            setcrqPopShow(true);
          } else if (is_topic_submit == true) {
            const fetchFeedback = async () => {
              try {
                const response = await axiosInstance.get(
                  "/studentapis/get_feedback",
                  {
                    params: {
                      course_id: courseId,
                      section_id: sectionId,
                      chapter_id: chapterId,
                      test_type: "CRQ",
                    },
                  }
                );

                if (response.status == 200) {
                  setFeedbackData(response.data.data);
                  setFeedbackType(response.data.data.quiz_type);
                  setIsPopupOpenFeedback(true);
                }
              } catch (err) {
                console.error("Error fetching feedback:", err);
              }
            };
            if (sectionId > 0) {
              fetchFeedback();
            }
          }
        } else {
          if (is_topic_submit == false) {
            if (user?.subscription_id == null) {
              setFreeTrialBtcNew1(true);
            } else {
              // setFreeTrialBtcNew(true);
              setIsSubscriptionEndedPopUp(true);
            }
          } else if (is_topic_submit == true) {
            const fetchFeedback = async () => {
              try {
                const response = await axiosInstance.get(
                  "/studentapis/get_feedback",
                  {
                    params: {
                      course_id: courseId,
                      section_id: sectionId,
                      chapter_id: chapterId,
                      test_type: "CRQ",
                    },
                  }
                );

                if (response.status == 200) {
                  setFeedbackData(response.data.data);
                  setFeedbackType(response.data.data.quiz_type);
                  setIsPopupOpenFeedback(true);
                }
              } catch (err) {
                console.error("Error fetching feedback:", err);
              }
            };
            if (sectionId > 0) {
              fetchFeedback();
            }
          }
        }
      }
    } catch (err) {
      console.error("Error fetching user details:", err);
    }

    //   if ((userData.is_b2c == false) || (userData.is_valid_plan == true && userData.is_b2c == true)) {
    //   if (is_topic_submit == false && totalGems < required_gem) {
    //     setOopspopShow(true);
    //   } else if (is_topic_submit == false) {
    //     setcrqPopShow(true);
    //   } else if (is_topic_submit == true) {
    //     const fetchFeedback = async () => {
    //       try {
    //         const response = await axiosInstance.get(
    //           "/studentapis/get_feedback",
    //           {
    //             params: {
    //               course_id: courseId,
    //               section_id: sectionId,
    //               chapter_id: chapterId,
    //               test_type: "CRQ",
    //             },
    //           }
    //         );

    //         if (response.status == 200) {
    //           setFeedbackData(response.data.data);
    //           setFeedbackType(response.data.data.quiz_type);
    //           setIsPopupOpenFeedback(true);
    //         }
    //       } catch (err) {
    //         console.error("Error fetching feedback:", err);
    //       }
    //     };
    //     if (sectionId > 0) {
    //       fetchFeedback();
    //     }
    //   }
    // }else{
    //   if (is_topic_submit == false) {
    //   if (userData.subscription_id == null) {

    //         setFreeTrialBtcNew1(true);
    //       } else {
    //         // setFreeTrialBtcNew(true);
    //         setIsSubscriptionEndedPopUp(true);
    //       }
    //     } else if (is_topic_submit == true){

    //       const fetchFeedback = async () => {
    //       try {
    //         const response = await axiosInstance.get(
    //           "/studentapis/get_feedback",
    //           {
    //             params: {
    //               course_id: courseId,
    //               section_id: sectionId,
    //               chapter_id: chapterId,
    //               test_type: "CRQ",
    //             },
    //           }
    //         );

    //         if (response.status == 200) {
    //           setFeedbackData(response.data.data);
    //           setFeedbackType(response.data.data.quiz_type);
    //           setIsPopupOpenFeedback(true);
    //         }
    //       } catch (err) {
    //         console.error("Error fetching feedback:", err);
    //       }
    //     };
    //     if (sectionId > 0) {
    //       fetchFeedback();
    //     }
    //     }
    // }
  };

  useEffect(() => {
    if (isBoosterPopupOpen) {
      const interval = setInterval(() => {
        setProgress((oldProgress) => {
          if (oldProgress >= 100) {
            return 0; // Restart progress from 0 when it reaches 100
          }
          return Math.min(oldProgress + 2, 100);
        });
      }, 100); // Adjust speed of progress

      return () => clearInterval(interval); // Cleanup interval on unmount
    }
  }, [isBoosterPopupOpen]);

  const handleClt = async (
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
    const userid = localStorage.getItem("user_id");
    const key = `${userid}_${schoolId}_${chapterId}_${topicId}_Milestone`;
    localStorage.removeItem(`quizResponses_${key}`);

    setPopType(1);
    setSchoolIdFeedback(schoolId);
    localStorage.setItem("reward_awarded", rewardAwarded);
    setIsSave(is_topic_saved);
    setRewardPoint(rewardAwarded);
    setTopicName(topicName);
    setHeading("Ready to conquer your learning!");
    setSubHeading("Start this quiz to discover your understanding.");
    const totalGems = balanceData.data.cur_gems;

    setGems(required_gem);
    let redirectUrl = `/student/testenvironment?schoolId=${schoolId}&&chapterId=${chapterId}&courseId=${courseId}&sectionId=${sectionId}&startGems=${required_gem}&topicId=${topicId}&popupType=Milestone&home=2`;
    setTestUrl(redirectUrl);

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
          if (is_topic_submit == false && totalGems < required_gem) {
            setOopspopShow(true);
          } else if (is_topic_submit == false) {
            setcrqPopShow(true);
          } else if (is_topic_submit == true) {
            const fetchFeedback = async () => {
              try {
                const response = await axiosInstance.get(
                  "/studentapis/get_feedback",
                  {
                    params: {
                      course_id: courseId,
                      section_id: sectionId,
                      chapter_id: chapterId,
                      test_type: "CLT",
                    },
                  }
                );
                if (response.status == 200) {
                  setFeedbackData(response.data.data);
                  setFeedbackType(response.data.data.quiz_type);
                  setIsPopupOpenFeedbackClt(true);
                  const totaltopiccount = response.data.data.topic_bar.length;
                  const noAttemptCount = response.data.data.topic_bar.filter(
                    (topic) => topic == -1
                  ).length;

                  // Subtract "no_attempt" count
                  const finalCount = totaltopiccount - noAttemptCount;
                  const progressPercentage =
                    totaltopiccount == 0
                      ? 0
                      : (finalCount / totaltopiccount) * 100;
                  const validSequence = response.data.data.topic_bar.filter(
                    (num) => [0, 1, 2, 3].includes(num)
                  );
                  setValidSequenceClt(validSequence);
                  setProgressClt(progressPercentage);
                }
              } catch (err) {
                console.error("Error fetching feedback:", err);
              }
            };

            if (sectionId > 0) {
              fetchFeedback();
            }
          }
        } else {
          if (is_topic_submit == false) {
            if (user?.subscription_id == null) {
              setFreeTrialBtcNew1(true);
            } else {
              // setFreeTrialBtcNew(true);
              setIsSubscriptionEndedPopUp(true);
            }
          } else if (is_topic_submit == true) {
            const fetchFeedback = async () => {
              try {
                const response = await axiosInstance.get(
                  "/studentapis/get_feedback",
                  {
                    params: {
                      course_id: courseId,
                      section_id: sectionId,
                      chapter_id: chapterId,
                      test_type: "CLT",
                    },
                  }
                );
                if (response.status == 200) {
                  setFeedbackData(response.data.data);
                  setFeedbackType(response.data.data.quiz_type);
                  setIsPopupOpenFeedbackClt(true);
                  const totaltopiccount = response.data.data.topic_bar.length;
                  const noAttemptCount = response.data.data.topic_bar.filter(
                    (topic) => topic == -1
                  ).length;

                  // Subtract "no_attempt" count
                  const finalCount = totaltopiccount - noAttemptCount;
                  const progressPercentage =
                    totaltopiccount == 0
                      ? 0
                      : (finalCount / totaltopiccount) * 100;
                  const validSequence = response.data.data.topic_bar.filter(
                    (num) => [0, 1, 2, 3].includes(num)
                  );
                  setValidSequenceClt(validSequence);
                  setProgressClt(progressPercentage);
                }
              } catch (err) {
                console.error("Error fetching feedback:", err);
              }
            };

            if (sectionId > 0) {
              fetchFeedback();
            }
          }
        }
      }
    } catch (err) {
      console.error("Error fetching user details:", err);
    }

    // if ((userData.is_b2c == false) || (userData.is_valid_plan == true && userData.is_b2c == true)) {
    //     if (is_topic_submit == false && totalGems < required_gem) {
    //       setOopspopShow(true);
    //     } else if (is_topic_submit == false) {
    //       setcrqPopShow(true);
    //     } else if (is_topic_submit == true) {
    //       const fetchFeedback = async () => {
    //         try {
    //           const response = await axiosInstance.get(
    //             "/studentapis/get_feedback",
    //             {
    //               params: {
    //                 course_id: courseId,
    //                 section_id: sectionId,
    //                 chapter_id: chapterId,
    //                 test_type: "CLT",
    //               },
    //             }
    //           );
    //           if (response.status == 200) {
    //             setFeedbackData(response.data.data);
    //             setFeedbackType(response.data.data.quiz_type);
    //             setIsPopupOpenFeedbackClt(true);
    //             const totaltopiccount = response.data.data.topic_bar.length;
    //             const noAttemptCount = response.data.data.topic_bar.filter(
    //               (topic) => topic == -1
    //             ).length;

    //             // Subtract "no_attempt" count
    //             const finalCount = totaltopiccount - noAttemptCount;
    //             const progressPercentage =
    //               totaltopiccount == 0 ? 0 : (finalCount / totaltopiccount) * 100;
    //             const validSequence = response.data.data.topic_bar.filter((num) =>
    //               [0, 1, 2, 3].includes(num)
    //             );
    //             setValidSequenceClt(validSequence);
    //             setProgressClt(progressPercentage);
    //           }
    //         } catch (err) {
    //           console.error("Error fetching feedback:", err);
    //         }
    //       };

    //       if (sectionId > 0) {
    //         fetchFeedback();
    //       }
    //     }

    //   }else{
    //     if (is_topic_submit == false) {
    //     if (userData.subscription_id == null) {

    //           setFreeTrialBtcNew1(true);
    //         } else {
    //           // setFreeTrialBtcNew(true);
    //           setIsSubscriptionEndedPopUp(true);
    //         }
    //       } else if (is_topic_submit == true) {
    //       const fetchFeedback = async () => {
    //         try {
    //           const response = await axiosInstance.get(
    //             "/studentapis/get_feedback",
    //             {
    //               params: {
    //                 course_id: courseId,
    //                 section_id: sectionId,
    //                 chapter_id: chapterId,
    //                 test_type: "CLT",
    //               },
    //             }
    //           );
    //           if (response.status == 200) {
    //             setFeedbackData(response.data.data);
    //             setFeedbackType(response.data.data.quiz_type);
    //             setIsPopupOpenFeedbackClt(true);
    //             const totaltopiccount = response.data.data.topic_bar.length;
    //             const noAttemptCount = response.data.data.topic_bar.filter(
    //               (topic) => topic == -1
    //             ).length;

    //             // Subtract "no_attempt" count
    //             const finalCount = totaltopiccount - noAttemptCount;
    //             const progressPercentage =
    //               totaltopiccount == 0 ? 0 : (finalCount / totaltopiccount) * 100;
    //             const validSequence = response.data.data.topic_bar.filter((num) =>
    //               [0, 1, 2, 3].includes(num)
    //             );
    //             setValidSequenceClt(validSequence);
    //             setProgressClt(progressPercentage);
    //           }
    //         } catch (err) {
    //           console.error("Error fetching feedback:", err);
    //         }
    //       };

    //       if (sectionId > 0) {
    //         fetchFeedback();
    //       }
    //     }
    //   }
  };

  const handlereviewCRQ = () => {
    setIsloader(true);
    router.push(
      `/student/reviewmyattempt?school_id=${schoolIdFeedback}&section_id=${sectionId}&course_id=${courseId}&test_type=CRQ&chapter_id=${chapterId}&home=2&topic_id=0`
    );
  };

  const handleGoHomeCRQ = () => {
    setIsPopupOpenFeedback(false);
  };

  const handlereviewCLT = () => {
    setIsloader(true);
    router.push(
      `/student/reviewmyattempt?school_id=${schoolIdFeedback}&section_id=${sectionId}&course_id=${courseId}&test_type=CLT&chapter_id=${chapterId}&home=2&topic_id=0`
    );
  };

  const handleGoBack = () => {
    setIsloader(true);
    if (redirectValue == 1) {
      router.push(`/student/achievements?type_of_badge=${typeBadgeValue}`);
    } else {
      router.push(`/student/progress?courseid=${courseId}`);
    }
  };

  const handleGoHomeCLT = () => {
    setIsPopupOpenFeedbackClt(false);
  };

  const handleBoost = async (
    topicId,
    sectionId,
    lu_ids,
    chapter_name,
    subject_name,
    topic_name
  ) => {
    setTopicNameBoost(topic_name);
    setIsBoosterPopupOpen(true);
    setIsBoostersectionId(sectionId);
    setIsBoostercourseId(courseId);
    setIsBoosterchapterId(chapterId);
    setIsBoostertopicId(topicId);
    setIsBoosterlu_ids(lu_ids);
    setIsBoostersubjectName(subject_name);
    setIsBoosterchapterName(chapter_name);
    setIsBoosterheading(topic_name);
  };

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

  const handleQuestionRedirect = () => {
    setIsloader(true);
    router.push(`${testUrl}`);
  };

  // Handle outside click for all popups
  useEffect(() => {
    function handleClickOutside(event) {
      if (isLoader) {
        return;
      }
      // For regular popup
      if (
        isPopupOpen &&
        modalRef.current &&
        !modalRef.current.contains(event.target)
      ) {
        setIsPopupOpen(false);
      }
      // For quest popup
      if (
        questPopShow &&
        questPopupRef.current &&
        !questPopupRef.current.contains(event.target)
      ) {
        setQuestPopShow(false);
      }
      // For crq popup
      if (
        crqPopShow &&
        crqPopupRef.current &&
        !crqPopupRef.current.contains(event.target)
      ) {
        setcrqPopShow(false);
      }

      // For oops popup
      if (
        oopspopShow &&
        oopsPopupRef.current &&
        !oopsPopupRef.current.contains(event.target)
      ) {
        setOopspopShow(false);
      }

      // For feedback popup
      if (
        isPopupOpenFeedback &&
        feedbackPopupRef.current &&
        !feedbackPopupRef.current.contains(event.target)
      ) {
        setIsPopupOpenFeedback(false);
      }

      // For feedback CLT popup
      if (
        isPopupOpenFeedbackClt &&
        feedbackCltPopupRef.current &&
        !feedbackCltPopupRef.current.contains(event.target)
      ) {
        setIsPopupOpenFeedbackClt(false);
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
    isPopupOpen,
    questPopShow,
    crqPopShow,
    oopspopShow,
    isPopupOpenFeedback,
    isPopupOpenFeedbackClt,
    isBoosterPopupOpen,
    reviewPopClaimShow,
    isLoader,
  ]);

  const popupRef = useRef(null);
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

  const handleBoosterRedirect = async () => {
    setIsloader(true);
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
        router.push(`/student/booster?home=2&showstaticpopup=1`);
      }
    } catch (error) {
      setIsBoosterPopupOpen(false);
      setIsloader(false);
      console.error("Error starting PAA test:", error);
    }
  };

  const handleshow = (id) => {
    setShowKey((prev) => (prev == id ? 0 : id));
  };
  let beginner_count = 0;
  let developing_count = 0;
  let proficient_count = 0;
  let no_attempt_count = 0;
  let master_count = 0;
  no_attempt_count = progressChapterDataTab?.data?.data?.no_attempt
    ? progressChapterDataTab?.data?.data?.no_attempt
    : 0;
  beginner_count = progressChapterDataTab?.data?.data?.beginner_count
    ? progressChapterDataTab?.data?.data?.beginner_count
    : 0;
  developing_count = progressChapterDataTab?.data?.data?.developing_count
    ? progressChapterDataTab?.data?.data?.developing_count
    : 0;
  proficient_count = progressChapterDataTab?.data?.data?.proficient_count
    ? progressChapterDataTab?.data?.data?.proficient_count
    : 0;
  master_count = progressChapterDataTab?.data?.data?.master_count
    ? progressChapterDataTab?.data?.data?.master_count
    : 0;

  return (
    <div className="progress-chapter-main-container">
      <div className="progress-chapter-left-container">
        <div className="profile-back-arrow">
          <span onClick={handleGoBack} style={{ cursor: "pointer" }}>
            <Image src={backArrowImg} alt="Back" />
          </span>
          <h2 className="progresstitle" style={{ margin: "0px" }}>
            {progressChapterDataTab?.data
              ? progressChapterDataTab?.data?.chapter_name
              : ""}
            <div className="std_repo_tooltip-container">
              <button
                onClick={() => setIsPopupOpenTooltip(true)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                }}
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
        </div>
        <div className="progressCard" style={{ marginBottom: "20px" }}>
          <div style={{ position: "relative", top: "40px" }}>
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
                      width={35}
                      height={35}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ minHeight: "35px" }}></div>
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

        {progressChapterDataTab?.data?.data?.topics?.length > 0 && (
          <div className="lu-card-container">
            <div
              className={
                showKey == 1 ? "progress-card-active" : "progress-card"
              }
              onClick={() => handleshow(1)}
              style={{ cursor: "pointer" }}
            >
              <div className="progress-icon">
                <Image src={NoIcon} alt="Developing Icon" />
              </div>
              <div className="progress-content">
                <span className="progress-card-title">Not Attempted</span>
                <span className="progress-count">{no_attempt_count}</span>
              </div>
            </div>

            <div
              className={
                showKey == 2 ? "progress-card-active" : "progress-card"
              }
              onClick={() => handleshow(2)}
              style={{ cursor: "pointer" }}
            >
              <div className="progress-icon">
                <Image src={BeginnerIcon} alt="Beginner Icon" />
              </div>
              <div className="progress-content">
                <span className="progress-card-title">Beginner</span>
                <span className="progress-count">{beginner_count}</span>
              </div>
            </div>
            <div
              className={
                showKey == 3 ? "progress-card-active" : "progress-card"
              }
              onClick={() => handleshow(3)}
              style={{ cursor: "pointer" }}
            >
              <div className="progress-icon">
                <Image src={DevelopingIcon} alt="Developing Icon" />
              </div>
              <div className="progress-content">
                <span className="progress-card-title">Developing</span>
                <span className="progress-count">{developing_count}</span>
              </div>
            </div>
            <div
              className={
                showKey == 4 ? "progress-card-active" : "progress-card"
              }
              onClick={() => handleshow(4)}
              style={{ cursor: "pointer" }}
            >
              <div className="progress-icon">
                <Image src={ProficientIcon} alt="Proficient Icon" />
              </div>
              <div className="progress-content">
                <span className="progress-card-title">Proficient</span>
                <span className="progress-count">{proficient_count}</span>
              </div>
            </div>
            <div
              className={
                showKey == 5 ? "progress-card-active" : "progress-card"
              }
              onClick={() => handleshow(5)}
              style={{ cursor: "pointer" }}
            >
              <div className="progress-icon">
                <Image src={MasterIcon} alt="Developing Icon" />
              </div>
              <div className="progress-content">
                <span className="progress-card-title">Master</span>
                <span className="progress-count">{master_count}</span>
              </div>
            </div>
          </div>
        )}

        <div className="content">
          {progressChapterDataTab?.data?.data?.topics?.filter(
            (item) =>
              showFilterDiv == "" ||
              (item.topic_state && item.topic_state == showFilterDiv)
          ).length > 0 ? (
            progressChapterDataTab?.data?.data?.topics
              ?.filter(
                (item) =>
                  showFilterDiv == "" ||
                  (item.topic_state && item.topic_state == showFilterDiv)
              ) // Fix: Allow all topics if showfilterdiv is empty
              .map((item, index) => (
                <div
                  key={index}
                  className="progress-chapter-content"
                  filter={item.topic_state}
                >
                  <div
                    style={{
                      background:
                        item.topic_state === "no_attempt"
                          ? "transparent"
                          : "linear-gradient(to right, #90CEFF, #FFFFFF)",
                      cursor:
                        item.topic_state === "master" ? "pointer" : "default",
                    }}
                    onClick={
                      item.topic_state == "master"
                        ? () =>
                            handleBoost(
                              item.topic_id,
                              progressChapterDataTab.data.section_id,
                              item.lu_ids_on_that_topic,
                              progressChapterDataTab?.data?.chapter_name,
                              progressChapterDataTab?.data?.subject_name,
                              item.topic_name
                            )
                        : undefined // If topic_state is not 'master', no click event
                    }
                  >
                    <Image
                      src={
                        item.topic_state === "no_attempt"
                          ? ProgressChapter5
                          : item.topic_state === "developing"
                          ? ProgressChapter4
                          : item.topic_state === "proficient"
                          ? ProgressChapter3
                          : item.topic_state === "beginner"
                          ? ProgressChapter2
                          : item.topic_state === "master"
                          ? ProgressChapter1
                          : ProgressChapter1 // Default fallback
                      }
                      alt="Tree"
                      width={100}
                      height={100}
                      className="progress-chapter-tree"
                    />
                  </div>
                  {/* Chapter Title */}
                  <div style={{ padding: "15px", width: "100%" }}>
                    <div className="progress-chapter-details">
                      <h3
                        className="progress-chapter-title"
                        style={{ width: "90%" }}
                      >
                        {item.topic_name}
                      </h3>
                      {/* {item.review_test && ( */}
                      <button
                        onClick={() =>
                          handleReviewQuestQuiz(
                            item.topic_id,
                            item.topic_name,
                            progressChapterDataTab.data.school_id,
                            progressChapterDataTab.data.section_id,
                            [],
                            progressChapterDataTab?.data?.chapter_name,
                            progressChapterDataTab?.data?.subject_name
                          )
                        }
                        style={{ cursor: "pointer" }}
                      >
                        <Image
                          src={Resourcebox}
                          alt="Tree"
                          width={30}
                          height={30}
                        />
                      </button>
                      {/* )} */}
                    </div>

                    {(item.having_PE ||
                      item.having_PAA ||
                      item.having_practice ||
                      item.review_test) && (
                      <>
                        {(() => {
                          if (item.having_PE) {
                            return (
                              <button
                                className="progress-chapter-action progressAtempted"
                                onClick={() =>
                                  handleQuestQuiz(
                                    item.topic_id,
                                    item.required_gem,
                                    item.reward_awarded,
                                    item.topic_name,
                                    progressChapterDataTab.data.school_id,
                                    progressChapterDataTab.data.section_id,
                                    item.is_topic_submit,
                                    item.is_topic_open,
                                    progressChapterDataTab?.data?.chapter_name,
                                    progressChapterDataTab?.data?.subject_name
                                  )
                                }
                              >
                                {item.is_topic_open
                                  ? "Resume Quest"
                                  : "Attempt Quest"}
                              </button>
                            );
                          } else if (
                            item.having_PAA &&
                            item.topic_state !== "master"
                          ) {
                            return (
                              <button
                                className="progress-chapter-action progressAtempted progressBooster"
                                onClick={() =>
                                  handleBoost(
                                    item.topic_id,
                                    progressChapterDataTab.data.section_id,
                                    item.lu_ids_on_that_topic,
                                    progressChapterDataTab?.data?.chapter_name,
                                    progressChapterDataTab?.data?.subject_name,
                                    item.topic_name
                                  )
                                }
                              >
                                Boost
                                <Image
                                  src={ProgressLamp}
                                  alt="Boost Icon"
                                  width={20}
                                  height={20}
                                  className="button-icon"
                                />
                              </button>
                            );
                          }
                        })()}
                      </>
                    )}
                  </div>
                </div>
              ))
          ) : (
            // Show static message if no matches
            <div className="progress-chapter-static">
              <div className="popup-center">
                <Image
                  src={ProgressChapterStaticImg}
                  alt="Readiness Pink"
                  className="progress-popup-icon"
                  width={250}
                  height={250}
                />
              </div>

              <div className="progress-chapter-static-content">
                <h3>
                  {showFilterDiv ? "Hey Explorer!" : "No topics assigned yet!"}
                </h3>
                <p>
                  {showFilterDiv === "beginner"
                    ? 'Looks like none of your topics are at the "Beginner" level right now.'
                    : showFilterDiv === "developing"
                    ? 'Looks like none of your topics are at the "Developing" level right now.'
                    : showFilterDiv === "proficient"
                    ? 'Looks like none of your topics are at the "Proficient" level right now.'
                    : showFilterDiv === "master"
                    ? 'Looks like none of your topics are at the "Master" level right now.'
                    : showFilterDiv === "no_attempt"
                    ? "Looks like you have attempted all topics."
                    : " Once available, you’ll see them right here. Stay curious!"}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="progress-chapter-static" style={{ display: "none" }}>
          <div className="popup-center">
            <Image
              src={ProgressChapterStaticImg}
              alt="Readiness Pink"
              className="progress-popup-icon"
              width={250}
              height={250}
            />
          </div>

          <div className="progress-chapter-static-content">
            <h3>Hey Explorer!</h3>
            <p>
              Looks like none of your topics are at the &quot;Beginner&quot;
              level right now.
            </p>
          </div>
        </div>

        {isPopupOpen && (
          <div className="modal-overlay">
            <div
              className="progress-modal-content"
              ref={modalRef}
              onClick={(e) => e.stopPropagation()}
            >
              <h2>Comparison of Large Numbers</h2>
              <div className="button-icon">
                <Image
                  src={ProgressPopupTree}
                  alt="Boost Icon"
                  width={180}
                  height={180}
                />
              </div>
              <div className="progressPopupContent">
                <h3>You are almost ready for the chapter.</h3>
                <div className="progressConceptBox">
                  <Image
                    src={ProgressConcept}
                    alt="Boost Icon"
                    width={20}
                    height={20}
                  />
                  <p>Concepts that need practice:</p>
                </div>
                <div className="progressConceptList">
                  <p>
                    Rule of difference between three digit number and number
                    obtained by reversing
                  </p>
                  <p>
                    Rule of difference between three digit number and number
                    obtained by reversing
                  </p>
                  <p>
                    Rule of difference between three digit number and number
                    obtained by reversing
                  </p>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <button className="progressBooster">
                    Boost
                    <Image
                      src={ProgressLamp}
                      alt="Boost Icon"
                      width={20}
                      height={20}
                      className="button-icon"
                    />
                  </button>
                </div>
              </div>
              <div className="quiz-popup-btn">
                <button className="cancel-btn">Cancel</button>
                <button className="yes-btn">Yes</button>
              </div>
            </div>
          </div>
        )}

        {questPopShow && (
          <div className="popup-overlay">
            <div className="popup-box" ref={questPopupRef}>
              <div
                className="popup-header"
                style={{ justifyContent: "space-between" }}
              >
                <div className="popup-header-left">
                  <h2>Quest</h2>
                  <span>{topicName}</span>
                </div>
                <button
                  className="close-btn"
                  onClick={() => handleClosePopup()}
                  style={{ position: "relative" }}
                >
                  {" "}
                  <RxCross2 />
                </button>
              </div>
              <div className="popup-center">
                <span>
                  <Image
                    src={Coin}
                    alt="Discovery Coins"
                    width={25}
                    height={25}
                  />
                  +{/* {rewardawarded} */}
                  {rewardPoint}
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
                {/* href={testUrl} */}
                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    width: "100%",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <div style={{ display: "flex", gap: "10px", width: "100%" }}>
                    {/* <button className="next-btn" style={{width:'70px'}} onClick=  {() =>
                          handleReviewQuestQuiz(
                            topicidResource,
                            topicName,
                            progressChapterDataTab.data.school_id,
                            progressChapterDataTab.data.section_id,
                            [],
                            progressChapterDataTab?.data?.chapter_name,
                            progressChapterDataTab?.data?.subject_name
                          )
                        }>
                  <Image src={Resourcebox} alt="Discovery Coins" width={30} height={30} />
                </button> */}
                    <button
                      onClick={() => {
                        handleQuestionRedirect();
                      }}
                      className="understood-btn gem-btn"
                    >
                      {isSave ? (
                        "Resume"
                      ) : (
                        <>
                          Start (Use {gems}{" "}
                          <Image
                            src={Gems}
                            alt="Discovery Coins"
                            width={20}
                            height={20}
                          />
                          )
                        </>
                      )}
                    </button>
                  </div>

                  <div className="three-dots">
                    <span
                      style={{
                        color: "#FD6845",
                        fontWeight: "700",
                        fontSize: "14",
                      }}
                    >
                      {" "}
                      P.S. You can submit this quiz only once.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {crqPopShow && (
          <div className="popup-overlay">
            <div className="popup-box" ref={crqPopupRef}>
              <div
                className="popup-header"
                style={{ justifyContent: "space-between" }}
              >
                <div className="popup-header-left">
                  <h2>{poptype == 0 ? "Readiness" : "Milestone"}</h2>
                  <span>{topicName}</span>
                </div>
                <button
                  className="close-btn"
                  onClick={() => setcrqPopShow(false)}
                  style={{ position: "relative" }}
                >
                  {" "}
                  <RxCross2 />
                </button>
              </div>
              <div className="popup-center">
                <span>
                  <Image
                    src={Coin}
                    alt="Discovery Coins"
                    width={25}
                    height={25}
                  />
                  +{/* {rewardawarded} */}
                  {rewardPoint}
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
                <button
                  onClick={() => {
                    handleQuestionRedirect();
                  }}
                  className="understood-btn gem-btn"
                >
                  {isSave ? (
                    "Resume"
                  ) : (
                    <>
                      Start (Use {gems}{" "}
                      <Image
                        src={Gems}
                        alt="Discovery Coins"
                        width={20}
                        height={20}
                      />
                      )
                    </>
                  )}
                </button>
                <div className="three-dots">
                  <span
                    style={{
                      color: "#FD6845",
                      fontWeight: "700",
                      fontSize: "14",
                    }}
                  >
                    {" "}
                    P.S. You can submit this quiz only once.
                  </span>
                </div>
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

        {isPopupOpenFeedback && (
          <div className="modal-overlay">
            <div
              className="progress-modal-content"
              ref={feedbackPopupRef}
              onClick={(e) => e.stopPropagation()}
            >
              {/* FeedbackData */}
              <h2>{popupTitle}</h2>
              <div className="button-icon">
                <Image
                  src={
                    feedbackData.icon_tag == "developing"
                      ? feedback2
                      : feedbackData.icon_tag == "proficient"
                      ? feedback3
                      : feedbackData.icon_tag == "beginner"
                      ? feedback1
                      : feedbackData.icon_tag == "master"
                      ? feedback4
                      : feedback1 // Default fallback
                  }
                  alt="Boost Icon"
                  width={180}
                  height={180}
                />
              </div>
              <div className="progressPopupContent">
                <h3>
                  <Typewriter
                    onInit={(typewriter) => {
                      typewriter.typeString(feedbackData.feedback_msg).start();
                    }}
                    options={{
                      cursor: "",
                      delay: 10,
                      loop: false,
                      autoStart: false,
                    }}
                  />
                </h3>

                <div className="progressConceptList">
                  {feedbackData?.lu_list?.length > 0 && (
                    <>
                      <div className="progressConceptBox">
                        <Image
                          src={ProgressConcept}
                          alt="Boost Icon"
                          width={20}
                          height={20}
                        />
                        <p>
                          <Typewriter
                            onInit={(typewriter) => {
                              typewriter
                                .typeString("Concepts that need practice:")
                                .start();
                            }}
                            options={{
                              cursor: "",
                              delay: 10,
                              loop: false,
                              autoStart: false,
                            }}
                          />
                        </p>
                      </div>
                      {feedbackData?.lu_list?.map((item, index) => (
                        <p key={index}>
                          <Typewriter
                            onInit={(typewriter) => {
                              typewriter.typeString(item.lu_name).start();
                            }}
                            options={{
                              cursor: "",
                              delay: 10,
                              loop: false,
                              autoStart: false,
                            }}
                          />
                        </p>
                      ))}
                    </>
                  )}
                </div>

                {feedbackData?.quiz_type === "PE" && (
                  <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <button className="progressBooster">
                      Boost
                      <Image
                        src={ProgressLamp}
                        alt="Boost Icon"
                        width={20}
                        height={20}
                        className="button-icon"
                      />
                    </button>
                  </div>
                )}
              </div>
              <div className="quiz-popup-btn">
                <button className="cancel-btn" onClick={handleGoHomeCRQ}>
                  Go to journey
                </button>
                <button className="yes-btn" onClick={handlereviewCRQ}>
                  Review my attempt
                </button>
              </div>
            </div>
          </div>
        )}

        {isPopupOpenFeedbackClt && (
          <div className="modal-overlay">
            <div
              className="progress-modal-content-progressbar"
              ref={feedbackCltPopupRef}
              onClick={(e) => e.stopPropagation()}
              style={{ padding: "0px" }}
            >
              <div className="progress-modal-progressbar">
                <h2 style={{ padding: "20px", marginBottom: "10px" }}>
                  {popupTitle}
                </h2>

                <div style={{ position: "relative", top: "10px" }}>
                  {validSequenceClt.length > 0 ? (
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        width: `${progressClt}%`,
                        transition: "width 0.3s ease-in-out",
                        position: "relative",
                        top: "20px",
                        zIndex: "10",
                        minHeight: "30px",
                      }}
                    >
                      {validSequenceClt.map((num, i) => (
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
                            width={35}
                            height={35}
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div style={{ minHeight: "35px" }}></div>
                  )}

                  <div className="progress-flowerbar-background">
                    <div
                      className="progress-flowerbar-fill"
                      style={{ width: `${progressClt}%` }}
                    ></div>
                  </div>
                  <div className="std-progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${progressClt}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="progressPopupContent" style={{ margin: "20px" }}>
                {/* <h3>{feedbackData.feedback_msg}</h3> */}
                <h3>
                  <Typewriter
                    onInit={(typewriter) => {
                      typewriter.typeString(feedbackData.feedback_msg).start();
                    }}
                    options={{
                      cursor: "",
                      delay: 10,
                      loop: false,
                      autoStart: false,
                    }}
                  />
                </h3>

                <div className="progressConceptList">
                  {feedbackData?.lu_list?.length > 0 && (
                    <>
                      <div className="progressConceptBox">
                        <Image
                          src={ProgressConcept}
                          alt="Boost Icon"
                          width={20}
                          height={20}
                        />
                        <p>
                          <Typewriter
                            onInit={(typewriter) => {
                              typewriter
                                .typeString("Concepts that need practice:")
                                .start();
                            }}
                            options={{
                              cursor: "",
                              delay: 10,
                              loop: false,
                              autoStart: false,
                            }}
                          />
                        </p>
                      </div>
                      {feedbackData.lu_list.map((item, index) => (
                        <div
                          className="dfjs"
                          key={index}
                          style={{ gap: "10px" }}
                        >
                          <div className="progress-icon">
                            <Image
                              src={
                                item.lu_status === "developing"
                                  ? DevelopingIcon
                                  : item.lu_status === "proficient"
                                  ? ProficientIcon
                                  : item.lu_status === "beginner"
                                  ? BeginnerIcon
                                  : item.lu_status === "master"
                                  ? MasterIcon
                                  : BeginnerIcon // Default fallback
                              }
                              alt="Progress Icon"
                            />
                          </div>
                          <p>
                            <Typewriter
                              onInit={(typewriter) => {
                                typewriter.typeString(item.lu_name).start();
                              }}
                              options={{
                                cursor: "",
                                delay: 10,
                                loop: false,
                                autoStart: false,
                              }}
                            />
                          </p>
                        </div>
                      ))}
                    </>
                  )}
                </div>
              </div>
              <div className="quiz-popup-btn" style={{ margin: "20px" }}>
                <button className="cancel-btn" onClick={handleGoHomeCLT}>
                  Go to journey
                </button>
                <button className="yes-btn" onClick={handlereviewCLT}>
                  Review my attempt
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

        {isSubscriptionsPopup && (
          <SubscriptionPopup
            open={isSubscriptionsPopup}
            onClose={() => setIsSubscriptionsPopup(false)}
            plansData={isSubscriptionsData.data}
            selectedPlan={selectedPlan}
            onSelectPlan={handlePlanSelect}
            onPayNow={handlePayNow}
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
                            (a, b) =>
                              (order[b.name] || 0) - (order[a.name] || 0)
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

        {isBoosterPopupOpen && (
          <div className="popup-overlay">
            <div
              className="booster-popup-box"
              ref={boosterPopupRef}
              style={{
                backgroundImage: `url('../images/studentimg/booster-gini-bg.png')`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                backgroundSize: "cover",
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
      </div>

      <div className="progress-chapter-right-container">
        {progressChapterDataTab?.data?.crq_test_id == 0 && (
          <div
            className="progress-card-report"
            onClick={() => {
              setActiveTab("readiness");
              handleCrq(
                0,
                progressChapterDataTab?.data?.crq_required_gem,
                progressChapterDataTab?.data?.crq_reward_awarded,
                progressChapterDataTab?.data?.chapter_name,
                progressChapterDataTab?.data?.school_id,
                progressChapterDataTab?.data?.section_id,
                progressChapterDataTab?.data?.is_crq_submit,
                progressChapterDataTab?.data?.is_crq_open,
                progressChapterDataTab?.data?.is_crq_available,
                progressChapterDataTab?.data?.chapter_name,
                progressChapterDataTab?.data?.subject_name
              );
            }}
          >
            <div className="cardimg">
              <Image
                src={ProgressNewReadiness}
                alt="Developing Icon"
                width={30}
                height={30}
                className="responsive-img1"
              />
            </div>
            <div className="progress-content">
              <span className="progressRightText">Readiness </span>
            </div>
          </div>
        )}
        {progressChapterDataTab?.data?.clt_test_id == 0 && (
          <div
            className="progress-card-report"
            onClick={() => {
              setActiveTab("performance");

              handleClt(
                0,
                progressChapterDataTab?.data?.clt_required_gem,
                progressChapterDataTab?.data?.clt_reward_awarded,
                progressChapterDataTab?.data?.chapter_name,
                progressChapterDataTab?.data?.school_id,
                progressChapterDataTab?.data?.section_id,
                progressChapterDataTab?.data?.is_clt_submit,
                progressChapterDataTab?.data?.is_clt_open,
                progressChapterDataTab?.data?.is_clt_available,
                progressChapterDataTab?.data?.chapter_name,
                progressChapterDataTab?.data?.subject_name
              );
            }}
          >
            <div className="cardimg">
              <Image
                src={ProgressNewMilestone}
                alt="Developing Icon"
                width={30}
                height={30}
                className="responsive-img1"
              />
            </div>
            <div className="progress-content">
              <span className="progressRightText">Milestone </span>
            </div>
          </div>
        )}
      </div>
      {isLoader ? <Loader /> : ""}
    </div>
  );
};
export default Progress;
