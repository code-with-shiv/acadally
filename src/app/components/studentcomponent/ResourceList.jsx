"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import backArrowImg from "../../../../public/images/studentimg/left.svg";
import Loader from "./Loader";
import Oops from "../../../../public/images/studentimg/oops.svg";
import Gems from "../../../../public/images/studentimg/Gems.svg";
import ResourceVideo from "../../../../public/images/studentimg/resourceVideo.svg";
import noResources from "../../../../public/images/studentimg/noResources.svg";
import ResourceFlashcard from "../../../../public/images/studentimg/resourceFlashcard.svg";
import ResourceAudio from "../../../../public/images/studentimg/resourceAudio.svg";
import ResourceReview from "../../../../public/images/studentimg/resourceReview.svg";
import { useRouter } from "next/navigation";
import axiosInstance from "../../auth";
import { RxCross2 } from "react-icons/rx";
import ReviewQuest from "../../../../public/images/studentimg/ReviewQuest.svg";
import ReviewBooster from "../../../../public/images/studentimg/ReviewBooster.svg";
import ReviewMilestone from "../../../../public/images/studentimg/ReviewMilestone.svg";
import defaultProfileImage from "../../../../public/images/studentimg/userprofiledefault.svg";
import VideoTime from "../../../../public/images/studentimg/videoTime.svg";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import SavedIcon from "../../../../public/images/studentimg/SavedIcon.svg";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";
import popupImg from "../../../../public/images/studentimg/CoinSparc.svg";
// import ReviewQuest from "../../../../public/images/studentimg/ReviewQuest.svg";
// import ReviewBooster from "../../../../public/images/studentimg/ReviewBooster.svg";
// import ReviewMilestone from "../../../../public/images/studentimg/ReviewMilestone.svg";
import Coin from "../../../../public/images/studentimg/Coin.svg";

import UnlockVideo from "../../../../public/images/studentimg/UnlockVideo.svg";

