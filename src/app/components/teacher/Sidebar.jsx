'use client';
import '../../../../public/style/teacher.css';
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

// Import your images
import SchoolLogo from '../../../../public/images/teacher/SchoolLogo.svg';
import ShortSchoolLogo from '../../../../public/images/teacher/ShortLogo.svg';
import AcadAllyLogo from '../../../../public/images/teacher/AcadAllyLogo.svg';
import Speed from '../../../../public/images/teacher/SpeedHover.svg';
import Assessment from '../../../../public/images/teacher/Assessment.svg';
import DataAnalytics from '../../../../public/images/teacher/DataAnalytics.svg';
import BookOpen from '../../../../public/images/teacher/BookOpen.svg';
import Todo from '../../../../public/images/teacher/Todo.svg';
import Ellipse from '../../../../public/images/teacher/Ellipse.svg';
import { useTeacher } from '../../context/TeacherContext';
// import {useTeacherDetails} from "../../hooks/teacher/useTeacherDetails";
import Skeleton from '../../components/Skeleton';
import { useRouter, usePathname } from "next/navigation";

const Sidebar = ({ isOpen, toggleSidebar }) => {
    const router = useRouter();
    const pathname = usePathname();
    const pathSegments = pathname.split('/');
    const currentPage = pathSegments[pathSegments.length - 1];

    const [activeLink, setActiveLink] = useState("dashboard");
    const { teacherData } = useTeacher();

    const handleLinkClick = (link) => {
        setActiveLink(link);
        // handle if statement
        if (link === 'dashboard') {
            // console.log('dashboard');
            router.push('/teacher/');
        } else if (link === 'classOverview') {
            router.push('/teacher/class_overview');
        } else if (link === 'reports') {
            router.push('/teacher/reports');
        } else if (link === 'lesson_plans') {
            router.push('/teacher/lesson_plans');
        }
    };
    // console.log('teacherData', teacherData);

    return (
        <div className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
            {/* Sidebar Header */}
            <div className="sidebar-header">
                <div className="school-logo-container">

                    {teacherData?.school_logo ? (
                        <Image
                            src={teacherData.school_logo}
                            width="200"
                            height="50"
                            alt="School Logo"
                            style={{ objectFit: 'contain' }}
                        />
                    ) : (
                        <Skeleton width="200px" height="50px" />
                    )}

                </div>

                <div className="sidebar-header-toptxt">
                    <span>Powered By</span>
                    <span className="logo"><Image src={AcadAllyLogo} alt="AcadAlly Logo" /></span>
                </div>
            </div>

            {/* Sidebar Content */}
            <div className="sidebar-content">
                <Link href="/teacher/dashboard" className={`tch-navink ${currentPage === 'dashboard' ? 'tch-active' : ''}`}>
                    <Image src={Speed} alt="Dashboard" className="hover-image1" />
                    <span>Dashboard</span>
                </Link>

                <Link href="/teacher/class_overview" className={`tch-navink ${currentPage === 'class_overview' ? 'tch-active' : ''}`}>
                    <Image src={Assessment} alt="Class Overview" className="hover-image2" />
                    <span>Class Overview</span>
                </Link>

                <Link href="/teacher/reports" className={`tch-navink ${currentPage === 'reports' ? 'tch-active' : ''}`}>
                    <Image src={DataAnalytics} alt="Reports" className="hover-image3" />
                    <span>Reports</span>
                </Link>
                {/* <Link href="/teacher/lesson_plans" className={`tch-navink ${currentPage === 'lesson_plans' ? 'tch-active' : ''}`}>
                    <Image src={BookOpen} alt="Lesson Plans" className="hover-image4" />
                    <span>Lesson Plans</span>
                </Link> */}
                <Link href="/teacher/todo" className={`tch-navink ${currentPage === 'todo' ? 'tch-active' : ''}`}>
                    <Image src={Todo} alt="todo" className="hover-image5" />
                    <span>To-Do Task</span>
                </Link>
            </div>

            {/* Toggle Button */}
            <button className="toggle-sidebar" onClick={toggleSidebar}>
                <Image src={Ellipse} alt="Expand Sidebar" className="toggle-icon" width={40} height={40} />
            </button>

        </div>
    );
};

export default Sidebar;
