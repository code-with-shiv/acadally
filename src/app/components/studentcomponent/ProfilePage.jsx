"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import dayjs from "dayjs";
import { RxCross2 } from "react-icons/rx";
import { FiEye, FiEyeOff } from "react-icons/fi";
import backArrowImg from "../../../../public/images/studentimg/left.svg";
import highlightImg from "../../../../public/images/studentimg/highlight.svg";
import Studentlogout from "../../../../public/images/studentimg/Studentlogout.svg";
import rightArrowImg from "../../../../public/images/studentimg/right.svg";
import { useRouter } from "next/navigation";
import Loader from "../../components/studentcomponent/Loader";
import defaultProfileImage from "../../../../public/images/studentimg/userprofiledefault.svg";
import DownloadIcon from "../../../../public/images/studentimg/downloadIcon.svg";
import SavedIcon from "../../../../public/images/studentimg/SavedIcon.svg";
import B2cseeting from "../../../../public/images/studentimg/b2cseeting_icon.svg";
import B2ccalander from "../../../../public/images/studentimg/b2cwhitecalander_icon.svg";
import b2cpopupHelp from "../../../../public/images/studentimg/b2cpopupHelp.svg";

import b2cWhiteCalander from "../../../../public/images/studentimg/b2cwhitecalander_icon.svg";
import BestValue from "../../../../public/images/studentimg/bestValue_banner.svg";
import Originalpriceline from "../../../../public/images/studentimg/originalpriceline.svg";

import b2cSubscriptionActive from "../../../../public/images/studentimg/b2cSubscriptionActive.svg";
import FreetrialON from "../../../../public/images/studentimg/freetrialON.svg";
import B2cpopupOptionCheck from "../../../../public/images/studentimg/b2cpopupOptionCheck.svg";
// import { FiChevronRight } from "react-icons/fi";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";
import axiosInstance from "../../auth";

