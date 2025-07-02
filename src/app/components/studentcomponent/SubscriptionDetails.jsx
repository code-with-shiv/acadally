"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import { useRouter } from "next/navigation";
import Loader from "../../components/studentcomponent/Loader";
import backArrowImg from "../../../../public/images/studentimg/left.svg";
import B2cseeting from "../../../../public/images/studentimg/b2cseeting_icon.svg";
import Visalogo from "../../../../public/images/studentimg/Visa_logo.svg";
import Down from "../../../../public/images/studentimg/down.svg";
import FAQ from "../../../../public/images/studentimg/FeedbackFAQ.svg";
import BestValue from "../../../../public/images/studentimg/bestValue_banner.svg";
import Originalpriceline from "../../../../public/images/studentimg/originalpriceline.svg";
import b2cpopupHelp from "../../../../public/images/studentimg/b2cpopupHelp.svg";
import b2cWhiteCalander from "../../../../public/images/studentimg/b2cwhitecalander_icon.svg";
import b2cSubscriptionActive from "../../../../public/images/studentimg/b2cSubscriptionActive.svg";
import FreetrialON from "../../../../public/images/studentimg/freetrialON.svg";
import WelcomePopup from "../../../../public/images/studentimg/welcomePopup.svg";
import DeletionRequest from "../../../../public/images/studentimg/deletionRequest.svg";
import SubscriptionCancel from "../../../../public/images/studentimg/subscriptionCancel.svg";
import B2cpopupOptionCheck from "../../../../public/images/studentimg/b2cpopupOptionCheck.svg";


import Dlt1 from "../../../../public/images/studentimg/dlt-phone.svg";
import Dlt2 from "../../../../public/images/studentimg/dlt-difficult.svg";
import Dlt3 from "../../../../public/images/studentimg/dlt-security.svg";
import Dlt4 from "../../../../public/images/studentimg/dlt-notneeded.svg";
import Dlt5 from "../../../../public/images/studentimg/dlt-techissues.svg";
import Dlt6 from "../../../../public/images/studentimg/dlt-goal.svg";
import Dlt7 from "../../../../public/images/studentimg/dlt-unmotivated.svg";
import Dlt8 from "../../../../public/images/studentimg/dlt-other.svg";



import Cnl1 from "../../../../public/images/studentimg/cnl-wallet.svg";
import Cnl2 from "../../../../public/images/studentimg/cnl-sad.svg";
import Cnl3 from "../../../../public/images/studentimg/cnl-autopay.svg";



const faqList = [
  {
    question: "Can I upgrade my plan if I already have an active subscription?",
    answer: `
        Yes you can upgrade to a higher plan even if you already have an active subscription.
      `,
  },
  {
    question: "What happens to my present subscription if I upgrade my plan?",
    answer: `
        The added duration of the new plan you choose will be added to your subscription period.
      `,
  },
  {
    question: "Is the payment I make on AcadAlly secure?",
    answer: `
        Yes, the payment you make on AcadAlly is secure. We use advanced encryption technologies to protect your payment details, ensuring that all transactions are safe and confidential. Your privacy and security are our top priorities.
      `,
  },
  {
    question: "How can I cancel my subscription?",
    answer: `
        You can cancel your subscription by navigating to the Manage Payments page
      `,
  },
  {
    question: "What are the T&C and Privacy Policy of AcadAlly?",
    answer: `
      You can view the Terms and Conditions by clicking here. To access the Privacy Policy, you can click here.
      `,
  },
  {
    question: "How do I remove my account from AcadAlly?",
    answer: `
      Click on this link to delete your account. When you delete your account, all your data will be deleted from our records within 30 days.
      `,
  },
];

const SubscriptionDetails = ({ studentId }) => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState("yearly");
  const router = useRouter();
  const [isLoader, setIsLoader] = useState(false);
  const [textareaValue, setTextareaValue] = useState("");
const [userData, setUserData] = useState(null);

// Change from single selection to multiple selection array
const [selectedFeedbacks, setSelectedFeedbacks] = useState([]);
const [feedbackText, setFeedbackText] = useState('');

