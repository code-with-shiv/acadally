"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import axios from "axios";
// import "../../../../../public/style/login.css";
import sliderimage from "../../../../../public/images/student-sliderimg1.svg";
import sliderimage2 from "../../../../../public/images/student-sliderimg2.svg";
import sliderimage3 from "../../../../../public/images/student-sliderimg3.svg";
import ios from "../../../../../public/images/ios-black.svg";
import android from "../../../../../public/images/android-black.svg";
import logo from "../../../../../public/images/orange-logo.svg";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "@fortawesome/fontawesome-free/css/all.min.css";
import Loader from "../../../components/Loader";
import LoginStudent from "../../../../../public/images/loginStudent.svg";
import LoginStudentActive from "../../../../../public/images/LoginStudentActive.svg";
import LoginTeacherActive from "../../../../../public/images/LoginTeacherActive.svg";
import LoginLeadersActive from "../../../../../public/images/LoginLeadersActive.svg";
import LoginTeacher from "../../../../../public/images/LoginTeacher.svg";
import LoginLeaders from "../../../../../public/images/LoginLeaders.svg";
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

function EmailPass() {
  const leapApiUrl = process.env.NEXT_PUBLIC_LEAP_API_URL;
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [isDisabled, setIsDisabled] = useState(true);
  const [submit, setSubmit] = useState(false);
  const [error, setError] = useState(false);
  const [isLoader, setIsLoader] = useState(false);

  const [activeTab, setActiveTab] = useState("student");
  const router = useRouter();
  const searchParams = useSearchParams();
  const name = searchParams.get("username");
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

   const handleTabChange = (tab) => {
    
    if (tab === "student") {
      setActiveTab(tab);
    }else if (tab === "teacher") {
      setIsLoader(true);
      setActiveTab(tab);
      router.push("/login/teacher");
    }
  };
  useEffect(() => {
    if (name) {
      setUserName(name);
    }
  }, [name]);

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    setIsDisabled(!value.trim());
    if (value) setError(false);
  };

  const loginHandler = async (e) => {
    e.preventDefault();
    setIsLoader(true);
    setSubmit(true);

    const apiUrl = `${leapApiUrl}onboarding/login/`;
    const userdata = { username: userName, password };

    try {
      const response = await axios.post(apiUrl, userdata, {
        headers: { "Content-Type": "application/json" },
      });

      if (response.status == 200) {
        setError(false);
        const { access, refresh } = response.data;
        localStorage.removeItem("userData");
        localStorage.setItem("accessToken", access);
        localStorage.setItem("role", "student");
        localStorage.setItem("refreshToken", refresh);
        router.push("/student");
      } else {
        setError(true);
        setIsLoader(false);
      }
      
    } catch (error) {
      setError(true);
      setIsLoader(false);
      console.error("Error:", error);
    } finally {
      setSubmit(false);
    }
  };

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
    // <div className="container-fluid p-0">
    //   <div className="wrapper  custom-height student-login">
    //     <div className="owl-carousel owl-theme" id="slide-bg">
    //       <div className="item slide" id="slide1"></div>
    //       <div className="item slide" id="slide2"></div>
    //       <div className="item slide" id="slide3"></div>
    //     </div>
    //     <div className="row">
    //       <div className="col-7">
    //         <div className="owl-carousel owl-theme" id="slide-content">
    //           <div className="item">
    //             <div className="left-side">
    //               <div className="title">
    //                 <h1 className="green-text">Grow Smarter, Day by Day!</h1>
    //                 <p>
    //                   See your progress unfold and feel proud of each milestone.
    //                   Celebrate your journey to success!
    //                 </p>
    //               </div>
    //               <div className="img">
    //                 <Image
    //                   src={sliderimage}
    //                   alt="Teacher and students illustration"
    //                   className="img-slider1"
    //                   style={{ width: "100%", height: "auto" }}
    //                   priority
    //                 />
    //               </div>
    //             </div>
    //           </div>
    //           <div className="item">
    //             <div className="left-side">
    //               <div className="title">
    //                 <h1 className="orange-text">
    //                   Find Your Academic Superpower!
    //                 </h1>
    //                 <p>
    //                   Uncover the best path for you and excel with personalized
    //                   guidance. Discover the hero within your studies!
    //                 </p>
    //               </div>
    //               <div className="img">
    //                 <Image
    //                   src={sliderimage2}
    //                   alt="Teacher and students illustration"
    //                   className="img-slider2"
    //                   style={{ width: "100%", height: "auto" }}
    //                   priority
    //                 />
    //               </div>
    //             </div>
    //           </div>
    //           <div className="item">
    //             <div className="left-side">
    //               <div className="title">
    //                 <h1 className="red-text">
    //                   Learn with Joy, Free from Judgement!
    //                 </h1>
    //                 <p>
    //                   Experience a fun and supportive environment where every
    //                   mistake is a chance to grow and every effort is
    //                   appreciated.
    //                 </p>
    //               </div>
    //               <div className="img">
    //                 <Image
    //                   src={sliderimage3}
    //                   alt="Teacher and students illustration"
    //                   className="img-slider3"
    //                   style={{ width: "100%", height: "auto" }}
    //                   priority
    //                 />
    //               </div>
    //             </div>
    //           </div>
    //         </div>
    //       </div>

    //       <div className="col-5">
    //         <div className="right-side">






    //           <div className="login-box mobileotp-box">
    //             <div className="logo">
    //               <Image
    //                 src={logo}
    //                 alt="AcadAlly Logo"
    //                 style={{ width: "100%", height: "auto" }}
    //               />
    //               <p>The Ultimate Learning Companion</p>
    //             </div>
    //             <form onSubmit={loginHandler}>
    //               <div className="form-title">
    //                 <h2>Log in to your account</h2>
    //                 <p>
    //                   Enter your registered username or mobile number to sign
    //                   in.
    //                 </p>
    //               </div>
    //               <div className="label2 label-anime">
    //                 <input
    //                   type="text"
    //                   id="username"
    //                   value={userName}
    //                   className="formselect"
    //                   name="username"
    //                   readOnly
    //                   required
    //                 />
    //                 <label htmlFor="username"></label>
    //               </div>
    //               <div
    //                 className={`label2 label-anime ${
    //                   error ? "error-input" : ""
    //                 }`}
    //               >
    //                 <input
    //                   type={showPassword ? "text" : "password"}
    //                   id="password"
    //                   name="password"
    //                   className="formselect"
    //                   onChange={handlePasswordChange}
    //                   required
    //                 />
    //                 <label htmlFor="password">Password</label>
    //                 {error && (
    //                   <span className="error-message">Invalid Password</span>
    //                 )}
    //                 <span
    //                   onClick={togglePasswordVisibility}
    //                   className="toggle-password"
    //                 >
    //                   <i
    //                     className={
    //                       showPassword ? "fa fa-eye" : "fa fa-eye-slash"
    //                     }
    //                     style={{ color: "#FF8A00" }}
    //                   ></i>
    //                 </span>
    //               </div>

    //               <div className="d-flex align-items-center justify-content-between w-100 mb-4">
                    
    //                 <div></div>
    //                 <Link href="/login/student/forgotpassword">
    //                   Forgot Password ?
    //                 </Link>
    //               </div>
    //               <button type="submit" disabled={isDisabled}>
    //                 Sign In
    //               </button>
    //               <div className="help" style={{paddingTop:'10px'}}>
    //               <p>Need Help Logging In? Contact &nbsp; </p>
    //               <Link href="mailto:support@acadally.com"> support@acadally.com</Link>
    //               </div>
    //             </form>
    //           </div>
    //           <div className="download-app">
    //             <p>For Best Experience Download AcadAlly Student App</p>
    //             <Image
    //               src={ios}
    //               alt="iOS QR Code"
    //               style={{ width: "100%", height: "auto" }}
    //             />
    //             <Image
    //               src={android}
    //               alt="Android QR Code"
    //               style={{ width: "100%", height: "auto" }}
    //             />
    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    //   {isLoader ? <Loader /> : ""}
    // </div>
    <>
      <div className="min-h-screen flex flex-col justify-center items-center p-4 relative overflow-hidden">
        {/* Background Carousel */}
        <div className="owl-carousel owl-theme absolute left-0 top-0 w-full h-full z-[-1]" id="slide-bg" style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: -1
        }}>
          <div className="item slide" style={{
            background: 'linear-gradient(160deg, #bfd34b 19.33%, rgba(255, 255, 255, 1) 98.06%)',
            width: '100vw',
            height: '100vh'
          }}></div>
          <div className="item slide" style={{
            background: 'linear-gradient(160deg, #cc9f1f 19.33%, rgba(255, 255, 255, 1) 98.06%)',
            width: '100vw',
            height: '100vh'
          }}></div>
          <div className="item slide" style={{
            background: 'linear-gradient(160deg, #ff725e 19.33%, rgba(255, 255, 255, 1) 98.06%)',
            width: '100vw',
            height: '100vh'
          }}></div>
        </div>

        <div className="w-full flex flex-col sm:flex-row gap-4 relative z-10">
          {/* Left side - 50% on small screens and up */}
          <div className="w-full hidden sm:flex sm:w-1/2 lg:w-3/5 relative overflow-hidden">
            {/* Content Carousel */}
            <div className="owl-carousel owl-theme h-full flex items-start w-full relative z-10" id="slide-content">
              <div className="item">
                <div className="flex flex-col items-center p-8 text-center">
                  <div className="mb-8">
                    <h1 className="text-[#6c7606] text-2xl md:text-3xl lg:text-4xl font-bold mb-4">Grow Smarter, Day by Day!</h1>
                    <p className="text-white text-lg md:text-xl opacity-90">
                      See your progress unfold and feel proud of each milestone. Celebrate your journey to success!
                    </p>
                  </div>
                  <div className="w-100 h-100">
                    <Image
                      src={sliderimage}
                      alt="Teacher and students illustration"
                      className="w-full h-auto"
                      priority
                    />
                  </div>
                </div>
              </div>
              <div className="item">
                <div className="flex flex-col items-center p-8 text-center">
                  <div className="mb-8">
                    <h1 className="text-[#866812] text-2xl md:text-3xl lg:text-4xl font-bold mb-4">Find Your Academic Superpower!</h1>
                    <p className="text-white text-lg md:text-xl opacity-90">
                      Uncover the best path for you and excel with personalized guidance. Discover the hero within your studies!
                    </p>
                  </div>
                  <div className="w-100 h-100">
                    <Image
                      src={sliderimage2}
                      alt="Teacher and students illustration"
                      className="w-full h-auto"
                      priority
                    />
                  </div>
                </div>
              </div>
              <div className="item">
                <div className="flex flex-col items-center p-8 text-center">
                  <div className="mb-8">
                    <h1 className="text-[#b64333] text-2xl md:text-3xl lg:text-4xl font-bold mb-4">Learn with Joy, Free from Judgement!</h1>
                    <p className="text-white text-lg md:text-xl opacity-90">
                      Experience a fun and supportive environment where every mistake is a chance to grow and every effort is appreciated.
                    </p>
                  </div>
                  <div className="w-100 h-100">
                    <Image
                      src={sliderimage3}
                      alt="Teacher and students illustration"
                      className="w-full h-auto"
                      priority
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - 50% on small screens and up */}
          <div className="w-full sm:w-1/2 lg:w-2/5 mt-8 flex flex-col items-center">
            <div className="bg-white bg-orange-500 p-4 sm:p-6 rounded-lg flex flex-col justify-center items-center gap-6 text-center">
              <div className="flex flex-col justify-center items-center">
                <div>
                  <Image src={logo} alt="logo" />
                </div>
                <p className="text-[#ff8a00] font-bold text-sm font-poppins">The Ultimate Learning Companion</p>
              </div>

              {/* Login Form */}
              <form onSubmit={loginHandler} className="w-full space-y-4">
                <div className="flex flex-col pb-6 justify-center items-center">
                  <p className="text-[#535353] text-xl font-bold font-poppins">Log in to your account</p>
                  <p className="text-[#666666] text-sm font-poppins">Enter your registered username or mobile number to sign in.</p>
                </div>

                {/* Username Input (Read-only) */}
                <div className="w-full relative">
                  <div className="relative">
                    <input
                      className="w-full h-12 px-4 font-poppins text-[#383838] text-base font-normal border-2 rounded-lg focus:outline-none peer"
                      style={{
                        background: '#fff9f2',
                        borderColor: '#ff8a00',
                        transition: 'border 150ms cubic-bezier(0.4, 0, 0.2, 1)',
                        WebkitBoxShadow: '0 0 0 1000px #fff9f2 inset',
                        WebkitTextFillColor: '#383838'
                      }}
                      type="text"
                      id="username"
                      name="username"
                      value={userName}
                      readOnly
                      required
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="w-full relative">
                  <div className="relative">
                    <input
                      className="w-full h-12 px-4 pr-12 font-poppins text-base font-normal border-2 rounded-lg focus:outline-none peer"
                      style={{
                        background: '#fff9f2',
                        borderColor: error ? '#ff3b30' : '#ff8a00',
                        transition: 'border 150ms cubic-bezier(0.4, 0, 0.2, 1)',
                        WebkitBoxShadow: '0 0 0 1000px #fff9f2 inset',
                        color: error ? '#ff3b30' : '#383838',
                        WebkitTextFillColor: error ? '#ff3b30' : '#383838'
                      }}
                      type={showPassword ? "text" : "password"}
                      id="password"
                      name="password"
                      onChange={handlePasswordChange}
                      required
                    />
                    <label
                      htmlFor="password"
                      className="absolute left-4 top-3 text-[#666666] text-sm font-poppins transition-all duration-200 peer-focus:-top-2.5 peer-focus:bg-[#fff9f2] peer-focus:px-2 peer-focus:text-[#ff8a00] peer-valid:-top-2.5 peer-valid:bg-[#fff9f2] peer-valid:px-2 peer-valid:text-[#ff8a00] pointer-events-none"
                    >
                      Password
                    </label>
                    <span
                      onClick={togglePasswordVisibility}
                      className="absolute right-4 top-3 cursor-pointer text-[#FF8A00]"
                    >
                      <i className={showPassword ? "fa fa-eye" : "fa fa-eye-slash"}></i>
                    </span>
                  </div>
                  {error && (
                  <span className="mt-1 block text-right text-[10px] text-[#ff3b30]">
                      Invalid Password
                    </span>
                  )}
                </div>

                {/* Forgot Password Link */}
                <div className="w-full text-right pt-2">
                  <Link href="/login/student/forgotpassword" className="text-[#ff8a00] text-sm hover:underline">
                    Forgot Password?
                  </Link>
                </div>

                {/* Sign In Button */}
                <button
                  type="submit"
                  disabled={isDisabled}
                  className="w-full h-12 cursor-pointer bg-[#ff8a00] text-white font-bold rounded-lg shadow-[0px_4px_0px_0px_#cc7700] hover:bg-[#ff7300] disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  Sign In
                </button>

                {/* Help Section */}
                <div className="flex items-center flex-col pt-2">
                  <p className="text-[#666666] text-sm font-poppins">
                    Need Help Logging In? Contact{" "}
                    <Link href="mailto:support@acadally.com" className="text-[#FF8A00] underline">
                      support@acadally.com
                    </Link>
                  </p>
                </div>
              </form>
            </div>

            {/* Download App Section */}
            <div className="w-full mt-8 flex flex-col md:flex-row items-center sm:items-center gap-4">
              <p className="text-[#ff8a00] font-bold text-sm text-center sm:text-left sm:flex-1">For Best Experience Download AcadAlly Student App</p>
              <div className="flex items-center space-x-4">
                <div className="flex flex-col items-center">
                  <Image
                    src={ios}
                    alt="iOS App Store"
                    className="w-16 h-16 sm:w-20 sm:h-20"
                  />
                </div>
                <div className="flex flex-col items-center">
                  <Image
                    src={android}
                    alt="Google Play Store"
                    className="w-16 h-16 sm:w-20 sm:h-20"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {isLoader ? <Loader /> : ""}
    </>
  );
}

export default EmailPass;
