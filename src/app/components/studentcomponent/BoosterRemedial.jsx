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
import BoosterRaiseTicketIcon from "../../../../public/images/studentimg/BoosterRaiseTicketIcon.svg";
import Resourcebox from "../../../../public/images/studentimg/resourcebox.svg";
import opacitytree1 from "../../../../public/images/studentimg/opacitytree1.svg";
import opacitytree2 from "../../../../public/images/studentimg/opacitytree2.svg";
import opacitytree3 from "../../../../public/images/studentimg/opacitytree3.svg";
import LoaderPaa from "../../components/studentcomponent/LoaderPaa";
import { RxCross2 } from "react-icons/rx";
import GiniPopupBG from "../../../../public/images/studentimg/GiniPopupBG.png";
import { version } from "os";
import { FiArrowLeft } from "react-icons/fi";

import BoosterPopupVideo from "../../../../public/images/studentimg/boosterpopupvideo.svg";
import BoosterPopupFlashcard from "../../../../public/images/studentimg/boosterpopupflashcard.svg";
import SaplingPopup from "../../../../public/images/studentimg/SaplingPopup.svg";

import PlantPopup from "../../../../public/images/studentimg/PlantPopup.svg";
import TreePopup from "../../../../public/images/studentimg/TreePopup.svg";

import MasterPopup from "../../../../public/images/studentimg/MasterPopup.svg";

import lucircle from "../../../../public/images/studentimg/lucircle.svg";
import axiosInstance from "../../auth";
import BestValue from "../../../../public/images/studentimg/bestValue_banner.svg";
import Originalpriceline from "../../../../public/images/studentimg/originalpriceline.svg";
import FreetrialOFF from "../../../../public/images/studentimg/freetrialOFF.svg";
import FreetrialON from "../../../../public/images/studentimg/freetrialON.svg";
import SubscriptionEnded from "../../../../public/images/studentimg/subscriptionEnded.svg";
import SubscriptionSuccessPopup from "../../components/studentcomponent/modal/SubscriptionSuccessPopup";

import { useSubscriptionPayment } from "../../components/studentcomponent/studentapi/useSubscriptionPayment";
// Component for rendering the question and handling quiz logic
const BoosterRemedial = ({ homeId, resourceValue, pageStatus,showStaticpopup }) => {
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [showSubmitPopup, setShowSubmitPopup] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [showVideoPopup, setShowVideoPopup] = useState(false);
  const [showReportPopup, setShowReportPopup] = useState(false);
  const [isLoader, setIsloader] = useState(true);
  const [paaData, setPaaData] = useState([]);
  const [progressPercentage, setProgressPercentage] = useState(0);
  const [progressLevel, setProgressLevel] = useState(0);
  const [infoCoin, setInfoCoin] = useState(false);
  const [borderCardLu, setBorderCardShowLu] = useState("");
  const [advancedChallenges, setAdvancedChallenges] = useState(false);
  const [boosterVideocardpopup, setboosterVideocardpopup] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0); // Default to 24 hours in seconds
  const[isSubscriptionEndedPopUp,setIsSubscriptionEndedPopUp] = useState(false);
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
const [selectedPlan, setSelectedPlan] = useState('yearly');
const [isSubscriptionsData,setIsSubscriptionsData] = useState([]);
const [subscribeSuccessfulPopup, setSubscribeSuccessfulPopup] = useState(false);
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
    
  // setIsloader(true);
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
  //         setIsloader(false);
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
  //     setIsloader(false);
  //   }
  // };