const ProfilePage = ({ subjectData }) => {
  const router = useRouter();
  const [isLoader, setIsloader] = useState(false);
  const [showSignOutPopup, setshowSignOutPopup] = useState(false);
  const [showDownloadPopup, setShowDownloadPopup] = useState(false);
  const [currentDownloadIndex, setCurrentDownloadIndex] = useState(0);
  const [cardAnimation, setCardAnimation] = useState(""); // "slide-left" or "slide-right"
  const [isBookmarked, setIsBookmarked] = useState(false);
   const [userData, setUserData] = useState(null);
const [isSubscriptionsData,setIsSubscriptionsData] = useState([]);
const [upgradePlanPopup, setUpgradePlanPopup] = useState(false);
const [selectedPlan, setSelectedPlan] = useState('yearly');
const [reCallUserData, setReCallUserData] = useState(0);
const [upgradeSuccessfulPopup, setUpgradeSuccessfulPopup] = useState(false);
const [upgradedPlan, setUpgradedPlan] = useState(null);




















  // // Password popup states
  // const [showPasswordPopup, setShowPasswordPopup] = useState(false);
  // const [newPassword, setNewPassword] = useState('');
  // const [confirmPassword, setConfirmPassword] = useState('');
  // const [showNewPassword, setShowNewPassword] = useState(false);
  // const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  // const [passwordTouched, setPasswordTouched] = useState(false);
  // const [confirmPasswordTouched, setConfirmPasswordTouched] = useState(false);

  // // Password validation function
  // const validatePassword = (password) => {
  //   const minLength = password.length >= 7;
  //   const hasUppercase = /[A-Z]/.test(password);
  //   const hasLowercase = /[a-z]/.test(password);
  //   const hasNumber = /\d/.test(password);
  //   const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
  //   const validCount = [minLength, hasUppercase, hasLowercase, hasNumber, hasSymbol].filter(Boolean).length;
    
  //   if (validCount <= 2) return 'weak';
  //   if (validCount <= 4) return 'medium';
  //   return 'strong';
  // };

  // const passwordStrength = newPassword ? validatePassword(newPassword) : null;
  // const passwordsMatch = newPassword && confirmPassword && newPassword === confirmPassword;
  // const passwordsDontMatch = confirmPasswordTouched && confirmPassword && newPassword !== confirmPassword;

  // const handlePasswordSubmit = () => {
  //   if (passwordStrength === 'strong' && passwordsMatch) {
  //     // Handle password update logic here
  //     console.log('Password updated successfully');
  //     setShowPasswordPopup(false);
  //     setNewPassword('');
  //     setConfirmPassword('');
  //     setPasswordTouched(false);
  //     setConfirmPasswordTouched(false);
  //   }
  // };










  useEffect(() => {
  // Only add if not already present
  if (!document.getElementById("razorpay-sdk")) {
    const script = document.createElement("script");
    script.id = "razorpay-sdk";
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }
}, []);

const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
  };

  const handleBadgeClick = (badge) => {
    setIsloader(true);
    router.push(`/student/achievements?type_of_badge=${badge}`);
  };

  const handleManageAccount = async (chapter) => {
    setIsloader(true);
    router.push(
      `/student/subscriptiondetails`
    );
  };

  const handleGoBack = () => {
    router.push("/student/");
  };

  const handleLogout = () => {
    // Implement your logout logic here
    localStorage.clear();
    router.push("/login");
  };

  const handleEditProfile = () => {
    setIsloader(true);
    router.push(`/student/editprofile`);
  };
  const borderColors = [
    "#FF8A00",
    "#FA8072",
    "#8078BE",
    // "#60B7FF",
    "#9376E4",
    "#96AF66",
  ];

  // Dummy download cards data (replace with your real data)
  const downloadCards = [
    {
      title: "Commutative Property of Addition of Integers (LU ame)",
      description:
        "A number ‘s’ is called irrational, if it can not be written in the form p/q. Where, p and q are integers and q (is not equal to) 0.",
      image: defaultProfileImage,
    },

    {
      title: "Commutative Property of Addition of Integers (LU ame)",
      description:
        "A number ‘s’ is called irrational, if it can not be written in the form p/q. Where, p and q are integers and q (is not equal to) 0.",
      image: defaultProfileImage,
    },

    {
      title: "Commutative Property of Addition of Integers (LU ame)",
      description:
        "A number ‘s’ is called irrational, if it can not be written in the form p/q. Where, p and q are integers and q (is not equal to) 0.",
      image: defaultProfileImage,
    },
    {
      title: "Another Download Card",
      description:
        "Description for another download cardnumber ‘s’ is called irrational, if it can not be written in the form p/q. Where, p and q .",
      image: defaultProfileImage,
    },
    {
      title: "Another Download Card",
      description:
        "Description for another download cardnumber ‘s’ is called irrational, if it can not be written in the form p/q. Where, p and q .",
      image: defaultProfileImage,
    },
    {
      title: "Commutative Property of Addition of Integers (LU ame)",
      description:
        "A number ‘s’ is called irrational, if it can not be written in the form p/q. Where, p and q are integers and q (is not equal to) 0.",
      image: defaultProfileImage,
    },
    {
      title: "Another Download Card",
      description:
        "Description for another download cardnumber ‘s’ is called irrational, if it can not be written in the form p/q. Where, p and q .",
      image: defaultProfileImage,
    },

    // Add more cards as needed
  ];

  // Download popup navigation handlers
  // const handlePrevDownload = () => {
  //   setCurrentDownloadIndex((prev) =>
  //     prev === 0 ? downloadCards.length - 1 : prev - 1
  //   );
  // };
  // const handleNextDownload = () => {
  //   setCurrentDownloadIndex((prev) =>
  //     prev === downloadCards.length - 1 ? 0 : prev + 1
  //   );
  // };




  
  
  
  const handlePrevDownload = () => {
    setCardAnimation("slide-right");
    setTimeout(() => {
      setCurrentDownloadIndex((prev) =>
        prev === 0 ? downloadCards.length - 1 : prev - 1
      );
      setCardAnimation("active");
    }, 350);
  };
  
  const handleNextDownload = () => {
    setCardAnimation("slide-left");
    setTimeout(() => {
      setCurrentDownloadIndex((prev) =>
        prev === downloadCards.length - 1 ? 0 : prev + 1
      );
      setCardAnimation("active");
    }, 350);
  };
  
  // On popup open, always set to active
  useEffect(() => {
    if (showDownloadPopup) setCardAnimation("active");
  }, [showDownloadPopup]);
  
  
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
}, [reCallUserData]);
console.log("User Data:", userData);


  useEffect(() => {
  const fetchPlans = async () => {
    try {
      const response = await axiosInstance.get("/studentapis/get_plans"
      );
      // Handle your response here
      console.log("Plans:", response.data);
      setIsSubscriptionsData(response?.data?.data);
    } catch (error) {
      console.error("Error fetching plans:", error);
    }
  };

  fetchPlans();
}, [reCallUserData]);

const formatDate = (timestamp) => {
  if (!timestamp) return "-";
  return dayjs.unix(timestamp).format("DD MMM YYYY");
};


// const handlePayNow = async () => {
//   if (!selectedPlan) return;
//   setIsloader(true);
//   try {
//     const currentSubscriptionId = isSubscriptionsData.current_plan?.subscription_id;
//     const response = await axiosInstance.post("/studentapis/upgrade_subscription_plan",
//       {
//         current_subscription_id: currentSubscriptionId,
//         prorate: true,
//         new_plan_name: selectedPlan,
//       }
//     );
//     if (
//       response.data &&
//       response.data.status === "Success" &&
//       response.data.data &&
//       response.data.data.new_subscription_id &&
//       response.data.data.key_id
//     ) {
//       const subscriptionId = response.data.data.subscription_id;

