"use client";
import "../../../../public/style/student.css";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import SubscriptionPopup from "../../components/studentcomponent/modal/SubscriptionPopup";
import { useRouter } from "next/navigation";
import Loader from "../../components/studentcomponent/Loader";
import { RxCross2 } from "react-icons/rx";
import TopSvg from "../../../../public/images/studentimg/top-svg.svg";
import BtmSvg from "../../../../public/images/studentimg/btm-svg.svg";
import Quiz from "../../../../public/images/studentimg/Quiz.svg";
import TreeIcon from "../../../../public/images/studentimg/TreeIcon.svg";
import MagicLamp from "../../../../public/images/studentimg/MagicLamp.svg";
import Readiness from "../../../../public/images/studentimg/Readiness.svg";
import Quest from "../../../../public/images/studentimg/Quest.svg";
import Milestone from "../../../../public/images/studentimg/Milestone.svg";
import Sapling from "../../../../public/images/studentimg/Sapling.svg";
import Plant from "../../../../public/images/studentimg/Plant.svg";
import Master from "../../../../public/images/studentimg/Master.svg";
import Tree from "../../../../public/images/studentimg/Tree.svg";
import SaplingPopup from "../../../../public/images/studentimg/SaplingPopup.svg";
import PlantPopup from "../../../../public/images/studentimg/PlantPopup.svg";
import TreePopup from "../../../../public/images/studentimg/TreePopup.svg";
import MasterPopup from "../../../../public/images/studentimg/MasterPopup.svg";
import BoosterPopup from "../../../../public/images/studentimg/BoosterPopup.svg";
import FreeTrialHomebanner from "../../../../public/images/studentimg/FreeTrialHomebanner.svg";
import axiosInstance from "../../auth";

import { useSubscriptionPayment } from "../../components/studentcomponent/studentapi/useSubscriptionPayment";
import ErrorPopup from "../../components/studentcomponent/modal/ErrorPopup";
import { reportIssueApi } from "../../components/studentcomponent/studentapi/reportIssueApi";
import moengage from "@moengage/web-sdk";


