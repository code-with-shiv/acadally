"use client";
import "../../../../public/style/student.css";
import React, { useEffect, useState } from "react";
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
import ReadinessPopup from "../../../../public/images/studentimg/ReadinessPopup.svg";
import QuestPopup from "../../../../public/images/studentimg/QuestPopup.svg";
import MilestonePopup from "../../../../public/images/studentimg/MilestonePopup.svg";
import SaplingPopup from "../../../../public/images/studentimg/SaplingPopup.svg";
import PlantPopup from "../../../../public/images/studentimg/PlantPopup.svg";
import TreePopup from "../../../../public/images/studentimg/TreePopup.svg";
import MasterPopup from "../../../../public/images/studentimg/MasterPopup.svg";
import BoosterPopup from "../../../../public/images/studentimg/BoosterPopup.svg";
import FreeTrialHomebanner from "../../../../public/images/studentimg/FreeTrialHomebanner.svg";
import BestValue from "../../../../public/images/studentimg/bestValue_banner.svg";
import Originalpriceline from "../../../../public/images/studentimg/originalpriceline.svg";
import FreetrialOFF from "../../../../public/images/studentimg/freetrialOFF.svg";
import FreetrialON from "../../../../public/images/studentimg/freetrialON.svg";
import axiosInstance from "../../auth";
import SubscriptionSuccessPopup from "../../components/studentcomponent/modal/SubscriptionSuccessPopup";
const MainContent = ({ courseId }) => {
  console.log("courseId878787", courseId);
  const [isLoader, setIsLoader] = useState(false);
  const router = useRouter();
  const [userData, setUserData] = useState([]);
  const [isSubscriptionsPopup, setIsSubscriptionsPopup] = useState(false);
  const [reCallUserData, setReCallUserData] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState("yearly");
  const [isSubscriptionsData, setIsSubscriptionsData] = useState([]);
  const [subscribeSuccessfulPopup, setSubscribeSuccessfulPopup] = useState(false);
    const [planData, setPlanData] = useState(null);
  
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
    const getUserData = () => {
      try {
        const storedData = localStorage.getItem("userData");
        if (storedData) {
          const parsedData = JSON.parse(storedData);

          // parsedData.start_on = Math.floor(Date.now() / 1000) - (14 * 24 * 60 * 60) - 1;
          setUserData(parsedData);
        }
      } catch (error) {
        console.error("Error loading user data:", error);
      }
    };

    getUserData();
  }, [reCallUserData]);
  console.log("userData", userData);

  const handleChapterClick = async (chapter) => {
    setIsLoader(true);
    router.push(`/student/progress?courseid=${courseId}`);
  };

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
  //           const {
  //             razorpay_payment_id,
  //             razorpay_signature,
  //             razorpay_subscription_id,
  //           } = paymentResponse;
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
  //               alert("Payment successful and details stored!");
  //             } else {
  //               alert("Payment received, but failed to store payment details.");
  //             }

  //             // Call checkSubscriptionStatus after 2 seconds
  //             setTimeout(async () => {
  //               const statusData = await checkSubscriptionStatus(
  //                 razorpay_subscription_id
  //               );
  //               console.log("Subscription Status after 2s:", statusData);
  //               // Optionally, handle statusData here (show alert, update UI, etc.)

  //               setIsLoader(true);
  //               try {
  //                 const response = await axiosInstance.get(
  //                   "/studentapis/fetch_user_detail"
  //                 );
  //                 if (response.data.status == "SUCCESS") {
  //                   localStorage.setItem(
  //                     "userData",
  //                     JSON.stringify(response.data.data)
  //                   );
  //                   setReCallUserData((prev) => (prev === 1 ? 0 : 1));
  //                   // Optionally: setUserData(response.data.data);
  //                 } else {
  //                   // Optionally handle error
  //                 }
  //               } catch (err) {
  //                 console.error("Error fetching user details:", err);
  //               } finally {
  //                 setIsLoader(false);
  //               }
  //             }, 2000);
  //             // Optionally, check subscription status here if needed
  //             // const statusData = await checkSubscriptionStatus(razorpay_subscription_id);
  //           } else {
  //             alert("Payment was not successful.");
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
                {/* <p>14 days left</p> */}
                <button
                  className="cancel-btn"
                  style={{ fontSize: "12px", width: "120px" }}
                  // onClick={() => setIsSubscriptionsPopup(true)}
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
      <div className="sticky">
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

      {/* {isSubscriptionsPopup &&
        isSubscriptionsData &&
        isSubscriptionsData.data &&
        isSubscriptionsData.data.available_plans && (
          <div className="popup-overlay">
            <div
              className="quiz-popup-box"
              style={{ minWidth: "500px", maxHeight: "95vh" }}
            >
              <div
                className="popup-header"
                style={{ justifyContent: "flex-start" }}
              >
                <h2>Subscriptions</h2>
                <button
                  className="close-btn"
                  onClick={() => setIsSubscriptionsPopup(false)}
                >
                  <RxCross2 />
                </button>
              </div>
              <div className="subscription-content">
                <div className="early-bird-offer">
                  <p>
                    Upto <span className="discount-text">60% off</span> on Early
                    Bird Offers!
                  </p>
                </div>
                {isSubscriptionsPopup &&
                  isSubscriptionsData &&
                  isSubscriptionsData.data &&
                  isSubscriptionsData.data.available_plans && (
                    <div className="popup-overlay">
                      <div
                        className="quiz-popup-box"
                        style={{ minWidth: "500px", maxHeight: "95vh" }}
                      >
                        <div
                          className="popup-header"
                          style={{ justifyContent: "flex-start" }}
                        >
                          <h2>Subscriptions</h2>
                          <button
                            className="close-btn"
                            onClick={() => setIsSubscriptionsPopup(false)}
                          >
                            <RxCross2 />
                          </button>
                        </div>
                        <div className="subscription-content">
                          <div className="early-bird-offer">
                            <p>
                              Upto{" "}
                              <span className="discount-text">60% off</span> on
                              Early Bird Offers!
                            </p>
                          </div>
                          {isSubscriptionsData?.data?.available_plans
                            .slice() // Make a copy to avoid mutating original
                            .sort((a, b) => {
                              const order = {
                                yearly: 1,
                                half_yearly: 2,
                                quarterly: 3,
                              };
                              return (
                                (order[a.name] || 99) - (order[b.name] || 99)
                              );
                            })
                            .map((plan) => (
                              <div
                                key={plan.name}
                                className={`subscription-card ${plan.name.replace(
                                  "_",
                                  "-"
                                )}-card ${
                                  selectedPlan === plan.name ? "active" : ""
                                }`}
                                onClick={() => handlePlanSelect(plan.name)}
                              >
                                <div className="subscription-card-left">
                                  <h3>{plan.title}</h3>
                                  <p className="duration">
                                    {plan.config.duration_months} Months
                                  </p>
                                  <p className="savings">
                                    You save{" "}
                                    <span className="percentage">
                                      ₹
                                      {plan.config.original_price -
                                        plan.config.discounted_price}{" "}
                                      (
                                      {Math.round(
                                        ((plan.config.original_price -
                                          plan.config.discounted_price) /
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
                                      <Image
                                        src={BestValue}
                                        alt="Best Value"
                                        width={120}
                                        height={70}
                                      />
                                    </div>
                                  )}
                                  <div className="pricing-box">
                                    <div className="original-price-container">
                                      <span className="original-price">
                                        ₹
                                        {plan.config.original_price.toLocaleString()}
                                      </span>
                                      <Image
                                        src={Originalpriceline}
                                        alt="strikethrough"
                                        width={60}
                                        height={8}
                                        className="price-strikethrough-img"
                                      />
                                    </div>
                                    <div className="price-current-container">
                                      <div className="current-price">
                                        ₹
                                        {plan.config.discounted_price.toLocaleString()}
                                      </div>
                                      <div className="per-month">
                                        ₹{plan.per_month} / month
                                      </div>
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
                                  const selected =
                                    isSubscriptionsData?.data?.available_plans.find(
                                      (p) => p.name === selectedPlan
                                    );
                                  return selected
                                    ? selected.config.discounted_price.toLocaleString()
                                    : "";
                                })()}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="popup-footer">
                          <button
                            className="understood-btn"
                            onClick={handlePayNow}
                          >
                            Pay Now
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                <div className="total-section">
                  <div className="total-line">
                    <span>Total (incl. taxes)</span>
                    <span className="total-amount">
                      ₹
                      {(() => {
                        const selected =
                          isSubscriptionsData?.data?.available_plans.find(
                            (p) => p.name === selectedPlan
                          );
                        return selected
                          ? selected.config.discounted_price.toLocaleString()
                          : "";
                      })()}
                    </span>
                  </div>
                </div>
              </div>
              <div className="popup-footer">
                <button className="understood-btn" onClick={handlePayNow}>
                  Pay Now
                </button>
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
      {isLoader ? <Loader /> : ""}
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
