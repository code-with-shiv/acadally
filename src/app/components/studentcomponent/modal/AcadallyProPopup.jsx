import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { RxCross2 } from "react-icons/rx";
import BestValue from "../../../../../public/images/studentimg/bestValue_banner.svg";
import Originalpriceline from "../../../../../public/images/studentimg/originalpriceline.svg";
import B2cdiscountpercent from "../../../../../public/images/studentimg/b2cdiscountpercent.svg";
import EliteSmartProUpgradePopup from "./EliteSmartProUpgradePopup";

import { readUrl } from "../../../components/studentcomponent/studentapi/videoslist";
import { getStudentPlans } from "../../../components/studentcomponent/studentapi/studentapis";

import Feature1 from "../../../../../public/images/studentimg/academic1.svg";
import Feature2 from "../../../../../public/images/studentimg/academic2.svg";
import Feature3 from "../../../../../public/images/studentimg/academic3.svg";
import Feature4 from "../../../../../public/images/studentimg/academic4.svg";
import lockVideoIcon from "../../../../../public/images/studentimg/lockVideoIcon.svg";
import EliteUpgrade from "../../../../../public/images/studentimg/eliteUpgrade.svg";
import SmartUpgrade from "../../../../../public/images/studentimg/smartUpgrade.svg";
import ProUpgrade from "../../../../../public/images/studentimg/proUpgrade.svg";
import { on } from "events";
import CurrentPlanwallet from "../../../../../public/images/studentimg/currentPlanwallet.svg";
import CurrentPlancalender from "../../../../../public/images/studentimg/currentPlancalender.svg";
import InfoTooltip from "../../../../../public/images/studentimg/InfoTooltip.svg";
import axiosInstance from "../../../auth";

const AcadallyProPopup = ({ open, onClose, setShowPlanPopup,handleVasPayNow,isVasApiLoader}) => {
  const [activeTooltip, setActiveTooltip] = useState(null);
  const [videoUrlData, setVideoUrlData] = useState(null);

  const [plansData, setPlansData] = useState(null); // Add this
  const [isLoadingPlans, setIsLoadingPlans] = useState(false); // Add this

  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showEliteSmartProPopup, setShowEliteSmartProPopup] = useState(false);
  const [selectedPlanType, setSelectedPlanType] = useState(null);
  // Add this state after your existing state declarations:
  const [activePlan, setActivePlan] = useState(null);

  const [couponCode, setCouponCode] = useState("");
  const [currentPlan, setCurrentPlan] = useState(null);
  const [planContent, setPlanContent] = useState({});
  const [planType, setPlanType] = useState("");

  const tooltipRef = useRef(null);
  const iconRefs = useRef({});

  const [couponStatus, setCouponStatus] = useState(""); // "success", "error", ""
const [couponMessage, setCouponMessage] = useState("");
const [appliedCoupon, setAppliedCoupon] = useState("");
const [couponDiscount, setCouponDiscount] = useState(0);
const [isApplying, setIsApplying] = useState(false);

  const [showOrderSummary, setShowOrderSummary] = useState(false);
const toggleOrderSummary = () => {
    setShowOrderSummary(!showOrderSummary);
  };



  
// Update useEffect:
useEffect(() => {
  if (open) {

    clearCouponState(); // Clear coupon state when popup opens
  }
}, [open]);

  // Add these functions after your existing helper functions:

  const formatDateForUpgrade = (dateString) => {
    if (!dateString) return "August 2025 to July 2026";

    // Convert "31032026" to readable format
    const year = dateString.substring(4);
    const prevYear = (parseInt(year) - 1).toString();

    return `August ${prevYear} to July ${year}`;
  };

  // Get plan-specific content
  const getPlanContent = (planType) => {
    switch (planType) {
      case "smart":
        return {
          image: SmartUpgrade,
          title: "With Smart, You Can:",
          highlightClass: "b2b-feature-smarthighlight",
          amountSectionClass: "b2b-smart-amount-section",
          payButtonClass: "b2b-smart-paynow-btn",
          termsClass: "b2b-smart-terms-text",
        };
      case "pro":
        return {
          image: ProUpgrade,
          title: "With Pro, You Can:",
          highlightClass: "b2b-feature-prohighlight",
          amountSectionClass: "b2b-pro-amount-section",
          payButtonClass: "b2b-pro-paynow-btn",
          termsClass: "b2b-pro-terms-text",
        };
      case "elite":
      default:
        return {
          image: EliteUpgrade,
          title: "With Elite, You Can:",
          highlightClass: "b2b-feature-elitehighlight",
          amountSectionClass: "b2b-elite-amount-section",
          payButtonClass: "b2b-elite-paynow-btn",
          termsClass: "b2b-elite-terms-text",
        };
    }
  };

  // const handleApplyCoupon = () => {
  //   console.log("Applying coupon:", couponCode);
  //   // Add your coupon logic here
  // };



  const handleRemoveCoupon = () => {
  clearCouponState();
};

