"use client";
import Image from "next/image";
import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Loader from "../../components/studentcomponent/Loader";
import ProgressPlant from "../../../../public/images/studentimg/ProgressNewPlant.svg";
import ProgressHalfPlant from "../../../../public/images/studentimg/ProgressHalfPlant.svg";
import ProgressTree from "../../../../public/images/studentimg/ProgressNewTree.svg";
import ProgressFruitTree from "../../../../public/images/studentimg/ProgressFruitTree.svg";
import InfoTooltip from "../../../../public/images/studentimg/InfoTooltip.svg";
import NoIcon from "../../../../public/images/studentimg/NoIcon.svg";
import ProficientIcon from "../../../../public/images/studentimg/ProficientIcon.svg";
import BeginnerIcon from "../../../../public/images/studentimg/BeginnerIcon.svg";
import DevelopingIcon from "../../../../public/images/studentimg/DevelopingIcon.svg";
import MasterIcon from "../../../../public/images/studentimg/MasterIcon.svg";
import axiosInstance from "../../auth";
import { RxCross2 } from 'react-icons/rx';
import Bookrocket from "../../../../public/images/studentimg/bookrocket.svg";

const Progress = ({
  progressData,
  setProgressChapterData,
  setProgressChapterDataTab,
  setProgressChapterRight,
  courseId,
  studentId,
  setNewCourseId,
  setProgressCall
}) => {
  const router = useRouter();
  const [isLoader, setIsLoader] = useState(false);
  const studentbaseUrl = process.env.NEXT_PUBLIC_STUDENT_API_URL;
  const [isPopupOpenTooltip, setIsPopupOpenTooltip] = useState(false);
  const [userData, setUserData] = useState([]);
  const [btcpopupstartchapter, setBtcPopupStartChapter] = useState(false);
  const [reamingTopics, setReamingTopics] = useState(0);
  const [popUpStatus, setPopUpStatus] = useState(false);
  const popupStartChapterRef = useRef(null);
  const [btcPopupStartChapterDetails, setBtcPopupStartChapterDetails] = useState([]);
  const [freeTrialBtc2, setFreeTrialBtc2] = useState(false);
// console.log("userData", userData);
  // Mapping sequence values to images
  const imageMap = {
    0: ProgressPlant,
    1: ProgressHalfPlant,
    2: ProgressTree,
    3: ProgressFruitTree,
  };
  const popupRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setIsPopupOpenTooltip(false);
      }
    }

    if (isPopupOpenTooltip) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isPopupOpenTooltip]);

  const handleChapterClick = async (chapter) => {
    setIsLoader(true);
    router.push(
      `/student/progresschapter?chapterid=${chapter.chapter_id}&courseid=${courseId}`
    );
  };

  // Add this useEffect after other useEffect hooks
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

//   try {
//   const userData = localStorage.getItem('userData');
//   if (userData) {
//     const parsedData = JSON.parse(userData);
//     console.log("User Data:", parsedData);
//   } else {
//     console.log("No user data found in localStorage");
//   }
// } catch (error) {
//   console.error("Error parsing user data from localStorage:", error);
// }
// console.log("studentId Data:", studentId);
// console.log("chapter ID:", chapter);

const handleStartChapter = async (btcPopupStartChapterDetails) => {
  try {
    setIsLoader(true);
    const response = await axiosInstance.post('/studentapis/start_chapter', {
      chapter_id: btcPopupStartChapterDetails?.chapter_id,
      course_id: Number(courseId),
      section_id: studentId?.section_id,
      school_id: studentId?.school_id
    });

    if (response.status == 200) {
      // handleChapterClick(chapter);
      setNewCourseId(Number(courseId));
     setProgressCall(prev => prev == 0 ? 1 : 0);
      console.log("Chapter started successfully:", response);

      const fetchUserDetails = async () => {
    try {
      // Check localStorage first
      // const cachedUserData = localStorage.getItem('userData');
      // if (cachedUserData) {
      //   setUserData(JSON.parse(cachedUserData));
      //   return;
      // }

      // If no cached data, make API call
      const response = await axiosInstance.get('/studentapis/fetch_user_detail');
      if (response.data.status == "SUCCESS") {
        // Store in localStorage
        // console.log("User data fetched and stored in localStorage:", response.data.data);
        localStorage.setItem('userData', JSON.stringify(response.data.data));
        setUserData(response.data.data);
        
      } else {
        // setError(response.data.message || "Failed to fetch user details");
      }
    } catch (err) {
      // setError(err.response?.data?.message || "Error fetching user details");
      console.error("Error fetching user details:", err);
    }
  };

  fetchUserDetails();

    }
  } catch (error) {
    console.error('Error starting chapter:', error);
  } finally {
    setIsLoader(false);
    setBtcPopupStartChapter(false);
  }
};



