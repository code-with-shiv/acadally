'use client';
import '../../../../public/style/teacher.css';
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import AcadAllyLogo from '../../../../public/images/teacher/AcadAllyLogo.svg';
import Speed from '../../../../public/images/teacher/SpeedHover.svg';
import Assessment from '../../../../public/images/teacher/Assessment.svg';
import DataAnalytics from '../../../../public/images/teacher/DataAnalytics.svg';
import BookOpen from '../../../../public/images/teacher/BookOpen.svg';
import Todo from '../../../../public/images/teacher/Todo.svg';
import Revision from '../../../../public/images/teacher/Revision.svg';
import ResourceLibraury from '../../../../public/images/teacher/resourceLibraury.svg';
import QuestionBank from '../../../../public/images/teacher/QuestionBank.svg';
import Ellipse from '../../../../public/images/teacher/Ellipse.svg';
import Studentlogins from '../../../../public/images/teacher/Studentlogins.svg';
import { useTeacher } from '../../context/TeacherContext';
import Skeleton from '../../components/Skeleton';
import { useRouter, usePathname } from "next/navigation";
import Loader from "../../components/teacher/Loader";

const Sidebar = ({ isOpen, toggleSidebar }) => {
    const API_BASE_URL = process.env.NEXT_PUBLIC_LEAP_API_URL;
    const router = useRouter();
    const pathname = usePathname();
    const [isLoader, setIsLoader] = useState(false);
    const { teacherData } = useTeacher();
    const isNavigating = useRef(false);
    const navigationTimeout = useRef(null);

    // Reset loader when pathname changes
    useEffect(() => {
        setIsLoader(false);
        isNavigating.current = false;
        
        // Clear any pending navigation timeout
        if (navigationTimeout.current) {
            clearTimeout(navigationTimeout.current);
            navigationTimeout.current = null;
        }
    }, [pathname]);

    // Cleanup on component unmount
    useEffect(() => {
        return () => {
            if (navigationTimeout.current) {
                clearTimeout(navigationTimeout.current);
            }
        };
    }, []);

    // Navigation map for cleaner code
    const navigationMap = {
        'dashboard': '/teacher/dashboard',
        'classOverview': '/teacher/class_overview',
        'reports': '/teacher/reports',
        'allStudents': '/teacher/all_student_login',
        'lesson_plans': '/teacher/lesson_plans',
        'todo': '/teacher/todo',
        'revision': '/teacher/revision',
        'resourcelibrary': '/teacher/resource_library',
         'question': '/teacher/question_bank'
    };

    const handleLinkClick = (link) => {
        // Prevent multiple rapid clicks
        if (isNavigating.current) {
            return;
        }
        
        const path = navigationMap[link];
        if (!path) return;

        // Check if user is in Generate Revision page with in-progress steps
        const isGenerateRevisionInProgress = sessionStorage.getItem('generateRevisionInProgress') === 'true';
        const currentStep = sessionStorage.getItem('generateRevisionStep');
        
        if (isGenerateRevisionInProgress && (currentStep === '4' || currentStep === '5' || currentStep === '6')) {
            // Dispatch custom event to show confirmation popup in GenerateRevision component
            const event = new CustomEvent('requestNavigation', {
                detail: { path }
            });
            window.dispatchEvent(event);
            return;
        }

        // Normal navigation
        isNavigating.current = true;
        setIsLoader(true);
        
        try {
            if (path) {
                router.push(path);
                
                // Set a timeout to reset the navigation state if navigation doesn't complete
                navigationTimeout.current = setTimeout(() => {
                    isNavigating.current = false;
                    setIsLoader(false);
                }, 5000); // 5 second timeout as a fallback
            }
        } catch (error) {
            console.error('Navigation error:', error);
            isNavigating.current = false;
            setIsLoader(false);
        }
    };

    return (
        <div className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
            <div className="sidebar-header">
                <div className="school-logo-container">
                    {teacherData?.school_logo ? (
                        <Image
                            src={teacherData.school_logo}
                            width={200}
                            height={50}
                            alt="School Logo"
                            className='w-50 h-10 object-contain'
                        />
                    ) : (
                        <Skeleton width="200px" height="50px" />
                    )}
                </div>

                <div className="sidebar-header-toptxt">
                    <span>Powered By</span>
                    <span className="logo">
                        <Image 
                            src={AcadAllyLogo} 
                            alt="AcadAlly Logo" 
                            width={120} 
                            height={30} 
                        />
                    </span>
                </div>
            </div>

            {/* Sidebar Content */}
            <div className="sidebar-content">
                <button 
                    onClick={() => handleLinkClick('dashboard')} 
                    className={`tch-navink ${pathname.startsWith('/teacher/dashboard') ? 'tch-active' : ''}`}
                    disabled={isNavigating.current}
                >
                    <Image src={Speed} alt="Dashboard" className="hover-image1" width={24} height={24} />
                    <span>Dashboard</span>
                </button>
                <button 
                    onClick={() => handleLinkClick('classOverview')} 
                    className={`tch-navink ${pathname.includes('/teacher/class_overview') || pathname.includes('/teacher/chapter_details') ? 'tch-active' : ''}`}
                    disabled={isNavigating.current}
                >
                    <Image src={Assessment} alt="Class Overview" className="hover-image2" width={24} height={24} />
                    <span>Class Overview</span>
                </button>
                <button 
                    onClick={() => handleLinkClick('reports')} 
                    className={`tch-navink ${pathname.startsWith('/teacher/reports') ? 'tch-active' : ''}`}
                    disabled={isNavigating.current}
                >
                    <Image src={DataAnalytics} alt="Reports" className="hover-image3" width={24} height={24} />
                    <span>Reports</span>
                </button>
                <button 
                    onClick={() => handleLinkClick('allStudents')} 
                    className={`tch-navink ${pathname.startsWith('/teacher/all_student_login') ? 'tch-active' : ''}`}
                    disabled={isNavigating.current}
                >
                    <Image src={Studentlogins} alt="All Students" className="hover-image9" width={24} height={24} />
                    <span>Student Logins</span>
                </button>
                <button 
                    onClick={() => handleLinkClick('todo')} 
                    className={`tch-navink ${pathname.startsWith('/teacher/todo') ? 'tch-active' : ''}`}
                    disabled={isNavigating.current}
                >
                    <Image src={Todo} alt="todo" className="hover-image5" width={24} height={24} />
                    <span>To-Do Task</span>
                </button>
                <button 
                    onClick={() => handleLinkClick('revision')} 
                    className={`tch-navink ${pathname.startsWith('/teacher/revision') || pathname.includes('/revisionquestion') || pathname.includes('/revision_report') || pathname.includes('/generate-revision') ? 'tch-active' : ''}`}
                    disabled={isNavigating.current}
                >
                    <Image src={Revision} alt="revision" className="hover-image6" width={24} height={24} />
                    <span>Revision</span>
                </button>
                <button 
                    onClick={() => handleLinkClick('resourcelibrary')} 
                    className={`tch-navink ${pathname.startsWith('/teacher/resource_library') ? 'tch-active' : ''}`}
                    disabled={isNavigating.current}
                >
                    <Image src={ResourceLibraury} alt="resource library" className="hover-image8" width={24} height={24} />
                    <span>Resource Library</span>
                </button>

                {API_BASE_URL && API_BASE_URL.includes("demo") && (
                    <button
                        onClick={() => handleLinkClick('question')}
                        className={`tch-navink ${pathname.startsWith('/teacher/question_bank') ? 'tch-active' : ''}`}
                        disabled={isNavigating.current}
                    >
                        <Image src={QuestionBank} alt="QuestionBank" className="hover-image7" width={24} height={24} />
                        <span>Sample Questions</span>
                    </button>
                )}
            </div>
                
            {/* Toggle Button */}
            <button className="toggle-sidebar" onClick={toggleSidebar}>
                <Image src={Ellipse} alt="Expand Sidebar" className="toggle-icon" width={40} height={40} />
            </button>

            {isLoader && <Loader />}
        </div> 
    );
};

export default Sidebar;