const calculateLimitedTimeDiscount = () => {
  if (!currentPlan) return 0;
  return currentPlan.strike_price - currentPlan.plan_price;
};

const calculateFinalTotal = () => {
  if (!currentPlan) return 0;
  return Math.max(0, currentPlan.plan_price - couponDiscount);
};

  const handleApplyCoupon = async () => {
  if (!couponCode.trim()) {
    setCouponStatus("error");
    setCouponMessage("Please enter a coupon code");
    return;
  }
  
  setIsApplying(true);
  setCouponStatus(""); // Reset status
  
  try {
    // Get the current selected plan's price
    const amount = currentPlan?.plan_price || 0;

    console.log("Applying coupon for:", {
      coupon_code: couponCode.trim(),
      amount: amount,
      plan: currentPlan?.plan_name
    });

    // API call to check coupon
    const response = await axiosInstance.post("/studentapis/check_coupon", {
      coupon_code: couponCode.trim(),
      amount: amount,
      is_b2b: true,
    });

    console.log("Coupon API response:", response.data);

    if (
      response?.data?.status?.toLowerCase() === "success" &&
      response?.data?.data?.valid === true
    ) {
      setCouponStatus("success");
      setAppliedCoupon(couponCode.trim());
      setCouponCode(`"${couponCode.trim()}" Coupon Applied!`);
      setCouponMessage(`"${couponCode.trim()}" Coupon Applied!`);
      setCouponDiscount(response.data.data.value || 0);
    } else {
      setCouponStatus("error");
      setAppliedCoupon("");
      setCouponMessage(response.data.message || "Invalid Coupon Code");
      setCouponDiscount(0);
    }
  } catch (error) {
    console.error("Coupon validation error:", error);
    setCouponStatus("error");
    setAppliedCoupon("");
    setCouponMessage(error.response?.data?.message || "Invalid Coupon Code");
    setCouponDiscount(0);
  } finally {
    setIsApplying(false);
  }
};


  const handleTooltipClick = (id, e) => {
    e.stopPropagation();
    setActiveTooltip((prev) => (prev === id ? null : id));
  };

  const handlePlanSelect = (planType) => {
    setSelectedPlan(planType);
  };

  const handleCardClick = (planType) => {
    setActivePlan(planType);
    setSelectedPlanType(planType);
    setPlanType(planType);

    // Get current plan data
    const plan = getPlanByName(
      planType.charAt(0).toUpperCase() + planType.slice(1)
    );
    setCurrentPlan(plan);

    // Get plan content
    const content = getPlanContent(planType);
    setPlanContent(content);

  // Reset coupon state when selecting a new plan
  clearCouponState();
    // setShowEliteSmartProPopup(true);
  };

  const clearCouponState = () => {
  setCouponCode("");
  setCouponStatus("");
  setCouponMessage("");
  setAppliedCoupon("");
  setCouponDiscount(0);
};

  const handleCloseEliteSmartProPopup = () => {
   setShowEliteSmartProPopup(false);
  setSelectedPlanType(null);
  setActivePlan(null);
  setCurrentPlan(null);
  setPlanContent({});
  setPlanType("");
  
  // Reset coupon state
  clearCouponState();
  };

  const handleContinue = async () => {
    console.log(`Selected plan: ${selectedPlan}`);

    // Fetch video data only when Continue is clicked
    try {
      const videoResponse = await readUrl();
      if (videoResponse && videoResponse.status.toLowerCase() === "success") {
        setVideoUrlData(videoResponse.data);
      }
      setShowEliteSmartProPopup(true);
    } catch (error) {
      console.error("Error reading URL:", error);
    }
  };

  // Close tooltip when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (tooltipRef.current && !tooltipRef.current.contains(event.target)) {
        setActiveTooltip(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);


  useEffect(() => {
  if (open) {
    const fetchData = async () => {
      setIsLoadingPlans(true);
      try {
        // Fetch plans data using the imported function
        const plansResponse = await getStudentPlans();
        if (plansResponse && plansResponse.data) {
          console.log("Plans data:", plansResponse);
          console.log("Upgrade plans:", plansResponse.data.upgrade_plan);
          setPlansData(plansResponse);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsLoadingPlans(false);
      }
    };
    fetchData();
  }
}, [open]);

  // Add this helper function inside your component, after the state declarations:

  const getPlanByName = (planName) => {
  if (!plansData?.data?.upgrade_plan) return null;
  return plansData.data.upgrade_plan.find((plan) =>
    plan.plan_name.toLowerCase().includes(planName.toLowerCase())
  );
};

  const formatDate = (dateString) => {
    if (!dateString) return "2025 - 2026";

    // Convert "31032026" to "2025 - 2026" format
    const year = dateString.substring(4);
    const prevYear = (parseInt(year) - 1).toString();
    return `${prevYear} - ${year}`;
  };

  const calculateSavings = (strikePrice, planPrice) => {
    return strikePrice - planPrice;
  };



  const formatCurrentPlanDates = (startDate, endDate) => {
  if (!startDate || !endDate) return "2025 - 2026";
  
  // Convert year numbers to readable format
  const startYear = startDate.toString();
  const endYear = endDate.toString();
  
  // You can customize this based on your date format requirements
  return `Aug ${startYear} - Jul ${endYear}`;
};

// Add helper function to extract plan name from curr_plan
const getCurrentPlanDisplayName = (planName) => {
  if (!planName) return { brand: "Acadally", plan: "Core" };
  
  // Extract plan type from plan_name (e.g., "AcadAlly Pro" -> "Pro")
  const planType = planName.replace("AcadAlly", "").trim();
  return {
    brand: "Acadally",
    plan: planType || "Core"
  };
};



  if (!open) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-box" style={{ padding: "0px" }}>
        <div
          className="popup-header"
          style={{
            justifyContent: "space-between",
            padding: "20px",
            margin: "0px",
          }}
        >
          <h2>Upgrade</h2>
          <button
            className="close-btn"
            style={{ position: "relative" }}
            onClick={onClose}
          >
            <RxCross2 />
          </button>
        </div>

        <div
          className="subscription-plans-container"
          style={{ gap: "0", marginBottom: "0px" }}
        >


          {/* <div className="b2c-currentplan-card">
            <div className="current-plan-header">
              <h3>Current Plan</h3>
            </div>

            <div className="b2c-currentplan-price">
              <h4>
                Acadally <span style={{ fontWeight: "700" }}>Core</span>
              </h4>

              <div className="current-plan-dates">
                <span className="calendar-icon">
                  <Image
                    src={CurrentPlancalender}
                    alt="help"
                    width={20}
                    height={20}
                  />
                </span>
                <p>24 Aug 2025 - 24 Oct 2025</p>
              </div>

            </div>
          </div> */}


{plansData?.data?.curr_plan && (
<div className="b2c-currentplan-card">
  <div className="current-plan-header">
    <h3>Current Plan</h3>
  </div>

  <div className="b2c-currentplan-price">
    <h4>
      {(() => {
        const currentPlan = getCurrentPlanDisplayName(plansData?.data?.curr_plan?.plan_name);
        return (
          <>
            {currentPlan.brand} <span style={{ fontWeight: "700" }}>{currentPlan.plan}</span>
          </>
        );
      })()}
    </h4>

    <div className="current-plan-dates">
      <span className="calendar-icon">
        <Image
          src={CurrentPlancalender}
          alt="help"
          width={20}
          height={20}
        />
      </span>
      <p>
        {formatCurrentPlanDates(
          plansData?.data?.curr_plan?.start_date,
          plansData?.data?.curr_plan?.end_date
        )}
      </p>
    </div>
  </div>
</div>
)}

          <div className="popular-plans-header">
            <h3>Popular plans</h3>
          </div>


          {plansData?.data?.upgrade_plan && getPlanByName("Elite") && (
            <div
              className={`subscription-card b2b-elite-card ${
                activePlan === "elite" ? "active" : ""
              }`}
              onClick={() => handleCardClick("elite")}
              style={{ cursor: "pointer" }}
            >
              <div className="subscription-card-left">
                <h3>{getPlanByName("Elite")?.plan_name || "AcadAlly Elite"}</h3>
                <p className="duration">
                  Academic year :{" "}
                  <span style={{ fontWeight: "700" }}>
                    {`${currentPlan?.start_date} to ${currentPlan?.end_date}`}
                  </span>
                </p>

                <ul style={{ padding: "0px", margin: "0px" }}>
                  {getPlanByName("Elite")?.details?.map((feature, index) => (
                    <li key={index} className="subscription-feature-item">
                      <span className="subscription-feature-bullet"></span>
                      {feature}
                    </li>
                  )) || (
                    // Fallback features if API data is not available
                    <>
                      <li className="subscription-feature-item">
                        <span className="subscription-feature-bullet"></span>
                        10x stronger Ally
                      </li>
                      <li className="subscription-feature-item">
                        <span className="subscription-feature-bullet"></span>
                        Unlimited Revision tests
                      </li>
                      <li className="subscription-feature-item">
                        <span className="subscription-feature-bullet"></span>
                        Unlimited Video Access
                      </li>
                    </>
                  )}
                </ul>
              </div>
              <div className="card-right">
                <div className="pricing-box">
                  <div className="discount-banner">
                    <span className="discount-text">
                      {getPlanByName("Elite")?.discount || 58}% Off
                    </span>
                  </div>

                  <div className="original-price-container">
                    <span className="original-price">
                      ₹{getPlanByName("Elite")?.strike_price || 12000}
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
                      ₹{getPlanByName("Elite")?.plan_price || 4999}
                    </div>
                    <div className="per-month">
                      ₹{getPlanByName("Elite")?.monthly_price} / month
                    </div>
                  </div>
                  <button className="select-plan-btn">
                    <Image
                      src={B2cdiscountpercent}
                      alt="best value"
                      width={15}
                      height={15}
                    />
                    You save ₹
                    {calculateSavings(
                      getPlanByName("Elite")?.strike_price || 12000,
                      getPlanByName("Elite")?.plan_price || 4999
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
          {plansData?.data?.upgrade_plan && getPlanByName("Smart") && (
            <div
              className={`subscription-card b2b-smart-card ${
                activePlan === "smart" ? "active" : ""
              }`}
              onClick={() => handleCardClick("smart")}
              style={{ cursor: "pointer" }}
            >
              <div className="subscription-card-left">
                <h3>{getPlanByName("Smart")?.plan_name || "AcadAlly Smart"}</h3>
                <p className="duration">
                  Academic year :{" "}
                  <span style={{ fontWeight: "700" }}>
                    {`${currentPlan?.start_date} to ${currentPlan?.end_date}`}
                  </span>
                </p>

                <ul style={{ padding: "0px", margin: "0px" }}>
                  {getPlanByName("Smart")?.details?.map((feature, index) => (
                    <li key={index} className="subscription-feature-item">
                      <span className="subscription-feature-bullet"></span>
                      {feature}
                    </li>
                  )) || (
                    // Fallback features
                    <>
                      <li className="subscription-feature-item">
                        <span className="subscription-feature-bullet"></span>
                        10x stronger Ally
                      </li>
                      <li className="subscription-feature-item">
                        <span className="subscription-feature-bullet"></span>
                        Unlimited Revision tests
                      </li>
                    </>
                  )}
                </ul>
              </div>
              <div className="card-right">
                <div className="pricing-box">
                  <div className="discount-banner">
                    <span className="discount-text">
                      {getPlanByName("Smart")?.discount || 60}% Off
                    </span>
                  </div>

                  <div className="original-price-container">
                    <span className="original-price">
                      ₹{getPlanByName("Smart")?.strike_price || 12000}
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
                      ₹{getPlanByName("Smart")?.plan_price || 4999}
                    </div>
                    <div className="per-month">
                      ₹{getPlanByName("Smart")?.monthly_price} / month
                    </div>
                  </div>
                  <button className="select-plan-btn">
                    <Image
                      src={B2cdiscountpercent}
                      alt="best value"
                      width={15}
                      height={15}
                    />
                    You save ₹
                    {calculateSavings(
                      getPlanByName("Smart")?.strike_price || 12000,
                      getPlanByName("Smart")?.plan_price || 4999
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}

          {plansData?.data?.upgrade_plan && getPlanByName("Pro") && (
            <div
              className={`subscription-card b2b-pro-card ${
                activePlan === "pro" ? "active" : ""
              }`}
              onClick={() => handleCardClick("pro")}
              style={{ cursor: "pointer" }}
            >
              <div className="subscription-card-left">
                <h3>{getPlanByName("Pro")?.plan_name || "AcadAlly Pro"}</h3>
                <p className="duration">
                  Academic year :{" "}
                  <span style={{ fontWeight: "700" }}>
                    {`${currentPlan?.start_date} to ${currentPlan?.end_date}`}
                  </span>
                </p>

                <ul style={{ padding: "0px", margin: "0px" }}>
                  {getPlanByName("Pro")?.details?.map((feature, index) => (
                    <li key={index} className="subscription-feature-item">
                      <span className="subscription-feature-bullet"></span>
                      {feature}
                    </li>
                  )) || (
                    // Fallback features
                    <li className="subscription-feature-item">
                      <span className="subscription-feature-bullet"></span>
                      Unlimited Video Access
                    </li>
                  )}
                </ul>
              </div>
              <div className="card-right">
                <div className="pricing-box">
                  <div className="discount-banner">
                    <span className="discount-text">
                      {getPlanByName("Pro")?.discount || 58}% Off
                    </span>
                  </div>

                  <div className="original-price-container">
                    <span className="original-price">
                      ₹{getPlanByName("Pro")?.strike_price || 12000}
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
                      ₹{getPlanByName("Pro")?.plan_price || 4999}
                    </div>
                    <div className="per-month">
                      ₹{getPlanByName("Pro")?.monthly_price} / month
                    </div>
                  </div>
                  <button className="select-plan-btn">
                    <Image
                      src={B2cdiscountpercent}
                      alt="best value"
                      width={15}
                      height={15}
                    />
                    You save ₹
                    {calculateSavings(
                      getPlanByName("Pro")?.strike_price || 12000,
                      getPlanByName("Pro")?.plan_price || 4999
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div
          className="subscription-footer"
          style={{ backgroundColor: "#FFF" }}
        >
          <button className="understood-btn" onClick={handleContinue}
          
          disabled={!selectedPlanType} // Disable if no plan is selected
          style={{
            opacity: !selectedPlanType ? 0.5 : 1,
            cursor: !selectedPlanType ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s ease'
          }}

          >
            Continue
          </button>
        </div>
      </div>

      {showEliteSmartProPopup && (
        <div className="popup-overlay">
          <div className="popup-box" style={{ padding: "0px" }}>
            <div
              className="popup-header"
              style={{
                justifyContent: "space-between",
                padding: "20px 20px 0px 20px",
                margin: "0px",
              }}
            >
              <h2>
                {currentPlan?.plan_name ||
                  `AcadAlly ${
                    planType.charAt(0).toUpperCase() + planType.slice(1)
                  }`}
              </h2>
              <button
                className="close-btn"
                style={{ position: "relative" }}
                onClick={handleCloseEliteSmartProPopup}
              >
                <RxCross2 />
              </button>
            </div>

            <Image
              src={planContent.image}
              alt="Plan Upgrade"
              style={{ margin: "0px auto" }}
            />

            <div className="subscription-plans-container" style={{ gap: "0" }}>
              <div className="b2b-features-container">
                <h3 className="b2b-features-title">{planContent.title}</h3>

                <div className="b2b-feature-item">
                  <Image
                    src={Feature1}
                    alt="Clock Icon"
                    width={40}
                    height={40}
                    className="b2b-feature-icon"
                  />
                  <div className="b2b-feature-content">
                    <h4 className="b2b-feature-title">
                      Full Academic Year Coverage
                    </h4>
                    <p className="b2b-feature-description">
                      Valid from
                      <span className={planContent.highlightClass}>
                        {currentPlan?.start_date} to {currentPlan?.end_date}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Render features dynamically from API */}
                {currentPlan?.details?.map((feature, index) => (
                  <div key={index} className="b2b-feature-item">
                    <Image
                      src={
                        index === 0
                          ? Feature2
                          : index === 1
                          ? Feature3
                          : Feature4
                      }
                      alt="Feature Icon"
                      width={40}
                      height={40}
                      className="b2b-feature-icon"
                    />
                    <div className="b2b-feature-content">
                      <h4 className="b2b-feature-title">{feature}</h4>
                      <p className="b2b-feature-description">
                        {feature.includes("Ally") &&
                          "10x more than the free plan"}
                        {feature.includes("Revision") &&
                          "Create as many revision tests as you need"}
                        {feature.includes("Video") && (
                          <>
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
                                className={planContent.highlightClass}
                              >
                                {videoUrlData?.lu_name?.length} bite-sized
                                Videos
                              </span>
                              {/* {activeTooltip === "videos-tooltip-1" && (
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
                                  <div className="locktooltip-row">
                                    <div className="locktooltip-icon">
                                      <Image
                                        src={lockVideoIcon}
                                        alt="Video Icon"
                                        width={15}
                                        height={15}
                                      />
                                    </div>
                                    <span className="locktooltip-text">
                                      Introduction to Algebra
                                    </span>
                                  </div>
                                  <div className="locktooltip-row">
                                    <div className="locktooltip-icon">
                                      <Image
                                        src={lockVideoIcon}
                                        alt="Video Icon"
                                        width={15}
                                        height={15}
                                      />
                                    </div>
                                    <span className="locktooltip-text">
                                      And 149+ more videos...
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )} */}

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
                                      {videoUrlData?.lu_name?.map(
                                        (luName, index) => (
                                          <div
                                            className="locktooltip-row"
                                            key={index}
                                          >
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
                                                ? `${luName.substring(
                                                    0,
                                                    60
                                                  )}...`
                                                : luName}
                                            </span>
                                          </div>
                                        )
                                      )}
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                            {" and "}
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
                                className={planContent.highlightClass}
                              >
                                {videoUrlData?.topic_list?.length} long-form
                                Videos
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
                                          <div
                                            className="locktooltip-row"
                                            key={index}
                                          >
                                            <div className="locktooltip-icon">
                                              <Image
                                                src={lockVideoIcon}
                                                alt="Video Icon"
                                                width={15}
                                                height={15}
                                              />
                                            </div>
                                            <span className="locktooltip-text">
                                              {topicName &&
                                              topicName.length > 60
                                                ? `${topicName.substring(
                                                    0,
                                                    60
                                                  )}...`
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
                          </>
                        )}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Coupon Section */}
             <div className="coupon-section" style={{ margin: "0px" }}>
  <label className="coupon-label">Coupon Code</label>
  <div className={`coupon-input-row ${couponStatus === 'success' ? 'coupon-applied' : ''}`}>
    <input
      type="text"
      className={`coupon-input ${
        couponStatus === 'success' ? 'success' : 
        couponStatus === 'error' ? 'error' : ''
      }`}
      placeholder="Enter Code"
      value={couponCode}
      onChange={(e) => setCouponCode(e.target.value)}
      disabled={couponStatus === 'success' || isApplying}
      aria-label="coupon code"
    />
    {couponStatus === 'success' ? (
      <button
        className="coupon-remove-btn"
        onClick={handleRemoveCoupon}
        style={{
          backgroundColor: '#ff4444',
          color: 'white',
          border: 'none',
          padding: '8px 12px',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Remove
      </button>
    ) : (
      <button
        className="coupon-apply-btn"
        onClick={handleApplyCoupon}
        disabled={!couponCode.trim() || isApplying}
        style={{
          opacity: (!couponCode.trim() || isApplying) ? 0.5 : 1,
          cursor: (!couponCode.trim() || isApplying) ? 'not-allowed' : 'pointer'
        }}
      >
        {isApplying ? 'Applying...' : 'Apply'}
      </button>
    )}
  </div>
  
  {/* Show coupon message */}
  {couponMessage && (
    <div 
      className={`coupon-message ${couponStatus}`}
      style={{
        color: couponStatus === 'success' ? '#28a745' : '#dc3545',
        fontSize: '12px',
        marginTop: '4px'
      }}
    >
      {couponMessage}
    </div>
  )}
</div>
            </div>

            <div className="b2b-subscription-footer">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                  gap: "10px",
                }}
              >
                <div style={{ width: "70%" }}>
                  {/* <div className={planContent.amountSectionClass}>
                    <p>₹{currentPlan?.plan_price || 4999}</p>
                    <div
                      className="original-price-container"
                      style={{ margin: "0px" }}
                    >
                      <span className="original-price">
                        ₹{currentPlan?.strike_price || 12000}
                      </span>
                      <Image
                        src={Originalpriceline}
                        alt="strikethrough"
                        width={60}
                        height={8}
                        className="price-strikethrough-img"
                      />
                    </div>
                  </div> */}



                      <div className={planContent.amountSectionClass}>
  <p>₹{calculateFinalTotal()?.toLocaleString()}</p>
  <div
    className="original-price-container"
    style={{ margin: "0px" }}
  >
    <span className="original-price">
      ₹{currentPlan?.strike_price?.toLocaleString() || "0"}
    </span>
    <Image
      src={Originalpriceline}
      alt="strikethrough"
      width={60}
      height={8}
      className="price-strikethrough-img"
    />
  </div>
</div>


                  <div className='amount-payable-section' style={{ position: 'relative' }}>
                    <p>Amount payable</p>
                    <Image
                        src={InfoTooltip}
                        alt="info"
                        width={20}
                        height={20}
                        style={{ cursor: 'pointer' }}
                        onClick={toggleOrderSummary}
                    />
                    {showOrderSummary && (
  <div className="order-summary-tooltip">
    <div className="order-summary-header">
      <h3>Order Summary</h3>
    </div>
    <div className="order-summary-content">
      <div className="order-summary-row">
        <span className="order-summary-label">
          {currentPlan?.plan_name || "AcadAlly Plan"}
        </span>
        <span className="order-summary-value">
          ₹{currentPlan?.strike_price?.toLocaleString() || "0"}
        </span>
      </div>
      
      {calculateLimitedTimeDiscount() > 0 && (
        <div className="order-summary-row">
          <span className="order-summary-label">Limited Time Discount</span>
          <span className="order-summary-value discount">
            -₹{calculateLimitedTimeDiscount()?.toLocaleString()}
          </span>
        </div>
      )}
      
      {couponStatus === 'success' && couponDiscount > 0 && (
        <div className="order-summary-row">
          <span className="order-summary-label">
            Coupon Discount ({appliedCoupon})
          </span>
          <span className="order-summary-value discount">
            -₹{couponDiscount?.toLocaleString()}
          </span>
        </div>
      )}
      
      <div className="order-summary-divider"></div>
      
      <div className="order-summary-row total">
        <span className="order-summary-label">Total</span>
        <span className="order-summary-value">
          ₹{calculateFinalTotal()?.toLocaleString()}
        </span>
      </div>
    </div>
    <div className="order-summary-arrow"></div>
  </div>
)}
                </div>






                </div>

                {/* <button
                  className={planContent.payButtonClass}
                  onClick={() => handleVasPayNow(currentPlan?.plan_id)}
                   disabled={isVasApiLoader}
                   style={{
                      opacity: isVasApiLoader ? 0.6 : 1,
                      cursor: isVasApiLoader ? 'not-allowed' : 'pointer',
                      backgroundColor: isVasApiLoader ? '#cccccc' : undefined,
                      transition: 'all 0.3s ease',
                    }}
                >
                 {isVasApiLoader ? 'Processing...' : 'Pay now'}
                </button> */}

                <button
  className={planContent.payButtonClass}
  onClick={() => handleVasPayNow(currentPlan?.plan_id, appliedCoupon)}
  disabled={isVasApiLoader}
  style={{
    opacity: isVasApiLoader ? 0.6 : 1,
    cursor: isVasApiLoader ? 'not-allowed' : 'pointer',
    backgroundColor: isVasApiLoader ? '#cccccc' : undefined,
    transition: 'all 0.3s ease',
  }}
>
  {isVasApiLoader ? 'Processing...' : 'Pay now'}
</button>

              </div>

              <p className={planContent.termsClass}>
                By proceeding, you agree to our <br />
                <span>
                  <Link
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
          </div>
        </div>
      )}
    </div>

    // <div className="modal-overlay">
    //   <div className="b2c-subscription-action">
    //     <div className="popup-header">
    //       <h2></h2>
    //       <button
    //         className="close-btn"
    //         style={{ top: "0px" }}
    //         onClick={onClose}
    //       >
    //         <RxCross2 />
    //       </button>
    //     </div>
    //     <Image src={UpgradeAcadally} alt="PlantPopup" className="acdallyProUpgrade-img" />
    //     <h3 className="upgrade-description">
    //       Achieving mastery is about to become a lot{" "}
    //       <span style={{ color: "#FF8A00" }}>easier</span> with access to all
    //       premium content and features.
    //     </h3>
    //     <div className="features-container">
    //       <h3 className="features-title">With Pro, You Can:</h3>
    //       <div className="feature-item">
    //         <Image
    //           src={Feature1}
    //           alt="Video Icon"
    //           width={40}
    //           height={40}
    //           className="feature-icon"
    //         />
    //         <div className="feature-content">
    //           <h4 className="feature-title">Get Unlimited Video Access</h4>
    //           <p className="feature-description">
    //             <div
    //               className="resourceDescriptionText"
    //               style={{ display: "inline" }}
    //             >
    //               <span
    //                 ref={(el) => (iconRefs.current["videos-tooltip-1"] = el)}
    //                 onClick={(e) => handleTooltipClick("videos-tooltip-1", e)}
    //                 style={{
    //                   cursor: "pointer",
    //                   textDecoration: "underline",
    //                   color: "#949494",
    //                   fontWeight: 700,
    //                   marginRight: "5px",
    //                 }}
    //               >
    //                 {videoUrlData?.lu_name?.length} bite-sized Videos
    //               </span>
    //               {activeTooltip === "videos-tooltip-1" && (
    //                 <div className="locktooltip-container-click">
    //                   <div
    //                     className="locktooltip-click1"
    //                     ref={tooltipRef}
    //                     style={{
    //                       top: "15px",
    //                       left: "0px",
    //                       position: "absolute",
    //                       zIndex: 1000,
    //                     }}
    //                   >
    //                     <div className="locktooltip-content-video">
    //                       {videoUrlData?.lu_name?.map((luName, index) => (
    //                         <div className="locktooltip-row" key={index}>
    //                           <div className="locktooltip-icon">
    //                             <Image
    //                               src={lockVideoIcon}
    //                               alt="Video Icon"
    //                               width={15}
    //                               height={15}
    //                             />
    //                           </div>
    //                           <span className="locktooltip-text">
    //                             {luName && luName.length > 60
    //                               ? `${luName.substring(0, 60)}...`
    //                               : luName}
    //                           </span>
    //                         </div>
    //                       ))}
    //                     </div>
    //                   </div>
    //                 </div>
    //               )}
    //             </div>
    //             and
    //             <div
    //               className="resourceDescriptionText"
    //               style={{ display: "inline" }}
    //             >
    //               <span
    //                 ref={(el) => (iconRefs.current["videos-tooltip-2"] = el)}
    //                 onClick={(e) => handleTooltipClick("videos-tooltip-2", e)}
    //                 style={{
    //                   cursor: "pointer",
    //                   textDecoration: "underline",
    //                   color: "#949494",
    //                   fontWeight: 700,
    //                   marginLeft: "5px",
    //                 }}
    //               >
    //                 {videoUrlData?.topic_list?.length} long-form Videos
    //               </span>
    //               {activeTooltip === "videos-tooltip-2" && (
    //                 <div className="locktooltip-container-click">
    //                   <div
    //                     className="locktooltip-click2"
    //                     ref={tooltipRef}
    //                     style={{
    //                       top: "15px",
    //                       right: "50px",
    //                       position: "absolute",
    //                       zIndex: 1000,
    //                     }}
    //                   >
    //                     <div className="locktooltip-content-video">
    //                       {videoUrlData?.topic_list?.map((topicName, index) => (
    //                         <div className="locktooltip-row" key={index}>
    //                           <div className="locktooltip-icon">
    //                             <Image
    //                               src={lockVideoIcon}
    //                               alt="Video Icon"
    //                               width={15}
    //                               height={15}
    //                             />
    //                           </div>
    //                           <span className="locktooltip-text">
    //                             {topicName && topicName.length > 60
    //                               ? `${topicName.substring(0, 60)}...`
    //                               : topicName}
    //                           </span>
    //                         </div>
    //                       ))}
    //                     </div>
    //                   </div>
    //                 </div>
    //               )}
    //             </div>
    //           </p>
    //         </div>
    //       </div>
    //       <div className="feature-item">
    //         <Image
    //           src={Feature2}
    //           alt="Clock Icon"
    //           width={40}
    //           height={40}
    //           className="feature-icon"
    //         />
    //         <div className="feature-content">
    //           <h4 className="feature-title">Rewatch Anytime</h4>
    //           <p className="feature-description">
    //             Learn at your pace, revisit when needed
    //           </p>
    //         </div>
    //       </div>
    //       <div className="feature-item">
    //         <Image
    //           src={Feature3}
    //           alt="Brain Icon"
    //           width={40}
    //           height={40}
    //           className="feature-icon"
    //         />
    //         <div className="feature-content">
    //           <h4 className="feature-title">
    //             Achieve Stronger Conceptual Clarity
    //           </h4>
    //           <p className="feature-description">
    //             Visual learning that stays with you
    //           </p>
    //         </div>
    //       </div>
    //       <div className="feature-item">
    //         <Image
    //           src={Feature4}
    //           alt="Calendar Icon"
    //           width={40}
    //           height={40}
    //           className="feature-icon"
    //         />
    //         <div className="feature-content">
    //           <h4 className="feature-title">1-Year Validity</h4>
    //           <p className="feature-description">
    //             Continuous access throughout the school year
    //           </p>
    //         </div>
    //       </div>
    //       <p className="terms-text">
    //         By proceeding, you agree to our{" "}
    //         <span className="terms-link">
    //           <Link
    //             style={{ color: "#ff8a00" }}
    //             href={"/login/term?id=1"}
    //             className="policy-link"
    //             target="_blank"
    //             rel="noopener noreferrer"
    //           >
    //             Terms and Conditions
    //           </Link>
    //         </span>
    //         .
    //       </p>
    //     </div>

    //     <div className="popup-footer">
    //       <button
    //         className="understood-btn"
    //         onClick={() => {
    //           onClose();
    //           setShowPlanPopup(true);
    //         }}
    //       >
    //         Buy Now
    //       </button>
    //     </div>
    //   </div>
    // </div>
  );
};

export default AcadallyProPopup;
