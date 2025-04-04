"use client";
import React, { useState, useEffect } from 'react';
import Image from "next/image";

import { RxCross2 } from "react-icons/rx";
import backArrowImg from "../../../../public/images/studentimg/left.svg";
import highlightImg from "../../../../public/images/studentimg/highlight.svg";
import Studentlogout from "../../../../public/images/studentimg/Studentlogout.svg";
import rightArrowImg from "../../../../public/images/studentimg/right.svg";
import { useRouter } from "next/navigation";
import Loader from "../../components/studentcomponent/Loader";

import defaultProfileImage from "../../../../public/images/studentimg/userprofiledefault.svg";

// const defaultProfileImage = "/_next/static/media/userprofiledefault.svg";

const ProfilePage = ({ subjectData }) => {
  const router = useRouter();
  const [isLoader, setIsloader] = useState(false);
  const [showSignOutPopup, setshowSignOutPopup] = useState(false);
  // const defaultProfileImage = "/_next/static/media/userprofiledefault.svg";

  const handleBadgeClick = (badge) => {
    setIsloader(true);
    router.push(`/student/achievements?type_of_badge=${badge}`);
  };

  const handleGoBack = () => {
    // router.back();
    
    router.push('/student/');
  };

  const handleLogout = () => {
    // Implement your logout logic here
    localStorage.clear();
    router.push("/login");
    // For example, redirect to login page or clear authentication tokens
  };

  // const [progress, setProgress] = useState(0);

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setProgress((oldProgress) => {
  //       if (oldProgress === 100) {
  //         clearInterval(interval);
  //         return 100;
  //       }
  //       return Math.min(oldProgress + 1, 100); // Smooth increment
  //     });
  //   }, 30); // Adjust this value for smoothness

  //   return () => clearInterval(interval);// Cleanup interval on component unmount
  // }, []);









  // const [progress, setProgress] = useState(60); // Set progress to 60%

// useEffect(() => {
//   const interval = setInterval(() => {
//     setProgress((oldProgress) => {
//       if (oldProgress === 100) {
//         clearInterval(interval);
//         return 100;
//       }
//       return Math.min(oldProgress + 1, 100);
//     });
//   }, 30);

//   return () => clearInterval(interval);
// }, []);








// const [progress, setProgress] = useState(0);
// const [isPopupOpen, setIsPopupOpen] = useState(true);


// useEffect(() => {
//   // Simulate data loading
//   const interval = setInterval(() => {
//     setProgress((oldProgress) => {
//       if (oldProgress >= 100) {
//         clearInterval(interval); // Stop loading when progress reaches 100%
//         setIsPopupOpen(false); // Close the popup when loading is complete
//         return 100;
//       }
//       // Simulate increasing progress based on incoming data (for example 2% per tick)
//       return Math.min(oldProgress + 2, 100);
//     });
//   }, 100); // Adjust the interval to change the speed of the loader

//   return () => clearInterval(interval); // Cleanup the interval on component unmount
// }, []);



  // const handleSubmitQuiz = () => {
  //   setshowSignOutPopup(false);
  // };
  const handleEditProfile = () => {
    setIsloader(true);
    router.push(`/student/editprofile`);
  };
  console.log('subjectData',subjectData);
  return (
    <div className="profile-container">
      { (subjectData && subjectData.data) ? (
        <div>
          <div className="dfjs">
            <div className="profile-back-arrow">
              <span onClick={handleGoBack} style={{ cursor: "pointer" }}>
                <Image
                  src={backArrowImg}
                  alt="Back" />
              </span>
              <h4>My Space</h4>
            </div>

            <div className="dfa signOutButton" style={{ gap: '10px' }}>
              <p> Sign Out</p>
              <Image
                src={Studentlogout}
                alt="Log Out"
                width={30} height={30}
                onClick={() => setshowSignOutPopup(true)}
              />

            </div>
          </div>

          <div className="profile-content">
            {/* Profile Card Section */}
            <div className="profile-card-container">
              <div
                className="profile-card"
                style={{ display: "flex", flexDirection: "column", alignItems: 'center' }}
              >
                <div className="profile-class-edit">
                  <p className="profile-class-circle">
                    {subjectData.data.badge_data.class_name}
                  </p>
                  <span onClick={handleEditProfile} style={{ 'cursor': 'pointer' }}>
                    <Image src={highlightImg} alt="Edit" style={{ 'cursor': 'pointer' }} width={20} height={20} /> Edit Profile
                  </span>
                </div>
                <Image
                  src={subjectData.data.badge_data.icon || defaultProfileImage}
                  alt="Profile Picture"
                  className="profile-image"
                  width={175}
                  height={175}
                  onError={(e) => {
                    e.target.src = defaultProfileImage;
                  }}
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
                        <div style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
                          <div></div>
  <div
    className="profile-badge-collection"
    style={{cursor:'pointer'}}
    // style={{
    //   pointerEvents:
    //     (badge.badge_type === "rockstar" ||
    //       badge.badge_type === "ninja" ||
    //       badge.badge_type === "marvel") &&
    //     badge.collected < 1
    //       ? "none"
    //       : "auto",
    //       cursor:
    //     (badge.badge_type === "rockstar" ||
    //       badge.badge_type === "ninja" ||
    //       badge.badge_type === "marvel") &&
    //     badge.collected < 1
    //       ? "not-allowed"
    //       : "pointer",

    //   opacity:
    //     (badge.badge_type === "rockstar" ||
    //       badge.badge_type === "ninja" ||
    //       badge.badge_type === "marvel") &&
    //     badge.collected < 1
    //       ? 0.5
    //       : 1,
    // }}
    onClick={() => {
      // if (
      //   !(
      //     (badge.badge_type === "rockstar" ||
      //       badge.badge_type === "ninja" ||
      //       badge.badge_type === "marvel") &&
      //     badge.collected < 1
      //   )
      // ) {
        handleBadgeClick(badge.badge_type);
      // }
    }}
  >
    {badge.collected} Collected{" "}
    <Image src={rightArrowImg} alt="Arrow" className="profile-right-arrow" />
  </div>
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
        
      ): <Loader /> }


      
      
      {showSignOutPopup && (
        <div className="popup-overlay">
          <div className="quiz-popup-box" style={{ width: "350px" }}>
            <h3 style={{marginBottom:'20px'}}>Sign Out?</h3>
            <p>Are you sure you want to Sign out?</p>
            <div className="quiz-popup-btn"  style={{marginTop:'30px'}}>
              <button
                onClick={() => setshowSignOutPopup(false)}
                className="cancel-btn"
              >
                Cancel
              </button>
              {/* <button onClick={handleSubmitQuiz} className="yes-btn">
                Sign Out
              </button> */}
              <button 
                className="yes-btn"
                onClick={() => {
                  handleLogout(); // Call the logout function to clear localStorage and other tasks
                  router.push("/login"); // Redirect to the login page
                }}
              >
                Sign Out
              </button>

            </div>
          </div>
        </div>
      )} 
       


       
      

{/* 
      {isPopupOpen && (
        <div className="popup-overlay">
          <div className="quiz-popup-box" style={{ width: "450px" }}>

            <div className="popup-header" style={{ marginTop: '20px', padding: '10px' }}>
              <button
                className="close-btn"
                style={{ padding: '8px' }}
                onClick={() => setIsPopupOpen(false)}
              >
                <RxCross2 />
              </button>
            </div>

            <h3 style={{ marginBottom: '20px' }}>Hey Explorer, we are loading your progress for this topic:</h3>
            <p>Difference between temperature and thermometers</p>
            <div className="quiz-popup-btn" style={{ marginTop: '30px' }}>
              <div className= " customProgressWrapper">
                <div
                  className= 'customProgressBar'
                  style={{
                    width: `${progress}%`,
                  }}
                >
                  {progress}%
                </div>
              </div>
            </div>


          </div>
        </div>
      )}
 */}



      {isLoader ? <Loader /> : ""}
    </div>
  );
};

export default ProfilePage;

