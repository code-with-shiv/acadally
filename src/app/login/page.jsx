"use client";
import Link from "next/link";
import Image from "next/image";
import React, { useEffect } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
import studentImage from "../../../public/images/student.svg";
import teacherImage from "../../../public/images/teacher.svg";
import moengage from "@moengage/web-sdk";

// Reusable Card Component
const LoginCard = ({ href, imageSrc, alt, title }) => {
  return (
    <Link style={{ textDecoration: 'none' }} href={href} className="no-underline w-full sm:w-auto">
      <div className="group p-6 sm:p-9 bg-white border-4 border-white gap-4 sm:gap-5 flex flex-col items-center justify-center overflow-hidden rounded-md shadow-[0px_0px_20px_0px_rgba(0,0,0,0.25)] relative transition-all duration-300 ease-in-out hover:bg-gradient-to-br hover:from-white hover:to-blue-50 hover:shadow-[0px_0px_30px_0px_rgba(97,102,174,0.3)] hover:border-[#6166ae] hover:scale-105 w-full sm:w-auto">
        <Image
          src={imageSrc}
          alt={alt}
          className="w-20 sm:w-24 md:w-28 aspect-square object-contain"
        />
        <div className="text-[#666666] font-poppins text-xl sm:text-2xl font-bold leading-6 sm:leading-8 text-center capitalize m-0">{title}</div>
      </div>
    </Link>
  );
};

function Login() {
  useEffect(() => {
    moengage.destroy_session();
  }, []);

  // Card data
  const cardData = [
    {
      href: "/login/student",
      imageSrc: studentImage,
      alt: "Student",
      title: "Student"
    },
    {
      href: "/login/teacher",
      imageSrc: teacherImage,
      alt: "Teacher",
      title: "Teacher"
    }
  ];

  return (
    <div className="h-screen w-screen flex items-center justify-center m-0 p-0 bg-cover bg-center bg-no-repeat"
      style={{
        background: 'linear-gradient(216.41deg, #0062db 0.65%, rgba(255, 255, 255, 0) 104.13%), url("/images/backgroundimg.svg") no-repeat center center'
      }}>
      <div className="text-white flex flex-col items-center justify-center gap-8">
        <div className="flex flex-col items-center justify-center">
          <p className="text-3xl sm:text-4xl md:text-5xl  font-bold">Welcome to AcadAlly!</p>
          <p className="text-xl sm:text-2xl md:text-3xl  font-bold">How would you like to continue?</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 w-full max-w-4xl px-4">
          {cardData.map((card, index) => (
            <LoginCard
              key={index}
              href={card.href}
              imageSrc={card.imageSrc}
              alt={card.alt}
              title={card.title}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Login;
