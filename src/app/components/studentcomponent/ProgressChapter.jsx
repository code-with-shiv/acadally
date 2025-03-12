// `use client`;
// import React, { useEffect, useState } from "react";
// import Image from "next/image";
// import { FiArrowLeft } from "react-icons/fi";
// import Link from "next/link";
// import ProficientIcon from "../../../../public/images/studentimg/ProficientIcon.svg";
// import { IoChevronDownOutline, IoChevronUpOutline } from "react-icons/io5";
// import { useRouter, useSearchParams } from "next/navigation";
// import { RxCross2 } from "react-icons/rx";
// import Coin from "../../../../public/images/studentimg/Coin.svg";
// import ReadinessPink from "../../../../public/images/studentimg/ReadinessPink.svg";
// import AnalyzeCuate from "../../../../public/images/studentimg/AnalyzeCuate.png";
// import Loader from "../../components/studentcomponent/Loader";
// import Gems from "../../../../public/images/studentimg/Gems.svg";
// import Oops from "../../../../public/images/studentimg/oops.svg";
// const ProgressChapter = ({
//   progressChapterData,
//   progressChapterDataTab,
//   setProgressChapterRight,
//   testType,
//   chapterId,
//   courseId,
//   balanceData,
//   showBeginner,
//   setShowBeginner,
//   showProficient,
//   setShowProficient,
//   showDeveloping,
//   setShowDeveloping,
//   showList,
//   setShowList,
//   progressChapterRight,
//   showKey,
//   setShowKey,
//   tabValue,
//   setCallBuyHome,
//   handleBuyGem
// }) => {
//   const [activeTab, setActiveTab] = useState("readiness");
//   const [oopspopShow, setOopspopShow] = useState(false);
//   const [questPopShow, setQuestPopShow] = useState(false);
//   const [expandedIndexes, setExpandedIndexes] = useState([]);
//   const [topicName, setTopicName] = useState("");
//   const [heading, setHeading] = useState("");
//   const [subHeading, setSubHeading] = useState("");
//   const [gems, setGems] = useState("");
//   const [testUrl, setTestUrl] = useState("");
//   const [isLoader, setIsloader] = useState(false);
//   const [isSave, setIsSave] = useState(false);
//   const [rewardPoint, setRewardPoint] = useState(0);
//   const router = useRouter();

//   useEffect(() => {
//     // let typetab =
//     //   testType == "PE" || testType == "CLT" ? "performance" : "readiness";
//     setActiveTab(tabValue);
//   }, [tabValue]);

//   const readinessData = progressChapterData;
//   console.log("progressChapterDataTab11",progressChapterData);
//   useEffect(() => {
//     if (progressChapterDataTab?.data?.tab?.topics) {
//       // Set all indexes as expanded
//       if (showList == true) {
//         const allIndexes = progressChapterDataTab.data.tab.topics.map(
//           (_, index) => index
//         );
//         setExpandedIndexes(allIndexes);
//       }
//     }
//   }, [progressChapterDataTab, showList, progressChapterRight]);
//   useEffect(() => {
//     setExpandedIndexes([0]);
//   }, []);
//   const toggleExpand = (index) => {
//     setShowList(false);
//     if (expandedIndexes.includes(index)) {
//       setExpandedIndexes(expandedIndexes.filter((i) => i !== index));
//     } else {
//       setExpandedIndexes([...expandedIndexes, index]);
//     }
//   };

//   const handleGoBack = () => {
//     // router.back();
//     router.push(`/student/progress?chapterid=${chapterId}&courseid=${courseId}`);
//   };

//   const handleQuestQuiz = (
//     topicId,
//     required_gem,
//     rewardAwarded,
//     topicName,
//     schoolId,
//     sectionId,
//     is_topic_submit,
//     is_topic_saved,

//   ) => {
//     localStorage.setItem("reward_awarded", rewardAwarded);
//     setIsSave(is_topic_saved);
//     setRewardPoint(rewardAwarded);
//     setTopicName(topicName);
//     setHeading("Discover the Explorer Within You!");
//     setSubHeading("Start your quiz if you’ve studied this topic in class.");
//     const totalGems = balanceData.data.cur_gems;

//     setGems(required_gem);

//     let redirectUrl = `/student/testenvironment?schoolId=${schoolId}&&chapterId=${chapterId}&courseId=${courseId}&sectionId=${sectionId}&startGems=${required_gem}&topicId=${topicId}&popupType=Quest&home=2`;
//     setTestUrl(redirectUrl);
//     // if (is_topic_submit == false) {
//     //   setQuestPopShow(true);
//     // }

//     if(is_topic_submit == false && totalGems < required_gem ){
//       console.log("totalGemstotalGems",totalGems);
//       // showPopup.OopsPopUp
//       // setShowPopup({ 'OopsPopUp', [popupType]: true });
//       setOopspopShow(true);
//     }else if (is_topic_submit == false) {
//       setQuestPopShow(true);
//     }

//   };

