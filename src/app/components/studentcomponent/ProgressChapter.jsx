`use client`;
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { FiArrowLeft } from "react-icons/fi";
import Link from "next/link";
import ProficientIcon from "../../../../public/images/studentimg/ProficientIcon.svg";
import BeginnerIcon from "../../../../public/images/studentimg/BeginnerIcon.svg";
import DevelopingIcon from "../../../../public/images/studentimg/DevelopingIcon.svg";
import { IoChevronDownOutline, IoChevronUpOutline } from "react-icons/io5";
import { useRouter, useSearchParams } from "next/navigation";
import axiosInstance from "../../auth";
import { RxCross2 } from "react-icons/rx";
import Coin from "../../../../public/images/studentimg/Coin.svg";
import Gems from "../../../../public/images/studentimg/Gems.svg";
import ReadinessPink from "../../../../public/images/studentimg/ReadinessPink.svg";
import AnalyzeCuate from "../../../../public/images/studentimg/AnalyzeCuate.png";
import Loader from "../../components/studentcomponent/Loader";
const ProgressChapter = ({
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
  setShowKey
}) => {
  // console.log('courseId',courseId);
  // State to manage the active tab (readiness or performance)
  console.log("testTypetestType", testType);
  const [activeTab, setActiveTab] = useState("readiness");
  const [questPopShow, setQuestPopShow] = useState(false);
  // questPopShow
  // performance
  const [expandedIndexes, setExpandedIndexes] = useState([]);
  const [topicName, setTopicName] = useState("");
  const [heading, setHeading] = useState("");
  const [subHeading, setSubHeading] = useState("");
  const [gems, setGems] = useState("");
  const [testUrl, setTestUrl] = useState("");
  const [isLoader, setIsloader] = useState(false);
  const [isSave, setIsSave] = useState(false);
  const [rewardPoint, setRewardPoint] = useState(0);

  // setHeading setSubHeading
  const router = useRouter();
  // Dependency array ensures the effect runs when chapterId or courseId changes

  useEffect(() => {
    console.log("Active Tab:", testType);
    let typetab =
      testType == "PE" || testType == "CLT" ? "performance" : "readiness";
    setActiveTab(typetab);
  }, [testType]);

  console.log("==========111", progressChapterData);
  console.log("==========222", progressChapterDataTab);
  const readinessData = progressChapterData;
  // Function to toggle the expand/collapse state for items

  useEffect(() => {
    if (progressChapterDataTab?.data?.tab?.topics) {

      // Set all indexes as expanded
      if(showList == true) {

      const allIndexes = progressChapterDataTab.data.tab.topics.map((_, index) => index);
      setExpandedIndexes(allIndexes);

      }

      //   else if(progressChapterRight == false) {

    //     setExpandedIndexes([0]);
    //   }

    }
  }, [progressChapterDataTab,showList,progressChapterRight]);


  useEffect(() => {

    setExpandedIndexes([0]);

  }, []);

//     console.log('index',index);
  const toggleExpand = (index) => {
    setShowList(false);
    console.log('index',index);
    if (expandedIndexes.includes(index)) {
      setExpandedIndexes(expandedIndexes.filter((i) => i !== index));
    } else {
      setExpandedIndexes([...expandedIndexes, index]);
    }
  };

  const handleGoBack = () => {
    router.back();
  };

  const handleQuestQuiz = (
    topicId,
    required_gem,
    rewardAwarded,
    topicName,
    schoolId,
    sectionId,
    is_topic_submit,
    is_topic_saved
  ) => {
    localStorage.setItem("reward_awarded", rewardAwarded);
    setIsSave(is_topic_saved);
    setRewardPoint(rewardAwarded);
    setTopicName(topicName);
    setHeading("Discover the Explorer Within You!");
    setSubHeading("Start your quiz if you’ve studied this topic in class.");
    const totalGems = balanceData.data.cur_gems;
    setGems(required_gem);

    let redirectUrl = `/student/testenvironment?schoolId=${schoolId}&&chapterId=${chapterId}&courseId=${courseId}&sectionId=${sectionId}&topicId=${topicId}&popupType=Quest`;
    setTestUrl(redirectUrl);
    console.log();
    // setQuestPopShow(true);
    if (is_topic_submit == false) {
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
      `/student/reviewquestion?schoolId=${school_id}&&chapterId=${chapterId}&courseId=${courseId}&sectionId=${section_id}&topicId=${topic_id}&lu_ids=${lu_ids_on_that_topic}`
    );
  };
  const handleClosePopup = () => {
    setQuestPopShow(false);
  };
  return (
    <div className="progress-chapter-container">
      {/* Header Section */}
      <div className="progressheader">
        <button
          onClick={handleGoBack}
          style={{
            display: "flex",
            border: "none",
            backgroundColor: "transparent",
          }}
        >
          <FiArrowLeft className="back-icon" />
        </button>
        <h2>
          {activeTab == "readiness" &&
            (readinessData.data ? readinessData.data.chapter_name[0] : "")}
          {activeTab == "performance" &&
            (progressChapterDataTab.data
              ? progressChapterDataTab.data.chapter_name[0]
              : "")}
        </h2>
      </div>

      {/* Tabs for Chapter Readiness and Performance */}
      <div className="tabs">
        <div className="swift-tab">
          <button
            className={`tab ${activeTab === "readiness" ? "active" : ""}`}
            onClick={() => {
              setActiveTab("readiness");
              setProgressChapterRight(true);
              setShowKey(0);
            setShowBeginner(true);
            setShowProficient(true);
            setShowDeveloping(true);
            setExpandedIndexes([0]);
            setShowList(false);
            }}
          >
            Chapter Readiness
          </button>
          <button
            className={`tab ${activeTab === "performance" ? "active" : ""}`}
            onClick={() => {
              setActiveTab("performance");
              setProgressChapterRight(false);
            }}
          >
            Chapter Performance
          </button>
        </div>
      </div>

      {/* Content Section */}
      <div className="content">
        {activeTab === "readiness" && (
          <div className="readiness-content">
            {readinessData.data && readinessData.data.tab_flag ? (
              readinessData.data.tab.lu_list.map((item, index) => (
                <div key={index} className="chapter-item">
                  <div className="chapter-icon">
                    <Image
                      src={ProficientIcon}
                      alt="Chapter Icon"
                      width={25}
                      height={25}
                    />
                    {/* <Image src={BeginnerIcon} alt="Chapter Icon" width={25} height={25} /> */}
                    {/* <Image src={DevelopingIcon} alt="Chapter Icon" width={25} height={25} /> */}
                  </div>
                  <span className="chapter-text">{item.lu_name}</span>
                </div>
              ))
            ) : (
              <div className="quiz-unavailable">
                <Image
                  src={AnalyzeCuate}
                  alt="Chapter Icon"
                  width={300}
                  height={300}
                />
                <h3>Quiz Unavailable</h3>
                <p>
                  The chapter readiness quiz is not available for this chapter.
                </p>
              </div>
            )}
          </div>
        )}
        {/* ${showList ? 'expanded' : ''} */}
        {activeTab === "performance" && (
          <div className="performance-content">
            {progressChapterDataTab.data &&
            progressChapterDataTab.data.tab_flag ? (
              progressChapterDataTab.data.tab.topics.map(
                (item, index) => (
                  console.log("item", item),
                  console.log("item", item.having_PE),
                  (
                    <div
                      key={index}
                      className={`chapter-item ${
                        expandedIndexes.includes(index) ? "expanded" : ""
                      } ${showList ? 'expanded' : ''}`}
                      style={{ flexDirection: "column", alignItems: "start" }}
                    >
                      <div
                        className="chapter-header"
                        onClick={() => toggleExpand(index)}
                      >
                        <div className="updown-icon">
                          {expandedIndexes.includes(index) ? (
                            <IoChevronUpOutline size={25} />
                          ) : (
                            <IoChevronDownOutline size={25} />
                          )}
                        </div>
                        <span className="chapter-text">{item.topic_name}</span>
                      </div>
                      {/* {(expandedIndexes.includes(index) || showList) && ( */}
                      {(expandedIndexes.includes(index)) && (
                        <div style={{ width: "100%" }}>

                          {item.lu_list.length > 0 && (
                            <div className="chapter-details">
                              {item.lu_list.map((detail, idx) => {
                                console.log(
                                  "detaildetail",
                                  detail.growth_state
                                );

                                if (
                                  detail.growth_state == "beginner" &&
                                  showBeginner
                                ) {
                                  return (
                                    <div
                                      key={idx}
                                      className="detail-item beginner-stage"
                                    >
                                      <div className="chapter-icon">
                                        <Image
                                          src={detail.growth_state_icon}
                                          alt={detail.growth_state}
                                          width={25}
                                          height={25}
                                        />
                                      </div>
                                      <span className="detail-text">
                                        {detail.lu_name}
                                      </span>
                                    </div>
                                  );
                                }

                                if (
                                  detail.growth_state == "developing" &&
                                  showDeveloping
                                ) {
                                  return (
                                    <div
                                      key={idx}
                                      className="detail-item beginner-stage"
                                    >
                                      <div className="chapter-icon">
                                        <Image
                                          src={detail.growth_state_icon}
                                          alt={detail.growth_state}
                                          width={25}
                                          height={25}
                                        />
                                      </div>
                                      <span className="detail-text">
                                        {detail.lu_name}
                                      </span>
                                    </div>
                                  );
                                }

                                if (
                                  detail.growth_state == "proficient" &&
                                  showProficient
                                ) {
                                  return (
                                    <div
                                      key={idx}
                                      className="detail-item beginner-stage"
                                    >
                                      <div className="chapter-icon">
                                        <Image
                                          src={detail.growth_state_icon}
                                          alt={detail.growth_state}
                                          width={25}
                                          height={25}
                                        />
                                      </div>
                                      <span className="detail-text">
                                        {detail.lu_name}
                                      </span>
                                    </div>
                                  );
                                }

                                // You can add more conditions here if needed

                                return null; // Ensure the map function always returns something
                              })}
                            </div>
                          )}
                        </div>
                      )}

                      {(item.having_PE ||
                        item.having_PAA ||
                        item.having_practice ||
                        item.review_test) && (
                        <div className="chapter-actions">
                          {item.having_PE && (
                            <button
                              className="action-btn attempt-booster"
                              onClick={() =>
                                handleQuestQuiz(
                                  item.topic_id,
                                  item.required_gem,
                                  item.reward_awarded,
                                  item.topic_name,
                                  progressChapterDataTab.data.school_id,
                                  progressChapterDataTab.data.section_id,
                                  item.is_topic_submit,
                                  item.is_topic_saved
                                )
                              }
                            >
                              {" "}
                              {item.is_topic_saved == true
                                ? "Resume Quest"
                                : "Attempt Quest"}
                            </button>
                          )}

                          {item.having_PAA && (
                            <button className="action-btn  review-questions ">
                              {" "}
                              Review Questions
                            </button>
                          )}

                          {item.having_practice && (
                            <button className="action-btn  practice ">
                              {" "}
                              Attempt Quest
                            </button>
                          )}

                          {item.review_test && (
                            <button
                              className="action-btn  practice "
                              onClick={() =>
                                handleReviewQuestQuiz(
                                  item.topic_id,
                                  item.topic_name,
                                  progressChapterDataTab.data.school_id,
                                  progressChapterDataTab.data.section_id,
                                  item.lu_ids_on_that_topic
                                )
                              }
                            >
                              {" "}
                              Review
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  )
                )
              )
            ) : (
              <div className="quiz-unavailable">
                <Image
                  src={AnalyzeCuate}
                  alt="Chapter Icon"
                  width={300}
                  height={300}
                />
                <h3>Quiz Unavailable</h3>
                <p>The chapter quest quiz is not available for this chapter.</p>
              </div>
            )}
          </div>
        )}
        {isLoader ? <Loader /> : ""}
      </div>
      {questPopShow && (
        <div className="popup-overlay">
          <div className="popup-box">
            <div className="popup-header" style={{ justifyContent: "left" }}>
              <div className="popup-header-left">
                <h2>Quest</h2>
                <span>{topicName}</span>
              </div>
              <button className="close-btn" onClick={() => handleClosePopup()}>
                {" "}
                <RxCross2 />{" "}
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
              <Link
                href={testUrl}
                // href={testUrl}
                // onClick={() => handleClosePopup("Readiness")}
                className="understood-btn gem-btn"
              >
                {/* Start (Use {requiredgem}{" "} */}
                {isSave == true ? "Resume" : "Start"}
                {/* (Use {gems}{" "}
          <Image src={Gems} alt="Discovery Coins" width={20} height={20} /> ){" "} */}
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
    </div>
  );
};

export default ProgressChapter;
