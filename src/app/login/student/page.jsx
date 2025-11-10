"use client";
import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import ios from "../../../../public/images/ios-black.svg";
import android from "../../../../public/images/android-black.svg";
import logo from "../../../../public/images/orange-logo.svg";
import axios from "axios";
import { useRouter } from "next/navigation";
import Loader from "../../components/Loader";
import moengage from "@moengage/web-sdk";
import LoginCarouselLayout from "../../components/LoginCarouselLayout";

function Student() {
  const leapApiUrl = process.env.NEXT_PUBLIC_LEAP_API_URL;
  const [username, setUsername] = useState("");
  const [isDisabled, setIsDisabled] = useState(true);
  const [submit, setSubmit] = useState(false);
  const [error, setError] = useState(false);
  const [isString, setIsString] = useState(false);
  const [isLoader, setIsLoader] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [userrole, setUserRole] = useState("student");
  const router = useRouter();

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

          if (response.status == 200 && response.data.valid) {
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
              if (otpResponse.status === 200) {
                localStorage.removeItem("otp-timer-start");
                router.push(
                  `/login/student/mobileotp?data=${username}&action=login`
                );
              } else {
                console.error(
                  "Failed to generate OTP:",
                  otpResponse.data.message
                );
              }
            } else {
              router.push(`/login/student/emailpass?username=${username}`);
            }
          } else {
            if (isNumeric(username)) {
              setErrorMsg("Invalid mobile number or not registered");
            } else {
              setErrorMsg("Invalid username or not registered");
            }
            setIsLoader(false);
            setError(true);
          }
        } catch (error) {
          setError(true);
          setErrorMsg("Network Issue");
          console.error("Error:", error);
          setIsLoader(false);
        } finally {
          setSubmit(false);
        }
      };
      apiCall();
    }
  }, [submit, username, router]);

  const handleRedirect = () => {
    moengage.track_event('sign_up_clicked');
    setIsLoader(true);
    router.push("/login/createuser");
  }

  return (
    <>
      <LoginCarouselLayout>
        {/* Right side - 50% on small screens and up */}
        <div className="w-full sm:w-1/2 lg:w-2/5 mt-8 flex flex-col items-center">
          <div className="bg-white p-4 sm:p-6 rounded-lg flex flex-col justify-center items-center gap-4  text-center max-w-md w-full">
            <div className="flex flex-col justify-center items-center">
              <div>
                <Image src={logo} alt="logo" />
              </div>
              <p className="text-[#ff8a00] font-bold text-sm font-poppins m-0">The Ultimate Learning Companion</p>
            </div>

            {/* Login Form */}
            <form onSubmit={loginhandler} className="w-full space-y-4">
              <div className="flex flex-col m-0 justify-center items-center">
                <p className="text-[#535353] text-xl font-bold font-poppins m-0">Log in to your account</p>
                <p className="text-[#666666] text-sm font-poppins mb-4  sm:mb-4">Enter your registered username or mobile number to sign in.</p>
              </div>

              {/* Username Input */}
              <div className="w-full relative">
                <div className="relative">
                  <input
                    className={`w-full h-12 px-4 font-poppins text-base font-normal border-2 rounded-lg focus:outline-none peer ${error ? 'text-[#ff3b30]' : 'text-[#383838]'}`}
                    style={{
                      background: '#fff9f2',
                      borderColor: error ? '#ff3b30' : '#ff8a00',
                      transition: 'border 150ms cubic-bezier(0.4, 0, 0.2, 1)',
                      WebkitBoxShadow: '0 0 0 1000px #fff9f2 inset',
                      color: error ? '#ff3b30' : '#383838',
                      WebkitTextFillColor: error ? '#ff3b30' : '#383838'
                    }}
                    type="text"
                    id="username"
                    name="username"
                    onChange={handleUsernameChange}
                    required
                  />
                  <label
                    htmlFor="username"
                    className="absolute left-4 top-3 text-[#666666] text-sm font-poppins transition-all duration-200 peer-focus:-top-2.5 peer-focus:bg-[#fff9f2] peer-focus:px-2 peer-focus:text-[#ff8a00] peer-valid:-top-2.5 peer-valid:bg-[#fff9f2] peer-valid:px-2 peer-valid:text-[#ff8a00] pointer-events-none"
                  >
                    Enter Mobile Number or Username
                  </label>
                </div>
                {error && (
                  <span className="mt-1 block text-right text-[10px] text-[#ff3b30]">
                    {isString ? 'Invalid mobile number or not registered' : 'Invalid username or not registered'}
                  </span>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isDisabled}
                className="w-full h-12 cursor-pointer bg-[#ff8a00] text-white font-bold !rounded-lg shadow-[0px_4px_0px_0px_#cc7700] hover:bg-[#ff7300] disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 mt-3"
              >
                Sign In
              </button>

              {/* Sign Up Link */}
              <div className="flex items-center flex-col pt-2">
                <p className="text-[#666666] text-sm font-poppins m-0">
                  Don&apos;t have an account ? <span onClick={() => { handleRedirect(); }} className="text-[#FF8A00] underline cursor-pointer"> Sign up</span>
                </p>
              </div>
            </form>
          </div>

          {/* Download App Section */}
          <div className="w-full mt-8 flex flex-col md:flex-row items-center md:items-start gap-4 max-w-md">
            <p className="text-[#ff8a00] font-bold text-sm text-center md:text-left md:flex-1">
              For Best Experience Download AcadAlly Student App
            </p>
            <div className="flex items-center gap-2">
              <div className="flex flex-col items-center">
                <Link href="https://apps.apple.com/in/app/acadally-learning-companion/id6447542429">
                  <Image
                    src={ios}
                    alt="iOS App Store"
                    className="w-16 h-16 sm:w-20 sm:h-20"
                  />
                </Link>
              </div>
              <div className="flex flex-col items-center">
                <Link href="https://play.google.com/store/apps/details?id=com.rap.acadally">
                  <Image
                    src={android}
                    alt="Google Play Store"
                    className="w-16 h-16 sm:w-20 sm:h-20"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </LoginCarouselLayout>
      {isLoader ? <Loader /> : ""}
    </>
  );
}

export default Student;
