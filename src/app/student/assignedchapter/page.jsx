'use client';
import React, { useState } from 'react';
import Sidebar from '../../components/studentcomponent/Sidebar';
import '../../../../public/style/student.css';
import BoosterTestEnvironment from '../../components/studentcomponent/BoosterTestEnvironment';

export default function AssignedChpt() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Function to toggle the sidebar
  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <div >
        <BoosterTestEnvironment/>
        
    </div>
  );
}
