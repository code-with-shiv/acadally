"use client";
import React, { useState } from "react";
import Image from "next/image";
import left from "../../../../public/images/studentimg/left.svg";
import { useRouter } from "next/navigation";
import Loader from "./Loader";

const ResourceLibrary = () => {
  const router = useRouter();

  const [isLoader, setIsLoader] = useState(false);
  const [activeTab, setActiveTab] = useState("teacher");

  const handleGoBack = () => {
    if (router && typeof router.back === "function") router.back();
  };

  return (
    <div className="revisionZone">
      <div className="profile-back-arrow">
        <span style={{ cursor: "pointer" }} onClick={handleGoBack}>
          <Image src={left} alt="Back Icon" />
        </span>
        <h4>Revision Zone</h4>
      </div>

        <div className="revision-main-container">
            <div className="revision-header">
            <div className="revision-tabs">
                <button
                className={`revision-tab ${activeTab === "teacher" ? "active" : ""}`}
                >
                Math
                </button>
                <button
                className={`revision-tab ${activeTab === "revision" ? "active" : ""}`}
                >
                Science
                </button>
            </div>

            <button className="revision-create-btn">Create New Revision Test</button>
            </div>

            <div className="revision-tests-container">

            

            </div>





            {isLoader && <Loader />}
        </div>
    </div>
  );
};

export default ResourceLibrary;
 
