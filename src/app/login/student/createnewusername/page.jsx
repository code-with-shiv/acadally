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
import Loader from "../../../components/Loader";
import LoginCarouselLayout from "../../../components/LoginCarouselLayout";

function Createnewusername() {
  const leapApiUrl = process.env.NEXT_PUBLIC_LEAP_API_URL;
  const [username, setUserName] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [isDisabled, setIsDisabled] = useState(true);
  const [submit, setSubmit] = useState(false);
  const [error, setError] = useState(false);
  const [isLoader, setIsLoader] = useState(false);
  const [isString, setIsString] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const userparam = searchParams.get("data");

  useEffect(() => {
    if (userparam) {
      setUserName(userparam);
    }
  }, [userparam]);

  const handleUsernameChange = (e) => {
    setNewUsername(e.target.value);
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
      apiUrl = `${leapApiUrl}onboarding/reset-username/`;
      if (isNumeric(username)) {
        userdata = { new_username: newUsername, user_id: username };
        setIsString(true);
      } else {
        userdata = { new_username: newUsername, user_id: username };
        setIsString(false);
      }

      const apiCall = async () => {
        try {
          const response = await axios.post(apiUrl, userdata, {
            headers: {
              "Content-Type": "application/json",
            },
          });
          if (response.status == 200) {
            setError(false);
            router.push(`/login/student/createdusername`);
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

      apiCall();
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

            {/* Create New Username Form */}
            <form onSubmit={loginhandler} className="w-full space-y-4">
              <div className="flex flex-col pb-6 justify-center items-center">
                <h2 className="text-[#535353] text-xl font-bold font-poppins">Create New Username</h2>
              </div>

              {/* Username Input */}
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
                    id="createnewusername"
                    name="createnewusername"
                    onChange={handleUsernameChange}
                    required
                  />
                  <label
                    htmlFor="createnewusername"
                    className="absolute left-4 top-3 text-[#666666] text-sm font-poppins transition-all duration-200 peer-focus:-top-2.5 peer-focus:bg-[#fff9f2] peer-focus:px-2 peer-focus:text-[#ff8a00] peer-valid:-top-2.5 peer-valid:bg-[#fff9f2] peer-valid:px-2 peer-valid:text-[#ff8a00] pointer-events-none"
                  >
                    Create new Username
                  </label>
                </div>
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

export default Createnewusername;
