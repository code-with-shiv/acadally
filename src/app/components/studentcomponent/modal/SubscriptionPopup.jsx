import React from "react";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import BestValue from "../../../../../public/images/studentimg/bestValue_banner.svg";
import Originalpriceline from "../../../../../public/images/studentimg/originalpriceline.svg";

const SubscriptionPopup = ({
  open,
  onClose,
  plansData,
  selectedPlan,
  onSelectPlan,
  onPayNow,
}) => {
  if (!open || !plansData?.available_plans) return null;

  return (
    <div className="popup-overlay">
      <div className="quiz-popup-box" style={{ minWidth: "500px", maxHeight: "95vh" }}>
        <div className="popup-header" style={{ justifyContent: "flex-start" }}>
          <h2>Subscriptions</h2>
          <button className="close-btn" onClick={onClose}>
            <RxCross2 />
          </button>
        </div>
        <div className="subscription-content">
          <div className="early-bird-offer">
            <p>
              Upto <span className="discount-text">60% off</span> on Early Bird Offers!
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
                className={`subscription-card ${plan.name.replace("_", "-")}-card ${selectedPlan === plan.name ? "active" : ""}`}
                onClick={() => onSelectPlan(plan.name)}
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
                  const selected = plansData.available_plans.find((p) => p.name === selectedPlan);
                  return selected ? selected.config.discounted_price.toLocaleString() : "";
                })()}
              </span>
            </div>
          </div>
        </div>
        <div className="popup-footer">
          <button className="understood-btn" onClick={onPayNow}>Pay Now</button>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPopup;