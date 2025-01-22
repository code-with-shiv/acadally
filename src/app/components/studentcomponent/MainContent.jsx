"use client";
import "../../../../public/style/student.css";
import React, { useState } from "react";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import TopSvg from "../../../../public/images/studentimg/top-svg.svg";
import BtmSvg from "../../../../public/images/studentimg/btm-svg.svg";
import Quiz from "../../../../public/images/studentimg/Quiz.svg";
import TreeIcon from "../../../../public/images/studentimg/TreeIcon.svg";
import MagicLamp from "../../../../public/images/studentimg/MagicLamp.svg";
import Readiness from "../../../../public/images/studentimg/Readiness.svg";
import Quest from "../../../../public/images/studentimg/Quest.svg";
import Milestone from "../../../../public/images/studentimg/Milestone.svg";
import Sapling from "../../../../public/images/studentimg/Sapling.svg";
import Plant from "../../../../public/images/studentimg/Plant.svg";
import Tree from "../../../../public/images/studentimg/Tree.svg";
import ReadinessPopup from "../../../../public/images/studentimg/ReadinessPopup.svg";
import QuestPopup from "../../../../public/images/studentimg/QuestPopup.svg";
import MilestonePopup from "../../../../public/images/studentimg/MilestonePopup.svg";
import SaplingPopup from "../../../../public/images/studentimg/SaplingPopup.svg";
import PlantPopup from "../../../../public/images/studentimg/PlantPopup.svg";
import TreePopup from "../../../../public/images/studentimg/TreePopup.svg";
import BoosterPopup from "../../../../public/images/studentimg/BoosterPopup.svg";

