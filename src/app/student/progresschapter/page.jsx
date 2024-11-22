'use client';
import React, { useState } from 'react';
import Sidebar from '../../components/studentcomponent/Sidebar';
import '../../../../public/style/student.css';
import ProgressChapter from '../../components/studentcomponent/ProgressChapter';
import ProgressRight from '../../components/studentcomponent/ProgressRight';

export default function ProgressChpt() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Function to toggle the sidebar
  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <div className="student_container">
       
      {/* <Sidebar isCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar} /> */}
      <div className={`main-right-container ${isSidebarCollapsed ? 'collapsed' : ''}`}>
      
        {/* <ProgressChapter/>

        <ProgressRight/> */}
      </div>
    </div>
  );
}
