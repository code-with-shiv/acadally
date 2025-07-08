"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import BoosterUpArrow from "../../../../public/images/studentimg/BoosterUpArrow.svg";
import BoosterUpBigArrow from "../../../../public/images/studentimg/BoosterUpBigArrow.svg";

import v2BoosterUpArrow from "../../../../public/images/studentimg/v2BoosterUpArrow.svg";
import v2BoosterUpBigArrow from "../../../../public/images/studentimg/v2BoosterUpBigArrow.svg";

import { useRouter } from "next/navigation";
import ProgressTree from "../../../../public/images/studentimg/ProgressNewTree.svg";
import ProgressNewPlant from "../../../../public/images/studentimg/ProgressNewPlant.svg";
import ProgressFruitTree from "../../../../public/images/studentimg/ProgressFruitTree.svg";
import LockedPaa from "../../../../public/images/studentimg/lockedPaa.svg";
import ProgressHalfPlant from "../../../../public/images/studentimg/ProgressHalfPlant.svg";
import BoosterRaiseTicketIcon from "../../../../public/images/studentimg/BoosterRaiseTicketIcon.svg";
import Resourcebox from "../../../../public/images/studentimg/resourcebox.svg";
import opacitytree1 from "../../../../public/images/studentimg/opacitytree1.svg";
import opacitytree2 from "../../../../public/images/studentimg/opacitytree2.svg";
import opacitytree3 from "../../../../public/images/studentimg/opacitytree3.svg";
import LoaderPaa from "../../components/studentcomponent/LoaderPaa";
import { RxCross2 } from "react-icons/rx";
import GiniPopupBG from "../../../../public/images/studentimg/GiniPopupBG.png";
import { version } from "os";
import { FiArrowLeft } from "react-icons/fi";

import BoosterPopupVideo from "../../../../public/images/studentimg/boosterpopupvideo.svg";
import BoosterPopupFlashcard from "../../../../public/images/studentimg/boosterpopupflashcard.svg";
import SaplingPopup from "../../../../public/images/studentimg/SaplingPopup.svg";

import PlantPopup from "../../../../public/images/studentimg/PlantPopup.svg";
import TreePopup from "../../../../public/images/studentimg/TreePopup.svg";

import MasterPopup from "../../../../public/images/studentimg/MasterPopup.svg";

