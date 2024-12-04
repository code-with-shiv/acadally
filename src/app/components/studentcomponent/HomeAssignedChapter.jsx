"use client";
// import '../../../../public/style/student.css';
import React, { useEffect, useState } from "react";

import Select from "react-select";
import Link from "next/link";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";

import TopSvg from "../../../../public/images/studentimg/top-svg.svg";
import BtmSvg from "../../../../public/images/studentimg/btm-svg.svg";
import GoldBox from "../../../../public/images/studentimg/GoldBox.svg";
import OngoingMaths from "../../../../public/images/studentimg/OngoingMaths.svg";
import MagicLamp from "../../../../public/images/studentimg/MagicLamp.svg";
import Readiness from "../../../../public/images/studentimg/Readiness.svg";
import Quest from "../../../../public/images/studentimg/Quest.svg";
import Milestone from "../../../../public/images/studentimg/Milestone.svg";
import Lock from "../../../../public/images/studentimg/Lock.svg";
import locked from "../../../../public/images/studentimg/locked.svg";
import ReadinessPink from "../../../../public/images/studentimg/ReadinessPink.svg";
import Coin from "../../../../public/images/studentimg/Coin.svg";
import Gems from "../../../../public/images/studentimg/Gems.svg";
import GreenTick from "../../../../public/images/studentimg/GreenTick.svg";
import ReadinessBlue from "../../../../public/images/studentimg/ReadinessBlue.svg";
import PlantPopup from "../../../../public/images/studentimg/PlantPopup.svg";
import TreePopup from "../../../../public/images/studentimg/TreePopup.svg";
import JinnyLamp from "../../../../public/images/studentimg/JinnyLamp.svg";
import Oops from "../../../../public/images/studentimg/oops.svg";
import Right from "../../../../public/images/studentimg/right.svg";
const HomeAssignedChapter = ({ chapterData, balanceData,userLoginData, setReCall}) => {
  // const [totalGems, setTotalGems] = useState(balanceData.data.cur_gems);
//   console.log('userLoginData', userLoginData[0].data);
//   response[0]?.data?.firstlogin
// first_time
// today_login_flag
// const [reCall, setReCall] = useState(0);

  const [chapterName, setChapterName] = useState("");
  const [heading, setHeading] = useState("");
  const [subHeading, setSubHeading] = useState("");

  const [requiredgem, setRequiredgem] = useState("");
  const [rewardawarded, setRewardawarded] = useState(0);
  const [popType, setPopType] = useState("");
  const [chapterId, setChapterId] = useState(0);
  const [courseId, setCourseId] = useState(0);
  const [sectionId, setSectionId] = useState(0);
  const [topicId, setTopicId] = useState(0);
  const [testUrl, setTestUrl] = useState('');
  const[schoolId,setschoolId] = useState(0);
  const [showPopup, setShowPopup] = useState({
    Readiness: false,
    // Quest: false,
    // Milestone: false,
    magicLamp: false,
    OopsPopUp: false,
    readinessblue: false,
    plant: false,
    tree: false,
    welcome: false,
    discoveryCoins: false,
    discoveryGems: false,
    welcomeback:false,
  });

  useEffect(() => {
    console.log("userLoginData",userLoginData);
    let firstTime = false;
    let todayLogin = false;
    if (userLoginData) {
        // Access first_time and today_login_flag safely
        // const firstTime = userLoginData.data.first_time;
        // const todayLogin = userLoginData.data.today_login_flag;
  
        // console.log("First Time Login:", firstTime);
        // console.log("Today Login Flag:", todayLogin);
        firstTime = userLoginData.data?.first_time;
         todayLogin = userLoginData.data?.today_login_flag;
      } 

    console.log("firstTimefirstTime",firstTime);
    console.log("firstTimefirstTime",todayLogin);
    if (typeof window !== "undefined") {
        localStorage.removeItem("firstTime");
        localStorage.removeItem("todayLogin");
      }
    if (firstTime == true) {

      setShowPopup((prevState) => ({ ...prevState, welcome: true }));
      if (typeof window !== "undefined") {
        // localStorage.setItem("firstTime", true);
      }
    //   setReCall((prevState) => (prevState === 0 ? 1 : 0)); 
    } else if (todayLogin == true) {
      setShowPopup((prevState) => ({ ...prevState, welcomeback: true }));
      if (typeof window !== "undefined") {
        // localStorage.setItem("todayLogin", true);
      }
    //   setReCall((prevState) => (prevState === 0 ? 1 : 0)); 
    } else {

      setShowPopup((prevState) => ({ ...prevState, welcomeback: false }));
      setShowPopup((prevState) => ({ ...prevState, welcome: false }));

      if (typeof window !== "undefined") {
        localStorage.removeItem("firstTime");
        localStorage.removeItem("todayLogin");
      }

      //  setReCall((prevState) => (prevState === 0 ? 1 : 0));
    }
  }, [userLoginData]);

  const handleLoginClick = (value) => {
    console.log('firsttimedata',value);

    if(value == 'firsttime'){
        localStorage.setItem("firstTime", true);
    }else if(value == 'todaylogin'){
        localStorage.setItem("todayLogin", true);
    }

    setReCall((prevState) => (prevState === 0 ? 1 : 0));

  };

  const handleIconClick = (
    popupType,
    heading,
    required_gem,
    reward_awarded,
    is_submit,
    schoolId,
    chapterId,
    sectionId,
    courseId,
    topicId=0,
  ) => {
    // console.log("heading", heading);
    // console.log("popupType", popupType);
    localStorage.removeItem("reward_awarded");
    console.log("chapterId", chapterId);
    console.log("popupType", popupType);
    console.log("courseId", courseId);
    console.log("sectionId", sectionId);
    console.log("topicId", topicId);
    console.log("reward_awarded",reward_awarded);
    localStorage.setItem("reward_awarded",reward_awarded);
  //   const [chapterId, setChapterId] = useState(0);
  // const [courseId, setCourseId] = useState(0);
  // const [sectionId, setSectionId] = useState(0);
  // const [topicId, setTopicId] = useState(0);

    setschoolId(schoolId);
    setChapterId(chapterId);
    setCourseId(courseId);
    setSectionId(sectionId);
    setTopicId(topicId);
    setChapterName(heading);
    setPopType(popupType);
    setRequiredgem(required_gem);
    setRewardawarded(reward_awarded);

    let redirectUrl = `/student/testenvironment?schoolId=${schoolId}&&chapterId=${chapterId}&courseId=${courseId}&sectionId=${sectionId}&topicId=${topicId}&popupType=${popupType}`;
    setTestUrl(redirectUrl);
    if (popupType == "Readiness") {
      setHeading("Time to begin your learning adventure!");
      setSubHeading("Start this quiz to explore your chapter readiness.");
    } else if (popupType == "Quest") {
      setHeading("Discover the Explorer Within You!");
      setSubHeading("Start your quiz if you’ve studied this topic in class.");
    } else if (popupType == "Milestone") {
      setHeading("Ready to conquer your learning!");
      setSubHeading("Start this quiz to discover your understanding.");
    }

    // let totalGems = balanceData.data.cur_gems ? balanceData.data.cur_gems : 0;
    let totalGems = balanceData?.data?.cur_gems || 0;

    // console.log("totalGems", totalGems);
    console.log("required_gem", required_gem);
    if (is_submit == false) {
      if (required_gem == -1) {
      } else {
        if (totalGems >= required_gem) {
          // If there are enough gems, show the intended popup
          setShowPopup({ ...showPopup, [popupType]: true });
        } else {
          // Otherwise, show the "OopsPopUp" (not enough gems)
          setShowPopup({ ...showPopup, ["OopsPopUp"]: true });
        }
      }
    } else {
  
    }
  };

  //   const handleClosePopup = (popupType,nextPopupType = null) => {
  //     console.log("handleClosePopup",popupType);
  //     // setShowPopup({ ...showPopup, [popupType]: false });
  //     setShowPopup({
  //         // Readiness: false,
  //         // magicLamp: false,
  //         // OopsPopUp: false,
  //         // readinessblue: false,
  //         // plant: false,
  //         // tree: false,
  //         Readiness: false,
  //         // Quest: false,
  //         // Milestone: false,
  //         magicLamp: false,
  //         OopsPopUp: false,
  //         readinessblue: false,
  //         plant: false,
  //         tree: false,
  //         welcome:true,
  //         discoveryCoins: false,
  //         discoveryGems: false,
  //       });
  //          // Open the next popup if `nextPopupType` is provided
  //     if (nextPopupType) {
  //         setShowPopup((prev) => ({
  //             ...prev,
  //             [nextPopupType]: true,
  //         }));
  //     }

  //   };

  const handleClosePopup = (popupType= null, nextPopupType = null) => {

        setShowPopup({
        // Readiness: false,
        // magicLamp: false,
        // OopsPopUp: false,
        // readinessblue: false,
        // plant: false,
        // tree: false,
        Readiness: false,
        // Quest: false,
        // Milestone: false,
        // magicLamp: false,
        // OopsPopUp: false,
        // readinessblue: false,
        // plant: false,
        // tree: false,
        // welcome:true,
        // discoveryCoins: false,
        // discoveryGems: false,
      });
    setShowPopup((prevState) => ({
      ...prevState,
      [popupType]: false,
      ...(nextPopupType ? { [nextPopupType]: true } : {}),
    }));
  };

  //   handleClosePopup = (popupType, nextPopupType = null) => { setShowPopup((prevState) => ({ ...prevState, [popupType]: false, ...(nextPopupType ? { [nextPopupType]: true } : {}), })); };

//   console.log("================================", chapterData);
  // console.log(data);
  // const [isEvenTopic, setIsEvenTopic] = useState(true);
  let isTopSvg = true;
  return (
    <div className="mainContent">
      {chapterData &&
        chapterData.data &&
        chapterData.data.chapter_data &&
        chapterData.data.chapter_data.map((chapter) => (
          <div key={chapter.chapter_id}>
            <div className="sticky">
              <div className="progress-head">
                <div
                  className="progress-head-icon"
                  style={{ backgroundColor: "rgba(255, 138, 0, 0.1)" }}
                >
                  <Image
                    src={OngoingMaths}
                    alt="Ongoing Maths"
                    className="progress-show"
                  />
                </div>
                <div className="progress-details">
                  <div className="progress-info">
                    <span>{chapter.chapter_name}</span>
                    <p>{chapter.due_date}</p>
                  </div>
                  <div className="chapter-info">
                    <Link href="/" className="previous-chapter-btn">
                      {chapter.status}
                    </Link>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                      }}
                    >
                      <div>
                        <p>
                          <span style={{ color: "#FF8A00", fontSize: "12px" }}>
                            {chapter.total_activity_completion}/
                            {chapter.total_activity}
                          </span>{" "}
                          Quizzes
                        </p>
                      </div>
                      <div className="progress-bar-background">
                        <div
                          className="progress-bar-fill"
                          style={{
                            width: `${
                              (chapter.total_activity_completion /
                                chapter.total_activity) *
                              100
                            }%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
                <Image
                  src={GoldBox}
                  alt="GoldBox"
                  className="progress-show"
                  style={{ marginLeft: "16px" }}
                />
              </div>
            </div>

            {chapter.crq && chapter.crq.length > 0 && (
              <div className="stage">
                <div className={isTopSvg ? "stage-icon1" : "stage-icon2"}>
                  <span
                    onClick={() =>
                      handleIconClick(
                        "Readiness",
                        chapter.chapter_name,
                        chapter.chapter_id == -1
                          ? -1
                          : chapter.crq[0].required_gem,
                        chapter.chapter_id == -1
                          ? -1
                          : chapter.crq[0].reward_awarded,
                        // chapter.crq[0].reward_awarded,
                        chapter.crq[0].is_submit,
                        chapter.school_id,
                        chapter.chapter_id,
                        chapter.section_id,
                        chapter.course_id,
                        // chapter.crq[0].topics,
                      )
                    }
                  >
                    <Image
                      src={chapter.crq[0].icon}
                      width={80}
                      height={80}
                      //   alt="Quest"
                      className="progress-icon"
                    />
                  </span>
                  <p>{chapter.crq[0].module_name}</p>{" "}
                  {/* Display chapter.crq */}
                </div>
                <Image
                  src={isTopSvg ? TopSvg : BtmSvg}
                  //   alt="Top svg"
                  className="progress-show responsive-svg"
                />
                {(isTopSvg = !isTopSvg)}{" "}
                {/* Toggle the image for the next chapter */}
              </div>
            )}
    {/* chapter?.topics? */}
            {chapter?.topics?.map((topic) => {
              // Alternating logic based on topic index and previous state
              //   const currentSvg = isTopSvg ? TopSvg : BtmSvg;
              //   const currentPath = isTopSvg ? "stage-icon1" : "stage-icon2";
              //   isTopSvg = !isTopSvg; // Toggle image after every topic

              return (
                <div key={topic.id} className="progress">
                  <div className="topic-name-container">
                    <div className="topicline"></div>
                    <div className="topic-name-box">{topic.name}</div>
                    <div className="topicline"></div>
                  </div>

                  {/* {topic.activity.map((activity, index) => ( */}
                  {topic.activity &&
  (
    Array.isArray(topic.activity)
      ? topic.activity // If it's an array, use it as-is
      : [topic.activity] // If it's a single object, wrap it in an array
  ).map((activity, index) => {
    const currentSvg = isTopSvg ? TopSvg : BtmSvg;
    const currentPath = isTopSvg ? "stage-icon1" : "stage-icon2"; // Toggle icon path based on topic index
    isTopSvg = !isTopSvg; // Toggle image for the next activity

    return (
      <div key={activity.topic_id} className="stage">
        <div className={currentPath}>
          <span
            onClick={() =>
              handleIconClick(
                "Quest",
                topic.name,
                chapter.chapter_id === -1
                  ? -1
                  : activity.required_gem,
                chapter.chapter_id === -1
                  ? -1
                  : activity.reward_awarded,
                activity.is_topic_submit,
                chapter.school_id,
                chapter.chapter_id,
                        chapter.section_id,
                        chapter.course_id,
                        topic.id,

                        
              )
            }
          >
            <Image
              src={activity.icon}
              width={80}
              height={80}
              className="progress-icon"
            />
          </span>
          <p>{activity.module_name}</p>
        </div>
        <Image
          src={currentSvg}
          className="progress-show responsive-svg"
        />
      </div>
    );
  })}

                  {/* {topic.activity &&
                    topic.activity.length > 0 &&
                    topic.activity.map((activity, index) => {
                      const currentSvg = isTopSvg ? TopSvg : BtmSvg;
                      const currentPath = isTopSvg
                        ? "stage-icon1"
                        : "stage-icon2"; // Toggle icon path based on topic index
                      isTopSvg = !isTopSvg; // Toggle image for the next activity

                      return (
                        <div key={activity.topic_id} className="stage">
                          <div className={currentPath}>
                            <span
                              onClick={() =>
                                handleIconClick(
                                  "Quest",
                                  topic.name,
                                  chapter.chapter_id == -1
                                    ? -1
                                    : activity.required_gem,
                                  chapter.chapter_id == -1
                                    ? -1
                                    : activity.reward_awarded,
                                  activity.is_topic_submit
                                )
                              }
                            >
                              <Image
                                src={activity.icon}
                                width={80}
                                height={80}
                                //   alt="Quest"
                                className="progress-icon"
                              />
                            </span>
                            <p>{activity.module_name}</p>
                          </div>
                          <Image
                            src={currentSvg}
                            //   alt="Top svg"
                            className="progress-show responsive-svg"
                          />
                        </div>
                      );
                    })} */}
                  {/* ))} */}
                </div>
              );
            })}

            {chapter.clt && chapter.clt.length > 0 && (
              <>
                <div class="topic-name-container">
                  <div class="topicline"></div>
                  <div class="topic-name-box">Topic Name</div>
                  <div class="topicline"></div>
                </div>
                <div className="stage">
                  <div className={isTopSvg ? "stage-icon1" : "stage-icon2"}>
                    <span
                      onClick={() =>
                        handleIconClick(
                          "Milestone",
                          chapter.chapter_name,
                          chapter.chapter_id == -1
                            ? -1
                            : chapter.clt[0].required_gem,
                          chapter.chapter_id == -1
                            ? -1
                            : chapter.clt[0].reward_awarded,
                          chapter.clt[0].is_clt_submit,
                          chapter.school_id,
                          chapter.chapter_id,
                        chapter.section_id,
                        chapter.course_id,
                        )
                      }
                    >
                      <Image
                        src={chapter.clt[0].icon}
                        width={80}
                        height={80}
                        // alt="Milestone"
                        className="progress-icon"
                      />
                    </span>
                    <p>Milestone</p>
                  </div>
                  <Image
                    src={isTopSvg ? TopSvg : BtmSvg}
                    alt="Bottom Svg"
                    className="progress-show responsive-svg"
                  />
                  {chapter.paa && chapter.paa.length > 0 && (
                    <Image
                      className={isTopSvg ? "magicright" : "magicleft"}
                      src={MagicLamp}
                      //   alt="Magic Lamp"
                      style={{
                        position: "relative",
                        left: "-35%",
                        top: "-15px",
                        cursor: "pointer",
                      }}
                      onClick={() => handleIconClick("magicLamp")}
                    />
                  )}
                  {(isTopSvg = !isTopSvg)}
                </div>
              </>
            )}
          </div>
        ))}
      {/* Popups Section */}
      {(showPopup.Readiness || showPopup.Milestone || showPopup.Quest) && (
        <ReadinessPopupBox
          handleClosePopup={handleClosePopup}
          heading={heading}
          subHeading={subHeading}
          chapterName={chapterName}
          popType={popType}
          requiredgem={requiredgem}
          rewardawarded={rewardawarded}
          testUrl={testUrl}
          // chapterId={chapterId}
          // courseId={courseId}
          // topicId={topicId}
          // sectionId={sectionId}
          // requiredgem={requiredgem}
          // rewardawarded={rewardawarded}
        />
      )}
      {/* {showPopup.Readiness && showPopup.Milestone && showPopup.Quest &&(
        <ReadinessPopupBox handleClosePopup={handleClosePopup} />
      )} */}
      {/* {showPopup.Quest && <QuestPopupBox handleClosePopup={handleClosePopup} />}
      {showPopup.Milestone && (
        <MilestonePopupBox handleClosePopup={handleClosePopup} />
      )} */}
      {showPopup.OopsPopUp && <OopsPopUp handleClosePopup={handleClosePopup} />}
      {/* OopsPopUp */}
      {showPopup.magicLamp && (
        <MagicLampPopupBox handleClosePopup={handleClosePopup} />
      )}
      {showPopup.readinessblue && (
        <ReadinessBluePopupBox handleClosePopup={handleClosePopup} />
      )}
      {showPopup.plant && <PlantPopupBox handleClosePopup={handleClosePopup} />}
      {showPopup.tree && <TreePopupBox handleClosePopup={handleClosePopup} />}
      {showPopup.welcome && (
        <WelcomePopupBox handleClosePopup={handleClosePopup} />
      )}
      {showPopup.welcomeback && (
        <WelcomeBackPopupBox handleClosePopup={handleClosePopup} handleLoginClick={handleLoginClick} />
      )}
      {/* WelcomeBackPopupBox */}
      {showPopup.discoveryCoins && (
        <DiscoveryCoinsPopupBox handleClosePopup={handleClosePopup} />
      )}{" "}
      {showPopup.discoveryGems && (
        <DiscoveryGemsPopupBox handleClosePopup={handleClosePopup} handleLoginClick={handleLoginClick}/>
      )}
    </div>
  );
};

// Popup Boxes Code Section

{
  /* Readiness Popup */
}

const ReadinessPopupBox = ({
  handleClosePopup,
  popType,
  chapterName,
  heading,
  subHeading,
  requiredgem,
  rewardawarded,
  testUrl,
}) => (
  <div className="popup-overlay">
    <div className="popup-box">
      <div className="popup-header" style={{ justifyContent: "left" }}>
        <div className="popup-header-left">
          <h2>{popType}</h2>
          <span>{chapterName}</span>
        </div>
        <button
          className="close-btn"
          onClick={() => handleClosePopup("Readiness")}
        >
          {" "}
          <RxCross2 />{" "}
        </button>
      </div>
      <div className="popup-center">
        <span>
          <Image src={Coin} alt="Discovery Coins" width={25} height={25} />+
          {rewardawarded}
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
          // onClick={() => handleClosePopup("Readiness")}
          className="understood-btn gem-btn"
        >
          Start (Use {requiredgem}{" "}
          <Image src={Gems} alt="Discovery Coins" width={20} height={20} /> ){" "}
        </Link>
        <div className="three-dots">
          <span style={{ color: "#FD6845", fontWeight: "700", fontSize: "14" }}>
            {" "}
            P.S. You can submit this quiz only once.
          </span>
        </div>
      </div>
    </div>
  </div>
);

{
  /* Quest Popup */
}
const OopsPopUp = ({ handleClosePopup }) => (
  <div className="popup-overlay">
    <div className="popup-box oops-popup">
      <Image
        src={Oops}
        alt="Icon"
        className="background-icon"
        style={{ marginLeft: "10%" }}
      />
      <div className="popup-content">
        <h3 style={{ color: "#5E5E5E", marginBottom: "12px" }}>
          You need 2 gems to attempt this quiz. Buy them using discovery coins.
        </h3>
      </div>
      <div className="popup-footer">
        <button
          onClick={() => handleClosePopup("OopsPopUp")}
          className="understood-btn"
        >
          Buy Now
        </button>
      </div>
    </div>
  </div>
);

{
  /* Booster Popup */
}
const MagicLampPopupBox = ({ handleClosePopup }) => (
  <div className="popup-overlay">
    <div
      className="popup-box"
      style={{
        background: "#FDF4DB",
      }}
    >
      <div className="popup-header">
        {/* <h2>Booster</h2> */}
        <button
          className="close-btn"
          onClick={() => handleClosePopup("magicLamp")}
          style={{ top: "5px" }}
        >
          {" "}
          <RxCross2 />{" "}
        </button>
      </div>
      <Image
        src={JinnyLamp}
        alt="BoosterPopup"
        className="progress-popup-icon"
      />
      <div className="popup-content">
        <p>
          A booster strengthens your understanding of a concept. Watch a short
          video and take a quiz to quickly bridge any learning gaps.
        </p>
      </div>
      <div className="popup-footer">
        <button
          onClick={() => handleClosePopup("magicLamp")}
          className="understood-btn"
        >
          I Understand
        </button>
      </div>
    </div>
  </div>
);

{
  /* Readiness Blue Popup */
}
const ReadinessBluePopupBox = ({ handleClosePopup }) => (
  <div className="popup-overlay">
    <div className="popup-box">
      <div className="popup-header" style={{ justifyContent: "left" }}>
        <div className="popup-header-left">
          <h2>Readiness</h2>
          <span>Knowing Our Numbers</span>
        </div>
        <button
          className="close-btn"
          onClick={() => handleClosePopup("readinessblue")}
        >
          {" "}
          <RxCross2 />{" "}
        </button>
      </div>
      <div className="popup-center">
        <span>
          <Image src={Coin} alt="Discovery Coins" width={25} height={25} />
          +150
        </span>
        <Image
          src={ReadinessBlue}
          alt="Readiness Pink"
          className="progress-popup-icon"
        />
      </div>

      <div className="popup-content" style={{ marginTop: "0px" }}>
        <h3>Ready to conquer your learning!</h3>
        <p>Start this quiz to discover your understanding.</p>
      </div>
      <div className="popup-footer">
        <button
          onClick={() => handleClosePopup("Readiness")}
          className="understood-btn gem-btn"
        >
          Start (Use 2{" "}
          <Image src={Gems} alt="Discovery Coins" width={20} height={20} /> ){" "}
        </button>
        <div className="three-dots">
          <span style={{ color: "#FD6845", fontWeight: "700", fontSize: "14" }}>
            {" "}
            P.S. You cannot attempt quests after attempting this milestone.
          </span>
        </div>
      </div>
    </div>
  </div>
);

{
  /* Plant Popup */
}
const PlantPopupBox = ({ handleClosePopup }) => (
  <div className="popup-overlay">
    <div className="popup-box">
      <div className="popup-header">
        <h2>Plant</h2>
        <button className="close-btn" onClick={() => handleClosePopup("plant")}>
          {" "}
          <RxCross2 />{" "}
        </button>
      </div>
      <Image
        src={PlantPopup}
        alt="PlantPopup"
        className="progress-popup-icon"
      />
      <div className="popup-content">
        <h3 style={{ color: "#5E5E5E" }}>You are developing!</h3>
        <p>
          You understand the basics and are making progress, but there&apos;s
          still room to grow.
        </p>
      </div>
      <div className="popup-footer">
        <button
          onClick={() => handleClosePopup("plant")}
          className="understood-btn"
        >
          I Understand
        </button>
        <div className="three-dots">
          <div className="dot"></div>
          <div className="dot middle"></div>
          <div className="dot"></div>
        </div>
      </div>
    </div>
  </div>
);

{
  /* Tree Popup */
}
const TreePopupBox = ({ handleClosePopup }) => (
  <div className="popup-overlay">
    <div className="popup-box">
      <div className="popup-header">
        <h2>Tree</h2>
        <button className="close-btn" onClick={() => handleClosePopup("tree")}>
          {" "}
          <RxCross2 />{" "}
        </button>
      </div>
      <Image src={TreePopup} alt="TreePopup" className="progress-popup-icon" />
      <div className="popup-content">
        <h3 style={{ color: "#5E5E5E" }}>You are Proficient!</h3>
        <p>
          A tree indicates you have a strong understanding of the sub-concept.
          You can easily apply your knowledge and skills effectively.
        </p>
      </div>
      <div className="popup-footer">
        <button
          onClick={() => handleClosePopup("tree")}
          className="understood-btn"
        >
          I Understand
        </button>
        <div className="three-dots">
          <div className="dot"></div>
          <div className="dot middle"></div>
          <div className="dot"></div>
        </div>
      </div>
    </div>
  </div>
);

const WelcomePopupBox = ({ handleClosePopup }) => (
  <div className="popup-overlay">
    <div
      className="popup-box bg-gradian"
      style={{
        backgroundColor: "#FFFFFF",
        backgroundImage: `url('../imgs/studentimg/bg-gradian.png')`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="popup-header">
        <h2>Welcome to AcadAlly!</h2>
      </div>
      <div className="popup-content" style={{ marginTop: "20px" }}>
        <p>A Quest assesses your understanding of a topic.</p>
        <p>Take this quiz when you&apos;ve learnt the topic in class.</p>
      </div>
      <div className="rewards-container">
        <div className="coin-reward-item">
          <Image src={Coin} alt="Coins Icon" width={50} height={50} />
          <span>+10 Coins</span>
        </div>
        <div className="gems-reward-item">
          <Image src={Gems} alt="Gems Icon" width={50} height={50} />
          <span>+50 Gems</span>
        </div>
      </div>
      <div className="popup-footer">
        <button
          onClick={() => handleClosePopup("welcome", "discoveryCoins")}
          className="understood-btn"
        >
          I Understand
        </button>
      </div>
    </div>
  </div>
);

// Discovery Coins Popup Box Code Section
const DiscoveryCoinsPopupBox = ({ handleClosePopup }) => (
  <div className="popup-overlay">
    <div
      className="popup-box bg-gradian"
      style={{
        backgroundColor: "#FFFFFF",
        backgroundImage: `url('../images/studentimg/coin-bg.png')`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <div className="popup-header">
        <h2 style={{ color: "#CE9000" }}> Discovery Coins</h2>
      </div>
      <div
        className="rewards-container"
        style={{ width: "70%", minHeight: "150px" }}
      >
        <div className="coin-reward-item">
          <Image
            src={Coin}
            alt="Coins Icon"
            width={80}
            height={80}
            style={{ maxHeight: "100px", maxWidth: "100px" }}
          />
        </div>
      </div>
      <div className="popup-content" style={{ marginTop: "20px" }}>
        <p style={{ fontSize: "12px", fontWeight: "700" }}>
          You can earn these by exploring fun activities like quizzes, watching
          videos, or reviewing your attempts.
        </p>
        <p
          style={{
            fontSize: "12px",
            fontWeight: "700",
            color: "#CE9000",
            margin: "20px 0",
          }}
        >
          The more you explore, the more coins you collect!
        </p>
      </div>
      <div className="popup-footer">
        <button
          className="circular-button-coin"
          onClick={() => handleClosePopup("discoveryCoins", "discoveryGems")}
        >
          <Image src={Right} alt="Coins Icon" width={40} height={40} />
        </button>
      </div>
    </div>
  </div>
);
// Discovery Gems Popup Box Code Section
const DiscoveryGemsPopupBox = ({ handleClosePopup,handleLoginClick }) => (
  <div className="popup-overlay">
    <div
      className="popup-box bg-gradian"
      style={{
        backgroundColor: "#FFFFFF",
        backgroundImage: `url('../images/studentimg/gems-bg.png')`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <div className="popup-header">
        <h2 style={{ color: "#00A763" }}> Discovery Gems</h2>
      </div>
      <div
        className="rewards-container"
        style={{ width: "70%", minHeight: "150px" }}
      >
        <div className="gems-reward-item">
          <Image
            src={Gems}
            alt="Gems Icon"
            width={80}
            height={80}
            style={{ maxHeight: "100px", maxWidth: "100px" }}
          />
        </div>
      </div>
      <div className="popup-content" style={{ marginTop: "20px" }}>
        <p style={{ fontSize: "12px", fontWeight: "700" }}>
          You can earn these by exploring fun activities like quizzes, watching
          videos, or reviewing your attempts.
        </p>
        <p
          style={{
            fontSize: "12px",
            fontWeight: "700",
            color: "#00A763",
            margin: "20px 0",
          }}
        >
          The more you explore, the more coins you collect!
        </p>
      </div>
      <div className="popup-footer">
        <button className="circular-button-gems"
        onClick={() => {
            handleLoginClick("firsttime");
            handleClosePopup("discoveryGems", null);
          }}

        >
          <Image src={Right} alt="Coins Icon" width={40} height={40} />{" "}
        </button>
      </div>
    </div>
  </div>
);


const WelcomeBackPopupBox = ({ handleClosePopup,handleLoginClick }) => (
    <div className="popup-overlay">
        <div className="popup-box bg-gradian" style={{
            backgroundColor: '#FFFFFF',
            backgroundImage: `url('../images/studentimg/coin-bg.png')`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
        }}>
            <div className="popup-header">
                <h2 style={{ color: '#CE9000' }}> Welcome back, Supriya</h2>
            </div>
            <div className="rewards-container" style={{ width: '70%', minHeight: '150px' }}>
                <div className="coin-reward-item">
                    <Image src={Coin} alt="Coins Icon" width={80} height={80} style={{ maxHeight: '100px', maxWidth: '100px' }} />
                    <span>+10 Coins</span>
                </div>
            </div>
            <div className="popup-content" style={{ marginTop: '20px' }}>
                <p style={{ fontSize: '12px', fontWeight: '700' }}>You can earn these by exploring fun activities like quizzes, watching videos, or reviewing your attempts.</p>
            </div>
            <div className="popup-footer">
                <button className="circular-button-coin" onClick={() =>
                    {
                    handleLoginClick("todaylogin");
                    handleClosePopup('discoveryGems', null)}
                }>
                    <Image src={Right} alt="Coins Icon" width={40} height={40} />
                </button>
            </div>
        </div>
    </div>


  );

export default HomeAssignedChapter;
