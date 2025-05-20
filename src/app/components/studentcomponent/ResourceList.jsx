"use client";
import React, { useState } from "react";
import Image from "next/image";
import backArrowImg from "../../../../public/images/studentimg/left.svg";
import Loader from "./Loader";
import { FiChevronRight } from "react-icons/fi";
import Gems from "../../../../public/images/studentimg/Gems.svg";
import ResourceVideo from "../../../../public/images/studentimg/resourceVideo.svg";
import ResourceFlashcard from "../../../../public/images/studentimg/resourceFlashcard.svg";
import ResourceAudio from "../../../../public/images/studentimg/resourceAudio.svg";
import ResourceReview from "../../../../public/images/studentimg/resourceReview.svg";

const ResourceList = () => {
const [isLoader, setIsloader] = useState(false);
const [showAttemptPopup, setShowAttemptPopup] = useState(false);
const [showBoosterPopup, setShowBoosterPopup] = useState(false);




  const handleGoBack = () => {
    setIsloader(true);
    if (redirectValue == 1) {
      router.push(`/student/achievements?type_of_badge=${typeBadgeValue}`);
    } else {
      router.push(`/student/progress?courseid=${courseId}`);
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-back-arrow">
        <span onClick={handleGoBack} style={{ cursor: "pointer" }}>
          <Image src={backArrowImg} alt="Back" />
        </span>
        <h2 className="progresstitle" style={{ margin: "0px" }}>
          Importance of Nutrients (Chapter Name)
        </h2>
      </div>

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
                <p> 2 Videos</p>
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
                <p> 10 Flashcards</p>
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
                <p>3 Activities</p>
              </div>

              <button className="viewResourceButton">
                <span>
                  Review Attempts
                  <FiChevronRight style={{ color: "#FF8A00", fontSize: 18 }} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "50px",
        }}
      >
        <div></div>
        {/* <button className="understood-btn" style={{ width: "250px" }} onClick={() => setShowAttemptPopup(true)}>
          Start Quest (Use 1
          <Image src={Gems} alt="Gems" width={15} height={15} />)
        </button> */}

        <button className="btn-rgt" style={{ width: "200px" }}  onClick={() => setShowBoosterPopup(true)}>
          Start Booster
        </button>
      </div>







{/* First Popup */}

{showAttemptPopup && (
      <div className="popup-overlay">
        <div className="quiz-popup-box" style={{ maxWidth: "350px" }}>
          <h3>Hey Explorer!</h3>
          <p>
            Now that you’ve prepared this topic, do you want to attempt its
            quest?
          </p>

          <div className="quiz-popup-btn">
            <button
              onClick={() => setShowAttemptPopup(false)}
              className="cancel-btn"
            >
              Later
            </button>
            <button onClick={() => handleAttmeptPopup(true)} className="yes-btn">
              Attempt
            </button>
          </div>
        </div>
      </div>
)}




{/* Second Popup */}
{showBoosterPopup && (
    <div className="popup-overlay">
        <div className="quiz-popup-box" style={{ maxWidth: "350px" }}>
          <h3>Hey Explorer!</h3>
          <p>
            Now that you’ve prepared this topic, do you want to attempt its booster?
          </p>

          <div className="quiz-popup-btn">
            <button
              onClick={() => setShowBoosterPopup(false)}
              className="btn-lft"
            >
              Later
            </button>
            <button onClick={() => handleBoosterPopup(true)} className="btn-rgt">
              Booster
            </button>
          </div>
        </div>
    </div>
)}



      {isLoader ? <Loader /> : ""}
    </div>
  );
};

export default ResourceList;
