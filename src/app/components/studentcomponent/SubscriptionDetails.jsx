"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import SubscriptionPopup from "../../components/studentcomponent/modal/SubscriptionPopup";
import UpgradePlanPopup from "../../components/studentcomponent/modal/UpgradeSubscriptionPopup";
import { useRouter } from "next/navigation";
import dayjs from "dayjs"; // Make sure to install dayjs: npm install dayjs
import Loader from "../../components/studentcomponent/Loader";
import backArrowImg from "../../../../public/images/studentimg/left.svg";
import B2cseeting from "../../../../public/images/studentimg/b2cseeting_icon.svg";
import Visalogo from "../../../../public/images/studentimg/Visa_logo.svg";
import Down from "../../../../public/images/studentimg/down.svg";
import FAQ from "../../../../public/images/studentimg/FeedbackFAQ.svg";
import BestValue from "../../../../public/images/studentimg/bestValue_banner.svg";
import Originalpriceline from "../../../../public/images/studentimg/originalpriceline.svg";
import b2cpopupHelp from "../../../../public/images/studentimg/b2cpopupHelp.svg";
import b2cWhiteCalander from "../../../../public/images/studentimg/b2cwhitecalander_icon.svg";
import b2cSubscriptionActive from "../../../../public/images/studentimg/b2cSubscriptionActive.svg";
import FreetrialON from "../../../../public/images/studentimg/freetrialON.svg";
import WelcomePopup from "../../../../public/images/studentimg/welcomePopup.svg";
import DeletionRequest from "../../../../public/images/studentimg/deletionRequest.svg";
import SubscriptionCancel from "../../../../public/images/studentimg/subscriptionCancel.svg";
import axiosInstance from "../../auth";
import SubscriptionSuccessPopup from "../../components/studentcomponent/modal/SubscriptionSuccessPopup";
import B2cpopupOptionCheck from "../../../../public/images/studentimg/b2cpopupOptionCheck.svg";
import { toast } from "react-toastify";

import Dlt1 from "../../../../public/images/studentimg/dlt-phone.svg";
import Dlt2 from "../../../../public/images/studentimg/dlt-difficult.svg";
import Dlt3 from "../../../../public/images/studentimg/dlt-security.svg";
import Dlt4 from "../../../../public/images/studentimg/dlt-notneeded.svg";
import Dlt5 from "../../../../public/images/studentimg/dlt-techissues.svg";
import Dlt6 from "../../../../public/images/studentimg/dlt-goal.svg";
import Dlt7 from "../../../../public/images/studentimg/dlt-unmotivated.svg";
import Dlt8 from "../../../../public/images/studentimg/dlt-other.svg";

import Cnl1 from "../../../../public/images/studentimg/cnl-wallet.svg";
import Cnl2 from "../../../../public/images/studentimg/cnl-sad.svg";
import Cnl3 from "../../../../public/images/studentimg/cnl-autopay.svg";

const faqList = [
  {
    question: "Can I upgrade my plan if I already have an active subscription?",
    answer: `
        Yes you can upgrade to a higher plan even if you already have an active subscription.
      `,
  },
  {
    question: "What happens to my present subscription if I upgrade my plan?",
    answer: `
        The added duration of the new plan you choose will be added to your subscription period.
      `,
  },
  {
    question: "Is the payment I make on AcadAlly secure?",
    answer: `
        Yes, the payment you make on AcadAlly is secure. We use advanced encryption technologies to protect your payment details, ensuring that all transactions are safe and confidential. Your privacy and security are our top priorities.
      `,
  },
  {
    question: "How can I cancel my subscription?",
    answer: `
        You can cancel your subscription by navigating to the Manage Payments page
      `,
  },
  {
    question: "What are the T&C and Privacy Policy of AcadAlly?",
    answer: `
      You can view the Terms and Conditions by clicking here. To access the Privacy Policy, you can click here.
      `,
  },
  {
    question: "How do I remove my account from AcadAlly?",
    answer: `Click on this link to [delete-account]. When you delete your account, all your data will be deleted from our records within 30 days.`,
  },
];

