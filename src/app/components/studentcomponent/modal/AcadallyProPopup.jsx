import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { RxCross2 } from "react-icons/rx";
import BestValue from "../../../../../public/images/studentimg/bestValue_banner.svg";
import Originalpriceline from "../../../../../public/images/studentimg/originalpriceline.svg";
import B2cdiscountpercent from "../../../../../public/images/studentimg/b2cdiscountpercent.svg";
import EliteSmartProUpgradePopup from "./EliteSmartProUpgradePopup";

import { readUrl } from "../../../components/studentcomponent/studentapi/videoslist";
import { getStudentPlans } from "../../../components/studentcomponent/studentapi/studentapis";

import Feature1 from "../../../../../public/images/studentimg/academic1.svg";
import Feature2 from "../../../../../public/images/studentimg/academic2.svg";
import Feature3 from "../../../../../public/images/studentimg/academic3.svg";
import Feature4 from "../../../../../public/images/studentimg/academic4.svg";
import lockVideoIcon from "../../../../../public/images/studentimg/lockVideoIcon.svg";
import EliteUpgrade from "../../../../../public/images/studentimg/eliteUpgrade.svg";
import SmartUpgrade from "../../../../../public/images/studentimg/smartUpgrade.svg";
import ProUpgrade from "../../../../../public/images/studentimg/proUpgrade.svg";

