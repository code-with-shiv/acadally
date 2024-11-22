// 'use client';
// import React, { useState, useEffect } from 'react';
// import Image from 'next/image';
// import Coin from '../../../../public/images/studentimg/Coin.svg';
// import Gems from '../../../../public/images/studentimg/Gems.svg';
// import MathIcon from '../../../../public/images/studentimg/math.svg';
// import ScienceIcon from '../../../../public/images/studentimg/science.svg';
// import MtCoins from '../../../../public/images/studentimg/mtcoin.svg';
// import MtGems from '../../../../public/images/studentimg/mtgem.svg';
// import New from '../../../../public/images/studentimg/New.svg';
// import axios from 'axios';

// const RightSection = ({ balanceData, subjectData,setCourseId }) => {
//     const [activeCourseId, setActiveCourseId] = useState(null);
//     const [fetchedCourseIds, setFetchedCourseIds] = useState(new Set());

//     const studentbaseUrl = process.env.NEXT_PUBLIC_STUDENT_API_URL;

//     // Set initial activeCourseId to the first course ID in subjectData on component mount
//     useEffect(() => {
//         if (subjectData && subjectData.data.length > 0) {
//             setActiveCourseId(subjectData.data[0].course_id);
//         }
//     }, [subjectData]);

//     const handleCardClick = async (courseId, sectionId, message) => {
//         setActiveCourseId(courseId);
//         setCourseId(courseId);
//         console.log("courseId", courseId);

//         if (message && !fetchedCourseIds.has(courseId)) {

//             // const fullUrl = `${studentbaseUrl}${url}`;
//             //  console.log('Full API URL:', fullUrl);
//             try {
//                 const response = await axios.post(`${studentbaseUrl}/update_subject_card`, {
//                     student_id: 2,
//                     section_id: sectionId,
//                     course_id: courseId,
//                 }, {
//                     headers: {
//                         'Content-Type': 'application/json',
//                     },
//                 });

//                 console.log('API call successful:', response.data);

//                 setFetchedCourseIds((prevSet) => new Set(prevSet).add(courseId));
//             } catch (error) {
//                 if (error.response) {
//                     console.error('API call failed:', error.response.status);
//                 } else {
//                     console.error('Error making API call:', error.message);
//                 }
//             }
//         }
//     };

//     return (
//         <div className="rightSection">
//             {/* Discovery Coins Card */}
//             <div className="card discovery-card" style={{ border: '1px solid #CE9000' }}>
//                 <div className="cardimg" style={{ border: '1px solid #CE9000', backgroundColor: '#FFF5DD' }}>
//                     <Image src={Coin} alt="Discovery Coins" width={30} height={30} />
//                 </div>
//                 <div className="card-content">
//                     <span>Discovery Coins</span>
//                     <p style={{ color: '#CE9000' }}>
//                         {balanceData?.data?.cur_coins ?? 0}
//                     </p>
//                 </div>
//                 <Image src={MtCoins} alt="Multi Coins" className="mlt" />
//             </div>

//             {/* Gems Card */}
//             <div className="card gems-card" style={{ border: '1px solid #00A763' }}>
//                 <div className="cardimg" style={{ border: '1px solid #00A763', backgroundColor: '#70D8404A' }}>
//                     <Image src={Gems} alt="Gems" width={30} height={30} />
//                 </div>
//                 <div className="card-content">
//                     <span>Gems</span>
//                     <p style={{ color: '#00A763' }}>
//                         {balanceData?.data?.cur_gems ?? 0}
//                     </p>
//                 </div>
//                 <button className="buy-button">Buy</button>
//                 <Image src={MtGems} alt="Multi Gems" className="mlt" />
//             </div>

//             <div className="line"></div>

//             {/* Subject Cards */}
//             {subjectData?.data.map((subject) => (
//                 <div
//                     key={subject.course_id}
//                     className={`card ${activeCourseId === subject.course_id ? 'active' : ''}`}
//                     onClick={() => handleCardClick(subject.course_id, subject.section_id, subject.message)}
//                 >
//                     <div className="cardimg">
//                         <Image
//                             src={
//                                 subject.subject_name === 'Maths'
//                                     ? MathIcon
//                                     : subject.subject_name === 'Science'
//                                     ? ScienceIcon
//                                     : New
//                             }
//                             alt={`${subject.subject_name} Icon`}
//                             width={30}
//                             height={30}
//                         />
//                     </div>
//                     <div className="card-content">
//                         <span>{subject.subject_name}</span>
//                         {subject.message && (
//                             <h4 className="new-label">{subject.message}</h4>
//                         )}
//                     </div>
//                 </div>
//             ))}
//         </div>
//     );
// };

// export default RightSection;
"use client";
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

