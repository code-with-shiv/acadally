import React, { useEffect, useState } from "react";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import Originalpriceline from "../../../../../public/images/studentimg/originalpriceline.svg";
import BlueCloud from "../../../../../public/images/studentimg/blueCloud.svg";
import { getAmountByGrade } from "../../../components/studentcomponent/studentapi/studentapis";
import { createPortal } from "react-dom";

const ShowPlanPopupVas = ({
  open,
  onClose,
  handleVasPayNow,
  isVasApiLoader,
}) => {
  const [timer, setTimer] = useState({
    hours: "00",
    minutes: "00",
    seconds: "00",
  });
  const [amountGrade, setAmountGrade] = useState(null);
  useEffect(() => {
    if (open) {
      const fetchAmount = async () => {
        try {
          const response = await getAmountByGrade();
          setAmountGrade(response);
        } catch (error) {
          // showApiError(`/studentapis/get_amount_by_grade`, error);
        }
      };
      fetchAmount();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const updateTimer = () => {
      const now = new Date();
      const tomorrow = new Date();
      tomorrow.setHours(24, 0, 0, 0); // next midnight
      const diff = tomorrow - now;

      const hours = String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(
        2,
        "0"
      );
      const minutes = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(
        2,
        "0"
      );
      const seconds = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");

      setTimer({ hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [open]);

  if (!open) return null;

  return (
    createPortal(<div className="popup-overlay" style={{ zIndex: 10000 }}>
      <div className="b2c-subscription-action">
        <div className="popup-header" style={{ justifyContent: "flex-start" }}>
          <h2>Confirm Your Subscription</h2>
          <button className="close-btn" onClick={onClose}>
            <RxCross2 />
          </button>
        </div>
        <div className="subscription-content">
          <div className="subscription-card b2byear-card">
            <div>
              <p
                className="cardyear"
                style={{
                  fontWeight: 800,
                  marginBottom: "10px",
                  fontSize: "16px",
                }}
              >
                1 Year Plan
              </p>
              <div className="card-right">
                <div className="pricing-box" style={{ textAlign: "center" }}>
                  <div className="original-price-container">
                    <span className="original-price">
                      ₹{amountGrade?.data?.total_amount ?? 2000}
                    </span>
                    <Image
                      src={Originalpriceline}
                      alt="strikethrough"
                      width={60}
                      height={8}
                      className="price-strikethrough-img"
                    />
                  </div>
                  <div
                    className="price-current-container"
                    style={{ justifyContent: "center" }}
                  >
                    <div className="current-price">
                      ₹{amountGrade?.data?.final_amount ?? 999}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="subscription-card-left">
              <div className="discount-cloud-container">
                <div className="cloud-background-with-image">
                  <Image
                    src={BlueCloud}
                    alt="Cloud Background"
                    width={60}
                    height={30}
                    className="cloud-background-img"
                  />
                  <div className="discount-content">
                    <div className="discount-percentage">
                      {amountGrade?.data?.discount_percent ?? 50}%
                    </div>
                    <div className="discount-text">Discount</div>
                  </div>
                </div>
                <div className="countdown-timer">
                  <div className="timer-box">
                    <div className="timer-number">{timer.hours}</div>
                  </div>
                  <div className="timer-separator">:</div>
                  <div className="timer-box">
                    <div className="timer-number">{timer.minutes}</div>
                  </div>
                  <div className="timer-separator">:</div>
                  <div className="timer-box">
                    <div className="timer-number">{timer.seconds}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="order-summary-container">
            <h4 className="order-summary-header">Order Summary</h4>
            <div className="order-summary-content">
              <div className="order-summary-item">
                <span className="order-item-label">Acadally Pro</span>
                <span className="order-item-price">
                  Rs. {amountGrade?.data?.total_amount ?? 2000}
                </span>
              </div>
              <div className="order-summary-item">
                <span className="order-item-label">Limited Time Discount</span>
                <span className="order-item-price order-item-discount">
                  -Rs. {amountGrade?.data?.discount_amount ?? 1001}
                </span>
              </div>
              <div className="order-summary-item">
                <span className="order-total-label">Total</span>
                <span className="order-total-price">
                  Rs. {amountGrade?.data?.final_amount ?? 999}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="popup-footer">
          <button
            className="understood-btn"
            onClick={handleVasPayNow}
            disabled={isVasApiLoader}
          >
            Pay Now
          </button>
        </div>
      </div>
    </div>, document.body)
  );
};

export default ShowPlanPopupVas;
