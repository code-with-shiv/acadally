'use client';
import React, { useState } from 'react';
import Sidebar from '../../components/studentcomponent/Sidebar';
import '../../../../public/style/student.css';
import ProgressRight from '../../components/studentcomponent/ProgressRight';
import AssignedChapter from '../../components/studentcomponent/AssignedChapter';
import BoosterRemedial from '../../components/studentcomponent/BoosterRemedial';

import BoosterTestEnvironment from '../../components/studentcomponent/BoosterTestEnvironment';



export default function AssignedChpt() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Function to toggle the sidebar
  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <div >
       
      {/* <Sidebar isCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar} /> */}
        {/* <AssignedChapter/>
        <ProgressRight/> */}
        <BoosterRemedial/>

        {/* <BoosterTestEnvironment/> */}
        
    </div>
  );
}