import lucircle from "../../../../public/images/studentimg/lucircle.svg";
import axiosInstance from "../../auth";
// Component for rendering the question and handling quiz logic
const BoosterRemedial = ({ homeId, resourceValue, pageStatus,showStaticpopup }) => {
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [showSubmitPopup, setShowSubmitPopup] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [showVideoPopup, setShowVideoPopup] = useState(false);
  const [showReportPopup, setShowReportPopup] = useState(false);
  const [isLoader, setIsloader] = useState(true);
  const [paaData, setPaaData] = useState([]);
  const [progressPercentage, setProgressPercentage] = useState(0);
  const [progressLevel, setProgressLevel] = useState(0);
  const [infoCoin, setInfoCoin] = useState(false);
  const [borderCardLu, setBorderCardShowLu] = useState("");
  const [advancedChallenges, setAdvancedChallenges] = useState(false);
  const [boosterVideocardpopup, setboosterVideocardpopup] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0); // Default to 24 hours in seconds
  const hours = Math.floor(timeLeft / 3600)
    .toString()
    .padStart(2, "0");
  const minutes = Math.floor((timeLeft % 3600) / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (timeLeft % 60).toString().padStart(2, "0");

  const router = useRouter();
  const popupRef = useRef(null);

  const tooltipRefs = useRef({});
  const iconRefs = useRef({});

  const [showTooltip, setShowTooltip] = useState(false);
  const iconRef = useRef(null);
  const tooltipRef = useRef(null);

  useEffect(() => {
    showStaticpopup == 1 ? setAdvancedChallenges(true) : setAdvancedChallenges(false);
  }, [showStaticpopup]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        tooltipRef.current &&
        !tooltipRef.current.contains(event.target) &&
        iconRef.current &&
        !iconRef.current.contains(event.target)
      ) {
        setShowTooltip(false);
      }
    }
    if (showTooltip) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showTooltip]);

  // const handleTooltipClick = (id, event) => {
  //   event.stopPropagation();
  //   setActiveTooltip(activeTooltip === id ? null : id);
  // };

  const handleTooltipClick = (luId, parentIndex, itemIndex, event) => {
    event.stopPropagation();
    const uniqueId = `${luId}_${parentIndex}_${itemIndex}`; // Create unique ID combining lu_id and indexes
    setActiveTooltip(activeTooltip == uniqueId ? null : uniqueId);
  };

  // Update useEffect for click outside
  // useEffect(() => {
  //   function handleClickOutside(event) {
  //     if (
  //       tooltipRef.current &&
  //       !tooltipRef.current.contains(event.target) &&
  //       iconRef.current &&
  //       !iconRef.current.contains(event.target)
  //     ) {
  //       setActiveTooltip(null);
  //     }
  //   }
  //   if (activeTooltip !== null) {
  //     document.addEventListener("mousedown", handleClickOutside);
  //   }
  //   return () => {
  //     document.removeEventListener("mousedown", handleClickOutside);
  //   };
  // }, [activeTooltip]);

  useEffect(() => {
    function handleClickOutside(event) {
      // Check if click was outside any tooltip or icon
      const clickedOutsideBoth = Object.values(tooltipRefs.current).every(tooltip =>
        !tooltip || !tooltip.contains(event.target)
      ) && Object.values(iconRefs.current).every(icon =>
        !icon || !icon.contains(event.target)
      );
      if (clickedOutsideBoth && activeTooltip !== null) {
        setActiveTooltip(null);
      }
    }
    if (activeTooltip !== null) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [activeTooltip]);
  
  const handleBoostClick = () => {
    setIsloader(true);
    router.push(`/student/boosterquiz?home=${homeId}&start=1&resourceValue=${resourceValue}&pagestatus=${pageStatus}`); // Update with your desired route
  };
  const handleBoostClickpopup = () => {
    setInfoCoin(true);
  };
  // Add useEffect for click outside handler
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setAdvancedChallenges(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const storedPaa = localStorage.getItem("paa");
    if (storedPaa) {
      setIsloader(true);
      try {
        const parsedPaa = JSON.parse(storedPaa);
        console.log("parsedPaa", parsedPaa);
        if (parsedPaa?.status == "Success") {
          const currentTime = Math.floor(Date.now() / 1000); // Current time in epoch
          const targetTime = parsedPaa?.data?.lu_time?.time + 24 * 60 * 60; 
          const timeDifference = targetTime - currentTime;
          setTimeLeft(timeDifference); // Set the time left in seconds
          setPaaData(parsedPaa);
          const progress =
            (parsedPaa?.data?.topic_bar?.topic_percentage / 100) * 100;
          setProgressPercentage(progress);
          setProgressLevel(parsedPaa?.data?.topic_bar?.label);
        }
        setIsloader(false);
      } catch (error) {
        setIsloader(false);
        console.error("Error parsing paa:", error);
      } finally {
      }
    }
  }, []);
  const handleJourney = () => {
    setIsloader(true);
    if (homeId == 1) {
      router.push(
        `/student?chapterId=${paaData?.data?.topic_id}0&courseId=${paaData?.data?.course_id}`
      );
    } else if (homeId == 2) {
      router.push(
        `/student/progresschapter?chapterid=${paaData?.data?.chapter_id}&courseid=${paaData?.data?.course_id}`
      );
    } else if (homeId == 3) {
      router.push(
        `/student/resourcelist?courseid=${paaData?.data?.course_id}&chapterid=${paaData?.data?.chapter_id}&sectionid=${paaData?.data?.section_id}&topicid=${paaData?.data?.topic_id}&topicname=${paaData?.data?.topic_name}&home=${homeId}&resourceValue=${resourceValue}&pagestatus=${pageStatus}&chaptername=${paaData?.data?.chapter_name}&subjectname=${paaData?.data?.subject_name}&schoolid=${paaData?.data?.school_id}`
      );
    } else {
      router.push(`/student/`);
    }
  };

  const handletopicressourcesback = () => {
    setIsloader(true);
    router.push(
      `/student/resourcelist?courseid=${paaData?.data?.course_id}&chapterid=${paaData?.data?.chapter_id}&sectionid=${paaData?.data?.section_id}&topicid=${paaData?.data?.topic_id}&topicname=${paaData?.data?.topic_name}&home=${homeId}&resourceValue=${resourceValue}&chaptername=${paaData?.data?.chapter_name}&subjectname=${paaData?.data?.subject_name}&schoolid=${paaData?.data?.school_id}&pagestatus=booster`
    );
  };

  const handleReview = () => {
    setIsloader(true);
    router.push(
      `/student/boosterreview?booster_key=${paaData?.data?.booster_key}&chapterid=${paaData?.data?.chapter_id}&sectionid=${paaData?.data?.section_id}&courseid=${paaData?.data?.course_id}&topicid=${paaData?.data?.topic_id}&version=${paaData?.data?.version}&home=${homeId}&start=1&resourceValue=${resourceValue}&pagestatus=${pageStatus}`
    );
  };

  const quizlength = paaData?.data?.booster_module?.length || 0;

  const getLuId = (boosterKey) => {
    return boosterKey?.split("_")?.pop() || "";
  };

  useEffect(() => {
    if (paaData?.data?.booster_key) {
      const luId = getLuId(paaData?.data?.booster_key);
      setBorderCardShowLu(luId);
    }
  }, [paaData?.data?.booster_key]);

  const checkLuIdExists = (luId) => {
    return paaData?.data?.lu_list?.includes(luId) || false;
  };
  // "v2-booster-container"

  // useEffect(() => {
  //   if (timeLeft <= 0) return;
  //   const timerId = setInterval(() => {
  //     setTimeLeft((prev) => prev - 1);
  //     console.log("testdd");
  //   }, 1000);
  //   return () => clearInterval(timerId);
  // }, [timeLeft]);
  useEffect(() => {
    // Clear timer if timeLeft is 0 or less
    if (timeLeft <= 0) {
      setInfoCoin(false); // Close timer popup
      return;
    }
  
    const timerId = setInterval(() => {
      setTimeLeft((prev) => {
        const newTime = prev - 1;
        
        if (newTime === 0) {
          // Clear interval immediately
          clearInterval(timerId);
          setIsloader(true);
          
          // Call API when timer hits 0
          const callBoosterAPI = async () => {
            try {
              const response = await axiosInstance.post("/test_generator/start_paa", {
                section_id: paaData?.data?.section_id,
                course_id: paaData?.data?.course_id,
                chapter_id: paaData?.data?.chapter_id,
                topic_id: paaData?.data?.topic_id,
                lu_ids: paaData?.data?.lu_list,
                subject_name: paaData?.data?.subject_name,
                chapter_name: paaData?.data?.chapter_name,
                topic_name: paaData?.data?.topic_name,
              });
  
              if (response.data?.status === "Success") {
                localStorage.removeItem("paa");
                localStorage.setItem("paa", JSON.stringify(response.data));
                console.log(response);
                const currentTime = Math.floor(Date.now() / 1000);
                const targetTime = response.data?.data?.lu_time?.time + 24 * 60 * 60;
                const timeDifference = targetTime - currentTime;
                // setTimeLeft(timeDifference); // Set actual time difference
                setPaaData(response.data);
                const progress = (response.data?.data?.topic_bar?.topic_percentage / 100) * 100;
                setProgressPercentage(progress);
                setProgressLevel(response.data?.data?.topic_bar?.label);
                setInfoCoin(false); // Close timer popup after successful API call
              }
            } catch (error) {
              console.error("Error starting PAA test:", error);
            } finally {
              setIsloader(false);
            }
          };
          callBoosterAPI();
        }
        return newTime;
      });
    }, 1000);
  
    return () => clearInterval(timerId);
  }, [timeLeft, paaData?.data]); // Added paaData as dependency

//   useEffect(() => {
//     if (timeLeft <= 0) return;
  
//     const timerId = setInterval(() => {
//       setTimeLeft((prev) => {
//         const newTime = prev - 1;
//         if (newTime === 0) {
//           // Call API when timer hits 0
//           const callBoosterAPI = async () => {
//             try {
//               const response = await axiosInstance.post("/test_generator/start_paa", {
//                 section_id: paaData?.data?.section_id,
//                 course_id: paaData?.data?.course_id,
//                 chapter_id: paaData?.data?.chapter_id,
//                 topic_id: paaData?.data?.topic_id,
//                 lu_ids: paaData?.data?.lu_list,
//                 subject_name: paaData?.data?.subject_name,
//                 chapter_name: paaData?.data?.chapter_name,
//                 topic_name: paaData?.data?.topic_name,
//               }
//             );
//               // if (response.data.status == "Success") {
                

// console.log('responseddddddddd',response);
//                 if (response.data?.status == "Success") {
//                   localStorage.removeItem("paa");
//                 localStorage.setItem("paa", JSON.stringify(response.data));
//                   const currentTime = Math.floor(Date.now() / 1000); // Current time in epoch
//                   const targetTime = response.data?.data?.lu_time?.time + 24 * 60 * 60; 
//                   const timeDifference = targetTime - currentTime;
//                   setTimeLeft(10); // Set the time left in seconds
                 
//                   setPaaData(response.data);
//                   const progress =
//                     (response.data?.data?.topic_bar?.topic_percentage / 100) * 100;
//                   setProgressPercentage(progress);
//                   setProgressLevel(response.data?.data?.topic_bar?.label);
//                 }

//                 // router.push(`/student/booster?&home=${homeId}`);
//                 // setIsloader(false);
//               // }
//             } catch (error) {
//               // setIsloader(false);
//               console.error("Error starting PAA test:", error);
//             }

//           };
  
//           callBoosterAPI();
//         }
//         return newTime;
//       });
//     }, 1000);
  