// Updated handler to toggle selections
const handleFeedbackToggle = (id) => {
  setSelectedFeedbacks(prev => {
    // If already selected, remove it
    if (prev.includes(id)) {
      // If removing "other", also clear the text
      if (id === 'other') {
        setFeedbackText('');
      }
      return prev.filter(item => item !== id);
    } 
    // Otherwise add it
    else {
      return [...prev, id];
    }
  });
};



// const feedbackOptions = [
//   {
//     id: 'found-alternative',
//     text: 'I found an alternative I prefer',
//     icon: Dlt1
//   },
//   {
//     id: 'too-difficult',
//     text: 'The app was difficult to use',
//     icon: Dlt2
//   },
//   {
//     id: 'privacy-concerns',
//     text: 'I had privacy or security concerns',
//     icon: Dlt3
//   },
//   {
//     id: 'not-useful',
//     text: 'I didn’t find the features useful',
//     icon: Dlt4
//   },
//   {
//     id: 'privacy-concerns',
//     text: 'I experienced technical issues or bugs',
//     icon: Dlt5
//   },
//   {
//     id: 'achieved-goal',
//     text: 'I didn’t achieve what I came here for',
//     icon: Dlt6
//   },
//   {
//     id: 'unmotivated',
//     text: 'I didn’t feel engaged or motivated to continue',
//     icon: Dlt7
//   },
//   {
//     id: 'other',
//     text: 'Other',
//     icon: Dlt8
//   }
// ];