useEffect(() => {
  function handleClickOutside(event) {
    if (
      popupStartChapterRef.current &&
      !popupStartChapterRef.current.contains(event.target)
    ) {
      setBtcPopupStartChapter(false);
    }
  }
  if (btcpopupstartchapter) {
    document.addEventListener("mousedown", handleClickOutside);
  }
  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, [btcpopupstartchapter]);



useEffect(() => {
  // if (progressData && progressData.data) {
    const latestChapter = progressData?.data?.find(chapter => chapter?.latest == true);
    if (latestChapter) {
      console.log('if',progressData);
      console.log("Latest Chapter Data:", latestChapter);
      setPopUpStatus(true);
      const remainingTopics = latestChapter.total_activity - latestChapter.total_activity_completion;
      setReamingTopics(remainingTopics);
    }else {
      console.log('else',progressData);
      setPopUpStatus(false);
      setReamingTopics(0);
    }
  // }
}, [progressData]);

  return (
    <div className="progress-container">
      <h2 className="progresstitle">
        All Chapters ({progressData?.data?.length > 0 ? progressData?.data?.length : 0})
        <div className="std_repo_tooltip-container">
          <button
            onClick={() => setIsPopupOpenTooltip(true)}
            style={{ background: "none", border: "none", cursor: "pointer" }}
          >
            <Image src={InfoTooltip} alt="Info" width={20} height={20} />
          </button>
          {isPopupOpenTooltip && (
            <div className="popup-overlay">
              <div
                ref={popupRef}
                className="quiz-popup-box std_repo_tooltip"
                style={{ width: "450px" }}
              >
                <div className="tooltiphead">
                  <h3>
                    The chapter progress bar shows your performance across
                    topics and how far you’ve progressed in each topic.
                  </h3>
                </div>

                <div
                  className="chart-Legend"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    padding: "5px 0px",
                    maxHeight: "400px",
                    overflowY: "auto",
                  }}
                >
                  {[
                    {
                      icon: NoIcon,
                      title: "Unattempted",
                      desc: "This topic hasn’t been attempted yet.",
                    },
                    {
                      icon: BeginnerIcon,
                      title: "Sapling - Beginner",
                      desc: "You need more practice to understand the basics of this topic.",
                    },
                    {
                      icon: DevelopingIcon,
                      title: "Plant - Developing",
                      desc: "You understand the basics and are making progress.",
                    },
                    {
                      icon: ProficientIcon,
                      title: "Tree - Proficient",
                      desc: "You have a solid grasp and understanding of this topic.",
                    },
                    {
                      icon: MasterIcon,
                      title: "Tree with fruits - Master",
                      desc: "You’ve mastered this topic and can tackle advanced questions.",
                    },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="dfa"
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "10px",
                        borderBottom: "1px solid #D1D1D1",
                        justifyContent: "flex-start",
                      }}
                    >
                      <div className="progress-icon">
                        <Image src={item.icon} alt={item.title} />
                      </div>
                      <div
                        className="df tootltipContentText"
                        style={{ alignItems: "flex-start" }}
                      >
                        <h5>{item.title}</h5>
                        <p>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </h2>

      <div className="chapterList">
        {progressData && progressData.data ? (
          progressData.data.map((chapter, index) => {
            console.log("Chapter Data:", chapter);
            
            
            // const remainingTopics = chapter?.total_activity - chapter?.total_activity_completion;
            // {chapter?.latest == true && setReamingTopics(remainingTopics)}
            const totaltopiccount = chapter?.sequence.length;
            const noAttemptCount = chapter?.sequence?.filter(
              (topic) => topic == -1
            ).length;
            const finalCount = totaltopiccount - noAttemptCount;

            const progressPercentage =
              totaltopiccount == 0 ? 0 : (finalCount / totaltopiccount) * 100;
            const validSequence = chapter.sequence.filter((num) =>
              [0, 1, 2, 3].includes(num)
            );

            return (
              <button
                key={index}
                style={{
                  textDecoration: "none",
                  border: "none",
                  background: "none",
                  cursor:
                    chapter.status === "ongoing" ||
                    chapter.status === "completed"
                      ? "pointer"
                      : "",
                }}
                onClick={() => {
                  if (
                    chapter.status === "ongoing" ||
                    chapter.status === "completed"
                  ) {
                    handleChapterClick(chapter);
                  }
                }}
              >
                <div
                  className={
                    chapter.status == "upcoming"
                      ? "progressCardupcoming"
                      : "progressCard"
                  }
                >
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
                        <span className="chapterTitle">
                          {chapter.chapter_name}
                        </span>
                        {userData?.is_b2c == false ? (
                      chapter.status !== "upcoming" && (
                        <div
                          className={
                            chapter.status === "completed"
                              ? "statusOngoingcompleted"
                              : "statusOngoing"
                          }
                        >
                          {chapter.status == "completed" ? "Assigned" : "Ongoing"}
                        </div>
                      )
                    ) : (
                       chapter.status !== "upcoming" ? (
                        <div
                          className={
                            chapter.status == "completed"
                              ? "statusOngoingcompletedBtC"
                              : "statusOngoingcompletedBtC"
                          }
                        >
                          {chapter.status == "completed" ? "Active Chapter" : "Active Chapter"}
                        </div>
                      ): <div
                          className="b2cStartChapter"
                          onClick={e => {
                            e.stopPropagation();
                            
                            if (userData?.free == true && popUpStatus == true) {
                              setFreeTrialBtc2(true);
                            } else {
                              setBtcPopupStartChapterDetails(chapter);
                              setBtcPopupStartChapter(true);
                            }
                          }}
                        >
                          Start Chapter
                        </div>
                      // <div className="b2cStartChapter" onClick={(e) => {
                      //     e.stopPropagation();
                      //     // handleStartChapter(chapter);
                      //     {userData?.free == false ? setFreeTrialBtc2(true) : setBtcPopupStartChapterDetails(chapter);
                      //     setBtcPopupStartChapter(true);}
                          
                      //   }}>Start Chapter</div>
                      // <button className="b2cStartChapter">Start Chapter</button>
                    )}
                        {/* {userData?.is_b2b == true ? {chapter.status !== "upcoming" && (
                          <div
                            className={
                              chapter.status == "completed"
                                ? "statusOngoingcompleted"
                                : "statusOngoing"
                            }
                          >
                            {chapter.status == "completed"
                              ? "Assigned"
                              : "Ongoing"}
                          </div>
                        )} : <button
                            className="b2cStartChapter"
                          >
                            Start Chapter
                          </button>} */}
                        
                      </div>
                    </div>
                    {chapter.status !== "upcoming" && (
                      <>
                        <p
                          className="quizInfo"
                          style={{ textAlign: "left", margin: "0px" }}
                        >
                          {chapter.total_activity_completion} /{" "}
                          {chapter.total_activity} Topics Attempted{" "}
                        </p>
                      </>
                    )}
                  </div>
                  <div className="progressChapterContent">
                    {validSequence.length > 0 ? (
                      <div
                        className="progressChapterTreeBox"
                        style={{
                          width: `${progressPercentage}%`
                        }}
                      >
                        {validSequence.map((num, i) => (
                          <div
                            key={i}
                            style={{
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              flex: 1,
                            }}
                          >
                            <Image
                              src={imageMap[num]}
                              alt="progress stage"
                              width={30}
                              height={30}
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div style={{ minHeight: "30px" }}></div>
                    )}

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
              </button>
            );
          })
        ) : (
          // <Loader />
          ""
        )}
{(btcpopupstartchapter == true && popUpStatus == false) && (
        <div className="popup-overlay">
            <div className="quiz-popup-box" style={{ maxWidth: "400px" }} ref={popupStartChapterRef}>
              <h3>Ready to try this chapter?</h3>
              <p style={{margin:'25px 0'}}>Make sure you&apos;ve learned it in school first before starting!</p>
              <div className="quiz-popup-btn">
                <button
                  className="cancel-btn" onClick={() => {
                    setBtcPopupStartChapter(false);}
                  }
                >
                  No, Not yet
                </button>
                <button
                  className="yes-btn" onClick={() => {
                    handleStartChapter(btcPopupStartChapterDetails);}
                  }
                >
                  Yes, Start Chapter
                </button>
              </div>
            </div>
          </div>

)}


{freeTrialBtc2 && (<div className="modal-overlay">
            <div className="b2c-modalPopup">
              <div className="popup-header">
                <h2></h2>
                <button
                  className="close-btn"
                  style={{ top: "0px" }}
                  onClick={() => setFreeTrialBtc2(false)}
                >
                  <RxCross2 />
                </button>
              </div>
              <Image
                src={Bookrocket}
                alt="PlantPopup"
                style={{marginTop: "30px"}}
              />
              <div className="popup-content">
                <h3
                  style={{
                    color: "#5E5E5E",
                    marginBottom: "12px",
                    fontSize: "21px",
                    width: "95%",
                    margin: "0 auto",
                  }}
                >
                 You’ve completed the chapter under your free trial.
                </h3>
                <p style={{margin:'10px 0px'}}>Subscribe to unlock the full experience</p>
              </div>
              <div className="popup-footer">
                <button className="understood-btn">Subscribe Now</button>
              </div>
            </div>
          </div>
)}

{(btcpopupstartchapter == true && popUpStatus == true) && (
<div className="popup-overlay">
            <div className="quiz-popup-box" style={{ maxWidth: "400px" }} ref={popupStartChapterRef}>
              <h3>You still have {reamingTopics} quizzes pending for Lines and Angles</h3>
              <p style={{margin:'25px 0'}}>Do you want to finish them now?</p>
              <div className="quiz-popup-btn">
                <button
                  className="cancel-btn" onClick={() => {
                    handleStartChapter(btcPopupStartChapterDetails);}
                  }
                >
                  Start New Chapter
                </button>
                <button
                  className="yes-btn" onClick={() => {
                    setBtcPopupStartChapter(false);}
                  }
                >
                  Yes
                </button>
              </div>
            </div>
          </div>

)}

      </div>
      {isLoader ? <Loader /> : ""}
    </div>
  );
};
export default Progress;
