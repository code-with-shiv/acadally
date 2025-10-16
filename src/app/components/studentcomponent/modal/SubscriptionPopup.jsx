import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import BestValue from "../../../../../public/images/studentimg/bestValue_banner.svg";
import Originalpriceline from "../../../../../public/images/studentimg/originalpriceline.svg";

import ShowPlanPopupVas from "./ShowPlanPopupVas";
import InfoTooltip from "../../../../../public/images/studentimg/InfoTooltip.svg";
import axiosInstance from "../../../auth";
const SubscriptionPopup = ({
  open,
  onClose,
  plansData,
  onPayNow,
}) => {
  // const [couponCode, setCouponCode] = useState("");
  // const [couponStatus, setCouponStatus] = useState(null); // 'success' | 'error' | null
  // const [couponMessage, setCouponMessage] = useState("");
  // const [couponDiscount, setCouponDiscount] = useState(0);
  // const [isApplying, setIsApplying] = useState(false);
  // const [appliedCoupon, setAppliedCoupon] = useState("");

  // const applyCoupon = async () => {
  //   if (!couponCode.trim()) {
  //     setCouponStatus("error");
  //     setCouponMessage("Please enter a coupon code");
  //     return;
  //   }
  //   setIsApplying(true);
  //   try {
  //     // Get the selected plan's discounted price
  //     const selected =
  //       plansData.available_plans?.find((p) => p.name === selectedPlan) ||
  //       plansData.available_plans?.[0];
  //     const amount = selected?.config?.discounted_price || 0;

  //     // API call to check coupon
  //     const response = await axiosInstance.post("/studentapis/check_coupon", {
  //       coupon_code: couponCode.trim(),
  //       amount: amount,
  //     });

  //     if (
  //       response?.data?.status?.toLowerCase() == "success" &&
  //       response?.data?.data?.valid == true
  //     ) {
  //       setCouponStatus("success");
  //       setAppliedCoupon(couponCode.trim());
  //       setCouponCode(`"${couponCode.trim()}" Coupon Applied!`);
  //       setCouponMessage(`"${couponCode.trim()}" Coupon Applied!`);
  //       setCouponDiscount(response.data.data.value || 0);
  //     } else {
  //       setCouponStatus("error");
  //       setAppliedCoupon("");
  //       setCouponMessage(response.data.message || "Invalid Coupon Code");
  //       setCouponDiscount(0);
  //     }
  //   } catch (error) {
  //     console.error("Coupon validation error:", error);
  //     setCouponStatus("error");
  //     setAppliedCoupon("");
  //     setCouponMessage(error.response?.data?.message || "Invalid Coupon Code");
  //     setCouponDiscount(0);
  //   } finally {
  //     setIsApplying(false);
  //   }
  // };


  // useEffect(() => {
  //   setCouponCode("");
  //   setCouponStatus(null);
  //   setCouponMessage("");
  //   setCouponDiscount(0);
  //   setAppliedCoupon("");
  // }, [selectedPlan]);

  // const removeCoupon = () => {
  //   setAppliedCoupon("");
  //   setCouponCode("");
  //   setCouponStatus(null);
  //   setCouponMessage("");
  //   setCouponDiscount(0);
  // };
console.log(`Plans Data:`, plansData);


// Move ALL state declarations to the top, before any functions
  const [couponCode, setCouponCode] = useState("");
  const [couponStatus, setCouponStatus] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [isApplying, setIsApplying] = useState(false);
  const [showOrderSummary, setShowOrderSummary] = useState(false);
  
  // MOVE THESE TO THE TOP - they're currently declared after being used
  const [selectedPlan, setSelectedPlan] = useState('');
  const [selectedPlanData, setSelectedPlanData] = useState(null);
  const [selectedPlanId, setSelectedPlanId] = useState(null);
  const [ShowPlanPopupB2c, setShowPlanPopupB2c] = useState(false);
  
  // Other states
  const [currentPlan, setCurrentPlan] = useState(null);
  const [planContent, setPlanContent] = useState({});
  const [planType, setPlanType] = useState("");

  const tooltipRef = useRef(null);
  const iconRefs = useRef({});


  useEffect(() => {
  const handleClickOutside = (event) => {
    // Check if the click is outside both the tooltip and the info icon
    const tooltipElement = document.querySelector('.order-summary-tooltip');
    const infoIconElement = document.querySelector('.amount-payable-section img');
    
    if (showOrderSummary && 
        tooltipElement && 
        !tooltipElement.contains(event.target) &&
        infoIconElement &&
        !infoIconElement.contains(event.target)) {
      setShowOrderSummary(false);
    }
  };

  // Add event listener when tooltip is shown
  if (showOrderSummary) {
    document.addEventListener('mousedown', handleClickOutside);
  }

  // Cleanup event listener
  return () => {
    document.removeEventListener('mousedown', handleClickOutside);
  };
}, [showOrderSummary]);

//   const [couponCode, setCouponCode] = useState("");
//   const [currentPlan, setCurrentPlan] = useState(null);
//   const [planContent, setPlanContent] = useState({});
//   const [planType, setPlanType] = useState("");

//   const tooltipRef = useRef(null);
//   const iconRefs = useRef({});

//   const [couponStatus, setCouponStatus] = useState(""); // "success", "error", ""
// const [couponMessage, setCouponMessage] = useState("");
// const [appliedCoupon, setAppliedCoupon] = useState("");
// const [couponDiscount, setCouponDiscount] = useState(0);
// const [isApplying, setIsApplying] = useState(false);

//   const [showOrderSummary, setShowOrderSummary] = useState(false);
const toggleOrderSummary = () => {
    setShowOrderSummary(!showOrderSummary);
  };



  
const handleRemoveCoupon = () => {
  setCouponCode("");
  setCouponStatus("");
  setCouponMessage("");
  setAppliedCoupon("");
  setCouponDiscount(0);
};

const calculateLimitedTimeDiscount = () => {
  if (!selectedPlanData) return 0;
  return selectedPlanData.config.original_price - selectedPlanData.config.discounted_price;
};

const calculateFinalTotal = () => {
  if (!selectedPlanData) return 0;
  return Math.max(0, selectedPlanData.config.discounted_price - couponDiscount);
};

// Update the handleApplyCoupon function to use selectedPlanData:
const handleApplyCoupon = async () => {
  if (!couponCode.trim()) {
    setCouponStatus("error");
    setCouponMessage("Please enter a coupon code");
    return;
  }
  
  setIsApplying(true);
  setCouponStatus(""); // Reset status
  
  try {
    // Get the current selected plan's price
    const amount = selectedPlanData?.config?.discounted_price || 0;

    console.log("Applying coupon for:", {
      coupon_code: couponCode.trim(),
      amount: amount,
      plan: selectedPlanData?.plan_name
    });

    // API call to check coupon
    const response = await axiosInstance.post("/studentapis/check_coupon", {
      coupon_code: couponCode.trim(),
      amount: amount,
      is_b2b: false, // B2C subscription
    });

    console.log("Coupon API response:", response.data);

    if (
      response?.data?.status?.toLowerCase() === "success" &&
      response?.data?.data?.valid === true
    ) {
      setCouponStatus("success");
      setAppliedCoupon(couponCode.trim());
      setCouponCode(`"${couponCode.trim()}" Coupon Applied!`);
      setCouponMessage(`"${couponCode.trim()}" Coupon Applied!`);
      setCouponDiscount(response.data.data.value || 0);
    } else {
      setCouponStatus("error");
      setAppliedCoupon("");
      setCouponMessage(response.data.message || "Invalid Coupon Code");
      setCouponDiscount(0);
    }
  } catch (error) {
    console.error("Coupon validation error:", error);
    setCouponStatus("error");
    setAppliedCoupon("");
    setCouponMessage(error.response?.data?.message || "Invalid Coupon Code");
    setCouponDiscount(0);
  } finally {
    setIsApplying(false);
  }
};

// Add useEffect to reset coupon when plan changes:
useEffect(() => {
  // Reset coupon when plan changes
  setCouponCode("");
  setCouponStatus("");
  setCouponMessage("");
  setAppliedCoupon("");
  setCouponDiscount(0);
}, [selectedPlanData,open,selectedPlan]);



  // Group plans by plan_name to show Core and Smart options
  const groupedPlans = {};
  if (plansData?.available_plans) {
    plansData.available_plans.forEach(plan => {
      if (!groupedPlans[plan.plan_name]) {
        groupedPlans[plan.plan_name] = [];
      }
      groupedPlans[plan.plan_name].push(plan);
    });
  }

  // const [selectedPlan, setSelectedPlan] = useState('');
  // const [selectedPlanData, setSelectedPlanData] = useState(null);
  // const [selectedPlanId, setSelectedPlanId] = useState(null);

  // const[ShowPlanPopupB2c, setShowPlanPopupB2c] = useState(false);
  // Initialize with first available plan
  // useEffect(() => {
  //   if (plansData?.available_plans?.length > 0) {
  //     const firstPlan = plansData.available_plans[0];
  //     setSelectedPlan(firstPlan.name);
  //     setSelectedPlanData(firstPlan);
  //   }
  // }, [plansData]);

  const handlePlanSelect = (planName, planData) => {
    setSelectedPlan(planName);
    setSelectedPlanData(planData);
  };

  const handleContinue = () => {
    console.log(`Selected plan:`, selectedPlanData);
//  onClose();
    setShowPlanPopupB2c(true);

   
  };
  

  const getMaxDiscountPercentage = () => {
  if (!plansData?.available_plans?.length) return 0;
  
  const maxDiscount = Math.max(
    ...plansData.available_plans.map(plan => 
      Math.round(((plan.config.original_price - plan.config.discounted_price) / plan.config.original_price) * 100)
    )
  );
  
  return maxDiscount;
};

useEffect(() => {
  if (selectedPlanData) {
    setSelectedPlanId(selectedPlanData.name);
    console.log('Selected Plan ID set to:', selectedPlanData.name); 
  }
}, [selectedPlanData]);

  if (!open) return null;

  return (
    <>
     <div className="popup-overlay">
      <div className="popup-box" style={{padding: '0px'}}>
        <div
          className="popup-header"
          style={{ justifyContent: "space-between", padding: '15px', margin:'0px'}}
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

        <div className="subscription-plans-container" style={{margin:'0px'}}>
          {Object.entries(groupedPlans).map(([planName, plans]) => {
            // Get the best plan (yearly first, then quarterly)
            const bestPlan = plans.find(p => p.config.plan_type === 'yearly') || plans[0];
            
            return (
              <div 
                key={planName}
                className={`b2c-subscription-plan-card ${
                  planName === 'AcadAlly Core' ? 'subscription-plan-core' : 'subscription-plan-smart'
                } ${selectedPlan === bestPlan.name ? 'selected' : ''}`}
                onClick={() => handlePlanSelect(bestPlan.name, bestPlan)}
              >
                <div className="subscription-plan-header">
                  <h3 className="subscription-plan-name">{bestPlan.plan_name}</h3>
    
                </div>
                <ul className="subscription-features-list">
                  {bestPlan.details?.map((feature, index) => (
                    <li key={index} className="subscription-feature-item">
                      <span className="subscription-feature-bullet"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="subscription-footer" style={{backgroundColor: '#FFF'}}>
          <button 
            className="understood-btn" 
            onClick={handleContinue}
            disabled={!selectedPlanData}
          >
            Continue
          </button>
        </div>
      </div>
    </div>

{ShowPlanPopupB2c && selectedPlanData && (
  <div className="popup-overlay">
    <div className="popup-box" style={{padding: '0px'}}>
      <div
        className="popup-header"
        style={{ justifyContent: "space-between", padding: '15px 15px 0px 15px', margin:'0px'}}
      >
        <h2>Subscription</h2>
        <button
          className="close-btn"
          style={{position: 'relative'}}
          onClick={() => {
            setShowPlanPopupB2c(false);
            // onClose();
          }}
        >
          <RxCross2 />
        </button>
      </div>

      <div className="subscription-plans-container" style={{gap:'0'}}>
        {/* <div className="early-bird-offer">
          <p>
            Upto{" "}
            <span className="discount-text" style={{ color: "#ff8a00" }}>
              {Math.round(((selectedPlanData.config.original_price - selectedPlanData.config.discounted_price) / selectedPlanData.config.original_price) * 100)}% off
            </span>{" "}
            on Early Bird Offers!
          </p>
        </div> */}
        
        <div className="early-bird-offer">
  <p>
    Upto{" "}
    <span className="discount-text" style={{ color: "#ff8a00" }}>
      {getMaxDiscountPercentage()}% off
    </span>{" "}
    on Early Bird Offers!
  </p>
</div>

        {/* Get all plans for the selected plan type */}
        {groupedPlans[selectedPlanData.plan_name]?.map((plan) => {
          const isActive = plan.name === selectedPlanData.name;
          const savings = plan.config.original_price - plan.config.discounted_price;
          const savingsPercentage = Math.round((savings / plan.config.original_price) * 100);
          
          return (
            <div 
              key={plan.name}
              className={`subscription-card b2c-${plan.config.plan_type}-card ${isActive ? 'active' : ''}`}
              onClick={() => {
              console.log('plan', plan);
              setSelectedPlanData(plan);
              setSelectedPlanId(plan.name); // Store the plan ID (like "b2c0001")
            }}
            >
              <div className="subscription-card-left">
                <h3>
                  {plan.config.plan_type === 'yearly' ? 'Yearly' : 
                   plan.config.duration_months === 6 ? 'Half Yearly' : 
                   'Quarterly'}
                </h3>
                <p className="duration">{plan.config.duration_months} Months</p>
                <p className="savings">
                  You save{" "}
                  <span className="percentage">
                    ₹{savings.toLocaleString()} ({savingsPercentage}% off)
                  </span>
                </p>
              </div>
              <div className="card-right">
                {plan.config.plan_type === 'yearly' && (
                  <div className="best-value-badge">
                    <Image
                      src={BestValue}
                      alt="Best Value"
                      width={120}
                      height={70}
                    />
                  </div>
                )}
                <div className="pricing-box">
                  <div className="original-price-container">
                    <span className="original-price">
                      ₹{plan.config.original_price.toLocaleString()}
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
                    <div className="current-price">₹{plan.config.discounted_price.toLocaleString()}</div>
                    <div className="per-month">₹{plan.per_month} / month</div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Coupon Section */}
        {/* <div className="coupon-section" style={{margin:'0px'}}>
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
        </div> */}

  <div className="coupon-section" style={{ margin: "0px" }}>
  <label className="coupon-label">Coupon Code</label>
  <div className={`coupon-input-row ${couponStatus === 'success' ? 'coupon-applied' : ''}`}>
    <input
      type="text"
      className={`coupon-input ${
        couponStatus === 'success' ? 'success' : 
        couponStatus === 'error' ? 'error' : ''
      }`}
      placeholder="Enter Code"
      value={couponCode}
      onChange={(e) => setCouponCode(e.target.value)}
      disabled={couponStatus === 'success' || isApplying}
      aria-label="coupon code"
    />
    {couponStatus === 'success' ? (
      <button
        className="coupon-remove-btn"
        onClick={handleRemoveCoupon}
        style={{
          backgroundColor: '#ff4444',
          color: 'white',
          border: 'none',
          padding: '8px 12px',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Remove
      </button>
    ) : (
      <button
        className="coupon-apply-btn"
        onClick={handleApplyCoupon}
        disabled={!couponCode.trim() || isApplying}
        style={{
          opacity: (!couponCode.trim() || isApplying) ? 0.5 : 1,
          cursor: (!couponCode.trim() || isApplying) ? 'not-allowed' : 'pointer'
        }}
      >
        {isApplying ? 'Applying...' : 'Apply'}
      </button>
    )}
  </div>
  
  {/* Show coupon message */}
  {couponMessage && (
    <div 
      className={`coupon-message ${couponStatus}`}
      style={{
        color: couponStatus === 'success' ? '#28a745' : '#dc3545',
        fontSize: '12px',
        marginTop: '4px'
      }}
    >
      {couponMessage}
    </div>
  )}
</div>

        
      </div>

      <div className="subscription-footer">
        <div style={{width: '70%'}}>
          {/* <div className='total-amount-section'>
            <p>₹{selectedPlanData.config.discounted_price.toLocaleString()}</p>
            <div className="original-price-container" style={{margin: '0px'}}>
              <span className="original-price">
                ₹{selectedPlanData.config.original_price.toLocaleString()}
              </span>
              <Image
                src={Originalpriceline}
                alt="strikethrough"
                width={60}
                height={8}
                className="price-strikethrough-img"
              />
            </div>
          </div> */}

<div className='total-amount-section'>
    <p>₹{calculateFinalTotal()?.toLocaleString()}</p>
    <div className="original-price-container" style={{margin: '0px'}}>
      <span className="original-price">
        ₹{selectedPlanData?.config?.original_price?.toLocaleString()}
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
                    {/* {showOrderSummary && (
  <div className="order-summary-tooltip">
    <div className="order-summary-header">
      <h3>Order Summary</h3>
    </div>
    <div className="order-summary-content">
      <div className="order-summary-row">
        <span className="order-summary-label">
          {currentPlan?.plan_name || "AcadAlly Plan"}
        </span>
        <span className="order-summary-value">
          ₹{currentPlan?.strike_price?.toLocaleString() || "0"}
        </span>
      </div>
      
      {calculateLimitedTimeDiscount() > 0 && (
        <div className="order-summary-row">
          <span className="order-summary-label">Limited Time Discount</span>
          <span className="order-summary-value discount">
            -₹{calculateLimitedTimeDiscount()?.toLocaleString()}
          </span>
        </div>
      )}
      
      {couponStatus === 'success' && couponDiscount > 0 && (
        <div className="order-summary-row">
          <span className="order-summary-label">
            Coupon Discount ({appliedCoupon})
          </span>
          <span className="order-summary-value discount">
            -₹{couponDiscount?.toLocaleString()}
          </span>
        </div>
      )}
      
      <div className="order-summary-divider"></div>
      
      <div className="order-summary-row total">
        <span className="order-summary-label">Total</span>
        <span className="order-summary-value">
          ₹{calculateFinalTotal()?.toLocaleString()}
        </span>
      </div>
    </div>
    <div className="order-summary-arrow"></div>
  </div>
)} */}

{showOrderSummary && (
  <div className="order-summary-tooltip">
    <div className="order-summary-header">
      <h3>Order Summary</h3>
    </div>
    <div className="order-summary-content">
      <div className="order-summary-row">
        <span className="order-summary-label">
          {selectedPlanData?.plan_name || "AcadAlly Plan"}
        </span>
        <span className="order-summary-value">
          ₹{selectedPlanData?.config?.original_price?.toLocaleString() || "0"}
        </span>
      </div>
      
      {calculateLimitedTimeDiscount() > 0 && (
        <div className="order-summary-row">
          <span className="order-summary-label">Limited Time Discount</span>
          <span className="order-summary-value discount">
            -₹{calculateLimitedTimeDiscount()?.toLocaleString()}
          </span>
        </div>
      )}
      
      {couponStatus === 'success' && couponDiscount > 0 && (
        <div className="order-summary-row">
          <span className="order-summary-label">
            Coupon Discount ({appliedCoupon})
          </span>
          <span className="order-summary-value discount">
            -₹{couponDiscount?.toLocaleString()}
          </span>
        </div>
      )}
      
      <div className="order-summary-divider"></div>
      
      <div className="order-summary-row total">
        <span className="order-summary-label">Total</span>
        <span className="order-summary-value">
          ₹{calculateFinalTotal()?.toLocaleString()}
        </span>
      </div>
    </div>
    <div className="order-summary-arrow"></div>
  </div>
)}
                </div>



        </div>

        {/* <button 
          className="understood-btn"
          onClick={() => {
            const planId = selectedPlanId
            console.log('Sending plan ID:', planId);

            if (onPayNow) {

              onPayNow(planId);
              console.log(`Pay Now clicked for plan:`, planId);
            }

          }}
        >
          Pay now
        </button> */}


        <button 
  className="understood-btn"
  onClick={() => {
    const planId = selectedPlanId;
    // const amount = calculateFinalTotal();
    const amount = selectedPlanData?.config?.discounted_price || 0;
    console.log('Sending plan ID:', planId);
    console.log('Applied coupon:', appliedCoupon);

    if (onPayNow) {
      // Pass both planId and appliedCoupon to the payment function
      onPayNow(planId, appliedCoupon,amount);
      console.log(`Pay Now clicked for plan:`, planId, 'with coupon:', appliedCoupon);
    }
  }}
>
  Pay now
</button>

      </div>
    </div>
  </div>
)}


</>
    // <div className="popup-overlay">
    //   <div className="quiz-popup-box">
    //     <div className="popup-header" style={{ justifyContent: "flex-start" }}>
    //       <h2>Subscriptions</h2>
    //       <button className="close-btn" onClick={onClose}>
    //         <RxCross2 />
    //       </button>
    //     </div>
    //     <div className="subscription-content">
    //       <div className="early-bird-offer">
    //         <p>
    //           Upto{" "}
    //           <span className="discount-text" style={{ color: "#ff8a00" }}>
    //             60% off
    //           </span>{" "}
    //           on Early Bird Offers!
    //         </p>
    //       </div>
    //       {plansData.available_plans
    //         .slice()
    //         .sort((a, b) => {
    //           const order = { yearly: 1, half_yearly: 2, quarterly: 3 };
    //           return (order[a.name] || 99) - (order[b.name] || 99);
    //         })
    //         .map((plan) => (
    //           <div
    //             key={plan.name}
    //             className={`subscription-card ${plan.name.replace(
    //               "_",
    //               "-"
    //             )}-card ${selectedPlan === plan.name ? "active" : ""}`}
    //             onClick={() => onSelectPlan(plan.name)}
    //           >
    //             <div className="subscription-card-left">
    //               <h3>{plan.title}</h3>
    //               <p className="duration">
    //                 {plan.config.duration_months} Months
    //               </p>
    //               <p className="savings">
    //                 You save{" "}
    //                 <span className="percentage">
    //                   ₹
    //                   {plan.config.original_price -
    //                     plan.config.discounted_price}{" "}
    //                   (
    //                   {Math.round(
    //                     ((plan.config.original_price -
    //                       plan.config.discounted_price) /
    //                       plan.config.original_price) *
    //                       100
    //                   )}
    //                   % off)
    //                 </span>
    //               </p>
    //             </div>
    //             <div className="card-right">
    //               {plan.name === "yearly" && (
    //                 <div className="best-value-badge">
    //                   <Image
    //                     src={BestValue}
    //                     alt="Best Value"
    //                     width={120}
    //                     height={70}
    //                   />
    //                 </div>
    //               )}
    //               <div className="pricing-box">
    //                 <div className="original-price-container">
    //                   <span className="original-price">
    //                     ₹{plan.config.original_price.toLocaleString()}
    //                   </span>
    //                   <Image
    //                     src={Originalpriceline}
    //                     alt="strikethrough"
    //                     width={60}
    //                     height={8}
    //                     className="price-strikethrough-img"
    //                   />
    //                 </div>
    //                 <div className="price-current-container">
    //                   <div className="current-price">
    //                     ₹{plan.config.discounted_price.toLocaleString()}
    //                   </div>
    //                   <div className="per-month">₹{plan.per_month} / month</div>
    //                 </div>
    //               </div>
    //             </div>
    //           </div>
    //         ))}
    //       {/* ---------------- apply coupon----------------------- */}
    //       <div className="coupon-section">
    //         <label className="coupon-label">Coupon Code</label>
    //         <div
    //           className={`coupon-input-row ${
    //             couponStatus === "success"
    //               ? "success"
    //               : couponStatus === "error"
    //               ? "error"
    //               : ""
    //           }`}
    //         >
    //           <input
    //             type="text"
    //             className="coupon-input"
    //             placeholder="Enter Code"
    //             value={couponCode}
    //             onChange={(e) => setCouponCode(e.target.value)}
    //             onKeyDown={(e) => {
    //               if (e.key === "Enter") applyCoupon();
    //             }}
    //             aria-label="coupon code"
    //           />
    //           {couponStatus === "success" ? (
    //             <button
    //               className="coupon-remove-btn"
    //               onClick={removeCoupon}
    //               aria-label="remove coupon"
    //             >
    //               <RxCross2 />
    //             </button>
    //           ) : (
    //             <button
    //               className="coupon-apply-btn"
    //               onClick={applyCoupon}
    //               disabled={isApplying}
    //             >
    //               {isApplying ? "Applying..." : "Apply"}
    //             </button>
    //           )}
    //         </div>
    //         {couponStatus && (
    //           <div
    //             className={`coupon-message ${
    //               couponStatus === "success" ? "success" : "error"
    //             }`}
    //           >
    //             {couponStatus == "success" ? "" : couponMessage}
    //             {couponStatus === "success" && couponDiscount > 0 && (
    //               <div className="coupon-saved">
    //                 You saved Rs {couponDiscount}
    //               </div>
    //             )}
    //           </div>
    //         )}
    //       </div>

    //       {(() => {
    //         const selected =
    //           plansData.available_plans?.find((p) => p.name === selectedPlan) ||
    //           plansData.available_plans?.[0];
    //         const originalPrice = selected?.config?.original_price || 0;
    //         const discountedPrice = selected?.config?.discounted_price || 0;
    //         const limitedTimeDiscount = originalPrice - discountedPrice;
    //         const finalTotal = Math.max(0, discountedPrice - couponDiscount);

    //         return (
    //           <div className="order-summary-container">
    //             <h4 className="order-summary-header">Order Summary</h4>
    //             <div className="order-summary-content">
    //               <div className="order-summary-item">
    //                 <span className="order-item-label">Acadally Pro</span>
    //                 <span className="order-total-price">
    //                   Rs. {originalPrice}
    //                 </span>
    //               </div>
    //               <div className="order-summary-item">
    //                 <span className="order-item-label">
    //                   Limited Time Discount
    //                 </span>
    //                 <span className="order-item-price order-item-discount">
    //                   -Rs. {limitedTimeDiscount}
    //                 </span>
    //               </div>
    //               {couponDiscount > 0 && (
    //                 <div className="order-summary-item">
    //                   <span className="order-item-label">Coupon Discount</span>
    //                   <span className="order-item-price order-item-discount">
    //                     -Rs. {couponDiscount}
    //                   </span>
    //                 </div>
    //               )}
    //               <div className="order-summary-item">
    //                 <span className="order-total-label">Total</span>
    //                 <span className="order-total-price">Rs. {finalTotal}</span>
    //               </div>
    //             </div>
    //           </div>
    //         );
    //       })()}
    //     </div>
    //     <div className="popup-footer">
    //       <button
    //         className="understood-btn"
    //         onClick={() => onPayNow(appliedCoupon)}
    //       >
    //         Pay Now
    //       </button>
    //     </div>
    //   </div>
    // </div>

    
  );
};

export default SubscriptionPopup;
