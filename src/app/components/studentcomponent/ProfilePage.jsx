"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import dayjs from "dayjs";
import { RxCross2 } from "react-icons/rx";
import UpgradePlanPopup from "../../components/studentcomponent/modal/UpgradeSubscriptionPopup";
import backArrowImg from "../../../../public/images/studentimg/left.svg";
import highlightImg from "../../../../public/images/studentimg/highlight.svg";
import Studentlogout from "../../../../public/images/studentimg/Studentlogout.svg";
import rightArrowImg from "../../../../public/images/studentimg/right.svg";
import Help from "../../../../public/images/studentimg/help.svg";
import Bookmark from "../../../../public/images/studentimg/bookmark.svg";
import { useRouter } from "next/navigation";
import Loader from "../../components/studentcomponent/Loader";
import defaultProfileImage from "../../../../public/images/studentimg/userprofiledefault.svg";
import B2cseeting from "../../../../public/images/studentimg/b2cseeting_icon.svg";
import B2ccalander from "../../../../public/images/studentimg/b2cwhitecalander_icon.svg";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { BsBookmarkFill } from "react-icons/bs";
import axiosInstance from "../../auth";
import SubscriptionSuccessPopup from "../../components/studentcomponent/modal/SubscriptionSuccessPopup";
import { useUpgradeSubscription } from "../../components/studentcomponent/studentapi/useUpgradeSubscription";
import ErrorPopup from "../../components/studentcomponent/modal/ErrorPopup";
import { reportIssueApi } from "../../components/studentcomponent/studentapi/reportIssueApi";
import FlashcardApp from "../../components/studentcomponent/FlashcardApp";



import AcadallyProPopup from "../../components/studentcomponent/modal/AcadallyProPopup";
import { useVasSubscriptionPay } from "../../components/studentcomponent/studentapi/useVasSubscriptionPay";
import ResourceSuccessPopupVas from "../../components/studentcomponent/modal/ResourceSuccessVas";


const ProfilePage = ({ subjectData, studentId }) => {
  const router = useRouter();
  const [isLoader, setIsloader] = useState(false);
  const [showSignOutPopup, setshowSignOutPopup] = useState(false);
  const [showDownloadPopup, setShowDownloadPopup] = useState(false);
  const [currentDownloadIndex, setCurrentDownloadIndex] = useState(0);
  const [cardAnimation, setCardAnimation] = useState(""); // "slide-left" or "slide-right"
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [userData, setUserData] = useState(null);
  const [isSubscriptionsData, setIsSubscriptionsData] = useState([]);
  const [upgradePlanPopup, setUpgradePlanPopup] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("yearly");
  const [reCallUserData, setReCallUserData] = useState(0);
  const [upgradeSuccessfulPopup, setUpgradeSuccessfulPopup] = useState(false);
  const [planData, setPlanData] = useState(null);
  const [rFeedbackData, setRfeedbackData] = useState([]);
  const [showFlashcard, setShowFlashcard] = useState(false);
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoaderApi, setIsLoaderApi] = useState(false);

  
 const resourcesuccessPopupRef = useRef(null);
 const [resourceSuccessPopUp, setResourceSuccessPopUp] = useState(false);
  const [acadAllyProPopup, setAcadAllyProPopup] = useState(false);