const SubscriptionDetails = ({ studentId }) => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState("yearly");
  const router = useRouter();
  const [isLoader, setIsLoader] = useState(false);
  const [textareaValue, setTextareaValue] = useState("");
  const [userData, setUserData] = useState(null);

  // Change from single selection to multiple selection array
  const [selectedFeedbacks, setSelectedFeedbacks] = useState([]);
  const [feedbackText, setFeedbackText] = useState("");
  const [subscriptionActivePopup, setSubscriptionActivePopup] = useState(false);
  const [deletesubscriptionActivePopup, setdeletesubscriptionActivePopup] =
    useState(false);
  const [cancelSubscriptionfeedbackPopup, setCancelSubscriptionfeedbackPopup] =
    useState(false);
  const [deleteSubscriptionfeedbackPopup, setdeleteSubscriptionfeedbackPopup] =
    useState(false);
  const [experienceText, setExperienceText] = useState("");
  const [otherText, setOtherText] = useState("");
  const [otpSubscriptionPopup, setOtpSubscriptionPopup] = useState(false);
  const [deleteOtpSubscriptionPopup, setdeleteOtpSubscriptionPopup] =
    useState(false);
  const [showCancelSuccessPopup, setShowCancelSuccessPopup] = useState(false);
  const [deleteAccountmsg, setDeleteAccountmsg] = useState(false);
  const [otpInputs, setOtpInputs] = useState(["", "", "", "", "", ""]);
  const [otpError, setOtpError] = useState("");
  const [otpErrorClass, setOtpErrorClass] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [accountDeletionRequestPopup, setAccountDeletionRequestPopup] =
    useState(false);

  const [reCallUserData, setReCallUserData] = useState(0);
  const [isSubscriptionsData, setIsSubscriptionsData] = useState([]);
  const [upgradePlanPopup, setUpgradePlanPopup] = useState(false);
  const [isSubscriptionsPopup, setIsSubscriptionsPopup] = useState(false);
  const [upgradeSuccessfulPopup, setUpgradeSuccessfulPopup] = useState(false);
  

  const [otherTextError, setOtherTextError] = useState("");
  const [experienceTextError, setExperienceTextError] = useState("");
  const [subscribeSuccessfulPopup, setSubscribeSuccessfulPopup] = useState(false);
  const [planData, setPlanData] = useState(null);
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
          setUserData(parsedData);
        }
      } catch (error) {
        console.error("Error loading user data:", error);
      }
    };

    getUserData();
  }, [reCallUserData]);
  console.log("User Data:", userData);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const response = await axiosInstance.get("/studentapis/get_plans");
        // Handle your response here
        console.log("Plans:", response.data);
        setIsSubscriptionsData(response?.data?.data);
      } catch (error) {
        console.error("Error fetching plans:", error);
      }
    };

    fetchPlans();
  }, [reCallUserData]);

  const formatDate = (timestamp) => {
    if (!timestamp) return "-";
    return dayjs.unix(timestamp).format("DD MMM YYYY");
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

  //               const plan = isSubscriptionsData.available_plans.find(
  //                 (p) => p.name === selectedPlan
  //               );
  //               setPlanData(plan);
  //               setSubscribeSuccessfulPopup(true);
  //             } else {
  //               alert("Payment received, but failed to store payment details.");
  //             }

  //             // Call checkSubscriptionStatus after 2 seconds
  //             setTimeout(async () => {
  //               const statusData = await checkSubscriptionStatus(
  //                 razorpay_subscription_id
  //               );
  //               console.log("Subscription Status after 2s:", statusData);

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
                    const plan = isSubscriptionsData.available_plans.find(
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
  const storePaymentDetailsUpgarde = async (
    payment_id,
    signature,
    subscription_id,
    cancel_subscription_id,
    new_plan_name
  ) => {
    try {
      const response = await axiosInstance.post(
        "/studentapis/store_payment_details",
        {
          payment_id,
          signature,
          subscription_id,
          cancel_subscription_id,
          new_plan_name,
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error storing payment details:", error);
      return null;
    }
  };


//   const handlePayNowUpgrade = async () => {
//   if (!selectedPlan) return;
//   setIsLoader(true);
//   try {
//     const currentSubscriptionId =
//       isSubscriptionsData.current_plan?.subscription_id;
//     const response = await axiosInstance.post(
//       "/studentapis/upgrade_subscription_plan",
//       {
//         current_subscription_id: currentSubscriptionId,
//         prorate: true,
//         new_plan_name: selectedPlan,
//       }
//     );
//     const resData = response.data;
//     if (
//       resData &&
//       resData.status === "Success" &&
//       resData.data &&
//       resData.data.new_subscription_id &&
//       resData.data.key_id
//     ) {
//       const subscriptionId = resData.data.new_subscription_id;

//       // Open Razorpay Checkout (do NOT use short_url)
//       const razorpayOptions = {
//         key: resData.data.key_id,
//         subscription_id: subscriptionId,
//         name: userData?.name || "User",
//         description: resData.data.plan_details?.description || "",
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
//             const storeResult = await storePaymentDetailsUpgarde(
//               razorpay_payment_id,
//               razorpay_signature,
//               razorpay_subscription_id,
//               currentSubscriptionId,
//               selectedPlan
//             );
//             if (storeResult && storeResult.status == "Success") {
//               const plan = isSubscriptionsData.available_plans.find(
//                 (p) => p.name === selectedPlan
//               );
//               setPlanData(plan);
//               setUpgradeSuccessfulPopup(true);
//               // No alert!
//               setTimeout(async () => {
//                 try {
//                   const response = await axiosInstance.get(
//                     "/studentapis/fetch_user_detail"
//                   );
//                   if (response.data.status == "SUCCESS") {
//                     setReCallUserData((prev) => (prev === 1 ? 0 : 1));
//                     localStorage.setItem(
//                       "userData",
//                       JSON.stringify(response.data.data)
//                     );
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
//           name: userData?.name || "",
//           email: userData?.email || "",
//           contact: userData?.phone || "",
//         },
//         theme: {
//           color: "#FF8A00",
//         },
//       };
//       const rzp = new window.Razorpay(razorpayOptions);
//       rzp.open();
//       setUpgradePlanPopup(false);
//     } else {
//       // Failed to create subscription
//       setIsLoader(false);
//     }
//   } catch (error) {
//     console.error(error);
//     setIsLoader(false);
//   }
// };

const handlePayNowUpgrade = async () => {
  if (!selectedPlan) return;
  setIsLoader(true);
  try {
    const currentSubscriptionId =
      isSubscriptionsData.current_plan?.subscription_id;
    const response = await axiosInstance.post(
      "/studentapis/upgrade_subscription_plan",
      {
        current_subscription_id: currentSubscriptionId,
        prorate: true,
        new_plan_name: selectedPlan,
      }
    );
    const resData = response.data;
    if (
      resData &&
      resData.status === "Success" &&
      resData.data &&
      resData.data.new_subscription_id &&
      resData.data.key_id
    ) {
      const subscriptionId = resData.data.new_subscription_id;

      const razorpayOptions = {
        key: resData.data.key_id,
        subscription_id: subscriptionId,
        name: userData?.name || "User",
        description: resData.data.plan_details?.description || "",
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
            const storeResult = await storePaymentDetailsUpgarde(
              razorpay_payment_id,
              razorpay_signature,
              razorpay_subscription_id,
              currentSubscriptionId,
              selectedPlan
            );
            if (storeResult && storeResult.status == "Success") {
              // Call checkSubscriptionStatus after 2 seconds (same as handlePayNow)
              setTimeout(async () => {
                const statusData = await checkSubscriptionStatus(
                  razorpay_subscription_id
                );
                // Optionally log or use statusData
                try {
                  const response = await axiosInstance.get(
                    "/studentapis/fetch_user_detail"
                  );
                  if (response.data.status == "SUCCESS") {
                    setReCallUserData((prev) => (prev === 1 ? 0 : 1));
                    localStorage.setItem(
                      "userData",
                      JSON.stringify(response.data.data)
                    );
                    const plan = isSubscriptionsData.available_plans.find(
                      (p) => p.name === selectedPlan
                    );
                    setPlanData(plan);
                    setUpgradeSuccessfulPopup(true);
                  }
                } catch (err) {
                  console.error("Error fetching user details:", err);
                } finally {
                  setIsLoader(false);
                }
              }, 2000);
            } else {
              setIsLoader(false);
            }
          } else {
            setIsLoader(false);
          }
        },
        prefill: {
          name: userData?.name || "",
          email: userData?.email || "",
          contact: userData?.phone || "",
        },
        theme: {
          color: "#FF8A00",
        },
      };
      const rzp = new window.Razorpay(razorpayOptions);
      rzp.open();
      setUpgradePlanPopup(false);
    } else {
      setIsLoader(false);
    }
  } catch (error) {
    console.error(error);
    setIsLoader(false);
  }
};

  // const handlePayNowUpgrade = async () => {
  //   if (!selectedPlan) return;
  //   setIsLoader(true);
  //   try {
  //     const currentSubscriptionId =
  //       isSubscriptionsData.current_plan?.subscription_id;
  //     const response = await axiosInstance.post(
  //       "/studentapis/upgrade_subscription_plan",
  //       {
  //         current_subscription_id: currentSubscriptionId,
  //         prorate: true,
  //         new_plan_name: selectedPlan,
  //       }
  //     );
  //     const resData = response.data;
  //     if (
  //       resData &&
  //       resData.status === "Success" &&
  //       resData.data &&
  //       resData.data.new_subscription_id &&
  //       resData.data.key_id
  //     ) {
  //       const subscriptionId = resData.data.new_subscription_id;

  //       // Open Razorpay Checkout (do NOT use short_url)
  //       const razorpayOptions = {
  //         key: resData.data.key_id,
  //         subscription_id: subscriptionId,
  //         name: userData?.name || "User",
  //         description: resData.data.plan_details?.description || "",
  //         handler: async function (paymentResponse) {
  //           // Call store_payment_details API after payment
  //           console.log("Payment Response:", paymentResponse);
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
  //             const storeResult = await storePaymentDetailsUpgarde(
  //               razorpay_payment_id,
  //               razorpay_signature,
  //               razorpay_subscription_id,
  //               currentSubscriptionId,
  //               selectedPlan
  //             );
  //             if (storeResult && storeResult.status == "Success") {
  //               const plan = isSubscriptionsData.available_plans.find(
  //                 (p) => p.name === selectedPlan
  //               );
  //               setPlanData(plan);
  //               setUpgradeSuccessfulPopup(true);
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

  //               setIsLoader(true);
  //               try {
  //                 const response = await axiosInstance.get(
  //                   "/studentapis/fetch_user_detail"
  //                 );
  //                 if (response.data.status == "SUCCESS") {
  //                   setReCallUserData((prev) => (prev === 1 ? 0 : 1));
  //                   localStorage.setItem(
  //                     "userData",
  //                     JSON.stringify(response.data.data)
  //                   );
  //                 }
  //               } catch (err) {
  //                 console.error("Error fetching user details:", err);
  //               } finally {
  //                 setIsLoader(false);
  //               }
  //             }, 2000);
  //           } else {
  //             alert("Payment was not successful.");
  //           }
  //         },
  //         prefill: {
  //           name: userData?.name || "",
  //           email: userData?.email || "",
  //           contact: userData?.phone || "",
  //         },
  //         theme: {
  //           color: "#FF8A00",
  //         },
  //       };
  //       const rzp = new window.Razorpay(razorpayOptions);
  //       rzp.open();
  //       setUpgradePlanPopup(false);
  //     } else {
  //       alert(
  //         resData?.message || "Failed to create subscription. Please try again."
  //       );
  //     }
  //   } catch (error) {
  //     alert("Error creating subscription. Please try again.");
  //     console.error(error);
  //   } finally {
  //     setIsLoader(false);
  //   }
  // };

  const handleResendOtp = async () => {
    if (resendTimer > 0) return; // Prevent multiple clicks
    try {
      const otpResponse = await axiosInstance.get("studentapis/send_my_otp");
      if (
        otpResponse.data &&
        otpResponse.data.status &&
        otpResponse.data.status.toLowerCase() == "success"
      ) {
        setOtpError(""); // Clear any previous error
        setResendTimer(60); // Start 60 sec timer
      } else {
        setOtpError(otpResponse.data?.message || "Failed to resend OTP.");
        setOtpErrorClass(true);
      }
    } catch (error) {
      setOtpError(
        error.response?.data?.message ||
          "Failed to resend OTP. Please try again."
      );
      setOtpErrorClass(true);
    }
  };

  // Timer effect
  useEffect(() => {
    let timer;
    if (resendTimer > 0) {
      timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [resendTimer]);

  // const handleOtpChange = (index, value) => {
  //   if (!/^\d*$/.test(value)) return; // Only allow digits
  //   const newOtp = [...otpInputs];
  //   newOtp[index] = value;
  //   setOtpInputs(newOtp);
  //   setOtpError("");
  //   setOtpErrorClass(false);

  //   // Auto-focus next input
  //   if (value && index < 5) {
  //     const nextInput = document.querySelector(`#otp-input-${index + 1}`);
  //     if (nextInput) nextInput.focus();
  //   }
  // };
  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return; // Only allow digits
    const newOtp = [...otpInputs];
    newOtp[index] = value;
    setOtpInputs(newOtp);
    setOtpError("");
    setOtpErrorClass(false);

    // Auto-focus next input if typing
    if (value && index < 5) {
      const nextInput = document.querySelector(`#otp-input-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
    // Auto-focus previous input if deleting (backspace)
    if (!value && index > 0) {
      const prevInput = document.querySelector(`#otp-input-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };
  // handleOtpDeleteSubmit

  const handleOtpDeleteSubmit = async () => {
    const otp = otpInputs.join("");
    if (otp.length !== 6) {
      setOtpError("Please enter a valid 6-digit OTP.");
      setOtpErrorClass(true);
      return;
    }
    setOtpError("");
    setOtpErrorClass(false);

    try {
      // const accessToken = localStorage.getItem("access_token");
      const response = await axiosInstance.post("/studentapis/delete_request", {
        otp: parseInt(otp, 10),
      });
      if (
        response.data &&
        response.data.status &&
        response.data.status.toLowerCase() == "success"
      ) {
        // Success: close popup, show success message, etc.

        setdeleteOtpSubscriptionPopup(false);
        setAccountDeletionRequestPopup(true);
        // Logout after 2 seconds using Next.js router
        setTimeout(() => {
          localStorage.clear();
          router.push("/login/student"); // or your login route
        }, 2000);
        // Optionally show a success popup here
      } else {
        setOtpError(response.data?.message || "Invalid OTP. Please try again.");
        setOtpErrorClass(true);
      }
    } catch (error) {
      setOtpError(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
      setOtpErrorClass(true);
    }
  };

  const handleOtpSubmit = async () => {
    const otp = otpInputs.join("");
    if (otp.length !== 6) {
      setOtpError("Please enter a valid 6-digit OTP.");
      setOtpErrorClass(true);
      return;
    }
    setOtpError("");
    setOtpErrorClass(false);

    try {
      const response = await axiosInstance.post(
        "/studentapis/get_subscription_cancel",
        {
          subscription_id: userData?.subscription_id,
          otp: parseInt(otp, 10),
        }
      );
      if (
        response.data &&
        response.data.status &&
        response.data.status.toLowerCase() == "success"
      ) {
        // Success: close popup, show success message, etc.

        setOtpSubscriptionPopup(false);

        // Fetch updated user details after cancellation
        try {
          const userResponse = await axiosInstance.get(
            "/studentapis/fetch_user_detail"
          );
          if (
            userResponse &&
            userResponse.data.status &&
            userResponse.data.status.toLowerCase() == "success"
          ) {
            localStorage.setItem(
              "userData",
              JSON.stringify(userResponse.data.data)
            );
            setUserData(userResponse.data.data); // update state if needed
          }
        } catch (fetchError) {
          // Optionally handle fetch error
          // console.error("Failed to fetch updated user details:", fetchError);
        }

        setShowCancelSuccessPopup(true);

        // Optionally show a success popup here
      } else {
        setOtpError(response.data?.message || "Invalid OTP. Please try again.");
        setOtpErrorClass(true);
      }
    } catch (error) {
      setOtpError(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
      setOtpErrorClass(true);
    }
  };

  // Updated handler to toggle selections
  const handleFeedbackToggle = (id) => {
    setSelectedFeedbacks((prev) => {
      // If already selected, remove it
      if (prev.includes(id)) {
        // If removing "other", also clear the text
        if (id === "other") {
          setFeedbackText("");
        }
        return prev.filter((item) => item !== id);
      }
      // Otherwise add it
      else {
        return [...prev, id];
      }
    });
  };

  const feedbackOptionsdelete = [
    {
      id: "found-alternative",
      text: "I found an alternative I prefer",
      icon: Dlt1,
    },
    {
      id: "too-difficult",
      text: "The app was difficult to use",
      icon: Dlt2,
    },
    {
      id: "privacy-concerns",
      text: "I had privacy or security concerns",
      icon: Dlt3,
    },
    {
      id: "not-useful",
      text: "I didn’t find the features useful",
      icon: Dlt4,
    },
    {
      id: "privacy-bugs",
      text: "I experienced technical issues or bugs",
      icon: Dlt5,
    },
    {
      id: "achieved-goal",
      text: "I didn’t achieve what I came here for",
      icon: Dlt6,
    },
    {
      id: "unmotivated",
      text: "I didn’t feel engaged or motivated to continue",
      icon: Dlt7,
    },
    {
      id: "other",
      text: "Other",
      icon: Dlt8,
    },
  ];

  const feedbackOptions = [
    {
      id: "found-alternative",
      text: "The plans are expensive for me.",
      icon: Cnl1,
    },
    {
      id: "too-difficult",
      text: "I’m not happy with the product.",
      icon: Cnl2,
    },
    {
      id: "privacy-concerns",
      text: "I don’t need the product now.",
      icon: Dlt4,
    },
    {
      id: "not-useful",
      text: "I found another app.",
      icon: Dlt1,
    },
    {
      id: "auto-pay",
      text: "The payments are on autopay.",
      icon: Cnl3,
    },
    {
      id: "other",
      text: "Other",
      icon: Dlt8,
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
  };

  const handleManagePayment = async (chapter) => {
    setIsLoader(true);
    router.push(`/student/paymentmethod`);
  };

  //   useEffect(() => {
  //   const getUserData = () => {
  //     try {
  //       const storedData = localStorage.getItem('userData');
  //       if (storedData) {
  //         const parsedData = JSON.parse(storedData);
  //         setUserData(parsedData);
  //       }
  //     } catch (error) {
  //       console.error("Error loading user data:", error);
  //     }
  //   };

  //   getUserData();
  // }, []);
  // console.log("User Data:", userData);

  const handleGoBack = () => {
    setIsLoader(true);
    router.push(`/student/profile`);
  };

  const handleRenewNow = async () => {
    if (!userData?.subscription_id) return;
    setIsLoader(true);
    try {
      const response = await axiosInstance.post(
        "/studentapis/subscription_reactivate",
        { subscription_id: userData.subscription_id }
      );
      if (
        response.data &&
        response.data.status &&
        response.data.status.toLowerCase() === "success"
      ) {
        // alert("Subscription reactivated successfully!");
        // Optionally fetch updated user data here
        try {
          const userResponse = await axiosInstance.get(
            "/studentapis/fetch_user_detail"
          );
          if (
            userResponse.data &&
            userResponse.data.status &&
            userResponse.data.status.toLowerCase() === "success"
          ) {
            localStorage.setItem(
              "userData",
              JSON.stringify(userResponse.data.data)
            );
            setUserData(userResponse.data.data);
          }
        } catch (fetchError) {
          // Optionally handle fetch error
        }
      } else {
        console.log(
          response.data?.message || "Failed to reactivate subscription."
        );
      }
    } catch (error) {
      console.log(
        error.response?.data?.message || "Failed to reactivate subscription."
      );
    } finally {
      setIsLoader(false);
    }
  };

  const handleFeedbackNext = async (value) => {
    const feedbackData = {
      selectedFeedbacks,
      feedbackText: selectedFeedbacks.includes("other") ? feedbackText : "",
      experienceText,
    };
    console.log("Feedback Data:", feedbackData);

    let valid = true;
    setOtherTextError("");
    setExperienceTextError("");

    // Validate "Other" field if shown
    if (selectedFeedbacks.includes("other")) {
      const wordCount = otherText.trim().split(/\s+/).length;
      if (!otherText.trim()) {
        setOtherTextError("This field is required.");
        toast.error("Please fill in the 'Other' field.");
        valid = false;
      } else if (wordCount < 20) {
        setOtherTextError("Please enter at least 20 words.");
        toast.error("Please enter at least 20 words in the 'Other' field.");
        valid = false;
      }
    }

    // Validate Experience field (always shown)
    const expWordCount = experienceText.trim().split(/\s+/).length;
    if (!experienceText.trim()) {
      setExperienceTextError("This field is required.");
      toast.error("Please share your experience (minimum 20 words).");
      valid = false;
    } else if (expWordCount < 20) {
      setExperienceTextError("Please enter at least 20 words.");
      toast.error("Please enter at least 20 words in your experience.");
      valid = false;
    }

    if (!valid) return;

    let selectedTexts = [];
    if (value == 1) {
      selectedTexts = feedbackOptionsdelete
        .filter(
          (option) =>
            selectedFeedbacks.includes(option.id) && option.id !== "other"
        )
        .map((option) => option.text);
    } else {
      selectedTexts = feedbackOptions
        .filter(
          (option) =>
            selectedFeedbacks.includes(option.id) && option.id !== "other"
        )
        .map((option) => option.text);
    }

    // Add "other" text if present
    if (selectedFeedbacks.includes("other") && otherText.trim()) {
      selectedTexts.push(otherText.trim());
    }

    // Add experience textarea if filled and not duplicate
    if (
      experienceText.trim() &&
      !selectedTexts.includes(experienceText.trim())
    ) {
      selectedTexts.push(experienceText.trim());
    }
    value == 1 ? selectedTexts.push("delete") : selectedTexts.push("cancel");

    console.log("Selected Feedbacks:", selectedTexts);

    try {
      const response = await axiosInstance.post(
        "/studentapis/insert_info_delete",
        { items: selectedTexts }
      );
      console.log("Feedback items successfully:", selectedTexts);
      console.log("Feedback submitted successfully:", response.data);
      // Optionally show a success message here

      // Call OTP API after successful feedback insert
      if (value == 0) {
        try {
          const otpResponse = await axiosInstance.get(
            "studentapis/send_my_otp"
          );
          console.log("OTP sent successfully:", otpResponse.data);
          // Optionally show a success message here
          if (
            otpResponse &&
            otpResponse.data &&
            otpResponse.data.status === "Success"
          ) {
            setCancelSubscriptionfeedbackPopup(false);
            setOtpSubscriptionPopup(true);
          }
        } catch (otpError) {
          console.error("OTP send error:", otpError);
          // Optionally show an error message here
        }
      } else {
        // setdeleteSubscriptionfeedbackPopup(false);

        setdeleteSubscriptionfeedbackPopup(false);
        setCancelSubscriptionfeedbackPopup(false);
        setSubscriptionActivePopup(false);
        setdeletesubscriptionActivePopup(false);

        setDeleteAccountmsg(true);
      }
    } catch (error) {
      console.error("Feedback submit error:", error);
      // Optionally show an error message here
    }
    // You can send feedbackData to your API or use it as needed
  };

  const handleCancelSubscriptionClick = () => {
    // Reset feedback popup values
    setSelectedFeedbacks([]);
    setFeedbackText("");
    setExperienceText("");
    setOtherText("");
    setOtpInputs(["", "", "", "", "", ""]);
    // setCancelSubscriptionfeedbackPopup(true);
    setSubscriptionActivePopup(true);
  };

  const handleDeleteAccount = async () => {
    setOtpInputs(["", "", "", "", "", ""]);
    if (textareaValue.trim() !== "delete") return;
    try {
      const otpResponse = await axiosInstance.get("studentapis/send_my_otp");
      console.log("OTP sent successfully:", otpResponse.data);
      if (otpResponse?.data && otpResponse?.data?.status == "Success") {
        setDeleteAccountmsg(false);
        setdeleteOtpSubscriptionPopup(true);
      }
    } catch (otpError) {
      console.error("OTP send error:", otpError);
      // Optionally show an error message here
    }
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
    console.log("Remaining Amount:", remainingAmount);
    return Math.round(remainingAmount);
  }

  return (
    <div className="raiseAticket">
      <div className="dfjs">
        <div className="profile-back-arrow">
          <span onClick={handleGoBack} style={{ cursor: "pointer" }}>
            <Image src={backArrowImg} alt="Back" />
          </span>
          <h4>Subscription Details</h4>
        </div>
        {userData?.cancel_at_cycle_end == false &&
          userData?.subscription_id &&
          userData?.status == "active" && (
            <div
              className="cancelSubscription"
              onClick={() => {
                handleCancelSubscriptionClick();
              }}
            >
              <Image
                src={B2cseeting}
                alt="B2c Settings"
                width={20}
                height={20}
              />
              <p>Cancel Subscription</p>
            </div>
          )}
      </div>

      {/* ================================================== */}
      {/* ----------- SubscriptionCurrentGreen ------------- */}
      {/* ================================================== */}

      {/* 
        <div className="SubscriptionCurrentGreen">
          <div className="payment-card-header">
            <div className="plan-info" style={{width:'100%'}}>
              <h3 className="card-email" style={{display:'flex', gap:'10px'}}>Current Plan <span className="Renews">Renews quarterly</span></h3>
              <p className="renewal-label">Next renewal Date : <span style={{fontWeight:'700'}}>24 Aug 2025</span></p>
            </div>
          </div>
          <p className="plan-price">₹417 / month</p>
          <div className="payment-card-body" style={{marginTop:'20px'}}>
            <div className="payment-date">
              <Image src={Visalogo} alt="Visa Logo" width={20} height={20} />
              <span className="payment-label" style={{marginLeft:'10px'}}>24 Aug 2025 - 24 Oct 2025</span>
            </div>
            <div>
              <button className="update-payment-btn" style={{width:'200px'}}>
                Update Plan
              </button>
            </div>
          </div>
        </div>
      */}

      {/* ========================================= */}
      {/* ----------- No Subscription ------------- */}
      {/* ========================================= */}
      {userData?.is_valid_plan === true &&
      userData?.status === "active" &&
      userData?.subscription_id ? (
        <div className="SubscriptionCurrentGreen">
          <div className="payment-card-header">
            <div className="plan-info" style={{ width: "100%" }}>
              <h3
                className="card-email"
                style={{ display: "flex", gap: "10px" }}
              >
                Current Plan
                <span className="Renews">
                  Renews{" "}
                  {userData.plan_name === "yearly"
                    ? "yearly"
                    : userData.plan_name === "half_yearly"
                    ? "half yearly"
                    : userData.plan_name === "quarterly"
                    ? "quarterly"
                    : userData.plan_name}
                </span>
              </h3>
              <p className="renewal-label">
                Next renewal Date:{" "}
                <span style={{ fontWeight: "700" }}>
                  {userData.current_end
                    ? new Date(
                        (userData.current_end + 24 * 60 * 60) * 1000
                      ).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })
                    : "-"}
                </span>
              </p>
            </div>
          </div>
          <p className="plan-price">₹{userData.per_month || "-"} / month</p>
          <div className="payment-card-body" style={{ marginTop: "20px" }}>
            <div className="payment-date">
              <Image src={Visalogo} alt="Visa Logo" width={20} height={20} />
              <span className="payment-label" style={{ marginLeft: "10px" }}>
                {userData.current_start && userData.current_end
                  ? `${new Date(
                      userData.current_start * 1000
                    ).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })} - ${new Date(
                      userData.current_end * 1000
                    ).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}`
                  : "-"}
              </span>
            </div>
            <div>
              {userData?.plan_name !== "yearly" ? (
                <button
                  className="update-payment-btn"
                  style={{ width: "200px" }}
                  onClick={() => {
                    setUpgradePlanPopup(true);
                  }}
                >
                  {userData?.cancel_at_cycle_end === true
                    ? "Renew Now"
                    : "Upgrade Plan"}
                </button>
              ) : (
                userData?.cancel_at_cycle_end === true && (
                  <button
                    className="update-payment-btn"
                    style={{ width: "200px" }}
                    onClick={() => {
                      setUpgradePlanPopup(true);
                    }}
                  >
                    Renew Now
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="NosubscriptionRed">
          <div className="payment-card-header">
            <div className="plan-info" style={{ width: "100%" }}>
              <h3 className="card-email">
                You do not have any active subscription
              </h3>
            </div>
          </div>
          <p className="plan-price">
            Grab Up to 60% Off on Early Bird Offers – Limited Time Only!
          </p>
          <div className="payment-card-body" style={{ marginTop: "20px" }}>
            <div></div>
            <div>
              <button
                className="update-payment-btn"
                style={{ width: "200px" }}
                // onClick={() => {
                //   setIsSubscriptionsPopup(true);
                // }}
                 onClick={() => {
          // Find highest plan (assume yearly > half_yearly > quarterly)
          const plans = isSubscriptionsData?.available_plans || [];
          let highestPlan = "yearly";
          if (plans.length) {
            const order = { yearly: 3, half_yearly: 2, quarterly: 1 };
            highestPlan = plans
              .slice()
              .sort((a, b) => (order[b.name] || 0) - (order[a.name] || 0))[0]?.name || "yearly";
          }
          setSelectedPlan(highestPlan);
          setIsSubscriptionsPopup(true);
          // setFreeTrialBtcNew1(false);
        }}
              >
                Subscribe Now
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="feedbackHeading">
        <h3 className="feadbackinnerhead">Quick solution</h3>
      </div>

      <div className="faq-container">
        {faqList.map((faq, index) => (
          <div key={index} className="faq-item">
            <div className="faq-header dfjs" onClick={() => toggleFAQ(index)}>
              <div style={{ display: "flex", alignItems: "center" }}>
                <Image src={FAQ} alt="FAQ Icon" width={60} />
                <span className="faq-title">{faq.question}</span>
              </div>
              <Image
                src={Down}
                alt="Toggle"
                width={20}
                height={20}
                style={{
                  transform:
                    activeIndex === index ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.3s ease",
                }}
              />
            </div>
            {activeIndex === index && (
              <div className="faq-content">
                <p>
                  {faq.answer.split("[delete-account]").map((part, i, arr) =>
                    i < arr.length - 1 ? (
                      <React.Fragment key={i}>
                        {part}
                        <button
                          style={{
                            color: "#FD6845",
                            textDecoration: "underline",
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                          }}
                          onClick={() => {
                            setdeletesubscriptionActivePopup(true);
                            setSelectedFeedbacks([]);
                            setFeedbackText("");
                            setExperienceText("");
                            setOtherText("");
                          }}
                        >
                          delete your account
                        </button>
                      </React.Fragment>
                    ) : (
                      part
                    )
                  )}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* =================================================== */}
      {/* -------------- cancelSubscriptionfeedbackPopup --------------- */}
      {/* =================================================== */}

      {cancelSubscriptionfeedbackPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <div className="popup-header">
              <h2 style={{ fontSize: "20px" }}>
                We’re sorry to see that you are willing to go.
              </h2>
            </div>

            <p style={{ fontSize: "14px", margin: "0px", color: "#535353" }}>
              Please let us know the reason for cancelling your subscription.
            </p>

            <div className="dlt-feedback-options-container">
              {feedbackOptions.map((option) => (
                <div
                  key={option.id}
                  className={`dlt-feedback-option ${
                    selectedFeedbacks.includes(option.id) ? "selected" : ""
                  }`}
                  onClick={() => handleFeedbackToggle(option.id)}
                >
                  <div className="dlt-feedback-option-icon">
                    <Image
                      src={option.icon}
                      alt={option.text}
                      width={24}
                      height={24}
                    />
                  </div>
                  <span className="dlt-feedback-option-text">
                    {option.text}
                  </span>
                </div>
              ))}
            </div>
            {selectedFeedbacks.includes("other") && (
              <div className="dlt-feedback-textarea-container">
                <textarea
                  placeholder="Tell us more..."
                  className="dlt-feedback-textarea"
                  style={{ minHeight: "50px" }}
                  value={otherText}
                  onChange={(e) => setOtherText(e.target.value)}
                />

                {otherTextError && (
                  <div
                    style={{
                      color: "red",
                      fontSize: "12px",
                      textAlign: "left",
                      fontWeight: "600",
                    }}
                  >
                    {otherTextError}
                  </div>
                )}
              </div>
            )}
            <div className="dlt-feedback-mend">
              <p>How was your experience with Acadally? *</p>
              <textarea
                placeholder="Tell us more..."
                className="dlt-feedback-textarea"
                style={{ minHeight: "50px" }}
                value={experienceText}
                onChange={(e) => setExperienceText(e.target.value)}
              />
              {experienceTextError && (
                <div style={{ color: "red", fontSize: "12px" }}>
                  {experienceTextError}
                </div>
              )}
            </div>

            <div className="quiz-popup-btn">
              <button
                className="cancel-btn"
                onClick={() => {
                  setCancelSubscriptionfeedbackPopup(false);
                }}
              >
                Don’t Wish to cancel
              </button>
              <button
                className="yes-btn"
                onClick={() => {
                  handleFeedbackNext(0);
                }}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteSubscriptionfeedbackPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <div className="popup-header">
              <h2 style={{ fontSize: "20px" }}>
                We’re sorry to see that you are willing to go.
              </h2>
            </div>

            <p style={{ fontSize: "14px", margin: "0px", color: "#535353" }}>
              Please let us know the reason for cancelling your subscription.
            </p>

            {/* ================== Feedback Form ================== */}
            <div className="dlt-feedback-options-container">
              {feedbackOptionsdelete.map((option) => (
                <div
                  key={option.id}
                  className={`dlt-feedback-option ${
                    selectedFeedbacks.includes(option.id) ? "selected" : ""
                  }`}
                  onClick={() => handleFeedbackToggle(option.id)}
                >
                  <div className="dlt-feedback-option-icon">
                    <Image
                      src={option.icon}
                      alt={option.text}
                      width={24}
                      height={24}
                    />
                  </div>
                  <span className="dlt-feedback-option-text">
                    {option.text}
                  </span>
                </div>
              ))}
            </div>
            {selectedFeedbacks.includes("other") && (
              <div className="dlt-feedback-textarea-container">
                <textarea
                  placeholder="Tell us more..."
                  className="dlt-feedback-textarea"
                  style={{ minHeight: "50px" }}
                  value={otherText}
                  onChange={(e) => setOtherText(e.target.value)}
                />
                {otherTextError && (
                  <div
                    style={{
                      color: "red",
                      fontSize: "12px",
                      textAlign: "left",
                      fontWeight: "600",
                    }}
                  >
                    {otherTextError}
                  </div>
                )}
              </div>
            )}
            <div className="dlt-feedback-mend">
              <p>How was your experience with Acadally? *</p>
              <textarea
                placeholder="Tell us more..."
                className="dlt-feedback-textarea"
                style={{ minHeight: "50px" }}
                value={experienceText}
                onChange={(e) => setExperienceText(e.target.value)}
              />

              {experienceTextError && (
                <div style={{ color: "red", fontSize: "12px" }}>
                  {experienceTextError}
                </div>
              )}
            </div>

            <div className="quiz-popup-btn">
              <button
                className="cancel-btn"
                onClick={() => {
                  handleFeedbackNext(1);
                }}
              >
                Next
              </button>
              <button
                className="yes-btn"
                onClick={() => {
                  setdeleteSubscriptionfeedbackPopup(false);
                }}
              >
                Don’t Wish to Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================================== */}
      {/* -------------- OTP Verification --------------- */}
      {/* =================================================== */}

      {otpSubscriptionPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <div
              className="popup-header"
              style={{ width: "70%", margin: "0 auto" }}
            >
              <h2>Let’s confirm your identity</h2>
            </div>
            <div className="popup-content">
              <p>Enter OTP sent to your registered mobile number </p>
            </div>

            <div className="otp-container">
              <p
                style={{
                  textAlign: "left",
                  width: "70%",
                  fontSize: "12px",
                  marginBottom: "-16px",
                }}
              >
                Verification code
              </p>
              <div className="otp-input-wrapper">
                {otpInputs.map((val, idx) => (
                  <input
                    key={idx}
                    id={`otp-input-${idx}`}
                    type="text"
                    maxLength="1"
                    className={`otp-input${otpErrorClass ? " error" : ""}`}
                    value={val}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                  />
                ))}
              </div>
              {otpError && <div className="error-message">{otpError}</div>}
            </div>
            <div className="quiz-popup-btn">
              <button
                className="cancel-btn"
                onClick={() => setOtpSubscriptionPopup(false)}
              >
                Cancel
              </button>
              <button className="yes-btn" onClick={handleOtpSubmit}>
                Submit
              </button>
            </div>
            <button
              className="resend-link"
              onClick={handleResendOtp}
              disabled={resendTimer > 0}
              style={{
                cursor: resendTimer > 0 ? "not-allowed" : "pointer",
              }}
            >
              {resendTimer > 0 ? `Resend OTP in ${resendTimer}s` : "Resend OTP"}
            </button>
          </div>
        </div>
      )}

      {deleteOtpSubscriptionPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <div
              className="popup-header"
              style={{ width: "70%", margin: "0 auto" }}
            >
              <h2>Let’s confirm your identity</h2>
            </div>
            <div className="popup-content">
              <p>Enter OTP sent to your registered mobile number </p>
            </div>

            <div className="otp-container">
              <p
                style={{
                  textAlign: "left",
                  width: "70%",
                  fontSize: "12px",
                  marginBottom: "-16px",
                }}
              >
                Verification code
              </p>
              <div className="otp-input-wrapper">
                {otpInputs.map((val, idx) => (
                  <input
                    key={idx}
                    id={`otp-input-${idx}`}
                    type="text"
                    maxLength="1"
                    className={`otp-input${otpErrorClass ? " error" : ""}`}
                    value={val}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                  />
                ))}
              </div>
              {otpError && <div className="error-message">{otpError}</div>}
            </div>
            <div className="quiz-popup-btn">
              <button
                className="cancel-btn"
                onClick={() => setdeleteOtpSubscriptionPopup(false)}
              >
                Cancel
              </button>
              <button
                className="yes-btn"
                onClick={() => {
                  handleOtpDeleteSubmit();
                }}
              >
                Submit
              </button>
            </div>
            <button
              className="resend-link"
              onClick={handleResendOtp}
              disabled={resendTimer > 0}
              style={{
                cursor: resendTimer > 0 ? "not-allowed" : "pointer",
              }}
            >
              {resendTimer > 0 ? `Resend OTP in ${resendTimer}s` : "Resend OTP"}
            </button>
          </div>
        </div>
      )}

      {/* 
{isSubscriptionsPopup && isSubscriptionsData && isSubscriptionsData?.available_plans && (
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
        {isSubscriptionsData?.available_plans.map((plan) => (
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
                const selected = isSubscriptionsData?.available_plans.find((p) => p.name === selectedPlan);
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
      {/* {isSubscriptionsPopup && isSubscriptionsData && isSubscriptionsData?.available_plans && (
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
        {isSubscriptionsData?.available_plans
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
                const selected = isSubscriptionsData?.available_plans.find((p) => p.name === selectedPlan);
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
          plansData={isSubscriptionsData}
          selectedPlan={selectedPlan}
          onSelectPlan={handlePlanSelect}
          onPayNow={handlePayNow}
        />
      )}

      {/* =================================================== */}
      {/* -------------- Upgrade Subscription --------------- */}
      {/* =================================================== */}

      {/* {upgradeSuccessfulPopup && upgradedPlan && (
        <div className="popup-overlay">
          <div className="b2c-upgrade-subscription">
            <div className="popup-header">
              <h2></h2>
              <button
                className="close-btn"
                style={{ top: "0px" }}
                onClick={() => setUpgradeSuccessfulPopup(false)}
              >
                <RxCross2 />
              </button>
            </div>
            <Image
              src={B2cpopupOptionCheck}
              alt="PlantPopup"
              width={100}
              height={100}
            />
            <div className="popup-content" style={{ marginTop: "20px" }}>
              <h3
                style={{
                  color: "#5E5E5E",
                  marginBottom: "12px",
                  fontSize: "21px",
                  width: "95%",
                  margin: "0 auto",
                }}
              >
                Upgrade Successful!
              </h3>
              <p style={{ margin: "10px 0px" }}>
                Your subscription has been upgraded to our premium{" "}
                {upgradedPlan.title} plan
              </p>
              <div
                className={`subscription-card ${upgradedPlan.name.replace(
                  "_",
                  "-"
                )}-card`}
                style={{ padding: "20px" }}
              >
                <div
                  className="subscription-card-left"
                  style={{ width: "100%", color: "#fff" }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <h3>{upgradedPlan.title}</h3>
                    <span
                      style={{
                        backgroundColor: "#fff",
                        color: "#8C4CCB",
                        padding: "4px 20px",
                        borderRadius: "3px",
                        fontWeight: "600",
                      }}
                    >
                      Active
                    </span>
                  </div>
                  <p className="duration" style={{ color: "#fff" }}>
                    {upgradedPlan.config?.duration_months} Months
                  </p>
                  <p
                    className="savings"
                    style={{ color: "#fff", textAlign: "right" }}
                  >
                    You save
                    <span className="percentage">
                      {" "}
                      ₹
                      {upgradedPlan.config?.original_price -
                        upgradedPlan.config?.discounted_price}{" "}
                      (
                      {Math.round(
                        ((upgradedPlan.config?.original_price -
                          upgradedPlan.config?.discounted_price) /
                          upgradedPlan.config?.original_price) *
                          100
                      )}
                      % off)
                    </span>
                  </p>
                </div>
              </div>
              <div className="popup-content" style={{ marginTop: "0px" }}>
                <p>You now have access for</p>
                <h3
                  style={{
                    color: "#FF8A00",
                    fontWeight: "700",
                    margin: "10px 0",
                  }}
                >
                  {upgradedPlan.config?.duration_months} months
                </h3>
              </div>
            </div>
            <div className="popup-footer">
              <button
                className="understood-btn"
                onClick={() => setUpgradeSuccessfulPopup(false)}
              >
                Continue to Dashboard
              </button>
            </div>
          </div>
        </div>
      )} */}


{/* {subscribeSuccessfulPopup && (
        <div className="popup-overlay">
          <div className="b2c-upgrade-subscription">
            <div className="popup-header">
              <h2></h2>
              <button
                className="close-btn"
                style={{ top: "0px" }}
                onClick={() => setUpgradeSuccessfulPopup(false)}
              >
                <RxCross2 />
              </button>
            </div>
            <Image
              src={B2cpopupOptionCheck}
              alt="PlantPopup"
              width={100}
              height={100}
            />
            <div className="popup-content" style={{ marginTop: "20px" }}>
              <h3
                style={{
                  color: "#5E5E5E",
                  marginBottom: "12px",
                  fontSize: "21px",
                  width: "95%",
                  margin: "0 auto",
                }}
              >
                Upgrade Successful!
              </h3>
              <p style={{ margin: "10px 0px" }}>
                Your subscription has been upgraded to our premium{" "}
                {upgradedPlan.title} 
                plan
              </p>
              <div
                className={`subscription-card ${upgradedPlan.name.replace(
                  "_",
                  "-"
                )}-card`}
                style={{ padding: "20px" }}
              >
                <div
                  className="subscription-card-left"
                  style={{ width: "100%", color: "#fff" }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <h3>{upgradedPlan.title}</h3>
                    <span
                      style={{
                        backgroundColor: "#fff",
                        color: "#8C4CCB",
                        padding: "4px 20px",
                        borderRadius: "3px",
                        fontWeight: "600",
                      }}
                    >
                      Active
                    </span>
                  </div>
                  <p className="duration" style={{ color: "#fff" }}>
                    {upgradedPlan.config?.duration_months} Months
                  </p>
                  <p
                    className="savings"
                    style={{ color: "#fff", textAlign: "right" }}
                  >
                    You save
                    <span className="percentage">
                      {" "}
                      ₹
                      {upgradedPlan.config?.original_price -
                        upgradedPlan.config?.discounted_price}{" "}
                      (
                      {Math.round(
                        ((upgradedPlan.config?.original_price -
                          upgradedPlan.config?.discounted_price) /
                          upgradedPlan.config?.original_price) *
                          100
                      )}
                      % off)
                    </span>
                  </p>
                </div>
              </div>
              <div className="popup-content" style={{ marginTop: "0px" }}>
                <p>You now have access for</p>
                <h3
                  style={{
                    color: "#FF8A00",
                    fontWeight: "700",
                    margin: "10px 0",
                  }}
                >
                  {upgradedPlan.config?.duration_months} months
                </h3>
              </div>
            </div>
            <div className="popup-footer">
              <button
                className="understood-btn"
                onClick={() => setUpgradeSuccessfulPopup(false)}
              >
                Continue to Dashboard
              </button>
            </div>
          </div>
        </div>
      )} */}
{subscribeSuccessfulPopup && planData && (
<SubscriptionSuccessPopup
  open={subscribeSuccessfulPopup}
  onClose={() => setSubscribeSuccessfulPopup(false)}
  plan={planData} // pass the plan object for the bought plan
  type="buy"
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
      {/* 
      <div className="popup-overlay">
        <div className="quiz-popup-box" style={{ minWidth: "500px" }}>
          <div
            className="popup-header"
            style={{ justifyContent: "flex-start" }}
          >
            <h2>Subscriptions</h2>
            <button className="close-btn">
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

            <div 
              className={`subscription-card yearly-card ${selectedPlan === 'yearly' ? 'active' : ''}`}
              onClick={() => handlePlanSelect('yearly')}
            >

              <div className="subscription-card-left">
                <h3>Yearly</h3>
                <p className="duration">12 Months</p>
                <p className="savings">
                  You save <span className="percentage"> ₹7,000 (60% off)</span>
                </p>
              </div>
              <div className="card-right">
                <div className="best-value-badge">
                  <Image
                    src={BestValue}
                    alt="Best Value"
                    width={120}
                    height={70}
                  />
                </div>
                <div className="pricing-box">
                  <div className="original-price-container">
                    <span className="original-price">₹12,000</span>
                    <Image
                      src={Originalpriceline}
                      alt="strikethrough"
                      width={60}
                      height={8}
                      className="price-strikethrough-img"
                    />
                  </div>
                  <div className="price-current-container">
                    <div className="current-price">₹4,999</div>
                    <div className="per-month">₹417 / month</div>
                  </div>
                </div>
              </div>
            </div>

            <div 
              className={`subscription-card half-yearly-card ${selectedPlan === 'half-yearly' ? 'active' : ''}`}
              onClick={() => handlePlanSelect('half-yearly')}
            >
              <div className="subscription-card-left">
                <h3>Half Yearly</h3>
                <p className="duration">6 Months</p>
                <p className="savings">
                  You save <span className="percentage"> ₹2,400 (40% off)</span>
                </p>
              </div>
              <div className="card-right">
                <div className="pricing-box">
                  <div className="original-price-container">
                    <span className="original-price">₹6,000</span>
                    <Image
                      src={Originalpriceline}
                      alt="strikethrough"
                      width={60}
                      height={8}
                      className="price-strikethrough-img"
                    />
                  </div>
                  <div className="price-current-container">
                    <div className="current-price">₹3,599</div>
                    <div className="per-month">₹600 / month</div>
                  </div>
                </div>
              </div>
            </div>

            <div 
                className={`subscription-card quarterly-card ${selectedPlan === 'quarterly' ? 'active' : ''}`}
                onClick={() => handlePlanSelect('quarterly')}
              >
              <div className="subscription-card-left">
                <h3>Quarterly</h3>
                <p className="duration">3 Months</p>
                <p className="savings">
                  You save <span className="percentage"> ₹750 (25% off)</span>
                </p>
              </div>
              <div className="card-right">
                <div className="pricing-box">
                  <div className="original-price-container">
                    <span className="original-price">₹3,000</span>
                    <Image
                      src={Originalpriceline}
                      alt="strikethrough"
                      width={60}
                      height={8}
                      className="price-strikethrough-img"
                    />
                  </div>
                  <div className="price-current-container">
                    <div className="current-price">₹2,249</div>
                    <div className="per-month">₹750 / month</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="total-section">
              <div className="total-line">
                <span>Total (incl. taxes)</span>
                <span className="total-amount">₹4,999</span>
              </div>
            </div>
          </div>

          <div className="popup-footer">
            <button className="understood-btn">Pay Now</button>
          </div>
        </div>
      </div>


 */}

      {/* 
      <div className="popup-overlay">
        <div
          className="quiz-popup-box"
          style={{ minWidth: "500px", maxHeight: "95vh" }}
        >
          <div
            className="popup-header"
            style={{ justifyContent: "space-between" }}
          >
            <h2>Upgrade plan</h2>

            <div style={{ position: "relative", right: "50px" , display:'flex', alignItems:'center'}}>
              <Image src={b2cpopupHelp} alt="help" width={20} height={20} />
              <span style={{marginLeft:'5px' , fontWeight:'700', color:'#FF8A00'}}>Contact us</span>
            </div>
            <button className="close-btn">
              <RxCross2 />
            </button>
          </div>

          <div className="subscription-content">
            <div className="current-plan-card">
              <div className="current-plan-header">
                <h3>Current Plan</h3>
                <div className="renewal-badge">Renews quarterly</div>
              </div>

              <div className="current-plan-price">₹417 / month</div>

              <div className="current-plan-dates">
                <div className="plan-duration-text">
                  <span className="calendar-icon">
                    <Image
                      src={b2cWhiteCalander}
                      alt="help"
                      width={20}
                      height={20}
                    />
                  </span>
                  24 Aug 2025 - 24 Oct 2025
                </div>
              </div>

              <div className="next-renewal">
                Next renewal date :{" "}
                <span style={{ fontWeight: "700" }}>24 Aug 2025</span>
              </div>
            </div>


            <div className="popular-plans-header">
              <h3>Popular plans</h3>
            </div>

            <div className="subscription-card yearly-card">
              <div className="subscription-card-left">
                <h3>Yearly</h3>
                <p className="duration">12 Months</p>
                <p className="savings">
                  You save <span className="percentage"> ₹7,000 (60% off)</span>
                </p>
              </div>
              <div className="card-right">
                <div className="best-value-badge">
                  <Image
                    src={BestValue}
                    alt="Best Value"
                    width={120}
                    height={70}
                  />
                </div>
                <div className="pricing-box">
                  <div className="original-price-container">
                    <span className="original-price">₹12,000</span>
                    <Image
                      src={Originalpriceline}
                      alt="strikethrough"
                      width={60}
                      height={8}
                      className="price-strikethrough-img"
                    />
                  </div>
                  <div className="price-current-container">
                    <div className="current-price">₹4,999</div>
                    <div className="per-month">₹417 / month</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="subscription-card half-yearly-card">
              <div className="subscription-card-left">
                <h3>Half Yearly</h3>
                <p className="duration">6 Months</p>
                <p className="savings">
                  You save <span className="percentage"> ₹2,400 (40% off)</span>
                </p>
              </div>
              <div className="card-right">
                <div className="pricing-box">
                  <div className="original-price-container">
                    <span className="original-price">₹6,000</span>
                    <Image
                      src={Originalpriceline}
                      alt="strikethrough"
                      width={60}
                      height={8}
                      className="price-strikethrough-img"
                    />
                  </div>
                  <div className="price-current-container">
                    <div className="current-price">₹3,599</div>
                    <div className="per-month">₹600 / month</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="subscription-card quarterly-card">
              <div className="subscription-card-left">
                <h3>Quarterly</h3>
                <p className="duration">3 Months</p>
                <p className="savings">
                  You save <span className="percentage"> ₹750 (25% off)</span>
                </p>
              </div>
              <div className="card-right">
                <div className="pricing-box">
                  <div className="original-price-container">
                    <span className="original-price">₹3,000</span>
                    <Image
                      src={Originalpriceline}
                      alt="strikethrough"
                      width={60}
                      height={8}
                      className="price-strikethrough-img"
                    />
                  </div>
                  <div className="price-current-container">
                    <div className="current-price">₹2,249</div>
                    <div className="per-month">₹750 / month</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="early-bird-offer">
              <p style={{ fontWeight: "700", color: "#8AB424" }}>
                Your previous balance of 750 has been adjusted.{" "}
              </p>
            </div>

            <div className="total-section">
              <div className="total-line">
                <span>Total (incl. taxes)</span>
                <span className="total-amount">₹4,999</span>
              </div>
            </div>
          </div>

          <div className="popup-footer">
            <button className="understood-btn">Pay Now</button>
          </div>
        </div>
      </div>
 */}

      {upgradePlanPopup && (
        <UpgradePlanPopup
          open={upgradePlanPopup}
          onClose={() => setUpgradePlanPopup(false)}
          plansData={isSubscriptionsData}
          selectedPlan={selectedPlan}
          onSelectPlan={handlePlanSelect}
          onPayNow={handlePayNowUpgrade}
          formatDate={formatDate}
          calculateRemainingAmount={calculateRemainingAmount}
        />
      )}
      {/* {upgradePlanPopup && (
        <div className="popup-overlay">
          <div
            className="quiz-popup-box"
            style={{ minWidth: "500px", maxHeight: "95vh" }}
          >
            <div
              className="popup-header"
              style={{ justifyContent: "space-between" }}
            >
              <h2>Upgrade plan</h2>
              <div
                style={{
                  position: "relative",
                  right: "50px",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Image src={b2cpopupHelp} alt="help" width={20} height={20} />
                <span
                  style={{
                    marginLeft: "5px",
                    fontWeight: "700",
                    color: "#FF8A00",
                  }}
                >
                  <Link
                    href="mailto:support@acadally.com"
                    style={{ color: "#ff8a00" }}
                  >
                    {" "}
                    Contact us
                  </Link>
                </span>
              </div>
              <button
                className="close-btn"
                onClick={() => setUpgradePlanPopup(false)}
              >
                <RxCross2 />
              </button>
            </div>

            <div className="subscription-content">
              
              <div className="current-plan-card">
                <div className="current-plan-header">
                  <h3>Current Plan</h3>
                  <div className="renewal-badge">
                    Renews{" "}
                    {isSubscriptionsData.current_plan?.title?.toLowerCase() ||
                      ""}
                  </div>
                </div>
                <div className="current-plan-price">
                  ₹{isSubscriptionsData.current_plan?.per_month} / month
                </div>
                <div className="current-plan-dates">
                  <div className="plan-duration-text">
                    <span className="calendar-icon">
                      <Image
                        src={b2cWhiteCalander}
                        alt="help"
                        width={20}
                        height={20}
                      />
                    </span>
                    {formatDate(
                      isSubscriptionsData.current_plan?.current_start
                    )}{" "}
                    -{" "}
                    {formatDate(isSubscriptionsData.current_plan?.current_end)}
                  </div>
                </div>
                <div className="next-renewal">
                  Next renewal date :{" "}
                  <span style={{ fontWeight: "700" }}>
                    {formatDate(
                      dayjs
                        .unix(isSubscriptionsData.current_plan?.charge_at)
                        .add(1, "day")
                        .unix()
                    )}
                  </span>
                </div>
              </div>

              
              <div className="popular-plans-header">
                <h3>Popular plans</h3>
              </div>

              {isSubscriptionsData.available_plans
                ?.slice()
                .sort((a, b) => {
                  const order = { yearly: 1, half_yearly: 2, quarterly: 3 };
                  return (order[a.name] || 99) - (order[b.name] || 99);
                })
                .map((plan, idx) => (
                  <div
                    key={plan.name}
                    className={`subscription-card ${plan.name.replace(
                      "_",
                      "-"
                    )}-card ${selectedPlan === plan.name ? "active" : ""}`}
                    onClick={() => handlePlanSelect(plan.name)}
                  >
                    <div className="subscription-card-left">
                      <h3>{plan.title}</h3>
                      <p className="duration">
                        {plan.config?.duration_months} Months
                      </p>
                      <p className="savings">
                        You save{" "}
                        <span className="percentage">
                          ₹
                          {plan.config?.original_price &&
                          plan.config?.discounted_price
                            ? plan.config.original_price -
                              plan.config.discounted_price
                            : 0}{" "}
                          (
                          {plan.config?.original_price &&
                          plan.config?.discounted_price
                            ? Math.round(
                                ((plan.config.original_price -
                                  plan.config.discounted_price) /
                                  plan.config.original_price) *
                                  100
                              )
                            : 0}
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
                            ₹{plan.config?.original_price}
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
                            ₹{plan.config?.discounted_price}
                          </div>
                          <div className="per-month">
                            ₹
                            {plan.config?.discounted_price &&
                            plan.config?.duration_months
                              ? Math.round(
                                  plan.config.discounted_price /
                                    plan.config.duration_months
                                )
                              : "-"}{" "}
                            / month
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              {isSubscriptionsData?.amount > 0 && (
                <div className="early-bird-offer">
                  <p style={{ fontWeight: "700", color: "#8AB424" }}>
                    As part of your upgrade, a prorated refund of ₹
                    {isSubscriptionsData?.amount} will be processed based on the
                    unused time remaining on your current subscription.
                  </p>
                </div>
              )}
              <div className="total-section">
                <div className="total-line">
                  <span>Total (incl. taxes)</span>

                  <span className="total-amount">
                    ₹
                    {(() => {
                      // Find the selected plan object
                      const selected =
                        isSubscriptionsData.available_plans?.find(
                          (p) => p.name === selectedPlan
                        ) || isSubscriptionsData.available_plans?.[0];

                      if (!selected || !selected.config) return "-";

                      // Get current plan info
                      const currentPlan = isSubscriptionsData.current_plan;

                      // Calculate remaining value of current plan
                      let remainingAmount = 0;
                      if (
                        currentPlan &&
                        currentPlan.current_start &&
                        currentPlan.current_end &&
                        currentPlan.discounted_price
                      ) {
                        remainingAmount = calculateRemainingAmount(
                          currentPlan.current_start,
                          currentPlan.current_end,
                          currentPlan.discounted_price
                        );
                      }

                      // Calculate the difference (upgrade price)
                      const upgradeAmount = selected.config.discounted_price;
                      console.log("Upgrade Amount:", upgradeAmount);
                      // If upgradeAmount is negative or zero, show selected plan price (for downgrade or same plan)
                      return upgradeAmount > 0
                        ? upgradeAmount
                        : selected.config.discounted_price;
                    })()}
                  </span>
                </div>
              </div>
            </div>

            <div className="popup-footer">
              <button
                className="understood-btn"
                onClick={() => handlePayNowUpgrade()}
              >
                Pay Now
              </button>
            </div>
          </div>
        </div>
      )} */}

      {/* =============================================== */}
      {/* --------- Subscription Active Popup --------- */}
      {/* ============================================= */}

      {subscriptionActivePopup && (
        <div className="popup-overlay">
          <div
            className="b2c-subscription-action"
            style={{ minWidth: "500px", maxHeight: "95vh" }}
          >
            <div
              className="popup-header"
              style={{ justifyContent: "space-between" }}
            >
              <h2>Subscription active</h2>
              <button
                className="close-btn"
                onClick={() => setSubscriptionActivePopup(false)}
              >
                <RxCross2 />
              </button>
            </div>

            <div className="subscription-content">
              <span>
                <Image
                  src={b2cSubscriptionActive}
                  alt="Subscription Active"
                  width={300}
                  height={230}
                />
              </span>
              <div className="subscription-active-text">
                <p>You have an active subscription which is</p>
                <p>
                  valid till{" "}
                  <span className="expiry-date">
                    {new Date(userData.current_end * 1000).toLocaleDateString(
                      "en-GB",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      }
                    )}
                  </span>
                </p>
              </div>
              <div className="subscription-question">
                <h3>Are you sure you still wish to cancel now?</h3>
              </div>

              <div className="support-info">
                <p className="support-text">
                  Need Help? Contact :{" "}
                  <span className="support-email">
                    <Link href="mailto:support@acadally.com">
                      {" "}
                      support@acadally.com
                    </Link>
                  </span>
                </p>
                <p className="support-subtext">
                  and we&apos;ll reach out to you
                </p>
              </div>
            </div>

            <div className="quiz-popup-btn">
              <button
                className="cancel-btn"
                onClick={() => {
                  setSubscriptionActivePopup(false);
                  setCancelSubscriptionfeedbackPopup(true);
                }}
              >
                Next
              </button>
              <button
                className="yes-btn"
                onClick={() => setSubscriptionActivePopup(false)}
              >
                Don’t wish to cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {deletesubscriptionActivePopup && (
        <div className="popup-overlay">
          <div
            className="b2c-subscription-action"
            style={{ minWidth: "500px", maxHeight: "95vh" }}
          >
            <div
              className="popup-header"
              style={{ justifyContent: "space-between" }}
            >
              {userData?.is_valid_plan === true &&
              (userData?.plan_name === "yearly" ||
                userData?.plan_name === "half_yearly" ||
                userData?.plan_name === "quarterly") ? (
                <h2>Subscription active</h2>
              ) : (
                <h2>Confirm Deletion?</h2>
              )}

              <button
                className="close-btn"
                onClick={() => setdeletesubscriptionActivePopup(false)}
              >
                <RxCross2 />
              </button>
            </div>

            <div className="subscription-content">
              <span>
                <Image
                  src={b2cSubscriptionActive}
                  alt="Subscription Active"
                  width={300}
                  height={230}
                />
              </span>
              <div className="subscription-active-text">
                {userData?.is_valid_plan === true &&
                (userData?.plan_name === "yearly" ||
                  userData?.plan_name === "half_yearly" ||
                  userData?.plan_name === "quarterly") ? (
                  <>
                    <p>You have an active subscription which is</p>
                    <p>
                      valid till{" "}
                      <span className="expiry-date">
                        {userData.current_end
                          ? new Date(
                              userData.current_end * 1000
                            ).toLocaleDateString("en-GB", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })
                          : "-"}
                      </span>
                    </p>
                  </>
                ) : (
                  <p>
                    We&apos;re sad to see you go and we&apos;d love for you to
                    experience AcadAlly fully.
                  </p>
                )}
              </div>
              <div className="subscription-question">
                <h3>Are you sure you wish to delete your account?</h3>
              </div>

              <div className="support-info">
                <p className="support-text">
                  Need Help? Contact :{" "}
                  <span className="support-email">
                    <Link href="mailto:support@acadally.com">
                      {" "}
                      support@acadally.com
                    </Link>
                  </span>
                </p>
                <p className="support-subtext">
                  and we&apos;ll reach out to you
                </p>
              </div>
            </div>

            <div className="quiz-popup-btn">
              <button
                className="cancel-btn"
                onClick={() => {
                  setdeletesubscriptionActivePopup(false);
                  setdeleteSubscriptionfeedbackPopup(true);
                }}
              >
                Delete
              </button>
              <button
                className="yes-btn"
                onClick={() => setdeletesubscriptionActivePopup(false)}
              >
                Don&apos;t wish to delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* ---------------- Free Trial period ----------------- */}
      {/* ==================================================== */}

      {/* 
            <div className="popup-overlay">
              <div
                className="b2c-subscription-action"
                style={{ minWidth: "500px", maxHeight: "95vh" }}
              >
                <div
                  className="popup-header"
                  style={{ justifyContent: "space-between" }}
                >
                  <h2>Free Trial period active</h2>
                  <button className="close-btn">
                    <RxCross2 />
                  </button>
                </div>

                <div className="subscription-content">
                  <span>
                    <Image
                      src={FreetrialON}
                      alt="Subscription Active"
                      width={300}
                      height={230}
                    />
                  </span>
                  <div className="subscription-active-text">
                    <p style={{width:'80%' , margin:'0 auto'}}>You’re on a free trial which will expire in <span className="expiry-date"> 30 days </span> and we’d love for you to experience Acadally fully.</p>
                  </div>

                  <div className="subscription-question">
                    <h3>Are you sure you wish to delete your account?</h3>
                  </div>

                  <div className="support-info">
                    <p className="support-text">
                      Need Help? Contact :{" "}
                      <span className="support-email">support@acadally.com</span>
                    </p>
                    <p className="support-subtext">and we'll reach out to you</p>
                  </div>
                </div>

                <div className="quiz-popup-btn">
                  <button className="cancel-btn">Delete</button>
                  <button className="yes-btn">Don’t wish to delete</button>
                </div>
              </div>
            </div>
          */}

      {/* ====================================== */}
      {/* --------- Welcome Back Popup --------- */}
      {/* ====================================== */}

      {/* 
                <div className="modal-overlay">
                    <div className="std-modal-content" style={{ maxWidth: "450px", maxHeight: "95vh" }}>
                      <div className="modal-body">
                        <h2 style={{margin:'15px 0' , fontSize:'30px'}}>Welcome Back!</h2>
                        <p >We’re delighted to have you onboard!</p>
                        <Image src={WelcomePopup} alt="Badge Popup" className="popup-img" />
                        <p className="modal-badge-description" style={{color:'#535353', width:'70%', margin:'0 auto', marginBottom:'20px', fontSize:'18px'}}>
                          Thank you for coming back and cancelling your deletion.
                        </p>
                        <button className="claim-btn" >
                        Continue
                        </button>
                      </div>
                    </div>
                  </div>
          */}

      {/* =========================================== */}
      {/* --------- Account Deletion Popup --------- */}
      {/* =========================================== */}

      {deleteAccountmsg && (
        <div className="popup-overlay">
          <div className="report-popup-box" style={{ maxWidth: "450px" }}>
            <div
              className="popup-header"
              style={{ justifyContent: "space-between" }}
            >
              <h2>Delete Account</h2>
              <button
                className="close-btn"
                onClick={() => setDeleteAccountmsg(false)}
              >
                <RxCross2 />
              </button>
            </div>
            <div
              style={{
                marginTop: "20px",
                textAlign: "left",
                marginBottom: "20px",
                color: "#5E5E5E",
              }}
            >
              <ul style={{ paddingLeft: "20px", lineHeight: "2" }}>
                {userData?.is_valid_plan === true &&
                (userData?.plan_name === "yearly" ||
                  userData?.plan_name === "half_yearly" ||
                  userData?.plan_name === "quarterly") ? (
                  <>
                    <li>We recommend signing out to save your progress</li>
                    <li>Log in during these 30 days to cancel deletion.</li>
                    <li>Log in during these 30 days to cancel deletion.</li>
                    <li>
                      Type{" "}
                      <span style={{ color: "#FF4444", fontWeight: "bold" }}>
                        &apos;delete&apos;
                      </span>{" "}
                      in the box to delete your account.
                    </li>
                  </>
                ) : (
                  <>
                    <li>We recommend signing out to save your progress</li>
                    <li>Log in during these 30 days to cancel deletion.</li>
                    <li>Log in during these 30 days to cancel deletion.</li>
                    <li>
                      Type{" "}
                      <span style={{ color: "#FF4444", fontWeight: "bold" }}>
                        &apos;delete&apos;
                      </span>{" "}
                      in the box to delete your account.
                    </li>
                  </>
                )}
              </ul>
            </div>
            <div style={{ marginTop: "20px", textAlign: "left" }}>
              <p style={{ marginBottom: "10px" }}>Type “delete”</p>
              <input
                value={textareaValue}
                onChange={(e) => setTextareaValue(e.target.value)}
                placeholder="Type here"
                // rows="4"
                className="report-textarea"
              />
            </div>
            <div className="quiz-popup-btn">
              <button
                className="cancel-btn"
                onClick={() => {
                  localStorage.clear();
                  router.push("/login/student");
                }}
              >
                Sign out
              </button>
              <button
                className="yes-btn"
                disabled={textareaValue.trim() !== "delete"}
                style={{
                  opacity: textareaValue.trim() !== "delete" ? 0.5 : 1,
                  cursor:
                    textareaValue.trim() !== "delete"
                      ? "not-allowed"
                      : "pointer",
                }}
                onClick={() => {
                  handleDeleteAccount();
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================== */}
      {/* --------- Account Deletion Request Popup --------- */}
      {/* ================================================== */}

      {accountDeletionRequestPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <div
              className="popup-header"
              style={{ width: "70%", margin: "0 auto" }}
            >
              <h2>Your account deletion request is successful</h2>
            </div>
            <div className="popup-center" style={{ margin: "20px 0px " }}>
              <Image
                src={DeletionRequest}
                alt="Readiness Pink"
                className="progress-popup-icon"
              />
            </div>
            <div className="popup-content" style={{ marginTop: "0px" }}>
              <p>
                You&apos;ve been part of our journey — it&apos;s hard to say
                goodbye. Come back anytime!
              </p>
              <h3 style={{ color: "#FD6845", margin: "20px 0" }}>
                Log in the next 30 days to cancel it.
              </h3>
            </div>
          </div>
        </div>
      )}

      {/* ================================================ */}
      {/* --------- Subscription Cancelled Popup --------- */}
      {/* ================================================ */}

      {showCancelSuccessPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <div className="popup-header">
              <h2>Subscription cancelled</h2>
            </div>
            <div className="popup-center" style={{ margin: "20px 0px " }}>
              <Image
                src={SubscriptionCancel}
                alt="Subscription Cancel"
                className="progress-popup-icon"
              />
            </div>
            <div className="popup-content" style={{ marginTop: "0px" }}>
              <p>
                Your subscription has been cancelled <br></br>
                You can still continue using AcadAlly till -{" "}
              </p>
              <h3 style={{ color: "#FD6845", margin: "20px 0" }}>
                {userData?.current_end
                  ? new Date(userData.current_end * 1000).toLocaleDateString(
                      "en-GB",
                      {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                      }
                    )
                  : "-"}
              </h3>
            </div>
            <div className="popup-footer">
              <button
                className="understood-btn"
                onClick={() => {
                  setShowCancelSuccessPopup(false);
                }}
              >
                Okay
              </button>
            </div>
          </div>
        </div>
      )}

      {isLoader ? <Loader /> : ""}
    </div>
  );
};

export default SubscriptionDetails;
