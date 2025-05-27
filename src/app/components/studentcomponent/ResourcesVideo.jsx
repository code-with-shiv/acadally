"use client";
import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import backArrowImg from "../../../../public/images/studentimg/left.svg";
import VideoTime from "../../../../public/images/studentimg/videoTime.svg";
import Gems from "../../../../public/images/studentimg/Gems.svg";

// import ReviewQuest from "../../../../public/images/studentimg/ReviewQuest.svg";
// import ReviewBooster from "../../../../public/images/studentimg/ReviewBooster.svg";
// import ReviewMilestone from "../../../../public/images/studentimg/ReviewMilestone.svg";


import UnlockVideo from "../../../../public/images/studentimg/UnlockVideo.svg";


const ResourcesVideo = () => {
  const videoList = [
    {
      title: "Classification of triangles (based on sides)",
      videoUrl:
        "https://video.gumlet.io/6427d70e5d9d91ad3622f92b/664aea98e3dcc416dca60e88/main.mp4",
    },
    {
      title: "Classification (based on angles)",
      videoUrl:
        "https://video.gumlet.io/6427d70e5d9d91ad3622f92b/6603ecfec62ba9f5e6ba8c2a/main.mp4",
    },
    {
      title: "Classification of triangles ( angles)",
      videoUrl:
        "https://video.gumlet.io/6427d70e5d9d91ad3622f92b/6603ecfec62ba9f5e6ba8c2a/main.mp4",
    },
  ];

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

  return (
    <div className="profile-container">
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
        <span style={{ cursor: "pointer" }}>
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
                thumbnails[video.idx] || "/images/studentimg/default-thumb.png"
              }
              alt="thumbnail"
              className="videoBoxImage"
            />

            <div className="videoBoxCardcontent" style={{ flex: 1 }}>
              <p>{video.title}</p>

              <div className="videoTime"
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

      <div style={{ textAlign: "right" }}>
        <button className="understood-btn" style={{ width: "250px" }}>
          Start Quest (Use 1
          <Image src={Gems} alt="Gems" width={15} height={15} />)
        </button>

        {/* <button className="btn-rgt" style={{ width: "200px" }} >
          Start Booster
        </button> */}
      </div>





{/* 
<div className="popup-overlay">
    <div className="popup-box" style={{maxWidth:'450px'}}>
      <div className="popup-header" style={{justifyContent:'space-between'}}>
        <h2>Introduction </h2>
        <button
          className="close-btn"
          style={{ position: "relative" }}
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
                    <p>Quest</p>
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
                    <p>Booster</p>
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
                    <p>Milestone</p>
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
 */}











{/* 

  <div className="modal-overlay">
    <div className="resources-unlockVideo">
      <div className="popup-header">
        <h2></h2>
        <button
          className="close-btn"
          style={{top:'0px'}}
        >
          <RxCross2 />
        </button>
      </div>

      <div className="notassignedpopupimg" style={{marginTop:'70px'}}>
        <Image
          src={UnlockVideo}
          alt="PlantPopup"
          className="progress-popup-icon"
        />
      </div>

      <div className="popup-content">
        <h3 style={{ color: "#5E5E5E", marginBottom: "12px" , fontSize:'24px' }}>
          Unlock Video!
        </h3>
        <p>
          Watch all videos with AcadAlly Pro.
        </p>
      </div>


      <div className="popup-footer">
        <button
          className="understood-btn"
        >
          Upgrade
        </button>
      </div>
    </div>
  </div>

 */}



    </div>
  );
};

export default ResourcesVideo;
