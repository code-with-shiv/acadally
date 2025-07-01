"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import dayjs from "dayjs"; // Make sure to install dayjs: npm install dayjs
import { RxCross2 } from "react-icons/rx";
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
}, []);
console.log("User Data:", userData);


  useEffect(() => {
  const fetchPlans = async () => {
    try {
      const response = await axiosInstance.get("/studentapis/get_plans"
      );
      // Handle your response here
      console.log("Plans:", response.data);
      setIsSubscriptionsData(response?.data?.data?.current_plan);
    } catch (error) {
      console.error("Error fetching plans:", error);
    }
  };

  fetchPlans();
}, []);

const formatDate = (timestamp) => {
  if (!timestamp) return "-";
  return dayjs.unix(timestamp).format("DD MMM YYYY");
};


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
        <h3>{isSubscriptionsData.title || "Current Plan"}</h3>
        <p className="renewal-label">Next renewal Date</p>
      </div>
      <div className="renewal-info">
        <p className="plan-price">
          ₹

          {/* {isSubscriptionsData.name === "quarterly"
            ? Math.round(4999 / 12) // Example: use available_plans for per month price if needed
            : isSubscriptionsData.per_month || "-"}
          {" "} / month */}

          {(() => {
        // Find the current plan in available_plans by name
        const currentPlan = isSubscriptionsData.available_plans?.find(
          (p) => p.name === isSubscriptionsData.name
        );
        if (
          currentPlan &&
          currentPlan.config &&
          currentPlan.config.discounted_price &&
          currentPlan.config.duration_months
        ) {
          return Math.round(
            currentPlan.config.discounted_price / currentPlan.config.duration_months
          );
        }
        return "-";
      })()}
      {" "} / month
        </p>
        <p className="renewal-date">
          {formatDate(isSubscriptionsData.charge_at)}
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
          className="responsive-img1"
        />
      </span>
      <span>
        {formatDate(isSubscriptionsData.current_start)} - {formatDate(isSubscriptionsData.current_end)}
      </span>
      {isSubscriptionsData?.name !== "yearly" && (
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
                <div className="cardimg">
                  <Image
                    src={B2cseeting}
                    alt={`B2cseeting Icon`}
                    width={30}
                    height={30}
                    className="responsive-img1"
                  />
                </div>

                <div className="download-rgt" >
                  <p>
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

            <div style={{ position: "relative", right: "50px" , display:'flex', alignItems:'center'}}>
              <Image src={b2cpopupHelp} alt="help" width={20} height={20} />
              <span style={{marginLeft:'5px' , fontWeight:'700', color:'#FF8A00'}}>Contact us</span>
            </div>
            <button className="close-btn" onClick={() => setUpgradePlanPopup(false)}>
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












      {isLoader ? <Loader /> : ""}
    </div>
  );
};

export default ProfilePage;