const MainContent = () => {
  const [showPopup, setShowPopup] = useState({
    readiness: false,
    quest: false,
    milestone: false,
    magicLamp: false,
    sapling: false,
    plant: false,
    tree: false,
  });

  const handleIconClick = (popupType) => {
    setShowPopup({ ...showPopup, [popupType]: true });
  };

  const handleClosePopup = (popupType) => {
    setShowPopup({ ...showPopup, [popupType]: false });
  };

  return (
    <div className="mainContent">
      <div className="sticky">
        <div className="progress-head">
          <div className="progress-head-icon">
            <Image src={Quiz} alt="Readiness" className="progress-show" />
          </div>
          <div>
            <span>Know your Progress</span>
            <p>
              Click on each icon to understand what they represent and how they
              help your learning journey
            </p>
          </div>
        </div>
      </div>
      <div className="std-progress">
        <div className="stage">
          <div className="stage-icon1">
            <span onClick={() => handleIconClick("readiness")}>
              <Image
                src={Readiness}
                alt="Readiness"
                className="progress-icon"
              />
            </span>
            <p>Readiness</p>
          </div>
          <Image
            src={TopSvg}
            alt="Top svg"
            className="progress-show responsive-svg"
          />
        </div>
        <div className="topic-name-container">
          <div className="topicline"></div>
          <div className="topic-name-box">Topic Name</div>
          <div className="topicline"></div>
        </div>
        <div className="stage">
          <div className="stage-icon2">
            <span onClick={() => handleIconClick("quest")}>
              <Image src={Quest} alt="Quest" className="progress-icon" />
            </span>
            <p>Quest</p>
          </div>
          <Image
            src={BtmSvg}
            alt="Bottom Svg"
            className="progress-show responsive-svg"
          />
        </div>
        <div className="topic-name-container">
          <div className="topicline"></div>
          <div className="topic-name-box">Topic Name</div>
          <div className="topicline"></div>
        </div>
        <div className="stage">
          <div className="stage-icon1">
            <span onClick={() => handleIconClick("milestone")}>
              <Image
                src={Milestone}
                alt="Milestone"
                className="progress-icon"
              />
            </span>
            <p>Milestone</p>
          </div>
          <Image
            src={TopSvg}
            alt="Top svg"
            className="progress-show responsive-svg"
          />
          <Image
            src={MagicLamp}
            alt="Magic Lamp"
            style={{ position: "relative", left: "36%" }}
            onClick={() => handleIconClick("magicLamp")}
          />
        </div>
      </div>
      <div className="sticky">
        <div className="progress-head">
          <div className="progress-head-icon">
            <Image src={TreeIcon} alt="Readiness" className="progress-show" />
          </div>
          <div>
            <span>Know your Quizzes</span>
            <p>
              Click on each icon to understand these growth stages and what they
              represent in your learning journey
            </p>
          </div>
        </div>
      </div>
      <div className="std-progress">
        <div className="stage">
          <div className="stage-icon1">
            <span onClick={() => handleIconClick("sapling")}>
              <Image src={Sapling} alt="Sapling" className="progress-icon" />
            </span>
            <p>Sapling</p>
          </div>
          <Image
            src={TopSvg}
            alt="Top svg"
            className="progress-show responsive-svg"
          />
        </div>
        <div className="stage" style={{ top: "-40px", left: "30px" }}>
          <div className="stage-icon2">
            <span onClick={() => handleIconClick("plant")}>
              <Image src={Plant} alt="Plant" className="progress-icon" />
            </span>
            <p>Plant</p>
          </div>
          <Image
            src={BtmSvg}
            alt="Bottom Svg"
            className="progress-show responsive-svg"
          />
        </div>
        <div className="stage" style={{ top: "-100px" }}>
          <div className="stage-icon1">
            <span onClick={() => handleIconClick("tree")}>
              <Image src={Tree} alt="Tree" className="progress-icon" />
            </span>
            <p>Tree</p>
          </div>
          <Image
            src={TopSvg}
            alt="Top svg"
            className="progress-show responsive-svg"
          />
        </div>
      </div>

      {/* Popups Section */}
      {showPopup.readiness && (
        <ReadinessPopupBox handleClosePopup={handleClosePopup} />
      )}
      {showPopup.quest && <QuestPopupBox handleClosePopup={handleClosePopup} />}
      {showPopup.milestone && (
        <MilestonePopupBox handleClosePopup={handleClosePopup} />
      )}
      {showPopup.magicLamp && (
        <MagicLampPopupBox handleClosePopup={handleClosePopup} />
      )}
      {showPopup.sapling && (
        <SaplingPopupBox handleClosePopup={handleClosePopup} />
      )}
      {showPopup.plant && <PlantPopupBox handleClosePopup={handleClosePopup} />}
      {showPopup.tree && <TreePopupBox handleClosePopup={handleClosePopup} />}
    </div>
  );
};
{
  /* Readiness Popup */
}
const ReadinessPopupBox = ({ handleClosePopup }) => (
  <div className="popup-overlay">
    <div className="popup-box">
      <div className="popup-header">
        <h2>Readiness</h2>
        <button
          className="close-btn"
          onClick={() => handleClosePopup("readiness")}
        >
          {" "}
          <RxCross2 />{" "}
        </button>
      </div>
      <div className="dfa">
        <Image
          src={ReadinessPopup}
          alt="ReadinessPopup"
          className="progress-popup-icon"
        />
      </div>
      <div className="popup-content">
        <p>
          A readiness quiz assesses your knowledge before starting a new
          chapter.
        </p>
        <p>This quiz is assigned at the beginning of each new chapter.</p>
      </div>
      <div className="popup-footer">
        <button
          onClick={() => handleClosePopup("readiness")}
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
  /* Quest Popup */
}
const QuestPopupBox = ({ handleClosePopup }) => (
  <div className="popup-overlay">
    <div className="popup-box">
      <div className="popup-header">
        <h2>Quest</h2>
        <button className="close-btn" onClick={() => handleClosePopup("quest")}>
          {" "}
          <RxCross2 />{" "}
        </button>
      </div>
      <div className="dfa">
        <Image
          src={QuestPopup}
          alt="QuestPopup"
          className="progress-popup-icon"
        />
      </div>
      <div className="popup-content">
        <p>A Quest assesses your understanding of a topic. </p>
        <p>Take this quiz when you&apos;ve learnt the topic in class.</p>
      </div>
      <div className="popup-footer">
        <button
          onClick={() => handleClosePopup("quest")}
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
  /* Milestone Popup */
}
const MilestonePopupBox = ({ handleClosePopup }) => (
  <div className="popup-overlay">
    <div className="popup-box">
      <div className="popup-header">
        <h2>Milestone</h2>
        <button
          className="close-btn"
          onClick={() => handleClosePopup("milestone")}
        >
          {" "}
          <RxCross2 />{" "}
        </button>
      </div>
      <div className="dfa">
        <Image
          src={MilestonePopup}
          alt="MilestonePopup"
          className="progress-popup-icon"
        />
      </div>

      <div className="popup-content">
        <p>A milestone assesses your knowledge of a chapter.</p>
        <p>
          After finishing all the quests, take this quiz to see how much
          you&apos;ve learned.
        </p>
      </div>
      <div className="popup-footer">
        <button
          onClick={() => handleClosePopup("milestone")}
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
  /* Booster Popup */
}
const MagicLampPopupBox = ({ handleClosePopup }) => (
  <div className="popup-overlay">
    <div
      className="popup-box"
      style={{
        background:
          "linear-gradient(rgba(255, 255, 255, 0.2), rgba(20, 119, 248, 0.2)), rgba(255, 255, 255, 1)",
      }}
    >
      <div className="popup-header">
        <h2>Booster</h2>
        <button
          className="close-btn"
          onClick={() => handleClosePopup("magicLamp")}
        >
          {" "}
          <RxCross2 />{" "}
        </button>
      </div>
      <div className="dfa">
        <Image
          src={BoosterPopup}
          alt="BoosterPopup"
          className="progress-popup-icon"
          width={300}
        />
      </div>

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
          style={{
            backgroundColor: "#1477F8",
            borderBottom: "4px solid #08479A",
          }}
        >
          I Understand
        </button>
        <div className="three-dots">
          <div className="dot" style={{ backgroundColor: "#1477F8" }}></div>
          <div
            className="dot middle"
            style={{ backgroundColor: "#08479A" }}
          ></div>
          <div className="dot" style={{ backgroundColor: "#1477F8" }}></div>
        </div>
      </div>
    </div>
  </div>
);

