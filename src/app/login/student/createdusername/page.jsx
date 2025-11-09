"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
// import "../../../../../public/style/login.css";
import ios from "../../../../../public/images/ios-black.svg";
import android from "../../../../../public/images/android-black.svg";
import greentick from "../../../../../public/images/greentick.svg";
// import "bootstrap/dist/css/bootstrap.min.css";
import { useRouter } from "next/navigation";
import LoginCarouselLayout from "../../../components/LoginCarouselLayout";

function Createdpassword() {
  const router = useRouter();

  const loginhandler = () => {
    router.push(`/login/student`);
  };

  return (
    <LoginCarouselLayout>
      {/* Right side - 50% on small screens and up */}
      <div className="w-full sm:w-1/2 lg:w-2/5 mt-8 flex flex-col items-center">
        <div className="bg-white p-6 sm:p-8 rounded-lg flex flex-col justify-center items-center gap-8 text-center max-w-md w-full">
          {/* Success Icon */}
          <div className="flex justify-center">
            <Image
              src={greentick}
              alt="Success"
              className="w-24 h-24 sm:w-32 sm:h-32"
            />
          </div>

          {/* Success Message */}
          <div className="flex flex-col items-center gap-3">
            <h2 className="text-[#535353] text-2xl sm:text-3xl font-bold">Woo hoo!</h2>
            <p className="text-[#666666] text-base sm:text-lg font-medium">
              Your Username has been reset successfully!
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            onClick={loginhandler}
            className="w-full h-12 cursor-pointer bg-[#ff8a00] text-white font-bold rounded-lg shadow-[0px_4px_0px_0px_#cc7700] hover:bg-[#ff7300] transition-colors duration-200 mt-4"
            style={{ borderRadius: '0.5rem' }}
          >
            Submit
          </button>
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

  );
}

export default Createdpassword;