//       // Open Razorpay Checkout
//       const razorpayOptions = {
//         key: response.data.data.key_id,
//         subscription_id: subscriptionId,
//         name: response.data.data.user_details.name,
//         description: response.data.data.plan_details.description,
//         // image: "/logo.png",
//         handler: async function (paymentResponse) {
//           // Call store_payment_details API after payment
//           console.log("Payment Response:", paymentResponse);
//           const { razorpay_payment_id, razorpay_signature, razorpay_subscription_id } = paymentResponse;
//           // const statusData = await checkSubscriptionStatus(razorpay_subscription_id);

//           // const storeResult = await storePaymentDetails(
//           //   razorpay_payment_id,
//           //   razorpay_signature,
//           //   razorpay_subscription_id
//           // );
//           // if (storeResult && storeResult.status === "Success") {
//           //   alert("Payment successful and details stored!");
//           // } else {
//           //   alert("Payment received, but failed to store payment details.");
//           // }

//           if (razorpay_payment_id && razorpay_signature && razorpay_subscription_id) {
//     const storeResult = await storePaymentDetails(
//       razorpay_payment_id,
//       razorpay_signature,
//       razorpay_subscription_id
//     );
//     if (storeResult && storeResult.status == "Success") {
//       alert("Payment successful and details stored!");
//     } else {
//       alert("Payment received, but failed to store payment details.");
//     }

//      // Call checkSubscriptionStatus after 2 seconds
//     setTimeout(async () => {
//       const statusData = await checkSubscriptionStatus(razorpay_subscription_id);
//       console.log("Subscription Status after 2s:", statusData);
//       // Optionally, handle statusData here (show alert, update UI, etc.)
  
// setIsloader(true);
//     try {
//         const response = await axiosInstance.get('/studentapis/fetch_user_detail');
//         if (response.data.status == "SUCCESS") {
//           setReCallUserData(prev => (prev === 1 ? 0 : 1));
//           localStorage.setItem('userData', JSON.stringify(response.data.data));
//           // Optionally: setUserData(response.data.data);
//         } else {
//           // Optionally handle error
//         }
//       } catch (err) {
//         console.error("Error fetching user details:", err);
//       }finally{
//         setIsloader(false);
//       }

//         }, 2000);
//     // Optionally, check subscription status here if needed
//     // const statusData = await checkSubscriptionStatus(razorpay_subscription_id);
//   } else {
//     alert("Payment was not successful.");
//   }
//         },
//         prefill: {
//           name: response.data.data.user_details.name,
//           email: response.data.data.user_details.email,
//           contact: response.data.data.user_details.phone,
//         },
//         theme: {
//           color: "#FF8A00",
//         },
//       };
//       const rzp = new window.Razorpay(razorpayOptions);
//       rzp.open();
//       // setIsSubscriptionsPopup(false);
//     } else {
//       alert("Failed to create subscription. Please try again.");
//     }
//   } catch (error) {
//     alert("Error creating subscription. Please try again.");
//     console.error(error);
//   } finally {
//     setIsloader(false);
//   }
// };



