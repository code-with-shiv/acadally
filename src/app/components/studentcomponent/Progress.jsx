"use client";
import Image from "next/image";
import Link from "next/link";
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
import axiosInstance from "../../auth";
import { RxCross2 } from 'react-icons/rx';
import Bookrocket from "../../../../public/images/studentimg/bookrocket.svg";
import BestValue from "../../../../public/images/studentimg/bestValue_banner.svg";
import Originalpriceline from "../../../../public/images/studentimg/originalpriceline.svg";
import SubscriptionEnded from "../../../../public/images/studentimg/subscriptionEnded.svg";
import SubscriptionSuccessPopup from "../../components/studentcomponent/modal/SubscriptionSuccessPopup";
const Progress = ({
  progressData,
  setProgressChapterData,
  setProgressChapterDataTab,
  setProgressChapterRight,
  courseId,
  studentId,
  setNewCourseId,
  setProgressCall,
  setReCallCard
}) => {
  const router = useRouter();
  const [isLoader, setIsLoader] = useState(false);
  const studentbaseUrl = process.env.NEXT_PUBLIC_STUDENT_API_URL;
  const [isPopupOpenTooltip, setIsPopupOpenTooltip] = useState(false);
  const [userData, setUserData] = useState([]);
  const [btcpopupstartchapter, setBtcPopupStartChapter] = useState(false);
  const [reamingTopics, setReamingTopics] = useState(0);
  const [reamingChapter, setReamingChapter] = useState("");
  const [popUpStatus, setPopUpStatus] = useState(false);
  const popupStartChapterRef = useRef(null);
  const [btcPopupStartChapterDetails, setBtcPopupStartChapterDetails] = useState([]);
  const [freeTrialBtc2, setFreeTrialBtc2] = useState(false);
  const [reCallUserData, setReCallUserData] = useState(0);
  const[isSubscriptionEndedPopUp,setIsSubscriptionEndedPopUp] = useState(false);
  const [subscribeSuccessfulPopup, setSubscribeSuccessfulPopup] = useState(false);
    const [planData, setPlanData] = useState(null);
  
// console.log("userData", userData);
  // Mapping sequence values to images
  const imageMap = {
    0: ProgressPlant,
    1: ProgressHalfPlant,
    2: ProgressTree,
    3: ProgressFruitTree,
  };
  const popupRef = useRef(null);

  const [isSubscriptionsPopup, setIsSubscriptionsPopup] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('yearly');
  const [isSubscriptionsData,setIsSubscriptionsData] = useState([]);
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
          const response = await axiosInstance.get("/studentapis/get_plans"
          );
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
    
    // console.log("Subscription Status Response:", courseId);
    
    // setNewCourseId(Number(courseId));
    //  setProgressCall(prev => prev == 0 ? 1 : 0);
    return response.data;
  } catch (error) {
    console.error("Error checking subscription status:", error);
    return null;
  }
};
const storePaymentDetails = async (payment_id, signature, subscription_id) => {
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

const handlePayNow = async () => {
  if (!selectedPlan) return;
  setIsLoader(true);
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
                    const plan = isSubscriptionsData?.data?.available_plans?.find(
                      (p) => p.name === selectedPlan
                    );
                    setPlanData(plan);
                    setSubscribeSuccessfulPopup(true);
                  }
                } catch (err) {
                  console.error("Error fetching user details:", err);
                } finally {
                  setIsLoader(false);
                }
              }, 2000);
            } else {
              // Payment received, but failed to store payment details
              setIsLoader(false);
            }
          } else {
            // Payment was not successful
            setIsLoader(false);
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
      setIsLoader(false);
    }
  } catch (error) {
    console.error(error);
    setIsLoader(false);
  }
};
// onClick={() => setIsSubscriptionsPopup(true)}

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

  // Add this useEffect after other useEffect hooks
