'use client';
import '../../../../public/style/teacher.css';
import React, { useState, useEffect, useRef } from "react";
import Link from 'next/link';
import Image from 'next/image';
import { FiLogOut } from "react-icons/fi";
import Help from '../../../../public/images/teacher/Help.svg';
import NotificationIcon from '../../../../public/images/teacher/Bell.svg';
import UserProfilePicture from '../../../../public/images/teacher/Placeholder.svg';
import SearchIcon from '../../../../public/images/teacher/Search.svg';
import { FaChevronDown } from "react-icons/fa";
import { useTeacher } from '../../context/TeacherContext';
// import {useTeacherDetails} from "../../hooks/teacher/useTeacherDetails";
import Skeleton from '../../components/Skeleton';
import { usePathname, useRouter } from 'next/navigation';


const Header = ({ toggleSidebar }) => {
  const router = useRouter();
  const pathname = usePathname();
  const pathSegments = pathname.split('/');
  const currentPage = pathSegments[pathSegments.length - 1];
  // console.log('currentPage',currentPage);
  const { teacherData } = useTeacher();


  const [dropdownOpen, setDropdownOpen] = useState(false);
  // Ref to detect clicks outside the dropdown
  const dropdownRef = useRef(null);
  // const handleDropdownToggle = () => {
  //   setDropdownOpen((prevState) => !prevState);
  // };

  const handleDropdownToggle = (event) => {
    event.stopPropagation();
    setDropdownOpen((prevState) => !prevState);
  };
  

  const handleLogout = () => {
    // Implement your logout logic here
    localStorage.clear();
    router.push("/login");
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
        document.addEventListener("mousedown", handleClickOutside);
      }
      // Clean up the event listener
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, [dropdownOpen]);

  return (
    <div className="header">
      {/* {currentPage === "dashboard" ? (
        <div className="header-title-section">
          <h2 className="header-title">Dashboard</h2>
          <p className="subheading">Welcome back to AcadAlly</p>
        </div>
      ) : (
        <div className="header-title-placeholder"></div>
      )} */}



{currentPage === "dashboard" ? (
  <div className="header-title-section">
    <h2 className="header-title">Dashboard</h2>
    <p className="subheading">Welcome back to AcadAlly</p>
  </div>
) : currentPage === "class_overview" ? (
  <div className="header-title-section">
    <h2 className="header-title">Class Overview</h2>
    <p className="subheading">Manage Your Classes</p>
  </div>
) : currentPage === "reports" ? (
  <div className="header-title-section">
    <h2 className="header-title">Reports</h2>
    <p className="subheading">Track the progress of your classes</p>
  </div>
) :  currentPage === "todo" ? (
  <div className="header-title-section">
    <h2 className="header-title">To-Do Task</h2>
    <p className="subheading">Stay on track with your tasks</p>
  </div>
) :(
  <div className="header-title-placeholder"></div>
)}





      {/* <div className="search-bar">
        <div className="search-input-container">
          <Image src={SearchIcon} alt="Search Icon" className="search-icon" />
          <input
            type="text"
            placeholder="Search for class, chapter, reports and more."
            className="search-input"
          />
        </div>
      </div> */}

      <div className="header-right-section">
        <Link href="/teacher/feedback" className="notification-icon">
          <Image src={Help} alt="Help" />
        </Link>

        {/* <Link href="#" className="notification-icon">
          <Image src={NotificationIcon} alt="Notifications" />
        </Link> */}

        <div className="user-profile" ref={dropdownRef} onClick={handleDropdownToggle}>
          {teacherData ? (
            <>
              <Image
                src={teacherData.teacher_dp || UserProfilePicture}
                alt="User Profile"
                className="profile-picture"
                width={40}
                height={40}
              />
              <div className="user-info">
                {/* <p className="user-name">{teacherData.teacher_name}</p> */}
                <p className="user-name">{teacherData.teacher_name.charAt(0).toUpperCase() + teacherData.teacher_name.slice(1)}</p>
                <p className="user-email">{teacherData.teacher_email}</p>
              </div>
              <div style={{ position: 'relative' }}>
                <FaChevronDown
                  style={{ cursor: "pointer", marginLeft: "5px" }}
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

            </>
          ) : (
            <>
              <Skeleton width="40px" height="40px" borderRadius="10%" />
              <div className="user-info" style={{ marginLeft: '5px' }}>
                <Skeleton width="80px" height="20px" />
                <Skeleton width="125px" height="15px" style={{ marginTop: '5px' }} />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;