import SubscriptionSuccessPopup from "../../components/studentcomponent/modal/SubscriptionSuccessPopup";
import ChatBotOpen from "../../components/studentcomponent/modal/ChatBotOpen";
import ChatBotScreen from "../../components/studentcomponent/modal/ChatBotScreen";
import { getStudentAllyIcon } from '../../components/studentcomponent/studentapi/studentapis';
import AcadallyProPopup from "../../components/studentcomponent/modal/AcadallyProPopup";
import { useVasSubscriptionPay } from "../../components/studentcomponent/studentapi/useVasSubscriptionPay";
import ResourceSuccessPopupVas from "../../components/studentcomponent/modal/ResourceSuccessVas";
import UpgradePlanPopup from "../../components/studentcomponent/modal/UpgradeSubscriptionPopup";
import { useUpgradeSubscription } from "../../components/studentcomponent/studentapi/useUpgradeSubscription";
const MainContent = ({ courseId, studentId }) => {
  const [isLoader, setIsLoader] = useState(false);
  const router = useRouter();
  const [isSubscriptionsPopup, setIsSubscriptionsPopup] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("yearly");
  const [isSubscriptionsData, setIsSubscriptionsData] = useState([]);
  const [subscribeSuccessfulPopup, setSubscribeSuccessfulPopup] =
    useState(false);
  const [planData, setPlanData] = useState(null);
  const [trialCountdown, setTrialCountdown] = useState("");
  const [showCountdown, setShowCountdown] = useState(false);
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoaderApi, setIsLoaderApi] = useState(false);


  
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
                                  // setRecallResource((prev) => (prev === 1 ? 0 : 1));
                                  setResourceSuccessPopUp(false);
                                }, 1000);
                              },
                              onError: (msg, endpoint, param) => {
                                // showApiError(endpoint, msg, param);
                              },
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
        reviewChapterName: "001",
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

  const [showPopup, setShowPopup] = useState({
    readiness: false,
    quest: false,
    milestone: false,
    magicLamp: false,
    sapling: false,
    plant: false,
    tree: false,
    master: false,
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

  const handleChapterClick = async (chapter) => {
    setIsLoader(true);
    router.push(`/student/progress?courseid=${courseId}`);
  };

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

  const handleIconClick = (popupType) => {
    setShowPopup({ ...showPopup, [popupType]: true });
  };

  const handleClosePopup = (popupType, isCloseButton = false) => {
    let nextPopupType = null;

    // If the close (X) button is clicked, just close the popup without opening the next one
    if (isCloseButton) {
      setShowPopup((prevState) => ({
        ...prevState,
        [popupType]: false,
      }));
      return;
    }

    // Sequential flow for Readiness, Quest, Milestone, Booster
    if (popupType === "readiness") {
      nextPopupType = "quest";
    } else if (popupType === "quest") {
      nextPopupType = "magicLamp";
    } else if (popupType === "magicLamp") {
      nextPopupType = "milestone";
    } else if (popupType === "milestone") {
      nextPopupType = null;
    }

    // Sequential flow for Sapling, Plant, Tree
    if (popupType === "sapling") {
      nextPopupType = "plant";
    } else if (popupType === "plant") {
      nextPopupType = "tree";
    } else if (popupType === "tree") {
      nextPopupType = "master";
    } else if (popupType === "master") {
      nextPopupType = null; // Close all popups
    }

    setShowPopup((prevState) => ({
      readiness: false,
      quest: false,
      milestone: false,
      magicLamp: false,
      sapling: false,
      plant: false,
      tree: false,
      master: false,
      ...(nextPopupType ? { [nextPopupType]: true } : {}), // Open next popup if available
    }));
  };
  return (
    <div className="mainContent">
      {userData &&
        userData.is_b2c == true &&
        userData.free == true &&
        userData.subscription_id == null && (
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
                <p>{trialCountdown}</p>
                <button
                  className="cancel-btn"
                  style={{ fontSize: "12px", width: "120px" }}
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
                >
                  Subscribe Now
                </button>
              </div>
            </div>
          </div>
        )}

      <div
        className="sticky"
        style={{
          top:
            userData &&
            userData.is_b2c == true &&
            userData.free == true &&
            userData.subscription_id == null
              ? "120px"
              : undefined,
        }}
      >
        <div className="progress-head">
          <div className="progress-head-icon">
            <Image
              src={Quiz}
              alt="Readiness"
              className="progress-show"
              width={30}
              height={30}
            />
          </div>
          <div>
            <span>Know your Quizzes</span>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <p>
                Click on each icon to understand what they represent and how
                they help your learning journey.
              </p>
              {userData?.is_b2c == true && (
                <button
                  className="cancel-btn"
                  style={{
                    width: "145px",
                    fontSize: "12px",
                    padding: "8px 10px",
                  }}
                  onClick={() => handleChapterClick()}
                >
                  Start Chapter
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="std-progress">
        <div className="stage">
          <div className="stage-icon1">
            <span onClick={() => handleIconClick("readiness")}>
              <Image
                src={Readiness}
                alt="Readiness"
                className="progress-icon responsive-img2"
                width={70}
                height={70}
              />
            </span>
            <p>Readiness</p>
          </div>
          <Image
            src={TopSvg}
            alt="Top svg"
            className="progress-show responsive-svg"
          />
        </div>
        <div className="topic-name-container">
          <div className="topicline"></div>
          <div className="topic-name-box">Topic Name</div>
          <div className="topicline"></div>
        </div>
        <div className="stage">
          <div className="stage-icon2">
            <span onClick={() => handleIconClick("quest")}>
              <Image
                src={Quest}
                alt="Quest"
                className="progress-icon responsive-img2"
                width={70}
                height={70}
              />
            </span>
            <p>Quest</p>
          </div>
          <Image
            src={BtmSvg}
            alt="Bottom Svg"
            className="progress-show responsive-svg"
          />
          <div>
            <Image
              src={MagicLamp}
              alt="Magic Lamp"
              className="progress-icon responsive-img3"
              style={{
                position: "relative",
                left: "-35%",
                top: "-15px",
                cursor: "pointer",
              }}
              onClick={() => handleIconClick("magicLamp")}
              width={200}
              height={70}
            />
          </div>
        </div>
        <div className="topic-name-container">
          <div className="topicline"></div>
          <div className="topic-name-box">Milestone</div>
          <div className="topicline"></div>
        </div>
        <div className="stage">
          <div className="stage-icon1">
            <span onClick={() => handleIconClick("milestone")}>
              <Image
                src={Milestone}
                alt="Milestone"
                className="progress-icon responsive-img2"
                width={70}
                height={70}
              />
            </span>
            <p>Milestone</p>
          </div>
          <Image
            src={TopSvg}
            alt="Top svg"
            className="progress-show responsive-svg"
          />
        </div>
      </div>
      <div
        className="sticky"
        style={{
          top:
            userData &&
            userData.is_b2c == true &&
            userData.free == true &&
            userData.subscription_id == null
              ? "120px"
              : undefined,
        }}
      >
        <div className="progress-head">
          <div className="progress-head-icon">
            <Image
              src={TreeIcon}
              alt="Readiness"
              className="progress-show"
              width={30}
              height={30}
            />
          </div>
          <div>
            <span>Know your Progress</span>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <p>
                Click on each icon to understand these growth stages and what
                they represent in your learning journey.
              </p>
              {userData?.is_b2c == true && (
                <button
                  className="cancel-btn"
                  style={{
                    width: "145px",
                    fontSize: "12px",
                    padding: "8px 10px",
                  }}
                  onClick={() => handleChapterClick()}
                >
                  Start Chapter
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="std-progress">
        <div className="stage">
          <div className="stage-icon1">
            <span onClick={() => handleIconClick("sapling")}>
              <Image
                src={Sapling}
                alt="Sapling"
                className="progress-icon responsive-img2"
                width={70}
                height={70}
              />
            </span>
            <p>Beginner</p>
          </div>
          <Image
            src={TopSvg}
            alt="Top svg"
            className="progress-show responsive-svg"
          />
        </div>
        <div className="stage" style={{ top: "-40px" }}>
          <div className="stage-icon2">
            <span onClick={() => handleIconClick("plant")}>
              <Image
                src={Plant}
                alt="Plant"
                className="progress-icon responsive-img2"
                width={70}
                height={70}
              />
            </span>
            <p>Developing</p>
          </div>
          <Image
            src={BtmSvg}
            alt="Bottom Svg"
            className="progress-show responsive-svg"
          />
        </div>
        <div className="stage" style={{ top: "-100px" }}>
          <div className="stage-icon1">
            <span onClick={() => handleIconClick("tree")}>
              <Image
                src={Tree}
                alt="Tree"
                className="progress-icon responsive-img2"
                width={70}
                height={70}
              />
            </span>
            <p>Proficient</p>
          </div>
          <Image
            src={TopSvg}
            alt="Top svg"
            className="progress-show responsive-svg"
          />
        </div>
        <div className="stage" style={{ top: "-120px", left: "20px" }}>
          <div className="stage-icon2">
            <span onClick={() => handleIconClick("master")}>
              <Image
                src={Master}
                alt="Master"
                className="progress-icon responsive-img2"
                width={70}
                height={70}
              />
            </span>
            <p>Master</p>
          </div>
        </div>
      </div>

      {showErrorPopup && (
        <ErrorPopup
          message={errorMessage}
          onClose={() => setShowErrorPopup(false)}
          onReportIssue={handleReportIssue}
          loading={isLoaderApi}
        />
      )}

      {isSubscriptionsPopup && (
        <SubscriptionPopup
    //       open={isSubscriptionsPopup}
    //       onClose={() => setIsSubscriptionsPopup(false)}
    //       plansData={isSubscriptionsData.data}
    //       selectedPlan={selectedPlan}
    //       onSelectPlan={handlePlanSelect}
    //       // onPayNow={() => handlePayNow(selectedPlan, userData)}
    //       // onPayNow={(appliedCoupon) =>
    //       //   handlePayNow(selectedPlan, userData, appliedCoupon)
    //       // }
    //       onPayNow={(planId) => {
    //   console.log('Received planId in HomeAssignedChapter:', planId);
    //   console.log('Type of planId:', typeof planId);
    //   handlePayNow(planId);
    // }}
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

      {subscribeSuccessfulPopup && planData && (
        <SubscriptionSuccessPopup
          open={subscribeSuccessfulPopup}
          onClose={() => setSubscribeSuccessfulPopup(false)}
          plan={planData} // pass the plan object for the bought plan
          type="buy"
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

      <ChatBotScreen isOpen={aiOpen} onToggle={() => setAiOpen(!aiOpen)} chatIconUrl={chatIconUrl} onAllyIconUpdate={() => setAllyIconUpdateTrigger(prev => prev + 1)} setAcadAllyProPopup ={setAcadAllyProPopup} userData={userData} setIsSubscriptionsPopup={setIsSubscriptionsPopup} 
      setUpgradePlanPopup={setUpgradePlanPopup}
        />


<ResourceSuccessPopupVas
          isOpen={resourceSuccessPopUp}
  onClose={() => setResourceSuccessPopUp(false)}
        />


{upgradePlanPopup && (
        // <UpgradePlanPopup
        //   open={upgradePlanPopup}
        //   onClose={() => setUpgradePlanPopup(false)}
        //   plansData={isSubscriptionsData.data}
        //   selectedPlan={selectedPlan}
        //   onSelectPlan={handlePlanSelect}
        //   // onPayNow={handlePayNowUpgrade}
        //   // onPayNow={() => handlePayNowUpgrade(selectedPlan)}
        //   onPayNow={(appliedCoupon) =>
        //     handlePayNowUpgrade(selectedPlan, appliedCoupon)
        //   }

        //   formatDate={formatDate}
        //   calculateRemainingAmount={calculateRemainingAmount}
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


      {/* Popups Section */}
      {showPopup.readiness && (
        <ReadinessPopupBox handleClosePopup={handleClosePopup} />
      )}
      {showPopup.quest && <QuestPopupBox handleClosePopup={handleClosePopup} />}
      {showPopup.milestone && (
        <MilestonePopupBox
          handleClosePopup={handleClosePopup}
          userData={userData}
          handleChapterClick={handleChapterClick}
        />
      )}
      {showPopup.magicLamp && (
        <MagicLampPopupBox handleClosePopup={handleClosePopup} />
      )}
      {showPopup.sapling && (
        <SaplingPopupBox handleClosePopup={handleClosePopup} />
      )}
      {showPopup.plant && <PlantPopupBox handleClosePopup={handleClosePopup} />}
      {showPopup.tree && <TreePopupBox handleClosePopup={handleClosePopup} />}
      {showPopup.master && (
        <MasterPopupBox
          handleClosePopup={handleClosePopup}
          userData={userData}
          handleChapterClick={handleChapterClick}
        />
      )}
      {/* {isApiLoader || isLoader ? <Loader /> : ""} */}
      {isLoader || isApiLoader || isVasApiLoader ? <Loader /> : ""}
    </div>
  );
};
{
  /* Readiness Popup */
}
const ReadinessPopupBox = ({ handleClosePopup }) => (
  <div className="popup-overlay">
    <div className="popup-box">
      <div className="popup-header">
        <h2>Readiness</h2>
        <button
          className="close-btn"
          onClick={() => handleClosePopup("readiness", true)}
        >
          {" "}
          <RxCross2 />{" "}
        </button>
      </div>
      <div className="notassignedpopupimg">
        <Image
          src={Readiness}
          alt="ReadinessPopup"
          className="progress-popup-icon"
        />
      </div>
      <div className="popup-content">
        <p>
          A Readiness Quiz assesses what you already know before diving into a
          new chapter.
        </p>
        <p>Take this quiz before starting a chapter.</p>
      </div>
      <div className="popup-footer">
        <button
          onClick={() => handleClosePopup("readiness")}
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
  </div>
);

{
  /* Quest Popup */
}
const QuestPopupBox = ({ handleClosePopup }) => (
  <div className="popup-overlay">
    <div className="popup-box">
      <div className="popup-header">
        <h2>Quest</h2>
        <button
          className="close-btn"
          onClick={() => handleClosePopup("quest", true)}
        >
          {" "}
          <RxCross2 />{" "}
        </button>
      </div>
      <div className="notassignedpopupimg">
        <Image src={Quest} alt="QuestPopup" className="progress-popup-icon" />
      </div>
      <div className="popup-content">
        <p>A Quest assesses your understanding of a topic. </p>
        <p>Take this quiz when you have learnt the topic in class.</p>
      </div>
      <div className="popup-footer">
        <button
          onClick={() => handleClosePopup("quest")}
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
  </div>
);

{
  /* Milestone Popup */
}
const MilestonePopupBox = ({
  handleClosePopup,
  userData,
  handleChapterClick,
}) => (
  <div className="popup-overlay">
    <div className="popup-box">
      <div className="popup-header">
        <h2>Milestone</h2>
        <button
          className="close-btn"
          onClick={() => handleClosePopup("milestone", true)}
        >
          {" "}
          <RxCross2 />{" "}
        </button>
      </div>
      <div className="notassignedpopupimg">
        <Image
          src={Milestone}
          alt="MilestonePopup"
          className="progress-popup-icon"
        />
      </div>

      <div className="popup-content">
        <p>A milestone assesses your knowledge of a chapter. </p>
        <p>
          Take this quiz after finishing all the quests to see how much you’ve
          learned.
        </p>
      </div>
      <div className="popup-footer">
        <button
          onClick={() => {
            userData?.is_b2c == false
              ? handleClosePopup("milestone")
              : handleChapterClick();
          }}
          className="understood-btn"
        >
          {userData?.is_b2c == false ? "I Understand " : "Start Chapter"}
        </button>
        <div className="three-dots">
          <div className="dot"></div>
          <div className="dot middle"></div>
          <div className="dot"></div>
        </div>
      </div>
    </div>
  </div>
);

{
  /* Booster Popup */
}
const MagicLampPopupBox = ({ handleClosePopup }) => (
  <div className="popup-overlay">
    <div
      className="popup-box"
      style={{
        background:
          "linear-gradient(rgba(255, 255, 255, 0.2), rgba(20, 119, 248, 0.2)), rgba(255, 255, 255, 1)",
      }}
    >
      <div className="popup-header">
        <h2>Booster</h2>
        <button
          className="close-btn"
          onClick={() => handleClosePopup("magicLamp", true)}
        >
          {" "}
          <RxCross2 />{" "}
        </button>
      </div>
      <div className="dfa">
        <Image
          src={BoosterPopup}
          alt="BoosterPopup"
          className="progress-popup-icon"
          width={250}
        />
      </div>

      <div className="popup-content">
        <p> A Booster helps you grow in your understanding of a concept.</p>
        <p>Take this quiz to strengthen your learning.</p>
      </div>
      <div className="popup-footer">
        <button
          onClick={() => handleClosePopup("magicLamp")}
          className="understood-btn"
          style={{
            backgroundColor: "#1477F8",
            borderBottom: "4px solid #08479A",
          }}
        >
          I Understand
        </button>
        <div className="three-dots">
          <div className="dot" style={{ backgroundColor: "#1477F8" }}></div>
          <div
            className="dot middle"
            style={{ backgroundColor: "#08479A" }}
          ></div>
          <div className="dot" style={{ backgroundColor: "#1477F8" }}></div>
        </div>
      </div>
    </div>
  </div>
);

{
  /*  Sapling Popup  */
}
const SaplingPopupBox = ({ handleClosePopup }) => (
  <div className="popup-overlay">
    <div className="popup-box">
      <div className="popup-header">
        <h2>Beginner</h2>
        <button
          className="close-btn"
          onClick={() => handleClosePopup("sapling", true)}
        >
          {" "}
          <RxCross2 />{" "}
        </button>
      </div>
      <div className="notassignedpopupimg">
        <Image
          src={SaplingPopup}
          alt="SaplingPopup"
          className="progress-popup-icon"
        />
      </div>
      <div className="popup-content">
        <h3 style={{ color: "#5E5E5E", marginBottom: "12px" }}>
          You are a beginner!
        </h3>
        <p>
          {" "}
          You are starting to understand the concept. Keep learning and
          practicing, and you can become master in this concept.
        </p>
      </div>
      <div className="popup-footer">
        <button
          onClick={() => handleClosePopup("sapling")}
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
  </div>
);

{
  /* Developing Popup */
}
const PlantPopupBox = ({ handleClosePopup }) => (
  <div className="popup-overlay">
    <div className="popup-box">
      <div className="popup-header">
        <h2>Developing</h2>
        <button
          className="close-btn"
          onClick={() => handleClosePopup("plant", true)}
        >
          {" "}
          <RxCross2 />{" "}
        </button>
      </div>
      <div className="notassignedpopupimg">
        <Image
          src={PlantPopup}
          alt="PlantPopup"
          className="progress-popup-icon"
        />
      </div>

      <div className="popup-content">
        {/* <h3 style={{ color: "#5E5E5E", marginBottom: "12px" }}>
          You are developing!
        </h3> */}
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
  </div>
);

{
  /* Proficient Popup */
}
const TreePopupBox = ({ handleClosePopup }) => (
  <div className="popup-overlay">
    <div className="popup-box">
      <div className="popup-header">
        <h2>Proficient</h2>
        <button
          className="close-btn"
          onClick={() => handleClosePopup("tree", true)}
        >
          {" "}
          <RxCross2 />{" "}
        </button>
      </div>
      <div className="notassignedpopupimg">
        {" "}
        <Image
          src={TreePopup}
          alt="TreePopup"
          className="progress-popup-icon"
        />
      </div>
      <div className="popup-content">
        {/* <h3 style={{ color: "#5E5E5E", marginBottom: "12px" }}>
          You are Proficient!
        </h3> */}
        <p>
          A tree indicates you have a strong understanding of the sub-concept.
          You can easily apply your knowledge and skills effectively.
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
  </div>
);

{
  /* Proficient Popup */
}
const MasterPopupBox = ({ handleClosePopup, userData, handleChapterClick }) => (
  <div className="popup-overlay">
    <div className="popup-box">
      <div className="popup-header">
        <h2>Master</h2>
        <button
          className="close-btn"
          onClick={() => handleClosePopup("master", true)}
        >
          {" "}
          <RxCross2 />{" "}
        </button>
      </div>
      <div className="notassignedpopupimg">
        {" "}
        <Image
          src={MasterPopup}
          alt="Master Popup"
          className="progress-popup-icon"
        />
      </div>
      <div className="popup-content">
        {/* <h3 style={{ color: "#5E5E5E", marginBottom: "12px" }}>
          You are Proficient!
        </h3> */}
        <p>
          A Tree with Fruits indicates that you’ve mastered the concept and
          conquered both the basic and advanced level challenges.
        </p>
      </div>
      <div className="popup-footer">
        <button
          onClick={() => {
            userData?.is_b2c == false
              ? handleClosePopup("master")
              : handleChapterClick();
          }}
          className="understood-btn"
        >
          {userData?.is_b2c == false ? "I Understand " : "Start Chapter"}
        </button>
        <div className="three-dots">
          <div className="dot"></div>
          <div className="dot middle"></div>
          <div className="dot"></div>
        </div>
      </div>
    </div>
  </div>
);

export default MainContent;