const ResourceList = ({
  resourceData,
  topicName,
  chapterId,
  courseId,
  sectionId,
  home,
  topicId,
  chapterName,
  schoolId,
  subjectName,
  balanceData,
  setCallBuyHome,
  handleBuyGem,
  resourceValue,
  pageStatus,
  setReCall,
}) => {
  const router = useRouter();
  const [isLoader, setIsloader] = useState(false);
  const [showAttemptPopup, setShowAttemptPopup] = useState(false);
  const [showBoosterPopup, setShowBoosterPopup] = useState(false);
  const [showreviewPopup, setShowReviewPopup] = useState(false);
  const [showUpgardePopup, setShowUpgradePopup] = useState(false);
  const [reviewPopClaimShow, setReviewPopClaimShow] = useState(false);
  const [oopspopShow, setOopspopShow] = useState(false);
  const oopsPopupRef = useRef(null);
  const attemptPopupRef = useRef(null);
  const boosterPopupRef = useRef(null);
  const reviewPopupRef = useRef(null);
  const [showVideoPlayer, setShowVideoPlayer] = useState(false);
  const [showDownloadPopup, setShowDownloadPopup] = useState(false);
  const [currentDownloadIndex, setCurrentDownloadIndex] = useState(0);
  const [cardAnimation, setCardAnimation] = useState(""); // "slide-left" or "slide-right"
  const [isBookmarked, setIsBookmarked] = useState(false);
  console.log("Resource Data:", resourceData);

  // const handleGoBack = () => {
  //   setShowAttemptPopup(true);

  //   {(resourceData?.data[0]?.having_PE ||
  //     resourceData?.data[0]?.having_PAA) && (
  //     <>
  //       {(() => {
  //         if (resourceData?.data[0]?.having_PE) {
  //           setShowAttemptPopup(true);
  //         }else if (
  //           resourceData?.data[0]?.having_PAA &&
  //           resourceData?.data[0]?.topic_state !== "master"
  //         ) {
  //           setShowBoosterPopup(true);
  //         }else{
  //           console.log("No PE or PAA available");
  //           // router.push();
  //           router.push(`/student/resources?chapterid=${chapterId}&sectionid=${sectionId}&courseid=${courseId}&chaptername=${chapterName}&home=${resourceValue}&schoolid=${schoolId}&subjectname=${subjectName}`);
  //         }
  //       })()}
  //     </>
  //   )}

  // }
  const reviewClaimPopupRef = useRef(null);

  useEffect(() => {
    const storedReview = localStorage.getItem("review");
    if (storedReview) {
      setReviewPopClaimShow(true);
    }
  }, []);

  const handleCloseClaimShow = () => {
    const storedReviewClaim = localStorage.getItem("review");

    if (storedReviewClaim) {
      localStorage.setItem("storedReviewclaim", storedReviewClaim);
      setReCall((prevState) => (prevState === 0 ? 1 : 0));
    }
    localStorage.removeItem("review");
    setReviewPopClaimShow(false);
  };

  const handleGoBack = () => {
    const resourceInfo = resourceData?.data[0];

    if (!resourceInfo) {
      handleResourceNavigation();
      return;
    }

    // if (resourceInfo.having_PE ) {
    //   setShowAttemptPopup(true);
    // } else if (resourceInfo.having_PAA && resourceInfo.topic_state !== "master") {
    //   setShowBoosterPopup(true);
    // } else {
    handleResourceNavigation();
    // }
  };

  const handleVideos = () => {
    const resourceInfo = resourceData?.data[0];

    // if (!resourceInfo) {
    //   // handleResourceNavigation();
    //   return;
    // }

    if (resourceInfo.having_PE) {
      setShowAttemptPopup(true);
    } else if (
      resourceInfo.having_PAA &&
      resourceInfo.topic_state !== "master"
    ) {
      setShowBoosterPopup(true);
    } else {
      // handleResourceNavigation();
      setShowVideoPlayer(false);
    }
  };
  // Add this helper function to handle navigation
  const handleResourceNavigation = () => {
    if (pageStatus == "booster") {
      handleBoosterRedirect();
    } else if (pageStatus == "progress") {
      setIsloader(true);
      const queryParams = new URLSearchParams({
        chapterid: chapterId,
        courseid: courseId,
      });
      // pageStatus
      router.push(`/student/progresschapter?${queryParams.toString()}`);
    } else if (pageStatus == "homequest") {
      setIsloader(true);
      // ${topic_id}1
      router.push(`/student?courseId=${courseId}&chapterId=${topicId}1`);
    } else {
      setIsloader(true);
      const queryParams = new URLSearchParams({
        chapterid: chapterId,
        sectionid: sectionId,
        courseid: courseId,
        chaptername: chapterName,
        home: resourceValue,
        schoolid: schoolId,
        subjectname: subjectName,
      });
      // pageStatus
      router.push(`/student/resources?${queryParams.toString()}`);
    }
  };
  const handleQuestQuiz = (
    topicId,
    required_gem,
    rewardAwarded,
    topicName,
    schoolId,
    sectionId,
    is_topic_submit,
    is_topic_saved,
    chapterName,
    subjectName
  ) => {
    // setIsloader(true);
    setIsloader(true);
    const userid = localStorage.getItem("user_id");
    const key = `${userid}_${schoolId}_${chapterId}_${topicId}_Quest`;
    localStorage.removeItem(`quizResponses_${key}`);

    localStorage.setItem("reward_awarded", rewardAwarded);
    // setIsSave(is_topic_saved);
    // setRewardPoint(rewardAwarded);
    // setTopicName(topicName);
    // setHeading("Discover the Explorer Within You!");
    // setSubHeading("Start your quiz if you've studied this topic in class.");
    const totalGems = balanceData?.data?.cur_gems;

    // setGems(required_gem);

    let redirectUrl = `/student/testenvironment?schoolId=${schoolId}&&chapterId=${chapterId}&courseId=${courseId}&sectionId=${sectionId}&startGems=${required_gem}&topicId=${topicId}&popupType=Quest&home=3&resourceValue=${resourceValue}&chapterName=${chapterName}&topic=${topicName}&pagestatus=${pageStatus}&subject=${subjectName}`;
    // setTestUrl(redirectUrl);
    console.log("Redirect URL:", redirectUrl);
    if (is_topic_submit == false && totalGems < required_gem) {
      setIsloader(false);
      setOopspopShow(true);
    } else if (is_topic_submit == false) {
      // setQuestPopShow(true);
      router.push(redirectUrl);
    }
  };
  useEffect(() => {
    function handleClickOutside(event) {
      if (isLoader) {
        return;
      }

      // For oops popup
      if (
        oopspopShow &&
        oopsPopupRef.current &&
        !oopsPopupRef.current.contains(event.target)
      ) {
        setOopspopShow(false);
      }

      // For attempt popup
      if (
        showAttemptPopup &&
        attemptPopupRef.current &&
        !attemptPopupRef.current.contains(event.target)
      ) {
        setShowAttemptPopup(false);
      }

      // For booster popup

      if (
        showBoosterPopup &&
        boosterPopupRef.current &&
        !boosterPopupRef.current.contains(event.target)
      ) {
        setShowBoosterPopup(false);
      }

      if (
        showreviewPopup &&
        reviewPopupRef.current &&
        !reviewPopupRef.current.contains(event.target)
      ) {
        setShowReviewPopup(false);
      }

      if (
        reviewPopClaimShow &&
        reviewClaimPopupRef.current &&
        !reviewClaimPopupRef.current.contains(event.target)
      ) {
        handleCloseClaimShow();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [
    oopspopShow,
    showAttemptPopup,
    showBoosterPopup,
    isLoader,
    reviewPopClaimShow,
  ]);

  //  // Handle outside click for all popups
  //   useEffect(() => {
  //     function handleClickOutside(event) {
  //       if (isLoader) {
  //         return;
  //       }

  //       // For oops popup
  //       if (
  //         oopspopShow &&
  //         oopsPopupRef.current &&
  //         !oopsPopupRef.current.contains(event.target)
  //       ) {
  //         setOopspopShow(false);
  //       }

  //     }

  //     // Add event listener
  //     document.addEventListener("mousedown", handleClickOutside);
  //     return () => {
  //       // Remove event listener on cleanup
  //       document.removeEventListener("mousedown", handleClickOutside);
  //     };
  //   }, [
  //     oopspopShow,
  //     isLoader,
  //   ]);

  // useEffect(() => {
  //   const fetchPAAReview = async () => {
  //     // setIsLoader(true);
  //     try {
  //       const response = await axiosInstance.get(`/studentapis/paa_review_2?chapter_id=${chapterId}&section_id=${sectionId}&course_id=${courseId}&topic_id=${topicId}`
  //       );
  //       console.log("PAA Review Response:", response.data);
  //       if (response.data.status === "Success") {
  //         // setResponseData(response.data.data.question_data);
  //       }
  //     } catch (error) {
  //       console.error("Error fetching PAA review:", error);
  //       // toast.error("Failed to fetch review data", {
  //       //   position: "bottom-center",
  //       //   autoClose: 5000,
  //       //   hideProgressBar: false,
  //       //   closeOnClick: true,
  //       //   pauseOnHover: true,
  //       //   draggable: true,
  //       //   progress: undefined,
  //       //   theme: "colored",
  //       // });
  //     } finally {
  //       // setIsLoader(false);
  //     }
  //   };

  //   if ( schoolId > 0) {
  //     fetchPAAReview();
  //   }
  // }, [chapterId, courseId, sectionId, topicId, schoolId]);

  const handleBoosterRedirect = async () => {
    setIsloader(true);
    const isBoosterlu_ids =
      resourceData?.data[0]?.lus?.map((lu) => lu.lu_id) || [];
    try {
      const response = await axiosInstance.post("/test_generator/start_paa", {
        section_id: sectionId,
        course_id: courseId,
        chapter_id: chapterId,
        topic_id: topicId,
        lu_ids: isBoosterlu_ids,
        subject_name: subjectName,
        chapter_name: chapterName,
        topic_name: topicName,
      });

      if (response.data.status == "Success") {
        localStorage.setItem("paa", JSON.stringify(response.data));
        router.push(
          `/student/booster?home=3&resourceValue=${resourceValue}&pagestatus=${pageStatus}&showstaticpopup=1`
        );
      }
    } catch (error) {
      // setBoosterResponseIsLoader(false);
      // setIsBoosterPopupOpen(false);
      setIsloader(false);
      console.error("Error starting PAA test:", error);
    }
  };

  const reviewCardIcons = {
    PE: ReviewQuest,
    PAA: ReviewBooster,
    CLT: ReviewMilestone,
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleDateString("en-GB");
  };

  const handleReviewClick = (testType) => {
    console.log("testType", testType);
    setIsloader(true);
    if (testType == "PE") {
      router.push(
        `/student/reviewmyattempt?school_id=${schoolId}&section_id=${sectionId}&course_id=${courseId}&test_type=${testType}&chapter_id=${chapterId}&topic_id=${topicId}&home=3&resourceValue=${resourceValue}&chapterName=${chapterName}&topic=${topicName}&pagestatus=${pageStatus}&subject=${subjectName}`
      );
    } else if (testType == "CLT") {
      const lu_ids_on_that_topic =
        resourceData?.data[0]?.lus?.map((lu) => lu.lu_id)?.join(",") || "";
      router.push(
        `/student/reviewquestion?schoolId=${schoolId}&&chapterId=${chapterId}&courseId=${courseId}&sectionId=${sectionId}&home=3&resourceValue=${resourceValue}&topicId=${topicId}&lu_ids=${lu_ids_on_that_topic}&topicname=${topicName}&chapterName=${chapterName}&pagestatus=${pageStatus}&subject=${subjectName}`
      );
    } else if (testType == "PAA") {
      // http://localhost:3000/student/boosterreview?booster_key=342_263_LU001309&chapterid=319&sectionid=12&courseid=14&topicid=342&version=1&home=1
      router.push(
        `/student/boosterreview?&chapterid=${chapterId}&sectionid=${sectionId}&courseid=${courseId}&topicid=${topicId}&home=3&resourceValue=${resourceValue}&pagestatus=${pageStatus}&chapterName=${chapterName}&topic=${topicName}&subject=${subjectName}`
      );
      // router.push(
      //   `/student/reviewquestion?schoolId=${schoolId}&&chapterId=${chapterId}&courseId=${courseId}&sectionId=${sectionId}&home=3&resourceValue=${resourceValue}&topicId=${topicId}&lu_ids=${lu_ids_on_that_topic}&topicname=${topicName}&chapterName=${chapterName}&subject=${subjectName}`
      // );
    }
    // Add your review navigation/action logic here
  };

  // for video
  const videoList =
    resourceData?.data[0]?.video_urls.map((url, index) => ({
      title: `${resourceData.data[0].topic_name} - Part ${index + 1}`,
      videoUrl: url,
    })) || [];

  // const videoList = [
  //     {
  //       title: "Classification of triangles (based on sides)",
  //       videoUrl:
  //         "https://video.gumlet.io/6427d70e5d9d91ad3622f92b/664aea98e3dcc416dca60e88/main.mp4",
  //     },
  //     {
  //       title: "Classification (based on angles)",
  //       videoUrl:
  //         "https://video.gumlet.io/6427d70e5d9d91ad3622f92b/6603ecfec62ba9f5e6ba8c2a/main.mp4",
  //     },
  //     {
  //       title: "Classification of triangles ( angles)",
  //       videoUrl:
  //         "https://video.gumlet.io/6427d70e5d9d91ad3622f92b/6603ecfec62ba9f5e6ba8c2a/main.mp4",
  //     },
  //   ];

  const [current, setCurrent] = useState(0);
  const [thumbnails, setThumbnails] = useState(
    Array(videoList.length).fill("")
  );
  const [durations, setDurations] = useState(Array(videoList.length).fill(""));
  const hiddenVideoRef = useRef(null);

  useEffect(() => {
    videoList.forEach((video, idx) => {
      const vid = document.createElement("video");
      vid.src = video.videoUrl;
      vid.crossOrigin = "anonymous";
      vid.onloadedmetadata = () => {
        // Duration
        const d = vid.duration;
        const min = Math.floor(d / 60);
        const sec = Math.floor(d % 60)
          .toString()
          .padStart(2, "0");
        setDurations((durations) => {
          const copy = [...durations];
          copy[idx] = `${min}:${sec}`;
          return copy;
        });
        // Thumbnail
        vid.currentTime = 3;
      };
      vid.onseeked = () => {
        const canvas = document.createElement("canvas");
        canvas.width = vid.videoWidth;
        canvas.height = vid.videoHeight;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(vid, 0, 0, canvas.width, canvas.height);
        const thumb = canvas.toDataURL("image/png");
        setThumbnails((thumbnails) => {
          const copy = [...thumbnails];
          copy[idx] = thumb;
          return copy;
        });
      };
    });
  }, []);

  // Dummy download cards data (replace with your real data)
  const downloadCards = [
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

  return (
     (resourceData?.data[0]?.video_count == 0 && resourceData?.data[0]?.review_card?.length == 0) ? ( 
      <div className="profile-container">
<div className="profile-back-arrow">
            <span onClick={handleGoBack} style={{ cursor: "pointer" }}>
              <Image src={backArrowImg} alt="Back" />
            </span>
            <h2 className="progresstitle" style={{ margin: "0px" }}>
              {topicName}
            </h2>
          </div>
<div className="popup-center">
    <Image
      src={noResources}
      alt="Readiness Pink"
      className="progress-popup-icon"
      width={250}
      height={250}
    />
  </div>

   <div className="progress-chapter-static-content" width="40%">
     <h3>Hey Explorer!</h3>
     <p>
      Once you attempt quizzes on this topic, you&apos;ll be able to review your attempts here.
       {/* We&apos;re still gathering resources for this topic. Check back soon
      - we&apos;re on it! */}
     </p>
 </div>


     </div>) :
      (<>
    <div className="profile-container">
      {/* <div className="profile-back-arrow">
        <span onClick={handleGoBack} style={{ cursor: "pointer" }}>
          <Image src={backArrowImg} alt="Back" />
        </span>
        <h2 className="progresstitle" style={{ margin: "0px" }}>
          {topicName}
        </h2>
      </div> */}

      {/* <div className="resourcesContainerTopic">
        <div style={{ display: "flex", alignItems: "center" }}>
          <Image
            src={ResourceAudio}
            alt="icon"
            width={120}
            height={100}
            style={{ marginRight: 5 }}
          />
          <div style={{ width: "100%", padding: "20px" }}>
            <div className="resourceTitle">Audio Notes</div>

            <div className="resourceDescription">
              <div className="resourceDescriptionText">
                <p>2 Audio Notes</p>
              </div>

              <button className="viewResourceButton">
                <span>
                  Listen Audios
                  <FiChevronRight style={{ color: "#FF8A00", fontSize: 18 }} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div> */}

      {/* <div className="resourcesContainerTopic">
        <div style={{ display: "flex", alignItems: "center" }}>
          <Image
            src={ResourceVideo}
            alt="icon"
            width={120}
            height={100}
            style={{ marginRight: 5 }}
          />
          <div style={{ width: "100%", padding: "20px" }}>
            <div className="resourceTitle">Videos</div>

            <div className="resourceDescription">
              <div className="resourceDescriptionText">
                <p> {resourceData?.data[0]?.video_count} Videos</p>
              </div>

              <button className="viewResourceButton">
                <span>
                  Watch Videos
                  <FiChevronRight style={{ color: "#FF8A00", fontSize: 18 }} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="resourcesContainerTopic">
        <div style={{ display: "flex", alignItems: "center" }}>
          <Image
            src={ResourceFlashcard}
            alt="icon"
            width={120}
            height={100}
            style={{ marginRight: 5 }}
          />
          <div style={{ width: "100%", padding: "20px" }}>
            <div className="resourceTitle">Flashcards</div>

            <div className="resourceDescription">
              <div className="resourceDescriptionText">
                <p> {resourceData?.data[0]?.active_lu_count} Flashcards</p>
              </div>

              <button className="viewResourceButton">
                <span>
                  View Flashcards
                  <FiChevronRight style={{ color: "#FF8A00", fontSize: 18 }} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

     
      <div className="resourcesContainerTopic">
        <div style={{ display: "flex", alignItems: "center" }}>
          <Image
            src={ResourceReview}
            alt="icon"
            width={120}
            height={100}
            style={{ marginRight: 5 }}
          />
          <div style={{ width: "100%", padding: "20px" }}>
            <div className="resourceTitle">Review Attempts</div>

            <div className="resourceDescription">
              <div className="resourceDescriptionText">
                <p>{resourceData?.data[0]?.review_card?.length} Activities</p>
              </div>

              <button className="viewResourceButton" onClick={() => setShowReviewPopup(true)}>
                <span>
                  Review Attempts
                  <FiChevronRight style={{ color: "#FF8A00", fontSize: 18 }} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div> */}
      {/* {(resourceData?.data[0]?.video_count > 0 || resourceData?.data[0]?.review_card?.length > 0) ? ( */}
      {showVideoPlayer ? (
        <>
          <div
            className="profile-back-arrow"
            style={{
              position: "relative",
              zIndex: "1",
              margin: "0px",
              top: "20px",
              left: "20px",
            }}
          >
            {/* setShowVideoPlayer(false) */}
            <span style={{ cursor: "pointer" }} onClick={() => handleVideos()}>
              <Image src={backArrowImg} alt="Back" />
            </span>
          </div>
          <div className="resourceVideoContainer">
            <video
              width="100%"
              height="400"
              src={videoList[current].videoUrl}
              controls
              controlsList="nodownload"
              style={{
                display: "block",
                width: "100%",
                background: "#222",
                border: "none",
              }}
              title={videoList[current].title}
            ></video>
          </div>

          {/* Video Title */}
          <h2 className="videoTitle">{videoList[current].title}</h2>

          {/* Hidden video for extracting metadata and thumbnail */}
          <video
            ref={hiddenVideoRef}
            src={videoList[current].videoUrl}
            style={{ display: "none" }}
            crossOrigin="anonymous"
          />

          {/* Remaining Videos List */}
          {videoList
            .map((video, idx) => ({ ...video, idx }))
            .filter((video) => video.idx !== current)
            .map((video) => (
              <div
                key={video.idx}
                className="videoBoxCard"
                style={{
                  border: video.idx === current ? "2px solid #2196f3" : "none",
                }}
                onClick={() => setCurrent(video.idx)}
              >
                <img
                  src={
                    thumbnails[video.idx] ||
                    "/images/studentimg/default-thumb.png"
                  }
                  alt="thumbnail"
                  className="videoBoxImage"
                />

                <div className="videoBoxCardcontent" style={{ flex: 1 }}>
                  <p>{video.title}</p>

                  <div
                    className="videoTime"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      marginTop: 4,
                      gap: "5px",
                    }}
                  >
                    <Image src={VideoTime} alt="Time" width={20} height={20} />
                    <span style={{ fontSize: 14, color: "#888" }}>
                      {durations[video.idx] || "--:--"}
                    </span>
                  </div>
                </div>
              </div>
            ))}
        </>
      ) : (
        <>
          <div className="profile-back-arrow">
            <span onClick={handleGoBack} style={{ cursor: "pointer" }}>
              <Image src={backArrowImg} alt="Back" />
            </span>
            <h2 className="progresstitle" style={{ margin: "0px" }}>
              {topicName}
            </h2>
          </div>

          {/* {resourceData?.data[0]?.is_valid_plan == true && ( */}
          {resourceData?.data[0]?.video_count > 0 && resourceData?.data[0]?.is_valid_plan && (
            <div className="resourcesContainerTopic">
              <div style={{ display: "flex", alignItems: "center" }}>
                <Image
                  src={ResourceVideo}
                  alt="icon"
                  width={120}
                  height={100}
                  style={{ marginRight: 5 }}
                />
                <div style={{ width: "100%", padding: "20px" }}>
                  <div className="resourceTitle">Videos</div>

                  <div className="resourceDescription">
                    <div className="resourceDescriptionText">
                      <p> Video: {resourceData?.data[0]?.video_count}</p>
                    </div>
                    {/* resourceData?.data[0]?.is_valid_plan  */}
                    {resourceData?.data[0]?.video_count > 0 && (
                      <button
                        className="viewResourceButton"
                        onClick={() =>
                          resourceData?.data[0]?.is_valid_plan
                            ? setShowVideoPlayer(true)
                            : setShowUpgradePopup(true)
                        }
                      >
                        <span>
                          Watch Videos
                          <FiChevronRight
                            style={{ color: "#FF8A00", fontSize: 18 }}
                          />
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 
    <div className="resourcesContainerTopic">
      <div style={{ display: "flex", alignItems: "center" }}>
        <Image
          src={ResourceFlashcard}
          alt="icon"
          width={120}
          height={100}
          style={{ marginRight: 5 }}
        />
        <div style={{ width: "100%", padding: "20px" }}>
          <div className="resourceTitle">Flashcards</div>

          <div className="resourceDescription">
            <div className="resourceDescriptionText">
              <p> {resourceData?.data[0]?.active_lu_count} Flashcards</p>
            </div>

            <button className="viewResourceButton" onClick={() => {
                  setShowDownloadPopup(true);
                  setCurrentDownloadIndex(0);
                }}>
              <span>
                View Flashcards
                <FiChevronRight style={{ color: "#FF8A00", fontSize: 18 }} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div> */}
{resourceData?.data[0]?.review_card?.length > 0 && (
          <div className="resourcesContainerTopic">
            <div style={{ display: "flex", alignItems: "center" }}>
              <Image
                src={ResourceReview}
                alt="icon"
                width={120}
                height={100}
                style={{ marginRight: 5 }}
              />
              <div style={{ width: "100%", padding: "20px" }}>
                <div className="resourceTitle">Review Attempts</div>

                <div className="resourceDescription">
                  <div className="resourceDescriptionText">
                    <p>Activity: {resourceData?.data[0]?.review_card?.length}
                    </p>
                  </div>
                  {resourceData?.data[0]?.review_card?.length > 0 && (
                    <button
                      className="viewResourceButton"
                      onClick={() => setShowReviewPopup(true)}
                    >
                      <span>
                        Review Attempts
                        <FiChevronRight
                          style={{ color: "#FF8A00", fontSize: 18 }}
                        />
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
)}
        </>
      )}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "50px",
        }}
      >
        <div></div>

        {(resourceData?.data[0]?.having_PE ||
          resourceData?.data[0]?.having_PAA) && (
          <>
            {(() => {
              if (resourceData?.data[0]?.having_PE) {
                return (
                  <button
                    className="understood-btn"
                    style={{ width: "250px" }}
                    onClick={() =>
                      handleQuestQuiz(
                        topicId,
                        resourceData.data[0].required_gem,
                        resourceData.data[0].reward_awarded,
                        resourceData.data[0].topic_name,
                        schoolId,
                        sectionId,
                        resourceData.data[0].is_topic_submit,
                        resourceData.data[0].is_topic_open,
                        chapterName,
                        subjectName
                      )
                    }
                  >
                    {resourceData?.data[0]?.is_topic_open ? (
                      "Resume Quest"
                    ) : (
                      <span className="quest-button-content">
                        Start Quest (Use {resourceData?.data[0]?.required_gem}
                        <Image
                          src={Gems}
                          alt="Gems"
                          width={15}
                          height={15}
                          style={{ verticalAlign: "middle", marginLeft: "4px" }}
                        />
                        )
                      </span>
                    )}
                  </button>
                );
              } else if (
                resourceData?.data[0]?.having_PAA &&
                resourceData?.data[0]?.topic_button_disable == false
              ) {
                return (
                  <button
                    className="btn-rgt"
                    style={{ width: "200px" }}
                    onClick={() => handleBoosterRedirect()}
                  >
                    {/* Boost */}
                    Start Booster
                    {/* <Image
                                src={ProgressLamp}
                                alt="Boost Icon"
                                width={20}
                                height={20}
                                className="button-icon"
                              /> */}
                  </button>
                );
              }
            })()}
          </>
        )}
      </div>

      {/* First Popup */}

      {showUpgardePopup && (
        <div className="modal-overlay">
          <div className="resources-unlockVideo">
            <div className="popup-header">
              <h2></h2>
              <button
                className="close-btn"
                style={{ top: "0px" }}
                onClick={() => setShowUpgradePopup(false)}
              >
                <RxCross2 />
              </button>
            </div>

            <div className="notassignedpopupimg" style={{ marginTop: "70px" }}>
              <Image
                src={UnlockVideo}
                alt="PlantPopup"
                className="progress-popup-icon"
              />
            </div>

            <div className="popup-content">
              <h3
                style={{
                  color: "#5E5E5E",
                  marginBottom: "12px",
                  fontSize: "24px",
                }}
              >
                Unlock Video!
              </h3>
              <p>Watch all videos with AcadAlly Pro.</p>
            </div>

            <div className="popup-footer">
              <button className="understood-btn">Upgrade</button>
            </div>
          </div>
        </div>
      )}
      {showAttemptPopup && (
        <div className="popup-overlay">
          <div
            className="quiz-popup-box"
            style={{ maxWidth: "350px" }}
            ref={attemptPopupRef}
          >
            <h3>Hey Explorer!</h3>
            <p>
              Now that you’ve prepared this topic, do you want to attempt its
              quest?
            </p>

            <div className="quiz-popup-btn">
              {/* handleResourceNavigation() */}
              <button
                onClick={() => {
                  setShowVideoPlayer(false);
                  setShowAttemptPopup(false);
                }}
                className="cancel-btn"
              >
                Later
              </button>
              <button
                onClick={() =>
                  handleQuestQuiz(
                    topicId,
                    resourceData.data[0].required_gem,
                    resourceData.data[0].reward_awarded,
                    resourceData.data[0].topic_name,
                    schoolId,
                    sectionId,
                    resourceData.data[0].is_topic_submit,
                    resourceData.data[0].is_topic_open,
                    chapterName,
                    subjectName
                  )
                }
                className="yes-btn"
              >
                Attempt
              </button>
            </div>
          </div>
        </div>
      )}

      {oopspopShow && (
        <div className="popup-overlay">
          <div className="popup-box oops-popup" ref={oopsPopupRef}>
            <div className="dfa">
              <Image
                src={Oops}
                alt="Icon"
                className="background-icon"
                style={{ marginLeft: "10%" }}
              />
            </div>
            <div className="popup-content">
              <h3 style={{ color: "#5E5E5E", marginBottom: "12px" }}>
                You need 1 gems to attempt this quiz. Buy them using discovery
                coins.
              </h3>
            </div>
            <div className="popup-footer">
              <button
                onClick={() => {
                  handleBuyGem();
                  setOopspopShow(false);
                  setCallBuyHome(true);
                }}
                className="understood-btn"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Second Popup */}
      {showBoosterPopup && (
        <div className="popup-overlay">
          <div
            className="quiz-popup-box"
            style={{ maxWidth: "350px" }}
            ref={boosterPopupRef}
          >
            <h3>Hey Explorer!</h3>
            <p>
              Now that you’ve prepared this topic, do you want to attempt its
              booster?
            </p>
            {/* handleResourceNavigation() */}
            <div className="quiz-popup-btn">
              <button
                onClick={() => {
                  setShowVideoPlayer(false);
                  setShowBoosterPopup(false);
                }}
                className="btn-lft"
              >
                Later
              </button>
              <button
                onClick={() => handleBoosterRedirect()}
                className="btn-rgt"
              >
                Boost
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 
{showreviewPopup && (
<div className="popup-overlay">
    <div className="popup-box" style={{maxWidth:'450px'}}>
      <div className="popup-header" style={{justifyContent:'space-between'}} ref={reviewPopupRef}>
        <h2>Introduction </h2>
        <button
          className="close-btn"
          style={{ position: "relative" }}
          onClick={() => setShowReviewPopup(false)}
        >
          <RxCross2 />
        </button>
      </div>
      <div >
        
        <div className="reviewPopupQuizList">
            <div className="reviewPopupQuizListContent-box">
                <div className="cardimg">
                    <Image
                    src={ReviewQuest}
                    alt={`Icon`}
                    width={30}
                    height={30}
                    className="responsive-img1"
                    />
                </div>
                <div className="reviewPopupQuizListContent">
                    <p>PE</p>
                    <span>12/01/2025</span>
                </div>
            </div>
            <button className="next-btn" style={{padding:'7px' , width:'100px'}} >
                Review
            </button>
        </div>


        <div className="reviewPopupQuizList">
            <div className="reviewPopupQuizListContent-box">
                <div className="cardimg">
                    <Image
                    src={ReviewBooster}
                    alt={`ReviewBooster`}
                    width={30}
                    height={30}
                    className="responsive-img1"
                    />
                </div>
                <div className="reviewPopupQuizListContent">
                    <p>PAA</p>
                    <span>12/01/2025</span>
                </div>
            </div>
            <button className="next-btn" style={{padding:'7px' , width:'100px'}} >
                Review
            </button>
        </div>


        <div className="reviewPopupQuizList">
            <div className="reviewPopupQuizListContent-box">
                <div className="cardimg">
                    <Image
                    src={ReviewMilestone}
                    alt={`ReviewMilestone`}
                    width={30}
                    height={30}
                    className="responsive-img1"
                    />
                </div>
                <div className="reviewPopupQuizListContent">
                    <p>CLT</p>
                    <span>12/01/2025</span>
                </div>
            </div>
            <button className="next-btn" style={{padding:'7px' , width:'100px'}} >
                Review
            </button>
        </div>

        
      </div>
    </div>
  </div>

)} */}
      {showreviewPopup && (
        <div className="popup-overlay">
          <div className="popup-box" style={{ maxWidth: "450px" }}>
            <div
              className="popup-header"
              style={{ justifyContent: "space-between" }}
              ref={reviewPopupRef}
            >
              <h2>{topicName}</h2>
              <button
                className="close-btn"
                style={{ position: "relative" }}
                onClick={() => setShowReviewPopup(false)}
              >
                <RxCross2 />
              </button>
            </div>
            <div>
              {resourceData?.data[0]?.review_card?.map((review, index) => (
                <div
                  className="reviewPopupQuizList"
                  key={`${review.test_type}-${index}`}
                >
                  <div className="reviewPopupQuizListContent-box">
                    <div className="cardimg">
                      <Image
                        src={reviewCardIcons[review.test_type]}
                        alt={`${review.test_type} Icon`}
                        width={30}
                        height={30}
                        className="responsive-img1"
                      />
                    </div>
                    <div className="reviewPopupQuizListContent">
                      <p>
                        {review.test_type == "PE"
                          ? "Quest"
                          : review.test_type == "PAA"
                          ? "Booster"
                          : review.test_type == "CLT"
                          ? "Milestone"
                          : ""}
                      </p>
                      <span>{formatTimestamp(review.timestamp)}</span>
                    </div>
                  </div>
                  <button
                    className="next-btn"
                    style={{ padding: "7px", width: "100px" }}
                    onClick={() =>
                      handleReviewClick(review.test_type, review.timestamp)
                    }
                  >
                    Review
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {reviewPopClaimShow && (
        <div className="modal-overlay">
          <div className="std-modal-content">
            <div className="modal-body">
              <h2>Congratulations!</h2>
              <Image src={popupImg} alt="Badge Popup" className="popup-img" />
              <h3 className="modal-badge-title">
                <span>
                  <Image
                    src={Coin}
                    alt="Discovery Coins"
                    width={25}
                    height={25}
                  />
                  +{localStorage.getItem("review")}
                </span>
              </h3>
              <p className="modal-badge-description">
                You have earned {localStorage.getItem("review")} discovery coins
                for reviewing your attempt.
              </p>
              <button className="claim-btn" onClick={handleCloseClaimShow}>
                Claim
              </button>
            </div>
          </div>
        </div>
      )}

      {showDownloadPopup && (
        <div className="popup-overlay">
          {/* Left Arrow */}
          <button onClick={handlePrevDownload} className="flashCardLeftBtn">
            <FiChevronLeft />
          </button>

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
                marginTop: "auto", // This pushes it to the bottom
                paddingBottom: 10,
              }}
            >
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "flex-start",
                  gap: "10px",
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
                        margin: "0 3px 0px 0",
                        transition: "width 0.2s",
                      }}
                    />
                  ))}
                </div>

                <span
                  className={`bookmark-icon ${isBookmarked ? "active" : ""}`}
                  onClick={() => setIsBookmarked((prev) => !prev)}
                >
                  {isBookmarked ? (
                    <BsBookmarkFill color="#FF8A00" />
                  ) : (
                    <BsBookmark color="#FF8A00" />
                  )}
                </span>
              </div>
              <div
                style={{
                  flex: 2,
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                }}
              >
                {/* <button className="next-btn" style={{width:'160px'}} >
                  Attempt Quest
                </button> */}

                <button className="btn-lft" style={{ width: "160px" }}>
                  Attempt Quest
                </button>
              </div>
            </div>
          </div>

          <button onClick={handleNextDownload} className="flashCardRightBtn">
            <FiChevronRight />
          </button>
        </div>
      )}

      {isLoader ? <Loader /> : ""}
    </div>
    </>
  )
  );
};

export default ResourceList;
