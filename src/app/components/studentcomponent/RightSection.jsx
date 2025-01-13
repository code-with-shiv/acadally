"use client";
// import '../../../../public/style/student.css';
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Coin from "../../../../public/images/studentimg/Coin.svg";
import Gems from "../../../../public/images/studentimg/Gems.svg";
import MathIcon from "../../../../public/images/studentimg/math.svg";
import ScienceIcon from "../../../../public/images/studentimg/science.svg";
import MtCoins from "../../../../public/images/studentimg/mtcoin.svg";
import MtGems from "../../../../public/images/studentimg/mtgem.svg";
import New from "../../../../public/images/studentimg/New.svg";
import axios from "axios";
import axiosInstance from "../../auth";

import Gem from "../../../../public/images/studentimg/Gems.svg";
import CoinFrame from "../../../../public/images/studentimg/CoinFrame.svg";

import info from "../../../../public/images/studentimg/info.svg";

const RightSection = ({
  activeTab,
  balanceData,
  subjectData,
  setCourseId,
  coinStatus,
  gemStatus,
  increaseValue,
  decreaseValue,
  courseIdActive,
  increaseGemsValue,
  decreaseGemsValue,
  setCoin,
  setGems,
  setDecreaseValue,
  setIncreaseGemsValue,
  reCallCoins,
  setReCallCoins,
  setShouldFetchBalance,
  shouldFetchBalance,
  setReCallCard,
  setIsLoader,
  callBuyHome,
  setCallBuyHome,
  chapterStatus,
  setIsPopupOpenBuy,
  handleBuyGem,
  setInfoCoin,
  setInfoGems
}) => {
  const [activeCourseId, setActiveCourseId] = useState(null);
  const [fetchedCourseIds, setFetchedCourseIds] = useState(new Set());
  const [curGems, setCurGems] = useState(null);
  const [curCoins, setCurCoins] = useState(null); // Initially set to null
  const [increase, setIncrease] = useState(false); // State to control the increment
  const [decrease, setDecrease] = useState(false);
  const [increaseGems, setIncreaseGems] = useState(false); // State to control the increment for gems
  const [decreaseGems, setDecreaseGems] = useState(false); // State to control the decrement for gems
  // const [isPopupOpenBuy, setIsPopupOpenBuy] = useState(false);
  const [gemCount, setGemCount] = useState(1);
  const [initialCoin, setinitialCoin] = useState(0);
  const [initialGems, setinitialGems] = useState(0);
  const [buyMoreGems, setBuyMoreGems] = useState(0);
  const [buyStatus, setBuyStatus] = useState(true);
  const [remainingCoinsStatus, setRemainingCoinsStatus] = useState(0);
  const [balanceDataFetch, setBalanceDataFetch] = useState(0);
  // const [balanceLoading, setBalanceLoading] = useState(false);
  // const [balanceError, setBalanceError] = useState(null);
  console.log("aaa", increaseValue);

  const gemCost = 50; // Define the cost of one gem
  const handleClosePopup = () => {
    setIsPopupOpenBuy(false);
  };
  console.log("increaseGemsValue", increaseGemsValue);
  console.log("decreaseGemsValue", decreaseGemsValue);

  // const handleBuyGem = () =>{

  //   const fetchBalance = async () => {
  //     // setBalanceLoading(true); // Start loading
  //     // setBalanceError(null); // Reset error
  //     try {
  //       const response = await axiosInstance.get(`studentapis/get_balance`);
  //       console.log('testdata',response.data.status);
  //       // response.data.data.cur_coins
  //       if( response.data.status == 'Success' ){
  //         setBalanceDataFetch(response.data.data.cur_coins); // Update with API data

  //       }
  //      return response.data.data.cur_coins;
  //     } catch (error) {
  //       // setBalanceError(error); // Capture error
  //       return 0;
  //     } finally {
  //       // setBalanceLoading(false); // Stop loading
  //     }
  //   };

  //   const fetchcoins = await fetchBalance(); // Call the API when the component mounts

  //   setIsPopupOpenBuy(true);
  // }

  // const handleGemChange = (increment) => {
  //   if (gemCount + increment >= 1) {
  //     let totalCount =gemCount + increment;
  //       setGemCount(gemCount + increment);

  //   console.log('balanceDataFetchcount',balanceDataFetch); // Update with API data

  //   let show_msg = true;
  //   let count_val = (gemCount + increment) * 50;
  //   if (balanceDataFetch >= count_val) {
  //     show_msg = true;
  //   } else {
  //     show_msg = false;
  //   }
  //   setBuyStatus(show_msg);
  //   console.log('show_msgincre',show_msg);

  //               const calculateMoreGems = (gemCost, studentBalance,totalCount) => {
  //                 const remainingCoins = Math.abs((gemCost * totalCount) - studentBalance);
  //                 setRemainingCoinsStatus(remainingCoins);
  //                 let moreGems = 0;

  //                 if (remainingCoins >= gemCost) {
  //                   moreGems = Math.floor(remainingCoins / gemCost);
  //                 }

  //                 return moreGems;
  //               };

  //               // Example usage:
  //               const gemCost = 50; // Cost of 1 gem in coins
  //               const studentBalance = balanceDataFetch; // Example student balance

  //               const moreGems = calculateMoreGems(gemCost, studentBalance,totalCount);
  //               console.log('moreGems',moreGems);

  //               setBuyMoreGems(moreGems);
  //             console.log('show_msg',show_msg);
  //             }

  // };

  // const handleBuyGem = async () => {
  //   const fetchBalance = async () => {
  //     try {
  //       const response = await axiosInstance.get(`studentapis/get_balance`);
  //       console.log('testdata', response.data.status);
  //       if (response.data.status === 'Success') {
  //         setBalanceDataFetch(response.data.data.cur_coins); // Update with API data
  //         return response.data.data.cur_coins; // Return the current coins
  //       }
  //       return 0; // Default to 0 if status is not success
  //     } catch (error) {
  //       console.error("Error fetching balance:", error);
  //       return 0; // Return 0 on error
  //     }
  //   };

  //   const fetchcoins = await fetchBalance(); // Await the balance fetch
  //   console.log("Fetched coins:", fetchcoins);

  //   let show_msg = true;

  //   if (fetchcoins >= 50) {
  //     show_msg = true;
  //   } else {
  //       show_msg = false;
  //   }
  //   setBuyStatus(show_msg);
  //   // $remaining_coins = abs((50 * 1) - $student_balancedata);
  //   //             if ($remaining_coins >= 50) {
  //   //                 $more_gems = floor($remaining_coins / 50);
  //   //             } else {
  //   //                 $more_gems = 0;
  //   //             }

  //               const calculateMoreGems = (gemCost, studentBalance) => {
  //                 const remainingCoins = Math.abs((gemCost * 1) - studentBalance);
  //                 setRemainingCoinsStatus(remainingCoins);
  //                 let moreGems = 0;

  //                 if (remainingCoins >= gemCost) {
  //                   moreGems = Math.floor(remainingCoins / gemCost);
  //                 }

  //                 return moreGems;
  //               };

  //               // Example usage:
  //               const gemCost = 50; // Cost of 1 gem in coins
  //               const studentBalance = fetchcoins; // Example student balance

  //               const moreGems = calculateMoreGems(gemCost, studentBalance);
  //               console.log('moreGems',moreGems);

  //               setBuyMoreGems(moreGems);
  //             console.log('show_msg',show_msg);
  //             // Show the popup after fetching the balance
  //             setIsPopupOpenBuy(true);
  // };

  // console.log('testdata1',balanceDataFetch);
  useEffect(() => {
    // coinStatus, gemStatus,increaseValue,decreaseValue
    console.log("test");
    console.log("checkvalue", coinStatus);
    console.log(gemStatus);
    console.log("checkvalue", increaseValue);
    console.log(decreaseValue);
    console.log("test");

    if (coinStatus) {
      setIncrease(increaseValue);
      setDecrease(decreaseValue);
      // setIncreaseGems(increaseValue);
      // setDecreaseGems(decreaseValue);
    }
    if (gemStatus) {
      // setDecrease(decreaseValue);
      // increaseGemsValue,
      // decreaseGemsValue
      setIncreaseGems(increaseGemsValue);
      setDecreaseGems(decreaseGemsValue);
    }

    // setDecrease(false);
    // setIncreaseGems(gemStatus);
    // setDecreaseGems(false);
  }, [
    coinStatus,
    gemStatus,
    increaseValue,
    decreaseValue,
    increaseGemsValue,
    decreaseGemsValue,
  ]);

  const studentbaseUrl = process.env.NEXT_PUBLIC_STUDENT_API_URL;
  console.log("coinStatus", coinStatus);
  console.log("gemStatus", gemStatus);

  // Set initial activeCourseId to the first course ID in subjectData on component mount

  // useEffect(() => {
  //   if (subjectData && subjectData.data.length > 0) {
  //     console.log('testsubjectData',subjectData);
  //     console.log('testsubjectData',subjectData.data[0].course_id);
  //     if(activeCourseId == null){
  //       console.log('activeCourseIdactiveCourseIdactiveCourseId');
  //     setActiveCourseId(subjectData.data[0].course_id);
  //     }
  //   }
  // }, []);

  // Set curCoins and curGems to balanceData values only if they haven't been set yet
  useEffect(() => {
    if (balanceData?.data?.cur_coins !== undefined && curCoins === null) {
      const review_coin = localStorage.getItem("review");
      if (review_coin > 0) {
        setCurCoins(balanceData?.data?.cur_coins - review_coin); // Set curCoins to balanceData value only once
        setinitialCoin(balanceData?.data?.cur_coins - review_coin);
      } else {
        setCurCoins(balanceData?.data?.cur_coins); // Set curCoins to balanceData value only once
        setinitialCoin(balanceData?.data?.cur_coins);
      }
    }
    if (balanceData?.data?.cur_gems !== undefined && curGems === null) {
      setCurGems(balanceData?.data?.cur_gems); // Set curGems to balanceData value only once
      setinitialGems(balanceData?.data?.cur_gems);
      console.log("check balanceData new", balanceData?.data?.cur_gems);
    }
  }, [shouldFetchBalance, balanceData, curCoins, curGems]);

  // Auto-increment curCoins only if increase is true and curCoins is less than 100
  useEffect(() => {
    localStorage.removeItem("firstTime");
    localStorage.removeItem("todayLogin");
    localStorage.removeItem("storedReviewclaim");

    // localStorage.removeItem("review");
    // localStorage.removeItem("todayLogin");

    let timer;

    console.log("initialCoin1", initialCoin);
    console.log("curCoinscurCoins", curCoins);
    console.log("initialCoin1increase", increase);

    if (
      increase &&
      curCoins !== null &&
      curCoins < initialCoin + Number(increase)
    ) {
      console.log("initialCoin+increase");
      timer = setInterval(() => {
        setCurCoins((prevCoins) => Math.min(prevCoins + 1)); // Increment by 1 but not above 100
      }, 100); // Adjust interval as needed (100ms here)
    } else {
      if (curCoins == 100 && typeof window !== "undefined") {
        // console.log("localstorage");
        // localStorage.removeItem("firstTime");
        // localStorage.removeItem("todayLogin");
      }
      clearInterval(timer);
      if (increase) {
        setIncrease(false);
      } // Stop incrementing when 100 is reached or increase is false
    }

    return () => clearInterval(timer); // Cleanup interval on component unmount
  }, [curCoins, increase]); // Only run when curCoins or increase changes

  useEffect(() => {
    console.log("testing count", `${curCoins} = ${decrease}`);
    let timer;
    if (decrease && curCoins !== null && curCoins > initialCoin - decrease) {
      timer = setInterval(() => {
        setCurCoins((prevCoins) => Math.max(prevCoins - 1, 0)); // Decrement by 1 but not below 0
      }, 100); // Adjust interval as needed (100ms here)
    } else {
      clearInterval(timer);
      if (decrease) {
        setinitialCoin(initialCoin - decrease);
      } // Stop the timer if conditions are not met // Stop decrementing when 0 is reached or decrease is false
    }

    return () => clearInterval(timer); // Cleanup interval on component unmount
  }, [curCoins, decrease, reCallCoins]); // Only run when curCoins or decrease changes

  console.log("testing count 22", `${curCoins} = ${decrease}`);
  // decreaseGemsValue
  // Auto-increment curGems only if increaseGems is true and curGems is less than 100

  useEffect(() => {
    let timer;
    localStorage.removeItem("firstTime");
    localStorage.removeItem("todayLogin");
    // increaseGems
    console.log("initialGemsnew", initialGems);
    console.log("initialGemsnew", initialGems);
    if (increaseGems && curGems < initialGems + increaseGems) {
      timer = setInterval(() => {
        setCurGems((prevGems) => Math.min(prevGems + 1)); // Increment by 1 but not above 100
      }, 100); // Adjust interval as needed (100ms here)
    } else {
      clearInterval(timer);
      if (increaseGems) {
        setinitialGems(initialGems + increaseGems);
      } // Stop the timer if conditions are not met // Stop decrementing when 0 is reached or decreaseGems is false
      // setinitialGems(initialGems+increaseGems) // Stop incrementing when 100 is reached or increaseGems is false
    }

    return () => clearInterval(timer); // Cleanup interval on component unmount
  }, [curGems, increaseGems, reCallCoins]);

  console.log("===", initialGems);
  // useEffect(() => {
  //   let timer;
  //   localStorage.removeItem("firstTime");
  //   localStorage.removeItem("todayLogin");
  //   // increaseGems
  //   console.log('check card111 increaseGems',increaseGems);
  //   console.log('check card444 curGems',curGems);
  //   console.log('check card133 initialGems',initialGems);
  //   if (increaseGems && curGems < (initialGems+increaseGems)) {
  //     console.log('check card22');
  //     timer = setInterval(() => {
  //       setCurGems((prevGems) => Math.min(prevGems + 1)); // Increment by 1 but not above 100
  //     }, 100); // Adjust interval as needed (100ms here)
  //   } else {
  //     clearInterval(timer);
  //     setinitialGems(initialGems+increaseGems)// Stop incrementing when 100 is reached or increaseGems is false
  //   }

  //   return () => clearInterval(timer); // Cleanup interval on component unmount
  // }, [curGems,increaseGems,reCallCoins]);

  // Auto-decrement curGems only if decreaseGems is true and curGems is greater than 0
  useEffect(() => {
    let timer;
    if (decreaseGems && curGems > 0) {
      timer = setInterval(() => {
        setCurGems((prevGems) => Math.max(prevGems - 1, 0)); // Decrement by 1 but not below 0
      }, 100); // Adjust interval as needed (100ms here)
    } else {
      clearInterval(timer); // Stop decrementing when 0 is reached or decreaseGems is false
    }

    return () => clearInterval(timer); // Cleanup interval on component unmount
  }, [curGems, decreaseGems]);

  const handleCardClick = async (
    courseId,
    sectionId,
    message,
    setReCallCard,
    setIsLoader
  ) => {
    console.log("handleCardClick1", courseId);
    console.log("handleCardClick2", courseId);
    // setActiveCourseId(courseId);
    setCourseId(courseId);
    // setIsLoader(true);
    console.log("courseId", courseId);

    if (message && !fetchedCourseIds.has(courseId)) {
      try {
        const response = await axiosInstance.post(
          `${studentbaseUrl}/update_subject_card`,
          {
            // student_id: 35,
            section_id: sectionId,
            course_id: courseId,
          },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        console.log("API call successful:", response.data);

        setFetchedCourseIds((prevSet) => new Set(prevSet).add(courseId));
      } catch (error) {
        if (error.response) {
          console.error("API call failed:", error.response.status);
        } else {
          console.error("Error making API call:", error.message);
        }
      } finally {
        // setReCallCard();
        setReCallCard((prevValue) => (prevValue == 1 ? 0 : 1));
        setIsLoader(false);
      }
    }
    // setIsLoader(false);
  };

  // activeCourseId == subject.course_id
  console.log("courseIdActive", courseIdActive);

  // const handleBuyGemsFromCoins = async() => {
  //   setIsLoader(true);
  //   console.log('handleBuyGems',gemCount);

  //   try {
  //     const response = await axiosInstance.get(`/studentapis/convert_coin_to_gems?gem_count=${gemCount}`);

  //     console.log('API Response:', response.data);
  //     setIsPopupOpenBuy(false);

  //     // setDecrease(gemCount * 50);
  //     // setIncreaseGems(gemCount);
  //     setCoin(true);
  //     setGems(true);
  //     setDecreaseValue(gemCount * 50);
  //     setIncreaseGemsValue(gemCount);

  //     setIncrease(false);
  //     setReCallCoins((prevCoin) => (prevCoin === 1 ? 0 : 1));
  //     setShouldFetchBalance((prevCoin) => (prevCoin === 1 ? 0 : 1));
  //     return response.data;
  //   } catch (error) {
  //     setIsPopupOpenBuy(false);
  //     console.error('Error converting coins to gems:', error.response ? error.response.data : error.message);
  //     throw error;
  //   } finally {
  //     setIsLoader(false);
  //     setIsPopupOpenBuy(false);
  //     setCallBuyHome(false);
  //   }

  // }
  const handleBuyGemBuy = () => {
    setIsPopupOpenBuy(true); // Open popup
    handleBuyGem(); // Execute the logic passed as a parameter
  };

  return (
    <div className="rightSection">
      {/* Discovery Coins Card */}
      {/* { activeTab == 'home' &&(
        <> */}
      <div
        className="card discovery-card"
        style={{ border: "1px solid #CE9000" }}
      >
        <div
          className="cardimg"
          style={{ border: "1px solid #CE9000", backgroundColor: "#FFF5DD" }}
        >
          <Image src={Coin} alt="Discovery Coins" width={30} height={30} />
        </div>
        <div className="card-content">
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <span>Discovery Coins</span>
            <Image src={info} style={{'cursor': 'pointer'}} alt="Discovery Coins" width={20} height={20} onClick={()=>setInfoCoin(true)}/>
          </div>

          <p style={{ color: "#CE9000" }}>
            {curCoins !== null ? curCoins : "Loading..."}{" "}
            {/* Display the incrementing value of curCoins */}
          </p>
        </div>
        <Image src={MtCoins} alt="Multi Coins" className="mlt" />
      </div>

      {/* Gems Card */}
      <div className="card gems-card" style={{ border: "1px solid #00A763" }}>
        <div
          className="cardimg"
          style={{ border: "1px solid #00A763", backgroundColor: "#70D8404A" }}
        >
          <Image src={Gems} alt="Gems" width={30} height={30} />
        </div>
        <div className="card-content">
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <span>Gems</span>
            <Image src={info} style={{'cursor': 'pointer'}} alt="Discovery Coins" width={20} height={20} onClick={ ()=>setInfoGems(true)}/>
          </div>
          <p style={{ color: "#00A763" }}>
            {curGems !== null ? curGems : "Loading..."}
          </p>
        </div>
        <button
          className="buy-button"
          onClick={() => handleBuyGemBuy()}
          // onClick={() => handleBuyGem()}
        >
          Buy
        </button>
        <Image src={MtGems} alt="Multi Gems" className="mlt" />
      </div>
      {!chapterStatus && (
        <>
          <div className="line"></div>
          {subjectData?.data.map(
            (subject) => (
              console.log("subject.course_id", subject.course_id),
              console.log("subject333", subject),
              (
                <div
                  key={subject.course_id}
                  className={`card ${
                    courseIdActive == subject.course_id ? "active" : ""
                  }`}
                  onClick={() =>
                    handleCardClick(
                      subject.course_id,
                      subject.section_id,
                      subject.message,
                      setReCallCard,
                      setIsLoader
                    )
                  }
                >
                  <div className="cardimg">
                    <Image
                      // src={
                      //   subject.subject_name === "Maths"
                      //     ? MathIcon
                      //     : subject.subject_name === "Science"
                      //     ? ScienceIcon
                      //     : New
                      // }
                      src={subject.icon}
                      alt={`${subject.subject_name} Icon`}
                      width={30}
                      height={30}
                    />
                  </div>
                  <div className="card-content">
                    <span>{subject.subject_name}</span>
                    {subject.message && (
                      <h4 className="new-label">{subject.message}</h4>
                    )}
                  </div>
                </div>
              )
            )
          )}
        </>
      )}
    </div>
  );
};

export default RightSection;

// {(isPopupOpenBuy || callBuyHome) && (
//   <div className="popup-overlay">
//       <div className="popup-box">
//           <div className="popup-header buygem">
//               <h2>Cost of a Gem</h2>
//               <div className="gem-cost-section">
//                   <span className="gem-info">
//                       <Image src={Gem} alt="Gem" width={35} height={35} />
//                       <span className="text">1 gem</span>
//                   </span>
//                   <span className="equals">=</span>
//                   <span className="coin-info">
//                       <Image src={CoinFrame} alt="Coins" width={50} height={50} />
//                       <span className="text">50 coins</span>
//                   </span>
//               </div>
//           </div>
//           <div className="popup-body" style={{ margin: '20px 0px' }}>
//               <div className="gem-purchase-section">
//                   <div style={{ display: "flex", justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', paddingBottom: '20px', borderBottom: '1px solid #EDEDED' }}>
//                       <label style={{ display: "flex", alignItems: 'center', gap: '5px', fontSize: '18px', fontWeight: '800', color: '#5E5E5E' }} >
//                           <Image src={Gem} alt="Gems" width={30} height={30} />
//                           Buy gem(s)
//                       </label>
//                       <div className="gem-counter">
//                           <button onClick={() => handleGemChange(-1)}>-</button>
//                           <span>{gemCount}</span>
//                           <button onClick={() => handleGemChange(1)}>+</button>
//                       </div>
//                   </div>

//                   {/* <p style={{ color: '#383838', fontSize: '13px', fontWeight: '700' }} >The cost of these {gemCount} gems equals {gemCount * gemCost} discovery points.</p>
//                   <p style={{ color: '#949494', fontSize: '14px' }} >You can buy 1 more gem(s) with the remaining discovery coins.</p>
//                    */}
//          {buyStatus ? (
//         <>
//           <p style={{ color: '#383838', fontSize: '13px', fontWeight: '700', marginBottom:'10px'  }}>
//             The cost of these {gemCount} gems equals {gemCount * 50} discovery points.
//           </p>
//           <p style={{ color: '#949494', fontSize: '14px' }}>
//             You can buy {buyMoreGems} more gem(s) with the remaining discovery coins.
//           </p>
//         </>
//       ) : (
//         <>
//           <p style={{ color: '#FD6845', fontSize: '13px', fontWeight: '700' , marginBottom:'10px' }}>
//           Not enough discovery coins available.
//           </p>
//           <p style={{ color: '#FD6845', fontSize: '14px' }}>
//           You need {remainingCoinsStatus} more discovery coins to buy {buyMoreGems} gem.
//           {/* ${result.remaining_coins} */}
//           </p>
//         </>
//       )}

//               </div>
//               <div className="quick-purchase-buttons">
//                   {[5, 10, 20, 25].map((amount) => (
//                       <button key={amount}
//                       onClick={() =>{ setGemCount(amount)
//                         handleGemChange(amount)
//                       }}>
//                           <Image src={Gem} alt="Gems" width={20} height={20} />
//                           +{amount}
//                       </button>
//                   ))}
//               </div>
//           </div>
//           <div className="popup-footer">
//               <button className="understood-btn" onClick={handleBuyGemsFromCoins} disabled={!buyStatus} >Buy Now</button>
//           </div>
//       </div>
//   </div>
// )}