useEffect(() => {
  const getUserData = () => {
    try {
      const storedData = localStorage.getItem('userData');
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

//   try {
//   const userData = localStorage.getItem('userData');
//   if (userData) {
//     const parsedData = JSON.parse(userData);
//     console.log("User Data:", parsedData);
//   } else {
//     console.log("No user data found in localStorage");
//   }
// } catch (error) {
//   console.error("Error parsing user data from localStorage:", error);
// }
// console.log("studentId Data:", studentId);
// console.log("chapter ID:", chapter);

const handleStartChapter = async (btcPopupStartChapterDetails) => {
  try {
    setIsLoader(true);
    const response = await axiosInstance.post('/studentapis/start_chapter', {
      chapter_id: btcPopupStartChapterDetails?.chapter_id,
      course_id: Number(courseId),
      section_id: studentId?.section_id,
      school_id: studentId?.school_id
    });
    

    const handleCardClick = async (
    courseId,
    sectionId,
    // message,
    // setReCallCard,
    // setIsLoader
  ) => {
    // setReCallCard((prevValue) => (prevValue == 1 ? 0 : 1));
    // setCourseId(courseId);
    // if (message && !fetchedCourseIds.has(courseId)) {
      try {
        const response = await axiosInstance.post('studentapis/update_subject_card',
          {
            section_id: sectionId,
            course_id: Number(courseId),
          }
        );
        setReCallCard((prevValue) => (prevValue == 1 ? 0 : 1));
        // setFetchedCourseIds((prevSet) => new Set(prevSet).add(courseId));
      } catch (error) {
        if (error.response) {
          console.error("API call failed:", error.response.status);
        } else {
          console.error("Error making API call:", error.message);
        }
      } finally {
        setIsLoader(false);
      }
    // }
  };
    handleCardClick(
      courseId,studentId?.section_id);
    if (response.status == 200) {
      // handleChapterClick(chapter);
      setNewCourseId(Number(courseId));
     setProgressCall(prev => prev == 0 ? 1 : 0);
      console.log("Chapter started successfully:", response);

      const fetchUserDetails = async () => {
    try {
      // Check localStorage first
      // const cachedUserData = localStorage.getItem('userData');
      // if (cachedUserData) {
      //   setUserData(JSON.parse(cachedUserData));
      //   return;
      // }

      // If no cached data, make API call
      const response = await axiosInstance.get('/studentapis/fetch_user_detail');
      if (response.data.status == "SUCCESS") {
        // Store in localStorage
        // console.log("User data fetched and stored in localStorage:", response.data.data);
        localStorage.setItem('userData', JSON.stringify(response.data.data));
        setUserData(response.data.data);
        
      } else {
        // setError(response.data.message || "Failed to fetch user details");
      }
    } catch (err) {
      // setError(err.response?.data?.message || "Error fetching user details");
      console.error("Error fetching user details:", err);
    }
  };

  fetchUserDetails();

    }
  } catch (error) {
    console.error('Error starting chapter:', error);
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
    const latestChapter = progressData?.data?.find(chapter => chapter?.latest == true);
    if (latestChapter) {
      console.log('if',progressData);
      console.log("Latest Chapter Data:", latestChapter);
      setPopUpStatus(true);
      const completionPercent = (latestChapter.total_activity_completion / latestChapter.total_activity) * 100;
      const remainingTopics = latestChapter.total_activity - latestChapter.total_activity_completion;
      const remainingChapterName = latestChapter.chapter_name;
      setReamingTopics(remainingTopics);
      setReamingChapter(remainingChapterName);
      if(userData?.is_b2c == true && userData?.subscription_id && userData?.subscription_id != null) {
      if (completionPercent >= 50) {
      setPopUpStatus(false);
    } else {
      setPopUpStatus(true);
    }
  }
    }else {
      console.log('else',progressData);
      setPopUpStatus(false);
      setReamingTopics(0);
    }
  // }
}, [progressData]);

  return (
    <div className="progress-container">
      <h2 className="progresstitle">
        All Chapters ({progressData?.data?.length > 0 ? progressData?.data?.length : 0})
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
        {progressData && progressData.data ? (
          progressData.data.map((chapter, index) => {
            console.log("Chapter Data:", chapter);
            
            
            // const remainingTopics = chapter?.total_activity - chapter?.total_activity_completion;
            // {chapter?.latest == true && setReamingTopics(remainingTopics)}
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
                          {chapter.status == "completed" ? "Assigned" : "Ongoing"}
                        </div>
                      )
                    ) : (
                       chapter.status !== "upcoming" ? (
                        <div
                          className={
                            chapter.status == "completed"
                              ? "statusOngoingcompletedBtC"
                              : "statusOngoingcompletedBtC"
                          }
                        >
                          {chapter.status == "completed" ? "Active Chapter" : "Active Chapter"}
                        </div>
                      ): <div
                          className="b2cStartChapter"
                          onClick={e => {
                            e.stopPropagation();
                            
                            if (userData?.free == true && popUpStatus == true) {
                              setFreeTrialBtc2(true);
                            } else {
                              if(userData?.is_valid_plan == true){
                              setBtcPopupStartChapterDetails(chapter);
                              setBtcPopupStartChapter(true);
                              }else{
                                if(userData?.subscription_id == true){
                                   setIsSubscriptionEndedPopUp(true);
                                }else{
                                   setFreeTrialBtc2(true);
                                }
                               
                              }
                            }
                          }}
                        >
                          Start Chapter
                        </div>
                      // <div className="b2cStartChapter" onClick={(e) => {
                      //     e.stopPropagation();
                      //     // handleStartChapter(chapter);
                      //     {userData?.free == false ? setFreeTrialBtc2(true) : setBtcPopupStartChapterDetails(chapter);
                      //     setBtcPopupStartChapter(true);}
                          
                      //   }}>Start Chapter</div>
                      // <button className="b2cStartChapter">Start Chapter</button>
                    )}
                        {/* {userData?.is_b2b == true ? {chapter.status !== "upcoming" && (
                          <div
                            className={
                              chapter.status == "completed"
                                ? "statusOngoingcompleted"
                                : "statusOngoing"
                            }
                          >
                            {chapter.status == "completed"
                              ? "Assigned"
                              : "Ongoing"}
                          </div>
                        )} : <button
                            className="b2cStartChapter"
                          >
                            Start Chapter
                          </button>} */}
                        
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
                          width: `${progressPercentage}%`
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
        ) : (
          // <Loader />
          ""
        )}
{(btcpopupstartchapter == true && popUpStatus == false) && (
        <div className="popup-overlay">
            <div className="quiz-popup-box" style={{ maxWidth: "400px" }} ref={popupStartChapterRef}>
              <h3>Ready to try this chapter?</h3>
              <p style={{margin:'25px 0'}}>Make sure you&apos;ve learned it in school first before starting!</p>
              <div className="quiz-popup-btn">
                <button
                  className="cancel-btn" onClick={() => {
                    setBtcPopupStartChapter(false);}
                  }
                >
                  No, Not yet
                </button>
                <button
                  className="yes-btn" onClick={() => {
                    handleStartChapter(btcPopupStartChapterDetails);}
                  }
                >
                  Yes, Start Chapter
                </button>
              </div>
            </div>
          </div>

)}


{freeTrialBtc2 && (<div className="modal-overlay">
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
                style={{marginTop: "30px"}}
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
                <p style={{margin:'10px 0px'}}>Subscribe to unlock the full experience</p>
              </div>
              <div className="popup-footer">
                <button className="understood-btn" 
                // onClick={() =>{ setIsSubscriptionsPopup(true);setFreeTrialBtc2(false)}}
                 onClick={() => {
          // Find highest plan (assume yearly > half_yearly > quarterly)
          const plans = isSubscriptionsData?.data?.available_plans || [];
          let highestPlan = "yearly";
          if (plans.length) {
            const order = { yearly: 3, half_yearly: 2, quarterly: 1 };
            highestPlan = plans
              .slice()
              .sort((a, b) => (order[b.name] || 0) - (order[a.name] || 0))[0]?.name || "yearly";
          }
          setSelectedPlan(highestPlan);
          setIsSubscriptionsPopup(true);
          setFreeTrialBtc2(false);
        }}
                  >Subscribe Now</button>
              </div>
            </div>
          </div>
)}

{(btcpopupstartchapter == true && popUpStatus == true) && (
<div className="popup-overlay">
            <div className="quiz-popup-box" style={{ maxWidth: "400px" }} ref={popupStartChapterRef}>
              <h3>You still have {reamingTopics} quizzes pending for {reamingChapter}</h3>
              <p style={{margin:'25px 0'}}>Do you want to finish them now?</p>
              <div className="quiz-popup-btn">
                <button
                  className="cancel-btn" onClick={() => {
                    handleStartChapter(btcPopupStartChapterDetails);}
                  }
                >
                  Start New Chapter
                </button>
                <button
                  className="yes-btn" onClick={() => {
                    setBtcPopupStartChapter(false);}
                  }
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
                  onClick={() => {setIsSubscriptionEndedPopUp(false)}}
                >
                  <RxCross2 />
                </button>
              </div>
              <Image
                src={SubscriptionEnded}
                alt="PlantPopup"
                style={{marginTop: "30px"}}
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
                <p style={{margin:'10px 0px'}}>Subscribe to continue using AcadAlly.</p>
              </div>
              <div className="popup-footer">
                <button className="understood-btn" 
                // onClick={() => {setIsSubscriptionEndedPopUp(false);setIsSubscriptionsPopup(true)}}
                 onClick={() => {
          // Find highest plan (assume yearly > half_yearly > quarterly)
          const plans = isSubscriptionsData?.data?.available_plans || [];
          let highestPlan = "yearly";
          if (plans.length) {
            const order = { yearly: 3, half_yearly: 2, quarterly: 1 };
            highestPlan = plans
              .slice()
              .sort((a, b) => (order[b.name] || 0) - (order[a.name] || 0))[0]?.name || "yearly";
          }
          setSelectedPlan(highestPlan);
          setIsSubscriptionsPopup(true);
          setIsSubscriptionEndedPopUp(false);
        }}
                  >Subscribe Now</button>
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

{subscribeSuccessfulPopup && planData && (
<SubscriptionSuccessPopup
  open={subscribeSuccessfulPopup}
  onClose={() => setSubscribeSuccessfulPopup(false)}
  plan={planData} // pass the plan object for the bought plan
  type="buy"
/>
)}
      </div>
      {isLoader ? <Loader /> : ""}
    </div>
  );
};
export default Progress;