const feedbackOptions = [
  {
    id: 'found-alternative',
    text: 'The plans are expensive for me.',
    icon: Cnl1
  },
  {
    id: 'too-difficult',
    text: 'I’m not happy with the product.',
    icon: Cnl2
  },
  {
    id: 'privacy-concerns',
    text: 'I don’t need the product now.',
    icon: Dlt4
  },
  {
    id: 'not-useful',
    text: 'I found another app.',
    icon: Dlt1
  },
  {
    id: 'privacy-concerns',
    text: 'The payments are on autopay.',
    icon: Cnl3
  },
  {
    id: 'other',
    text: 'Other',
    icon: Dlt8
  }
];





  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
  };

  const handleManagePayment = async (chapter) => {
    setIsLoader(true);
    router.push(
      `/student/paymentmethod`
    );
  };


  useEffect(() => {
  const getUserData = () => {
    try {
      const storedData = localStorage.getItem('userData');
      if (storedData) {
        const parsedData = JSON.parse(storedData);
        setUserData(parsedData);
      }
    } catch (error) {
      console.error("Error loading user data:", error);
    }
  };

  getUserData();
}, []);
console.log("User Data:", userData);



  const handleGoBack = () => {
    setIsLoader(true);
        router.push(`/student/profile`);
      
      
  };

  return (
    <div className="raiseAticket">
      <div className="dfjs">
        <div className="profile-back-arrow">
          <span
              onClick={handleGoBack}
            style={{ cursor: "pointer" }}
          >
            <Image src={backArrowImg} alt="Back" />
          </span>
          <h4>Subscription Details</h4>
        </div>

        <div className="cancelSubscription" onClick={() => handleManagePayment()}>
          <Image src={B2cseeting} alt="B2c Settings" width={20} height={20} />
          <p>Manage Payments</p>
        </div>

      </div>


        {/* ================================================== */}
        {/* ----------- SubscriptionCurrentGreen ------------- */}
        {/* ================================================== */}
        

      {/* 
        <div className="SubscriptionCurrentGreen">
          <div className="payment-card-header">
            <div className="plan-info" style={{width:'100%'}}>
              <h3 className="card-email" style={{display:'flex', gap:'10px'}}>Current Plan <span className="Renews">Renews quarterly</span></h3>
              <p className="renewal-label">Next renewal Date : <span style={{fontWeight:'700'}}>24 Aug 2025</span></p>
            </div>
          </div>
          <p className="plan-price">₹417 / month</p>
          <div className="payment-card-body" style={{marginTop:'20px'}}>
            <div className="payment-date">
              <Image src={Visalogo} alt="Visa Logo" width={20} height={20} />
              <span className="payment-label" style={{marginLeft:'10px'}}>24 Aug 2025 - 24 Oct 2025</span>
            </div>
            <div>
              <button className="update-payment-btn" style={{width:'200px'}}>
                Update Plan
              </button>
            </div>
          </div>
        </div>
      */}







        {/* ========================================= */}
        {/* ----------- No Subscription ------------- */}
        {/* ========================================= */}
       {userData?.is_valid_plan === true && userData?.status === "active" && userData?.subscription_id ? (
  <div className="SubscriptionCurrentGreen">
    <div className="payment-card-header">
      <div className="plan-info" style={{ width: '100%' }}>
        <h3 className="card-email" style={{ display: 'flex', gap: '10px' }}>
          Current Plan
          <span className="Renews">
            Renews {userData.plan_name === "yearly"
              ? "yearly"
              : userData.plan_name === "half_yearly"
                ? "half yearly"
                : userData.plan_name === "quarterly"
                  ? "quarterly"
                  : userData.plan_name}
          </span>
        </h3>
        <p className="renewal-label">
  Next renewal Date:{" "}
  <span style={{ fontWeight: '700' }}>
    {userData.current_end
      ? new Date((userData.current_end + 24 * 60 * 60) * 1000).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "-"}
  </span>
</p>
      </div>
    </div>
    <p className="plan-price">
      ₹{userData.per_month || "-"} / month
    </p>
    <div className="payment-card-body" style={{ marginTop: '20px' }}>
      <div className="payment-date">
        <Image src={Visalogo} alt="Visa Logo" width={20} height={20} />
        <span className="payment-label" style={{ marginLeft: '10px' }}>
          {userData.current_start && userData.current_end
            ? `${new Date(userData.current_start * 1000).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })} - ${new Date(userData.current_end * 1000).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}`
            : "-"}
        </span>
      </div>
      <div>
  {userData?.plan_name !== "yearly" ? (
    <button className="update-payment-btn" style={{ width: '200px' }}>
      {userData?.cancel_at_cycle_end === true ? "Renew Now" : "Upgrade Plan"}
    </button>
  ) : (
    userData?.cancel_at_cycle_end === true && (
      <button className="update-payment-btn" style={{ width: '200px' }}>
        Renew Now
      </button>
    )
  )}
</div>
    </div>
  </div>
) : (
  <div className="NosubscriptionRed">
    <div className="payment-card-header">
      <div className="plan-info" style={{ width: '100%' }}>
        <h3 className="card-email">You do not have any active subscription</h3>
      </div>
    </div>
    <p className="plan-price">Grab Up to 60% Off on Early Bird Offers – Limited Time Only!</p>
    <div className="payment-card-body" style={{ marginTop: '20px' }}>
      <div></div>
      <div>
        <button className="update-payment-btn" style={{ width: '200px' }}>
          Subscribe Now
        </button>
      </div>
    </div>
  </div>
)}















      <div className="feedbackHeading">
        <h3 className="feadbackinnerhead">Quick solution</h3>
      </div>

      <div className="faq-container">
        {faqList.map((faq, index) => (
          <div key={index} className="faq-item">
            <div className="faq-header dfjs" onClick={() => toggleFAQ(index)}>
              <div style={{ display: "flex", alignItems: "center" }}>
                <Image src={FAQ} alt="FAQ Icon" width={60} />
                <span className="faq-title">{faq.question}</span>
              </div>
              <Image
                src={Down}
                alt="Toggle"
                width={20}
                height={20}
                style={{
                  transform:
                    activeIndex === index ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.3s ease",
                }}
              />
            </div>
            {activeIndex === index && (
              <div className="faq-content">
                <p dangerouslySetInnerHTML={{ __html: faq.answer }} />
              </div>
            )}
          </div>
        ))}
      </div>

















{/* =================================================== */}
{/* -------------- OTP Verification --------------- */}
{/* =================================================== */}


        <div className="popup-overlay">
          <div className="popup-box">
              <div className="popup-header">
                <h2 style={{fontSize:'20px'}}>We’re sorry to see that you are willing to go.</h2>
              </div>
                
              <p style={{fontSize:'14px' , margin:'0px' , color:'#535353'}}>Please let us know the reason for deleting your account.</p>
            


              {/* ================== Feedback Form ================== */}
              <div className="dlt-feedback-options-container">
                {feedbackOptions.map((option) => (
                  <div 
                    key={option.id}
                    className={`dlt-feedback-option ${selectedFeedbacks.includes(option.id) ? 'selected' : ''}`}
                    onClick={() => handleFeedbackToggle(option.id)}
                  >
                    <div className="dlt-feedback-option-icon">
                      <Image src={option.icon} alt={option.text} width={24} height={24} />
                    </div>
                    <span className="dlt-feedback-option-text">{option.text}</span>
                  </div>
                ))}
              </div>
              {selectedFeedbacks.includes('other') && (
                <div className="dlt-feedback-textarea-container">
                  <textarea 
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    placeholder="Tell us more..."
                    className="dlt-feedback-textarea"
                  />
                </div>
              )}
                <div className="dlt-feedback-mend">
                  <p>How was your experience with Acadally? *</p>
                  <textarea 
                    placeholder="Tell us more..."
                    className="dlt-feedback-textarea"
                    style={{minHeight: '50px'}}
                  />
                </div>

              <div className="quiz-popup-btn">
                <button
                  className="cancel-btn"
                >
                  Next
                </button>
                <button className="yes-btn">
                  Don’t Wish to delete
                </button>
              </div>
          </div>
        </div>





{/* =================================================== */}
{/* -------------- OTP Verification --------------- */}
{/* =================================================== */}


{/* 
        <div className="popup-overlay">
          <div className="popup-box">
              <div className="popup-header" style={{width: '70%' , margin:'0 auto'}}>
                <h2>Let’s confirm your identity</h2>
              </div>
              <div className="popup-content">
                  <p>Enter OTP sent to your registered mobile number </p>
              </div>

              <div className="otp-container">
                <p style={{textAlign:'left', width: '70%', fontSize: '12px', marginBottom: '-16px'}}>Verification code</p>
                <div className="otp-input-wrapper">
                  <input type="text" maxLength="1" className="otp-input" />
                  <input type="text" maxLength="1" className="otp-input" />
                  <input type="text" maxLength="1" className="otp-input" />
                  <input type="text" maxLength="1" className="otp-input" />
                  <input type="text" maxLength="1" className="otp-input" />
                  <input type="text" maxLength="1" className="otp-input" />
                </div>
                <div className="error-message">
                  Invalid OTP
                </div>
              </div>
              <div className="quiz-popup-btn">
                <button
                  className="cancel-btn"
                >
                  Cancel
                </button>
                <button className="yes-btn">
                  Submit
                </button>
              </div>

              <button className="resend-link">
                Resend OTP
              </button>
          </div>
        </div>
 */}




{/* =================================================== */}
{/* -------------- Upgrade Subscription --------------- */}
{/* =================================================== */}


{/* 
 <div className="popup-overlay">
            <div className="b2c-upgrade-subscription">
              <div className="popup-header">
                <h2></h2>
                <button
                  className="close-btn"
                  style={{ top: "0px" }}
                >
                  <RxCross2 />
                </button>
              </div>
              <Image
                src={B2cpopupOptionCheck}
                alt="PlantPopup"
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
                  Upgrade Successful!
                </h3>
                <p style={{margin:'10px 0px'}}>Your subscription has been upgraded to our premium yearly plan</p>
                <div 
                  className={`subscription-card yearly-card`}
                  style={{padding:'20px'}}
                >
                  <div className="subscription-card-left" style={{width:'100%' , color:'#fff'}}>
                    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                        <h3>Yearly</h3>
                        <span style={{backgroundColor: '#fff', color: '#8C4CCB', padding: '4px 20px', borderRadius: '3px' , fontWeight:'600'}}>Active</span>
                    </div>
                    
                    <p className="duration" style={{color:'#fff'}}>12 Months</p>
                    <p className="savings" style={{color:'#fff' , textAlign:'right'}}>
                      You save 
                      <span className="percentage" > ₹7,000 (60% off)</span>
                    </p>
                  </div>
                </div>
                <div className="popup-content" style={{ marginTop: '0px' }}>
                  <p>You now have access for</p>
                  <h3 style={{color:'#FF8A00' , fontWeight:'700', margin:'10px 0'}}>12 months</h3>
                </div>
              
              </div>
              <div className="popup-footer">
                <button className="understood-btn">Continue to Dasboard</button>
              </div>
            </div>

</div> */}









      {/* 
      <div className="popup-overlay">
        <div className="quiz-popup-box" style={{ minWidth: "500px" }}>
          <div
            className="popup-header"
            style={{ justifyContent: "flex-start" }}
          >
            <h2>Subscriptions</h2>
            <button className="close-btn">
              <RxCross2 />
            </button>
          </div>

          <div className="subscription-content">
            <div className="early-bird-offer">
              <p>
                Upto <span className="discount-text">60% off</span> on Early
                Bird Offers!
              </p>
            </div>

            <div 
              className={`subscription-card yearly-card ${selectedPlan === 'yearly' ? 'active' : ''}`}
              onClick={() => handlePlanSelect('yearly')}
            >

              <div className="subscription-card-left">
                <h3>Yearly</h3>
                <p className="duration">12 Months</p>
                <p className="savings">
                  You save <span className="percentage"> ₹7,000 (60% off)</span>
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
                    <span className="original-price">₹12,000</span>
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

            <div 
              className={`subscription-card half-yearly-card ${selectedPlan === 'half-yearly' ? 'active' : ''}`}
              onClick={() => handlePlanSelect('half-yearly')}
            >
              <div className="subscription-card-left">
                <h3>Half Yearly</h3>
                <p className="duration">6 Months</p>
                <p className="savings">
                  You save <span className="percentage"> ₹2,400 (40% off)</span>
                </p>
              </div>
              <div className="card-right">
                <div className="pricing-box">
                  <div className="original-price-container">
                    <span className="original-price">₹6,000</span>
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
            </div>

            <div 
                className={`subscription-card quarterly-card ${selectedPlan === 'quarterly' ? 'active' : ''}`}
                onClick={() => handlePlanSelect('quarterly')}
              >
              <div className="subscription-card-left">
                <h3>Quarterly</h3>
                <p className="duration">3 Months</p>
                <p className="savings">
                  You save <span className="percentage"> ₹750 (25% off)</span>
                </p>
              </div>
              <div className="card-right">
                <div className="pricing-box">
                  <div className="original-price-container">
                    <span className="original-price">₹3,000</span>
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

            <div className="total-section">
              <div className="total-line">
                <span>Total (incl. taxes)</span>
                <span className="total-amount">₹4,999</span>
              </div>
            </div>
          </div>

          <div className="popup-footer">
            <button className="understood-btn">Pay Now</button>
          </div>
        </div>
      </div>


 */}





 

      {/* 
      <div className="popup-overlay">
        <div
          className="quiz-popup-box"
          style={{ minWidth: "500px", maxHeight: "95vh" }}
        >
          <div
            className="popup-header"
            style={{ justifyContent: "space-between" }}
          >
            <h2>Upgrade plan</h2>

            <div style={{ position: "relative", right: "50px" , display:'flex', alignItems:'center'}}>
              <Image src={b2cpopupHelp} alt="help" width={20} height={20} />
              <span style={{marginLeft:'5px' , fontWeight:'700', color:'#FF8A00'}}>Contact us</span>
            </div>
            <button className="close-btn">
              <RxCross2 />
            </button>
          </div>

          <div className="subscription-content">
            <div className="current-plan-card">
              <div className="current-plan-header">
                <h3>Current Plan</h3>
                <div className="renewal-badge">Renews quarterly</div>
              </div>

              <div className="current-plan-price">₹417 / month</div>

              <div className="current-plan-dates">
                <div className="plan-duration-text">
                  <span className="calendar-icon">
                    <Image
                      src={b2cWhiteCalander}
                      alt="help"
                      width={20}
                      height={20}
                    />
                  </span>
                  24 Aug 2025 - 24 Oct 2025
                </div>
              </div>

              <div className="next-renewal">
                Next renewal date :{" "}
                <span style={{ fontWeight: "700" }}>24 Aug 2025</span>
              </div>
            </div>


            <div className="popular-plans-header">
              <h3>Popular plans</h3>
            </div>

            <div className="subscription-card yearly-card">
              <div className="subscription-card-left">
                <h3>Yearly</h3>
                <p className="duration">12 Months</p>
                <p className="savings">
                  You save <span className="percentage"> ₹7,000 (60% off)</span>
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
                    <span className="original-price">₹12,000</span>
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

            <div className="subscription-card half-yearly-card">
              <div className="subscription-card-left">
                <h3>Half Yearly</h3>
                <p className="duration">6 Months</p>
                <p className="savings">
                  You save <span className="percentage"> ₹2,400 (40% off)</span>
                </p>
              </div>
              <div className="card-right">
                <div className="pricing-box">
                  <div className="original-price-container">
                    <span className="original-price">₹6,000</span>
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
            </div>

            <div className="subscription-card quarterly-card">
              <div className="subscription-card-left">
                <h3>Quarterly</h3>
                <p className="duration">3 Months</p>
                <p className="savings">
                  You save <span className="percentage"> ₹750 (25% off)</span>
                </p>
              </div>
              <div className="card-right">
                <div className="pricing-box">
                  <div className="original-price-container">
                    <span className="original-price">₹3,000</span>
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

            <div className="early-bird-offer">
              <p style={{ fontWeight: "700", color: "#8AB424" }}>
                Your previous balance of 750 has been adjusted.{" "}
              </p>
            </div>

            <div className="total-section">
              <div className="total-line">
                <span>Total (incl. taxes)</span>
                <span className="total-amount">₹4,999</span>
              </div>
            </div>
          </div>

          <div className="popup-footer">
            <button className="understood-btn">Pay Now</button>
          </div>
        </div>
      </div>
 */}

  



      {/* =============================================== */}
      {/* --------- Subscription Active Popup --------- */}
      {/* ============================================= */}


{/* 
      <div className="popup-overlay">
        <div
          className="b2c-subscription-action"
          style={{ minWidth: "500px", maxHeight: "95vh" }}
        >
          <div
            className="popup-header"
            style={{ justifyContent: "space-between" }}
          >
            <h2>Subscription active</h2>
            <button className="close-btn">
              <RxCross2 />
            </button>
          </div>

          <div className="subscription-content">
            <span>
              <Image
                src={b2cSubscriptionActive}
                alt="Subscription Active"
                width={300}
                height={230}
              />
            </span>
            <div className="subscription-active-text">
              <p>You have an active subscription which is</p>
              <p>
                valid till <span className="expiry-date">24 jun, 2025</span>
              </p>
            </div>
            <div className="subscription-question">
              <h3>Are you sure you wish to delete your account?</h3>
            </div>

            <div className="support-info">
              <p className="support-text">
                Need Help? Contact :{" "}
                <span className="support-email">support@acadally.com</span>
              </p>
              <p className="support-subtext">and we'll reach out to you</p>
            </div>
          </div>

          <div className="quiz-popup-btn">
            <button className="cancel-btn">Delete</button>
            <button className="yes-btn">Don’t wish to delete</button>
          </div>
        </div>
      </div>
 */}



          {/* ==================================================== */}
          {/* ---------------- Free Trial period ----------------- */}
          {/* ==================================================== */}

          {/* 
            <div className="popup-overlay">
              <div
                className="b2c-subscription-action"
                style={{ minWidth: "500px", maxHeight: "95vh" }}
              >
                <div
                  className="popup-header"
                  style={{ justifyContent: "space-between" }}
                >
                  <h2>Free Trial period active</h2>
                  <button className="close-btn">
                    <RxCross2 />
                  </button>
                </div>

                <div className="subscription-content">
                  <span>
                    <Image
                      src={FreetrialON}
                      alt="Subscription Active"
                      width={300}
                      height={230}
                    />
                  </span>
                  <div className="subscription-active-text">
                    <p style={{width:'80%' , margin:'0 auto'}}>You’re on a free trial which will expire in <span className="expiry-date"> 30 days </span> and we’d love for you to experience Acadally fully.</p>
                  </div>

                  <div className="subscription-question">
                    <h3>Are you sure you wish to delete your account?</h3>
                  </div>

                  <div className="support-info">
                    <p className="support-text">
                      Need Help? Contact :{" "}
                      <span className="support-email">support@acadally.com</span>
                    </p>
                    <p className="support-subtext">and we'll reach out to you</p>
                  </div>
                </div>

                <div className="quiz-popup-btn">
                  <button className="cancel-btn">Delete</button>
                  <button className="yes-btn">Don’t wish to delete</button>
                </div>
              </div>
            </div>
          */}



          {/* ====================================== */}
          {/* --------- Welcome Back Popup --------- */}
          {/* ====================================== */}

          {/* 
                <div className="modal-overlay">
                    <div className="std-modal-content" style={{ maxWidth: "450px", maxHeight: "95vh" }}>
                      <div className="modal-body">
                        <h2 style={{margin:'15px 0' , fontSize:'30px'}}>Welcome Back!</h2>
                        <p >We’re delighted to have you onboard!</p>
                        <Image src={WelcomePopup} alt="Badge Popup" className="popup-img" />
                        <p className="modal-badge-description" style={{color:'#535353', width:'70%', margin:'0 auto', marginBottom:'20px', fontSize:'18px'}}>
                          Thank you for coming back and cancelling your deletion.
                        </p>
                        <button className="claim-btn" >
                        Continue
                        </button>
                      </div>
                    </div>
                  </div>
          */}




          {/* =========================================== */}
          {/* --------- Account Deletion Popup --------- */}
          {/* =========================================== */}


          {/* 
            <div className="popup-overlay">
              <div className="report-popup-box" style={{maxWidth:'450px'}}>
                <div
                  className="popup-header"
                  style={{ justifyContent: "space-between" }}
                >
                  <h2>Delete Account</h2>
                  <button className="close-btn">
                    <RxCross2 />
                  </button>
                </div>
                <div style={{ marginTop: "20px", textAlign: "left", marginBottom: "20px" , color:"#5E5E5E" }}>
                  <ul style={{ paddingLeft: "20px", lineHeight: "2" }}>
                    <li>We recommend signing out to save your progress</li>
                    <li>Log in during these 30 days to cancel deletion.</li>
                    <li>Log in during these 30 days to cancel deletion.</li>
                    <li>Type <span style={{ color: "#FF4444", fontWeight: "bold" }}>"delete"</span> in the box to delete your account.</li>
                  </ul>
                </div>
                <div style={{ marginTop: "20px", textAlign: "left" }}>
                  <p style={{marginBottom:'10px'}}>Type “delete”</p>
                  <textarea
                    value={textareaValue}
                    placeholder="Type here"
                    rows="4"
                    className="report-textarea"
                  />
                </div>
                <div className="quiz-popup-btn">
                  <button
                    className="cancel-btn"
                  >
                    Sign out
                  </button>
                  <button className="yes-btn">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          */}


      {/* ================================================== */}
      {/* --------- Account Deletion Request Popup --------- */}
      {/* ================================================== */}

      {/* 
        <div className="popup-overlay">
          <div className="popup-box">
              <div className="popup-header" style={{width: '70%' , margin:'0 auto'}}>
                <h2>Your account deletion request is successful</h2>
              </div>
              <div className="popup-center" style={{margin:'20px 0px '}}>
                  <Image src={DeletionRequest} alt="Readiness Pink" className="progress-popup-icon" />
              </div>
              <div className="popup-content" style={{ marginTop: '0px' }}>
                  <p>You've been part of our journey — it's hard to say goodbye. Come back anytime!</p>
                  <h3 style={{color:'#FD6845' , margin:'20px 0'}}>Log in the next 30 days to cancel it.</h3>
              </div>
          </div>
        </div>
      */}





      {/* ================================================ */}
      {/* --------- Subscription Cancelled Popup --------- */}
      {/* ================================================ */}
      
      {/* 
        <div className="popup-overlay">
          <div className="popup-box">
              <div className="popup-header">
                <h2>Subscription cancelled</h2>
              </div>
              <div className="popup-center" style={{margin:'20px 0px '}}>
                  <Image src={SubscriptionCancel} alt="Subscription Cancel" className="progress-popup-icon" />
              </div>
              <div className="popup-content" style={{ marginTop: '0px' }}>
                  <p>Your subscription has been cancelled <br></br>
                    You can still continue using AcadAlly till - </p>
                  <h3 style={{color:'#FD6845' , margin:'20px 0'}}>24 August, 2025. </h3>
              </div>
              <div className="popup-footer">
                  <button className="understood-btn" >Okay</button>
              </div>
          </div>
        </div>
      */}



      {isLoader ? <Loader /> : ""}
    </div>
  );
};

export default SubscriptionDetails;
