"use client";
import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import "../../../../public/style/login.css";
import sliderimage from "../../../../public/images/sliderimage.svg";
import sliderimage2 from "../../../../public/images/sliderimage2.svg";
import sliderimage3 from "../../../../public/images/sliderimg3.svg";
import ios from "../../../../public/images/ios.svg";
import android from "../../../../public/images/android.svg";
import logo from "../../../../public/images/logo.svg";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import Loader from "../../components/Loader";
import { validateAccessToken, storeAuthTokens } from "../../utils/tokenUtils";
import LoginStudent from "../../../../public/images/loginStudent.svg";
import LoginStudentActive from "../../../../public/images/LoginStudentActive.svg";
import LoginTeacherActive from "../../../../public/images/LoginTeacherActive.svg";
import LoginLeadersActive from "../../../../public/images/LoginLeadersActive.svg";
import LoginTeacher from "../../../../public/images/LoginTeacher.svg";
import LoginLeaders from "../../../../public/images/LoginLeaders.svg";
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

function Teacher() {
  const leapApiUrl = process.env.NEXT_PUBLIC_LEAP_API_URL || "https://api.acadally.com/";
  const [username, setUsername] = useState("");
  const [isDisabled, setIsDisabled] = useState(true);
  const [submit, setSubmit] = useState(false);
  const [error, setError] = useState(false);
  const [isString, setIsString] = useState(false);
  const [isLoader, setIsLoader] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [userrole, setUserRole] = useState("teacher");
  const router = useRouter();
  const searchParams = useSearchParams();


  const [activeTab, setActiveTab] = useState("teacher");
    const handleTabChange = (tab) => {
      
      if (tab === "teacher") {
        setActiveTab(tab);
      }else if (tab === "student") {
        setIsLoader(true);
        setActiveTab(tab);
        router.push("/login/student");
      }
    };

  const handleUsernameChange = (e) => {
    setUsername(e.target.value);
    if (e.target.value === "") {
      setError(false);
    }
    setIsDisabled(e.target.value.trim() === "");
  };

  const loginhandler = (e) => {
    e.preventDefault();
    setSubmit(true);
  };

  // Handle access token from URL
  useEffect(() => {
    const accessToken = searchParams.get("accessToken");
    
    if (accessToken) {
      setIsLoader(true);
      
      const validateAndLogin = async () => {
        const validation = await validateAccessToken(accessToken, leapApiUrl);
        
        if (validation.isValid) {
          // Token is valid, store it and redirect to dashboard
          storeAuthTokens(accessToken, "teacher", validation.userData?.refresh);
          
          // Redirect to teacher dashboard
          router.push("/teacher/resource_library");
        } else {
          setError(true);
          setErrorMsg(validation.error);
          setIsLoader(false);
        }
      };

      validateAndLogin();
    }
  }, [searchParams, router, leapApiUrl]);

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

  useEffect(() => {
    if (submit) {
      setIsLoader(true);
      const isNumeric = (str) => /^\d+$/.test(str);

      let apiUrl;
      let userdata;
      apiUrl = `${leapApiUrl}onboarding/check-credential/`;
      userdata = { credentials: username, role: userrole };
      isNumeric(username) ? setIsString(true) : setIsString(false);

      const apiCall = async () => {
        try {
          const response = await axios.post(apiUrl, userdata, {
            headers: {
              "Content-Type": "application/json",
            },
          });

          if (response.status === 200 && response.data.valid) {
            setError(false);
            if (isNumeric(username)) {
              const otpResponse = await axios.post(
                `${leapApiUrl}onboarding/generate-otp-for-login/`,
                {
                  phone_number: username,
                  role: userrole,
                },
                {
                  headers: {
                    "Content-Type": "application/json",
                  },
                }
              );
              if (otpResponse.status == 200) {
                localStorage.removeItem("otp-timer-start");
                router.push(
                  `/login/teacher/mobileotp?data=${username}&action=login`
                );
              } else {
                console.error(
                  "Failed to generate OTP:",
                  otpResponse.data.message
                );
              }
            } else {
              router.push(`/login/teacher/emailpass?username=${username}`);
            }
          } else {
            if (isNumeric(username)) {
              setErrorMsg("Invalid mobile number or not registered");
            } else {
              setErrorMsg("Invalid username or not registered");
            }
            setError(true);
            setIsLoader(false);
          }
        } catch (error) {
          setIsLoader(false);
          setError(true);
          setErrorMsg("Network Issue");
          console.error("Error:", error);
        } finally {
          setSubmit(false);
        }
      };
      apiCall();
    }
  }, [submit, username, router]);

  return (
    <>
      <div className="container-fluid p-0">
        <div className="wrapper custom-height">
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
                      <h1>Transform Lives, Ignite Dreams</h1>
                      <p>
                        Experience the profound joy and fulfillment of shaping
                        the future, one student at a time.
                      </p>
                    </div>
                    <div className="img">
                      <Image
                        src={sliderimage}
                        alt="Teacher and students illustration"
                        className="img-slider1"
                        style={{ width: "100%", height: "auto" }}
                        priority
                      />
                    </div>
                  </div>
                </div>
                <div className="item">
                  <div className="left-side">
                    <div className="title">
                      <h1 className="orange-text">See Every Success</h1>
                      <p>
                        Take pride as you watch your students grow and achieve
                        new milestones each day.
                      </p>
                    </div>
                    <div className="img">
                      <Image
                        src={sliderimage2}
                        alt="Teacher and students illustration"
                        className="img-slider2"
                        style={{ width: "100%", height: "auto" }}
                        priority
                      />
                    </div>
                  </div>
                </div>
                <div className="item">
                  <div className="left-side">
                    <div className="title">
                      <h1 className="red-text">
                        Embrace the Future of Teaching
                      </h1>
                      <p>
                        Unlock the power of technology with AcadAlly, making
                        your leap into the digital age inspiring and effortless.
                      </p>
                    </div>
                    <div className="img">
                      <Image
                        src={sliderimage3}
                        alt="Teacher and students illustration"
                        className="img-slider3"
                        style={{ width: "100%", height: "auto" }}
                        priority
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-5">
              <div className="right-side">



{/* 
<div className="user-type-tabs">
                  <div
                    className={`tab-item ${activeTab === "student" ? "active" : ""}`}
                    onClick={() => handleTabChange("student")}
                  >
                    <div className="tab-icon">
                      <Image
                        src={activeTab === "student" ? LoginStudentActive : LoginStudent}
                        alt="Login Student"
                        width={30} height={30}
                      />
                    </div>
                    <span>Student</span>
                  </div>
                  <div
                    className={`tab-item ${activeTab === "teacher" ? "active" : ""}`}
                    onClick={() => handleTabChange("teacher")}
                  >
                    <div className="tab-icon">
                      <Image
                        src={activeTab === "teacher" ? LoginTeacherActive : LoginTeacher}
                        alt="Login Teacher"
                        width={30} height={30}
                      />
                    </div>
                    <span>Teacher</span>
                  </div>
                  <div
                    className={`tab-item ${activeTab === "leaders" ? "active" : ""}`}
                    onClick={() => handleTabChange("leaders")}
                  >
                    <div className="tab-icon">
                      <Image
                        src={activeTab === "leaders" ? LoginLeadersActive : LoginLeaders}
                        alt="Login Leaders"
                        width={30} height={30}
                      />
                    </div>
                    <span>Leaders</span>
                  </div>
                </div> */}




                <div className="login-box">
                  <div className="logo">
                    <Image
                      src={logo}
                      alt=""
                      style={{ width: "100%", height: "auto" }}
                    />
                    <p>The Ultimate Learning Companion</p>
                  </div>
                  <form onSubmit={loginhandler}>
                    <div className="form-title">
                      <h2>Log in to your account</h2>
                      <p>
                        Enter your registered username or mobile number to sign
                        in.
                      </p>
                    </div>
                    <div
                      className={`label2 label-anime ${
                        error ? "error-input" : ""
                      }`}
                    >
                      <input
                        className="formselect"
                        type="text"
                        id="username"
                        name="username"
                        onChange={handleUsernameChange}
                        required
                      />
                      <label>Enter Mobile Number or Username</label>
                      {error && <span>{errorMsg}</span>}
                    </div>
                    {/* <Link href="/login/teacher/forgotusername">
                      Forgot Username?
                    </Link> */}
                    <div className="space-130"></div>
                    <button type="submit" disabled={isDisabled}>
                      Sign In
                    </button>
                    <div className="help" style={{paddingTop:'10px'}}>
                      <p>Need Help Logging In? Contact &nbsp; </p>
                      <Link href="mailto:support@acadally.com"> support@acadally.com</Link>
                    </div>
                  </form>
                </div>
                <div className="download-app">
                  <p>For Best Experience Download AcadAlly Teacher App</p>
                  <Link href="https://apps.apple.com/in/app/acadally-teacher-app/id6468949710" style={{ textDecoration: "none" , marginRight: "10px" }} className="ios-link">
                    <Image
                      src={ios}
                      alt="QR Code"
                      style={{ width: "100%", height: "auto" }}
                    />
                  </Link>
                  <Link href="https://play.google.com/store/apps/details?id=com.rap.acadallyteacher" style={{ textDecoration: "none" }} className="android-link">
                    <Image
                      src={android}
                      alt="QR Code"
                      style={{ width: "100%", height: "auto" }}
                    />
                  </Link>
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

export default Teacher;
