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
import Down from "../../../../public/images/studentimg/down.svg";
import FAQ from "../../../../public/images/studentimg/FeedbackFAQ.svg";
import b2cSubscriptionActive from "../../../../public/images/studentimg/b2cSubscriptionActive.svg";
import DeletionRequest from "../../../../public/images/studentimg/deletionRequest.svg";
import SubscriptionCancel from "../../../../public/images/studentimg/subscriptionCancel.svg";
import axiosInstance from "../../auth";
import SubscriptionSuccessPopup from "../../components/studentcomponent/modal/SubscriptionSuccessPopup";
import { toast } from "react-toastify";
import Calander from "../../../../public/images/studentimg/b2cwhitecalander_icon.svg";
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
import { useUpgradeSubscription } from "../../components/studentcomponent/studentapi/useUpgradeSubscription";
import { useSubscriptionPayment } from "../../components/studentcomponent/studentapi/useSubscriptionPayment";
import ErrorPopup from "../../components/studentcomponent/modal/ErrorPopup";
import { reportIssueApi } from "../../components/studentcomponent/studentapi/reportIssueApi";
import moengage from "@moengage/web-sdk";
import { createPortal } from "react-dom";

const faqList = [
  {
    question: "Can I upgrade my plan if I already have an active subscription?",
    answer: `
        Yes you can upgrade to a higher plan even if you already have an active subscription.
      `,
  },
  {
    question: "What happens to my present subscription if I upgrade my plan?",
    answer: `The amount for the remaining days of your present subscription will be refunded and the expiry date of your subscription will be updated.`,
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
  const [subscribeSuccessfulPopup, setSubscribeSuccessfulPopup] =
    useState(false);
  const [planData, setPlanData] = useState(null);
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoaderApi, setIsLoaderApi] = useState(false);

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
    getPlans: () => isSubscriptionsData?.available_plans || [],
    getCurrentSubscriptionId: () =>
      isSubscriptionsData.current_plan?.subscription_id,
    getUserData: () => userData,
    onClosePopup: () => setUpgradePlanPopup(false),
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

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const response = await axiosInstance.get("/studentapis/get_plans");

        setIsSubscriptionsData(response?.data?.data);
      } catch (error) {
        showApiError(`/studentapis/get_plans`, error);
        console.error("Error fetching plans:", error);
      }
    };

    fetchPlans();
  }, [reCallUserData]);

  const formatDate = (timestamp) => {
    if (!timestamp) return "-";
    return dayjs.unix(timestamp).format("DD MMM YYYY");
  };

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
      // showApiError(`/studentapis/send_my_otp`, error);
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
      const response = await axiosInstance.post("/studentapis/delete_request", {
        otp: parseInt(otp, 10),
      });
      if (
        response.data &&
        response.data.status &&
        response.data.status.toLowerCase() == "success"
      ) {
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
      // showApiError(`/studentapis/delete_request`, error, {
      //   otp: parseInt(otp, 10),
      // });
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
          showApiError(`/studentapis/fetch_user_detail`, fetchError);
        }
        setReCallUserData((prev) => (prev === 1 ? 0 : 1));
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

  const handleGoBack = () => {
    setIsLoader(true);
    router.push(`/student/profile`);
  };

  const handleFeedbackNext = async (value) => {
    const feedbackData = {
      selectedFeedbacks,
      feedbackText: selectedFeedbacks.includes("other") ? feedbackText : "",
      experienceText,
    };

    let valid = true;
    setOtherTextError("");
    setExperienceTextError("");

    // Validate "Other" field if shown
    if (selectedFeedbacks.includes("other")) {
      const charCount = otherText.trim().length;
      if (!otherText.trim()) {
        setOtherTextError("This field is required.");
        toast.error("Please fill in the 'Other' field.");
        valid = false;
      } else if (charCount < 20) {
        setOtherTextError("Please enter at least 20 characters.");
        toast.error(
          "Please enter at least 20 characters in the 'Other' field."
        );
        valid = false;
      }
    }

    // Validate Experience field (always shown)
    const expWordCount = experienceText.trim().length;
    if (!experienceText.trim()) {
      setExperienceTextError("This field is required.");
      toast.error("Please share your experience (minimum 20 characters).");
      valid = false;
    } else if (expWordCount < 20) {
      setExperienceTextError("Please enter at least 20 characters.");
      toast.error("Please enter at least 20 characters in your experience.");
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

    try {
      const response = await axiosInstance.post(
        "/studentapis/insert_info_delete",
        { items: selectedTexts }
      );

      // Call OTP API after successful feedback insert
      if (value == 0) {
        try {
          const otpResponse = await axiosInstance.get(
            "studentapis/send_my_otp"
          );

          if (
            otpResponse &&
            otpResponse.data &&
            otpResponse.data.status === "Success"
          ) {
            setCancelSubscriptionfeedbackPopup(false);
            setOtpSubscriptionPopup(true);
          }
        } catch (otpError) {
          // showApiError(`/studentapis/send_my_otp`, otpError);
          console.error("OTP send error:", otpError);
          // Optionally show an error message here
        }
      } else {
        setdeleteSubscriptionfeedbackPopup(false);
        setCancelSubscriptionfeedbackPopup(false);
        setSubscriptionActivePopup(false);
        setdeletesubscriptionActivePopup(false);
        setDeleteAccountmsg(true);
      }
    } catch (error) {
      showApiError(`/studentapis/insert_info_delete`, error, {
        items: selectedTexts,
      });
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
    setSubscriptionActivePopup(true);
  };

  const handleDeleteAccount = async () => {
    setOtpInputs(["", "", "", "", "", ""]);
    if (textareaValue.trim() !== "delete") return;
    try {
      const otpResponse = await axiosInstance.get("studentapis/send_my_otp");

      if (otpResponse?.data && otpResponse?.data?.status == "Success") {
        setDeleteAccountmsg(false);
        setdeleteOtpSubscriptionPopup(true);
      }
    } catch (otpError) {
      showApiError(`/studentapis/send_my_otp`, otpError);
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
    return Math.round(remainingAmount);
  }

  return (
    <div className="raiseAticket">
      <div className="subscription-header">
        <div className="profile-back-arrow" style={{ margin: "0" }}>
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

      {/* ========================================= */}
      {userData?.is_valid_plan === true &&
        userData?.status === "active" &&
        userData?.subscription_id ? (
        <div className="SubscriptionCurrentGreen">
          <div className="payment-card-header">
            <div className="plan-info" style={{ width: "100%" }}>
              <h3 className="currentPlan">
                Current Plan
                {userData?.cancel_at_cycle_end === false && (
                  <span className="Renews">
                    Renews{" "}
                    {/* {userData.plan_name === "yearly"
                      ? "yearly"
                      : userData.plan_name === "half_yearly"
                      ? "half yearly"
                      : userData.plan_name === "quarterly"
                      ? "quarterly"
                      : userData.plan_name} */}
                    {userData?.plan_type
                      ? userData.plan_type.charAt(0).toUpperCase() + userData.plan_type.slice(1).toLowerCase()
                      : ""
                    }
                  </span>
                )}
              </h3>

              {userData?.cancel_at_cycle_end === false && (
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
              )}
            </div>
          </div>
          {(() => {
            // const planMap = {
            //   yearly: { label: "yearly", multiplier: 12, months: 12 },
            //   half_yearly: { label: "half yearly", multiplier: 6, months: 6 },
            //   quarterly: { label: "quarterly", multiplier: 3, months: 3 },
            //   monthly: { label: "monthly", multiplier: 1, months: 1 },
            // };
            // const plan = planMap[userData?.plan_name];
            // if (!plan || !userData?.per_month) return "—";
            // const total = userData.per_month * plan.multiplier;
            return (
              <>
                <p style={{ fontSize: "21px", fontWeight: "700", margin: "10px 0 5px 0" }}>
                  {userData?.user_plan_name}
                </p>
                <p>
                  ₹{userData?.per_month} / month
                </p>
              </>
            );
          })()}
          {/* <p className="plan-price">₹{userData.per_month || "-"} / month</p> */}
          <div className="payment-card-body" style={{ marginTop: "20px" }}>
            <div className="payment-date">
              <Image
                src={Calander}
                alt="Calendar Icon"
                width={20}
                height={20}
              />
              <span className="payment-label">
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
              {!(userData?.plan_access?.chat_bot_access == true &&
                userData?.plan_access?.video_access == true &&
                userData?.plan_access?.unlimited_revision_access == true) ? (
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
                onClick={() => {
                  // Find highest plan (assume yearly > half_yearly > quarterly)
                  const plans = isSubscriptionsData?.available_plans || [];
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

      <div className="sub-faq-container">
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
        createPortal(<div style={{ zIndex: 10000 }} className="popup-overlay">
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
                  className={`dlt-feedback-option ${selectedFeedbacks.includes(option.id) ? "selected" : ""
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
              <p>How can we make you stay? *</p>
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
                Don’t wish to cancel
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
        </div>, document.body)
      )}

      {deleteSubscriptionfeedbackPopup && (
        createPortal(<div style={{ zIndex: 10000 }} className="popup-overlay">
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
                  className={`dlt-feedback-option ${selectedFeedbacks.includes(option.id) ? "selected" : ""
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
              <p>How can we make you stay? *</p>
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
                Don’t wish to Delete
              </button>
            </div>
          </div>
        </div>, document.body)
      )}

      {/* =================================================== */}
      {/* -------------- OTP Verification --------------- */}
      {/* =================================================== */}

      {otpSubscriptionPopup && (
        createPortal(<div style={{ zIndex: 10000 }} className="popup-overlay">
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
                  marginBottom: "5px",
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
              {otpError && (
                <div className="error-message" style={{ marginTop: "4px" }}>
                  {otpError}
                </div>
              )}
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
        </div>, document.body)
      )}

      {deleteOtpSubscriptionPopup && (
        createPortal(<div style={{ zIndex: 10000 }} className="popup-overlay">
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
                  marginBottom: "5px",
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
              {otpError && (
                <div className="error-message" style={{ marginTop: "4px" }}>
                  {otpError}
                </div>
              )}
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
        </div>, document.body)
      )}

      {isSubscriptionsPopup && (
        <SubscriptionPopup
          // open={isSubscriptionsPopup}
          // onClose={() => setIsSubscriptionsPopup(false)}
          // plansData={isSubscriptionsData}
          // selectedPlan={selectedPlan}
          // onSelectPlan={handlePlanSelect}
          // // onPayNow={() => handlePayNow(selectedPlan, userData)}
          // onPayNow={(appliedCoupon) =>
          //   handlePayNow(selectedPlan, userData, appliedCoupon)
          // }
          open={isSubscriptionsPopup}
          onClose={() => setIsSubscriptionsPopup(false)}
          plansData={isSubscriptionsData}
          onPayNow={(planId, appliedCoupon, amount) => {
            handlePayNow(planId, appliedCoupon, amount);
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
      {upgradeSuccessfulPopup && planData && (
        <SubscriptionSuccessPopup
          open={upgradeSuccessfulPopup}
          onClose={() => setUpgradeSuccessfulPopup(false)}
          plan={planData}
          type="upgrade"
        />
      )}




      {/* 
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
        /> */}

      {upgradePlanPopup && (
        <UpgradePlanPopup
          open={upgradePlanPopup}
          onClose={() => setUpgradePlanPopup(false)}
          plansData={isSubscriptionsData}
          selectedPlan={selectedPlan}
          onSelectPlan={handlePlanSelect}
          // onPayNow={handlePayNowUpgrade}
          // onPayNow={() => handlePayNowUpgrade(selectedPlan)}
          onPayNow={(new_plan_id, appliedCoupon, amount) =>
            handlePayNowUpgrade(new_plan_id, appliedCoupon, amount)
          }
          formatDate={formatDate}
          calculateRemainingAmount={calculateRemainingAmount}
        />
      )}

      {/* =============================================== */}
      {/* --------- Subscription Active Popup --------- */}
      {/* ============================================= */}

      {subscriptionActivePopup && (
        createPortal(<div style={{ zIndex: 10000 }} className="popup-overlay">
          <div
            className="b2c-subscription-action popupHeightResp"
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
                  setOtpError("");
                  setOtpErrorClass(false);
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
        </div>, document.body)
      )}

      {deletesubscriptionActivePopup && (
        createPortal(<div style={{ zIndex: 10000 }} className="popup-overlay">
          <div
            className="b2c-subscription-action popupHeightResp"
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
        </div>, document.body)
      )}

      {/* =========================================== */}
      {/* --------- Account Deletion Popup --------- */}
      {/* =========================================== */}

      {deleteAccountmsg && (
        createPortal(<div style={{ zIndex: 10000 }} className="popup-overlay">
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
        </div>, document.body)
      )}

      {/* ================================================== */}
      {/* --------- Account Deletion Request Popup --------- */}
      {/* ================================================== */}

      {accountDeletionRequestPopup && (
        createPortal(<div style={{ zIndex: 10000 }} className="popup-overlay">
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

      {/* ================================================ */}
      {/* --------- Subscription Cancelled Popup --------- */}
      {/* ================================================ */}

      {showCancelSuccessPopup && (
        createPortal(<div style={{ zIndex: 10000 }} className="popup-overlay">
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
        </div>, document.body)
      )}

      {isLoader || isApiLoader || isApiLoaderUp || isApiLoaderUp ? <Loader /> : ""}

    </div>
  );
};

export default SubscriptionDetails;
