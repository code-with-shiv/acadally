'use client';
import '../../../../public/style/teacher.css';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import AcadAllyLogo from '../../../../public/images/teacher/AcadAllyLogo.svg';
import Speed from '../../../../public/images/teacher/SpeedHover.svg';
import Assessment from '../../../../public/images/teacher/Assessment.svg';
import DataAnalytics from '../../../../public/images/teacher/DataAnalytics.svg';
import BookOpen from '../../../../public/images/teacher/BookOpen.svg';
import Todo from '../../../../public/images/teacher/Todo.svg';
import Ellipse from '../../../../public/images/teacher/Ellipse.svg';
import { useTeacher } from '../../context/TeacherContext';
import Skeleton from '../../components/Skeleton';
import { useRouter, usePathname } from "next/navigation";
import Loader from "../../components/teacher/Loader";

const Sidebar = ({ isOpen, toggleSidebar }) => {
    const router = useRouter();
    const pathname = usePathname();
    const pathSegments = pathname.split('/');
    const currentPage = pathSegments[pathSegments.length - 1];
    const [isLoader, setIsLoader] = useState(false);
    const [activeLink, setActiveLink] = useState("dashboard");
    const { teacherData } = useTeacher();

    useEffect(() => {
        setIsLoader(false);
    }, [pathname]);


    const handleLinkClick = (link) => {
        setActiveLink(link);
        setIsLoader(true); 
        if (link === 'dashboard') {
            router.push('/teacher/dashboard');
        } else if (link === 'classOverview') {
            router.push('/teacher/class_overview');
        } else if (link === 'reports') {
            router.push('/teacher/reports');
        } else if (link === 'lesson_plans') {
            router.push('/teacher/lesson_plans');
        }else if (link === 'todo') {
            router.push('/teacher/todo');
        }
    };
    return (
        <div className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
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
                <button onClick={() => handleLinkClick('dashboard')} className={`tch-navink ${pathname.startsWith('/teacher/dashboard') ? 'tch-active' : ''}`}>
                    <Image src={Speed} alt="Dashboard" className="hover-image1" />
                    <span>Dashboard</span>
                </button>
                <button onClick={() => handleLinkClick('classOverview')} className={`tch-navink ${pathname.includes('/teacher/class_overview') || pathname.includes('/teacher/chapter_details') ? 'tch-active' : ''}`}>
                    <Image src={Assessment} alt="Class Overview" className="hover-image2" />
                    <span>Class Overview</span>
                </button>
                <button onClick={() => handleLinkClick('reports')} className={`tch-navink ${pathname.startsWith('/teacher/reports') ? 'tch-active' : ''}`}>
                    <Image src={DataAnalytics} alt="Reports" className="hover-image3" />
                    <span>Reports</span>
                </button>
                {/* <button onClick={() => handleLinkClick('lesson_plans')} className={`tch-navink ${pathname.startsWith('/teacher/lesson_plans') ? 'tch-active' : ''}`}>
                    <Image src={BookOpen} alt="Lesson Plans" className="hover-image4" />
                    <span>Lesson Plans</span>
                </button> */}
                <button onClick={() => handleLinkClick('todo')} className={`tch-navink ${pathname.startsWith('/teacher/todo') ? 'tch-active' : ''}`}>
                    <Image src={Todo} alt="todo" className="hover-image5" />
                    <span>To-Do Task</span>
                </button>
            </div>

            {/* Toggle Button */}
            <button className="toggle-sidebar" onClick={toggleSidebar}>
                <Image src={Ellipse} alt="Expand Sidebar" className="toggle-icon" width={40} height={40} />
            </button>

            {isLoader ? <Loader /> : ""}
        </div> 
    );
};

export default Sidebar;
