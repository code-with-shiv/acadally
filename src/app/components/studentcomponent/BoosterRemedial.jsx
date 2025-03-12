"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiArrowLeft } from "react-icons/fi";
import { RxCross1 } from "react-icons/rx";
import VideoCamera from "../../../../public/images/studentimg/VideoCamera.svg";
import HexagonCheck from "../../../../public/images/studentimg/HexagonCheck.svg";
import SmallArrow from "../../../../public/images/studentimg/SmallArrow.svg";
import BigArrow from "../../../../public/images/studentimg/BigArrow.svg";
import VeryBigArrow from "../../../../public/images/studentimg/VeryBigArrow.svg";
import BoosterTree from "../../../../public/images/studentimg/BoosterTree.png";
import BoosterTreeApple from "../../../../public/images/studentimg/BoosterTreeApple.png";
import BoosterUpArrow from "../../../../public/images/studentimg/BoosterUpArrow.svg";
import BoosterUpBigArrow from "../../../../public/images/studentimg/BoosterUpBigArrow.svg";
import { useRouter } from "next/navigation";


import ProgressTree from '../../../../public/images/studentimg/ProgressNewTree.svg';
import BoosterRaiseTicketIcon from "../../../../public/images/studentimg/BoosterRaiseTicketIcon.svg";


