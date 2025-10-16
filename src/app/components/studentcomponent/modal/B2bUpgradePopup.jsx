"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import BestValue from "../../../../../public/images/studentimg/bestValue_banner.svg";
import Originalpriceline from "../../../../../public/images/studentimg/originalpriceline.svg";
import B2cdiscountpercent from "../../../../../public/images/studentimg/b2cdiscountpercent.svg";
import EliteSmartProUpgradePopup from "./EliteSmartProUpgradePopup";

export default function B2bUpgradePopup({ onClose }) {
  const [selectedPlan, setSelectedPlan] = useState("core");
  const [showEliteSmartProPopup, setShowEliteSmartProPopup] = useState(false);
  const [selectedPlanType, setSelectedPlanType] = useState(null);

  const handlePlanSelect = (planType) => {
    setSelectedPlan(planType);
  };

  const handleCardClick = (planType) => {
    setSelectedPlanType(planType);
    setShowEliteSmartProPopup(true);
  };

  const handleCloseEliteSmartProPopup = () => {
    setShowEliteSmartProPopup(false);
    setSelectedPlanType(null);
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
          <h2>Upgrade</h2>
          <button
            className="close-btn"
            style={{ position: "relative" }}
            onClick={onClose}
          >
            <RxCross2 />
          </button>
        </div>

        <div className="subscription-plans-container" style={{ gap: "0" , marginBottom: '0px' }}>
          
          <div className="subscription-card b2b-elite-card" onClick={() => handleCardClick('elite')} style={{ cursor: 'pointer' }}>
            <div className="subscription-card-left">
              <h3>AcadAlly Elite</h3>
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

          <div className="subscription-card b2b-smart-card" onClick={() => handleCardClick('smart')} style={{ cursor: 'pointer' }}>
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

          <div className="subscription-card b2b-pro-card" onClick={() => handleCardClick('pro')} style={{ cursor: 'pointer' }}>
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

        </div>

        <div className="subscription-footer" style={{backgroundColor: '#FFF',}}>
            <button className="understood-btn" onClick={handleContinue}>
                Continue
            </button>
        </div>



      </div>
      
      {showEliteSmartProPopup && (
        <EliteSmartProUpgradePopup 
          onClose={handleCloseEliteSmartProPopup} 
          planType={selectedPlanType}
        />
      )}
    </div>
  );
}
