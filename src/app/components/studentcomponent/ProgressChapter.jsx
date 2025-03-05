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
//         {activeTab === "readiness" && (
//           <div className="readiness-content">
//             {readinessData.data && readinessData.data.tab_flag ? (
//               readinessData.data.tab.lu_list.map((item, index) => (
//                 console.log('item',item),
//                 <div key={index} className="chapter-item">
//                   <div className="chapter-icon">
//                     <Image
//                       src={item.growth_state_icon}
//                       alt="Chapter Icon"
//                       width={25}
//                       height={25}
//                     />
//                   </div>
//                   <span className="chapter-text">{item.lu_name}</span>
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
//                 <p>
//                   The chapter readiness quiz is not available for this chapter.
//                 </p>
//               </div>
//             )}
//           </div>
//         )}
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
import React, { useState } from "react";
import Image from "next/image";
import { FiArrowLeft } from "react-icons/fi";
import Link from "next/link";
import ProgressChapter1 from "../../../../public/images/studentimg/ProgressChapter1.svg";
import ProgressChapter2 from "../../../../public/images/studentimg/ProgressChapter2.svg";
import ProgressChapter3 from "../../../../public/images/studentimg/ProgressChapter3.svg";
import ProgressAttempt from "../../../../public/images/studentimg/ProgressAttempt.svg";
import ProgressLamp from "../../../../public/images/studentimg/ProgressLamp.svg";
import ProgressTree from '../../../../public/images/studentimg/ProgressNewTree.svg';
import ProgressFlower from '../../../../public/images/studentimg/ProgressFlower.svg';
import ProgressPopupTree from '../../../../public/images/studentimg/ProgressPopupTree.svg';
import ProgressConcept from '../../../../public/images/studentimg/ProgressConcept.svg';
const Progress = () => {
  // State to manage the active tab (readiness or performance)
  const [activeTab, setActiveTab] = useState('readiness');
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const progressPercentage = 20;
  const chapterItems = [
    {
      title: 'Classification of triangles (isosceles and scalene) based on angles',
      status: 'Attempt Quest',
      treeImage: ProgressChapter1
    },
    {
      title: 'Classification of triangles (isosceles and scalene) based on angles',
      status: 'Boost',
      treeImage: ProgressChapter2
    },
    {
      title: 'Classification of triangles (isosceles and scalene) based on angles,Classification of triangles (isosceles and scalene) based on angles',
      status: 'Attempt Quest',
      treeImage: ProgressChapter3
    }
  ];
  return (
    <div className="progress-chapter-container">
      {/* Header Section */}
      <div className="progressheader">
        <Link href="/studentweb/progress" style={{ display: 'flex' }}>
          <FiArrowLeft className="back-icon" />
        </Link>
        <h2>Understanding Elementary Shapes</h2>
      </div>
      <div className="progressCard" style={{ marginBottom: '25px' }} >
        <div style={{ position: 'relative', top: '36px' }}>
          <div className="plant-container">
            <Image src={ProgressTree} alt="plant" width={50} height={50} />
          </div>
          <div className="plant-flower">
            <Image src={ProgressFlower} alt="plant" width={100} height={30} />
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progressPercentage}%` }}></div>
          </div>
        </div>
      </div>
      <div className="tabs">
        <div className='swift-tab'>
          <button
            className={`tab ${activeTab === 'readiness' ? 'active' : ''}`}
            onClick={() => setActiveTab('readiness')}
          >
            Readiness
          </button>
          <button
            className={`tab ${activeTab === 'performance' ? 'active' : ''}`}
            onClick={() => setActiveTab('performance')}
          >
            Milestone
          </button>
        </div>
      </div>
      {/* Content Section */}
      <div className="content">
        {chapterItems.map((item, index) => (
          <div
            key={index}
            className="progress-chapter-content"
          >
            <div style={{ background: 'linear-gradient(to right, #90CEFF, #FFFFFF)' }}>
              <Image
                src={item.treeImage}
                alt="Tree"
                width={100}
                height={100}
                className="progress-chapter-tree"
              />
            </div>
            {/* Chapter Title */}
            <div style={{ padding: '15px', width: '100%' }}>
              <div className="progress-chapter-details">
                <h3 className="progress-chapter-title">
                  {item.title}
                </h3>
                <button>
                  <Image
                    src={ProgressAttempt}
                    alt="Tree"
                    width={30}
                    height={30}
                  />
                </button>
              </div>
              <button
                className={`
                progress-chapter-action
                ${item.status === 'Attempt Quest' ? 'progressAtempted' : 'progressBooster'}
              `}
                onClick={() => item.status === 'Attempt Quest' && setIsPopupOpen(true)}
              >
                {item.status}
                {item.status === 'Boost' && (
                  <Image
                    src={ProgressLamp}
                    alt="Boost Icon"
                    width={20}
                    height={20}
                    className="button-icon"
                  />
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
      {isPopupOpen && (
        <div className="modal-overlay" onClick={() => setIsPopupOpen(false)}>
          <div className="progress-modal-content" onClick={(e) => e.stopPropagation()}>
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
                <p>Rule of difference between three digit number and number obtained by reversing</p>
                <p>Rule of difference between three digit number and number obtained by reversing</p>
                <p>Rule of difference between three digit number and number obtained by reversing</p>
              </div>
              <div style={{display:'flex' , justifyContent:'flex-end'}}>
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
              <button
                className="cancel-btn"
              >
                Cancel
              </button>
              <button  className="yes-btn">
                Yes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default Progress;