const [showPlanPopup, setShowPlanPopup] = useState(false);
  
                            useEffect(() => {
                              function handleClickOutside(event) {
                                if (
                                  resourcesuccessPopupRef.current &&
                                  !resourcesuccessPopupRef.current.contains(event.target)
                                ) {
                                  setResourceSuccessPopUp(false);
                                }
                              }
                              if (resourceSuccessPopUp) {
                                document.addEventListener("mousedown", handleClickOutside);
                              }
                              return () => {
                                document.removeEventListener("mousedown", handleClickOutside);
                              };
                            }, [resourceSuccessPopUp]);
    
      const { handlePayNow: handleVasPayNow, isApiLoader: isVasApiLoader } =
          useVasSubscriptionPay({
            onSuccess: () => { 
              setAcadAllyProPopup(false);
              // setShowUpgradePopup(false);
              // Handle success (e.g., show a success popup, refresh user data, etc.)
              setReCallUserData((prev) => (prev === 1 ? 0 : 1));
              setShowFlashcard(false);
              setResourceSuccessPopUp(true);
              setShowPlanPopup(false);
              setTimeout(() => {
                
                setResourceSuccessPopUp(false);
              }, 1000);
            },
            onError: (msg, endpoint, param) => {
              // showApiError(endpoint, msg, param);
            },
          });

  const showApiError = (apiUrl, error, requestData = null) => {
    let msg = `API Error: ${apiUrl}`;
    if (error?.response?.data?.message) {
      msg += `\nMessage: ${error.response.data.message}`;
    } else if (error?.message) {
      msg += `\nMessage: ${error.message}`;
    } else if (error) {
      msg += `\nResponse: ${error}`;
    }
    if (requestData) {
      msg += `\nRequest Data: ${JSON.stringify(requestData)}`;
    }
    setErrorMessage(msg);
    setShowErrorPopup(true);
  };

  const handleReportIssue = async (errorMessage) => {
    setIsLoaderApi(true);
    try {
      await reportIssueApi({
        studentData: studentId,
        reportedQuestionId: "001",
        popupType: "001",
        reviewChapterName: "001",
        reviewTopicName: "001",
        reviewSubjectName: "001",
        description: errorMessage,
      });

      setShowErrorPopup(false);
      router.push("/student");
    } catch (error) {
      console.error("Error submitting the issue:", error);
    } finally {
      setIsLoaderApi(false);
    }
  };

  const { handlePayNowUpgrade, isApiLoaderUp } = useUpgradeSubscription({
    onSuccess: (plan) => {
      setPlanData(plan);
      setUpgradeSuccessfulPopup(true);
      setUpgradePlanPopup(false);
    },
    onError: (msg, endpoint, param = null) => {
      showApiError(endpoint, msg, param);
      console.error(endpoint, msg);
    },
    onUserUpdate: (user) => setReCallUserData((prev) => (prev === 1 ? 0 : 1)),
    getPlans: () => isSubscriptionsData?.available_plans || [],
    getCurrentSubscriptionId: () =>
      isSubscriptionsData.current_plan?.subscription_id,
    getUserData: () => userData,
    onClosePopup: () => setUpgradePlanPopup(false),
  });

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
    router.push(`/student/subscriptiondetails`);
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
        const storedData = localStorage.getItem("userData");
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

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const response = await axiosInstance.get("/studentapis/get_plans");

        setIsSubscriptionsData(response?.data?.data);
      } catch (error) {
        showApiError(`/studentapis/get_plans`, error);
        console.error("Error fetching plans:", error);
      }
    };

    fetchPlans();
  }, [reCallUserData]);

  useEffect(() => {
    const fetchStudentBookmarks = async () => {
      setIsloader(true);
      try {
        const response = await axiosInstance.get(
          "/studentapis/student_bookmarks"
        );
        setRfeedbackData(response?.data?.data?.lu_data || []);
      } catch (error) {
        console.error("Error fetching bookmarks:", error);
        // showApiError('/studentapis/student_bookmarks', error);
      } finally {
        setIsloader(false);
      }
    };
    // Fetch bookmarks on component mount
    fetchStudentBookmarks();
  }, []);

  const fetchStudentBookmarks = async () => {
    setIsloader(true);
    try {
      const response = await axiosInstance.get(
        "/studentapis/student_bookmarks"
      );
      setRfeedbackData(response?.data?.data?.lu_data || []);
      setShowFlashcard(true);
    } catch (error) {
      console.error("Error fetching bookmarks:", error);
      // showApiError('/studentapis/student_bookmarks', error);
    } finally {
      setIsloader(false);
    }
  };
  const formatDate = (timestamp) => {
    if (!timestamp) return "-";
    return dayjs.unix(timestamp).format("DD MMM YYYY");
  };

  function calculateRemainingAmount(
    currentStart,
    currentEnd,
    discounted_price
  ) {
    const now = Math.floor(Date.now() / 1000); // current time in seconds

    if (now >= currentEnd) {
      return 0;
    }
    if (now <= currentStart) {
      return discounted_price;
    }

    const totalSeconds = currentEnd - currentStart;
    const remainingSeconds = currentEnd - now;
    const remainingAmount =
      (remainingSeconds / totalSeconds) * discounted_price;

    return Math.round(remainingAmount);
  }
    const handleRaiseTicket = () => {
    // setIsLoader(true);
    router.push(`/student/raiseticket`);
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
                    {userData?.is_b2c == true
                      ? subjectData.data.badge_data.class_name
                          ?.split("-")[0]
                          .trim()
                      : subjectData.data.badge_data.class_name}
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
                  {userData?.is_valid_plan == true &&
                    userData?.free == false && (
                      <>
                        <div
                          className="subscription-plan-card"
                         onClick={() => {
  // Check if user has all three access types
  const hasAllAccess = userData?.plan_access?.chat_bot_access === true &&
                      userData?.plan_access?.video_access === true &&
                      userData?.plan_access?.unlimited_revision_access === true;
  
  // Show upgrade popup only if user doesn't have full access (removed plan_name check)
  if (!hasAllAccess) {
    setUpgradePlanPopup(true);
  }
}}
                            style={{
    cursor: (() => {
      const hasAllAccess = userData?.plan_access?.chat_bot_access === true &&
                          userData?.plan_access?.video_access === true &&
                          userData?.plan_access?.unlimited_revision_access === true;
      return !hasAllAccess ? "pointer" : "default";
    })()
  }}
                        >
                          <div>
                            <div className="plan-info">
                              <h3>Current Plan</h3>
                              <p className="renewal-label">
                                {userData?.cancel_at_cycle_end == false &&
                                userData?.subscription_id &&
                                userData?.status == "active"
                                  ? "Next renewal Date"
                                  : "Expires on"}
                              </p>
                            </div>
                            <div className="renewal-info">
                              {(() => {
                                // const planMap = {
                                //   yearly: {
                                //     label: "yearly",
                                //     multiplier: 12,
                                //     months: 12,
                                //   },
                                //   half_yearly: {
                                //     label: "half yearly",
                                //     multiplier: 6,
                                //     months: 6,
                                //   },
                                //   quarterly: {
                                //     label: "quarterly",
                                //     multiplier: 3,
                                //     months: 3,
                                //   },
                                //   monthly: {
                                //     label: "monthly",
                                //     multiplier: 1,
                                //     months: 1,
                                //   },
                                // };
                                // const plan = planMap[userData?.plan_name];
                                // if (!plan || !userData?.per_month) return "—";
                                // const total =
                                //   userData.per_month * plan.multiplier;
                                return (
                                  <p>
                                    {/* ₹{userData?.discounted_price} {plan.label}
                                     */}

                                     ₹{userData?.per_month} / month
                                  </p>
                                );
                              })()}
                              <p className="renewal-date">
                                {formatDate(
                                  dayjs
                                    .unix(userData?.current_end)
                                    .add(0, "day")
                                    .unix()
                                )}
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
                              {formatDate(userData?.current_start)} -{" "}
                              {formatDate(userData?.current_end)}
                            </span>
                            <span className="arrow-icon">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <polyline points="9 18 15 12 9 6"></polyline>
                              </svg>
                            </span>
                          </div>
                        </div>
                      </>
                    )}
                  <div
                    className="profile-download-btn"
                    style={{ marginBottom: "20px" }}
                    onClick={() => handleManageAccount()}
                  >
                    <div className="notification-icon">
                      <Image
                        src={B2cseeting}
                        alt={`B2cseeting Icon`}
                        width={30}
                        height={30}
                        className="profile-setting-icon"
                      />
                    </div>
                    <div className="download-rgt">
                      <p>Manage Account</p>
                      <FiChevronRight />
                    </div>
                  </div>
                </>
              )}

