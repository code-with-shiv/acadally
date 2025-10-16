"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import BestValue from "../../../../../public/images/studentimg/bestValue_banner.svg";
import Originalpriceline from "../../../../../public/images/studentimg/originalpriceline.svg";
import Feature1 from "../../../../../public/images/studentimg/academic1.svg";
import Feature2 from "../../../../../public/images/studentimg/academic2.svg";
import Feature3 from "../../../../../public/images/studentimg/academic3.svg";
import Feature4 from "../../../../../public/images/studentimg/academic4.svg";
import lockVideoIcon from "../../../../../public/images/studentimg/lockVideoIcon.svg";
import EliteUpgrade from "../../../../../public/images/studentimg/eliteUpgrade.svg";
import SmartUpgrade from "../../../../../public/images/studentimg/smartUpgrade.svg";
import ProUpgrade from "../../../../../public/images/studentimg/proUpgrade.svg";



export default function EliteSmartProUpgradePopup({ onClose, planType = 'elite' }) {
  const [activeTooltip, setActiveTooltip] = useState(null);
  const tooltipRef = useRef(null);
  const iconRefs = useRef({});
  
  // Get plan-specific content
  const getPlanContent = () => {
    switch(planType) {
      case 'smart':
        return {
          image: SmartUpgrade,
          title: 'With Smart, You Can:',
          highlightClass: 'b2b-feature-smarthighlight',
          amountSectionClass: 'b2b-smart-amount-section',
          payButtonClass: 'b2b-smart-paynow-btn',
          termsClass: 'b2b-smart-terms-text'
        };
      case 'pro':
        return {
          image: ProUpgrade,
          title: 'With Pro, You Can:',
          highlightClass: 'b2b-feature-prohighlight',
          amountSectionClass: 'b2b-pro-amount-section',
          payButtonClass: 'b2b-pro-paynow-btn',
          termsClass: 'b2b-pro-terms-text'
        };
      case 'elite':
      default:
        return {
          image: EliteUpgrade,
          title: 'With Elite, You Can:',
          highlightClass: 'b2b-feature-elitehighlight',
          amountSectionClass: 'b2b-elite-amount-section',
          payButtonClass: 'b2b-elite-paynow-btn',
          termsClass: 'b2b-elite-terms-text'
        };
    }
  };

  const planContent = getPlanContent();
  const handleTooltipClick = (id, e) => {
    e.stopPropagation();
    setActiveTooltip((prev) => (prev === id ? null : id));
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

  const handleContinue = () => {
    console.log(`Selected plan: ${planType}`);
    onClose();
  };

  return (
    <div className="popup-overlay">
      <div className="popup-box" style={{ padding: "0px" }}>
        <div className="popup-header"
          style={{
              justifyContent: "space-between",
              padding: "15px 15px 0px 15px",
              margin: "0px",
            }}
          >
          <h2></h2>
          <button
            className="close-btn"
            style={{ position: "relative" }}
            onClick={onClose}
          >
            <RxCross2 />
          </button>
        </div>

          <Image src={planContent.image} alt="PlantPopup" style={{margin:'0px auto'}}/>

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
                <h4 className="b2b-feature-title">Full Academic Year Coverage</h4>
                <p className="b2b-feature-description">
                  Valid from 
                  
                  <span className={planContent.highlightClass}>
                      August 2025
                    </span>
                   to
                   <span
                      className={planContent.highlightClass}
                    >
                      July 2026
                    </span>
                </p>
              </div>
            </div>
            <div className="b2b-feature-item">
              <Image
                src={Feature2}
                alt="Brain Icon"
                width={40}
                height={40}
                className="b2b-feature-icon"
              />
              <div className="b2b-feature-content">
                <h4 className="b2b-feature-title">10x stronger Ally</h4>
                <p className="b2b-feature-description">
                  10x more than the free plan
                </p>
              </div>
            </div>
            <div className="b2b-feature-item">
              <Image
                src={Feature3}
                alt="Calendar Icon"
                width={40}
                height={40}
                className="b2b-feature-icon"
              />
              <div className="b2b-feature-content">
                <h4 className="b2b-feature-title">Unlimited Revision Tests</h4>
                <p className="b2b-feature-description">
                  Create as many revision tests as you need
                </p>
              </div>
            </div>

            <div className="b2b-feature-item">
              <Image
                src={Feature4}
                alt="Video Icon"
                width={40}
                height={40}
                className="b2b-feature-icon"
              />
              <div className="b2b-feature-content">
                <h4 className="b2b-feature-title">Get Unlimited Video Access</h4>
                <p className="b2b-feature-description">
                  <div
                    className="resourceDescriptionText"
                    style={{ display: "inline" }}
                  >
                    <span
                      ref={(el) => (iconRefs.current["videos-tooltip-1"] = el)}
                      onClick={(e) => handleTooltipClick("videos-tooltip-1", e)}
                      className={planContent.highlightClass}
                    >
                      150+ bite-sized Videos
                    </span>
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
                                Basic Arithmetic Operations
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
                                Geometry Fundamentals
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
                                Number Theory Basics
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
                                And 145+ more videos...
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  and
                  <div
                    className="resourceDescriptionText"
                    style={{ display: "inline" }}
                  >
                    <span
                      ref={(el) => (iconRefs.current["videos-tooltip-2"] = el)}
                      onClick={(e) => handleTooltipClick("videos-tooltip-2", e)}
                      className={planContent.highlightClass}
                    >
                      75+ long-form Videos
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
                                Advanced Calculus Concepts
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
                                Physics Problem Solving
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
                                Chemistry Reaction Mechanisms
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
                                Biology Deep Dive Sessions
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
                                And 70+ more comprehensive videos...
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </p>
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

        <div className="b2b-subscription-footer">

          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' , gap: '10px'}}>
            <div style={{ width: "70%" }}>
              <div className={planContent.amountSectionClass}>
                <p >₹4,999</p>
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

            <button className={planContent.payButtonClass} onClick={handleContinue}>
              Pay now
            </button>
          </div>


          <p className={planContent.termsClass}>
            By proceeding, you agree to our{" "}
            <br />
            <span >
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
  );
}
