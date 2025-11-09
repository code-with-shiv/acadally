import React, { useEffect, useState } from "react";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import BestValue from "../../../../../public/images/studentimg/bestValue_banner.svg";
import Originalpriceline from "../../../../../public/images/studentimg/originalpriceline.svg";
import b2cpopupHelp from "../../../../../public/images/studentimg/b2cpopupHelp.svg";
import axiosInstance from "../../../auth";
import CurrentPlancalender from "../../../../../public/images/studentimg/currentPlancalender.svg";
import CurrentPlanwallet from "../../../../../public/images/studentimg/currentPlanwallet.svg";
import InfoTooltip from "../../../../../public/images/studentimg/InfoTooltip.svg";
import { createPortal } from "react-dom";

const UpgradePlanPopup = ({
  open,
  onClose,
  plansData,
  // selectedPlan,
  onSelectPlan,
  onPayNow,
  formatDate,
  calculateRemainingAmount,
}) => {
  const [couponCode, setCouponCode] = useState("");
  const [couponStatus, setCouponStatus] = useState(null); // 'success' | 'error' | null
  const [couponMessage, setCouponMessage] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [isApplying, setIsApplying] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("core");
  const [isPaymentLoading, setIsPaymentLoading] = useState(false);
  // ADD MISSING STATE VARIABLES
  const [showOrderSummary, setShowOrderSummary] = useState(false);

  // ADD MISSING FUNCTIONS
  const toggleOrderSummary = () => {
    setShowOrderSummary(!showOrderSummary);
  };

  const calculateLimitedTimeDiscount = () => {
    if (!selectedPlanData) return 0;
    return (
      selectedPlanData.config.original_price -
      selectedPlanData.config.discounted_price
    );
  };

  const calculateFinalTotal = () => {
    if (!selectedPlanData) return 0;
    return Math.max(
      0,
      selectedPlanData.config.discounted_price - couponDiscount
    );
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      // Check if the click is outside both the tooltip and the info icon
      const tooltipElement = document.querySelector(".order-summary-tooltip");
      const infoIconElement = document.querySelector(
        ".amount-payable-section img"
      );

      if (
        showOrderSummary &&
        tooltipElement &&
        !tooltipElement.contains(event.target) &&
        infoIconElement &&
        !infoIconElement.contains(event.target)
      ) {
        setShowOrderSummary(false);
      }
    };

    // Add event listener when tooltip is shown
    if (showOrderSummary) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    // Cleanup event listener
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showOrderSummary]);

  // FIXED COUPON APPLICATION FUNCTION
  const applyCoupon = async () => {
    if (!couponCode.trim()) {
      setCouponStatus("error");
      setCouponMessage("Please enter a coupon code");
      return;
    }
    setIsApplying(true);

    try {
      // Get the selected plan's discounted price
      const selected = selectedPlanData || plansData.available_plans?.[0];
      const amount = selected?.config?.discounted_price || 0;

      // FIXED: Add is_b2b parameter for B2C users
      const response = await axiosInstance.post("/studentapis/check_coupon", {
        coupon_code: couponCode.trim(),
        amount: amount,
        is_b2b: false, // This is for B2C upgrade
      });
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

  // FIXED REMOVE COUPON FUNCTION
  const removeCoupon = () => {
    setAppliedCoupon("");
    setCouponCode("");
    setCouponStatus(null);
    setCouponMessage("");
    setCouponDiscount(0);
  };

  const handlePlanSelect = (planType) => {
    setSelectedPlan(planType);
  };

  // Reset coupon fields when selectedPlan changes
  useEffect(() => {
    setCouponCode("");
    setCouponStatus(null);
    setCouponMessage("");
    setCouponDiscount(0);
    setAppliedCoupon("");
  }, [selectedPlan]);

  // Initialize with first available plan
  useEffect(() => {
    if (plansData?.available_plans?.length > 0) {
      setSelectedPlan(plansData.available_plans[0].name);
    }
  }, [plansData]);

  useEffect(() => {
    if (open) {
      // Reset coupon states
      setCouponCode("");
      setCouponStatus(null);
      setCouponMessage("");
      setCouponDiscount(0);
      setAppliedCoupon("");
      // Reset payment loading state
      setIsPaymentLoading(false);

      // Reset order summary tooltip
      setShowOrderSummary(false);

      // Reset to first available plan (optional)
      if (plansData?.available_plans?.length > 0) {
        setSelectedPlan(plansData.available_plans[0].name);
      }
    }
  }, [open, plansData]);

  const handleContinue = async () => {

    // Pass the original discounted price (before coupon discount)
    const originalAmount = selectedPlanData?.config?.discounted_price || 0;

    if (onPayNow) {
      setIsPaymentLoading(true); // Show loading state
      try {
        // Pass plan ID, coupon, and original amount
        await onPayNow(selectedPlan, appliedCoupon, originalAmount);
      } catch (error) {
        console.error("Payment error:", error);
      } finally {
        setIsPaymentLoading(false); // Hide loading state
      }
    }
  };

  // Calculate discount percentage for early bird offer
  const maxDiscount = Math.max(
    ...(plansData?.available_plans?.map((plan) =>
      Math.round(
        ((plan.config.original_price - plan.config.discounted_price) /
          plan.config.original_price) *
        100
      )
    ) || [60])
  );

  // Initialize with first available plan
  useEffect(() => {
    if (plansData?.available_plans?.length > 0) {
      setSelectedPlan(plansData.available_plans[0].name);
    }
  }, [plansData]);

  // Get selected plan data
  const selectedPlanData =
    plansData?.available_plans?.find((p) => p.name === selectedPlan) ||
    plansData?.available_plans?.[0];

  // Format dates
  const formatTimestamp = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Get renewal period text
  const getRenewalText = (planType) => {
    switch (planType) {
      case "yearly":
        return "annually";
      case "quarterly":
        return "quarterly";
      case "monthly":
        return "monthly";
      default:
        return planType;
    }
  };

  if (!open) return null;
  return (
    createPortal(<div className="popup-overlay" style={{ zIndex: 10000 }}>
      <div className="popup-box" style={{ padding: "0px" }}>
        <div
          className="popup-header"
          style={{
            justifyContent: "space-between",
            padding: "15px 15px 0px 15px",
            margin: "0px",
          }}
        >
          <h2>Upgrade Plan</h2>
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
              style={{ marginLeft: "5px", fontWeight: "700", color: "#FF8A00" }}
            >
              <a
                href="mailto:support@acadally.com"
                style={{ color: "#ff8a00", textDecoration: "underline" }}
              >
                Contact us
              </a>
            </span>
          </div>
          <button
            className="close-btn"
            onClick={onClose}
            style={{ right: "20px" }}
          >
            <RxCross2 />
          </button>
        </div>

        <div className="subscription-plans-container" style={{ gap: "0" }}>
          <div className="early-bird-offer">
            <p>
              Upto{" "}
              <span className="discount-text" style={{ color: "#ff8a00" }}>
                {maxDiscount}% off
              </span>{" "}
              on Early Bird Offers!
            </p>
          </div>

          {/* Current Plan Card */}
          {plansData.current_plan && (
            <div className="b2c-currentplan-card">
              <div className="current-plan-header">
                <h3>Current Plan</h3>
                <div className="renewal-badge">
                  Renews{" "}
                  {getRenewalText(plansData.current_plan.config.plan_type)}
                </div>
              </div>

              <div className="b2c-currentplan-price">
                <h4>{plansData.current_plan.title}</h4>
                <div className="current-plan-amount">
                  <span className="calendar-icon">
                    <Image
                      src={CurrentPlanwallet}
                      alt="wallet"
                      width={20}
                      height={20}
                    />
                  </span>
                  <p>₹{plansData.current_plan.per_month} / month</p>
                </div>
                <div className="current-plan-dates">
                  <span className="calendar-icon">
                    <Image
                      src={CurrentPlancalender}
                      alt="calendar"
                      width={20}
                      height={20}
                    />
                  </span>
                  <p>
                    {formatTimestamp(plansData.current_plan.current_start)} -{" "}
                    {formatTimestamp(plansData.current_plan.current_end)}
                  </p>
                </div>
              </div>

              <div className="next-billing-on">
                <h4>Next Billing on</h4>
                <div className="next-billing-dates">
                  <p>{formatTimestamp(plansData.current_plan.charge_at)}</p>
                </div>
              </div>
            </div>
          )}

          <div className="popular-plans-header">
            <h3>Popular plans</h3>
          </div>

          {/* Dynamic Available Plans */}
          {plansData.available_plans?.map((plan) => {
            const isActive = selectedPlan === plan.name;
            const savings =
              plan.config.original_price - plan.config.discounted_price;
            const savingsPercentage = Math.round(
              (savings / plan.config.original_price) * 100
            );
            const isYearly = plan.config.plan_type === "yearly";

            return (
              <div
                key={plan.name}
                className={`subscription-card ${isYearly ? "b2c-confirmblue-card" : "b2c-quarterly-card"
                  } ${isActive ? "active" : ""}`}
                onClick={() => handlePlanSelect(plan.name)}
              >
                <div className="subscription-card-left">
                  <h3>{plan.title}</h3>
                  <p
                    className="yearlytextbtn"
                    style={{
                      margin: "0px",
                      background: "#1477F8",
                      padding: "3px",
                      borderRadius: "5px",
                      fontSize: "10px",
                      width: "55px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "1px solid #fff",
                    }}
                  >
                    {plan?.config?.plan_type
                      ? plan.config.plan_type.charAt(0).toUpperCase() +
                      plan.config.plan_type.slice(1).toLowerCase()
                      : ""}
                  </p>

                  <p className="duration">
                    {plan.config.duration_months} Months
                  </p>
                  <p className="savings">
                    You save{" "}
                    <span className="percentage">
                      ₹{savings.toLocaleString()} ({savingsPercentage}% off)
                    </span>
                  </p>
                </div>
                <div className="card-right">
                  {isYearly && (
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
                        ₹{plan.config.original_price.toLocaleString()}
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
                        ₹{plan.config.discounted_price.toLocaleString()}
                      </div>
                      <div className="per-month">₹{plan.per_month} / month</div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="coupon-section" style={{ margin: "0px" }}>
            <label className="coupon-label">Coupon Code</label>
            <div
              className={`coupon-input-row ${couponStatus === "success"
                  ? "success"
                  : couponStatus === "error"
                    ? "error"
                    : ""
                }`}
            >
              <input
                type="text"
                className={`coupon-input ${couponStatus === "success"
                    ? "success"
                    : couponStatus === "error"
                      ? "error"
                      : ""
                  }`}
                placeholder="Enter Code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                disabled={couponStatus === "success" || isApplying}
                onKeyDown={(e) => {
                  if (e.key === "Enter") applyCoupon();
                }}
                aria-label="coupon code"
              />
              {couponStatus === "success" ? (
                <button
                  className="coupon-remove-btn"
                  onClick={removeCoupon}
                  style={{
                    backgroundColor: "#ff4444",
                    color: "white",
                    border: "none",
                    padding: "8px 12px",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Remove
                </button>
              ) : (
                <button
                  className="coupon-apply-btn"
                  onClick={applyCoupon}
                  disabled={!couponCode.trim() || isApplying}
                  style={{
                    opacity: !couponCode.trim() || isApplying ? 0.5 : 1,
                    cursor:
                      !couponCode.trim() || isApplying
                        ? "not-allowed"
                        : "pointer",
                  }}
                >
                  {isApplying ? "Applying..." : "Apply"}
                </button>
              )}
            </div>

            {/* Show coupon message */}
            {couponMessage && (
              <div
                className={`coupon-message ${couponStatus}`}
                style={{
                  color: couponStatus === "success" ? "#28a745" : "#dc3545",
                  fontSize: "12px",
                  marginTop: "4px",
                }}
              >
                {couponMessage}
              </div>
            )}
          </div>
        </div>
        {/* FIXED Footer Section */}
        <div className="subscription-footer">
          <div style={{ width: "70%" }}>
            <div className="total-amount-section">
              <p>₹{calculateFinalTotal()?.toLocaleString()}</p>
              <div
                className="original-price-container"
                style={{ margin: "0px" }}
              >
                <span className="original-price">
                  ₹{selectedPlanData?.config?.original_price?.toLocaleString()}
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

            <div
              className="amount-payable-section"
              style={{ position: "relative" }}
            >
              <p>Amount payable</p>
              <Image
                src={InfoTooltip}
                alt="info"
                width={20}
                height={20}
                style={{ cursor: "pointer" }}
                onClick={toggleOrderSummary}
              />

              {/* FIXED Order Summary */}
              {showOrderSummary && (
                <div className="order-summary-tooltip">
                  <div className="order-summary-header">
                    <h3>Order Summary</h3>
                  </div>
                  <div className="order-summary-content">
                    <div className="order-summary-row">
                      <span className="order-summary-label">
                        {selectedPlanData?.title || "AcadAlly Plan"}
                      </span>
                      <span className="order-summary-value">
                        ₹
                        {selectedPlanData?.config?.original_price?.toLocaleString() ||
                          "0"}
                      </span>
                    </div>

                    {calculateLimitedTimeDiscount() > 0 && (
                      <div className="order-summary-row">
                        <span className="order-summary-label">
                          Limited Time Discount
                        </span>
                        <span className="order-summary-value discount">
                          -₹{calculateLimitedTimeDiscount()?.toLocaleString()}
                        </span>
                      </div>
                    )}

                    {couponStatus === "success" && couponDiscount > 0 && (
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

          <button
            className="understood-btn"
            onClick={handleContinue}
            disabled={!selectedPlan || isPaymentLoading}
            style={{
              opacity: !selectedPlan || isPaymentLoading ? 0.5 : 1,
              cursor:
                !selectedPlan || isPaymentLoading ? "not-allowed" : "pointer",
              transition: "all 0.2s ease",
            }}
          >
            {/* Pay now
             */}
            {isPaymentLoading ? "Processing..." : "Pay now"}
          </button>
        </div>
      </div>
    </div>, document.body)
  );
};

export default UpgradePlanPopup;
