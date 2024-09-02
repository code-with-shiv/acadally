// "use client";

// import Link from "next/link";
// import Image from "next/image";
// import React, { useEffect, useState } from "react";
// import "../../../../../public/style/login.css";
// import sliderimage from "../../../../../public/images/student-sliderimg1.svg";
// import sliderimage2 from "../../../../../public/images/student-sliderimg2.svg";
// import sliderimage3 from "../../../../../public/images/student-sliderimg3.svg";
// import ios from "../../../../../public/images/ios-black.svg";
// import android from "../../../../../public/images/android-black.svg";
// import logo from "../../../../../public/images/orange-logo.svg";
// import profile from "../../../../../public/images/profile.png";
// import "bootstrap/dist/css/bootstrap.min.css";
// import OwlCarousel from "react-owl-carousel";
// import "owl.carousel/dist/assets/owl.carousel.css";
// import "owl.carousel/dist/assets/owl.theme.default.css";
// import $ from "jquery";
// import "owl.carousel";
// import { useSearchParams } from "next/navigation";
// import axios from "axios";
// import { useRouter } from "next/navigation";
// import dynamic from 'next/dynamic';
// function Studentprofile() {
//   const [submit, setSubmit] = useState(false);
//   const [userNumber, setUserNumber] = useState("");
//   const [userEmail, setUserEmail] = useState("");
//   const [userAction, setUserAction] = useState("");
//   const [userOtp, setUserOtp] = useState(new Array(6).fill(""));
//   const [otpError, setOtpError] = useState(false);
//   const [seconds, setSeconds] = useState(59);
//   const [minutes, setMinutes] = useState(0);
//   const [resendDisabled, setResendDisabled] = useState(true); // Disable resend button initially
//   //   const [resendDisabled, setResendDisabled] = useState(true);
//   const router = useRouter();
//   const OwlCarousel = dynamic(() => import("react-owl-carousel"), { ssr: false });

//   const searchParams = useSearchParams();
//   const mobile = searchParams.get("data");
//   const action = searchParams.get("action");

//   useEffect(() => {
//     if (typeof window !== 'undefined') {

//     const slider1 = $("#slide-content");
//     const slider2 = $("#slide-bg");

//     let slider1FirstSlideIndex;
//     let prevIndex = 0;

//     slider1.owlCarousel({
//       loop: true,
//       autoplay: true,
//       dots: true,
//       smartSpeed: 800,
//       items: 1,
//       onInitialized: function (event) {
//         slider1FirstSlideIndex = event.item.index;
//       },
//       onTranslate: function (event) {
//         sliderSync(event);
//       },
//     });

//     function sliderSync(event) {
//       const index = event.item.index;
//       const loop = event.relatedTarget.options.loop;
//       const slider2CloneCount = slider2.find(".owl-item.cloned").length / 2;

//       if (loop) {
//         if (index < slider1FirstSlideIndex) {
//           slider2.trigger("prev.owl.carousel");
//         } else {
//           if (
//             event.item.count === 2 &&
//             event.item.index === 2 &&
//             prevIndex === 3
//           ) {
//             slider2.trigger("next.owl.carousel");
//           } else {
//             slider2.trigger("to.owl.carousel", index - slider2CloneCount);
//           }
//         }
//         prevIndex = event.item.index;
//       } else {
//         slider2.trigger("to.owl.carousel", index);
//       }
//     }

//     slider2.owlCarousel({
//       loop: true,
//       nav: false,
//       dots: false,
//       touchDrag: false,
//       mouseDrag: false,
//       pullDrag: false,
//       items: 1,
//     });

//     return () => {
//       slider1.trigger("destroy.owl.carousel");
//       slider2.trigger("destroy.owl.carousel");
//     };
// }
//   }, []);

//   const loginhandler = (e) => {
//     e.preventDefault();
//     setSubmit(true);
//   };