const RightSection = ({
  activeTab,
  balanceData,
  subjectData,
  setCourseId,
  coinStatus,
  gemStatus,
  increaseValue,
  decreaseValue,
}) => {
  const [activeCourseId, setActiveCourseId] = useState(null);
  const [fetchedCourseIds, setFetchedCourseIds] = useState(new Set());
  const [curGems, setCurGems] = useState(null);
  const [curCoins, setCurCoins] = useState(null); // Initially set to null
  const [increase, setIncrease] = useState(false); // State to control the increment
  const [decrease, setDecrease] = useState(false);
  const [increaseGems, setIncreaseGems] = useState(false); // State to control the increment for gems
  const [decreaseGems, setDecreaseGems] = useState(false); // State to control the decrement for gems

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
      // setIncrease(increaseValue);
      // setDecrease(decreaseValue);
      setIncreaseGems(increaseValue);
      setDecreaseGems(decreaseValue);
    }
    // setIncrease(coinStatus);
    // setDecrease(false);
    // setIncreaseGems(gemStatus);
    // setDecreaseGems(false);
  }, [coinStatus, gemStatus, increaseValue, decreaseValue]);
  const studentbaseUrl = process.env.NEXT_PUBLIC_STUDENT_API_URL;
  console.log("coinStatus", coinStatus);
  console.log("gemStatus", gemStatus);
  // Set initial activeCourseId to the first course ID in subjectData on component mount
  useEffect(() => {
    if (subjectData && subjectData.data.length > 0) {
      setActiveCourseId(subjectData.data[0].course_id);
    }
  }, [subjectData]);

  // Set curCoins and curGems to balanceData values only if they haven't been set yet
  useEffect(() => {
    if (balanceData?.data?.cur_coins !== undefined && curCoins === null) {
      setCurCoins(balanceData?.data?.cur_coins); // Set curCoins to balanceData value only once
    }
    if (balanceData?.data?.cur_gems !== undefined && curGems === null) {
      setCurGems(balanceData?.data?.cur_gems); // Set curGems to balanceData value only once
    }
  }, [balanceData, curCoins, curGems]);

  // Auto-increment curCoins only if increase is true and curCoins is less than 100
  useEffect(() => {
    let timer;
    if (increase && curCoins !== null && curCoins < 1000) {
      timer = setInterval(() => {
        setCurCoins((prevCoins) => Math.min(prevCoins + 1, 1000)); // Increment by 1 but not above 100
      }, 100); // Adjust interval as needed (100ms here)
    } else {
      if (curCoins == 100 && typeof window !== "undefined") {
        console.log("localstorage");
        localStorage.removeItem("firstTime");
        localStorage.removeItem("todayLogin");
      }
      clearInterval(timer); // Stop incrementing when 100 is reached or increase is false
    }

    return () => clearInterval(timer); // Cleanup interval on component unmount
  }, [curCoins, increase]); // Only run when curCoins or increase changes

  useEffect(() => {
    let timer;
    if (decrease && curCoins !== null && curCoins > 0) {
      timer = setInterval(() => {
        setCurCoins((prevCoins) => Math.max(prevCoins - 1, 0)); // Decrement by 1 but not below 0
      }, 100); // Adjust interval as needed (100ms here)
    } else {
      clearInterval(timer); // Stop decrementing when 0 is reached or decrease is false
    }

    return () => clearInterval(timer); // Cleanup interval on component unmount
  }, [curCoins, decrease]); // Only run when curCoins or decrease changes

  // Auto-increment curGems only if increaseGems is true and curGems is less than 100
  useEffect(() => {
    let timer;
    if (increaseGems && curGems !== null && curGems < 100) {
      timer = setInterval(() => {
        setCurGems((prevGems) => Math.min(prevGems + 1, 100)); // Increment by 1 but not above 100
      }, 100); // Adjust interval as needed (100ms here)
    } else {
      clearInterval(timer); // Stop incrementing when 100 is reached or increaseGems is false
    }

    return () => clearInterval(timer); // Cleanup interval on component unmount
  }, [curGems, increaseGems]);

  // Auto-decrement curGems only if decreaseGems is true and curGems is greater than 0
  useEffect(() => {
    let timer;
    if (decreaseGems && curGems !== null && curGems > 0) {
      timer = setInterval(() => {
        setCurGems((prevGems) => Math.max(prevGems - 1, 0)); // Decrement by 1 but not below 0
      }, 100); // Adjust interval as needed (100ms here)
    } else {
      clearInterval(timer); // Stop decrementing when 0 is reached or decreaseGems is false
    }

    return () => clearInterval(timer); // Cleanup interval on component unmount
  }, [curGems, decreaseGems]);

  const handleCardClick = async (courseId, sectionId, message) => {
    setActiveCourseId(courseId);
    setCourseId(courseId);
    console.log("courseId", courseId);

    if (message && !fetchedCourseIds.has(courseId)) {
      try {
        const response = await axios.post(
          `${studentbaseUrl}/update_subject_card`,
          {
            student_id: 2,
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
      }
    }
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
          <span>Discovery Coins</span>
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
          <span>Gems</span>
          <p style={{ color: "#00A763" }}>
            {curGems !== null ? curGems : "Loading..."}
          </p>
        </div>
        <button className="buy-button">Buy</button>
        <Image src={MtGems} alt="Multi Gems" className="mlt" />
      </div>

      <div className="line"></div>
      {/* </>
      )} */}
      {/* Subject Cards */}
      {subjectData?.data.map((subject) => (
        <div
          key={subject.course_id}
          className={`card ${
            activeCourseId === subject.course_id ? "active" : ""
          }`}
          onClick={() =>
            handleCardClick(
              subject.course_id,
              subject.section_id,
              subject.message
            )
          }
        >
          <div className="cardimg">
            <Image
              src={
                subject.subject_name === "Maths"
                  ? MathIcon
                  : subject.subject_name === "Science"
                  ? ScienceIcon
                  : New
              }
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
      ))}
    </div>
  );
};

export default RightSection;
