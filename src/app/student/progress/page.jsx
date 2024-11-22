'use client';
import React, { useState } from 'react';
import Sidebar from '../../components/studentcomponent/Sidebar';
import '../../../../public/style/student.css';
import Progress from '../../components/studentcomponent/Progress';
import RightSection from '../../components/studentcomponent/RightSection';

export default function StudentWeb() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Function to toggle the sidebar
  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <div className="student_container">
       
      {/* <Sidebar isCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar} /> */}
      <div className={`main-right-container ${isSidebarCollapsed ? 'collapsed' : ''}`}>
{/*       
        <Progress/>
        <RightSection/> */}
      </div>
    </div>
  );
}