const checkSubscriptionStatus = async (subscriptionId) => {
  try {
    const response = await axiosInstance.get(
      `/studentapis/get_subscription_status?subscription_id=${subscriptionId}`
    );
    return response.data;
  } catch (error) {
    console.error("Error checking subscription status:", error);
    return null;
  }
};
const storePaymentDetails = async (payment_id, signature, subscription_id,cancel_subscription_id,
              new_plan_name) => {
  try {
    const response = await axiosInstance.post(
      "/studentapis/store_payment_details",
      {
        payment_id,
        signature,
        subscription_id,
        cancel_subscription_id,
        new_plan_name,
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error storing payment details:", error);
    return null;
  }
};
const handlePayNow = async () => {
  if (!selectedPlan) return;
  setIsloader(true);
  try {
    const currentSubscriptionId = isSubscriptionsData.current_plan?.subscription_id;
    const response = await axiosInstance.post(
      "/studentapis/upgrade_subscription_plan",
      {
        current_subscription_id: currentSubscriptionId,
        prorate: true,
        new_plan_name: selectedPlan,
      }
    );
    const resData = response.data;
    if (
      resData &&
      resData.status === "Success" &&
      resData.data &&
      resData.data.new_subscription_id &&
      resData.data.key_id
    ) {
      const subscriptionId = resData.data.new_subscription_id;
const plan = isSubscriptionsData.available_plans.find(p => p.name === selectedPlan);
          setUpgradedPlan(plan);
          setUpgradeSuccessfulPopup(true);
      // Open Razorpay Checkout (do NOT use short_url)
      const razorpayOptions = {
        key: resData.data.key_id,
        subscription_id: subscriptionId,
        name: userData?.name || "User",
        description: resData.data.plan_details?.description || "",
        handler: async function (paymentResponse) {
          // Call store_payment_details API after payment
          console.log("Payment Response:", paymentResponse);
          const { razorpay_payment_id, razorpay_signature, razorpay_subscription_id } = paymentResponse;

          if (razorpay_payment_id && razorpay_signature && razorpay_subscription_id) {
            const storeResult = await storePaymentDetails(
              razorpay_payment_id,
              razorpay_signature,
              razorpay_subscription_id,
              currentSubscriptionId,
              selectedPlan,
            );
            if (storeResult && storeResult.status == "Success") {
              alert("Payment successful and details stored!");
            } else {
              alert("Payment received, but failed to store payment details.");
            }

            // Call checkSubscriptionStatus after 2 seconds
            setTimeout(async () => {
              const statusData = await checkSubscriptionStatus(razorpay_subscription_id);
              console.log("Subscription Status after 2s:", statusData);

              setIsloader(true);
              try {
                const response = await axiosInstance.get('/studentapis/fetch_user_detail');
                if (response.data.status == "SUCCESS") {
                  setReCallUserData(prev => (prev === 1 ? 0 : 1));
                  localStorage.setItem('userData', JSON.stringify(response.data.data));
                }
              } catch (err) {
                console.error("Error fetching user details:", err);
              } finally {
                setIsloader(false);
              }
            }, 2000);
          } else {
            alert("Payment was not successful.");
          }
        },
        prefill: {
          name: userData?.name || "",
          email: userData?.email || "",
          contact: userData?.phone || "",
        },
        theme: {
          color: "#FF8A00",
        },
      };
      const rzp = new window.Razorpay(razorpayOptions);
      rzp.open();
      setUpgradePlanPopup(false);
    } else {
      alert(resData?.message || "Failed to create subscription. Please try again.");
    }
  } catch (error) {
    alert("Error creating subscription. Please try again.");
    console.error(error);
  } finally {
    setIsloader(false);
  }
};


function calculateRemainingAmount(currentStart, currentEnd, discounted_price) {
    const now = Math.floor(Date.now() / 1000); // current time in seconds

    if (now >= currentEnd) {
        return 0;
    }
    if (now <= currentStart) {
        return discounted_price;
    }

    const totalSeconds = currentEnd - currentStart;
    const remainingSeconds = currentEnd - now;
    const remainingAmount = (remainingSeconds / totalSeconds) * discounted_price;
    console.log("Remaining Amount:", remainingAmount);
    return Math.round(remainingAmount);
}


  return (
    <div className="profile-container">
      {subjectData && subjectData.data ? (
        <div>
          <div className="dfjs">
            <div className="profile-back-arrow">
              <span onClick={handleGoBack} style={{ cursor: "pointer" }}>
                <Image src={backArrowImg} alt="Back" />
              </span>
              <h4>My Space</h4>
            </div>

            <div
              className="dfa signOutButton"
              style={{ gap: "10px", cursor: "pointer" }}
              // onClick={() => setShowPasswordPopup(true)}
              onClick={() => setshowSignOutPopup(true)}
            >
              <p> Sign Out</p>
              <Image src={Studentlogout} alt="Log Out" width={30} height={30} />
            </div>
          </div>

          <div className="profile-content">
            <div className="profile-card-container">
              <div
                className="profile-card"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  marginBottom: "15px",
                }}
              >
                <div className="profile-class-edit">
                  <p className="profile-class-circle">
                    {subjectData.data.badge_data.class_name}
                  </p>
                  <span
                    onClick={handleEditProfile}
                    style={{ cursor: "pointer" }}
                  >
                    <Image
                      src={highlightImg}
                      alt="Edit"
                      style={{ cursor: "pointer" }}
                      width={20}
                      height={20}
                    />{" "}
                    Edit Profile
                  </span>
                </div>
                <Image
                  src={subjectData.data.badge_data.icon || defaultProfileImage}
                  alt="Profile Picture"
                  className="profile-image"
                  width={175}
                  height={175}
                  onError={(e) => {
                    e.target.src = defaultProfileImage;
                  }}
                />
                <h3 className="profile-name">
                  {subjectData.data.badge_data.student_name}
                </h3>
                <p className="profile-school">
                  {subjectData.data.badge_data.school_name}
                </p>
              </div>



 {userData?.is_b2c == true && (
<>
{userData?.is_valid_plan == true && userData?.free == false &&  (
  <>
          <div className="subscription-plan-card">
  <div>
    <div className="plan-info">
      <h3>Current Plan</h3>
      <p className="renewal-label">Next renewal Date</p>
    </div>
    <div className="renewal-info">
      <p className="plan-price">
        ₹{userData?.per_month || "-"} / month
      </p>
     <p className="renewal-date">
  {formatDate(dayjs.unix(userData?.current_end).add(1, "day").unix())}
</p>
    </div>
  </div>
  <div className="plan-duration">
    <span className="calendar-icon">
      <Image
        src={B2ccalander}
        alt={`B2ccalander Icon`}
        width={20}
        height={20}
      />
    </span>
    <span>
      {formatDate(userData?.current_start)} - {formatDate(userData?.current_end)}
    </span>
{/* userData?.cancel_at_cycle_end == false &&  */}
    {userData?.plan_name !== "yearly" && (
      <span className="arrow-icon" onClick={() => setUpgradePlanPopup(true)}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </span>
    )}
  </div>
</div>
              </>
)}
              <div
                className="profile-download-btn"
                onClick={() => handleManageAccount()}
              >
                <div className="cardimg" style={{width: "40px", height: "40px"}}>
                  <Image
                    src={B2cseeting}
                    alt={`B2cseeting Icon`}
                    width={30}
                    height={30}
                    className="responsive-img1"
                  />
                </div>

                <div className="download-rgt" >
                  <p style={{ margin: "0px" }}>
                    Manage Accounts
                  </p>
                  <FiChevronRight />
                </div>
              </div>
              </>
              
 )}
            </div>

            {/* Badge Cards Section */}
            <div className="profile-badge-container">
              <div className="profile-badge-card">
                {subjectData.data.badge_data.type_of_bages.map(
                  (badge, index) => (
                    <div
                      key={index}
                      className={`profile-badge-item ${
                        badge.collected > 0 ? "" : ""
                      }`}
                      style={{
                        border: `1px solid ${borderColors[index]}`,
                      }}
                    >
                      <div className="profile-badge-details">
                        <Image
                          src={badge.icon}
                          alt={badge.name}
                          width={50}
                          height={50}
                        />
                        <div>
                          <h5 className="profile-badge-title">{badge.name}</h5>
                          <p className="profile-badge-description">
                            {badge.text}
                          </p>
                        </div>
                      </div>
                      {badge.collected > -1 && (
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <div></div>
                          <div
                            className="profile-badge-collection"
                            style={{ cursor: "pointer" }}
                            onClick={() => {
                              handleBadgeClick(badge.badge_type);
                            }}
                          >
                            {badge.collected} Collected{" "}
                            <Image
                              src={rightArrowImg}
                              alt="Arrow"
                              className="profile-right-arrow"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <Loader />
      )}

      {showSignOutPopup && (
        <div className="popup-overlay">
          <div className="quiz-popup-box" style={{ width: "350px" }}>
            <h3 style={{ marginBottom: "20px" }}>Sign Out?</h3>
            <p>Are you sure you want to Sign out?</p>
            <div className="quiz-popup-btn" style={{ marginTop: "30px" }}>
              <button
                onClick={() => setshowSignOutPopup(false)}
                className="cancel-btn"
              >
                Cancel
              </button>
              <button
                className="yes-btn"
                onClick={() => {
                  handleLogout(); // Call the logout function to clear localStorage and other tasks
                  router.push("/login"); // Redirect to the login page
                }}
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}


{upgradeSuccessfulPopup && upgradedPlan && (
  <div className="popup-overlay">
    <div className="b2c-upgrade-subscription">
      <div className="popup-header">
        <h2></h2>
        <button
          className="close-btn"
          style={{ top: "0px" }}
          onClick={() => setUpgradeSuccessfulPopup(false)}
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
        <p style={{ margin: '10px 0px' }}>
          Your subscription has been upgraded to our premium {upgradedPlan.title} plan
        </p>
        <div
          className={`subscription-card ${upgradedPlan.name.replace("_", "-")}-card`}
          style={{ padding: '20px' }}
        >
          <div className="subscription-card-left" style={{ width: '100%', color: '#fff' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3>{upgradedPlan.title}</h3>
              <span style={{ backgroundColor: '#fff', color: '#8C4CCB', padding: '4px 20px', borderRadius: '3px', fontWeight: '600' }}>Active</span>
            </div>
            <p className="duration" style={{ color: '#fff' }}>
              {upgradedPlan.config?.duration_months} Months
            </p>
            <p className="savings" style={{ color: '#fff', textAlign: 'right' }}>
              You save
              <span className="percentage">
                {" "}
                ₹{upgradedPlan.config?.original_price - upgradedPlan.config?.discounted_price} (
                {Math.round(
                  ((upgradedPlan.config?.original_price - upgradedPlan.config?.discounted_price) /
                    upgradedPlan.config?.original_price) *
                  100
                )}
                % off)
              </span>
            </p>
          </div>
        </div>
        <div className="popup-content" style={{ marginTop: '0px' }}>
          <p>You now have access for</p>
          <h3 style={{ color: '#FF8A00', fontWeight: '700', margin: '10px 0' }}>
            {upgradedPlan.config?.duration_months} months
          </h3>
        </div>
      </div>
      <div className="popup-footer">
        <button className="understood-btn" onClick={() => setUpgradeSuccessfulPopup(false)}>
          Continue to Dashboard
        </button>
      </div>
    </div>
  </div>
)}

{upgradePlanPopup && (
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
        <div style={{ position: "relative", right: "50px", display: 'flex', alignItems: 'center' }}>
          <Image src={b2cpopupHelp} alt="help" width={20} height={20} />
          <span style={{ marginLeft: '5px', fontWeight: '700', color: '#FF8A00' }}><Link href="mailto:support@acadally.com" style={{color: "#ff8a00"}}> Contact us</Link></span>
        </div>
        <button className="close-btn" onClick={() => setUpgradePlanPopup(false)}>
          <RxCross2 />
        </button>
      </div>

      <div className="subscription-content">
        {/* Current Plan */}
        <div className="current-plan-card">
          <div className="current-plan-header">
            <h3>Current Plan</h3>
            <div className="renewal-badge">
              Renews {isSubscriptionsData.current_plan?.title?.toLowerCase() || ""}
            </div>
          </div>
          <div className="current-plan-price">
            ₹{isSubscriptionsData.current_plan?.per_month} / month
          </div>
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
              {formatDate(isSubscriptionsData.current_plan?.current_start)} - {formatDate(isSubscriptionsData.current_plan?.current_end)}
            </div>
          </div>
          <div className="next-renewal">
            Next renewal date :{" "}
            <span style={{ fontWeight: "700" }}>
  {formatDate(dayjs.unix(isSubscriptionsData.current_plan?.charge_at).add(1, "day").unix())}
</span>
          </div>
        </div>

        {/* Popular Plans */}
        <div className="popular-plans-header">
          <h3>Popular plans</h3>
        </div>

        {/* {isSubscriptionsData.available_plans?.map((plan, idx) => (
          <div
            key={plan.name}
            className={`subscription-card ${plan.name.replace("_", "-")}-card ${selectedPlan === plan.name ? "active" : ""}`}
            onClick={() => handlePlanSelect(plan.name)}
          >
            <div className="subscription-card-left">
              <h3>{plan.title}</h3>
              <p className="duration">
                {plan.config?.duration_months} Months
              </p>
              <p className="savings">
                You save{" "}
                <span className="percentage">
                  ₹
                  {plan.config?.original_price && plan.config?.discounted_price
                    ? plan.config.original_price - plan.config.discounted_price
                    : 0}{" "}
                  ({plan.config?.original_price && plan.config?.discounted_price
                    ? Math.round(
                        ((plan.config.original_price - plan.config.discounted_price) /
                          plan.config.original_price) *
                          100
                      )
                    : 0}
                  % off)
                </span>
              </p>
            </div>
            <div className="card-right">
              {plan.name === "yearly" && (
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
                    ₹{plan.config?.original_price}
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
                    ₹{plan.config?.discounted_price}
                  </div>
                  <div className="per-month">
                    ₹
                    {plan.config?.discounted_price && plan.config?.duration_months
                      ? Math.round(plan.config.discounted_price / plan.config.duration_months)
                      : "-"}{" "}
                    / month
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))} */}
{isSubscriptionsData.available_plans
  ?.slice()
  .sort((a, b) => {
    const order = { yearly: 1, half_yearly: 2, quarterly: 3 };
    return (order[a.name] || 99) - (order[b.name] || 99);
  })
  .map((plan, idx) => (
    <div
      key={plan.name}
      className={`subscription-card ${plan.name.replace("_", "-")}-card ${selectedPlan === plan.name ? "active" : ""}`}
      onClick={() => handlePlanSelect(plan.name)}
    >
      <div className="subscription-card-left">
        <h3>{plan.title}</h3>
        <p className="duration">
          {plan.config?.duration_months} Months
        </p>
        <p className="savings">
          You save{" "}
          <span className="percentage">
            ₹
            {plan.config?.original_price && plan.config?.discounted_price
              ? plan.config.original_price - plan.config.discounted_price
              : 0}{" "}
            ({plan.config?.original_price && plan.config?.discounted_price
              ? Math.round(
                  ((plan.config.original_price - plan.config.discounted_price) /
                    plan.config.original_price) *
                    100
                )
              : 0}
            % off)
          </span>
        </p>
      </div>
      <div className="card-right">
        {plan.name === "yearly" && (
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
              ₹{plan.config?.original_price}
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
              ₹{plan.config?.discounted_price}
            </div>
            <div className="per-month">
              ₹
              {plan.config?.discounted_price && plan.config?.duration_months
                ? Math.round(plan.config.discounted_price / plan.config.duration_months)
                : "-"}{" "}
              / month
            </div>
          </div>
        </div>
      </div>
    </div>
))}
       {isSubscriptionsData?.amount > 0 && (
    
        <div className="early-bird-offer">
          <p style={{ fontWeight: "700", color: "#8AB424" }}>
            If refund is finalized, this text will be {isSubscriptionsData?.amount} will be refunded.
          </p>
        </div>

  )}

        <div className="total-section">
          <div className="total-line">
            <span>Total (incl. taxes)</span>
         {/* <span className="total-amount">
  ₹
  {(() => {
    // Find the selected plan object
    const selected =
      isSubscriptionsData.available_plans?.find(p => p.name === selectedPlan) ||
      isSubscriptionsData.available_plans?.[0];

    if (!selected || !selected.config) return "-";

    // Get current plan info
    const currentPlan = isSubscriptionsData.current_plan;

    // Map plan name to months
    const planMonthsMap = {
      yearly: 12,
      half_yearly: 6,
      quarterly: 3,
    };

    // Get months for current plan using its name
    const currentPlanMonths = planMonthsMap[currentPlan?.name] || 1;

    // Calculate current plan price
    const currentPlanPrice =
      currentPlan?.per_month && currentPlanMonths
        ? currentPlan.per_month * currentPlanMonths
        : 0;

    // Calculate the difference (upgrade price)
    const upgradeAmount = selected.config.discounted_price - currentPlanPrice;

    // If upgradeAmount is negative or zero, show selected plan price (for downgrade or same plan)
    return upgradeAmount > 0
      ? upgradeAmount
      : selected.config.discounted_price;
  })()}
</span> */}

<span className="total-amount">
  ₹
  {(() => {
    // Find the selected plan object
    const selected =
      isSubscriptionsData.available_plans?.find(p => p.name === selectedPlan) ||
      isSubscriptionsData.available_plans?.[0];

    if (!selected || !selected.config) return "-";

    // Get current plan info
    const currentPlan = isSubscriptionsData.current_plan;

    // Calculate remaining value of current plan
    let remainingAmount = 0;
    if (
      currentPlan &&
      currentPlan.current_start &&
      currentPlan.current_end &&
      currentPlan.discounted_price
    ) {
      remainingAmount = calculateRemainingAmount(
        currentPlan.current_start,
        currentPlan.current_end,
        currentPlan.discounted_price
      );
    }

    // Calculate the difference (upgrade price)
    const upgradeAmount = selected.config.discounted_price;
    console.log("Upgrade Amount:", upgradeAmount);
    // If upgradeAmount is negative or zero, show selected plan price (for downgrade or same plan)
    return upgradeAmount > 0
      ? upgradeAmount
      : selected.config.discounted_price;
  })()}
</span>
            {/* <span className="total-amount">
              ₹
              {isSubscriptionsData.available_plans?.find(p => p.name === "yearly")?.config?.discounted_price ||
                isSubscriptionsData.available_plans?.[0]?.config?.discounted_price ||
                "-"}
            </span> */}
          </div>
        </div>
      </div>

      <div className="popup-footer">
        <button className="understood-btn" onClick={()=>handlePayNow()}>Pay Now</button>
      </div>
    </div>
  </div>

)}





      {showDownloadPopup && (
        <div className="popup-overlay">
          {/* Left Arrow */}
          <button
            onClick={handlePrevDownload}
            className="flashCardLeftBtn"
          >
            <FiChevronLeft />
          </button>

          {/* Popup Box */}
          <div
            className={`flashcard-popup-box  flashcard-animate ${cardAnimation || "active"}`}
          >
            <div
              className="popup-header"
              style={{ justifyContent: "space-between" }}
            >
              <div className="popup-header-left">
                <h3
                  style={{
                    color: "#FF8A00",
                    textAlign: "center",
                    marginBottom: 12,
                  }}
                >
                  {downloadCards[currentDownloadIndex].title}
                </h3>
              </div>

              <button
                className="close-btn"
                onClick={() => setShowDownloadPopup(false)}
                style={{ position: "relative" }}
              >
                <RxCross2 />
              </button>
            </div>




            <div style={{ flex: 1, width: "100%" }}>
              <p style={{ textAlign: "center", marginBottom: 24 }}>
                {downloadCards[currentDownloadIndex].description}
              </p>
              {/* Place your image or other content here if needed */}
              <div style={{ display: "flex", justifyContent: "center" }}>
                <Image
                  src={downloadCards[currentDownloadIndex].image}
                  alt="Download"
                  width={180}
                  height={180}
                  style={{ objectFit: "contain", borderRadius: 12 }}
                />
              </div>
            </div>

            <div
              style={{
                display: "flex",
                width: "100%",
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: "auto",
                paddingBottom: 10,
              }}
            >
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  justifyContent: "center",
                }}
              >
                <div>
                  {downloadCards.map((_, idx) => (
                    <span
                      key={idx}
                      style={{
                        display: "inline-block",
                        width: idx === currentDownloadIndex ? 20 : 8,
                        height: 8,
                        borderRadius: 8,
                        background:
                          idx === currentDownloadIndex ? "#FF8A00" : "#ccc",
                        margin: "0 3px 8px 0",
                        transition: "width 0.2s",
                      }}
                    />
                  ))}
                </div>
              </div>
              <div
                style={{
                  flex: 2,
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                }}
              >
                {/* <Image
                  src={SavedIcon}
                  alt="Download"
                  width={40}
                  height={40}
                  style={{ objectFit: "contain", borderRadius: 12 }}
                /> */}

                {/* <span
                  className={`bookmark-icon ${isBookmarked ? "active" : ""}`}
                  onClick={() => setIsBookmarked((prev) => !prev)}
                >
                  {isBookmarked ? (
                    <BsBookmarkFill color="#FF8A00" />
                  ) : (
                    <BsBookmark color="#FF8A00" />
                  )}
                </span> */}


                <span
                  className={`bookmark-circle ${isBookmarked ? "active" : ""}`}
                  onClick={() => setIsBookmarked((prev) => !prev)}
                >
                  <BsBookmarkFill />
                </span>

              </div>
            </div>
          </div>

          <button
            onClick={handleNextDownload}
             className="flashCardRightBtn"
          >
            <FiChevronRight />
          </button>
        </div>
      )}




{/* 
          <div className="popup-overlay">
            <div className="quiz-popup-box" style={{ maxWidth: "400px" }} >
              <h3>Create New Password</h3>
              <p style={{margin:'15px 0'}}>Use 7+ characters with at least 1 uppercase and 1 lowercase letter, 1 number, and 1 symbol.</p>
              
              
  


              <button className="claim-btn">
                Claim
              </button>
            </div>
          </div>



 */}



























{/* Password Change Popup */}
      {/* {showPasswordPopup && (
        <div className="popup-overlay">
          <div className="quiz-popup-box" style={{ maxWidth: "400px" }}>
            <h3>Create New Password</h3>
            <p style={{margin:'15px 0'}}>
              Use 7+ characters with at least 1 uppercase and 1 lowercase letter, 1 number, and 1 symbol.
            </p>

            <div className="password-field-container" style={{ marginBottom: "20px" }}>
              <label className="password-label">New Password</label>
              <div className="password-input-wrapper">
                <input
                  type={showNewPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    setPasswordTouched(true);
                  }}
                  placeholder="Enter your New Password"
                  className={`password-input ${passwordStrength ? `password-${passwordStrength}` : ''}`}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                >
                  {showNewPassword ? <FiEye /> : <FiEyeOff />}
                </button>
              </div>
              {passwordTouched && passwordStrength && (
                <div className={`password-strength password-${passwordStrength}`}>
                  {passwordStrength.charAt(0).toUpperCase() + passwordStrength.slice(1)}
                </div>
              )}
            </div>

            <div className="password-field-container" style={{ marginBottom: "30px" }}>
              <label className="password-label">Confirm New Password</label>
              <div className="password-input-wrapper">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setConfirmPasswordTouched(true);
                  }}
                  placeholder="Confirm your New Password"
                  className={`password-input ${
                    confirmPasswordTouched 
                      ? (passwordsMatch ? 'password-match' : (passwordsDontMatch ? 'password-error' : ''))
                      : ''
                  }`}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ?  <FiEye/> : <FiEyeOff />}
                </button>
              </div>
              {passwordsDontMatch && (
                <div className="password-error-text">
                  Password doesn't match
                </div>
              )}
              {passwordsMatch && confirmPasswordTouched && (
                <div className="password-match-text">
                  Password matched
                </div>
              )}
            </div>

            <button 
              className={`claim-btn ${
                passwordStrength === 'strong' && passwordsMatch 
                  ? 'claim-btn-active' 
                  : 'claim-btn-disabled'
              }`}
              onClick={handlePasswordSubmit}
              disabled={!(passwordStrength === 'strong' && passwordsMatch)}
            >
              Update Password
            </button>
          </div>
        </div>
      )} */}



















      {isLoader ? <Loader /> : ""}
    </div>
  );
};

export default ProfilePage;
