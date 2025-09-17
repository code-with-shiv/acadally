"use client";
import React, { useState, useEffect } from "react";
import Header from "../../components/Header";
import ReportHistory from "../../components/ReportHistory";
import Sidebar from "../../components/Sidebar";
import "../../../../public/style/onboarding.css";

export default function ReportHistoryPage() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const [sidebarActive, setSidebarActive] = useState("Report History");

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
    <div className="container" style={{margin: "20px"}}>
      <Sidebar isCollapsed={isCollapsed} sidebarActive={sidebarActive} />
      <div className={`main-content ${isCollapsed ? "expanded" : ""}`}>
        <Header toggleSidebar={toggleSidebar} />
        <main>
          <ReportHistory />
        </main>
      </div>
    </div>
  );
}


