// Place this inside SubscriptionDetails.jsx (or a shared modal file)
import React from "react";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import B2cpopupOptionCheck from "../../../../../public/images/studentimg/b2cpopupOptionCheck.svg";
import dayjs from "dayjs";
const SubscriptionSuccessPopup = ({
  open,
  onClose,
  plan,
  type = "upgrade", // "buy" or "upgrade"
}) => {
  if (!open || !plan) return null;
console.log("SubscriptionSuccessPopup", plan);
  return (
    <div className="popup-overlay">
      <div className="b2c-upgrade-subscription">
        <div className="popup-header">
          <h2></h2>
          <button className="close-btn" style={{ top: "0px" }} onClick={onClose}>
            <RxCross2 />
          </button>
        </div>
        <Image src={B2cpopupOptionCheck} alt="Success" width={100} height={100} />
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
            {type === "buy" ? "Plan Confirmed!" : "Upgrade Successful!"}
          </h3>
          <p style={{ margin: "10px 0px" }}>
            {type === "buy"
              ? `You are now subscribed to AcadAlly.`
              : `Your subscription has been upgraded to our premium ${plan.title} plan`}
          </p>
          <div
            className={`subscription-card ${plan.name.replace("_", "-")}-card`}
            style={{ padding: "20px" }}
          >
            <div className="subscription-card-left" style={{ width: "100%", color: "#fff" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h3>{plan.title}</h3>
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
              {/* {plan.config?.duration_months} Months */}
              {/* <p className="duration" style={{ color: "#fff" }}>
                
                12 Months (24 Aug 2025 - 24 Oct 2025)
              </p> */}
              <p className="duration" style={{ color: "#fff" }}>
  {plan.config?.duration_months} Months (
    {plan.created_at
      ? dayjs.unix(plan.created_at).format("DD MMM YYYY")
      : "-"}
    {" - "}
    {plan.created_at && plan.config?.duration_months
      ? dayjs.unix(plan.created_at).add(plan.config.duration_months, "month").format("DD MMM YYYY")
      : "-"}
  )
</p>
         <p className="savings" style={{ color: "#fff", textAlign: "right" }}>
          Next Billing on :{" "}
          {plan.next_billing_date
            ? dayjs(plan.next_billing_date).add(1, "day").format("DD MMM YYYY")
            : plan.created_at && plan.config?.duration_months
              ? dayjs.unix(plan.created_at).add(plan.config.duration_months, "month").add(1, "day").format("DD MMM YYYY")
              : "-"}
        </p>
                              {/* <p className="savings" style={{ color: "#fff", textAlign: "right" }}>

                                Next Billing on : 24th Sept 2026
                                {/* You save
                                <span className="percentage">
                                  {" "}
                                  ₹{plan.config?.original_price - plan.config?.discounted_price} (
                                  {Math.round(
                                    ((plan.config?.original_price - plan.config?.discounted_price) /
                                      plan.config?.original_price) *
                                      100
                                  )}
                                  % off)
                                </span> */}
                              {/* </p> */} 
            </div>
          </div>
          <div className="popup-content" style={{ marginTop: "0px" }}>
            <p>You now have access for</p>
            <h3 style={{ color: "#FF8A00", fontWeight: "700", margin: "10px 0" }}>
              {plan.config?.duration_months} months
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
};

export default SubscriptionSuccessPopup;