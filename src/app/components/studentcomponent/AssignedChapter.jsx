"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import TopSvg from "../../../../public/images/studentimg/top-svg.svg";
import BtmSvg from "../../../../public/images/studentimg/btm-svg.svg";
import Quiz from "../../../../public/images/studentimg/Quiz.svg";
import MagicLamp from "../../../../public/images/studentimg/MagicLamp.svg";
import Readiness from "../../../../public/images/studentimg/Readiness.svg";
import Quest from "../../../../public/images/studentimg/Quest.svg";
import Milestone from "../../../../public/images/studentimg/Milestone.svg";
import ReadinessPopup from "../../../../public/images/studentimg/ReadinessPopup.svg";
import QuestPopup from "../../../../public/images/studentimg/QuestPopup.svg";
import MilestonePopup from "../../../../public/images/studentimg/MilestonePopup.svg";
import BoosterPopup from "../../../../public/images/studentimg/BoosterPopup.svg";

const AssignedChapter = () => {
  const [showPopup, setShowPopup] = useState({
    readiness: false,
    quest: false,
    milestone: false,
    magicLamp: false,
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
          <div className="progress-details">
            <div className="progress-info">
              <span>Playing with Numbers</span>
              <p>
                {" "}
                <span style={{ color: "#FF8A00", fontSize: "12px" }}>
                  5/9
                </span>{" "}
                Quizzes Completed
              </p>
            </div>

            <div className="chapter-info">
              <Link href="/" className="previous-chapter-btn">
                Previous Chapter
              </Link>
              <p style={{ color: "#383838", fontWeight: "500" }}>
                Due Date is 20 February 2024
              </p>
            </div>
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
        <div class="topic-name-container">
          <div class="topicline"></div>
          <div class="topic-name-box">Topic Name</div>
          <div class="topicline"></div>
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
        <div class="topic-name-container">
          <div class="topicline"></div>
          <div class="topic-name-box">Topic Name</div>
          <div class="topicline"></div>
        </div>
        <div className="stage">
          <div className="stage-icon1">
            <span onClick={() => handleIconClick("quest")}>
              <Image src={Quest} alt="Quest" className="progress-icon" />
            </span>
            <p>Quest</p>
          </div>
          <Image
            src={TopSvg}
            alt="Top svg"
            className="progress-show responsive-svg"
          />
        </div>
        <div class="topic-name-container">
          <div class="topicline"></div>
          <div class="topic-name-box">Milestone</div>
          <div class="topicline"></div>
        </div>
        <div className="stage">
          <div className="stage-icon2">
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
            src={BtmSvg}
            alt="Bottom Svg"
            className="progress-show responsive-svg"
          />
          <Image
            src={MagicLamp}
            alt="Magic Lamp"
            width={200} height={200}
            style={{ position: "relative", left: "-35%", top: "-15px" }}
            onClick={() => handleIconClick("magicLamp")}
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
    </div>
  );
};
// Popup Boxes Code Section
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
        {" "}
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
          "linear-gradient(rgba(255, 255, 255, 0.2), rgba(20, 119, 248, 0.3)), rgba(255, 255, 255, 1)",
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

export default AssignedChapter;