//   return (
//     <div className="container-fluid p-0">
//       <div className="wrapper  custom-height student-login">
//         <div className="owl-carousel owl-theme" id="slide-bg">
//           <div className="item slide" id="slide1"></div>
//           <div className="item slide" id="slide2"></div>
//           <div className="item slide" id="slide3"></div>
//         </div>
//         <div className="row">
//           <div className="col-7">
//             <div className="owl-carousel owl-theme" id="slide-content">
//               <div className="item">
//                 <div className="left-side">
//                   <div className="title">
//                     <h1 className="green-text">Grow Smarter, Day by Day!</h1>
//                     <p>
//                       See your progress unfold and feel proud of each milestone.
//                       Celebrate your journey to success!
//                     </p>
//                   </div>
//                   <div className="img">
//                     <Image
//                       src={sliderimage}
//                       alt="Teacher and students illustration"
//                       className="img-slider1"
//                     />
//                   </div>
//                 </div>
//               </div>
//               <div className="item">
//                 <div className="left-side">
//                   <div className="title">
//                     <h1 className="orange-text">
//                       Find Your Academic Superpower!
//                     </h1>
//                     <p>
//                       Uncover the best path for you and excel with personalized
//                       guidance. Discover the hero within your studies!
//                     </p>
//                   </div>
//                   <div className="img">
//                     <Image
//                       src={sliderimage2}
//                       alt="Teacher and students illustration"
//                       className="img-slider2"
//                     />
//                   </div>
//                 </div>
//               </div>
//               <div className="item">
//                 <div className="left-side">
//                   <div className="title">
//                     <h1 className="red-text">
//                       Learn with Joy, Free from Judgement!
//                     </h1>
//                     <p>
//                       Experience a fun and supportive environment where every
//                       mistake is a chance to grow and every effort is
//                       appreciated.
//                     </p>
//                   </div>
//                   <div className="img">
//                     <Image
//                       src={sliderimage3}
//                       alt="Teacher and students illustration"
//                       className="img-slider3"
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//           <div className="col-5">
//           <div className="right-side">
//             <div className="login-box help-box">
//               <div className="title mb-xxl-4 mb-2">
//                 <h1>Select Your Profile</h1>
//               </div>
//               <div className="profile-box">
//                 <div className="row gx-2 w-100 mb-xxl-4 mb-xl-3 mb-2">
//                   <div className="col-sm-12">
//                     <div className="profile-card active">
//                       <div className="profile-img">
//                         <Image src={profile} alt="Profile-img" />
//                       </div>
//                       <div className="profile-details">
//                         <h2>Mridul Sachdeva</h2>
//                         <p>className 7B</p>
//                         <span>Delhi Public School</span>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="col-sm-12">
//                     <div className="profile-card">
//                       <div className="profile-img">
//                         <Image src={profile} alt="Profile-img" />
//                       </div>
//                       <div className="profile-details">
//                         <h2>Mridul Sachdeva</h2>
//                         <p>className 7B</p>
//                         <span>Delhi Public School</span>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="col-sm-12">
//                     <div className="profile-card">
//                       <div className="profile-img">
//                         <Image src={profile} alt="Profile-img" />
//                       </div>
//                       <div className="profile-details">
//                         <h2>Mridul Sachdeva</h2>
//                         <p>className 7B</p>
//                         <span>Delhi Public School</span>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="col-sm-12">
//                     <div className="profile-card">
//                       <div className="profile-img">
//                         <Image src={profile} alt="Profile-img" />
//                       </div>
//                       <div className="profile-details">
//                         <h2>Mridul Sachdeva</h2>
//                         <p>className 7B</p>
//                         <span>Delhi Public School</span>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//               <div className="row w-100">
//                 <div className="col-sm-6">
//                   <button type="submit" className="cancel">Cancel</button>
//                 </div>
//                 <div className="col-sm-6">
//                   <button type="submit">Submit</button>
//                 </div>
//               </div>
//             </div>
//             <div className="download-app">
//                 <p>For Best Experience Download AcadAlly Student App</p>
//                 <Image src={ios} alt="QR Code" />
//                 <Image src={android} alt="QR Code" />
//               </div>
//           </div>
//         </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Studentprofile;
"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import "../../../../../public/style/login.css";
import sliderimage from "../../../../../public/images/student-sliderimg1.svg";
import sliderimage2 from "../../../../../public/images/student-sliderimg2.svg";
import sliderimage3 from "../../../../../public/images/student-sliderimg3.svg";
import ios from "../../../../../public/images/ios-black.svg";
import android from "../../../../../public/images/android-black.svg";
import profile from "../../../../../public/images/profile.png";
import "bootstrap/dist/css/bootstrap.min.css";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";

// Import the necessary CSS files
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";

// Dynamic import of jQuery
const loadJQueryAndOwlCarousel = async () => {
  const $ = (await import("jquery")).default;
  await import("owl.carousel");

  // Make sure jQuery is available globally
  if (typeof window !== "undefined") {
    window.$ = window.jQuery = $;
  }
  return $;
};

