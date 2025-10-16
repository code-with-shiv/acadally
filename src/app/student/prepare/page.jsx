"use client";
import React, { useEffect, useRef, useState } from "react";
import Sidebar from "../../components/studentcomponent/Sidebar";
import "../../../../public/style/student.css";
import axiosInstance from "../../auth";
import Gem from "../../../../public/images/studentimg/Gems.svg";
import CoinFrame from "../../../../public/images/studentimg/CoinFrame.svg";
import Image from "next/image";
import Prepare from "../../components/studentcomponent/Prepare";
import Loader from "../../components/studentcomponent/Loader";
import BuyGems from "../../components/studentcomponent/modal/BuyGems";

// import AcadallyProPopup from "../../components/studentcomponent/modal/AcadallyProPopup";
import ShowPlanPopupVas from "../../components/studentcomponent/modal/ShowPlanPopupVas";
// import { getStudentAllyIcon } from '../../components/studentcomponent/studentapi/studentapis';
// import ChatBotOpen from "../../components/studentcomponent/modal/ChatBotOpen";
// import ChatBotScreen from "../../components/studentcomponent/modal/ChatBotScreen";
// import ResourceSuccessPopupVas from "../../components/studentcomponent/modal/ResourceSuccessVas";
// import { useVasSubscriptionPay } from "../../components/studentcomponent/studentapi/useVasSubscriptionPay";




import SubscriptionPopup from "../../components/studentcomponent/modal/SubscriptionPopup";
import SubscriptionSuccessPopup from "../../components/studentcomponent/modal/SubscriptionSuccessPopup";
import ChatBotOpen from "../../components/studentcomponent/modal/ChatBotOpen";
import ChatBotScreen from "../../components/studentcomponent/modal/ChatBotScreen";
import { getStudentAllyIcon } from '../../components/studentcomponent/studentapi/studentapis';
import AcadallyProPopup from "../../components/studentcomponent/modal/AcadallyProPopup";
import { useVasSubscriptionPay } from "../../components/studentcomponent/studentapi/useVasSubscriptionPay";
import ResourceSuccessPopupVas from "../../components/studentcomponent/modal/ResourceSuccessVas";
import UpgradePlanPopup from "../../components/studentcomponent/modal/UpgradeSubscriptionPopup";
import { useUpgradeSubscription } from "../../components/studentcomponent/studentapi/useUpgradeSubscription";
import { useSubscriptionPayment } from "../../components/studentcomponent/studentapi/useSubscriptionPayment";
import moengage from "@moengage/web-sdk";

