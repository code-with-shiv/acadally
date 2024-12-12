'use client';
import React, { useState } from 'react';
import Sidebar from '../../components/studentcomponent/Sidebar';
import '../../../../public/style/student.css';
import AchievementsPage from '../../components/studentcomponent/AchievementsPage';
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
      url: `studentapis/badge_type?student_id=1&type_of_badge=rockstar`,
    },
    [] // Empty dependency array to fetch once on component mount
  );

console.log(subjectData);

  return (
    <div className="student_container">
      <Sidebar isCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar} />
      <div className={`main-right-container ${isSidebarCollapsed ? 'collapsed' : ''}`}>
        <AchievementsPage subjectData={subjectData}/>
      </div>
    </div>
    // <Quiz/>
  );
}

