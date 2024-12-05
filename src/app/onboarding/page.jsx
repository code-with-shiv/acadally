"use client";
import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import SchoolTable from "../components/SchoolTable";
import Sidebar from "../components/Sidebar";
import { useFetchSchoolData } from "../hooks/apiCall.js";

function Onboarding() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const [reqValue, setReqValue] = useState(0);
  const [isLoader,setIsLoader] = useState(false);
  const [sidebarActive, setSidebarActive] = useState("Schools");
  let formattedData = [];
  const { schoolDatas, loading, error } = useFetchSchoolData(reqValue);
  console.log('loading',loading);
  // setIsLoader(loading);
  useEffect(() => {
    setIsLoader(loading);
  }, [loading]);

  if (schoolDatas.status == 200 && schoolDatas.data.status_code == 200) {
    console.log('schoolDatas',schoolDatas);
    const formatDate = (dateString) => {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      });
    };
    formattedData = schoolDatas.data.data.map((item) => ({
      id: item.public_id,
      name: item.school_name,
      school_shortcode: item.school_shortcode,
      school_board: item.school_board,
      classroom: item.sections
        .map((section) => section.section_name)
        .join(", "),
      students: item.total_students,
      teachers: item.total_teachers,
      date: formatDate(item.session_start),
    }));
  }
  // Handle screen width change
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 925) {
        setIsSmallScreen(true);
        setIsCollapsed(true);
      } else {
        setIsSmallScreen(false);
        setIsCollapsed(false);
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => {
    if (!isSmallScreen) {
      setIsCollapsed(!isCollapsed);
    }
  };

  return (
    <div className="container" sidebarActive={sidebarActive}>
      <Sidebar isCollapsed={isCollapsed} sidebarActive={sidebarActive}/>
      <div className={`main-content ${isCollapsed ? "expanded" : ""}`}>
        <Header toggleSidebar={toggleSidebar} />
        <main>
          <SchoolTable schools={formattedData} setReqValue={setReqValue} isLoader={isLoader} setIsLoader={setIsLoader} />
        </main>
      </div>
    </div>
  );
}

export default Onboarding;
