'use client';
import React, { useState } from 'react';
import Sidebar from '../../components/studentcomponent/Sidebar';
import '../../../../public/style/student.css';
import ProfilePage from '../../components/studentcomponent/ProfilePage';
import useApi from '../../hooks/studentApiCall';
// import AchievementsPage from '../component/studentcomponent/AchievementsPage';
export default function StudentWeb() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  // Function to toggle the sidebar
  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const {
    data: subjectData,
    loading: subjectLoading,
    error: subjectError,
  } = useApi(
    {
      url: `studentapis/badge_profile?student_id=2`,
    },
    [] // Empty dependency array to fetch once on component mount
  );

console.log(subjectData);

  return (
    <div className="student_container">
      <Sidebar isCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar} />
      <div className={`main-right-container ${isSidebarCollapsed ? 'collapsed' : ''}`}>
        <ProfilePage subjectData={subjectData}/>
      </div>
    </div>
    // <Quiz/>
  );
}

