"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Acadally_logo from "../../../public/images/acadallyLogo.svg";
import "../../../public/style/onboarding.css";
import Acadally_collapsed_logo from "../../../public/images/Acadally_Logo_colleps.svg";
import School from "../../../public/images/schoolHover.svg";
import Book from "../../../public/images/bookHover.svg";
import { useRouter } from "next/navigation";
import axios from "axios";
import axiosInstance from "../auth";

export default function Sidebar({ isCollapsed,sidebarActive}) {
  const router = useRouter(); // Initialize the router

 
  // const [active, setActive] = useState("Schools"); // Initialize active state

  // Toggle logo based on the isCollapsed state
  const logoSource = isCollapsed ? Acadally_collapsed_logo : Acadally_logo;

  const handleClick = (section) => {
    // Navigate to a specific route based on the section clicked
    if (section == "Courses") {
      console.log("Courses");
      router.push("/onboarding/course/list"); // Navigate to the courses page
    }else if(section == "Schools"){
      console.log("Schools");
      // console.log("Courses");
      router.push("/onboarding");
    }
    // You can add more conditions here for other sections if needed
  };

  
  return (
    <div className={`sidebar ${isCollapsed ? "collapsed" : ""}`}>
      {/* Add conditional class or inline style */}
      <Image
        src={logoSource}
        alt="Acadally logo"
        className={`comp_logo ${isCollapsed ? "collapsed-logo" : ""}`} // Conditionally add a class
        style={
          isCollapsed
            ? { width: "60px", height: "60px", marginTop: "15px" }
            : {}
        } // Inline styles for collapsed state
      />
      <nav>
        <button
          className={`sidenav_top ${sidebarActive === "Schools" ? "active" : ""}`}
          onClick={() => {handleClick('Schools');
          }}
        >
          <Image src={School }  alt="Acadally logo" className="hover-img1"/>
          <p>Schools</p>
        </button>
        <button
          className={`sidenav_top ${sidebarActive === "Courses" ? "active" : ""}`}
          onClick={() => {handleClick('Courses');
          }}
        >
          <Image src={Book}  alt="Acadally logo" className="hover-img2"/>
          <p>Courses</p>
        </button>
      </nav>
    </div>
  );
}
