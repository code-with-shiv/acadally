"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import ios from "../../../../../public/images/ios-black.svg";
import android from "../../../../../public/images/android-black.svg";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import Loader from "../../../components/Loader";
import LoginCarouselLayout from "../../../components/LoginCarouselLayout";
import axios from "axios";

function StudentProfile() {
  const leapApiUrl = process.env.NEXT_PUBLIC_LEAP_API_URL;
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState(null);
  const [isLoader, setIsLoader] = useState(false);
  const [userId, setUserId] = useState(0);
  const [activeCard, setActiveCard] = useState(null);
  const [userNumber, setUserNumber] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userAction, setUserAction] = useState("");
  const searchParams = useSearchParams();
  const mobile = searchParams.get("data");
  const action = searchParams.get("action");

  const router = useRouter();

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
  }, [action]);


  useEffect(() => {
    // Define the API call function
    const fetchData = async () => {
      setIsLoader(true);
      let value;
      if (userEmail !== "") {
        value = { email: userEmail };
      } else if (userNumber !== "") {
        value = { phone_number: userNumber };
      }
      try {
        const response = await axios.get(
          `${leapApiUrl}onboarding/users/list/`,
          {
            params: value, // Query parameters
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response.status == 200) {
          setUserData(response.data); // Save the API response data
        }
      } catch (err) {
        setError(err); // Save error if API call fails
      } finally {
        setIsLoader(false); // Set loading to false after API call
      }
    };

    if (userEmail || userNumber) {
      fetchData();
    }
  }, [userEmail, userNumber]);

  const handlelogin = (userid, index) => {
    setUserId(userid);
    setActiveCard(index);
  };

  const handleSubmit = async () => {
    if (userAction == "loginuserlist") {
      let login_token = localStorage.getItem("access_token_login");
      try {
        const response = await axios.post(
          `${leapApiUrl}onboarding/change_profile/`,
          { user_id: userId },
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${login_token}`,
            },
          }
        );
        if (response.status == 200) {
          localStorage.removeItem("userData");
          localStorage.setItem("accessToken", response.data.access);
          localStorage.setItem("role", "student");
          localStorage.setItem("refreshToken", response.data.refresh);
          router.push("/student");
        }
      } catch (error) {
        console.error("Error:", error);
      }
    } else if (userAction == "forgetusername") {
      let value;
      if (userEmail !== "") {
        value = userEmail;
      } else if (userNumber !== "") {
        value = userNumber;
      }

      try {
        const response = await axios.post(
          `${leapApiUrl}onboarding/request-reset-username/`,
          { user_id: userId },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response.status == 200) {
          router.push(
            `/login/student/mobileotp?data=${userId}&action=forgot&label=${value}`
          );
        }
      } catch (error) {
        console.error("Error:", error);
      }
    }
  };
  const handleBack = () => {
    setIsLoader(false);
    router.back();
  }

  return (
    <>
      <LoginCarouselLayout>
        {/* Right side - 50% on small screens and up */}
        <div className="w-full sm:w-1/2 lg:w-2/5 mt-8 flex flex-col items-center">
          <div className="bg-white p-4 sm:p-6 rounded-3xl flex flex-col justify-center items-center gap-6 text-center max-w-md w-full shadow-sm">
            <div className="w-full">
              <h1 className="text-[#535353] text-2xl md:text-3xl font-semibold font-poppins mb-4 md:mb-6">
                Select Your Profile
              </h1>
            </div>

            {/* Profile Box with Scrollbar */}
            <div className="w-full max-h-[325px] overflow-auto mb-6 md:mb-11 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar]:h-1 [&::-webkit-scrollbar-track]:bg-[#e2e2e2] [&::-webkit-scrollbar-thumb]:bg-[#ff7300] [&::-webkit-scrollbar-thumb]:rounded-[10px]">
              <div className="w-full flex flex-col gap-2 md:gap-3">
                {userData &&
                  userData.data &&
                  userData.data.map((item, index) => (
                    <div
                      key={index}
                      className="cursor-pointer"
                      onClick={() => handlelogin(item.user_id, index)}
                    >
                      <div
                        className={`flex items-center gap-2.5 shadow-[0px_0px_8px_0px_rgba(0,0,0,0.12)] rounded-lg p-3 md:p-4 mx-auto w-[98%] mb-2 transition-all ${activeCard === index
                            ? "border-2 border-[#ff8a00]"
                            : "border-2 border-transparent"
                          }`}
                      >
                        <div className="w-12 md:w-16 h-12 md:h-16 flex-shrink-0">
                          <Image
                            src={item.image}
                            alt="Profile-img"
                            width={65}
                            height={65}
                            className="w-full h-full object-cover rounded-full"
                          />
                        </div>
                        <div className="flex flex-col items-start justify-between gap-1.5 h-full flex-1">
                          <h2 className="text-[#ff8a00] text-sm md:text-base font-bold leading-5 md:leading-5 text-left m-0">
                            {item.name}
                          </h2>
                          <p className="text-[#535353] text-xs md:text-sm font-bold leading-4 md:leading-4 text-left m-0">
                            {item.class} - {item.admission_no}
                          </p>
                          <span className="text-[#535353] text-xs md:text-sm font-normal leading-4 text-left m-0">
                            {item.school_name}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Action Buttons (match mobileotp) */}
            <div className="w-full flex gap-3">
              <button
                type="button"
                onClick={handleBack}
                className="flex-1 h-12 cursor-pointer bg-[#fff9f2] text-[#ff8a00] font-bold rounded-lg border-2 border-[#ff8a00] shadow-[0px_4px_0px_0px_#cc7700] hover:bg-[#ff8a00] hover:text-white transition-colors duration-200 font-poppins text-base"
              >
                Cancel
              </button>
              <button
                type="submit"
                onClick={handleSubmit}
                disabled={userId < 1}
                className="flex-1 h-12 cursor-pointer bg-[#ff8a00] text-white font-bold rounded-lg shadow-[0px_4px_0px_0px_#cc7700] hover:bg-[#ff7300] disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 font-poppins text-base"
              >
                Submit
              </button>
            </div>
          </div>

          {/* Download App Section */}
          <div className="w-full mt-8 flex flex-col md:flex-row items-center md:items-start gap-4 max-w-md">
            <p className="text-[#ff8a00] font-bold text-sm md:text-base text-center md:text-left md:flex-1 font-poppins">
              For Best Experience Download AcadAlly Student App
            </p>
            <div className="flex items-center space-x-2 md:space-x-4">
              <Link
                href="https://apps.apple.com/in/app/acadally-learning-companion/id6447542429"
                className="no-underline"
              >
                <Image
                  src={ios}
                  alt="iOS App Store"
                  className="w-16 h-16 sm:w-20 sm:h-20"
                />
              </Link>
              <Link
                href="https://play.google.com/store/apps/details?id=com.rap.acadally"
                className="no-underline"
              >
                <Image
                  src={android}
                  alt="Google Play Store"
                  className="w-16 h-16 sm:w-20 sm:h-20"
                />
              </Link>
            </div>
          </div>
        </div>
      </LoginCarouselLayout>
      {isLoader ? <Loader /> : ""}
    </>
  );
}

export default StudentProfile;
