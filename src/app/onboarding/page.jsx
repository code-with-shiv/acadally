'use client'
import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import SchoolTable from '../components/SchoolTable';
import Sidebar from '../components/Sidebar';
import '../../../public/style/onboarding.css';
import axios from 'axios';


function Onboarding() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [schoolData, setSchoolData] = useState([]); 
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  // const toggleSidebar = () => {
  //   setIsCollapsed(!isCollapsed);
  // };
   // Handle screen width change
   useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 925) {
        setIsSmallScreen(true); // Automatically collapse sidebar for small screens
        setIsCollapsed(true); // Collapse sidebar
      } else {
        setIsSmallScreen(false); // Enable normal functionality above 925px
        setIsCollapsed(false); // Default to expanded sidebar for large screens
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

   // Toggle sidebar on button click (but only if not on small screen)
   const toggleSidebar = () => {
    if (!isSmallScreen) {
      setIsCollapsed(!isCollapsed);
    }
  };

  const OnboardingApiUrl = process.env.NEXT_PUBLIC_ONBOARDING_API_URL;
  console.log(OnboardingApiUrl);

  useEffect(() => {

      let apiUrl;
        apiUrl =`${OnboardingApiUrl}schools/`;
        // apiUrl = '/api/onboarding/schools/';  // Use proxy path
        console.log('API URL:', apiUrl);

        console.log('API CALL',apiUrl);
      const apiCall = async () => {
        try {
          const response = await axios.get(apiUrl, {
            headers: {
              "Content-Type": "application/json",
            },
          });
          if (response.status === 200) {
            // && response.data.status_code
            console.log(response.data);
            console.log(response.data.data);


            const formatDate = (dateString) => {
              const date = new Date(dateString);
            
              // Options for formatting: day as 2-digit, month as long (full name), and year as numeric
              const options = { day: '2-digit', month: 'long', year: 'numeric' };
            
              return date.toLocaleDateString('en-GB', options); // 'en-GB' for day-month-year format
            };
            
            // Example usage:
            // const formattedDate = formatDate('2024-09-01');

            
            setSchoolData(response.data.data.map(item => ({
                id: item.public_id,
                name: item.school_name,
                // school_shortcode: item.school_shortcode,
                classroom:item.sections.join(','),
                students:item.total_students,
                teachers:item.total_teachers,
                date: formatDate(item.session_start),
              })));
          }
        } catch (error) {
          console.error("Error:", error);
        } finally {
        }
      };

      apiCall();
  }, []);

  return (
    <div  className='container'>
      <Sidebar isCollapsed={isCollapsed} />
      <div className={`main-content ${isCollapsed ? 'expanded' : ''}`}>
        <Header toggleSidebar={toggleSidebar} />
        <main>
          <SchoolTable schools={schoolData} />
        </main>
      </div>
    </div>
  );
}

export default Onboarding