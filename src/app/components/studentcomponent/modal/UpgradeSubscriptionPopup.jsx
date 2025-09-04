import React, { useEffect, useState } from "react";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import dayjs from "dayjs";
import BestValue from "../../../../../public/images/studentimg/bestValue_banner.svg";
import Originalpriceline from "../../../../../public/images/studentimg/originalpriceline.svg";
import b2cpopupHelp from "../../../../../public/images/studentimg/b2cpopupHelp.svg";
import b2cWhiteCalander from "../../../../../public/images/studentimg/b2cwhitecalander_icon.svg";
import axiosInstance from "../../../auth";

const UpgradePlanPopup = ({
  open,
  onClose,
  plansData,
  selectedPlan,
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

  // Reset coupon fields when selectedPlan changes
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

  if (!open) return null;
  return (
    <div className="popup-overlay">
      <div className="quiz-popup-box">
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
          <button className="close-btn" onClick={onClose}>
            <RxCross2 />
          </button>
        </div>

        <div className="subscription-content">
          {/* Current Plan */}
          <div className="current-plan-card">
            <div className="current-plan-header">
              <h3>Current Plan</h3>
              {plansData.current_plan?.cancel_at_cycle_end === false &&
                plansData.current_plan?.subscription_id && (
                  <div className="renewal-badge">
                    Renews {plansData.current_plan?.title?.toLowerCase() || ""}
                  </div>
                )}
            </div>

            <div className="current-plan-price">
              {(() => {
                const planMap = {
                  yearly: { label: "yearly", multiplier: 12, months: 12 },
                  half_yearly: {
                    label: "half yearly",
                    multiplier: 6,
                    months: 6,
                  },
                  quarterly: { label: "quarterly", multiplier: 3, months: 3 },
                  monthly: { label: "monthly", multiplier: 1, months: 1 },
                };
                const plan = planMap[plansData?.current_plan?.name];
                if (!plan || !plansData?.current_plan?.per_month) return "—";
                const total =
                  plansData?.current_plan?.per_month * plan.multiplier;
                return (
                  <p>
                    ₹{plansData?.current_plan?.discounted_price} {plan.label}
                  </p>
                );
              })()}
              {/* ₹{plansData.current_plan?.per_month} / month */}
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
                {formatDate(plansData.current_plan?.current_start)} -{" "}
                {formatDate(plansData.current_plan?.current_end)}
              </div>
            </div>
            <div className="next-renewal">
              {plansData.current_plan?.cancel_at_cycle_end === false &&
              plansData.current_plan?.subscription_id ? (
                <>Next renewal date: </>
              ) : (
                <>Expires on: </>
              )}
              {/* Next renewal date :{" "} */}
              <span style={{ fontWeight: "700" }}>
                {formatDate(
                  dayjs
                    .unix(plansData.current_plan?.charge_at)
                    .add(0, "day")
                    .unix()
                )}
              </span>
            </div>
          </div>

          {/* Popular Plans */}
          <div className="popular-plans-header">
            <h3>Popular plans</h3>
          </div>
          {plansData.available_plans
            ?.slice()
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

export default UpgradePlanPopup;
