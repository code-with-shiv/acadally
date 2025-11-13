"use client";
import Link from "next/link";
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
import Loader from "../../../components/Loader";
import LoginCarouselLayout from "../../../components/LoginCarouselLayout";

function MobileOtp() {
  const leapApiUrl = process.env.NEXT_PUBLIC_LEAP_API_URL;
  const [submit, setSubmit] = useState(false);
  const [userNumber, setUserNumber] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userAction, setUserAction] = useState("");
  const [userOtp, setUserOtp] = useState(new Array(6).fill(""));
  const [otpError, setOtpError] = useState(false);
  const [seconds, setSeconds] = useState(59);
  const [minutes, setMinutes] = useState(0);
  const [isLoader, setIsLoader] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(true); // Disable resend button initially
  const [userLabel, setUserLabel] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();
  const mobile = searchParams.get("data");
  const action = searchParams.get("action");
  const label = searchParams.get("label");

  const handleGoBack = () => {
    router.back();
  };

  useEffect(() => {
    if (mobile) {
      const isNumeric = (str) => /^\d+$/.test(str);

      if (isNumeric(mobile)) {
        setUserNumber(mobile);
      } else {
        setUserEmail(mobile);
      }
    }
  }, [mobile]);

  useEffect(() => {
    if (action) {
      setUserAction(action);
    }
    if (label) {
      setUserLabel(label);
    }
  }, [action, label]);

  useEffect(() => {
    const savedTime = localStorage.getItem("otp-timer-start");

    if (savedTime) {
      const elapsed = Math.floor((Date.now() - parseInt(savedTime)) / 1000);
      const remainingSeconds = 59 - (elapsed % 60);
      const remainingMinutes = Math.max(0, Math.floor((59 - elapsed) / 60));

      if (remainingMinutes <= 0 && remainingSeconds <= 0) {
        setMinutes(0);
        setSeconds(0);
        setResendDisabled(false);
      } else {
        setMinutes(remainingMinutes);
        setSeconds(remainingSeconds);
        setResendDisabled(true);
      }
    } else {
      localStorage.setItem("otp-timer-start", Date.now().toString());
    }

    const countdown = setInterval(() => {
      setSeconds((prevSeconds) => {
        if (prevSeconds > 0) {
          return prevSeconds - 1;
        } else if (prevSeconds === 0) {
          if (minutes > 0) {
            setMinutes((prevMinutes) => prevMinutes - 1);
            return 59;
          } else {
            setResendDisabled(false);
            clearInterval(countdown);
            return 0;
          }
        }
      });
    }, 1000);

    return () => clearInterval(countdown);
  }, [seconds, minutes]);

  const handleApiCall = async () => {
    try {
      // Make your API call here
      const apiCall = async () => {
        try {
          const isNumeric = (str) => /^\d+$/.test(str);
          if (isNumeric(userNumber)) {
            const otpResponse = await axios.post(
              `${leapApiUrl}onboarding/generate-otp-for-login/`,
              {
                phone_number: userNumber,
                role: "student",
              },
              {
                headers: {
                  "Content-Type": "application/json",
                },
              }
            );
            if (otpResponse.status === 200) {
            } else {
              console.error(
                "Failed to generate OTP:",
                otpResponse.data.message
              );
            }
          }
        } catch (error) {
          console.error("Error:", error);
        } finally {
          setSubmit(false);
        }
      };

      apiCall();
      // Restart the timer
      localStorage.setItem("otp-timer-start", Date.now().toString());
      setMinutes(0);
      setSeconds(59);
      setResendDisabled(true);
    } catch (error) {
      console.error("Error calling API:", error);
    }
  };

  const handleResendOtp = () => {
    handleApiCall();
  };


  const loginhandler = (e) => {
    e.preventDefault();
    setSubmit(true);
  };

  const handleChange = (e, index) => {
  const value = e.target.value;
  const key = e.nativeEvent.key;

  if (/^[0-9]$/.test(value)) {
    const newOtp = [...userOtp];
    newOtp[index] = value;
    setUserOtp(newOtp);

    if (index < 5) {
      document.getElementById(`otp-input-${index + 1}`).focus();
    }
  } else if (value === "") {
    const newOtp = [...userOtp];
    newOtp[index] = "";
    setUserOtp(newOtp);
    // Move focus to previous input only if backspace was pressed
    if (key === "Backspace" && index > 0) {
      document.getElementById(`otp-input-${index - 1}`).focus();
    }
  }
};

  // const handleChange = (e, index) => {
  //   const value = e.target.value;
  //   if (/^[0-9]$/.test(value)) {
  //     const newOtp = [...userOtp];
  //     newOtp[index] = value;
  //     setUserOtp(newOtp);

  //     if (index < 5) {
  //       document.getElementById(`otp-input-${index + 1}`).focus();
  //     }
  //   } else if (value === "") {
  //     const newOtp = [...userOtp];
  //     newOtp[index] = "";
  //     setUserOtp(newOtp);
  //     if (index > 0) {
  //       document.getElementById(`otp-input-${index - 1}`).focus();
  //     }
  //   }
  // };

  useEffect(() => {
    if (submit) {
      setIsLoader(true);
      let apiUrl;
      let userdata;
      if (action == "login") {
        apiUrl = `${leapApiUrl}onboarding/login/`;
        userdata = {
          phone_number: userNumber,
          otp: userOtp.join(""),
          role: "student",
        };
      } else if (action == "forgot") {
        if (userNumber !== "") {
          userdata = {
            user_id: userNumber,
            otp: userOtp.join(""),
            request_type: "username",
          };
        }
        apiUrl = `${leapApiUrl}onboarding/verify-otp/`;
      } else if (action == "forgotpassword") {
        userdata = {
          username: userEmail,
          otp: userOtp.join(""),
          request_type: "password",
        };
        apiUrl = `${leapApiUrl}onboarding/verify-otp/`;
      }
      const apiCall = async () => {
        try {
          const response = await axios.post(apiUrl, userdata, {
            headers: {
              "Content-Type": "application/json",
            },
          });
          if (response.status == 200) {
            setOtpError(false);
            if (action == "forgot") {
              if (userNumber !== "") {
                router.push(
                  `/login/student/createnewusername?data=${userNumber}`
                );
              } else if (userEmail !== "") {
                router.push(
                  `/login/student/createnewusername?data=${userEmail}`
                );
              }
            } else if (action == "forgotpassword") {
              router.push(`/login/student/createnewpassword?data=${userEmail}`);
            } else if (action == "login") {
              localStorage.setItem("access_token_login", response.data.access);
              router.push(
                `/login/student/studentprofile?data=${userNumber}&action=loginuserlist`
              );
            }
          } else {
            setOtpError(true);
            setIsLoader(false);
          }
        } catch (error) {
          setOtpError(true);
          setIsLoader(false);
        } finally {
          setSubmit(false);
        }
      };
      apiCall();
    }
  }, [submit]);

  return (
    <>
      <LoginCarouselLayout>
        {/* Right side - 50% on small screens and up */}
        <div className="w-full sm:w-1/2 lg:w-2/5 mt-8 flex flex-col items-center">
          <div className="bg-white p-4 sm:p-6 rounded-lg flex flex-col justify-center items-center gap-4 text-center max-w-md w-full">
            <div className="flex flex-col justify-center items-center">
              <div>
                <Image src={logo} alt="logo" />
              </div>
              <p className="text-[#ff8a00] font-bold text-sm font-poppins">The Ultimate Learning Companion</p>
            </div>

            {/* OTP Verification Form */}
            <form onSubmit={loginhandler} className="w-full space-y-4">
              <div className="flex flex-col justify-center items-center">
                <p className="text-[#535353] text-xl font-bold font-poppins mb-2">Enter Verification Code</p>
                <p className="text-[#666666] text-sm font-poppins mb-0">
                  Please enter the 6-digit code sent to your registered mobile number and email id
                </p>
              </div>

              {/* User Details */}
              <div className="w-full mb-0">
                {userLabel ? (
                  <p className="text-[#FF8A00] text-sm font-bold font-poppins">{userLabel}</p>
                ) : (
                  <>
                    {userEmail && <p className="text-[#FF8A00] text-sm font-bold font-poppins">{userEmail}</p>}
                    {userNumber && <p className="text-[#FF8A00] text-sm font-bold font-poppins">{userNumber}</p>}
                  </>
                )}
              </div>

              {/* OTP Input Fields */}
              <div className="w-full relative">
                <div className="flex flex-col gap-1">
                  <label className="text-[#666666] text-sm font-poppins text-left">Verification code</label>
                  <div className="flex gap-2 justify-center">
                    {userOtp.map((digit, i) => (
                      <input
                        key={i}
                        id={`otp-input-${i}`}
                        className={`w-12 h-12 text-center text-lg font-bold border-2 rounded-lg focus:outline-none transition-colors duration-200 ${
                          otpError 
                            ? 'border-red-500 bg-red-50' 
                            : 'border-[#ff8a00] bg-[#fff9f2] focus:border-[#ff8a00]'
                        }`}
                        style={{
                          background: otpError ? '#fef2f2' : '#fff9f2',
                          borderColor: otpError ? '#ef4444' : '#ff8a00',
                          transition: 'border 150ms cubic-bezier(0.4, 0, 0.2, 1)',
                          WebkitBoxShadow: otpError ? '0 0 0 1000px #fef2f2 inset' : '0 0 0 1000px #fff9f2 inset',
                          color: otpError ? '#ef4444' : '#383838',
                          WebkitTextFillColor: otpError ? '#ef4444' : '#383838'
                        }}
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        value={digit}
                        onChange={(e) => handleChange(e, i)}
                        onKeyDown={(e) => handleChange(e, i)}
                        maxLength="1"
                        autoComplete="off"
                      />
                    ))}
                  </div>
                </div>
                {otpError && (
                  <span className="mt-1 block text-right text-[10px] text-[#ff3b30]">
                    Invalid OTP
                  </span>
                )}
              </div>

              {/* Action Buttons */}
              <div className="w-full flex gap-3">
                <button
                  type="button"
                  onClick={handleGoBack}
                  className="flex-1 h-10 cursor-pointer bg-[#fff9f2] text-[#ff8a00] font-bold rounded-lg border-2 border-[#ff8a00] shadow-[0px_4px_0px_0px_#cc7700] hover:bg-[#ff8a00] hover:text-white transition-colors duration-200"
                  style={{ borderRadius: '0.5rem' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 h-10 cursor-pointer bg-[#ff8a00] text-white font-bold rounded-lg shadow-[0px_4px_0px_0px_#cc7700] hover:bg-[#ff7300] transition-colors duration-200"
                  style={{ borderRadius: '0.5rem' }}
                >
                  Submit
                </button>
              </div>

              {/* Resend OTP (only for login action) */}
              {action === "login" && (
                <div className="w-full pt-2">
                  <p
                    onClick={() => {
                      if (!resendDisabled) {
                        handleResendOtp();
                      }
                    }}
                    className={`text-sm font-poppins cursor-pointer transition-colors duration-200 ${
                      resendDisabled 
                        ? 'text-gray-400 cursor-not-allowed' 
                        : 'text-blue-600 hover:text-blue-800'
                    }`}
                    style={{
                      pointerEvents: resendDisabled ? "none" : "auto",
                    }}
                  >
                    Resend - {minutes < 10 ? `0${minutes}` : minutes}:
                    {seconds < 10 ? `0${seconds}` : seconds}
                  </p>
                </div>
              )}

              {/* Help Section (only for forgot actions) */}
              {(action == "forgot" || action == "forgotpassword") && (
                <div className="w-full pt-2">
                  <p className="text-[#666666] text-sm font-poppins">
                    Need Help Logging In? Contact{" "}
                    <Link href="mailto:support@acadally.com" className="!text-[#ff8a00] underline font-bold">
                      support@acadally.com
                    </Link>
                  </p>
                </div>
              )}
            </form>
          </div>

          {/* Download App Section */}
          <div className="w-full mt-8 flex flex-col md:flex-row items-center md:items-start gap-4 max-w-md">
            <p className="text-[#ff8a00] font-bold text-sm text-center md:text-left md:flex-1">
              For Best Experience Download AcadAlly Student App
            </p>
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

export default MobileOtp;
