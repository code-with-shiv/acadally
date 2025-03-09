"use client";
import React, { useState } from "react";
import Image from "next/image";
import backArrowImg from "../../../../public/images/studentimg/left.svg";
import highlightImg from "../../../../public/images/studentimg/highlight.svg";
import profilePic from "../../../../public/images/studentimg/37.png";
import rightArrowImg from "../../../../public/images/studentimg/right.svg";
import { useRouter } from "next/navigation";
import Loader from "../../components/studentcomponent/Loader";

const ProfilePage = ({ subjectData }) => {
  
  const router = useRouter();
  const [isLoader, setIsloader] = useState(false);
  const handleBadgeClick = (badge) => {
    router.push(`/student/achievements?type_of_badge=${badge}`);
  };

  const handleGoBack = () => {
    router.back();
  };

  const handleEditProfile = () => {
    setIsloader(true);
     router.push(`/student/editprofile`);
  };
  // console.log(subjectData);
  return (
    <div className="profile-container">
      {subjectData && subjectData.data && (
        <div>
          <div className="profile-back-arrow">
            <span onClick={handleGoBack} style={{ cursor: "pointer" }}>
              <Image
                src={backArrowImg}
                alt="Back" />
            </span>
            <h4>My Space</h4>
          </div>

          <div className="profile-content">
            {/* Profile Card Section */}
            <div className="profile-card-container">
              <div
                className="profile-card"
                style={{ display: "flex", flexDirection: "column" , alignItems:'center' }}
              >
                <div className="profile-class-edit">
                  <p className="profile-class-circle">
                    {subjectData.data.badge_data.class_name}
                  </p>
                  <span onClick={handleEditProfile} style={{'cursor': 'pointer'}}>
                    <Image src={highlightImg} alt="Edit" style={{'cursor': 'pointer'}} width={20} height={20}/> Edit Profile
                  </span>
                </div>
                <Image
                  src={subjectData.data.badge_data.icon}
                  alt="Profile Picture"
                  className="profile-image"
                  width={175}
                  height={175}
                  // style={{marginLeft: '60px'}}
                />
                <h3 className="profile-name">
                  {subjectData.data.badge_data.student_name}
                </h3>
                <p className="profile-school">
                  {subjectData.data.badge_data.school_name}
                </p>
              </div>
            </div>

            {/* Badge Cards Section */}
            <div className="profile-badge-container">
              <div className="profile-badge-card">
                {subjectData.data.badge_data.type_of_bages.map(
                  (badge, index) => (
                    <div
                      key={index}
                      className={`profile-badge-item ${
                        badge.collected > 0 ? "" : ""
                        //  badge.collected > 0 ? "clickable" : ""
                      }`}
                      // onClick={
                      //   badge.collected > -1
                      //     ? () => handleBadgeClick(badge.badge_type)
                      //     : undefined
                      // }
                    >
                      <div className="profile-badge-details">
                        <Image
                          src={badge.icon}
                          alt={badge.name}
                          width={50}
                          height={50}
                        />
                        <div>
                          <h5 className="profile-badge-title">{badge.name}</h5>
                          <p className="profile-badge-description">
                            {badge.text}
                          </p>
                        </div>
                      </div>
                      {/* {badge.collected > -1 && (
                        <div className="profile-badge-collection" {(badge.badge_type == rockstar || badge.badge_type == ninja || badge.badge_type == marvel ) && badge.collected < 1 ? 'disabled' : ''}>
                          {badge.collected} Collected{" "}
                          <Image
                            src={rightArrowImg}
                            alt="Arrow"
                            className="profile-right-arrow"
                          />
                        </div>
                      )} */}
                      {badge.collected > -1 && (
  <div
    className="profile-badge-collection"
    style={{
      pointerEvents:
        (badge.badge_type === "rockstar" ||
          badge.badge_type === "ninja" ||
          badge.badge_type === "marvel") &&
        badge.collected < 1
          ? "none"
          : "auto",
          cursor:
        (badge.badge_type === "rockstar" ||
          badge.badge_type === "ninja" ||
          badge.badge_type === "marvel") &&
        badge.collected < 1
          ? "not-allowed"
          : "pointer",

      opacity:
        (badge.badge_type === "rockstar" ||
          badge.badge_type === "ninja" ||
          badge.badge_type === "marvel") &&
        badge.collected < 1
          ? 0.5
          : 1,
    }}
    onClick={() => {
      if (
        !(
          (badge.badge_type === "rockstar" ||
            badge.badge_type === "ninja" ||
            badge.badge_type === "marvel") &&
          badge.collected < 1
        )
      ) {
        handleBadgeClick(badge.badge_type);
      }
    }}
  >
    {badge.collected} Collected{" "}
    <Image src={rightArrowImg} alt="Arrow" className="profile-right-arrow" />
  </div>
)}

                      {/* {badge.collected > -1 && (
  <div
    className="profile-badge-collection"
    style={{
      pointerEvents:
        (badge.badge_type === "rockstar" ||
          badge.badge_type === "ninja" ||
          badge.badge_type === "marvel") &&
        badge.collected < 1
          ? "none"
          : "auto",
      opacity:
        (badge.badge_type === "rockstar" ||
          badge.badge_type === "ninja" ||
          badge.badge_type === "marvel") &&
        badge.collected < 1
          ? 0.5
          : 1,
          
    }}
  >
    {badge.collected} Collected{" "}
    <Image src={rightArrowImg} alt="Arrow" className="profile-right-arrow" />
  </div>
)} */}

                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      )}
      {isLoader ? <Loader /> : ""}
    </div>
  );
};

export default ProfilePage;

