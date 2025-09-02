import React, { useEffect, useState } from "react";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import BestValue from "../../../../../public/images/studentimg/bestValue_banner.svg";
import Originalpriceline from "../../../../../public/images/studentimg/originalpriceline.svg";
import axiosInstance from "../../../auth";

const SubscriptionPopup = ({
  open,
  onClose,
  plansData,
  selectedPlan,
  onSelectPlan,
  onPayNow,
}) => {
  const [couponCode, setCouponCode] = useState("");
  const [couponStatus, setCouponStatus] = useState(null); // 'success' | 'error' | null
  const [couponMessage, setCouponMessage] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [isApplying, setIsApplying] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState("");

  const applyCoupon = async () => {
    if (!couponCode.trim()) {
      setCouponStatus("error");
      setCouponMessage("Please enter a coupon code");
      return;
    }
    setIsApplying(true);
    try {
      // Get the selected plan's discounted price
      const selected =
        plansData.available_plans?.find((p) => p.name === selectedPlan) ||
        plansData.available_plans?.[0];
      const amount = selected?.config?.discounted_price || 0;

      // API call to check coupon
      const response = await axiosInstance.post("/studentapis/check_coupon", {
        coupon_code: couponCode.trim(),
        amount: amount,
      });

      if (
        response?.data?.status?.toLowerCase() == "success" &&
        response?.data?.data?.valid == true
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


  useEffect(() => {
    setCouponCode("");
    setCouponStatus(null);
    setCouponMessage("");
    setCouponDiscount(0);
    setAppliedCoupon("");
  }, [selectedPlan]);

  const removeCoupon = () => {
    setAppliedCoupon("");
    setCouponCode("");
    setCouponStatus(null);
    setCouponMessage("");
    setCouponDiscount(0);
  };

  if (!open || !plansData?.available_plans) return null;

  return (
    <div className="popup-overlay">
      <div className="quiz-popup-box">
        <div className="popup-header" style={{ justifyContent: "flex-start" }}>
          <h2>Subscriptions</h2>
          <button className="close-btn" onClick={onClose}>
            <RxCross2 />
          </button>
        </div>
        <div className="subscription-content">
          <div className="early-bird-offer">
            <p>
              Upto{" "}
              <span className="discount-text" style={{ color: "#ff8a00" }}>
                60% off
              </span>{" "}
              on Early Bird Offers!
            </p>
          </div>
          {plansData.available_plans
            .slice()
            .sort((a, b) => {
              const order = { yearly: 1, half_yearly: 2, quarterly: 3 };
              return (order[a.name] || 99) - (order[b.name] || 99);
            })
            .map((plan) => (
              <div
                key={plan.name}
                className={`subscription-card ${plan.name.replace(
                  "_",
                  "-"
                )}-card ${selectedPlan === plan.name ? "active" : ""}`}
                onClick={() => onSelectPlan(plan.name)}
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
            ))}
          {/* ---------------- apply coupon----------------------- */}
          <div className="coupon-section">
            <label className="coupon-label">Coupon Code</label>
            <div
              className={`coupon-input-row ${
                couponStatus === "success"
                  ? "success"
                  : couponStatus === "error"
                  ? "error"
                  : ""
              }`}
            >
              <input
                type="text"
                className="coupon-input"
                placeholder="Enter Code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") applyCoupon();
                }}
                aria-label="coupon code"
              />
              {couponStatus === "success" ? (
                <button
                  className="coupon-remove-btn"
                  onClick={removeCoupon}
                  aria-label="remove coupon"
                >
                  <RxCross2 />
                </button>
              ) : (
                <button
                  className="coupon-apply-btn"
                  onClick={applyCoupon}
                  disabled={isApplying}
                >
                  {isApplying ? "Applying..." : "Apply"}
                </button>
              )}
            </div>
            {couponStatus && (
              <div
                className={`coupon-message ${
                  couponStatus === "success" ? "success" : "error"
                }`}
              >
                {couponStatus == "success" ? "" : couponMessage}
                {couponStatus === "success" && couponDiscount > 0 && (
                  <div className="coupon-saved">
                    You saved Rs {couponDiscount}
                  </div>
                )}
              </div>
            )}
          </div>

          {(() => {
            const selected =
              plansData.available_plans?.find((p) => p.name === selectedPlan) ||
              plansData.available_plans?.[0];
            const originalPrice = selected?.config?.original_price || 0;
            const discountedPrice = selected?.config?.discounted_price || 0;
            const limitedTimeDiscount = originalPrice - discountedPrice;
            const finalTotal = Math.max(0, discountedPrice - couponDiscount);

            return (
              <div className="order-summary-container">
                <h4 className="order-summary-header">Order Summary</h4>
                <div className="order-summary-content">
                  <div className="order-summary-item">
                    <span className="order-item-label">Acadally Pro</span>
                    <span className="order-total-price">
                      Rs. {originalPrice}
                    </span>
                  </div>
                  <div className="order-summary-item">
                    <span className="order-item-label">
                      Limited Time Discount
                    </span>
                    <span className="order-item-price order-item-discount">
                      -Rs. {limitedTimeDiscount}
                    </span>
                  </div>
                  {couponDiscount > 0 && (
                    <div className="order-summary-item">
                      <span className="order-item-label">Coupon Discount</span>
                      <span className="order-item-price order-item-discount">
                        -Rs. {couponDiscount}
                      </span>
                    </div>
                  )}
                  <div className="order-summary-item">
                    <span className="order-total-label">Total</span>
                    <span className="order-total-price">Rs. {finalTotal}</span>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
        <div className="popup-footer">
          <button
            className="understood-btn"
            onClick={() => onPayNow(appliedCoupon)}
          >
            Pay Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPopup;
