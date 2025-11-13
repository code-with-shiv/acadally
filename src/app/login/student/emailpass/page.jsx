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
import Loader from "../../../components/Loader";
// Import the necessary CSS files
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import LoginCarouselLayout from "../../../components/LoginCarouselLayout";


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

  return (
    <>
      <LoginCarouselLayout>
        {/* Right side - 50% on small screens and up */}
        <div className="w-full sm:w-1/2 lg:w-2/5 mt-8 flex flex-col items-center">
          <div className="bg-white bg-orange-500 p-4 sm:p-6 rounded-lg flex flex-col justify-center items-center gap-2 text-center">
            <div className="flex flex-col justify-center items-center">
              <div>
                <Image src={logo} alt="logo" />
              </div>
              <p className="text-[#ff8a00] font-bold text-sm font-poppins m-0">The Ultimate Learning Companion</p>
            </div>

            {/* Login Form */}
            <form onSubmit={loginHandler} className="w-full">
              <div className="flex flex-col m-0 justify-center items-center">
                <p className="text-[#535353] text-xl font-bold font-poppins m-0">Log in to your account</p>
                <p className="text-[#666666] text-sm font-poppins mb-4">Enter your registered username or mobile number to sign in.</p>
              </div>

              {/* Username Input (Read-only) */}
              <div className="w-full relative mb-3">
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
              <div className="w-full text-right mb-4">
                <Link href="/login/student/forgotpassword" className="!text-[#ff8a00] text-sm hover:underline">
                  Forgot Password?
                </Link>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={isDisabled}
                className="w-full h-10 cursor-pointer bg-[#ff8a00] text-white font-bold !rounded-lg shadow-[0px_4px_0px_0px_#cc7700] hover:bg-[#ff7300] disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 mt-3"
              >
                Sign In
              </button>

              {/* Help Section */}
              <div className="w-full pt-2">
                <p className="text-[#666666] text-sm font-poppins">
                  Need Help Logging In? Contact{" "}
                  <Link href="mailto:support@acadally.com" className="!text-[#ff8a00] underline font-bold">
                    support@acadally.com
                  </Link>
                </p>
              </div>
            </form>
          </div>

          {/* Download App Section */}
          <div className="w-full mt-8 flex flex-col md:flex-row items-center sm:items-center gap-4">
            <p className="text-[#ff8a00] font-bold text-sm text-center sm:text-left sm:flex-1">For Best Experience Download AcadAlly Student App</p>
            <div className="flex items-center gap-2">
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
      </LoginCarouselLayout>
      {isLoader ? <Loader /> : ""}
    </>
  );
}

export default EmailPass;