//   const handleReviewQuestQuiz = (
//     topic_id,
//     topic_name,
//     school_id,
//     section_id,
//     lu_ids_on_that_topic
//   ) => {
//     setIsloader(true);
//     router.push(
//       `/student/reviewquestion?schoolId=${school_id}&&chapterId=${chapterId}&courseId=${courseId}&sectionId=${section_id}&topicId=${topic_id}&lu_ids=${lu_ids_on_that_topic}&topicname=${topic_name}`
//     );
//   };
//   const handleClosePopup = () => {
//     setQuestPopShow(false);
//   };
//   return (
//     <div className="progress-chapter-container">
//       <div className="progressheader">
//         <button
//           onClick={handleGoBack}
//           style={{
//             display: "flex",
//             border: "none",
//             backgroundColor: "transparent",
//           }}
//         >
//           <FiArrowLeft className="back-icon" />
//         </button>
//         <h2>
//           {activeTab == "readiness" &&
//             (readinessData.data ? readinessData.data.chapter_name[0] : "")}
//           {activeTab == "performance" &&
//             (progressChapterDataTab.data
//               ? progressChapterDataTab.data.chapter_name[0]
//               : "")}
//         </h2>
//       </div>
//       <div className="tabs">
//         <div className="swift-tab">
//           <button
//             className={`tab ${activeTab === "readiness" ? "active" : ""}`}
//             onClick={() => {
//               setActiveTab("readiness");
//               setProgressChapterRight(true);
//               setShowKey(0);
//               setShowBeginner(true);
//               setShowProficient(true);
//               setShowDeveloping(true);
//               setExpandedIndexes([0]);
//               setShowList(false);
//             }}
//           >
//             Chapter Readiness
//           </button>
//           <button
//             className={`tab ${activeTab === "performance" ? "active" : ""}`}
//             onClick={() => {
//               setActiveTab("performance");
//               setProgressChapterRight(false);
//             }}
//           >
//             Chapter Performance
//           </button>
//         </div>
//       </div>
//       <div className="content">
//         {activeTab === "performance" && (
//           <div className="performance-content">
//             {progressChapterDataTab.data &&
//             progressChapterDataTab.data.tab_flag ? (
//               progressChapterDataTab.data.tab.topics.map((item, index) => (
//                 <div
//                   key={index}
//                   className={`chapter-item ${
//                     expandedIndexes.includes(index) ? "expanded" : ""
//                   } ${showList ? "expanded" : ""}`}
//                   style={{ flexDirection: "column", alignItems: "start" }}
//                 >
//                   <div
//                     className="chapter-header"
//                     onClick={() => toggleExpand(index)}
//                   >
//                     <div className="updown-icon">
//                       {expandedIndexes.includes(index) ? (
//                         <IoChevronUpOutline size={25} />
//                       ) : (
//                         <IoChevronDownOutline size={25} />
//                       )}
//                     </div>
//                     <span className="chapter-text">{item.topic_name}</span>
//                   </div>
//                   {expandedIndexes.includes(index) && (
//                     <div style={{ width: "100%" }}>
//                       {item.lu_list.length > 0 && (
//                         <div className="chapter-details">
//                           {item.lu_list.map((detail, idx) => {
//                             // "no_attempt"

//                             if (
//                               detail.growth_state == "no_attempt" &&
//                               showBeginner
//                             ) {
//                               return (
//                                 <div
//                                   key={idx}
//                                   className="detail-item beginner-stage"
//                                 >
//                                   <div className="chapter-icon" style={{'padding': '16px'}}>
//                                     {/* <Image
//                                       src={detail.growth_state_icon}
//                                       alt={detail.growth_state}
//                                       width={25}
//                                       height={25}
//                                     /> */}
//                                   </div>
//                                   <span className="detail-text">
//                                     {detail.lu_name}
//                                   </span>
//                                 </div>
//                               );
//                             }

//                             if (
//                               detail.growth_state == "beginner" &&
//                               showBeginner
//                             ) {
//                               return (
//                                 <div
//                                   key={idx}
//                                   className="detail-item beginner-stage"
//                                 >
//                                   <div className="chapter-icon">
//                                     <Image
//                                       src={detail.growth_state_icon}
//                                       alt={detail.growth_state}
//                                       width={25}
//                                       height={25}
//                                     />
//                                   </div>
//                                   <span className="detail-text">
//                                     {detail.lu_name}
//                                   </span>
//                                 </div>
//                               );
//                             }
//                             if (
//                               detail.growth_state == "developing" &&
//                               showDeveloping
//                             ) {
//                               return (
//                                 <div
//                                   key={idx}
//                                   className="detail-item beginner-stage"
//                                 >
//                                   <div className="chapter-icon">
//                                     <Image
//                                       src={detail.growth_state_icon}
//                                       alt={detail.growth_state}
//                                       width={25}
//                                       height={25}
//                                     />
//                                   </div>
//                                   <span className="detail-text">
//                                     {detail.lu_name}
//                                   </span>
//                                 </div>
//                               );
//                             }

//                             if (
//                               detail.growth_state == "proficient" &&
//                               showProficient
//                             ) {
//                               return (
//                                 <div
//                                   key={idx}
//                                   className="detail-item beginner-stage"
//                                 >
//                                   <div className="chapter-icon">
//                                     <Image
//                                       src={detail.growth_state_icon}
//                                       alt={detail.growth_state}
//                                       width={25}
//                                       height={25}
//                                     />
//                                   </div>
//                                   <span className="detail-text">
//                                     {detail.lu_name}
//                                   </span>
//                                 </div>
//                               );
//                             }
//                             return null; // Ensure the map function always returns something
//                           })}
//                         </div>
//                       )}
//                     </div>
//                   )}

//                   {(item.having_PE ||
//                     item.having_PAA ||
//                     item.having_practice ||
//                     item.review_test) && (
//                       console.log('item',item),
//                     <div className="chapter-actions">
//                       {item.having_PE && (
//                         <button
//                           className="action-btn attempt-booster"
//                           onClick={() =>
//                             handleQuestQuiz(
//                               item.topic_id,
//                               item.required_gem,
//                               item.reward_awarded,
//                               item.topic_name,
//                               progressChapterDataTab.data.school_id,
//                               progressChapterDataTab.data.section_id,
//                               item.is_topic_submit,
//                               item.is_topic_saved,
//                             )
//                           }
//                         >
//                           {" "}
//                           {item.is_topic_saved == true
//                             ? "Resume Quest"
//                             : "Attempt Quest"}
//                         </button>
//                       )}

//                       {item.having_PAA && (
//                         <button className="action-btn  review-questions ">
//                           {" "}
//                           Review Questions
//                         </button>
//                       )}

//                       {item.having_practice && (
//                         <button className="action-btn  practice ">
//                           {" "}
//                           Attempt Quest
//                         </button>
//                       )}