//     return () => clearInterval(timerId);
//   }, [timeLeft]); // Add dependencies

  return (
    <div
      className={
        paaData?.data?.version === 2
          ? "v2-booster-container"
          : "booster-container"
      }
    >
      <div className="progressheader">
        <span onClick={() => handleJourney()} style={{ display: "flex" }}>
          <FiArrowLeft
            className={
              paaData?.data?.version == 2
                ? "v2-booster-backicon"
                : "booster-backicon"
            }
          />
        </span>
        <h2>Booster</h2>
      </div>

      <div className="progressCard">
        <div style={{ width: "100%", padding: "10px 10px 5px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "5px",
              width: "100%",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span className="chapterTitle" style={{ color: "#8AB424" }}>
                {paaData?.data?.topic_name}
              </span>

              {/* {paaData?.data?.review && ( */}
              {/* <span
                onClick={() => handletopicressourcesback()}
                style={{ cursor: "pointer" }}
              >
                <Image src={Resourcebox} alt="plant" width={25} height={25} />
              </span> */}
              {/* )} */}
            </div>
          </div>
        </div>

        <div
          className="booster-flowerplant-box"
          style={{ cursor: "pointer" , top:'5px'}}
          onClick={() => {
            setAdvancedChallenges(true);
          }}
        >
          <div className="booster-plant-container">
            <Image src={ProgressNewPlant} alt="plant" width={35} height={35} />

            <Image
              src={progressLevel >= 1 ? ProgressHalfPlant : opacitytree1}
              alt="plant"
              width={35}
              height={35}
            />
            <Image
              src={progressLevel >= 2 ? ProgressTree : opacitytree3}
              alt="plant"
              width={35}
              height={35}
            />
            <Image
              src={progressLevel >= 3 ? ProgressFruitTree : opacitytree2}
              alt="plant"
              width={35}
              height={35}
            />
          </div>

          <div className="progress-flowerbar-background">
            <div
              className="progress-flowerbar-fill"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <div className="std-progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="booster-card-main">
        <div
          className="question-onefeedback"
          style={{ position: "relative", top: "20px" }}
        >
          {/* paaData?.data?.booster_key? */}
          {paaData?.data?.feedback?.map((group, index) => {
            return (
              <div key={index}>
                <div className=" d-flex feedback-needscard1">
                  <div
                    className="flexarrow"
                    style={index === 1 || index === 2 ? { top: "-330px" } : {}}
                  ></div>
                  <div
                    className={`booster-feedback-topcard2 
                      ${
                        group?.enable == false
                          ? "lockedPaa-card"
                          : group?.tag == "Proficient"
                          ? group?.lu_id == borderCardLu
                            ? "proficient-card proficient-card-border"
                            : "proficient-card"
                          : group?.tag == "Need Practice"
                          ? group?.lu_id == borderCardLu
                            ? "needspractice-card needspractice-card-border"
                            : "needspractice-card"
                          : ""
                      }`}
                  >
                    <div className="dfac1">
                      <div className="paa-tag-button">
                        <div>
                          {group?.enable == true ? (
                            group?.tag ? (
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "5px",
                                }}
                              >
                                {!checkLuIdExists(group?.lu_id) && (
                                  // <div>
                                  //   <Image
                                  //     src={lucircle}
                                  //     width={30}
                                  //     height={30}
                                  //   />
                                  // </div>
                                  <div className="locktooltip-container-click">
                                    <div
                                      // ref={iconRef}
                                      // onClick={(e) => handleTooltipClick(group.lu_id, e)}
                                      ref={(el) =>
                                        (iconRefs.current[
                                          `${group.lu_id}_${index}_${index}`
                                        ] = el)
                                      }
                                      onClick={(e) =>
                                        handleTooltipClick(
                                          group.lu_id,
                                          index,
                                          index,
                                          e
                                        )
                                      }
                                      style={{ cursor: "pointer" }}
                                    >
                                      <Image
                                        src={lucircle}
                                        width={30}
                                        height={30}
                                      />
                                    </div>
                                    {activeTooltip ===
                                      `${group.lu_id}_${index}_${index}` && (
                                      <div
                                        className="locktooltip-click1"
                                        ref={tooltipRef}
                                        style={{ top: "40px", left: "110px" }}
                                      >
                                        <div
                                          style={{
                                            display: "flex",
                                            alignItems: "flex-start",
                                            flexDirection: "row",
                                            gap: "5px",
                                          }}
                                        >
                                          <div className="cardimg">
                                            <Image
                                              src={lucircle}
                                              alt="Subject Icon"
                                              width={25}
                                              height={25}
                                            />
                                          </div>
                                          <div className="locktooltip-content">
                                            <p>
                                              This is a prior knowledge concept
                                              that you need to learn first to
                                              understand this topic.
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                )}
                                <button
                                  className={
                                    group?.tag === "Proficient"
                                      ? "std-proficient"
                                      : group?.tag === "Need Practice"
                                      ? "needspractice"
                                      : ""
                                  }
                                >
                                  {group?.tag}
                                </button>
                              </div>
                            ) : null
                          ) : (
                            <button className="lockedPaa">Locked</button>
                          )}
                        </div>

                        <div>
                          {group?.enable == false && (
                            <Image src={LockedPaa} width={30} height={30} />
                          )}
                        </div>
                      </div>
                      <p className="topcard-txt">
                        {group?.lu_name ?? "No data available"}
                      </p>
                    </div>
                  </div>
                </div>

                {Array.isArray(group?.child) &&
                  group?.child.map((item, itemIndex) => {
                    return (
                      <div key={itemIndex}>
                        {itemIndex == 0 && (
                          <div className="d-flex feedback-needscard1">
                            <div
                              className="flexarrow"
                              style={{ top: "-20px", left: "30px" }}
                            >
                              <Image
                                src={
                                  paaData?.data?.version == 2
                                    ? v2BoosterUpArrow
                                    : BoosterUpArrow
                                }
                                alt="Coin Icon"
                              />
                            </div>
                            <div
                              // ${item?.enable ? "" : "bggrey"}
                              className={`${
                                {
                                  0: "booster-feedback-topcard3 ",
                                  1: "booster-feedback-topcard4 ",
                                  2: "booster-feedback-topcard5 ",
                                }[itemIndex] || ""
                              } ${
                                item?.enable == false
                                  ? "lockedPaa-card"
                                  : item?.tag == "Proficient"
                                  ? item?.lu_id == borderCardLu
                                    ? "proficient-card proficient-card-border"
                                    : "proficient-card"
                                  : item?.tag == "Need Practice"
                                  ? item?.lu_id == borderCardLu
                                    ? "needspractice-card needspractice-card-border"
                                    : "needspractice-card"
                                  : ""
                              }`}
                            >
                              <div className="dfac1">
                                <div className="paa-tag-button">
                                  <div>
                                    {item?.enable == true ? (
                                      item?.tag ? (
                                        <div
                                          style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "5px",
                                          }}
                                        >
                                          {!checkLuIdExists(item?.lu_id) && (
                                            // <div>
                                            //   <Image
                                            //     src={lucircle}
                                            //     width={30}
                                            //     height={30}
                                            //   />
                                            // </div>
                                            <div className="locktooltip-container-click">
                                              <div
                                                // ref={iconRef}
                                                // onClick={(e) => handleTooltipClick(item.lu_id, e)}
                                                ref={(el) =>
                                                  (iconRefs.current[
                                                    `${item.lu_id}_${index}_${itemIndex}`
                                                  ] = el)
                                                }
                                                onClick={(e) =>
                                                  handleTooltipClick(
                                                    item.lu_id,
                                                    index,
                                                    itemIndex,
                                                    e
                                                  )
                                                }
                                                style={{ cursor: "pointer" }}
                                              >
                                                <Image
                                                  src={lucircle}
                                                  width={30}
                                                  height={30}
                                                />
                                              </div>
                                              {activeTooltip ===
                                                `${item.lu_id}_${index}_${itemIndex}` && (
                                                <div
                                                  className="locktooltip-click1"
                                                  ref={tooltipRef}
                                                  style={{
                                                    top: "40px",
                                                    left: "110px",
                                                  }}
                                                >
                                                  <div
                                                    style={{
                                                      display: "flex",
                                                      alignItems: "flex-start",
                                                      flexDirection: "row",
                                                      gap: "5px",
                                                    }}
                                                  >
                                                    <div className="cardimg">
                                                      <Image
                                                        src={lucircle}
                                                        alt="Subject Icon"
                                                        width={25}
                                                        height={25}
                                                      />
                                                    </div>
                                                    <div className="locktooltip-content">
                                                      <p>
                                                        This is a prior
                                                        knowledge concept that
                                                        you need to learn first
                                                        to understand this
                                                        topic.
                                                      </p>
                                                    </div>
                                                  </div>
                                                </div>
                                              )}
                                            </div>
                                          )}
                                          <button
                                            className={
                                              item?.tag === "Proficient"
                                                ? "std-proficient"
                                                : item?.tag === "Need Practice"
                                                ? "needspractice"
                                                : ""
                                            }
                                          >
                                            {item?.tag}
                                          </button>
                                        </div>
                                      ) : null
                                    ) : (
                                      <button className="lockedPaa">
                                        Locked
                                      </button>
                                    )}
                                  </div>
                                  <div>
                                    {/* Resourcebox
                              LockedPaa */}
                                    {item?.enable == false && (
                                      <Image
                                        src={LockedPaa}
                                        width={30}
                                        height={30}
                                      />
                                    )}
                                  </div>
                                </div>

                                <p className="topcard-txt">{item.lu_name}</p>
                              </div>
                            </div>
                          </div>
                        )}

                        {itemIndex > 0 && (
                          <div className="d-flex feedback-needscard1">
                            <div
                              className="flexarrow"
                              style={{
                                top: "-170px",
                                left: "30px",
                              }}
                            >
                              <Image
                                src={
                                  paaData?.data?.version == 2
                                    ? v2BoosterUpBigArrow
                                    : BoosterUpBigArrow
                                }
                                alt="Coin Icon"
                              />
                            </div>
                            <div
                              // ${item?.enable ? "" : "bggrey"}
                              className={`booster-feedback-topcard3
                                ${
                                  item?.enable == false
                                    ? "lockedPaa-card"
                                    : item?.tag === "Proficient"
                                    ? item?.lu_id === borderCardLu
                                      ? "proficient-card proficient-card-border"
                                      : "proficient-card"
                                    : item?.tag === "Need Practice"
                                    ? item?.lu_id === borderCardLu
                                      ? "needspractice-card needspractice-card-border"
                                      : "needspractice-card"
                                    : ""
                                }`}
                            >
                              <div className="dfac1">
                                {/* {item?.tag ? (
                                  <button
                                    className={
                                      item?.tag == "Proficient"
                                        ? "proficient"
                                        : item?.tag == "Need Practice"
                                        ? "needspractice"
                                        : ""
                                    }
                                  >
                                    {item?.tag}
                                  </button>
                                ) : null} */}

                                <div className="paa-tag-button">
                                  <div>
                                    {item?.enable == true ? (
                                      item?.tag ? (
                                        <div
                                          style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "5px",
                                          }}
                                        >
                                          {!checkLuIdExists(item?.lu_id) && (
                                            // <div>
                                            //   <Image
                                            //     src={lucircle}
                                            //     width={30}
                                            //     height={30}
                                            //   />
                                            // </div>
                                            <div className="locktooltip-container-click">
                                              <div
                                                // ref={iconRef}
                                                // onClick={(e) => handleTooltipClick(item.lu_id, e)}
                                                ref={(el) =>
                                                  (iconRefs.current[
                                                    `${item.lu_id}_${index}_${itemIndex}`
                                                  ] = el)
                                                }
                                                onClick={(e) =>
                                                  handleTooltipClick(
                                                    item.lu_id,
                                                    index,
                                                    itemIndex,
                                                    e
                                                  )
                                                }
                                                style={{ cursor: "pointer" }}
                                              >
                                                <Image
                                                  src={lucircle}
                                                  width={30}
                                                  height={30}
                                                />
                                              </div>
                                              {activeTooltip ===
                                                `${item.lu_id}_${index}_${itemIndex}` && (
                                                <div
                                                  className="locktooltip-click1"
                                                  ref={tooltipRef}
                                                  style={{
                                                    top: "40px",
                                                    left: "110px",
                                                  }}
                                                >
                                                  <div
                                                    style={{
                                                      display: "flex",
                                                      alignItems: "flex-start",
                                                      flexDirection: "row",
                                                      gap: "5px",
                                                    }}
                                                  >
                                                    <div className="cardimg">
                                                      <Image
                                                        src={lucircle}
                                                        alt="Subject Icon"
                                                        width={25}
                                                        height={25}
                                                      />
                                                    </div>
                                                    <div className="locktooltip-content">
                                                      <p>
                                                        This is a prior
                                                        knowledge concept that
                                                        you need to learn first
                                                        to understand this
                                                        topic.
                                                      </p>
                                                    </div>
                                                  </div>
                                                </div>
                                              )}
                                            </div>
                                          )}
                                          <button
                                            className={
                                              item?.tag === "Proficient"
                                                ? "std-proficient"
                                                : item?.tag === "Need Practice"
                                                ? "needspractice"
                                                : ""
                                            }
                                          >
                                            {item?.tag}
                                          </button>
                                        </div>
                                      ) : null
                                    ) : (
                                      <button className="lockedPaa">
                                        Locked
                                      </button>
                                    )}
                                  </div>

                                  <div>
                                    {/* Resourcebox
LockedPaa */}
                                    {item?.enable == false && (
                                      <Image
                                        src={LockedPaa}
                                        width={30}
                                        height={30}
                                      />
                                    )}
                                  </div>
                                </div>
                                <p className="topcard-txt">{item.lu_name}</p>
                              </div>
                            </div>
                          </div>
                        )}

                        {Array.isArray(item?.child) &&
                          item?.child.map((itemchild, itemIndexchild) => {
                            return (
                              <div key={itemIndexchild}>
                                {itemIndexchild == 0 && (
                                  <div className="d-flex feedback-needscard1">
                                    <div
                                      className="flexarrow"
                                      style={{ top: "-20px", left: "30px" }}
                                    >
                                      <Image
                                        src={
                                          paaData?.data?.version == 2
                                            ? v2BoosterUpArrow
                                            : BoosterUpArrow
                                        }
                                        alt="Coin Icon"
                                      />
                                    </div>

                                    <div
                                      // ${itemchild?.enable ? "" : "bggrey"}
                                      className={`${
                                        {
                                          0: "booster-feedback-topcard4 ",
                                          1: "booster-feedback-topcard5 ",
                                          2: "booster-feedback-topcard6 ",
                                        }[itemIndexchild] || ""
                                      } ${
                                        itemchild?.enable == false
                                          ? "lockedPaa-card"
                                          : itemchild?.tag === "Proficient"
                                          ? itemchild?.lu_id === borderCardLu
                                            ? "proficient-card proficient-card-border"
                                            : "proficient-card"
                                          : itemchild?.tag === "Need Practice"
                                          ? itemchild?.lu_id === borderCardLu
                                            ? "needspractice-card needspractice-card-border"
                                            : "needspractice-card"
                                          : ""
                                      }`}
                                    >
                                      <div className="dfac1">
                                        {/* {itemchild?.tag ? (
                                          <button
                                            className={
                                              itemchild?.tag == "Proficient"
                                                ? "proficient"
                                                : itemchild?.tag ==
                                                  "Need Practice"
                                                ? "needspractice"
                                                : ""
                                            }
                                          >
                                            {itemchild?.tag}
                                          </button>
                                        ) : null} */}

                                        <div className="paa-tag-button">
                                          <div>
                                            {itemchild?.enable == true ? (
                                              itemchild?.tag ? (
                                                <div
                                                  style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: "5px",
                                                  }}
                                                >
                                                  {!checkLuIdExists(
                                                    itemchild?.lu_id
                                                  ) && (
                                                    // <div>
                                                    //   <Image
                                                    //     src={lucircle}
                                                    //     width={30}
                                                    //     height={30}
                                                    //   />
                                                    // </div>
                                                    <div className="locktooltip-container-click">
                                                      <div
                                                        // ref={iconRef}
                                                        // onClick={(e) => handleTooltipClick(itemchild.lu_id, e)}
                                                        ref={(el) =>
                                                          (iconRefs.current[
                                                            `${itemchild.lu_id}_${itemIndex}_${itemIndexchild}`
                                                          ] = el)
                                                        }
                                                        onClick={(e) =>
                                                          handleTooltipClick(
                                                            itemchild.lu_id,
                                                            itemIndex,
                                                            itemIndexchild,
                                                            e
                                                          )
                                                        }
                                                        style={{
                                                          cursor: "pointer",
                                                        }}
                                                      >
                                                        <Image
                                                          src={lucircle}
                                                          width={30}
                                                          height={30}
                                                        />
                                                      </div>
                                                      {activeTooltip ===
                                                        `${itemchild.lu_id}_${itemIndex}_${itemIndexchild}` && (
                                                        <div
                                                          className="locktooltip-click1"
                                                          ref={tooltipRef}
                                                          style={{
                                                            top: "40px",
                                                            left: "110px",
                                                          }}
                                                        >
                                                          <div
                                                            style={{
                                                              display: "flex",
                                                              alignItems:
                                                                "flex-start",
                                                              flexDirection:
                                                                "row",
                                                              gap: "5px",
                                                            }}
                                                          >
                                                            <div className="cardimg">
                                                              <Image
                                                                src={lucircle}
                                                                alt="Subject Icon"
                                                                width={25}
                                                                height={25}
                                                              />
                                                            </div>
                                                            <div className="locktooltip-content">
                                                              <p>
                                                                This is a prior
                                                                knowledge
                                                                concept that you
                                                                need to learn
                                                                first to
                                                                understand this
                                                                topic.
                                                              </p>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      )}
                                                    </div>
                                                  )}
                                                  <button
                                                    className={
                                                      itemchild?.tag ===
                                                      "Proficient"
                                                        ? "std-proficient"
                                                        : itemchild?.tag ===
                                                          "Need Practice"
                                                        ? "needspractice"
                                                        : ""
                                                    }
                                                  >
                                                    {itemchild?.tag}
                                                  </button>
                                                </div>
                                              ) : null
                                            ) : (
                                              <button className="lockedPaa">
                                                Locked
                                              </button>
                                            )}
                                          </div>

                                          <div>
                                            {/* Resourcebox
LockedPaa */}
                                            {itemchild?.enable == false && (
                                              <Image
                                                src={LockedPaa}
                                                width={30}
                                                height={30}
                                              />
                                            )}
                                          </div>
                                        </div>
                                        <p className="topcard-txt">
                                          {itemchild.lu_name}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                )}

                                {itemIndexchild > 0 && (
                                  <div className="d-flex feedback-needscard1">
                                    <div
                                      className="flexarrow"
                                      style={{
                                        top: "-170px",
                                        left: "30px",
                                      }}
                                    >
                                      <Image
                                        src={
                                          paaData?.data?.version == 2
                                            ? v2BoosterUpBigArrow
                                            : BoosterUpBigArrow
                                        }
                                        alt="Coin Icon"
                                      />
                                    </div>
                                    <div
                                      //  ${                                   itemchild?.enable ? "" : "bggrey"
                                      //  }
                                      className={`booster-feedback-topcard4
                                        ${
                                          itemchild?.enable == false
                                            ? "lockedPaa-card"
                                            : itemchild?.tag === "Proficient"
                                            ? itemchild?.lu_id === borderCardLu
                                              ? "proficient-card proficient-card-border"
                                              : "proficient-card"
                                            : itemchild?.tag === "Need Practice"
                                            ? itemchild?.lu_id === borderCardLu
                                              ? "needspractice-card needspractice-card-border"
                                              : "needspractice-card"
                                            : ""
                                        }`}
                                    >
                                      <div className="dfac1">
                                        {/* {itemchild?.tag ? (
                                          <button
                                            className={
                                              itemchild?.tag == "Proficient"
                                                ? "proficient"
                                                : itemchild?.tag ==
                                                  "Need Practice"
                                                ? "needspractice"
                                                : ""
                                            }
                                          >
                                            {itemchild?.tag}
                                          </button>
                                        ) : null} */}

                                        <div className="paa-tag-button">
                                          <div>
                                            {itemchild?.enable == true ? (
                                              itemchild?.tag ? (
                                                <div
                                                  style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: "5px",
                                                  }}
                                                >
                                                  {!checkLuIdExists(
                                                    itemchild?.lu_id
                                                  ) && (
                                                    // <div>
                                                    //   <Image
                                                    //     src={lucircle}
                                                    //     width={30}
                                                    //     height={30}
                                                    //   />
                                                    // </div>
                                                    <div className="locktooltip-container-click">
                                                      <div
                                                        // ref={iconRef}
                                                        // onClick={(e) => handleTooltipClick(itemchild.lu_id, e)}
                                                        ref={(el) =>
                                                          (iconRefs.current[
                                                            `${itemchild.lu_id}_${itemIndex}_${itemIndexchild}`
                                                          ] = el)
                                                        }
                                                        onClick={(e) =>
                                                          handleTooltipClick(
                                                            itemchild.lu_id,
                                                            itemIndex,
                                                            itemIndexchild,
                                                            e
                                                          )
                                                        }
                                                        style={{
                                                          cursor: "pointer",
                                                        }}
                                                      >
                                                        <Image
                                                          src={lucircle}
                                                          width={30}
                                                          height={30}
                                                        />
                                                      </div>
                                                      {activeTooltip ===
                                                        `${itemchild.lu_id}_${itemIndex}_${itemIndexchild}` && (
                                                        <div
                                                          className="locktooltip-click1"
                                                          ref={tooltipRef}
                                                          style={{
                                                            top: "40px",
                                                            left: "110px",
                                                          }}
                                                        >
                                                          <div
                                                            style={{
                                                              display: "flex",
                                                              alignItems:
                                                                "flex-start",
                                                              flexDirection:
                                                                "row",
                                                              gap: "5px",
                                                            }}
                                                          >
                                                            <div className="cardimg">
                                                              <Image
                                                                src={lucircle}
                                                                alt="Subject Icon"
                                                                width={25}
                                                                height={25}
                                                              />
                                                            </div>
                                                            <div className="locktooltip-content">
                                                              <p>
                                                                This is a prior
                                                                knowledge
                                                                concept that you
                                                                need to learn
                                                                first to
                                                                understand this
                                                                topic.
                                                              </p>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      )}
                                                    </div>
                                                  )}
                                                  <button
                                                    className={
                                                      itemchild?.tag ===
                                                      "Proficient"
                                                        ? "std-proficient"
                                                        : itemchild?.tag ===
                                                          "Need Practice"
                                                        ? "needspractice"
                                                        : ""
                                                    }
                                                  >
                                                    {itemchild?.tag}
                                                  </button>
                                                </div>
                                              ) : null
                                            ) : (
                                              <button className="lockedPaa">
                                                Locked
                                              </button>
                                            )}
                                          </div>

                                          <div>
                                            {/* Resourcebox
LockedPaa */}
                                            {itemchild?.enable == false && (
                                              <Image
                                                src={LockedPaa}
                                                width={30}
                                                height={30}
                                              />
                                            )}
                                          </div>
                                        </div>
                                        <p className="topcard-txt">
                                          {itemchild.lu_name}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                )}

                                {Array.isArray(itemchild?.child) &&
                                  itemchild?.child.map((sub, itemsub) => {
                                    return (
                                      <div key={itemsub}>
                                        {itemsub == 0 && (
                                          <div className="d-flex feedback-needscard1">
                                            <div
                                              className="flexarrow"
                                              style={{
                                                top: "-20px",
                                                left: "30px",
                                              }}
                                            >
                                              <Image
                                                src={
                                                  paaData?.data?.version == 2
                                                    ? v2BoosterUpArrow
                                                    : BoosterUpArrow
                                                }
                                                alt="Coin Icon"
                                              />
                                            </div>

                                            <div
                                              // ${sub?.enable ? "" : "bggrey"}
                                              className={`${
                                                {
                                                  0: "booster-feedback-topcard5 ",
                                                  1: "booster-feedback-topcard6 ",
                                                  2: "booster-feedback-topcard7 ",
                                                }[itemsub] || ""
                                              }${
                                                sub?.enable == false
                                                  ? "lockedPaa-card"
                                                  : sub?.tag === "Proficient"
                                                  ? sub?.lu_id === borderCardLu
                                                    ? "proficient-card proficient-card-border"
                                                    : "proficient-card"
                                                  : sub?.tag === "Need Practice"
                                                  ? sub?.lu_id === borderCardLu
                                                    ? "needspractice-card needspractice-card-border"
                                                    : "needspractice-card"
                                                  : ""
                                              } 
                                             
                                              
                                              `}
                                            >
                                              <div className="dfac1">
                                                {/* {sub?.tag ? (
                                                  <button
                                                    className={
                                                      sub?.tag == "Proficient"
                                                        ? "proficient"
                                                        : sub?.tag ==
                                                          "Need Practice"
                                                        ? "needspractice"
                                                        : ""
                                                    }
                                                  >
                                                    {sub?.tag}
                                                  </button>
                                                ) : null}
                                                 */}
                                                <div className="paa-tag-button">
                                                  <div>
                                                    {sub?.enable == true ? (
                                                      sub?.tag ? (
                                                        <div
                                                          style={{
                                                            display: "flex",
                                                            alignItems:
                                                              "center",
                                                            gap: "5px",
                                                          }}
                                                        >
                                                          {!checkLuIdExists(
                                                            sub?.lu_id
                                                          ) && (
                                                            // <div>
                                                            //   <Image
                                                            //     src={lucircle}
                                                            //     width={30}
                                                            //     height={30}
                                                            //   />
                                                            // </div>
                                                            <div className="locktooltip-container-click">
                                                              <div
                                                                // ref={iconRef}
                                                                // onClick={(e) => handleTooltipClick(sub.lu_id, e)}
                                                                ref={(el) =>
                                                                  (iconRefs.current[
                                                                    `${sub.lu_id}_${itemIndexchild}_${itemsub}`
                                                                  ] = el)
                                                                }
                                                                onClick={(e) =>
                                                                  handleTooltipClick(
                                                                    sub.lu_id,
                                                                    itemIndexchild,
                                                                    itemsub,
                                                                    e
                                                                  )
                                                                }
                                                                style={{
                                                                  cursor:
                                                                    "pointer",
                                                                }}
                                                              >
                                                                <Image
                                                                  src={lucircle}
                                                                  width={30}
                                                                  height={30}
                                                                />
                                                              </div>
                                                              {activeTooltip ===
                                                                `${sub.lu_id}_${itemIndexchild}_${itemsub}` && (
                                                                <div
                                                                  className="locktooltip-click1"
                                                                  ref={
                                                                    tooltipRef
                                                                  }
                                                                  style={{
                                                                    top: "40px",
                                                                    left: "110px",
                                                                  }}
                                                                >
                                                                  <div
                                                                    style={{
                                                                      display:
                                                                        "flex",
                                                                      alignItems:
                                                                        "flex-start",
                                                                      flexDirection:
                                                                        "row",
                                                                      gap: "5px",
                                                                    }}
                                                                  >
                                                                    <div className="cardimg">
                                                                      <Image
                                                                        src={
                                                                          lucircle
                                                                        }
                                                                        alt="Subject Icon"
                                                                        width={
                                                                          25
                                                                        }
                                                                        height={
                                                                          25
                                                                        }
                                                                      />
                                                                    </div>
                                                                    <div className="locktooltip-content">
                                                                      <p>
                                                                        This is
                                                                        a prior
                                                                        knowledge
                                                                        concept
                                                                        that you
                                                                        need to
                                                                        learn
                                                                        first to
                                                                        understand
                                                                        this
                                                                        topic.
                                                                      </p>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              )}
                                                            </div>
                                                          )}
                                                          <button
                                                            className={
                                                              sub?.tag ===
                                                              "Proficient"
                                                                ? "std-proficient"
                                                                : sub?.tag ===
                                                                  "Need Practice"
                                                                ? "needspractice"
                                                                : ""
                                                            }
                                                          >
                                                            {sub?.tag}
                                                          </button>
                                                        </div>
                                                      ) : null
                                                    ) : (
                                                      <button className="lockedPaa">
                                                        Locked
                                                      </button>
                                                    )}
                                                  </div>

                                                  <div>
                                                    {/* Resourcebox
LockedPaa */}
                                                    {sub?.enable == false && (
                                                      <Image
                                                        src={LockedPaa}
                                                        width={30}
                                                        height={30}
                                                      />
                                                    )}
                                                  </div>
                                                </div>
                                                <p className="topcard-txt">
                                                  {sub.lu_name}
                                                </p>
                                              </div>
                                            </div>
                                          </div>
                                        )}

                                        {itemsub > 0 && (
                                          <div className="d-flex feedback-needscard1">
                                            <div
                                              className="flexarrow"
                                              style={{
                                                top: "-170px",
                                                left: "30px",
                                              }}
                                            >
                                              <Image
                                                src={
                                                  paaData?.data?.version == 2
                                                    ? v2BoosterUpBigArrow
                                                    : BoosterUpBigArrow
                                                }
                                                alt="Coin Icon"
                                              />
                                            </div>
                                            <div
                                              //  ${
                                              //   sub?.enable ? "" : "bggrey"
                                              // }
                                              className={`booster-feedback-topcard5  
                                                ${
                                                  sub?.enable == false
                                                    ? "lockedPaa-card"
                                                    : sub?.tag === "Proficient"
                                                    ? sub?.lu_id ===
                                                      borderCardLu
                                                      ? "proficient-card proficient-card-border"
                                                      : "proficient-card"
                                                    : sub?.tag ===
                                                      "Need Practice"
                                                    ? sub?.lu_id ===
                                                      borderCardLu
                                                      ? "needspractice-card needspractice-card-border"
                                                      : "needspractice-card"
                                                    : ""
                                                } 
                                               
                                              `}
                                            >
                                              <div className="dfac1">
                                                {/* {sub?.tag ? (
                                                  <button
                                                    className={
                                                      sub?.tag == "Proficient"
                                                        ? "proficient"
                                                        : sub?.tag ==
                                                          "Need Practice"
                                                        ? "needspractice"
                                                        : ""
                                                    }
                                                  >
                                                    {sub?.tag}
                                                  </button>
                                                ) : null} */}
                                                <div className="paa-tag-button">
                                                  <div>
                                                    {sub?.enable == true ? (
                                                      sub?.tag ? (
                                                        <div
                                                          style={{
                                                            display: "flex",
                                                            alignItems:
                                                              "center",
                                                            gap: "5px",
                                                          }}
                                                        >
                                                          {!checkLuIdExists(
                                                            sub?.lu_id
                                                          ) && (
                                                            // <div>
                                                            //   <Image
                                                            //     src={lucircle}
                                                            //     width={30}
                                                            //     height={30}
                                                            //   />
                                                            // </div>
                                                            <div className="locktooltip-container-click">
                                                              <div
                                                                // ref={iconRef}
                                                                // onClick={(e) => handleTooltipClick(sub.lu_id, e)}
                                                                ref={(el) =>
                                                                  (iconRefs.current[
                                                                    `${sub.lu_id}_${itemIndexchild}_${itemsub}`
                                                                  ] = el)
                                                                }
                                                                onClick={(e) =>
                                                                  handleTooltipClick(
                                                                    sub.lu_id,
                                                                    itemIndexchild,
                                                                    itemsub,
                                                                    e
                                                                  )
                                                                }
                                                                style={{
                                                                  cursor:
                                                                    "pointer",
                                                                }}
                                                              >
                                                                <Image
                                                                  src={lucircle}
                                                                  width={30}
                                                                  height={30}
                                                                />
                                                              </div>
                                                              {activeTooltip ===
                                                                `${sub.lu_id}_${itemIndexchild}_${itemsub}` && (
                                                                <div
                                                                  className="locktooltip-click1"
                                                                  ref={
                                                                    tooltipRef
                                                                  }
                                                                  style={{
                                                                    top: "40px",
                                                                    left: "110px",
                                                                  }}
                                                                >
                                                                  <div
                                                                    style={{
                                                                      display:
                                                                        "flex",
                                                                      alignItems:
                                                                        "flex-start",
                                                                      flexDirection:
                                                                        "row",
                                                                      gap: "5px",
                                                                    }}
                                                                  >
                                                                    <div className="cardimg">
                                                                      <Image
                                                                        src={
                                                                          lucircle
                                                                        }
                                                                        alt="Subject Icon"
                                                                        width={
                                                                          25
                                                                        }
                                                                        height={
                                                                          25
                                                                        }
                                                                      />
                                                                    </div>
                                                                    <div className="locktooltip-content">
                                                                      <p>
                                                                        This is
                                                                        a prior
                                                                        knowledge
                                                                        concept
                                                                        that you
                                                                        need to
                                                                        learn
                                                                        first to
                                                                        understand
                                                                        this
                                                                        topic.
                                                                      </p>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              )}
                                                            </div>
                                                          )}
                                                          <button
                                                            className={
                                                              sub?.tag ===
                                                              "Proficient"
                                                                ? "std-proficient"
                                                                : sub?.tag ===
                                                                  "Need Practice"
                                                                ? "needspractice"
                                                                : ""
                                                            }
                                                          >
                                                            {sub?.tag}
                                                          </button>
                                                        </div>
                                                      ) : null
                                                    ) : (
                                                      <button className="lockedPaa">
                                                        Locked
                                                      </button>
                                                    )}
                                                  </div>

                                                  <div>
                                                    {/* Resourcebox
LockedPaa */}
                                                    {sub?.enable == false && (
                                                      <Image
                                                        src={LockedPaa}
                                                        width={30}
                                                        height={30}
                                                      />
                                                    )}
                                                  </div>
                                                </div>
                                                <p className="topcard-txt">
                                                  {sub.lu_name}
                                                </p>
                                              </div>
                                            </div>
                                          </div>
                                        )}
                                      </div>
                                    );
                                  })}
                              </div>
                            );
                          })}
                      </div>
                    );
                  })}
              </div>
            );
          })}
        </div>
      </div>

      <div className="btn-container" style={{ marginTop: "50px" }}>
        {paaData?.data?.topic_bar?.label < 3 &&
          (paaData?.data?.review ? (
            <>
              {quizlength < 1 && paaData?.data?.version == 2 && <div></div>}
              {/* <button className="btn-lft" onClick={handleReview}> */}
              <button
                className={
                  paaData?.data?.version == 2 ? "v2-btn-lft" : "btn-lft"
                }
                onClick={handleReview}
              >
                Review My Attempt
              </button>
            </>
          ) : (
            <div></div>
          ))}

        {paaData?.data?.topic_bar?.label == 3 ? (
          paaData?.data?.review ? (
            <>
              <div></div>
              <button
                className={
                  paaData?.data?.version == 2 ? "v2-btn-lft" : "btn-lft"
                }
                onClick={paaData?.data?.review ? handleReview : null}
              >
                Review My Attempt
              </button>
            </>
          ) : (
            <div></div>
          )
        ) : quizlength > 0 && paaData?.data?.booster_enable ? (
          <button
            className={paaData?.data?.version == 2 ? "v2-btn-rgt" : "btn-rgt"}
            onClick={handleBoostClick}
          >
            {paaData?.data?.version == 2 ? "Boost to Mastery" : "Boost"}
          </button>
        ) : (
          !(quizlength < 1 && paaData?.data?.version === 2) && (
            // <button className="btn-rgt" onClick={handleBoostClickpopup}>
            <button className="btn-rgt" onClick={handleBoostClickpopup}>
              Boost
            </button>
          )
        )}
      </div>

      {/* <button
              className={!(quizlength < 1 && paaData?.data?.version == 2) ? "v2-btn-rgt" : "btn-rgt"}
              onClick={handleBoostClickpopup}
            >
              Boost
            </button> */}
      {/* v2-btn-rgt */}
      {infoCoin && (
        // <div className="popup-overlay" onClick={() => setInfoCoin(false)}>
        //   <div className=" bosster-gini-popup-box bg-gradian backgroundImage4">
        //     <div
        //       className="popup-header"
        //       style={{ justifyContent: "space-between" }}
        //     >
        //       <div className="popup-header-left"></div>
        //       <button
        //         className="close-btn"
        //         style={{ position: "relative" }}
        //         onClick={() => setInfoCoin(false)}
        //       >
        //         <RxCross2 />
        //       </button>
        //     </div>
        //   </div>
        // </div>
        <div className="popup-overlay" onClick={() => setInfoCoin(false)}>
          <div className=" bosster-gini-popup-box bg-gradian backgroundImage4">
            <div
              className="popup-header"
              style={{ justifyContent: "space-between" }}
            >
              <div className="popup-header-left"></div>
              <button
                className="close-btn"
                style={{ position: "relative" }}
                onClick={() => setInfoCoin(false)}
              >
                <RxCross2 />
              </button>
            </div>
            <div
              style={{
                textAlign: "center",
                width: "80%",
                position: "relative",
                left: "70px",
                top: "-35px",
              }}
            >
              <h2 style={{ fontWeight: "bold" , fontSize:'20px' , marginBottom:'10px'}}>Great job growing so far!</h2>
              <p style={{ color: "#5E5E5E", fontSize: '14px' , marginBottom:'20px'}}>
                Prepare and revise this topic while you wait, your booster will
                be back soon.
              </p>
              <div className="popup-timer-container">
                <div className="popup-timer-box">{hours}</div>
                <div className="popup-timer-dot">:</div>
                <div className="popup-timer-box">{minutes}</div>
                <div className="popup-timer-dot">:</div>
                <div className="popup-timer-box">{seconds}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {boosterVideocardpopup && (
        <div className="popup-overlay">
          <div
            className="quiz-popup-box"
            style={{ minWidth: "450px", minHeight: "350px" }}
          >
            <div
              className="popup-header"
              style={{ justifyContent: "space-between" }}
            >
              <div className="popup-header-left">
                <h3
                  style={{
                    textAlign: "left",
                    marginBottom: 12,
                  }}
                >
                  Difference between temperature and thermometers (LU Name)
                </h3>
              </div>
              <button
                className="close-btn"
                style={{ position: "relative" }}
                onClick={() => setboosterVideocardpopup(false)}
              >
                <RxCross2 />
              </button>
            </div>
            <div className="orange-button-container">
              <button className="orange-button">Needs Practice</button>
            </div>
            <div className="learning-resources">
              <div className="resource-card">
                <Image
                  src={BoosterPopupVideo}
                  alt="Watch Video"
                  width={90}
                  height={90}
                />
                <div style={{ fontWeight: "bold" }}>Watch Video</div>
              </div>
              <div className="resource-card">
                <Image
                  src={BoosterPopupFlashcard}
                  alt="View Flashcard"
                  width={90}
                  height={90}
                />
                <div style={{ fontWeight: "bold" }}>View Flashcard</div>
              </div>
            </div>
            <div className="prepare-text">
              <p>Prepare this concept first to ace the Booster!</p>
            </div>
            <div className="quiz-popup-btn" style={{ marginTop: "40px" }}>
              <button className="btn-rgt" style={{ width: "100%" }}>
                Start Booster
              </button>
            </div>
          </div>
        </div>
      )}

      {advancedChallenges && (
        <div className="popup-overlay">
          <div
            className="quiz-popup-box bg-gradian backgroundImage5"
            style={{ width: "400px", minHeight: "400px" }}
            ref={popupRef}
          >
            <div
              className="popup-header"
              style={{ justifyContent: "space-between" }}
            >
              <h3> Hey Explorer! </h3>
              <button
                className="close-btn"
                style={{ position: "relative" }}
                onClick={() => setAdvancedChallenges(false)}
              >
                <RxCross2 />
              </button>
            </div>
            <div className="notassignedpopupimg">
              <Image
                src={
                  progressLevel == 0
                    ? SaplingPopup
                    : progressLevel == 1
                    ? PlantPopup
                    : progressLevel == 2
                    ? TreePopup
                    : progressLevel == 3
                    ? MasterPopup
                    : SaplingPopup
                }
                alt="TreePopup"
                className="progress-popup-icon"
              />
            </div>
            {/* <div className="button-icon" style={{ marginTop: "30px" }}>
  <p style={{fontWeight:"700" , width:'70%' , margin:'0 auto'}}>You are doing great!</p>
  <p> You are Proficient with a solid grasp of all concepts.
    Now is the time to push yourself with advanced challenges and aim for Mastery.</p>
</div> */}

            <div className="button-icon" style={{ marginTop: "30px" }}>
              <p style={{ fontWeight: "700", width: "70%", margin: "0 auto" }}>
                {progressLevel === 0
                  ? "You're just getting started!"
                  : progressLevel === 1
                  ? "You're almost there!"
                  : progressLevel === 2
                  ? "You're doing great!"
                  : progressLevel === 3
                  ? "Outstanding work!"
                  : "You're just getting started!"}
              </p>
              <p
                style={{ width: "80%", margin: "0 auto", textAlign: "center" }}
              >
                {progressLevel === 0
                  ? "You're a Beginner, focus on the concepts that need practice to build a strong foundation."
                  : progressLevel === 1
                  ? "You're at the Developing stage. With a bit more practice on a few concepts, you'll be on your way to becoming Proficient."
                  : progressLevel === 2
                  ? "You're Proficient with a solid grasp of all concepts. Now's the time to push yourself with advanced challenges and aim for Mastery."
                  : progressLevel === 3
                  ? "You're a Master in this topic, showing a strong understanding of both basic and advanced-level questions of all concepts."
                  : "You're a Beginner, focus on the concepts that need practice to build a strong foundation."}
              </p>
            </div>
          </div>
        </div>
      )}

      {isLoader ? <LoaderPaa /> : ""}
    </div>
  );
};

export default BoosterRemedial;