//   const handlePayNow = async () => {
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
//                   setIsloader(false);
//                 }
//               }, 2000);
//             } else {
//               // Payment received, but failed to store payment details
//               setIsloader(false);
//             }
//           } else {
//             // Payment was not successful
//             setIsloader(false);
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
//       setIsloader(false);
//     }
//   } catch (error) {
//     console.error(error);
//     setIsloader(false);
//   }
// };

  useEffect(() => {
    showStaticpopup == 1 ? setAdvancedChallenges(true) : setAdvancedChallenges(false);
  }, [showStaticpopup]);


  
  useEffect(() => {
    const getUserData = () => {
      setIsloader(true);
      try {
        const storedData = localStorage.getItem('userData');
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
      }finally{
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

  // const handleTooltipClick = (id, event) => {
  //   event.stopPropagation();
  //   setActiveTooltip(activeTooltip === id ? null : id);
  // };

  const handleTooltipClick = (luId, parentIndex, itemIndex, event) => {
    event.stopPropagation();
    const uniqueId = `${luId}_${parentIndex}_${itemIndex}`; // Create unique ID combining lu_id and indexes
    setActiveTooltip(activeTooltip == uniqueId ? null : uniqueId);
  };

  // Update useEffect for click outside
  // useEffect(() => {
  //   function handleClickOutside(event) {
  //     if (
  //       tooltipRef.current &&
  //       !tooltipRef.current.contains(event.target) &&
  //       iconRef.current &&
  //       !iconRef.current.contains(event.target)
  //     ) {
  //       setActiveTooltip(null);
  //     }
  //   }
  //   if (activeTooltip !== null) {
  //     document.addEventListener("mousedown", handleClickOutside);
  //   }
  //   return () => {
  //     document.removeEventListener("mousedown", handleClickOutside);
  //   };
  // }, [activeTooltip]);

  useEffect(() => {
    function handleClickOutside(event) {
      // Check if click was outside any tooltip or icon
      const clickedOutsideBoth = Object.values(tooltipRefs.current).every(tooltip =>
        !tooltip || !tooltip.contains(event.target)
      ) && Object.values(iconRefs.current).every(icon =>
        !icon || !icon.contains(event.target)
      );
      if (clickedOutsideBoth && activeTooltip !== null) {
        setActiveTooltip(null);
      }
    }
    if (activeTooltip !== null) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [activeTooltip]);
  
  const handleBoostClick = async () => {
    

  try {
  const response = await axiosInstance.get('/studentapis/fetch_user_detail');
  if (response.data.status === "SUCCESS") {
    const user = response.data.data;
    // Store in localStorage if needed
    localStorage.setItem('userData', JSON.stringify(user));
    setUserData(user);

    if (
      user?.is_b2c === false ||
      (user?.is_valid_plan === true && user?.is_b2c === true)
    ) {
      setIsloader(true);
    router.push(`/student/boosterquiz?home=${homeId}&start=1&resourceValue=${resourceValue}&pagestatus=${pageStatus}`);
    } else {
      if(user?.subscription_id == null){
        setFreeTrialBtcNew1(true);
      }else{
        // setFreeTrialBtcNew(true);
        setIsSubscriptionEndedPopUp(true);
      }
    }
  }
} catch (err) {
  console.error("Error fetching user details:", err);
}


    // if(userData.is_b2c == false || (userData.is_valid_plan == true && userData.is_b2c == true)){
    //   setIsloader(true);
    // router.push(`/student/boosterquiz?home=${homeId}&start=1&resourceValue=${resourceValue}&pagestatus=${pageStatus}`); // Update with your desired route
    // }else{
    //   if(userData.subscription_id == null){
    //     setFreeTrialBtcNew1(true);
    //   }else{
    //     // setFreeTrialBtcNew(true);
    //     setIsSubscriptionEndedPopUp(true);
    //   }
    // }
  };

  const handleBoostClickpopup = async () => {


    try {
  const response = await axiosInstance.get('/studentapis/fetch_user_detail');
  if (response.data.status === "SUCCESS") {
    const user = response.data.data;
    // Store in localStorage if needed
    localStorage.setItem('userData', JSON.stringify(user));
    setUserData(user);

    if (
      user?.is_b2c === false ||
      (user?.is_valid_plan === true && user?.is_b2c === true)
    ) {
      setInfoCoin(true);
    } else {
      if(user?.subscription_id == null){
        setFreeTrialBtcNew1(true);
      }else{
        // setFreeTrialBtcNew(true);
        setIsSubscriptionEndedPopUp(true);
      }
    }
  }
} catch (err) {
  console.error("Error fetching user details:", err);
}


    // if(userData.is_b2c == false || (userData.is_valid_plan == true && userData.is_b2c == true)){
    // setInfoCoin(true);
    // }else{
    //   if(userData.subscription_id == null){
    //     setFreeTrialBtcNew1(true);
    //   }else{
    //     // setFreeTrialBtcNew(true);
    //     setIsSubscriptionEndedPopUp(true);
    //   }
    // }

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
        console.log("parsedPaa", parsedPaa);
        if (parsedPaa?.status == "Success") {
          const currentTime = Math.floor(Date.now() / 1000); // Current time in epoch
          const targetTime = parsedPaa?.data?.lu_time?.time + 24 * 60 * 60; 
          const timeDifference = targetTime - currentTime;
          setTimeLeft(timeDifference); // Set the time left in seconds
          setPaaData(parsedPaa);
          const progress =
            (parsedPaa?.data?.topic_bar?.topic_percentage / 100) * 100;
          setProgressPercentage(progress);
          setProgressLevel(parsedPaa?.data?.topic_bar?.label);
        }
        setIsloader(false);
      } catch (error) {
        setIsloader(false);
        console.error("Error parsing paa:", error);
      } finally {
      }
    }
  }, []);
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
      router.push(
        `/student/resourcelist?courseid=${paaData?.data?.course_id}&chapterid=${paaData?.data?.chapter_id}&sectionid=${paaData?.data?.section_id}&topicid=${paaData?.data?.topic_id}&topicname=${paaData?.data?.topic_name}&home=${homeId}&resourceValue=${resourceValue}&pagestatus=${pageStatus}&chaptername=${paaData?.data?.chapter_name}&subjectname=${paaData?.data?.subject_name}&schoolid=${paaData?.data?.school_id}`
      );
    } else {
      router.push(`/student/`);
    }
  };

  const handletopicressourcesback = () => {
    setIsloader(true);
    router.push(
      `/student/resourcelist?courseid=${paaData?.data?.course_id}&chapterid=${paaData?.data?.chapter_id}&sectionid=${paaData?.data?.section_id}&topicid=${paaData?.data?.topic_id}&topicname=${paaData?.data?.topic_name}&home=${homeId}&resourceValue=${resourceValue}&chaptername=${paaData?.data?.chapter_name}&subjectname=${paaData?.data?.subject_name}&schoolid=${paaData?.data?.school_id}&pagestatus=booster`
    );
  };

  const handleReview = () => {
    setIsloader(true);
    router.push(
      `/student/boosterreview?booster_key=${paaData?.data?.booster_key}&chapterid=${paaData?.data?.chapter_id}&sectionid=${paaData?.data?.section_id}&courseid=${paaData?.data?.course_id}&topicid=${paaData?.data?.topic_id}&version=${paaData?.data?.version}&home=${homeId}&start=1&resourceValue=${resourceValue}&pagestatus=${pageStatus}`
    );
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
  // "v2-booster-container"

  // useEffect(() => {
  //   if (timeLeft <= 0) return;
  //   const timerId = setInterval(() => {
  //     setTimeLeft((prev) => prev - 1);
  //     console.log("testdd");
  //   }, 1000);
  //   return () => clearInterval(timerId);
  // }, [timeLeft]);
  useEffect(() => {
    // Clear timer if timeLeft is 0 or less
    if (timeLeft <= 0) {
      setInfoCoin(false); // Close timer popup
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
              const response = await axiosInstance.post("/test_generator/start_paa", {
                section_id: paaData?.data?.section_id,
                course_id: paaData?.data?.course_id,
                chapter_id: paaData?.data?.chapter_id,
                topic_id: paaData?.data?.topic_id,
                lu_ids: paaData?.data?.lu_list,
                subject_name: paaData?.data?.subject_name,
                chapter_name: paaData?.data?.chapter_name,
                topic_name: paaData?.data?.topic_name,
              });
  
              if (response.data?.status === "Success") {
                localStorage.removeItem("paa");
                localStorage.setItem("paa", JSON.stringify(response.data));
                console.log(response);
                const currentTime = Math.floor(Date.now() / 1000);
                const targetTime = response.data?.data?.lu_time?.time + 24 * 60 * 60;
                const timeDifference = targetTime - currentTime;
                // setTimeLeft(timeDifference); // Set actual time difference
                setPaaData(response.data);
                const progress = (response.data?.data?.topic_bar?.topic_percentage / 100) * 100;
                setProgressPercentage(progress);
                setProgressLevel(response.data?.data?.topic_bar?.label);
                setInfoCoin(false); // Close timer popup after successful API call
              }
            } catch (error) {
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
  }, [timeLeft, paaData?.data]); // Added paaData as dependency

//   useEffect(() => {
//     if (timeLeft <= 0) return;
  
//     const timerId = setInterval(() => {
//       setTimeLeft((prev) => {
//         const newTime = prev - 1;
//         if (newTime === 0) {
//           // Call API when timer hits 0
//           const callBoosterAPI = async () => {
//             try {
//               const response = await axiosInstance.post("/test_generator/start_paa", {
//                 section_id: paaData?.data?.section_id,
//                 course_id: paaData?.data?.course_id,
//                 chapter_id: paaData?.data?.chapter_id,
//                 topic_id: paaData?.data?.topic_id,
//                 lu_ids: paaData?.data?.lu_list,
//                 subject_name: paaData?.data?.subject_name,
//                 chapter_name: paaData?.data?.chapter_name,
//                 topic_name: paaData?.data?.topic_name,
//               }
//             );
//               // if (response.data.status == "Success") {
                

// console.log('responseddddddddd',response);
//                 if (response.data?.status == "Success") {
//                   localStorage.removeItem("paa");
//                 localStorage.setItem("paa", JSON.stringify(response.data));
//                   const currentTime = Math.floor(Date.now() / 1000); // Current time in epoch
//                   const targetTime = response.data?.data?.lu_time?.time + 24 * 60 * 60; 
//                   const timeDifference = targetTime - currentTime;
//                   setTimeLeft(10); // Set the time left in seconds
                 
//                   setPaaData(response.data);
//                   const progress =
//                     (response.data?.data?.topic_bar?.topic_percentage / 100) * 100;
//                   setProgressPercentage(progress);
//                   setProgressLevel(response.data?.data?.topic_bar?.label);
//                 }

//                 // router.push(`/student/booster?&home=${homeId}`);
//                 // setIsloader(false);
//               // }
//             } catch (error) {
//               // setIsloader(false);
//               console.error("Error starting PAA test:", error);
//             }

//           };
  
//           callBoosterAPI();
//         }
//         return newTime;
//       });
//     }, 1000);
  
//     return () => clearInterval(timerId);
//   }, [timeLeft]); // Add dependencies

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

      <div className="progressCard">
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

              {/* {paaData?.data?.review && ( */}
              {/* <span
                onClick={() => handletopicressourcesback()}
                style={{ cursor: "pointer" }}
              >
                <Image src={Resourcebox} alt="plant" width={25} height={25} />
              </span> */}
              {/* )} */}
            </div>
          </div>
        </div>

        <div
          className="booster-flowerplant-box"
          style={{ cursor: "pointer" , top:'5px'}}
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
          {/* paaData?.data?.booster_key? */}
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
                      ${
                        group?.enable == false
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
                                  // <div>
                                  //   <Image
                                  //     src={lucircle}
                                  //     width={30}
                                  //     height={30}
                                  //   />
                                  // </div>
                                  <div className="locktooltip-container-click">
                                    <div
                                      // ref={iconRef}
                                      // onClick={(e) => handleTooltipClick(group.lu_id, e)}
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

                        <div>
                          {group?.enable == false && (
                            <Image src={LockedPaa} width={30} height={30} />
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
                              />
                            </div>
                            <div
                              // ${item?.enable ? "" : "bggrey"}
                              className={`${
                                {
                                  0: "booster-feedback-topcard3 ",
                                  1: "booster-feedback-topcard4 ",
                                  2: "booster-feedback-topcard5 ",
                                }[itemIndex] || ""
                              } ${
                                item?.enable == false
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
                                            // <div>
                                            //   <Image
                                            //     src={lucircle}
                                            //     width={30}
                                            //     height={30}
                                            //   />
                                            // </div>
                                            <div className="locktooltip-container-click">
                                              <div
                                                // ref={iconRef}
                                                // onClick={(e) => handleTooltipClick(item.lu_id, e)}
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
                                  <div>
                                    {/* Resourcebox
                              LockedPaa */}
                                    {item?.enable == false && (
                                      <Image
                                        src={LockedPaa}
                                        width={30}
                                        height={30}
                                      />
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
                              />
                            </div>
                            <div
                              // ${item?.enable ? "" : "bggrey"}
                              className={`booster-feedback-topcard3
                                ${
                                  item?.enable == false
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
                                {/* {item?.tag ? (
                                  <button
                                    className={
                                      item?.tag == "Proficient"
                                        ? "proficient"
                                        : item?.tag == "Need Practice"
                                        ? "needspractice"
                                        : ""
                                    }
                                  >
                                    {item?.tag}
                                  </button>
                                ) : null} */}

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
                                            // <div>
                                            //   <Image
                                            //     src={lucircle}
                                            //     width={30}
                                            //     height={30}
                                            //   />
                                            // </div>
                                            <div className="locktooltip-container-click">
                                              <div
                                                // ref={iconRef}
                                                // onClick={(e) => handleTooltipClick(item.lu_id, e)}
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

                                  <div>
                                    {/* Resourcebox
LockedPaa */}
                                    {item?.enable == false && (
                                      <Image
                                        src={LockedPaa}
                                        width={30}
                                        height={30}
                                      />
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
                                      />
                                    </div>

                                    <div
                                      // ${itemchild?.enable ? "" : "bggrey"}
                                      className={`${
                                        {
                                          0: "booster-feedback-topcard4 ",
                                          1: "booster-feedback-topcard5 ",
                                          2: "booster-feedback-topcard6 ",
                                        }[itemIndexchild] || ""
                                      } ${
                                        itemchild?.enable == false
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
                                        {/* {itemchild?.tag ? (
                                          <button
                                            className={
                                              itemchild?.tag == "Proficient"
                                                ? "proficient"
                                                : itemchild?.tag ==
                                                  "Need Practice"
                                                ? "needspractice"
                                                : ""
                                            }
                                          >
                                            {itemchild?.tag}
                                          </button>
                                        ) : null} */}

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
                                                    // <div>
                                                    //   <Image
                                                    //     src={lucircle}
                                                    //     width={30}
                                                    //     height={30}
                                                    //   />
                                                    // </div>
                                                    <div className="locktooltip-container-click">
                                                      <div
                                                        // ref={iconRef}
                                                        // onClick={(e) => handleTooltipClick(itemchild.lu_id, e)}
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

                                          <div>
                                            {/* Resourcebox
LockedPaa */}
                                            {itemchild?.enable == false && (
                                              <Image
                                                src={LockedPaa}
                                                width={30}
                                                height={30}
                                              />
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
                                      />
                                    </div>
                                    <div
                                      //  ${                                   itemchild?.enable ? "" : "bggrey"
                                      //  }
                                      className={`booster-feedback-topcard4
                                        ${
                                          itemchild?.enable == false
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
                                        {/* {itemchild?.tag ? (
                                          <button
                                            className={
                                              itemchild?.tag == "Proficient"
                                                ? "proficient"
                                                : itemchild?.tag ==
                                                  "Need Practice"
                                                ? "needspractice"
                                                : ""
                                            }
                                          >
                                            {itemchild?.tag}
                                          </button>
                                        ) : null} */}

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
                                                    // <div>
                                                    //   <Image
                                                    //     src={lucircle}
                                                    //     width={30}
                                                    //     height={30}
                                                    //   />
                                                    // </div>
                                                    <div className="locktooltip-container-click">
                                                      <div
                                                        // ref={iconRef}
                                                        // onClick={(e) => handleTooltipClick(itemchild.lu_id, e)}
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

                                          <div>
                                            {/* Resourcebox
LockedPaa */}
                                            {itemchild?.enable == false && (
                                              <Image
                                                src={LockedPaa}
                                                width={30}
                                                height={30}
                                              />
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
                                              />
                                            </div>

                                            <div
                                              // ${sub?.enable ? "" : "bggrey"}
                                              className={`${
                                                {
                                                  0: "booster-feedback-topcard5 ",
                                                  1: "booster-feedback-topcard6 ",
                                                  2: "booster-feedback-topcard7 ",
                                                }[itemsub] || ""
                                              }${
                                                sub?.enable == false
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
                                                {/* {sub?.tag ? (
                                                  <button
                                                    className={
                                                      sub?.tag == "Proficient"
                                                        ? "proficient"
                                                        : sub?.tag ==
                                                          "Need Practice"
                                                        ? "needspractice"
                                                        : ""
                                                    }
                                                  >
                                                    {sub?.tag}
                                                  </button>
                                                ) : null}
                                                 */}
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
                                                            // <div>
                                                            //   <Image
                                                            //     src={lucircle}
                                                            //     width={30}
                                                            //     height={30}
                                                            //   />
                                                            // </div>
                                                            <div className="locktooltip-container-click">
                                                              <div
                                                                // ref={iconRef}
                                                                // onClick={(e) => handleTooltipClick(sub.lu_id, e)}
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

                                                  <div>
                                                    {/* Resourcebox
LockedPaa */}
                                                    {sub?.enable == false && (
                                                      <Image
                                                        src={LockedPaa}
                                                        width={30}
                                                        height={30}
                                                      />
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
                                              />
                                            </div>
                                            <div
                                              //  ${
                                              //   sub?.enable ? "" : "bggrey"
                                              // }
                                              className={`booster-feedback-topcard5  
                                                ${
                                                  sub?.enable == false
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
                                                {/* {sub?.tag ? (
                                                  <button
                                                    className={
                                                      sub?.tag == "Proficient"
                                                        ? "proficient"
                                                        : sub?.tag ==
                                                          "Need Practice"
                                                        ? "needspractice"
                                                        : ""
                                                    }
                                                  >
                                                    {sub?.tag}
                                                  </button>
                                                ) : null} */}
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
                                                            // <div>
                                                            //   <Image
                                                            //     src={lucircle}
                                                            //     width={30}
                                                            //     height={30}
                                                            //   />
                                                            // </div>
                                                            <div className="locktooltip-container-click">
                                                              <div
                                                                // ref={iconRef}
                                                                // onClick={(e) => handleTooltipClick(sub.lu_id, e)}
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

                                                  <div>
                                                    {/* Resourcebox
LockedPaa */}
                                                    {sub?.enable == false && (
                                                      <Image
                                                        src={LockedPaa}
                                                        width={30}
                                                        height={30}
                                                      />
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
              {/* <button className="btn-lft" onClick={handleReview}> */}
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
            onClick={handleBoostClick}
          >
            {paaData?.data?.version == 2 ? "Boost to Mastery" : "Boost"}
          </button>
        ) : (
          !(quizlength < 1 && paaData?.data?.version === 2) && (
            // <button className="btn-rgt" onClick={handleBoostClickpopup}>
            <button className="btn-rgt" onClick={handleBoostClickpopup}>
              Boost
            </button>
          )
        )}
      </div>

      {/* <button
              className={!(quizlength < 1 && paaData?.data?.version == 2) ? "v2-btn-rgt" : "btn-rgt"}
              onClick={handleBoostClickpopup}
            >
              Boost
            </button> */}
      {/* v2-btn-rgt */}
      {infoCoin && (
        // <div className="popup-overlay" onClick={() => setInfoCoin(false)}>
        //   <div className=" bosster-gini-popup-box bg-gradian backgroundImage4">
        //     <div
        //       className="popup-header"
        //       style={{ justifyContent: "space-between" }}
        //     >
        //       <div className="popup-header-left"></div>
        //       <button
        //         className="close-btn"
        //         style={{ position: "relative" }}
        //         onClick={() => setInfoCoin(false)}
        //       >
        //         <RxCross2 />
        //       </button>
        //     </div>
        //   </div>
        // </div>
        <div className="popup-overlay" onClick={() => setInfoCoin(false)}>
          <div className=" bosster-gini-popup-box bg-gradian backgroundImage4">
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
              <h2 style={{ fontWeight: "bold" , fontSize:'20px' , marginBottom:'10px'}}>Great job growing so far!</h2>
              <p style={{ color: "#5E5E5E", fontSize: '14px' , marginBottom:'20px'}}>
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
        </div>
      )}



{freeTrialBtcNew1 &&(<div className="modal-overlay">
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
                  Your free trial has expired!
                </h3>
                <p style={{margin:'10px 0px'}}>Subscribe to continue using AcadAlly.</p>
              </div>
              <div className="popup-footer">
                <button className="understood-btn" 
                // onClick={() => {setFreeTrialBtcNew1(false);setIsSubscriptionsPopup(true)}}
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
          setFreeTrialBtcNew1(false);
        }}
                >Subscribe Now</button>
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
      {boosterVideocardpopup && (
        <div className="popup-overlay">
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
        </div>
      )}

      {advancedChallenges && (
        <div className="popup-overlay">
          <div
            className="quiz-popup-box bg-gradian backgroundImage5"
            style={{ width: "400px", minHeight: "400px" }}
            ref={popupRef}
          >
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
            {/* <div className="button-icon" style={{ marginTop: "30px" }}>
  <p style={{fontWeight:"700" , width:'70%' , margin:'0 auto'}}>You are doing great!</p>
  <p> You are Proficient with a solid grasp of all concepts.
    Now is the time to push yourself with advanced challenges and aim for Mastery.</p>
</div> */}

            <div className="button-icon" style={{ marginTop: "30px" }}>
              <p style={{ fontWeight: "700", width: "70%", margin: "0 auto" }}>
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
                style={{ width: "80%", margin: "0 auto", textAlign: "center" }}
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
        </div>
      )}

      {isLoader || isApiLoader ? <LoaderPaa /> : ""}
    </div>
  );
};

export default BoosterRemedial;