//                       {item.review_test && (
//                         <button
//                           className="action-btn  practice "
//                           onClick={() =>
//                             handleReviewQuestQuiz(
//                               item.topic_id,
//                               item.topic_name,
//                               progressChapterDataTab.data.school_id,
//                               progressChapterDataTab.data.section_id,
//                               item.lu_ids_on_that_topic
//                             )
//                           }
//                         >
//                           {" "}
//                           Review
//                         </button>
//                       )}
//                     </div>
//                   )}
//                 </div>
//               ))
//             ) : (
//               <div className="quiz-unavailable">
//                 <Image
//                   src={AnalyzeCuate}
//                   alt="Chapter Icon"
//                   width={300}
//                   height={300}
//                 />
//                 <h3>Quiz Unavailable</h3>
//                 <p>The chapter quest quiz is not available for this chapter.</p>
//               </div>
//             )}
//           </div>
//         )}
//         {isLoader ? <Loader /> : ""}
//       </div>

//       {questPopShow && (
//         <div className="popup-overlay">
//           <div className="popup-box">
//             <div className="popup-header" style={{ justifyContent: "left" }}>
//               <div className="popup-header-left">
//                 <h2>Quest</h2>
//                 <span>{topicName}</span>
//               </div>
//               <button className="close-btn" onClick={() => handleClosePopup()} style={{ position:'relative' }}>
//                 {" "}
//                 <RxCross2 />{" "}
//                 style={{ position:'relative' }}
//               </button>
//             </div>
//             <div className="popup-center">
//               <span>
//                 <Image
//                   src={Coin}
//                   alt="Discovery Coins"
//                   width={25}
//                   height={25}
//                 />
//                 +{/* {rewardawarded} */}
//                 {rewardPoint}
//               </span>
//               <Image
//                 src={ReadinessPink}
//                 alt="Readiness Pink"
//                 className="progress-popup-icon"
//               />
//             </div>
//             <div className="popup-content" style={{ marginTop: "0px" }}>
//               <h3>{heading}</h3>
//               <p>{subHeading}</p>
//             </div>
//             <div className="popup-footer">
//               <Link href={testUrl} className="understood-btn gem-btn">
//                 {/* {isSave == true ? "Resume" : "Start" } */}
//                 {isSave ? "Resume" : <>Start (Use {gems} <Image src={Gems} alt="Discovery Coins" width={20} height={20} />)</>}
//               </Link>
//               <div className="three-dots">
//                 <span
//                   style={{
//                     color: "#FD6845",
//                     fontWeight: "700",
//                     fontSize: "14",
//                   }}
//                 >
//                   {" "}
//                   P.S. You can submit this quiz only once.
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {oopspopShow && (

//         <div className="popup-overlay">
//         <div className="popup-box oops-popup">
//           <div className="dfa">
//             <Image
//               src={Oops}
//               alt="Icon"
//               className="background-icon"
//               style={{ marginLeft: "10%" }}
//             />
//           </div>
//           <div className="popup-content">
//             <h3 style={{ color: "#5E5E5E", marginBottom: "12px" }}>
//               You need 2 gems to attempt this quiz. Buy them using discovery coins.
//             </h3>
//           </div>
//           <div className="popup-footer">
//             <button
//               onClick={() => {
//                 handleBuyGem();
//                 setOopspopShow(false);
//                 setCallBuyHome(true);

//               }}
//               className="understood-btn"
//             >
//               Buy Now
//             </button>
//           </div>
//         </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ProgressChapter;

`use client`;
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { FiArrowLeft } from "react-icons/fi";
import Link from "next/link";
// import ProficientIcon from "../../../../public/images/studentimg/ProficientIcon.svg";
import { IoChevronDownOutline, IoChevronUpOutline } from "react-icons/io5";
import { useRouter, useSearchParams } from "next/navigation";
import { RxCross2 } from "react-icons/rx";
import Coin from "../../../../public/images/studentimg/Coin.svg";
import ReadinessPink from "../../../../public/images/studentimg/ReadinessPink.svg";
import AnalyzeCuate from "../../../../public/images/studentimg/AnalyzeCuate.png";
import Loader from "../../components/studentcomponent/Loader";
import Gems from "../../../../public/images/studentimg/Gems.svg";
import Oops from "../../../../public/images/studentimg/oops.svg";
import ProgressChapter1 from "../../../../public/images/studentimg/ProgressChapter1.svg";
import ProgressChapter2 from "../../../../public/images/studentimg/ProgressChapter2.svg";
import ProgressChapter3 from "../../../../public/images/studentimg/ProgressChapter3.svg";
import ProgressChapter4 from "../../../../public/images/studentimg/ProgressChapter4.svg";
import ProgressChapter5 from "../../../../public/images/studentimg/ProgressChapter5.svg";
import ProgressAttempt from "../../../../public/images/studentimg/ProgressAttempt.svg";
import ProgressLamp from "../../../../public/images/studentimg/ProgressLamp.svg";
// import ProgressTree from "../../../../public/images/studentimg/ProgressNewTree.svg";
import ProgressFlower from "../../../../public/images/studentimg/ProgressFlower.svg";
import ProgressPopupTree from "../../../../public/images/studentimg/ProgressPopupTree.svg";
import ProgressConcept from "../../../../public/images/studentimg/ProgressConcept.svg";
import ProgressTree from "../../../../public/images/studentimg/ProgressNewTree.svg";
import ProgressPlant from "../../../../public/images/studentimg/ProgressNewPlant.svg";
import ProgressHalfPlant from "../../../../public/images/studentimg/ProgressHalfPlant.svg";
import ProgressFruitTree from "../../../../public/images/studentimg/ProgressFruitTree.svg";

import feedback4 from "../../../../public/images/studentimg/feedbackPopupFruitTree.svg";
import feedback2 from "../../../../public/images/studentimg/feedbackPopupHalfPlant.svg";
import feedback1 from "../../../../public/images/studentimg/feedbackPopupPlan.svg";
import feedback3 from "../../../../public/images/studentimg/feedbackPopupTree.svg";


import ProficientIcon from "../../../../public/images/studentimg/ProficientIcon.svg";
import BeginnerIcon from "../../../../public/images/studentimg/BeginnerIcon.svg";
import DevelopingIcon from "../../../../public/images/studentimg/DevelopingIcon.svg";
import MasterIcon from "../../../../public/images/studentimg/MasterIcon.svg";

import backArrowImg from "../../../../public/images/studentimg/left.svg";
import axiosInstance from "../../auth";
const Progress = ({
  progressChapterData,
  progressChapterDataTab,
  setProgressChapterRight,
  testType,
  chapterId,
  courseId,
  balanceData,
  showBeginner,
  setShowBeginner,
  showProficient,
  setShowProficient,
  showDeveloping,
  setShowDeveloping,
  showList,
  setShowList,
  progressChapterRight,
  showKey,
  setShowKey,
  tabValue,
  setCallBuyHome,
  handleBuyGem,
}) => {
  console.log("showKey", showKey);
  // State to manage the active tab (readiness or performance)
  const [activeTab, setActiveTab] = useState("readiness");
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [oopspopShow, setOopspopShow] = useState(false);
  const [questPopShow, setQuestPopShow] = useState(false);
  const [crqPopShow, setcrqPopShow] = useState(false);
  const [poptype, setPopType] = useState(0);
  const [expandedIndexes, setExpandedIndexes] = useState([]);
  const [topicName, setTopicName] = useState("");
  const [heading, setHeading] = useState("");
  const [subHeading, setSubHeading] = useState("");
  const [gems, setGems] = useState("");
  const [testUrl, setTestUrl] = useState("");
  const [isLoader, setIsloader] = useState(false);
  const [isSave, setIsSave] = useState(false);
  const [rewardPoint, setRewardPoint] = useState(0);
  const [isPopupOpenFeedbackClt, setIsPopupOpenFeedbackClt] = useState(false);
  const [showFilterDiv, setShowFilterDiv] = useState("");

  const [feedbackData, setFeedbackData] = useState([]);
  const [popupTitle, setTitle] = useState("");
  // const[titleFeedback,setTitleFeedback] = useState('');
  const [feedbackType, setFeedbackType] = useState('');
  const [sectionId, setSectionId] = useState(0);
  const [schoolIdFeedback, setSchoolIdFeedback] = useState(0);
  const [isPopupOpenFeedback, setIsPopupOpenFeedback] = useState(false);

  const router = useRouter();

  const imageMap = {
    0: ProgressPlant,
    1: ProgressHalfPlant,
    2: ProgressTree,
    3: ProgressFruitTree,
  };

  useEffect(() => {
    if (showKey) {
      setShowFilterDiv(
        showKey == 1
          ? "no_attempt"
          : showKey == 2
            ? "beginner"
            : showKey == 3
              ? "developing"
              : showKey == 4
                ? "proficient"
                : showKey == 5
                  ? "master"
                  : ""
      );
    } else {
      setShowFilterDiv("");
    }
  }, [showKey]);

  // const readinessData = progressChapterData;
  // console.log("progressChapterDataTab11",progressChapterData);


  useEffect(() => {
    if (progressChapterDataTab?.data?.chapter_name) {
      setTitle(progressChapterDataTab?.data?.chapter_name);
    }

    if (progressChapterDataTab?.data?.section_id) {
      setSectionId(progressChapterDataTab?.data?.section_id);
    }
    //  setSectionId(progressChapterDataTab?.data?.section_id); 

  }, [progressChapterDataTab]);
  useEffect(() => {
    if (progressChapterDataTab?.data?.tab?.topics) {
      // Set all indexes as expanded
      if (showList == true) {
        const allIndexes = progressChapterDataTab.data.tab.topics.map(
          (_, index) => index
        );
        setExpandedIndexes(allIndexes);
      }
    }
  }, [progressChapterDataTab, showList, progressChapterRight]);
  console.log('progressChapterDataTab',progressChapterDataTab);
  useEffect(() => {
    setExpandedIndexes([0]);
  }, []);
  const toggleExpand = (index) => {
    setShowList(false);
    if (expandedIndexes.includes(index)) {
      setExpandedIndexes(expandedIndexes.filter((i) => i !== index));
    } else {
      setExpandedIndexes([...expandedIndexes, index]);
    }
  };

  // const handleGoBack = () => {
  //   // router.back();
  //   router.push(
  //     `/student/progress?chapterid=${chapterId}&courseid=${courseId}`
  //   );
  // };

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

    console.log('chapterName',chapterName);
    console.log('topicName',topicName);
    localStorage.setItem("reward_awarded", rewardAwarded);
    setIsSave(is_topic_saved);
    setRewardPoint(rewardAwarded);
    setTopicName(topicName);
    setHeading("Discover the Explorer Within You!");
    setSubHeading("Start your quiz if you’ve studied this topic in class.");
    const totalGems = balanceData.data.cur_gems;

    setGems(required_gem);

    // &chapterName=${reviewChapterName}&topic=${reviewTopicName}&subject=${reviewSubjectName}
  
    let redirectUrl = `/student/testenvironment?schoolId=${schoolId}&&chapterId=${chapterId}&courseId=${courseId}&sectionId=${sectionId}&startGems=${required_gem}&topicId=${topicId}&popupType=Quest&home=2&chapterName=${chapterName}&topic=${topicName}&subject=${subjectName}`;
    setTestUrl(redirectUrl);

    // if (is_topic_submit == false) {
    //   setQuestPopShow(true);
    // }

    if (is_topic_submit == false && totalGems < required_gem) {
      console.log("totalGemstotalGems", totalGems);
      // showPopup.OopsPopUp
      // setShowPopup({ 'OopsPopUp', [popupType]: true });
      setOopspopShow(true);
    } else if (is_topic_submit == false) {
      setQuestPopShow(true);
    }
  };

  const handleReviewQuestQuiz = (
    topic_id,
    topic_name,
    school_id,
    section_id,
    lu_ids_on_that_topic
  ) => {
    setIsloader(true);
    router.push(
      `/student/reviewquestion?schoolId=${school_id}&&chapterId=${chapterId}&courseId=${courseId}&sectionId=${section_id}&topicId=${topic_id}&lu_ids=${lu_ids_on_that_topic}&topicname=${topic_name}`
    );
  };
  const handleClosePopup = () => {
    setQuestPopShow(false);
  };
  // const progressPercentage = 20;

  // console.log("progressChapterDataTab", progressChapterDataTab);


  const totaltopiccount =
    progressChapterDataTab?.data?.topic_bar?.length;
  console.log('totaltopiccount', totaltopiccount);
  // Count occurrences of "no_attempt"
  const noAttemptCount = progressChapterDataTab?.data?.topic_bar?.filter(topic => topic == -1).length;

  // Subtract "no_attempt" count
  const finalCount = totaltopiccount - noAttemptCount;
  console.log('finalCount', finalCount);

  const progressPercentage = totaltopiccount == 0
    ? 0
    : (finalCount / totaltopiccount) * 100;
  const validSequence = progressChapterDataTab?.data?.topic_bar?.filter(num => [0, 1, 2, 3].includes(num));

  //  const handleCrq =() =>{
  //   console.log('handleCrq',progressChapterDataTab?.data);
  //   setcrqPopShow(true);
  //  }




  const handleCrq = (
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
    setPopType(0);
    setSchoolIdFeedback(schoolId);
    localStorage.setItem("reward_awarded", rewardAwarded);
    setIsSave(is_topic_saved);
    setRewardPoint(rewardAwarded);
    setTopicName(topicName);
    setHeading("Time to begin your learning adventure!");
    setSubHeading("Start this quiz to explore your chapter readiness.");
    const totalGems = balanceData.data.cur_gems;

    setGems(required_gem);

    let redirectUrl = `/student/testenvironment?schoolId=${schoolId}&&chapterId=${chapterId}&courseId=${courseId}&sectionId=${sectionId}&startGems=${required_gem}&topicId=${topicId}&popupType=Readiness&home=2&chapterName=${chapterName}&topic=${topicName}&subject=${subjectName}`;
    setTestUrl(redirectUrl);
    // if (is_topic_submit == false) {
    //   setQuestPopShow(true);
    // }

    if (is_topic_submit == false && totalGems < required_gem) {
      console.log("totalGemstotalGems", totalGems);
      // showPopup.OopsPopUp
      // setShowPopup({ 'OopsPopUp', [popupType]: true });
      setOopspopShow(true);
    } else if (is_topic_submit == false) {
      setcrqPopShow(true);
    } else if (is_topic_submit == true) {
      console.log("topicSubmit");

      const fetchFeedback = async () => {
        try {
          // Fixed typo

          const response = await axiosInstance.get("/studentapis/get_feedback", {
            params: {
              course_id: courseId,
              section_id: sectionId,
              chapter_id: chapterId,
              test_type: "CRQ",
            },
          });

          console.log("get_feedback", response);

          if (response.status == 200) {
            // setFeedbackData(response.data);
            // setTitleFeedback(response.data.title);
            // setTitle(response.data.data.title);
            console.log('response.data.data.feedback', response.data.data)
            setFeedbackData(response.data.data);
            setFeedbackType(response.data.data.quiz_type);
            setIsPopupOpenFeedback(true);
          }
        } catch (err) {
          console.error("Error fetching feedback:", err);
        }
      };

      if (sectionId > 0) {
        fetchFeedback();
      }

    }
  };



  const handleClt = (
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
    setPopType(1);
    setSchoolIdFeedback(schoolId);
    localStorage.setItem("reward_awarded", rewardAwarded);
    setIsSave(is_topic_saved);
    setRewardPoint(rewardAwarded);
    setTopicName(topicName);
    setHeading("Ready to conquer your learning!");
    setSubHeading("Start this quiz to discover your understanding.");
    const totalGems = balanceData.data.cur_gems;

    setGems(required_gem);

    let redirectUrl = `/student/testenvironment?schoolId=${schoolId}&&chapterId=${chapterId}&courseId=${courseId}&sectionId=${sectionId}&startGems=${required_gem}&topicId=${topicId}&popupType=Milestone&home=2`;
    setTestUrl(redirectUrl);
    // if (is_topic_submit == false) {
    //   setQuestPopShow(true);
    // }

    if (is_topic_submit == false && totalGems < required_gem) {
      console.log("totalGemstotalGems", totalGems);
      // showPopup.OopsPopUp
      // setShowPopup({ 'OopsPopUp', [popupType]: true });
      setOopspopShow(true);
    } else if (is_topic_submit == false) {
      setcrqPopShow(true);
    } else if (is_topic_submit == true) {
      console.log("topicSubmit");

      const fetchFeedback = async () => {
        try {
          // Fixed typo

          const response = await axiosInstance.get("/studentapis/get_feedback", {
            params: {
              course_id: courseId,
              section_id: sectionId,
              chapter_id: chapterId,
              test_type: "CLT",
            },
          });

          console.log("get_feedback", response);

          if (response.status == 200) {
            // setFeedbackData(response.data);
            // setTitleFeedback(response.data.title);
            // setTitle(response.data.data.title);
            console.log('response.data.data.feedback', response.data.data)
            setFeedbackData(response.data.data);
            setFeedbackType(response.data.data.quiz_type);
            setIsPopupOpenFeedbackClt(true);
          }
        } catch (err) {
          console.error("Error fetching feedback:", err);
        }
      };

      if (sectionId > 0) {
        fetchFeedback();
      }

    }
  };

  // useEffect(() => {
  //   const fetchFeedback = async () => {
  //     try {
  //      // Fixed typo

  //       const response = await axiosInstance.get("/studentapis/get_feedback", {
  //         params: {
  //           course_id: courseId,
  //           section_id: sectionId,
  //           chapter_id: chapterId,
  //           test_type: "CRQ",
  //         },
  //       });

  //       console.log("get_feedback", response);

  //       if (response.status == 200) {
  //         // setFeedbackData(response.data);
  //         // setTitleFeedback(response.data.title);
  //         // setTitle(response.data.data.title);
  //         console.log('response.data.data.feedback',response.data.data)
  //         setFeedbackData(response.data.data);
  //         setFeedbackType(response.data.data.quiz_type);
  //       }
  //     } catch (err) {
  //       console.error("Error fetching feedback:", err);
  //     }
  //   };

  //   if (progressChapterDataTab && sectionId > 0) {
  //     fetchFeedback();
  //   }
  // }, [progressChapterDataTab, courseId, chapterId,sectionId]); // Added missing dependencies



  const handlereviewCRQ = () => {
    // setIsLoader(true);
    console.log("handleReview");
    // let quiz_type =
    //   popupType == "Quest"
    //     ? "PE"
    //     : popupType == "Milestone"
    //     ? "CLT"
    //     : popupType == "Readiness"
    //     ? "CRQ"
    //     : "";

    router.push(
      `/student/reviewmyattempt?school_id=${schoolIdFeedback}&section_id=${sectionId}&course_id=${courseId}&test_type=CRQ&chapter_id=${chapterId}&home=2&topic_id=0`
    );
  };


  const handleGoHomeCRQ = () => {
    // setIsLoader(true);

    router.push(`/student?courseId=${courseId}&chapterId=${chapterId}`);
  };


  const handlereviewCLT = () => {
    // setIsLoader(true);
    console.log("handleReview");
    // let quiz_type =
    //   popupType == "Quest"
    //     ? "PE"
    //     : popupType == "Milestone"
    //     ? "CLT"
    //     : popupType == "Readiness"
    //     ? "CRQ"
    //     : "";

    router.push(
      `/student/reviewmyattempt?school_id=${schoolIdFeedback}&section_id=${sectionId}&course_id=${courseId}&test_type=CLT&chapter_id=${chapterId}&home=2&topic_id=0`
    );
  };

  const handleGoBack = () => {
    router.push('/student/progress');
  };

  const handleGoHomeCLT = () => {
    // setIsLoader(true);

    router.push(`/student?courseId=${courseId}&chapterId=${chapterId}`);
  };
  console.log('feedbackDatafeedbackData', feedbackData);
  return (
    <div className="progress-chapter-container">
      {/* Header Section */}
      <div className="profile-back-arrow">
        <span onClick={handleGoBack} style={{ cursor: "pointer" }}>
          <Image src={backArrowImg} alt="Back" />
        </span>


        <h2>
          {progressChapterDataTab?.data
            ? progressChapterDataTab?.data?.chapter_name
            : ""}
        </h2>
      </div>
      <div className="progressCard" style={{ marginBottom: "40px" }}>
        <div style={{ position: "relative", top: "40px" }}>
          {validSequence.length > 0 ? (
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              width: `${progressPercentage}%`,
              transition: "width 0.3s ease-in-out",
              position: 'relative',
              top: '20px',
              zIndex: '10'
            }}>
              {validSequence.map((num, i) => (
                console.log('num', num),
                <div key={i} style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  flex: 1 
                }}>
                  <Image
                    src={imageMap[num]}
                    alt="progress stage"
                    width={35}
                    height={35}
                  />
                </div>
              ))}
            </div>
          ) : <div style={{minHeight:"35px"}}></div>}
          <div className="progress-flowerbar-background">
            <div className="progress-flowerbar-fill" style={{ width: `${progressPercentage}%` }}></div>
          </div>

          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progressPercentage}%` }}></div>
          </div>
        </div>
      </div>
      <div className="tabs">
        <div className="swift-tab">
        {progressChapterDataTab?.data?.crq_test_id == 0 &&(
          <button
            className={`tab ${activeTab === "readiness" ? "active" : ""}`}
            onClick={() => {setActiveTab("readiness");
              handleCrq(0,progressChapterDataTab?.data?.crq_required_gem,progressChapterDataTab?.data?.crq_reward_awarded,progressChapterDataTab?.data?.chapter_name,progressChapterDataTab?.data?.school_id,progressChapterDataTab?.data?.section_id,progressChapterDataTab?.data?.is_crq_submit,progressChapterDataTab?.data?.is_crq_saved,progressChapterDataTab?.data?.is_crq_available,progressChapterDataTab?.data?.chapter_name,progressChapterDataTab?.data?.subject_name);
             }}
          >
            Readiness
          </button>
          )}
          {progressChapterDataTab?.data?.clt_test_id == 0 &&(
          <button
            className={`tab ${activeTab === "performance" ? "active" : ""}`}
            onClick={() => {setActiveTab("performance");

                handleClt(0, progressChapterDataTab?.data?.clt_required_gem, progressChapterDataTab?.data?.clt_reward_awarded, progressChapterDataTab?.data?.chapter_name, progressChapterDataTab?.data?.school_id, progressChapterDataTab?.data?.section_id, progressChapterDataTab?.data?.is_clt_submit, progressChapterDataTab?.data?.is_clt_saved, progressChapterDataTab?.data?.is_clt_available,progressChapterDataTab?.data?.chapter_name,progressChapterDataTab?.data?.subject_name);

              }}
            >
              Milestone
            </button>
          )}
        </div>
      </div>
      {/* Content Section */}
      <div className="content">
        {progressChapterDataTab?.data?.data?.topics
          ?.filter((item) =>
            showFilterDiv == "" || (item.topic_state && item.topic_state == showFilterDiv)
          ) // Fix: Allow all topics if showfilterdiv is empty
          .map((item, index) => (


            <div
              key={index}
              className="progress-chapter-content"
              filter={item.topic_state}
            >
              <div
                style={{
                  background: "linear-gradient(to right, #90CEFF, #FFFFFF)",
                }}
              >
                {/* {item.topic_state !== "no_attempt" && ( */}
                <Image
                  src={
                    item.topic_state === "no_attempt"
                      ? ProgressChapter5
                      : item.topic_state === "developing"
                        ? ProgressChapter4
                        : item.topic_state === "proficient"
                          ? ProgressChapter3
                          : item.topic_state === "beginner"
                            ? ProgressChapter2
                            : item.topic_state === "master"
                              ? ProgressChapter1
                              : ProgressChapter1 // Default fallback
                  }
                  alt="Tree"
                  width={100}
                  height={100}
                  className="progress-chapter-tree"
                />
                {/* )} */}
              </div>
              {/* Chapter Title */}
              <div style={{ padding: "15px", width: "100%" }}>
                <div className="progress-chapter-details">
                  <h3 className="progress-chapter-title">{item.topic_name}</h3>
                  {item.review_test && (
                    <button
                      onClick={() =>
                        handleReviewQuestQuiz(
                          item.topic_id,
                          item.topic_name,
                          progressChapterDataTab.data.school_id,
                          progressChapterDataTab.data.section_id,
                          item.lu_ids_on_that_topic
                        )

                      }
                      style={{ cursor: "pointer" }}
                    >
                      <Image
                        src={ProgressAttempt}
                        alt="Tree"
                        width={30}
                        height={30}
                      />
                    </button>
                  )}
                </div>

                {(item.having_PE ||
                  item.having_PAA ||
                  item.having_practice ||
                  item.review_test) &&
                  (console.log("item", item),
                    (
                      //   <>
                      //     {item.having_PE && (
                      //       <button
                      //         className="progress-chapter-action
                      // progressAtempted progressAtempted"
                      //         onClick={() =>
                      //           handleQuestQuiz(
                      //             item.topic_id,
                      //             item.required_gem,
                      //             item.reward_awarded,
                      //             item.topic_name,
                      //             progressChapterDataTab.data.school_id,
                      //             progressChapterDataTab.data.section_id,
                      //             item.is_topic_submit,
                      //             item.is_topic_saved
                      //           )
                      //         }
                      //       >
                      //         {" "}
                      //         {item.is_topic_saved == true
                      //           ? "Resume Quest"
                      //           : "Attempt Quest"}
                      //       </button>
                      //     )}

                      //     {item.having_PAA && (
                      //       <button
                      //         className="progress-chapter-action
                      // progressAtempted progressBooster "
                      //       >
                      //         Boost
                      //         <Image
                      //           src={ProgressLamp}
                      //           alt="Boost Icon"
                      //           width={20}
                      //           height={20}
                      //           className="button-icon"
                      //         />
                      //       </button>
                      //     )}
                      //   </>
                      <>
                        {(() => {
                          if (item.having_PE) {
                            return (
                              <button
                                className="progress-chapter-action progressAtempted"
                                onClick={() =>
                                  handleQuestQuiz(
                                    item.topic_id,
                                    item.required_gem,
                                    item.reward_awarded,
                                    item.topic_name,
                                    progressChapterDataTab.data.school_id,
                                    progressChapterDataTab.data.section_id,
                                    item.is_topic_submit,
                                    item.is_topic_saved,
                                    progressChapterDataTab?.data?.chapter_name,
                                    progressChapterDataTab?.data?.subject_name
                                  )
                                }
                              >
                                {item.is_topic_saved ? "Resume Quest" : "Attempt Quest"}
                              </button>
                            );
                          } else if (item.having_PAA) {
                            return (
                              <button className="progress-chapter-action progressAtempted progressBooster">
                                Boost
                                <Image
                                  src={ProgressLamp}
                                  alt="Boost Icon"
                                  width={20}
                                  height={20}
                                  className="button-icon"
                                />
                              </button>
                            );
                          }
                        })()}
                      </>

                    ))}
              </div>
            </div>
          ))}
      </div>
      {isPopupOpen && (
        <div className="modal-overlay" onClick={() => setIsPopupOpen(false)}>
          <div
            className="progress-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>Comparison of Large Numbers</h2>
            <div className="button-icon">
              <Image
                src={ProgressPopupTree}
                alt="Boost Icon"
                width={180}
                height={180}
              />
            </div>
            <div className="progressPopupContent">
              <h3>You’re almost ready for the chapter.</h3>
              <div className="progressConceptBox">
                <Image
                  src={ProgressConcept}
                  alt="Boost Icon"
                  width={20}
                  height={20}
                />
                <p>Concepts that need practice:</p>
              </div>
              <div className="progressConceptList">
                <p>
                  Rule of difference between three digit number and number
                  obtained by reversing
                </p>
                <p>
                  Rule of difference between three digit number and number
                  obtained by reversing
                </p>
                <p>
                  Rule of difference between three digit number and number
                  obtained by reversing
                </p>
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button className="progressBooster">
                  Boost
                  <Image
                    src={ProgressLamp}
                    alt="Boost Icon"
                    width={20}
                    height={20}
                    className="button-icon"
                  />
                </button>
              </div>
            </div>
            <div className="quiz-popup-btn">
              <button className="cancel-btn">Cancel</button>
              <button className="yes-btn">Yes</button>
            </div>
          </div>
        </div>
      )}

      {questPopShow && (
        <div className="popup-overlay">
          <div className="popup-box">
            <div className="popup-header" style={{ justifyContent:'space-between' }}>
              <div className="popup-header-left">
                <h2>Quest</h2>
                <span>{topicName}</span>
              </div>
              <button
                className="close-btn"
                onClick={() => handleClosePopup()}
                style={{ position: "relative" }}
              >
                {" "}
                <RxCross2 />
              </button>
            </div>
            <div className="popup-center">
              <span>
                <Image
                  src={Coin}
                  alt="Discovery Coins"
                  width={25}
                  height={25}
                />
                +{/* {rewardawarded} */}
                {rewardPoint}
              </span>
              <Image
                src={ReadinessPink}
                alt="Readiness Pink"
                className="progress-popup-icon"
              />
            </div>
            <div className="popup-content" style={{ marginTop: "0px" }}>
              <h3>{heading}</h3>
              <p>{subHeading}</p>
            </div>
            <div className="popup-footer">
              <Link href={testUrl} className="understood-btn gem-btn">
                {/* {isSave == true ? "Resume" : "Start" } */}
                {isSave ? (
                  "Resume"
                ) : (
                  <>
                    Start (Use {gems}{" "}
                    <Image
                      src={Gems}
                      alt="Discovery Coins"
                      width={20}
                      height={20}
                    />
                    )
                  </>
                )}
              </Link>
              <div className="three-dots">
                <span
                  style={{
                    color: "#FD6845",
                    fontWeight: "700",
                    fontSize: "14",
                  }}
                >
                  {" "}
                  P.S. You can submit this quiz only once.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {crqPopShow && (
        <div className="popup-overlay">
          <div className="popup-box">
            <div className="popup-header" style={{  justifyContent:'space-between' }}>
              <div className="popup-header-left">
                <h2>{poptype == 0 ? 'Readiness' : 'Milestone'}</h2>
                <span>{topicName}</span>
              </div>
              <button
                className="close-btn"
                onClick={() => setcrqPopShow(false)}
                style={{ position: "relative" }}
              >
                {" "}
                <RxCross2 />
              </button>
            </div>
            <div className="popup-center">
              <span>
                <Image
                  src={Coin}
                  alt="Discovery Coins"
                  width={25}
                  height={25}
                />
                +{/* {rewardawarded} */}
                {rewardPoint}
              </span>
              <Image
                src={ReadinessPink}
                alt="Readiness Pink"
                className="progress-popup-icon"
              />
            </div>
            <div className="popup-content" style={{ marginTop: "0px" }}>
              <h3>{heading}</h3>
              <p>{subHeading}</p>
            </div>
            <div className="popup-footer">
              <Link href={testUrl} className="understood-btn gem-btn">
                {/* {isSave == true ? "Resume" : "Start" } */}
                {isSave ? (
                  "Resume"
                ) : (
                  <>
                    Start (Use {gems}{" "}
                    <Image
                      src={Gems}
                      alt="Discovery Coins"
                      width={20}
                      height={20}
                    />
                    )
                  </>
                )}
              </Link>
              <div className="three-dots">
                <span
                  style={{
                    color: "#FD6845",
                    fontWeight: "700",
                    fontSize: "14",
                  }}
                >
                  {" "}
                  P.S. You can submit this quiz only once.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {oopspopShow && (
        <div className="popup-overlay">
          <div className="popup-box oops-popup">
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


      {isPopupOpenFeedback && (
        <div className="modal-overlay" onClick={() => setIsPopupOpenFeedback(false)}>
          <div
            className="progress-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            {/* FeedbackData */}
            <h2>{popupTitle}</h2>
            <div className="button-icon">
              <Image
                src={
                  feedbackData.icon_state == "developing"
                    ? feedback2
                    : feedbackData.icon_state == "proficient"
                      ? feedback3
                      : feedbackData.icon_state == "beginner"
                        ? feedback1
                        : feedbackData.icon_state == "master"
                          ? feedback4
                          : feedback1 // Default fallback
                }
                alt="Boost Icon"
                width={180}
                height={180}
              />

            </div>
            <div className="progressPopupContent">
              <h3>{feedbackData.feedback_msg}</h3>
              <div className="progressConceptBox">
                <Image
                  src={ProgressConcept}
                  alt="Boost Icon"
                  width={20}
                  height={20}
                />
                <p>Concepts that need practice:</p>
              </div>
              <div className="progressConceptList">
                {feedbackData?.data?.lu_list.length > 0 ? (
                  feedbackData.data?.lu_list.map((item, index) => (
                    <p key={index}>{item.lu_name}</p>
                  ))
                ) : null}
              </div>

              {feedbackData?.quiz_type === "PE" && (
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <button className="progressBooster">
                    Boost
                    <Image
                      src={ProgressLamp}
                      alt="Boost Icon"
                      width={20}
                      height={20}
                      className="button-icon"
                    />
                  </button>
                </div>
              )}

            </div>
            <div className="quiz-popup-btn">
              <button className="cancel-btn" onClick={handleGoHomeCRQ}>Go to journey</button>
              <button className="yes-btn" onClick={handlereviewCRQ}>Review my attempt</button>
            </div>
          </div>
        </div>
      )}

      {isPopupOpenFeedbackClt && (
        <div className="modal-overlay" onClick={() => setIsPopupOpenFeedbackClt(false)}>
          <div className="progress-modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{popupTitle}</h2>
            <div className="progressPopupContent">
              <h3>{feedbackData.feedback_msg}</h3>
              <div className="progressConceptBox">
                <Image
                  src={ProgressConcept}
                  alt="Boost Icon"
                  width={20}
                  height={20}
                />
                <p>Concepts that need practice:</p>
              </div>
              <div className="progressConceptList">

                {feedbackData?.lu_list?.length > 0 ? (
                  feedbackData.lu_list.map((item, index) => (
                    <div className="dfjs" key={index}>
                      <div className="progress-icon">
                        <Image
                          src={
                            item.lu_status === "developing"
                              ? DevelopingIcon
                              : item.lu_status === "proficient"
                                ? ProficientIcon
                                : item.lu_status === "beginner"
                                  ? BeginnerIcon
                                  : item.lu_status === "master"
                                    ? MasterIcon
                                    : BeginnerIcon // Default fallback
                          }
                          alt="Progress Icon"
                        />
                      </div>
                      <p>{item.lu_name}</p>
                    </div>
                  ))
                ) : null}

              </div >
            </div>
            <div className="quiz-popup-btn">
              <button className="cancel-btn" onClick={handleGoHomeCLT}>Go to journey</button>
              <button className="yes-btn" onClick={handlereviewCLT}>Review my attempt</button>
            </div>
          </div>
        </div>
      )}
{isLoader ? <Loader /> : ""}
    </div>
  );
};
export default Progress;
