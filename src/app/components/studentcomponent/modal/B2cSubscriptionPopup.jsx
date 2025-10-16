'use client';
import React, { useState } from 'react';
import Link from "next/link";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";

export default function B2cSubscriptionPopup({ onClose }) {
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
            style={{ justifyContent: "space-between" , padding: '15px' , margin:'0px'}}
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


        <div className="subscription-plans-container">
          {/* AcadAlly Core Plan */}
          <div 
            className={`b2c-subscription-plan-card subscription-plan-core ${selectedPlan === 'core' ? 'selected' : ''}`}
            onClick={() => handlePlanSelect('core')}
          >
            <div className="subscription-plan-header">
              <h3 className="subscription-plan-name">AcadAlly Core</h3>
              <div className="subscription-plan-price" >₹417 / month</div>
            </div>
            <ul className="subscription-features-list">
              <li className="subscription-feature-item">
                <span className="subscription-feature-bullet"></span>
                Unlimited chapter quizzes
              </li>
              <li className="subscription-feature-item">
                <span className="subscription-feature-bullet"></span>
                Track your progress
              </li>
              <li className="subscription-feature-item">
                <span className="subscription-feature-bullet"></span>
                Boost Concepts
              </li>
              <li className="subscription-feature-item">
                <span className="subscription-feature-bullet"></span>
                Unlimited Video Access
              </li>
            </ul>
          </div>

          {/* AcadAlly Smart Plan */}
          <div 
            className={`b2c-subscription-plan-card subscription-plan-smart ${selectedPlan === 'smart' ? 'selected' : ''}`}
            onClick={() => handlePlanSelect('smart')}
          >
            <div className="subscription-plan-header">
              <h3 className="subscription-plan-name">AcadAlly Smart</h3>
              <div className="subscription-plan-price">₹500 / month</div>
            </div>
            <ul className="subscription-features-list">
              <li className="subscription-feature-item">
                <span className="subscription-feature-bullet"></span>
                10x stronger Ally
              </li>
              <li className="subscription-feature-item">
                <span className="subscription-feature-bullet"></span>
                Unlimited Revision Tests
              </li>
              <li className="subscription-feature-item">
                <span className="subscription-feature-bullet"></span>
                Track your progress
              </li>
              <li className="subscription-feature-item">
                <span className="subscription-feature-bullet"></span>
                Unlimited chapter quizzes
              </li>
              <li className="subscription-feature-item">
                <span className="subscription-feature-bullet"></span>
                Boost Concepts
              </li>
              <li className="subscription-feature-item">
                <span className="subscription-feature-bullet"></span>
                Unlimited Video Access
              </li>
            </ul>
          </div>
        </div>


        <div className="subscription-footer" style={{backgroundColor: '#FFF',}}>
            <button className="understood-btn" onClick={handleContinue}>
                Continue
            </button>
        </div>
      </div>
    </div>
  );
}