{
  /*  Sapling Popup  */
}
const SaplingPopupBox = ({ handleClosePopup }) => (
  <div className="popup-overlay">
    <div className="popup-box">
      <div className="popup-header">
        <h2>Sapling</h2>
        <button
          className="close-btn"
          onClick={() => handleClosePopup("sapling")}
        >
          {" "}
          <RxCross2 />{" "}
        </button>
      </div>
      <div className="dfa">
        <Image
          src={SaplingPopup}
          alt="SaplingPopup"
          className="progress-popup-icon"
        />
      </div>
      <div className="popup-content">
        <h3 style={{ color: "#5E5E5E", marginBottom: "12px" }}>
          You are a beginner!
        </h3>
        <p>
          {" "}
          You are starting to understand the concept. Keep learning and
          practicing, and you can become proficient in this concept.
        </p>
      </div>
      <div className="popup-footer">
        <button
          onClick={() => handleClosePopup("sapling")}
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
      <div className="dfa">
        <Image
          src={PlantPopup}
          alt="PlantPopup"
          className="progress-popup-icon"
        />
      </div>

      <div className="popup-content">
        <h3 style={{ color: "#5E5E5E", marginBottom: "12px" }}>
          You are developing!
        </h3>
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
      <div className="dfa">
        {" "}
        <Image
          src={TreePopup}
          alt="TreePopup"
          className="progress-popup-icon"
        />
      </div>
      <div className="popup-content">
        <h3 style={{ color: "#5E5E5E", marginBottom: "12px" }}>
          You are Proficient!
        </h3>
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

export default MainContent;
