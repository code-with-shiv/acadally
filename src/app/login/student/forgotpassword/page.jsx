"use client";
import Image from "next/image";
import Link from "next/link";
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

function Forgotpassword() {
  const leapApiUrl = process.env.NEXT_PUBLIC_LEAP_API_URL;
  const [username, setUserName] = useState("");
  const [isDisabled, setIsDisabled] = useState(true);
  const [submit, setSubmit] = useState(false);
  const [error, setError] = useState(false);
  const [isLoader, setIsLoader] = useState(false);
  const [isString, setIsString] = useState(false);
  const [userrole, setUserRole] = useState("student");
  const router = useRouter();

  const handleGoBack = () => {
    router.back();
  };

  const handleUsernameChange = (e) => {
    setUserName(e.target.value);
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
        let apiUrl;
        let userdata;
        let userdatanew;
        let requestdata;
        apiUrl = `${leapApiUrl}onboarding/check-credential/`;
        userdatanew = { credentials: username, role: userrole };
        userdata = { username: username };
        const apiCall = async () => {
          try {
            const response = await axios.post(apiUrl, userdatanew, {
              headers: {
                "Content-Type": "application/json",
              },
            });
            if (response.status === 200 && response.data.valid) {
              setError(false);
              const requestresponse = await axios.post(
                `${leapApiUrl}onboarding/request-reset-password/`,
                userdata,
                {
                  headers: {
                    "Content-Type": "application/json",
                  },
                }
              );
              if (requestresponse.status === 200) {
                router.push(
                  `/login/student/mobileotp?data=${username}&action=forgotpassword`
                );
              } else {
                console.error(
                  "Failed to generate OTP:",
                  requestresponse.data.message
                );
              }
            } else {
              setError(true);
              setIsLoader(false);
            }
          } catch (error) {
            setError(true);
            console.error("Error:", error);
            setIsLoader(false);
          } finally {
            setIsLoader(false);
            setSubmit(false);
          }
        };

        apiCall();
      // } else {
      //   setIsLoader(false);
      //   setError(true);
      //   setSubmit(false);
      // }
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

            {/* Forgot Password Form */}
            <form onSubmit={loginhandler} className="w-full space-y-4">
              <div className="flex flex-col justify-center items-center mb-4">
                <h2 className="text-[#535353] text-xl font-bold font-poppins">Forgot Password</h2>
                <p className="text-[#666666] text-sm font-poppins">Please enter your username to reset your password</p>
              </div>

              {/* Username Input */}
              <div className="w-full relative">
                <div className="relative">
                  <input
                    className="w-full h-12 px-4 font-poppins text-base font-normal border-2 rounded-lg focus:outline-none peer"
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
                    Enter Username
                  </label>
                </div>
                {error && (
                  <span className="mt-1 block text-right text-[10px] text-[#ff3b30]">
                    Invalid username or not registered
                  </span>
                )}
              </div>

              {/* Action Buttons */}
              <div className="w-full flex gap-3">
                <button
                  type="button"
                  onClick={handleGoBack}
                  className="flex-1 h-10 sm:h-12 cursor-pointer bg-[#fff9f2] text-[#ff8a00] font-bold rounded-lg border-2 border-[#ff8a00] shadow-[0px_4px_0px_0px_#cc7700] hover:bg-[#ff8a00] hover:text-white transition-colors duration-200"
                  style={{ borderRadius: '0.5rem' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isDisabled}
                  className="flex-1 h-10 sm:h-12 cursor-pointer bg-[#ff8a00] text-white font-bold rounded-lg shadow-[0px_4px_0px_0px_#cc7700] hover:bg-[#ff7300] disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                  style={{ borderRadius: '0.5rem' }}
                >
                  Submit
                </button>
              </div>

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

export default Forgotpassword;
