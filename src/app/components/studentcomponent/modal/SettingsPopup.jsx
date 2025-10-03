

'use client';
import React, { useState } from 'react';
import Link from "next/link";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import BestValue from "../../../../../public/images/studentimg/bestValue_banner.svg";
import Originalpriceline from "../../../../../public/images/studentimg/originalpriceline.svg";



export default function SettingsPopup({ onClose }) {
  const [selectedPlan, setSelectedPlan] = useState('core');

  const handlePlanSelect = (planType) => {
    setSelectedPlan(planType);
  };

  const handleContinue = () => {
    console.log(`Selected plan: ${selectedPlan}`);
    onClose();
  };

  return (
    <div className="popup-overlay">
      <div className="popup-box" style={{padding: '0px'}}>

        <div
            className="popup-header"
            style={{ justifyContent: "space-between" , padding: '20px 20px 0px 20px' , margin:'0px'}}
        >
            <h2>Subscription</h2>
            <button
            className="close-btn"
            style={{position: 'relative'}}
            onClick={onClose}
            >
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
          
          {/* Yearly Plan */}
          <div className="subscription-card b2c-yearly-card active">
            <div className="subscription-card-left">
              <h3>Yearly</h3>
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

          {/* Half Yearly Plan */}
          {/* <div className="subscription-card b2c-half-yearly-card">
            <div className="subscription-card-left">
              <h3>Half Yearly</h3>
              <p className="duration">6 Months</p>
              <p className="savings">
                You save{" "}
                <span className="percentage">
                  ₹2,400 (40% off)
                </span>
              </p>
            </div>
            <div className="card-right">
              <div className="pricing-box">
                <div className="original-price-container">
                    <span className="original-price">
                    ₹6,000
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
                  <div className="current-price">₹3,599</div>
                  <div className="per-month">₹600 / month</div>
                </div>
              </div>
            </div>
          </div> */}

          {/* Quarterly Plan */}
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

          {/* Coupon Section */}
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

                <div className='amount-payable-section'>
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