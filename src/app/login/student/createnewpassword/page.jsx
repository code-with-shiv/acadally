"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
// import "../../../../../public/style/login.css";
import ios from "../../../../../public/images/ios-black.svg";
import android from "../../../../../public/images/android-black.svg";
import logo from "../../../../../public/images/orange-logo.svg";
// import "bootstrap/dist/css/bootstrap.min.css";
import { useSearchParams } from "next/navigation";
import axios from "axios";
import { useRouter } from "next/navigation";
// import "@fortawesome/fontawesome-free/css/all.min.css";
import Loader from "../../../components/Loader";
import LoginCarouselLayout from "../../../components/LoginCarouselLayout";
function Createnewpassword() {
  const leapApiUrl = process.env.NEXT_PUBLIC_LEAP_API_URL;
  const [username, setUserName] = useState("");
  const [isDisabled, setIsDisabled] = useState(true);
  const [newPassword, newSetPassword] = useState("");
  const [confirmPassword, confirmSetPassword] = useState("");
  const [submit, setSubmit] = useState(false);
  const [error, setError] = useState(false);
  const [isLoader, setIsLoader] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const userparam = searchParams.get("data");

  const [showPassword, setShowPassword] = useState(false);
  const [showPassword1, setShowPassword1] = useState(false);
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const togglePasswordVisibility1 = () => {
    setShowPassword1(!showPassword1);
  };

  useEffect(() => {
    if (userparam) {
      setUserName(userparam);
    }
  }, [userparam]);

  const newPasswordChange = (e) => {
    const value = e.target.value;
    newSetPassword(value);
    if (value) setError(false);
  };

  const confirmPasswordChange = (e) => {
    const value = e.target.value;
    confirmSetPassword(value);
    setIsDisabled(!value.trim());
    if (value) setError(false);
  };

  const loginhandler = (e) => {
    e.preventDefault();
    setSubmit(true);
  };

  useEffect(() => {
    if (submit) {
      setIsLoader(true);
      if (newPassword === confirmPassword) {
        let apiUrl;
        let userdata;
        apiUrl = `${leapApiUrl}onboarding/reset-password/`;

        userdata = { new_password: confirmPassword, username: username };
        const apiCall = async () => {
          try {
            const response = await axios.post(apiUrl, userdata, {
              headers: {
                "Content-Type": "application/json",
              },
            });
            if (response.status === 200) {
              router.push(`/login/student/createdpassword`);
            } else {
              setError(true);
              setIsLoader(false);
            }
          } catch (error) {
            console.error("Error:", error);
            setIsLoader(false);
          } finally {
            setSubmit(false);
          }
        };

        apiCall();
      } else {
        setIsLoader(false);
        setError(true);
        setSubmit(false);
      }
    }
  }, [submit]);

  return (
    <>
      <LoginCarouselLayout>
        {/* Right side - 50% on small screens and up */}
        <div className="w-full sm:w-1/2 lg:w-2/5 mt-8 flex flex-col items-center">
          <div className="bg-white p-4 sm:p-6 rounded-lg flex flex-col justify-center items-center gap-6 text-center max-w-md w-full">
            <div className="flex flex-col justify-center items-center">
              <div>
                <Image src={logo} alt="logo" />
              </div>
              <p className="text-[#ff8a00] font-bold text-sm font-poppins">The Ultimate Learning Companion</p>
            </div>

            {/* Create New Password Form */}
            <form onSubmit={loginhandler} className="w-full space-y-4">
              <div className="flex flex-col pb-6 justify-center items-center">
                <h2 className="text-[#535353] text-xl font-bold font-poppins">Create New Password</h2>
                <p className="text-[#666666] text-sm font-poppins">
                  Password must have 8 characters and it include at least one symbol and one number
                </p>
              </div>

              {/* New Password Input */}
              <div className="w-full relative">
                <div className="relative">
                  <input
                    className="w-full h-12 px-4 pr-12 font-poppins text-[#383838] text-base font-normal border-2 rounded-lg focus:outline-none peer"
                    style={{
                      background: '#fff9f2',
                      borderColor: '#ff8a00',
                      transition: 'border 150ms cubic-bezier(0.4, 0, 0.2, 1)',
                      WebkitBoxShadow: '0 0 0 1000px #fff9f2 inset',
                      WebkitTextFillColor: '#383838'
                    }}
                    type={showPassword ? "text" : "password"}
                    id="password1"
                    name="password"
                    onChange={newPasswordChange}
                    required
                  />
                  <label
                    htmlFor="password1"
                    className="absolute left-4 top-3 text-[#666666] text-sm font-poppins transition-all duration-200 peer-focus:-top-2.5 peer-focus:bg-[#fff9f2] peer-focus:px-2 peer-focus:text-[#ff8a00] peer-valid:-top-2.5 peer-valid:bg-[#fff9f2] peer-valid:px-2 peer-valid:text-[#ff8a00] pointer-events-none"
                  >
                    New Password
                  </label>
                  <span
                    onClick={togglePasswordVisibility}
                    className="absolute right-4 top-3 cursor-pointer text-[#FF8A00]"
                  >
                    <i className={showPassword ? "fa fa-eye" : "fa fa-eye-slash"}></i>
                  </span>
                </div>
              </div>

              {/* Confirm Password Input */}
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
                    type={showPassword1 ? "text" : "password"}
                    id="password2"
                    name="password"
                    onChange={confirmPasswordChange}
                    required
                  />
                  <label
                    htmlFor="password2"
                    className="absolute left-4 top-3 text-[#666666] text-sm font-poppins transition-all duration-200 peer-focus:-top-2.5 peer-focus:bg-[#fff9f2] peer-focus:px-2 peer-focus:text-[#ff8a00] peer-valid:-top-2.5 peer-valid:bg-[#fff9f2] peer-valid:px-2 peer-valid:text-[#ff8a00] pointer-events-none"
                  >
                    Confirm New Password
                  </label>
                  <span
                    onClick={togglePasswordVisibility1}
                    className="absolute right-4 top-3 cursor-pointer text-[#FF8A00]"
                  >
                    <i className={showPassword1 ? "fa fa-eye-slash" : "fa fa-eye"}></i>
                  </span>
                </div>
                {error && (
                  <span className="mt-1 block text-right text-[10px] text-[#ff3b30]">
                    Mismatch Password
                  </span>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isDisabled}
                className="w-full h-12 cursor-pointer bg-[#ff8a00] text-white font-bold rounded-lg shadow-[0px_4px_0px_0px_#cc7700] hover:bg-[#ff7300] disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                style={{ borderRadius: '0.5rem' }}
              >
                Submit
              </button>
            </form>
          </div>

          {/* Download App Section */}
          <div className="w-full mt-8 flex flex-col md:flex-row items-center md:items-start gap-4 max-w-md">
            <p className="text-[#ff8a00] font-bold text-sm text-center md:text-left md:flex-1">
              For Best Experience Download AcadAlly Student App
            </p>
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
      </LoginCarouselLayout>
      {isLoader ? <Loader /> : ""}
    </>
  );
}

export default Createnewpassword;