// Component for rendering the question and handling quiz logic
const BoosterRemedial = () => {
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [showSubmitPopup, setShowSubmitPopup] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [showVideoPopup, setShowVideoPopup] = useState(false);
  const [showReportPopup, setShowReportPopup] = useState(false);
  //   const [paaData, setPaaData] = useState([]);
  //   const paaTest = localStorage.getItem('paa');
  //   console.log('paaTest',paaTest);

  // const router = useRouter();

  const handleBoostClick = () => {
    router.push("/student/boosterquiz"); // Update with your desired route
  };

  //   useEffect(() => {
  //     const storedPaa = localStorage.getItem("paa");
  //     if (storedPaa) {
  //       try {
  //         const parsedPaa = JSON.parse(storedPaa);
  //         if (parsedPaa?.status === "Success") {
  //           // ✅ Correct comparison
  //           setPaaData(parsedPaa);
  //         }
  //       } catch (error) {
  //         console.error("Error parsing paa:", error);
  //       }
  //     }
  //   }, []); // ✅ Empty dependency array prevents continuous re-renders

  //   console.log("paaData", paaData);
  const question = {
    question:
      "Which of the following groups of nutrients are called 'energy giving nutrients'?",
    options: [
      "Carbohydrates and proteins",
      "Fats and proteins",
      "Carbohydrates and fats",
      "Proteins and vitamins",
    ],
    answer: "Carbohydrates and fats",
  };

  const handleSubmitQuiz = () => {
    alert("Quiz submitted!");
  };

  const handleShowVideoClick = () => {
    const videoURL =
      "https://video.gumlet.io/6427d70e5d9d91ad3622f92b/6440ca19fac3f5d6b7bede74/main.mp4";
    setVideoUrl(videoURL);
    setShowVideoPopup(true);
  };


  const paaData = [
    [
      {
        "lu_id": "LU000970",
        "lu_name": "Measurement of length of line segments using ruler",
        "tag": null,
        "level": 30
      }
      ,
      {
        "lu_id": "LU000971",
        "lu_name": "Measurement of length of line segments using ruler and divider",
        "tag": null,
        "level": 20
      }
      ,
      {
        "lu_id": "LU000971",
        "lu_name": "Measurement of length of line segments using ruler and divider",
        "tag": null,
        "level": 10
      }

    ]
    ,
    [
      {
        "lu_id": "LU000972",
        "lu_name": "Comparison of line segments by observation method",
        "tag": null,
        "level": 10
      }
    ]
    , [
      {
        "lu_id": "LU000972",
        "lu_name": "Comparison of line segments by observation method",
        "tag": null,
        "level": 10
      }
    ]
  ];
  console.log('paaData', paaData);
  const progressPercentage = (80 / 100) * 100;

  const quizlength = paaData?.data?.booster_module?.length || 0;
  console.log('quizlength', quizlength);
  return (
    <div className="booster-container">


      <div className="progressCard"  >
        <div style={{ width: '100%', padding: '10px 10px 5px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span className="chapterTitle" style={{color:'#8AB424'}}>Booster</span>
              <span><Image src={BoosterRaiseTicketIcon} alt="plant" width={25} height={25} /></span>
            </div>
          </div>
        </div>
        <div style={{ position: 'relative', top: '-4px' }}>
          <div className="plant-container"  style={{
                  display: 'flex',
                  justifyContent:'space-between',
                  alignItems: 'center',
                  flex: 1, 
                  top:'20px'
                }}>
            <Image src={ProgressTree} alt="plant" width={35} height={35} />
            <Image src={ProgressTree} alt="plant" width={35} height={35} />
            <Image src={ProgressTree} alt="plant" width={35} height={35} />
            <Image src={ProgressTree} alt="plant" width={35} height={35} />
          </div>

          <div className="progress-flowerbar-background">
            <div className="progress-flowerbar-fill" style={{ width: `${progressPercentage}%` }}></div>
          </div>

          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progressPercentage}%` }}></div>
          </div>
        </div>

      </div>




      <div className="booster-card-main">
        {/*
                <div className="question-onefeedback">

                    <div className=" d-flex feedback-needscard1">
                        <div className="flexarrow">
                            <Image src={SmallArrow} alt="Coin Icon" />
                        </div>
                        <div className="booster-feedback-topcard2">
                            <div className="dfac1">
                                <button className="needspractice"> Needs Practice</button>
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div>

                    <div className=" d-flex feedback-needscard1">
                         <div className="flexarrow" style={{top:'-235px'}}>
                            <Image src={BigArrow} alt="Coin Icon" />
                        </div>
                        <div className="booster-feedback-topcard2">
                            <div className="dfac1">
                                <button className="needspractice"> Needs Practice</button>
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div>

                    <div className=" d-flex feedback-needscard1">
                         <div className="flexarrow" style={{top:'-235px'}}>
                            <Image src={BigArrow} alt="Coin Icon" />
                        </div>

                        <div className="booster-feedback-topcard2">
                            <div className="dfac1">
                                <button className="needspractice"> Needs Practice</button>
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div>
                </div>


 */}

        <div
          className="question-onefeedback"
          style={{ position: "relative", top: "20px" }}
        >
          {/* first Main card */}

          {/* <div className=" d-flex feedback-needscard1">
                        <div className="flexarrow" >
                            <Image src={SmallArrow} alt="Coin Icon" />
                        </div>
                        <div className="booster-feedback-topcard2">
                            <div className="dfac1">
                                <button className="proficient">Proficient</button>
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div>

                    {/* <div className=" d-flex feedback-needscard1">
                        <div className="flexarrow" style={{ top: '-20px', left: '30px' }}>
                            <Image src={BoosterUpArrow} alt="Coin Icon" />
                        </div>
                        <div className="booster-feedback-topcard3">
                            <div className="dfac1">
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div> */}

          {/* <div className="d-flex feedback-needscard1">
                        <div className="flexarrow" style={{ top: '-20px', left: '30px' }}>
                            <Image src={BoosterUpArrow} alt="Coin Icon" />
                        </div>

                        <div className="booster-feedback-topcard4">
                            <div className="dfac1">
                                <button className="needspractice"> Needs Practice</button>
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div> */}

          {/* {paaData?.data?.feedback.map(
            (group, index) => (
              console.log("index", group),
              const hasSpecificLevels = group.some(item => [11, 12, 13].includes(item.level));

              (
                <>
                  <div className=" d-flex feedback-needscard1">
                    <div
                      className="flexarrow"
                      style={
                        index === 1 || index === 2 ? { top: "-330px" } : {}
                      }
                    >
                      <Image
                        src={
                          index === 0
                            ? SmallArrow
                            : index === 1 || index === 2
                            ? VeryBigArrow
                            : VeryBigArrow // Fallback if needed
                        }
                        alt="Arrow Icon"
                      />
                    </div>

                    <div className="booster-feedback-topcard2">
                      <div className="dfac1">
                        {group[0]?.tag ? <button className= {group[0]?.tag == "proficient" ? "proficient" : group[0]?.tag == "needspractice" ? "needspractice" : ''}>{group[0]?.tag}</button> :null}
                        
                        <p className="topcard-txt">
                        {group[0]?.lu_name ?? "No data available"}
                        </p>
                      </div>
                    </div>
                  </div>

                                {Array.isArray(group) ? (
                    group.map((item, itemIndex) =>
                        itemIndex > 0 ? (
                           console.log('itemIndex',item),
                            <>
                            
                        {![10, 20, 30].includes(item.level) ? (
                        <div key={itemIndex} className="d-flex feedback-needscard1">
                            <div className="flexarrow" style={{ top: "-20px", left: "30px" }}>
                            <Image src={BoosterUpArrow} alt="Coin Icon" />
                            </div>

                            <div className={({
                            11: "booster-feedback-topcard3",
                            21: "booster-feedback-topcard3",
                            31: "booster-feedback-topcard3",
                            12: "booster-feedback-topcard4",
                            22: "booster-feedback-topcard4",
                            32: "booster-feedback-topcard4",
                            13: "booster-feedback-topcard5",
                            23: "booster-feedback-topcard5",
                            33: "booster-feedback-topcard5"
                            }[item.level] || "")}>
                            <div className="dfac1">
                                <p className="topcard-txt">{item.lu_name}</p>
                            </div>
                            </div>
                        </div>
                        ) : null}

                        {item.level == 10 || item.level == 20 || item.level == 30 ? (
                        <div className="d-flex feedback-needscard1">
                            <div className="flexarrow" style={{ top: "-170px", left: "30px" }}>
                            <Image src={BoosterUpBigArrow} alt="Coin Icon" />
                            </div>
                            <div className="booster-feedback-topcard3">
                            <div className="dfac1">
                                <p className="topcard-txt">{item.lu_name}</p>
                            </div>
                            </div>
                        </div>
) : null} 

                    </>

                        ) : null // ✅ Skips the first item (index 0)
                    )
                    ) : null}
  </>
              )
            )
          )} */}
          {/* paaData?.data?.feedback */}
          {paaData?.map((group, index) => {
            console.log("index", group);

            const hasSpecificLevels = group.some(item => [11, 12, 13].includes(item.level));

            console.log('hasSpecificLevels', hasSpecificLevels);

            return (
              <div key={index}>
                <div className=" d-flex feedback-needscard1">
                  <div
                    className="flexarrow"
                    style={index === 1 || index === 2 ? { top: "-330px" } : {}}
                  >
                    {/* <Image
            src={
              index === 0
                ? SmallArrow
                : index === 1 || index === 2
                ? VeryBigArrow
                : VeryBigArrow // Fallback if needed
            }
            alt="Arrow Icon"
          /> */}
                  </div>

                  <div className="booster-feedback-topcard2">
                    <div className="dfac1">
                      {group[0]?.tag ? (
                        <button
                          className={
                            group[0]?.tag === "proficient"
                              ? "proficient"
                              : group[0]?.tag === "needspractice"
                                ? "needspractice"
                                : ""
                          }
                        >
                          {group[0]?.tag}
                        </button>
                      ) : null}

                      <p className="topcard-txt">{group[0]?.lu_name ?? "No data available"}</p>
                    </div>
                  </div>
                </div>

                {Array.isArray(group) &&
                  group.map((item, itemIndex) => {
                    if (itemIndex == 0) return null; // Skip first item

                    console.log("itemIndex", item);

                    return (
                      <div key={itemIndex}>
                        {[10, 20, 30].includes(item.level) ? (
                          <div className="d-flex feedback-needscard1">
                            <div className="flexarrow" style={{ top: "-20px", left: "30px" }}>
                              <Image src={BoosterUpArrow} alt="Coin Icon" />
                            </div>

                            <div
                              className={
                                {
                                  0: "booster-feedback-topcard3",
                                  1: "booster-feedback-topcard4",
                                  2: "booster-feedback-topcard5",
                                  // 13: "booster-feedback-topcard5",
                                  // 23: "booster-feedback-topcard5",
                                  // 33: "booster-feedback-topcard5",
                                }[itemIndex] || ""
                              }
                            >
                              <div className="dfac1">
                                <p className="topcard-txt">{item.lu_name}</p>
                              </div>
                            </div>
                          </div>
                        ) : null}

                        {/* {item.level == 10 || item.level == 20 || item.level == 30 ? (
                <div className="d-flex feedback-needscard1">
                                        <div
                        className="flexarrow"
                        style={{
                            top: hasSpecificLevels ? "-170px" : "-20px",
                            left: "30px"
                        }}
                        >
                        <Image
                            src={hasSpecificLevels ? BoosterUpBigArrow : BoosterUpArrow}
                            alt="Coin Icon"
                        />
                        </div>

                  <div className="booster-feedback-topcard3">
                    <div className="dfac1">
                      <p className="topcard-txt">{item.lu_name}</p>
                    </div>
                  </div>
                </div>
              ) : null} */}
                      </div>
                    );
                  })}
              </div>
            );
          })}


          {/*
<div className=" d-flex feedback-needscard1">
                        <div className="flexarrow" style={{ top: '-20px', left: '30px' }}>
                            <Image src={BoosterUpArrow} alt="Coin Icon" />
                        </div>
                        <div className="booster-feedback-topcard3">
                            <div className="dfac1">
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div>

        

          <div className="d-flex feedback-needscard1">
                        <div className="flexarrow" style={{ top: '-20px', left: '30px' }}>
                            <Image src={BoosterUpArrow} alt="Coin Icon" />
                        </div>
                        <div className="booster-feedback-topcard4">
                            <div className="dfac1">
                                <button className="needspractice"> Needs Practice</button>
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div> */}

          {/* <div className=" d-flex feedback-needscard1">
                    <div
                      className="flexarrow"
                      style={{ top: "-20px", left: "30px" }}
                    >
                      <Image src={BoosterUpArrow} alt="Coin Icon" />
                    </div>

                    <div className="booster-feedback-topcard3">
                      <div className="dfac1">
                        <p className="topcard-txt">
                          Difference between temperature and thermometers
                        </p>
                      </div>
                    </div>
                  </div> */}

          {/* <div className="d-flex feedback-needscard1">
                    <div
                      className="flexarrow"
                      style={{ top: "-20px", left: "30px" }}
                    >
                      <Image src={BoosterUpArrow} alt="Coin Icon" />
                    </div>

                    <div className="booster-feedback-topcard4">
                      <div className="dfac1">
                        <button className="needspractice">
                          {" "}
                          Needs Practice
                        </button>
                        <p className="topcard-txt">
                          Difference between temperature and thermometers
                        </p>
                      </div>
                    </div>
                  </div> */}


          {/* first main card end */}

          {/* ================================================ */}
          {/* ------------------------------------------------ */}
          {/* ================================================ */}
          {/* second card */}
          {/* <div className="d-flex feedback-needscard1">
                        <div className="flexarrow" style={{ top: '-330px' }}>
                            <Image src={VeryBigArrow} alt="Coin Icon" />
                        </div>
                        <div className="booster-feedback-topcard2">
                            <div className="dfac1">
                                <button className="needspractice"> Needs Practice</button>
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div> */}

          {/* ---------------------- */}

          {/* <div className=" d-flex feedback-needscard1">
                        <div className="flexarrow" style={{ top: '-20px', left: '30px' }}>
                            <Image src={BoosterUpArrow} alt="Coin Icon" />
                        </div>
                        <div className="booster-feedback-topcard3">
                            <div className="dfac1">
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div>

        

          <div className="d-flex feedback-needscard1">
                        <div className="flexarrow" style={{ top: '-20px', left: '30px' }}>
                            <Image src={BoosterUpArrow} alt="Coin Icon" />
                        </div>
                        <div className="booster-feedback-topcard4">
                            <div className="dfac1">
                                <button className="needspractice"> Needs Practice</button>
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div> */}
          {/* <div className=" d-flex feedback-needscard1">
                        <div className="flexarrow" style={{ top: '-170px', left: '30px' }}>
                            <Image src={BoosterUpBigArrow} alt="Coin Icon" />
                        </div>
                        <div className="booster-feedback-topcard3">
                            <div className="dfac1">
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div> */}
          {/* second card end*/}

          {/* ================================================ */}
          {/* ------------------------------------------------ */}
          {/* ================================================ */}

          {/* <div className="d-flex feedback-needscard1">
                        <div className="flexarrow" style={{ top: '-330px' }}>
                            <Image src={VeryBigArrow} alt="Coin Icon" />
                        </div>
                        <div className="booster-feedback-topcard2">
                            <div className="dfac1">
                                <button className="needspractice"> Needs Practice</button>
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div> */}

          {/* ---------------------- */}
          {/* <div className=" d-flex feedback-needscard1">
                        <div className="flexarrow" style={{ top: '-20px', left: '30px' }}>
                            <Image src={BoosterUpArrow} alt="Coin Icon" />
                        </div>

                        <div className="booster-feedback-topcard3">
                            <div className="dfac1">
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>

                    </div> */}

          {/* ---------------------- */}
          {/* <div className="d-flex feedback-needscard1">
                        <div className="flexarrow" style={{ top: '-20px', left: '30px' }}>
                            <Image src={BoosterUpArrow} alt="Coin Icon" />
                        </div>
                        <div className="booster-feedback-topcard4">
                            <div className="dfac1">
                                <button className="needspractice"> Needs Practice</button>
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div> */}

          {/* <div className="d-flex feedback-needscard1">
                        <div className="flexarrow" style={{ top: '-20px', left: '30px' }}>
                            <Image src={BoosterUpArrow} alt="Coin Icon" />
                        </div>
                        <div className="booster-feedback-topcard5">
                            <div className="dfac1">
                                <button className="needspractice"> Needs Practice</button>
                                <p className="topcard-txt">Difference between temperature and thermometers</p>
                            </div>
                        </div>
                    </div> */}
        </div>
      </div>

      <div className="btn-container" style={{ marginTop: "50px" }}>
        <button className="btn-lft">Go to Journey</button>
        <button
          className="btn-rgt"
          onClick={handleBoostClick}
          disabled={quizlength > 0 ? false : true}
          style={{ opacity: quizlength > 0 ? "100%" : "30%" }}

        >
          Boost
        </button>

      </div>
    </div>
  );
};

export default BoosterRemedial;
