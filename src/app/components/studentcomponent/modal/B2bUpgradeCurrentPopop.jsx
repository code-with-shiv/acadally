"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import BestValue from "../../../../../public/images/studentimg/bestValue_banner.svg";
import Originalpriceline from "../../../../../public/images/studentimg/originalpriceline.svg";
import b2cpopupHelp from "../../../../../public/images/studentimg/b2cpopupHelp.svg";
import b2cWhiteCalander from "../../../../../public/images/studentimg/b2cwhitecalander_icon.svg";
import CurrentPlancalender from "../../../../../public/images/studentimg/currentPlancalender.svg";
import CurrentPlanwallet from "../../../../../public/images/studentimg/currentPlanwallet.svg";
import Nextbillingrightarrow from "../../../../../public/images/studentimg/nextbillingrightarrow.svg";
import B2cdiscountpercent from "../../../../../public/images/studentimg/b2cdiscountpercent.svg";


export default function B2bUpgradeCurrentPopup({ onClose }) {
  const [selectedPlan, setSelectedPlan] = useState("core");

  const handlePlanSelect = (planType) => {
    setSelectedPlan(planType);
  };

  const handleContinue = () => {
    console.log(`Selected plan: ${selectedPlan}`);
    onClose();
  };

  return (
    <div className="popup-overlay">
      <div className="popup-box" style={{ padding: "0px" }}>
        <div
          className="popup-header"
          style={{
            justifyContent: "space-between",
            padding: "15px",
            margin: "0px",
          }}
        >
          <h2>Subscription</h2>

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
          {/* Current Plan */}
          <div className="b2c-currentplan-card">
            <div className="current-plan-header">
              <h3>Current Plan</h3>
              {/* <div className="renewal-badge">
                Renews quarterly
              </div> */}
            </div>

            <div className="b2c-currentplan-price">
              <h4>
                Acadally <span style={{ fontWeight: "700" }}>Core</span>
              </h4>
              <div className="current-plan-amount">
                <span className="calendar-icon">
                  <Image
                    src={CurrentPlanwallet}
                    alt="help"
                    width={20}
                    height={20}
                  />
                </span>
                <p>₹749 / month</p>
              </div>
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
          </div>

          <div className="popular-plans-header">
            <h3>Popular plans</h3>
          </div>




          <div className="subscription-card b2b-smart-card">
            <div className="subscription-card-left">
              <h3>AcadAlly Smart</h3>
              <p className="duration">
                Academic year :{" "}
                <span style={{ fontWeight: "700" }}>2025 - 2026</span>
              </p>

              <ul style={{ padding: "0px", margin: "0px" }}>
                <li className="subscription-feature-item">
                  <span className="subscription-feature-bullet"></span>
                  10x stronger Ally
                </li>
                <li className="subscription-feature-item">
                  <span className="subscription-feature-bullet"></span>
                  Unlimited Revision tests
                </li>
              </ul>
            </div>
            <div className="card-right">
              <div className="pricing-box">
                <div className="discount-banner">
                  <span className="discount-text">60% Off</span>
                </div>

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
                <button className="select-plan-btn">
                  <Image
                    src={B2cdiscountpercent}
                    alt="best value"
                    width={15}
                    height={15}
                  />
                  You save ₹7,001
                </button>
              </div>
            </div>
          </div>


          <div className="subscription-card b2b-pro-card ">
            <div className="subscription-card-left">
              <h3>AcadAlly Pro</h3>
              <p className="duration">
                Academic year :{" "}
                <span style={{ fontWeight: "700" }}>2025 - 2026</span>
              </p>

              <ul style={{ padding: "0px", margin: "0px" }}>
                <li className="subscription-feature-item">
                  <span className="subscription-feature-bullet"></span>
                  Unlimited Video Access
                </li>
              </ul>
            </div>
            <div className="card-right">
              <div className="pricing-box">
                {/* 58% Off Banner */}
                <div className="discount-banner">
                  <span className="discount-text">58% Off</span>
                </div>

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
                <button className="select-plan-btn">
                  <Image
                    src={B2cdiscountpercent}
                    alt="best value"
                    width={15}
                    height={15}
                  />
                  You save ₹7,001
                </button>
              </div>
            </div>
          </div>





          {/* Coupon Section */}
          <div className="coupon-section" style={{ margin: "0px" }}>
            <label className="coupon-label">Coupon Code</label>
            <div className="coupon-input-row">
              <input
                type="text"
                className="coupon-input"
                placeholder="Enter Code"
                aria-label="coupon code"
              />
              <button className="coupon-apply-btn">Apply</button>
            </div>
          </div>
        </div>

        <div className="subscription-footer">
          <div style={{ width: "70%" }}>
            <div className="total-amount-section">
              <p>₹4,999</p>
              <div
                className="original-price-container"
                style={{ margin: "0px" }}
              >
                <span className="original-price">₹12,000</span>
                <Image
                  src={Originalpriceline}
                  alt="strikethrough"
                  width={60}
                  height={8}
                  className="price-strikethrough-img"
                />
              </div>
            </div>

            <div className="amount-payable-section">
              <p>Amount payable</p>
            </div>
          </div>

          <button className="understood-btn" onClick={handleContinue}>
            Pay now
          </button>
        </div>
      </div>
    </div>
  );
}