{userData?.is_b2c == false && (
<>
<div
                    className="profile-download-btn"
                    style={{ marginBottom: "20px" }}
                    onClick={() => setAcadAllyProPopup(true)}
                  >
                    <div className="notification-icon">
                      <Image
                        src={B2cseeting}
                        alt={`B2cseeting Icon`}
                        width={30}
                        height={30}
                        className="profile-setting-icon"
                      />
                    </div>
                    <div className="download-rgt">
                      <p>My Plan</p>
                      <FiChevronRight />
                    </div>
                  </div>
</>

)}
              {rFeedbackData.length > 0 && (
                <div
                  className="profile-download-btn"
                  onClick={fetchStudentBookmarks}
                  style={{ marginTop: "10px" }}
                >
                  <div className="notification-icon">
                    <Image
                      src={Bookmark}
                      alt={`Bookmark Icon`}
                      width={30}
                      height={30}
                      className="profile-setting-icon"
                    />
                  </div>
                  <div className="download-rgt">
                    <p style={{ margin: 0 }}>Bookmarks</p>
                    <FiChevronRight />
                  </div>
                </div>
              )}


              <div
                className="mobileOnlyhelp"
                onClick={handleRaiseTicket}
                style={{ marginTop: "20px" }}
              >
                <div className="notification-icon">
                  <Image
                    src={Help}
                    alt={`Help Icon`}
                    width={30}
                    height={30}
                    className="profile-setting-icon"
                  />
                </div>
                <div className="download-rgt">
                  <p>Feedback</p>
                  <FiChevronRight />
                </div>
              </div>
            </div>

            {/* Badge Cards Section */}
            <div className="achievements-badge-container">

              <h4 className="achievements-heading">Badges</h4>

              <div className="achievements-badge-card">
                {subjectData.data.badge_data.type_of_bages.map(
                  (badge, index) => (
                    <div
                      key={index}
                      className={`profile-badge-item ${
                        badge.collected > 0 ? "" : ""
                      }`}
                      style={{
                        border: `1px solid ${borderColors[index]}`,
                        background: `linear-gradient(135deg, ${borderColors[index]}15, ${borderColors[index]}10)`,
                      }}
                      onClick={() => {
                        handleBadgeClick(badge.badge_type);
                      }}
                    >
                      <div className="profile-badge-details">
                        <Image
                          src={badge.icon}
                          alt={badge.name}
                          width={50}
                          height={50}
                        />
                        <div className="profile-badge-text">
                          <h5 className="profile-badge-title">{badge.name}</h5>
                          <p className="profile-badge-description">
                            {badge.text}
                          </p>
                        </div>
                      </div>
                      {badge.collected > -1 && (
                        <div
                          className="profile-badge-collection"
                          style={{ cursor: "pointer" }}
                          // onClick={() => {
                          //   handleBadgeClick(badge.badge_type);
                          // }}
                        >
                          {badge.collected} Collected{" "}
                          <Image
                            src={rightArrowImg}
                            alt="Arrow"
                            className="profile-right-arrow"
                          />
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

      {upgradeSuccessfulPopup && planData && (
        <SubscriptionSuccessPopup
          open={upgradeSuccessfulPopup}
          onClose={() => setUpgradeSuccessfulPopup(false)}
          plan={planData}
          type="upgrade"
        />
      )}

      {showErrorPopup && (
        <ErrorPopup
          message={errorMessage}
          onClose={() => setShowErrorPopup(false)}
          onReportIssue={handleReportIssue}
          loading={isLoaderApi}
        />
      )}

      {showDownloadPopup && (
        <div className="popup-overlay">
          {/* Left Arrow */}
          <button onClick={handlePrevDownload} className="flashCardLeftBtn">
            <FiChevronLeft />
          </button>

          {/* Popup Box */}
          <div
            className={`flashcard-popup-box  flashcard-animate ${
              cardAnimation || "active"
            }`}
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
                <span
                  className={`bookmark-circle ${isBookmarked ? "active" : ""}`}
                  onClick={() => setIsBookmarked((prev) => !prev)}
                >
                  <BsBookmarkFill />
                </span>
              </div>
            </div>
          </div>

          <button onClick={handleNextDownload} className="flashCardRightBtn">
            <FiChevronRight />
          </button>
        </div>
      )}

      {upgradePlanPopup && (
        <UpgradePlanPopup
          open={upgradePlanPopup}
          onClose={() => setUpgradePlanPopup(false)}
          plansData={isSubscriptionsData}
          selectedPlan={selectedPlan}
          onSelectPlan={handlePlanSelect}
          // onPayNow={handlePayNow}
          onPayNow={(new_plan_id,appliedCoupon,amount) =>
            handlePayNowUpgrade(new_plan_id,appliedCoupon, amount)
          }
          formatDate={formatDate}
          calculateRemainingAmount={calculateRemainingAmount}
        />
      )}

      <FlashcardApp
        isOpen={showFlashcard}
        onClose={() => {
          setShowFlashcard(false);
        }}
        rFeedbackData={rFeedbackData}
        setIsLoader={setIsloader}
        hideStartTest={true}
      />




<ResourceSuccessPopupVas
          isOpen={resourceSuccessPopUp}
  onClose={() => setResourceSuccessPopUp(false)}
        />


        <AcadallyProPopup
                open={acadAllyProPopup}
                onClose={() => setAcadAllyProPopup(false)}
                setShowPlanPopup={setShowPlanPopup}
                handleVasPayNow={handleVasPayNow}
                isVasApiLoader={isVasApiLoader}
        />


      {isLoader || isApiLoaderUp || isVasApiLoader ? <Loader /> : ""}
      
    </div>
  );
};

export default ProfilePage;
