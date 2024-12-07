// 'use client'
// import Image from 'next/image';
// import menu from '../../../public/images/openmenu.svg';
// import bell from '../../../public/images/bell.svg';
// import avtar from '../../../public/images/avatar.png';
// import { FaChevronDown } from "react-icons/fa";
// import '../../../public/style/onboarding.css';
// export default function Header({ toggleSidebar }) {
//   return (
//     <header className="header">
//       <div className='header_left'>
//         <Image src={menu} alt="Menu Bar" className="menu" onClick={toggleSidebar}  style={{cursor:"pointer"}}/>
//         <p>Welcome to AcadAlly</p>
//       </div>
//       <div className="user-info">
//         {/* <Image src={bell} alt="Bell" className="bell_logo" /> */}
//         <Image src={avtar} alt="User Avatar" className="user-avatar" />
//         <p>John Doe</p>
//         <FaChevronDown />
//       </div>
//     </header>
//   );
// }











'use client';
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import menu from '../../../public/images/openmenu.svg';
import avtar from '../../../public/images/avatar.png';
import { FiLogOut } from "react-icons/fi";
import { FaChevronDown } from "react-icons/fa";
import '../../../public/style/onboarding.css';
// import { useEffect, useState } from 'react';
import axiosInstance from '../auth';
import { useRouter } from 'next/navigation';

export default function Header({ toggleSidebar }) {

  const [username,setUsername]= useState('');
  const [profileUrl,setProfileUrl]= useState(avtar);
  const router = useRouter();

  const fetchAdminDetails = async () => {
    try {
      const response = await axiosInstance.get(`onboarding/admin_details/`, {
        headers: {
          'Content-Type': 'application/json',
          // Authorization: `Bearer ${localStorage.getItem('token')}`, // Replace with your token retrieval logic
        },
      });

      if(response.status == 200 ){

        setProfileUrl(response.data.data.admin_dp);
        setUsername(response.data.data.admin_name);

      }
      console.log('Admin Details:', response);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch admin details:', error);
    }
  };
  
  // Call the function where needed
  useEffect(() => {
    fetchAdminDetails();
  }, []);
  

  // State to manage dropdown visibility
  const [dropdownOpen, setDropdownOpen] = useState(false);
  // Ref to detect clicks outside the dropdown
  const dropdownRef = useRef(null);
  // Toggle dropdown visibility
  const handleDropdownToggle = () => {
    setDropdownOpen(prevState => !prevState);
  };
  // Handle logout action
  const handleLogout = () => {
    // Implement your logout logic here
    console.log('User logged out');
    localStorage.clear();
    router.push("/adminlogin");

    // For example, redirect to login page or clear authentication tokens
  };
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    // Add event listener when dropdown is open
    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    // Clean up the event listener
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownOpen]);

  return (
    <header className="header">
      <div className='header_left'>
        <Image
          src={menu}
          alt="Menu Bar"
          className="menu"
          onClick={toggleSidebar}
          style={{ cursor: "pointer" }}
        />
        <p>Welcome to AcadAlly</p>
      </div>
      {/* <div className="user-info">
        <Image src={profileUrl} alt="User Avatar" width={100} height={100} className="user-avatar" />
        <p>{username}</p>
        <FaChevronDown />
      </div> */}

<div className="user-info" ref={dropdownRef}>
        {/* <Image src={bell} alt="Bell" className="bell_logo" /> */}
        <Image src={profileUrl} alt="User Avatar" width={100} height={100} className="user-avatar" />
        <p>{username}</p>
        <FaChevronDown
          onClick={handleDropdownToggle}
          style={{ cursor: 'pointer' , marginLeft:'10px' }}
        />
        {dropdownOpen && (
          <div className="log-dropdown">
            <button onClick={handleLogout} className="log-dropdown-item">
            <FiLogOut />
              LOG OUT
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