export default function StudentWeb() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [increase, setIncrease] = useState(false);
  const [decrease, setDecrease] = useState(false);
  const [isloader, setIsloader] = useState(false);
  const [activeTab, setActiveTab] = useState("prepare");
  const [coin, setCoin] = useState(false);
  const [gems, setGems] = useState(false);
  const [increaseGems, setIncreaseGems] = useState(false);
  const [decreaseGems, setDecreaseGems] = useState(false);
  const [shouldFetchBalance, setShouldFetchBalance] = useState(false);
  const [balanceData, setBalanceData] = useState(null);
  const [balanceLoading, setBalanceLoading] = useState(false);
  const [balanceError, setBalanceError] = useState(null);
  const [reCallCoins, setReCallCoins] = useState(1);
  const [isLoader, setIsLoader] = useState(false);
  const [isPopupOpenBuy, setIsPopupOpenBuy] = useState(false);
  const [buyMoreGems, setBuyMoreGems] = useState(0);
  const [buyStatus, setBuyStatus] = useState(true);
  const [remainingCoinsStatus, setRemainingCoinsStatus] = useState(0);
  const [balanceDataFetch, setBalanceDataFetch] = useState(0);
  const [gemCount, setGemCount] = useState(1);
  const [callBuyHome, setCallBuyHome] = useState(false);
  const [userName, setUserName] = useState("");
  const [key, setKey] = useState(0);
  const [chapterStatus, setChapterStatus] = useState(0);
  const [subjectData, setSubjectData] = useState(null);
  const [subjectLoading, setSubjectLoading] = useState(true);
  const [subjectError, setSubjectError] = useState(null);
  const [studentId, setStudentid] = useState(0);
  const [recallUserApi, setRecallUserApi] = useState(0);
  const [notifications, setNotifications] = useState([]);
   
    // const [aiOpen, setAiOpen] = useState(false);
    //       const [showUpgardePopup, setShowUpgradePopup] = useState(false);
    //       const [acadAllyProPopup, setAcadAllyProPopup] = useState(false);
    //  const [showPlanPopup, setShowPlanPopup] = useState(false);
    //  const [resourceSuccessPopUp, setResourceSuccessPopUp] = useState(false);
    //   const [allyIconUpdateTrigger, setAllyIconUpdateTrigger] = useState(0);
    //   const [userData, setUserData] = useState(null);
    //     const resourcesuccessPopupRef = useRef(null);
    //     const [reCallUserData, setReCallUserData] = useState(0);
    //       const [chatIconUrl, setChatIconUrl] = useState(null);
    
    
          
                    const [aiOpen, setAiOpen] = useState(false);
                    
                    const [isSubscriptionsData, setIsSubscriptionsData] = useState([]);
                    const [isSubscriptionsPopup, setIsSubscriptionsPopup] = useState(false);
                    const [isSubscriptionEndedPopUp, setIsSubscriptionEndedPopUp] =
                        useState(false);
                        const [planData, setPlanData] = useState(null);
                        const [subscribeSuccessfulPopup, setSubscribeSuccessfulPopup] =
                            useState(false);
                    const [upgradePlanPopup, setUpgradePlanPopup] = useState(false);
                          const [showUpgardePopup, setShowUpgradePopup] = useState(false);
                          const [upgradeSuccessfulPopup, setUpgradeSuccessfulPopup] = useState(false);
                          const [acadAllyProPopup, setAcadAllyProPopup] = useState(false);
                     const [showPlanPopup, setShowPlanPopup] = useState(false);
                     const [resourceSuccessPopUp, setResourceSuccessPopUp] = useState(false);
                      const [allyIconUpdateTrigger, setAllyIconUpdateTrigger] = useState(0);
                      const [userData, setUserData] = useState(null);
                        const resourcesuccessPopupRef = useRef(null);
                        const [reCallUserData, setReCallUserData] = useState(0);
                          const [chatIconUrl, setChatIconUrl] = useState(null);
                    
                    
                          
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
                            
                              const { handlePayNowUpgrade, isApiLoaderUp } = useUpgradeSubscription({
                                onSuccess: (plan) => {
                                  setReCallUserData((prev) => (prev === 1 ? 0 : 1));
                                  setPlanData(plan);
                                  setUpgradeSuccessfulPopup(true);
                                  setUpgradePlanPopup(false);
                                },
                                onError: (msg, endpoint, param = null) => {
                                  // showApiError(endpoint, msg, param);
                                  console.error(endpoint, msg);
                                },
                                onUserUpdate: (user) => setReCallUserData((prev) => (prev === 1 ? 0 : 1)),
                                getPlans: () => isSubscriptionsData?.data?.available_plans || [],
                                getCurrentSubscriptionId: () =>
                                  isSubscriptionsData?.data?.current_plan?.subscription_id,
                                getUserData: () => userData,
                                onClosePopup: () => setUpgradePlanPopup(false),
                              });
            
                    
                      const { handlePayNow, isApiLoader } = useSubscriptionPayment({
                        onSuccess: (plan) => {
                          
                          setPlanData(plan);
                          setReCallUserData((prev) => (prev === 1 ? 0 : 1));
                          setSubscribeSuccessfulPopup(true);
                          setIsSubscriptionsPopup(false);
                          moengage.track_event("subscription_successful", {
                            user_id: userData?.student_id || "",
                            platform: "Web",
                          });
                        },
                        onError: (msg, endpoint, param = null) => {
                          // showApiError(endpoint, msg, param);
                          console.error(endpoint, msg);
                        },
                        onUserUpdate: (user) => {
                          setReCallUserData((prev) => (prev === 1 ? 0 : 1));
                        },
                        getPlans: () => isSubscriptionsData?.data?.available_plans || [],
                      });

                        const fetchAllyIcon = async () => {
                          try {
                            const iconData = await getStudentAllyIcon();
                            console.log("Current ally icon:", iconData);
                             
                            if (iconData?.status?.toLowerCase() === 'success' && iconData?.data) {
                              setChatIconUrl(iconData.data); // Set the URL from the data field
                            }
                        
                            
                          } catch (error) {
                            console.error("Failed to fetch ally icon:", error);
                          }
                        };
                        
                        
                        useEffect(() => {
                            fetchAllyIcon();
                        }, [allyIconUpdateTrigger]); // Runs when userData changes
                        
                    
                        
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
  

                          useEffect(() => {
    const fetchPlans = async () => {
      try {
        const response = await axiosInstance.get("/studentapis/get_plans");

        setIsSubscriptionsData(response.data);
      } catch (error) {
        // showApiError(`/studentapis/get_plans`, error);
        console.error("Error fetching plans:", error);
      }
    };

    fetchPlans();
  }, [reCallUserData]);


          const { handlePayNow: handleVasPayNow, isApiLoader: isVasApiLoader } =
              useVasSubscriptionPay({
                onSuccess: () => { 
                  setAcadAllyProPopup(false);
                  setShowUpgradePopup(false);
                  // Handle success (e.g., show a success popup, refresh user data, etc.)
                  setReCallUserData((prev) => (prev === 1 ? 0 : 1));
                  setShowFlashcard(false);
                  setResourceSuccessPopUp(true);
                  setShowPlanPopup(false);
                  setTimeout(() => {
                    // setRecallResource((prev) => (prev === 1 ? 0 : 1));
                    setResourceSuccessPopUp(false);
                  }, 1000);
                },
                onError: (msg, endpoint, param) => {
                  // showApiError(endpoint, msg, param);
                },
              });
    
        
        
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
        
    
    useEffect(() => {
        const getUserData = () => {
          // setIsloader(true);
          try {
            const storedData = localStorage.getItem("userData");
            // if (storedData) {
            //   const parsedData = JSON.parse(storedData);
    
            // --- STATIC TESTING BLOCK START ---
            // Simulate trial started 0 days ago (shows 14 Days Left)
            // parsedData.start_on = Math.floor(Date.now() / 1000);
    
            // Simulate trial started 13 days ago (shows 1 Day Left)
            // parsedData.start_on = Math.floor(Date.now() / 1000) - (13 * 24 * 60 * 60);
    
            // Simulate trial started 13 days and 23 hours ago (shows countdown)
            // parsedData.start_on = Math.floor(Date.now() / 1000) - (13 * 24 * 60 * 60) - (23 * 60 * 60);
    
            // Simulate trial expired (shows Trial Expired)
            // parsedData.start_on = Math.floor(Date.now() / 1000) - (14 * 24 * 60 * 60) - 1;
            // --- STATIC TESTING BLOCK END ---
            if (storedData) {
              const parsedData = JSON.parse(storedData);
              setUserData(parsedData);
            } else {
              setUserData([]); // fallback to empty object
            }
          } catch (error) {
            setUserData([]);
            console.error("Error loading user data:", error);
          } finally {
            // setIsloader(false);
          }
        };
    
        getUserData();
      }, [reCallUserData]);
  
  


  //     const [aiOpen, setAiOpen] = useState(false);
      

  //     const [allyIconUpdateTrigger, setAllyIconUpdateTrigger] = useState(0);
  //   const [chatIconUrl, setChatIconUrl] = useState(null);
  // const fetchAllyIcon = async () => {
  //   try {
  //     const iconData = await getStudentAllyIcon();
  //     console.log("Current ally icon:", iconData);
       
  //     if (iconData?.status?.toLowerCase() === 'success' && iconData?.data) {
  //       setChatIconUrl(iconData.data); // Set the URL from the data field
  //     }
  
      
  //   } catch (error) {
  //     console.error("Failed to fetch ally icon:", error);
  //   }
  // };
  
  
  // useEffect(() => {
  //     fetchAllyIcon();
  // }, [allyIconUpdateTrigger]); // Runs when userData changes
  

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const response = await axiosInstance.get(
          "/studentapis/fetch_user_detail"
        );
        if (response?.data?.status?.toLowerCase() == "success") {
          localStorage.setItem("userData", JSON.stringify(response.data.data));
          setUserData(response.data.data);
        }
      } catch (err) {
        console.error("Error fetching user details:", err);
      }
    };

    fetchUserDetails();
  }, []);

  useEffect(() => {
    setIsloader(true);
    const fetchNotifications = async () => {
      try {
        const response = await axiosInstance.get(
          "/studentapis/read_notification"
        );
        if (response?.data?.status?.toLowerCase() == "success") {
          setNotifications(response.data);
        }
      } catch (error) {
        console.error("Error fetching notifications:", error);
      } finally {
        setIsloader(false);
      }
    };

    fetchNotifications();
  }, []);

  // Function to toggle the sidebar
  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  useEffect(() => {
    // Function to fetch balance data
    const fetchBalance = async () => {
      setBalanceLoading(true); // Start loading
      setBalanceError(null); // Reset error
      try {
        const response = await axiosInstance.get(`studentapis/get_balance`);
        setBalanceData(response.data); // Update with API data
      } catch (error) {
        setBalanceError(error); // Capture error
      } finally {
        setBalanceLoading(false); // Stop loading
      }
    };
    fetchBalance(); // Call the API when the component mounts
  }, [shouldFetchBalance]);

  const handleBuyGem = async () => {
    const fetchBalance = async () => {
      try {
        const response = await axiosInstance.get(`studentapis/get_balance`);
        if (response?.data?.status?.toLowerCase() == "success") {
          setBalanceDataFetch(response.data.data.cur_coins); // Update with API data
          return response.data.data.cur_coins; // Return the current coins
        }
        return 0; // Default to 0 if status is not success
      } catch (error) {
        console.error("Error fetching balance:", error);
        return 0; // Return 0 on error
      }
    };

    const fetchcoins = await fetchBalance(); // Await the balance fetch
    let show_msg = true;
    if (fetchcoins >= 50) {
      show_msg = true;
    } else {
      show_msg = false;
    }
    setBuyStatus(show_msg);
    const calculateMoreGems = (gemCost, studentBalance) => {
      const remainingCoins = Math.abs(gemCost * 1 - studentBalance);
      setRemainingCoinsStatus(remainingCoins);
      let moreGems = 0;

      if (remainingCoins >= gemCost) {
        moreGems = Math.floor(remainingCoins / gemCost);
      }
      return moreGems;
    };

    // Example usage:
    const gemCost = 50; // Cost of 1 gem in coins
    const studentBalance = fetchcoins; // Example student balance
    const moreGems = calculateMoreGems(gemCost, studentBalance);
    setBuyMoreGems(moreGems);
    // Show the popup after fetching the balance
    setIsPopupOpenBuy(true);
  };

  const handleGemChange = (increment) => {
    if (gemCount + increment >= 1) {
      let totalCount = gemCount + increment;
      setGemCount(gemCount + increment);
      let show_msg = true;
      let count_val = (gemCount + increment) * 50;
      if (balanceDataFetch >= count_val) {
        show_msg = true;
      } else {
        show_msg = false;
      }
      setBuyStatus(show_msg);
      const calculateMoreGems = (gemCost, studentBalance, totalCount) => {
        const remainingCoins = Math.abs(gemCost * totalCount - studentBalance);
        setRemainingCoinsStatus(remainingCoins);
        let moreGems = 0;
        if (remainingCoins >= gemCost) {
          moreGems = Math.floor(remainingCoins / gemCost);
        }
        return moreGems;
      };
      // Example usage:
      const gemCost = 50; // Cost of 1 gem in coins
      const studentBalance = balanceDataFetch; // Example student balance
      const moreGems = calculateMoreGems(gemCost, studentBalance, totalCount);
      setBuyMoreGems(moreGems);
    }
  };

  const handleBuyGemsFromCoins = async () => {
    setIsLoader(true);
    try {
      const response = await axiosInstance.get(
        `/studentapis/convert_coin_to_gems?gem_count=${gemCount}`
      );
      setIsPopupOpenBuy(false);
      setCoin(true);
      setGems(true);
      setDecrease(gemCount * 50);
      setIncreaseGems(gemCount);
      setIncrease(false);
      setReCallCoins((prevCoin) => (prevCoin === 1 ? 0 : 1));
      return response.data;
    } catch (error) {
      setIsPopupOpenBuy(false);
      console.error(
        "Error converting coins to gems:",
        error.response ? error.response.data : error.message
      );
      throw error;
    } finally {
      setIsLoader(false);
      setIsPopupOpenBuy(false);
      setCallBuyHome(false);
      setGemCount(1);
    }
  };

  useEffect(() => {
    const fetchBadgeProfile = async () => {
      try {
        setSubjectLoading(true);
        const response = await axiosInstance.get("studentapis/badge_profile");
        if (response.status == 200) {
          setSubjectData(response.data);
        }
      } catch (error) {
        setSubjectError(error.message || "Something went wrong");
      } finally {
        setSubjectLoading(false);
      }
    };

    fetchBadgeProfile();
  }, []); // Empty dependency array ensures this runs once on mount

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains("popup-overlay")) {
      setIsPopupOpenBuy(false);
      setCallBuyHome(false);
      setGemCount(1);
    }
  };
  return (
    <div className="student_container">
      <Sidebar
        keyvalue={balanceData?.data?.cur_coins}
        isCollapsed={isSidebarCollapsed}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        toggleSidebar={toggleSidebar}
        balanceData={balanceData}
        coinStatus={coin}
        gemStatus={gems}
        increaseValue={increase}
        decreaseValue={decrease}
        increaseGemsValue={increaseGems}
        decreaseGemsValue={decreaseGems}
        setCoin={setCoin}
        setGems={setGems}
        setDecreaseValue={setDecrease}
        setIncreaseGemsValue={setIncreaseGems}
        reCallCoins={reCallCoins}
        setReCallCoins={setReCallCoins}
        setShouldFetchBalance={setShouldFetchBalance}
        shouldFetchBalance={shouldFetchBalance}
        setIsLoader={setIsLoader}
        setIsPopupOpenBuy={setIsPopupOpenBuy}
        handleBuyGem={handleBuyGem}
        setKey={setKey}
        setUserName={setUserName}
        setChapterStatus={setChapterStatus}
        recallUserApi={recallUserApi}
        setStudentid={setStudentid}
      />

      <div
        className={`main-right-container ${
          isSidebarCollapsed ? "collapsed" : ""
        }`}
      >
        <Prepare />
        <ChatBotOpen
          aiOpen={aiOpen}
          onClick={() => setAiOpen(true)}
          // title="Chat with AI Assistant"
          ariaLabel="Toggle AI chat"
          chatIconUrl={chatIconUrl}
        />

        <ChatBotScreen isOpen={aiOpen} onToggle={() => setAiOpen(!aiOpen)} chatIconUrl={chatIconUrl} onAllyIconUpdate={() => setAllyIconUpdateTrigger(prev => prev + 1)} setAcadAllyProPopup ={setAcadAllyProPopup} userData={userData} 
          setIsSubscriptionsPopup={setIsSubscriptionsPopup} 
        setUpgradePlanPopup={setUpgradePlanPopup}
          />

      </div>

      {/* {isPopupOpenBuy && (
        <div className="popup-overlay" onClick={handleOverlayClick}>
          <div className="popup-box">
            <div className="popup-header buygem">
              <h2>Cost of a Gem</h2>
              <div className="gem-cost-section">
                <span className="gem-info">
                  <Image src={Gem} alt="Gem" width={35} height={35} />
                  <span className="text">1 gem</span>
                </span>
                <span className="equals">=</span>
                <span className="coin-info">
                  <Image src={CoinFrame} alt="Coins" width={50} height={50} />
                  <span className="text">50 coins</span>
                </span>
              </div>
            </div>
            <div className="popup-body" style={{ margin: "20px 0px" }}>
              <div className="gem-purchase-section">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "20px",
                    paddingBottom: "20px",
                    borderBottom: "1px solid #EDEDED",
                  }}
                >
                  <label
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                      fontSize: "18px",
                      fontWeight: "800",
                      color: "#5E5E5E",
                    }}
                  >
                    <Image src={Gem} alt="Gems" width={30} height={30} />
                    Buy gem(s)
                  </label>
                  <div className="gem-counter">
                    <button onClick={() => handleGemChange(-1)}>-</button>
                    <span>{gemCount}</span>
                    <button onClick={() => handleGemChange(1)}>+</button>
                  </div>
                </div>
                {buyStatus ? (
                  <>
                    <p
                      style={{
                        color: "#383838",
                        fontSize: "13px",
                        fontWeight: "700",
                        marginBottom: "10px",
                      }}
                    >
                      The cost of these {gemCount} gems equals {gemCount * 50}{" "}
                      discovery points.
                    </p>
                    <p style={{ color: "#949494", fontSize: "14px" }}>
                      You can buy {buyMoreGems} more gem(s) with the remaining
                      discovery coins.
                    </p>
                  </>
                ) : (
                  <>
                    <p
                      style={{
                        color: "#FD6845",
                        fontSize: "13px",
                        fontWeight: "700",
                        marginBottom: "10px",
                      }}
                    >
                      Not enough discovery coins available.
                    </p>
                    <p style={{ color: "#FD6845", fontSize: "14px" }}>
                      You need {remainingCoinsStatus} more discovery coins to
                      buy {gemCount} gem.
                    </p>
                  </>
                )}
              </div>
              <div className="quick-purchase-buttons">
                {[5, 10, 20, 25].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => {
                      setGemCount(amount);
                      handleGemChange(amount);
                    }}
                  >
                    <Image src={Gem} alt="Gems" width={20} height={20} />+
                    {amount}
                  </button>
                ))}
              </div>
            </div>
            <div className="popup-footer">
              <button
                className="understood-btn"
                disabled={!buyStatus}
                onClick={handleBuyGemsFromCoins}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      )} */}

<BuyGems
  isOpen={isPopupOpenBuy}
  handleOverlayClick={handleOverlayClick}
  gemCount={gemCount}
  handleGemChange={handleGemChange}
  buyStatus={buyStatus}
  buyMoreGems={buyMoreGems}
  remainingCoinsStatus={remainingCoinsStatus}
  setGemCount={setGemCount}
  handleBuyGemsFromCoins={handleBuyGemsFromCoins}
/>



    {/* <ChatBotOpen
        aiOpen={aiOpen}
        onClick={() => setAiOpen(true)}
        // title="Chat with AI Assistant"
        ariaLabel="Toggle AI chat"
        chatIconUrl={chatIconUrl}
      />

      <ChatBotScreen isOpen={aiOpen} onToggle={() => setAiOpen(!aiOpen)} chatIconUrl={chatIconUrl} onAllyIconUpdate={() => setAllyIconUpdateTrigger(prev => prev + 1)} setAcadAllyProPopup ={setAcadAllyProPopup} userData={userData} 
        setIsSubscriptionsPopup={setIsSubscriptionsPopup} 
      setUpgradePlanPopup={setUpgradePlanPopup}
        /> */}

  <AcadallyProPopup
          open={acadAllyProPopup}
          onClose={() => setAcadAllyProPopup(false)}
          setShowPlanPopup={setShowPlanPopup}
          handleVasPayNow={handleVasPayNow}
          isVasApiLoader={isVasApiLoader}
        />

        <ResourceSuccessPopupVas
                  isOpen={resourceSuccessPopUp}
          onClose={() => setResourceSuccessPopUp(false)}
                />



      {isSubscriptionsPopup && (
  <SubscriptionPopup
    // open={isSubscriptionsPopup}
    // onClose={() => setIsSubscriptionsPopup(false)}
    // plansData={isSubscriptionsData.data}
    // onPayNow={(planId) => {
    //   console.log('Received planId in HomeAssignedChapter:', planId);
    //   console.log('Type of planId:', typeof planId);
    //   handlePayNow(planId);
    // }}
    open={isSubscriptionsPopup}
    onClose={() => setIsSubscriptionsPopup(false)}
    plansData={isSubscriptionsData.data}
    onPayNow={(planId,appliedCoupon,amount) => {
      console.log('Received planId in HomeAssignedChapter:', planId);
      console.log('Type of planId:', typeof planId);
      handlePayNow(planId,appliedCoupon,amount);
    }}
  />
)}



      {subscribeSuccessfulPopup && planData && (
        <SubscriptionSuccessPopup
          open={subscribeSuccessfulPopup}
          onClose={() => setSubscribeSuccessfulPopup(false)}
          plan={planData} // pass the plan object for the bought plan
          type="buy"
        />
      )}


{upgradePlanPopup && (
        <UpgradePlanPopup
          open={upgradePlanPopup}
          onClose={() => setUpgradePlanPopup(false)}
          plansData={isSubscriptionsData.data}
          // selectedPlan={selectedPlan}
          // onSelectPlan={handlePlanSelect}
          // onPayNow={handlePayNow}
          onPayNow={(new_plan_id,appliedCoupon,amount) =>
            handlePayNowUpgrade(new_plan_id,appliedCoupon, amount)
          }
          formatDate={formatDate}
          calculateRemainingAmount={calculateRemainingAmount}
        />
      )}

{upgradeSuccessfulPopup && planData && (
        <SubscriptionSuccessPopup
          open={upgradeSuccessfulPopup}
          onClose={() => setUpgradeSuccessfulPopup(false)}
          plan={planData}
          type="upgrade"
        />
      )} 
      
      {/* {isloader ? <Loader /> : ""} */}
      {isLoader || isApiLoader || isVasApiLoader || isApiLoaderUp? <Loader /> : ""}
    </div>
  );
}
