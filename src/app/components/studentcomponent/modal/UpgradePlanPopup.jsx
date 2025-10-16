

'use client';
import React, { useState } from 'react';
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
import InfoTooltip from "../../../../../public/images/studentimg/InfoTooltip.svg";


export default function UpgradePlanPopup({ onClose }) {
  const [selectedPlan, setSelectedPlan] = useState('core');
  const [showOrderSummary, setShowOrderSummary] = useState(false);

  const handlePlanSelect = (planType) => {
    setSelectedPlan(planType);
  };

  const handleContinue = () => {
    console.log(`Selected plan: ${selectedPlan}`);
    onClose();
  };

  const toggleOrderSummary = () => {
    setShowOrderSummary(!showOrderSummary);
  };

  return (
    <div className="popup-overlay">
      <div className="popup-box" style={{padding: '0px'}}>

        <div
            className="popup-header"
            style={{ justifyContent: "space-between" , padding: '15px 15px 0px 15px' , margin:'0px'}}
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
          <button className="close-btn" onClick={onClose} style={{right: '20px'}}>
            <RxCross2 />
          </button>
        </div>
        <div className="subscription-plans-container" style={{gap:'0'}}>
            <div className="early-bird-offer">
                <p >
                    Upto{" "}
                    <span className="discount-text" style={{ color: "#ff8a00" }}>
                        60% off
                    </span>{" "}
                    on Early Bird Offers!
                </p>
            </div>

          <div className="b2c-currentplan-card">
            <div className="current-plan-header">
              <h3>Current Plan</h3>
              <div className="renewal-badge">
                Renews quarterly
              </div>
            </div>

            <div className="b2c-currentplan-price">
              <h4>Acadally <span style={{fontWeight: "700"}}>Core</span></h4>
              <div className="current-plan-amount" >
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

            <div className="next-billing-on">
              <h4>Next Billing on</h4>
              <div className="next-billing-dates">
                <p>24 Nov 2025</p>
                <button>
                  Change Plan
                  <Image
                    src={Nextbillingrightarrow}
                    alt="help"
                    width={20}
                    height={20}
                  />
                </button>
              </div>
            </div>
          </div>
          <div className="popular-plans-header">
            <h3>Popular plans</h3>
          </div>
          <div className="subscription-card b2c-confirmblue-card active">
            <div className="subscription-card-left">
              <h3>AcadAlly Core</h3>
              <p className="duration">12 Months</p>
              <p className="savings">
                You save{" "}
                <span className="percentage">
                  ₹7,000 (60% off)
                </span>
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
                    <span className="original-price">
                    ₹12,000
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
                  <div className="current-price">₹4,999</div>
                  <div className="per-month">₹417 / month</div>
                </div>
              </div>
            </div>
          </div>
          <div className="subscription-card b2c-quarterly-card">
            <div className="subscription-card-left">
              <h3>Quarterly</h3>
              <p className="duration">3 Months</p>
              <p className="savings">
                You save{" "}
                <span className="percentage">
                  ₹750 (25% off)
                </span>
              </p>
            </div>
            <div className="card-right">
              <div className="pricing-box">
                <div className="original-price-container">
                    <span className="original-price">
                    ₹3,000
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
                  <div className="current-price">₹2,249</div>
                  <div className="per-month">₹750 / month</div>
                </div>
              </div>
            </div>
          </div>

          <div className="coupon-section" style={{margin:'0px'}}>
            <label className="coupon-label">Coupon Code</label>
            <div className="coupon-input-row">
              <input
                type="text"
                className="coupon-input"
                placeholder="Enter Code"
                aria-label="coupon code"
              />
              <button className="coupon-apply-btn">
                Apply
              </button>
            </div>
          </div>
        </div>
        <div className="subscription-footer">

            <div style={{width: '70%'}}>
                <div className='total-amount-section'>
                    <p>₹4,999</p>
                    <div className="original-price-container" style={{margin: '0px'}}>
                        <span className="original-price">
                            ₹12,000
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
                                    <span className="order-summary-label">Acadally Pro</span>
                                    <span className="order-summary-value">Rs. 12,000</span>
                                </div>
                                <div className="order-summary-row">
                                    <span className="order-summary-label">Limited Time Discount</span>
                                    <span className="order-summary-value discount">-Rs. 7,001</span>
                                </div>

                              <div className="order-summary-row">
                                  <span className="order-summary-label">Coupon Discount</span>
                                  <span className="order-summary-value discount">-Rs. 7,001</span>
                                </div>

                                <div className="order-summary-divider"></div>
                                <div className="order-summary-row total">
                                    <span className="order-summary-label">Total</span>
                                    <span className="order-summary-value">Rs. 999</span>
                                </div>
                            </div>
                            <div className="order-summary-arrow"></div>
                        </div>
                    )}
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