const AcadallyProPopup = ({ open, onClose, setShowPlanPopup }) => {
  const [activeTooltip, setActiveTooltip] = useState(null);
  const [videoUrlData, setVideoUrlData] = useState(null);

  const [plansData, setPlansData] = useState(null); // Add this
  const [isLoadingPlans, setIsLoadingPlans] = useState(false); // Add this
  

  const [selectedPlan, setSelectedPlan] = useState("core");
    const [showEliteSmartProPopup, setShowEliteSmartProPopup] = useState(false);
    const [selectedPlanType, setSelectedPlanType] = useState(null);
  // Add this state after your existing state declarations:
const [activePlan, setActivePlan] = useState(null);

const [couponCode, setCouponCode] = useState('');
const [currentPlan, setCurrentPlan] = useState(null);
const [planContent, setPlanContent] = useState({});
const [planType, setPlanType] = useState('');

  const tooltipRef = useRef(null);
  const iconRefs = useRef({});


  // Add these functions after your existing helper functions:

const formatDateForUpgrade = (dateString) => {
  if (!dateString) return "August 2025 to July 2026";
  
  // Convert "31032026" to readable format
  const year = dateString.substring(4);
  const prevYear = (parseInt(year) - 1).toString();
  
  return `August ${prevYear} to July ${year}`;
};

// Get plan-specific content
const getPlanContent = (planType) => {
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

const handleApplyCoupon = () => {
  console.log('Applying coupon:', couponCode);
  // Add your coupon logic here
};

  const handleTooltipClick = (id, e) => {
    e.stopPropagation();
    setActiveTooltip((prev) => (prev === id ? null : id));
  };




    const handlePlanSelect = (planType) => {
      setSelectedPlan(planType);
    };
  
  const handleCardClick = (planType) => {
  setActivePlan(planType);
  setSelectedPlanType(planType);
  setPlanType(planType);
  
  // Get current plan data
  const plan = getPlanByName(planType.charAt(0).toUpperCase() + planType.slice(1));
  setCurrentPlan(plan);
  
  // Get plan content
  const content = getPlanContent(planType);
  setPlanContent(content);
  
  setShowEliteSmartProPopup(true);
};
const handleCloseEliteSmartProPopup = () => {
  setShowEliteSmartProPopup(false);
  setSelectedPlanType(null);
  setActivePlan(null);
  setCurrentPlan(null);
  setPlanContent({});
  setPlanType('');
  setCouponCode('');
};
  
    const handleContinue = () => {
      console.log(`Selected plan: ${selectedPlan}`);
      onClose();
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


  
useEffect(() => {
  if (open) {
    const fetchData = async () => {
      setIsLoadingPlans(true);
      
      try {
        // Fetch video URL data (existing)
        const videoResponse = await readUrl();
        if (videoResponse && videoResponse.status.toLowerCase() === "success") {
          setVideoUrlData(videoResponse.data);
        }

        // Fetch plans data using the imported function
        const plansResponse = await getStudentPlans();
        if (plansResponse) {
          console.log('Plans data:', plansResponse);
          setPlansData(plansResponse);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsLoadingPlans(false);
      }
    };

    fetchData();
  }
}, [open]);

  useEffect(() => {
    if (open) {
      const fetchVideoUrlData = async () => {
        try {
          const response = await readUrl();
          if (response && response.status.toLowerCase() == "success") {
            setVideoUrlData(response.data); // Store the data
          }
        } catch (error) {
          console.error("Error reading URL:", error);
        }
      };
      fetchVideoUrlData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  

// Add this helper function inside your component, after the state declarations:

const getPlanByName = (planName) => {
  if (!plansData?.data) return null;
  return plansData.data.find(plan => 
    plan.plan_name.toLowerCase().includes(planName.toLowerCase())
  );
};

const formatDate = (dateString) => {
  if (!dateString) return "2025 - 2026";
  
  // Convert "31032026" to "2025 - 2026" format
  const year = dateString.substring(4);
  const prevYear = (parseInt(year) - 1).toString();
  return `${prevYear} - ${year}`;
};

const calculateSavings = (strikePrice, planPrice) => {
  return strikePrice - planPrice;
};

  if (!open) return null;

  return (

      <div className="popup-overlay">
      <div className="popup-box" style={{ padding: "0px" }}>
        <div
          className="popup-header"
          style={{
            justifyContent: "space-between",
            padding: "20px",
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


{getPlanByName('Elite') && (
<div className={`subscription-card b2b-elite-card ${activePlan === 'elite' ? 'active' : ''}`} onClick={() => handleCardClick('elite')} style={{ cursor: 'pointer' }}>
  <div className="subscription-card-left">
    <h3>{getPlanByName('Elite')?.plan_name || 'AcadAlly Elite'}</h3>
    <p className="duration">
      Academic year :{" "}
      <span style={{ fontWeight: "700" }}>
        {`${currentPlan?.start_date} to ${currentPlan?.end_date}`}
      </span>
    </p>

    <ul style={{ padding: "0px", margin: "0px" }}>
      {getPlanByName('Elite')?.details?.map((feature, index) => (
        <li key={index} className="subscription-feature-item">
          <span className="subscription-feature-bullet"></span>
          {feature}
        </li>
      )) || (
        // Fallback features if API data is not available
        <>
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
        </>
      )}
    </ul>
  </div>
  <div className="card-right">
    <div className="pricing-box">
      <div className="discount-banner">
        <span className="discount-text">
          {getPlanByName('Elite')?.discount || 58}% Off
        </span>
      </div>

      <div className="original-price-container">
        <span className="original-price">
          ₹{getPlanByName('Elite')?.strike_price || 12000}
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
        <div className="current-price">
          ₹{getPlanByName('Elite')?.plan_price || 4999}
        </div>
        <div className="per-month">
          ₹{getPlanByName('Elite')?.monthly_price} / month
        </div>
      </div>
      <button className="select-plan-btn">
        <Image
          src={B2cdiscountpercent}
          alt="best value"
          width={15}
          height={15}
        />
        You save ₹{calculateSavings(
          getPlanByName('Elite')?.strike_price || 12000,
          getPlanByName('Elite')?.plan_price || 4999
        )}
      </button>
    </div>
  </div>
</div>
)}
{getPlanByName('Smart') && (
<div className={`subscription-card b2b-smart-card ${activePlan === 'smart' ? 'active' : ''}`} onClick={() => handleCardClick('smart')} style={{ cursor: 'pointer' }}>
  <div className="subscription-card-left">
    <h3>{getPlanByName('Smart')?.plan_name || 'AcadAlly Smart'}</h3>
    <p className="duration">
      Academic year :{" "}
      <span style={{ fontWeight: "700" }}>
        {`${currentPlan?.start_date} to ${currentPlan?.end_date}`}
      </span>
    </p>

    <ul style={{ padding: "0px", margin: "0px" }}>
      {getPlanByName('Smart')?.details?.map((feature, index) => (
        <li key={index} className="subscription-feature-item">
          <span className="subscription-feature-bullet"></span>
          {feature}
        </li>
      )) || (
        // Fallback features
        <>
          <li className="subscription-feature-item">
            <span className="subscription-feature-bullet"></span>
            10x stronger Ally
          </li>
          <li className="subscription-feature-item">
            <span className="subscription-feature-bullet"></span>
            Unlimited Revision tests
          </li>
        </>
      )}
    </ul>
  </div>
  <div className="card-right">
    <div className="pricing-box">
      <div className="discount-banner">
        <span className="discount-text">
          {getPlanByName('Smart')?.discount || 60}% Off
        </span>
      </div>

      <div className="original-price-container">
        <span className="original-price">
          ₹{getPlanByName('Smart')?.strike_price || 12000}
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
        <div className="current-price">
          ₹{getPlanByName('Smart')?.plan_price || 4999}
        </div>
        <div className="per-month">
          ₹{getPlanByName('Smart')?.monthly_price} / month
        </div>
      </div>
      <button className="select-plan-btn">
        <Image
          src={B2cdiscountpercent}
          alt="best value"
          width={15}
          height={15}
        />
        You save ₹{calculateSavings(
          getPlanByName('Smart')?.strike_price || 12000,
          getPlanByName('Smart')?.plan_price || 4999
        )}
      </button>
    </div>
  </div>
</div>
)}

{getPlanByName('Pro') && (
<div className={`subscription-card b2b-pro-card ${activePlan === 'pro' ? 'active' : ''}`} onClick={() => handleCardClick('pro')} style={{ cursor: 'pointer' }}>
  <div className="subscription-card-left">
    <h3>{getPlanByName('Pro')?.plan_name || 'AcadAlly Pro'}</h3>
    <p className="duration">
      Academic year :{" "}
      <span style={{ fontWeight: "700" }}>
        {`${currentPlan?.start_date} to ${currentPlan?.end_date}`}
      </span>
    </p>

    <ul style={{ padding: "0px", margin: "0px" }}>
      {getPlanByName('Pro')?.details?.map((feature, index) => (
        <li key={index} className="subscription-feature-item">
          <span className="subscription-feature-bullet"></span>
          {feature}
        </li>
      )) || (
        // Fallback features
        <li className="subscription-feature-item">
          <span className="subscription-feature-bullet"></span>
          Unlimited Video Access
        </li>
      )}
    </ul>
  </div>
  <div className="card-right">
    <div className="pricing-box">
      <div className="discount-banner">
        <span className="discount-text">
          {getPlanByName('Pro')?.discount || 58}% Off
        </span>
      </div>

      <div className="original-price-container">
        <span className="original-price">
          ₹{getPlanByName('Pro')?.strike_price || 12000}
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
        <div className="current-price">
          ₹{getPlanByName('Pro')?.plan_price || 4999}
        </div>
        <div className="per-month">
          ₹{getPlanByName('Pro')?.monthly_price} / month
        </div>
      </div>
      <button className="select-plan-btn">
        <Image
          src={B2cdiscountpercent}
          alt="best value"
          width={15}
          height={15}
        />
        You save ₹{calculateSavings(
          getPlanByName('Pro')?.strike_price || 12000,
          getPlanByName('Pro')?.plan_price || 4999
        )}
      </button>
    </div>
  </div>
</div>
)}

        </div>

        <div className="subscription-footer" style={{backgroundColor: '#FFF',}}>
            <button className="understood-btn" onClick={handleContinue}>
                Continue
            </button>
        </div>



      </div>
      
      {showEliteSmartProPopup && (
       <div className="popup-overlay">
      <div className="popup-box" style={{ padding: "0px" }}>
        <div className="popup-header"
          style={{
              justifyContent: "space-between",
              padding: "20px 20px 0px 20px",
              margin: "0px",
            }}
          >
          <h2>{currentPlan?.plan_name || `AcadAlly ${planType.charAt(0).toUpperCase() + planType.slice(1)}`}</h2>
          <button
            className="close-btn"
            style={{ position: "relative" }}
            onClick={handleCloseEliteSmartProPopup}
          >
            <RxCross2 />
          </button>
        </div>

        <Image src={planContent.image} alt="Plan Upgrade" style={{margin:'0px auto'}}/>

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
                    {currentPlan?.start_date} to {currentPlan?.end_date}
                  </span>
                </p>
              </div>
            </div>

            {/* Render features dynamically from API */}
            {currentPlan?.details?.map((feature, index) => (
              <div key={index} className="b2b-feature-item">
                <Image
                  src={index === 0 ? Feature2 : index === 1 ? Feature3 : Feature4}
                  alt="Feature Icon"
                  width={40}
                  height={40}
                  className="b2b-feature-icon"
                />
                <div className="b2b-feature-content">
                  <h4 className="b2b-feature-title">{feature}</h4>
                  <p className="b2b-feature-description">
                    {feature.includes('Ally') && '10x more than the free plan'}
                    {feature.includes('Revision') && 'Create as many revision tests as you need'}
                    {feature.includes('Video') && (
                      <>
                        <div
                          className="resourceDescriptionText"
                          style={{ display: "inline" }}
                        >
                          <span
                            ref={(el) => (iconRefs.current["videos-tooltip-1"] = el)}
                            onClick={(e) => handleTooltipClick("videos-tooltip-1", e)}
                            className={planContent.highlightClass}
                          >
                            {videoUrlData?.lu_name?.length} bite-sized Videos
                          </span>
                          {/* {activeTooltip === "videos-tooltip-1" && (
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
                                      And 149+ more videos...
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )} */}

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
                          {videoUrlData?.lu_name?.map((luName, index) => (
                            <div className="locktooltip-row" key={index}>
                              <div className="locktooltip-icon">
                                <Image
                                  src={lockVideoIcon}
                                  alt="Video Icon"
                                  width={15}
                                  height={15}
                                />
                              </div>
                              <span className="locktooltip-text">
                                {luName && luName.length > 60
                                  ? `${luName.substring(0, 60)}...`
                                  : luName}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                        </div>
                        {' and '}
                        <div
                          className="resourceDescriptionText"
                          style={{ display: "inline" }}
                        >
                          <span
                            ref={(el) => (iconRefs.current["videos-tooltip-2"] = el)}
                            onClick={(e) => handleTooltipClick("videos-tooltip-2", e)}
                            className={planContent.highlightClass}
                          >
                            {videoUrlData?.topic_list?.length} long-form Videos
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
                          {videoUrlData?.topic_list?.map((topicName, index) => (
                            <div className="locktooltip-row" key={index}>
                              <div className="locktooltip-icon">
                                <Image
                                  src={lockVideoIcon}
                                  alt="Video Icon"
                                  width={15}
                                  height={15}
                                />
                              </div>
                              <span className="locktooltip-text">
                                {topicName && topicName.length > 60
                                  ? `${topicName.substring(0, 60)}...`
                                  : topicName}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                        </div>
                      </>
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Coupon Section */}
          <div className="coupon-section" style={{ margin: "0px" }}>
            <label className="coupon-label">Coupon Code</label>
            <div className="coupon-input-row">
              <input
                type="text"
                className="coupon-input"
                placeholder="Enter Code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                aria-label="coupon code"
              />
              <button className="coupon-apply-btn" onClick={handleApplyCoupon}>
                Apply
              </button>
            </div>
          </div>
        </div>

        <div className="b2b-subscription-footer">
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', gap: '10px'}}>
            <div style={{ width: "70%" }}>
              <div className={planContent.amountSectionClass}>
                <p>₹{currentPlan?.plan_price || 4999}</p>
                <div
                  className="original-price-container"
                  style={{ margin: "0px" }}
                >
                  <span className="original-price">₹{currentPlan?.strike_price || 12000}</span>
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
            <span>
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
      )}
    </div>





    // <div className="modal-overlay">
    //   <div className="b2c-subscription-action">
    //     <div className="popup-header">
    //       <h2></h2>
    //       <button
    //         className="close-btn"
    //         style={{ top: "0px" }}
    //         onClick={onClose}
    //       >
    //         <RxCross2 />
    //       </button>
    //     </div>
    //     <Image src={UpgradeAcadally} alt="PlantPopup" className="acdallyProUpgrade-img" />
    //     <h3 className="upgrade-description">
    //       Achieving mastery is about to become a lot{" "}
    //       <span style={{ color: "#FF8A00" }}>easier</span> with access to all
    //       premium content and features.
    //     </h3>
    //     <div className="features-container">
    //       <h3 className="features-title">With Pro, You Can:</h3>
    //       <div className="feature-item">
    //         <Image
    //           src={Feature1}
    //           alt="Video Icon"
    //           width={40}
    //           height={40}
    //           className="feature-icon"
    //         />
    //         <div className="feature-content">
    //           <h4 className="feature-title">Get Unlimited Video Access</h4>
    //           <p className="feature-description">
    //             <div
    //               className="resourceDescriptionText"
    //               style={{ display: "inline" }}
    //             >
    //               <span
    //                 ref={(el) => (iconRefs.current["videos-tooltip-1"] = el)}
    //                 onClick={(e) => handleTooltipClick("videos-tooltip-1", e)}
    //                 style={{
    //                   cursor: "pointer",
    //                   textDecoration: "underline",
    //                   color: "#949494",
    //                   fontWeight: 700,
    //                   marginRight: "5px",
    //                 }}
    //               >
    //                 {videoUrlData?.lu_name?.length} bite-sized Videos
    //               </span>
    //               {activeTooltip === "videos-tooltip-1" && (
    //                 <div className="locktooltip-container-click">
    //                   <div
    //                     className="locktooltip-click1"
    //                     ref={tooltipRef}
    //                     style={{
    //                       top: "15px",
    //                       left: "0px",
    //                       position: "absolute",
    //                       zIndex: 1000,
    //                     }}
    //                   >
    //                     <div className="locktooltip-content-video">
    //                       {videoUrlData?.lu_name?.map((luName, index) => (
    //                         <div className="locktooltip-row" key={index}>
    //                           <div className="locktooltip-icon">
    //                             <Image
    //                               src={lockVideoIcon}
    //                               alt="Video Icon"
    //                               width={15}
    //                               height={15}
    //                             />
    //                           </div>
    //                           <span className="locktooltip-text">
    //                             {luName && luName.length > 60
    //                               ? `${luName.substring(0, 60)}...`
    //                               : luName}
    //                           </span>
    //                         </div>
    //                       ))}
    //                     </div>
    //                   </div>
    //                 </div>
    //               )}
    //             </div>
    //             and
    //             <div
    //               className="resourceDescriptionText"
    //               style={{ display: "inline" }}
    //             >
    //               <span
    //                 ref={(el) => (iconRefs.current["videos-tooltip-2"] = el)}
    //                 onClick={(e) => handleTooltipClick("videos-tooltip-2", e)}
    //                 style={{
    //                   cursor: "pointer",
    //                   textDecoration: "underline",
    //                   color: "#949494",
    //                   fontWeight: 700,
    //                   marginLeft: "5px",
    //                 }}
    //               >
    //                 {videoUrlData?.topic_list?.length} long-form Videos
    //               </span>
    //               {activeTooltip === "videos-tooltip-2" && (
    //                 <div className="locktooltip-container-click">
    //                   <div
    //                     className="locktooltip-click2"
    //                     ref={tooltipRef}
    //                     style={{
    //                       top: "15px",
    //                       right: "50px",
    //                       position: "absolute",
    //                       zIndex: 1000,
    //                     }}
    //                   >
    //                     <div className="locktooltip-content-video">
    //                       {videoUrlData?.topic_list?.map((topicName, index) => (
    //                         <div className="locktooltip-row" key={index}>
    //                           <div className="locktooltip-icon">
    //                             <Image
    //                               src={lockVideoIcon}
    //                               alt="Video Icon"
    //                               width={15}
    //                               height={15}
    //                             />
    //                           </div>
    //                           <span className="locktooltip-text">
    //                             {topicName && topicName.length > 60
    //                               ? `${topicName.substring(0, 60)}...`
    //                               : topicName}
    //                           </span>
    //                         </div>
    //                       ))}
    //                     </div>
    //                   </div>
    //                 </div>
    //               )}
    //             </div>
    //           </p>
    //         </div>
    //       </div>
    //       <div className="feature-item">
    //         <Image
    //           src={Feature2}
    //           alt="Clock Icon"
    //           width={40}
    //           height={40}
    //           className="feature-icon"
    //         />
    //         <div className="feature-content">
    //           <h4 className="feature-title">Rewatch Anytime</h4>
    //           <p className="feature-description">
    //             Learn at your pace, revisit when needed
    //           </p>
    //         </div>
    //       </div>
    //       <div className="feature-item">
    //         <Image
    //           src={Feature3}
    //           alt="Brain Icon"
    //           width={40}
    //           height={40}
    //           className="feature-icon"
    //         />
    //         <div className="feature-content">
    //           <h4 className="feature-title">
    //             Achieve Stronger Conceptual Clarity
    //           </h4>
    //           <p className="feature-description">
    //             Visual learning that stays with you
    //           </p>
    //         </div>
    //       </div>
    //       <div className="feature-item">
    //         <Image
    //           src={Feature4}
    //           alt="Calendar Icon"
    //           width={40}
    //           height={40}
    //           className="feature-icon"
    //         />
    //         <div className="feature-content">
    //           <h4 className="feature-title">1-Year Validity</h4>
    //           <p className="feature-description">
    //             Continuous access throughout the school year
    //           </p>
    //         </div>
    //       </div>
    //       <p className="terms-text">
    //         By proceeding, you agree to our{" "}
    //         <span className="terms-link">
    //           <Link
    //             style={{ color: "#ff8a00" }}
    //             href={"/login/term?id=1"}
    //             className="policy-link"
    //             target="_blank"
    //             rel="noopener noreferrer"
    //           >
    //             Terms and Conditions
    //           </Link>
    //         </span>
    //         .
    //       </p>
    //     </div>

    //     <div className="popup-footer">
    //       <button
    //         className="understood-btn"
    //         onClick={() => {
    //           onClose();
    //           setShowPlanPopup(true);
    //         }}
    //       >
    //         Buy Now
    //       </button>
    //     </div>
    //   </div>
    // </div>
  );
};

export default AcadallyProPopup;
