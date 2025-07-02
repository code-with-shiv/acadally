"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import backArrowImg from "../../../../public/images/studentimg/left.svg";
import B2cdelete from "../../../../public/images/studentimg/b2cdelete_icon.svg";
import Visalogo from "../../../../public/images/studentimg/Visa_logo.svg";
import { useRouter } from "next/navigation";
import Loader from "../../components/studentcomponent/Loader";
import "../../../../public/style/student.css";

const PaymentMethod = ({ subjectData }) => {
  const router = useRouter();
  const [isLoader, setIsloader] = useState(false);


  const handleGoBack =  () => {
    setIsloader(true);
    router.push(
      `/student/subscriptiondetails`
    );
  };

  return (
    <div className="profile-container">
      
        <div className="dfjs">
          <div className="profile-back-arrow">
            <span
                onClick={handleGoBack}
              style={{ cursor: "pointer" }}
            >
              <Image src={backArrowImg} alt="Back" />
            </span>
            <h4>Payment Method</h4>
          </div>

          <div className="cancelSubscription">
            <Image src={B2cdelete} alt="B2c Delete" width={20} height={20} />
            <p>Cancel Subscription</p>
          </div>
        </div>



        <div className="payment-method-container">
          <div className="payment-card">
            <div className="payment-card-header">
                <Image src={Visalogo} alt="Visa Logo" width={70} height={40} />
                <div className="card-email">
                    mo******@0kicici
                </div>
            </div>
            
            <div className="payment-card-body">
              <div className="payment-date">
                <span className="payment-label">Payment Date: </span>
                <span className="payment-value">19 May 2025</span>
              </div>
              <div>
                <button className="update-payment-btn">Update Payment Method</button>
              </div>
            </div>
          </div>
        </div>


      {isLoader ? <Loader /> : ""}
    </div>
  );
};

export default PaymentMethod;
