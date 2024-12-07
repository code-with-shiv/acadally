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
export default function Header({ toggleSidebar }) {

  const [username,setUsername]= useState('');
  const [profileUrl,setProfileUrl]= useState(avtar);
  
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
      <div className="user-info">
        {/* <Image src={bell} alt="Bell" className="bell_logo" /> */}
        <Image src={profileUrl} alt="User Avatar" width={100} height={100} className="user-avatar" />
        <p>{username}</p>
        <FaChevronDown />
      </div>
    </header>
  );
}