function StudentProfile() {

  useEffect(() => {
    const initializeCarousel = async () => {
      const $ = await loadJQueryAndOwlCarousel();

      const slider1 = $("#slide-content");
      const slider2 = $("#slide-bg");

      let slider1FirstSlideIndex;
      let prevIndex = 0;

      slider1.owlCarousel({
        loop: true,
        autoplay: true,
        dots: true,
        smartSpeed: 800,
        items: 1,
        onInitialized: function (event) {
          slider1FirstSlideIndex = event.item.index;
        },
        onTranslate: function (event) {
          sliderSync(event);
        },
      });

      function sliderSync(event) {
        const index = event.item.index;
        const loop = event.relatedTarget.options.loop;
        const slider2CloneCount = slider2.find(".owl-item.cloned").length / 2;

        if (loop) {
          if (index < slider1FirstSlideIndex) {
            slider2.trigger("prev.owl.carousel");
          } else {
            if (
              event.item.count === 2 &&
              event.item.index === 2 &&
              prevIndex === 3
            ) {
              slider2.trigger("next.owl.carousel");
            } else {
              slider2.trigger("to.owl.carousel", index - slider2CloneCount);
            }
          }
          prevIndex = event.item.index;
        } else {
          slider2.trigger("to.owl.carousel", index);
        }
      }

      slider2.owlCarousel({
        loop: true,
        nav: false,
        dots: false,
        touchDrag: false,
        mouseDrag: false,
        pullDrag: false,
        items: 1,
      });
    };

    if (typeof window !== "undefined") {
      initializeCarousel();
    }
  }, []);

  return (
    <div className="container-fluid p-0">
      <div className="wrapper custom-height student-login">
        <div className="owl-carousel owl-theme" id="slide-bg">
          <div className="item slide" id="slide1"></div>
          <div className="item slide" id="slide2"></div>
          <div className="item slide" id="slide3"></div>
        </div>
        <div className="row">
          <div className="col-7">
            <div className="owl-carousel owl-theme" id="slide-content">
              <div className="item">
                <div className="left-side">
                  <div className="title">
                    <h1 className="green-text">Grow Smarter, Day by Day!</h1>
                    <p>
                      See your progress unfold and feel proud of each milestone.
                      Celebrate your journey to success!
                    </p>
                  </div>
                  <div className="img">
                    <Image
                      src={sliderimage}
                      alt="Teacher and students illustration"
                      className="img-slider1"
                    />
                  </div>
                </div>
              </div>
              <div className="item">
                <div className="left-side">
                  <div className="title">
                    <h1 className="orange-text">
                      Find Your Academic Superpower!
                    </h1>
                    <p>
                      Uncover the best path for you and excel with personalized
                      guidance. Discover the hero within your studies!
                    </p>
                  </div>
                  <div className="img">
                    <Image
                      src={sliderimage2}
                      alt="Teacher and students illustration"
                      className="img-slider2"
                    />
                  </div>
                </div>
              </div>
              <div className="item">
                <div className="left-side">
                  <div className="title">
                    <h1 className="red-text">
                      Learn with Joy, Free from Judgement!
                    </h1>
                    <p>
                      Experience a fun and supportive environment where every
                      mistake is a chance to grow and every effort is
                      appreciated.
                    </p>
                  </div>
                  <div className="img">
                    <Image
                      src={sliderimage3}
                      alt="Teacher and students illustration"
                      className="img-slider3"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-5">
            <div className="right-side">
              <div className="login-box help-box">
                <div className="title mb-xxl-4 mb-2">
                  <h1>Select Your Profile</h1>
                </div>
                <div className="profile-box">
                  <div className="row gx-2 w-100 mb-xxl-4 mb-xl-3 mb-2">
                    <div className="col-sm-12">
                      <div className="profile-card active">
                        <div className="profile-img">
                          <Image src={profile} alt="Profile-img" />
                        </div>
                        <div className="profile-details">
                          <h2>Mridul Sachdeva</h2>
                          <p>className 7B</p>
                          <span>Delhi Public School</span>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-12">
                      <div className="profile-card">
                        <div className="profile-img">
                          <Image src={profile} alt="Profile-img" />
                        </div>
                        <div className="profile-details">
                          <h2>Mridul Sachdeva</h2>
                          <p>className 7B</p>
                          <span>Delhi Public School</span>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-12">
                      <div className="profile-card">
                        <div className="profile-img">
                          <Image src={profile} alt="Profile-img" />
                        </div>
                        <div className="profile-details">
                          <h2>Mridul Sachdeva</h2>
                          <p>className 7B</p>
                          <span>Delhi Public School</span>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-12">
                      <div className="profile-card">
                        <div className="profile-img">
                          <Image src={profile} alt="Profile-img" />
                        </div>
                        <div className="profile-details">
                          <h2>Mridul Sachdeva</h2>
                          <p>className 7B</p>
                          <span>Delhi Public School</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="row w-100">
                  <div className="col-sm-6">
                    <button type="submit" className="cancel">
                      Cancel
                    </button>
                  </div>
                  <div className="col-sm-6">
                    <button type="submit">Submit</button>
                  </div>
                </div>
              </div>
              <div className="download-app">
                <p>For Best Experience Download AcadAlly Student App</p>
                <Image src={ios} alt="QR Code" />
                <Image src={android} alt="QR Code" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentProfile;
