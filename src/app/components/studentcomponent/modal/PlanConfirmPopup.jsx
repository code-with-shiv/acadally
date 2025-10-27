'use client';
import React from 'react';
import Link from "next/link";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import B2cpopupOptionCheck from "../../../../../public/images/studentimg/b2cpopupOptionCheck.svg";

export default function PlanConfirmPopup({ onClose }) {



  return (
    <div className="popup-overlay">
      <div className="b2c-upgrade-subscription">
        <div className="popup-header">
          <h2></h2>
          <button
            className="close-btn"
            style={{ top: "0px" }}
            onClick={onClose}
          >
            <RxCross2 />
          </button>
        </div>
        <Image
          src={B2cpopupOptionCheck}
          alt="Success"
          width={100}
          height={100}
        />
        <div className="popup-content" style={{ marginTop: "20px" }}>
          <h3
            style={{
              color: "#5E5E5E",
              marginBottom: "12px",
              fontSize: "21px",
              width: "95%",
              margin: "0 auto",
            }}
          >
            Plan Confirmed!
          </h3>
          <p style={{ margin: "10px 0px" }}>
            You are now subscribed to AcadAlly.
          </p>
          <div
            className="subscription-card b2c-confirmblue-card"
            style={{ padding: "20px" }}
          >
            <div
              className="subscription-card-left"
              style={{ width: "100%", color: "#fff" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <h3>AcadAlly Core </h3>
                <span
                  style={{
                    backgroundColor: "#fff",
                    color: "#8C4CCB",
                    padding: "4px 20px",
                    borderRadius: "3px",
                    fontWeight: "600",
                  }}
                >
                  Active
                </span>
              </div>
              <p className="duration" style={{ color: "#fff" , fontSize: '12px' }}>
                Yearly (24 Aug 2025 - 24 Oct 2025)
              </p>
              <p
                className="savings"
                style={{ color: "#fff", textAlign: "right" , fontSize: '13px' }}
              >
                Next Billing on : <span style={{ fontWeight: "700" }}>24th Sept 2026 </span>
              </p>
            </div>
          </div>
          <div className="popup-content" style={{ marginTop: "0px" }}>
            <p>You now have access for</p>
            <h3
              style={{ color: "#FF8A00", fontWeight: "700", margin: "10px 0" }}
            >
              months
            </h3>
          </div>
        </div>
        <div className="popup-footer">
          <button className="understood-btn" onClick={onClose}>
            Continue to Dashboard
          </button>
        </div>
      </div>
    
    </div>
  );
}