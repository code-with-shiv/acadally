'use client';
import React, { useState } from 'react';
import Sidebar from '../../components/studentcomponent/Sidebar';
import '../../../../public/style/student.css';
import ProgressRight from '../../components/studentcomponent/ProgressRight';
import AssignedChapter from '../../components/studentcomponent/AssignedChapter';

export default function AssignedChpt() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Function to toggle the sidebar
  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <div className="student_container">
       
      {/* <Sidebar isCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar} /> */}
      <div className={`main-right-container ${isSidebarCollapsed ? 'collapsed' : ''}`}>
        {/* <AssignedChapter/>
        <ProgressRight/> */}
      </div>
    </div>
  );
}
