'use client';
import '../../../../public/style/teacher.css';
import React, { useEffect, useState, useMemo } from 'react';
import Select from 'react-select';
import { FiChevronDown, FiFilter } from 'react-icons/fi';
import Image from 'next/image';
import Left from '../../../../public/images/teacher/left.svg';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import ProgressBar from 'react-bootstrap/ProgressBar';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-circular-progressbar/dist/styles.css';
import User from '../../../../public/images/teacher/User.svg';
import Loader from "../../components/teacher/Loader";
import { useTeacherClassesList } from '../../hooks/teacher/useTeacherClassesList';
import { useAllStudents } from '../../hooks/teacher/useAllStudents';
import Skeleton from '../../components/Skeleton';
import { useRouter } from "next/navigation";

const AllStudents = () => {
    const router = useRouter();
    const [isLoader, setIsLoader] = useState(false);
    const [selectedClass, setSelectedClass] = useState(null);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [selectedActivityFilter, setSelectedActivityFilter] = useState(null);

    const { classesList, loading: classesLoading, error: classesError } = useTeacherClassesList(18);
    
    // Use the custom hook for fetching students
    const classId = selectedClass?.sectionId || null;
    const courseId = selectedCourse?.courseId || selectedClass?.courseId || null;
    const activityLog = selectedActivityFilter?.value || null;
    
    const { students: studentsData, loading, error, refetch } = useAllStudents(classId, courseId, activityLog);
    
    // Debug logging
    console.log('AllStudentsList - studentsData:', studentsData);
    console.log('AllStudentsList - studentsData length:', studentsData?.length);
    console.log('AllStudentsList - loading:', loading);
    console.log('AllStudentsList - error:', error);

    // Memoize class options to prevent recalculating on every render
    const classOptions = useMemo(() => {
        return classesList?.map((classData) => ({
            value: classData.class_name,
            label: classData.class_name,
            sectionId: classData.section_id.toString(), 
            courseId: classData.course_id.toString(),
        })) || [];
    }, [classesList]);

    // Activity filter options
    const activityFilterOptions = [
        { value: '', label: 'All Students' },
        { value: 'logged_in', label: 'Logged In' },
        { value: 'not_logged_in', label: 'Not Logged In' }
    ];


    const handleClassChange = (selectedOption) => {
        setSelectedClass(selectedOption);
        // Reset course selection when class changes
        setSelectedCourse(null);
    };

    const handleCourseChange = (selectedOption) => {
        setSelectedCourse(selectedOption);
    };

    const handleActivityFilterChange = (selectedOption) => {
        setSelectedActivityFilter(selectedOption);
    };

    const customStyles = {
        control: (base) => ({
            ...base,
            border: '1px solid #6166AE',
            boxShadow: '0px 2px 5px rgba(0, 0, 0, 0.1)',
            borderRadius: '8px',
            padding: '5px',
            cursor: 'pointer',
            '&:hover': {
                borderColor: '#6166AE',
            },
        }),
        valueContainer: (base) => ({
            ...base,
            padding: '5px 15px',
        }),
        placeholder: (base) => ({
            ...base,
            color: '#949494',
            fontSize: '16px',
            overflow: "hidden",
            whiteSpace: "nowrap",
            textOverflow: "ellipsis",
        }),
        singleValue: (base) => ({
            ...base,
            color: '#3B3B3B',
            fontSize: '16px',
        }),
        dropdownIndicator: (base) => ({
            ...base,
            color: '#6166AE',
        }),
        indicatorSeparator: () => ({
            display: 'none',
        }),
        menuList: (base) => ({
            ...base,
            maxHeight: '200px',
            overflowY: 'auto',
        }),
        menu: (base) => ({
            ...base,
            zIndex: 9999,
        }),
        option: (styles, { isSelected, isFocused }) => ({
            ...styles,
            backgroundColor: isSelected
                ? '#6166AE26'
                : isFocused
                    ? 'rgba(246, 246, 246, 1)'
                    : 'white',
            color: isSelected ? '#6166AE' : '#000',
            cursor: 'pointer',
            ':hover': {
                backgroundColor: '#6166AE26',
                color: '#6166AE',
            },
        }),
    };

    const handleBackButtonClick = () => {
        setIsLoader(true);
        router.push('/teacher/dashboard');
    };

    // Handle row click
    const handleRowClick = (student_id) => {
        const classId = selectedClass?.sectionId || null;
        const courseId = selectedCourse?.courseId || selectedClass?.courseId || null;
        
        if (classId && courseId) {
            router.push(`/teacher/reports/studentdetails?class_id=${classId}&course_id=${courseId}&student_id=${student_id}`);
        } else {
            // If no specific class/course selected, go to a general student view
            router.push(`/teacher/reports/studentdetails?student_id=${student_id}`);
        }
    };

    const clearFilters = () => {
        setSelectedClass(null);
        setSelectedCourse(null);
        setSelectedActivityFilter(null);
    };

    return (
        <div className="child-page">
            <div className="class-overview-header">
                <div className="classheading">
                    <span onClick={handleBackButtonClick} style={{ cursor: 'pointer' }}>
                        <Image src={Left} alt="Back Icon" width={20} height={20} />
                    </span>
                    <h2>All Students</h2>
                </div>
                
                <div className="filters-container" style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                    <div className="filter-group">
                        <label style={{ fontSize: '12px', color: '#666', marginBottom: '5px', display: 'block' }}>
                            Class
                        </label>
                        <Select
                            instanceId="class-select"
                            value={selectedClass}
                            onChange={handleClassChange}
                            options={classOptions}
                            placeholder="All Classes"
                            styles={customStyles}
                            isSearchable={false}
                            components={{ DropdownIndicator: () => <FiChevronDown /> }}
                        />
                    </div>

                    <div className="filter-group">
                        <label style={{ fontSize: '12px', color: '#666', marginBottom: '5px', display: 'block' }}>
                            Activity Status
                        </label>
                        <Select
                            instanceId="activity-filter"
                            value={selectedActivityFilter}
                            onChange={handleActivityFilterChange}
                            options={activityFilterOptions}
                            placeholder="All Students"
                            styles={customStyles}
                            isSearchable={false}
                            components={{ DropdownIndicator: () => <FiFilter /> }}
                        />
                    </div>

                    <button 
                        onClick={clearFilters}
                        style={{
                            padding: '8px 16px',
                            backgroundColor: '#f5f5f5',
                            border: '1px solid #ddd',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontSize: '14px',
                            color: '#666'
                        }}
                    >
                        Clear Filters
                    </button>
                </div>
            </div>

            <div className="students-summary" style={{ 
                marginBottom: '20px', 
                padding: '15px', 
                backgroundColor: '#f8f9fa', 
                borderRadius: '8px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <div>
                    <h3 style={{ margin: 0, color: '#333' }}>
                        {studentsData.length} Student{studentsData.length !== 1 ? 's' : ''}
                    </h3>
                    <p style={{ margin: '5px 0 0 0', color: '#666', fontSize: '14px' }}>
                        {selectedClass ? `From ${selectedClass.label}` : 'From all classes'}
                        {selectedActivityFilter && selectedActivityFilter.value && 
                            ` • ${selectedActivityFilter.label}`
                        }
                    </p>
                </div>
            </div>

            <div className="students-table-container">
                <table className="students-table">
                    <thead>
                        <tr>
                            <th style={{ textAlign: 'left' }}>Student Name</th>
                            <th>Completion Rate (C.R.)</th>
                            <th>Proficiency</th>
                            <th>Activity Log</th>
                        </tr>
                    </thead>
                    <tbody style={{ width: '100%' }}>
                        {loading ? (
                            // Shimmer effect for loading state
                            Array(5).fill('').map((_, index) => (
                                <tr key={index} className='studentlist-skeleton'>
                                    <td className="student-name">
                                        <div className="student-info">
                                            <div className="studentlist-icon-container">
                                                <Skeleton width="30px" height="30px" borderRadius="50%" />
                                            </div>
                                            <Skeleton width="100px" height="20px" style={{ marginLeft: '10px' }} />
                                        </div>
                                    </td>
                                    <td className="concept-reach">
                                        <Skeleton width="50px" height="50px" borderRadius="50%" />
                                    </td>
                                    <td className="skelet0n15020">
                                        <Skeleton width="150px" height="20px"/>
                                    </td>
                                    <td className="skelet0n15020">
                                        <Skeleton width="150px" height="15px" />
                                    </td>
                                </tr>
                            ))
                        ) : error ? (
                            <tr>
                                <td colSpan="4" style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                                    <p>Error loading students: {error}</p>
                                    <button 
                                        onClick={() => refetch()} 
                                        style={{
                                            padding: '8px 16px',
                                            backgroundColor: '#6166AE',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '4px',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        Retry
                                    </button>
                                </td>
                            </tr>
                        ) : studentsData.length === 0 ? (
                            <tr>
                                <td colSpan="4" style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                                    <p>No students found with the current filters.</p>
                                    <button 
                                        onClick={clearFilters}
                                        style={{
                                            padding: '8px 16px',
                                            backgroundColor: '#6166AE',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '4px',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        Clear Filters
                                    </button>
                                </td>
                            </tr>
                        ) : (
                            studentsData.map((student, index) => (
                                <tr 
                                    key={index} 
                                    onClick={() => handleRowClick(student.student_id)}
                                    style={{ cursor: 'pointer', "border-bottom": "1px solid #efefef" }}
                                >
                                    <td className="student-name">
                                        <div className="student-info">
                                            <div className="studentlist-icon-container">
                                                <Image src={User} alt="Student Icon" width={30} height={30} />
                                            </div>
                                            <span className="class-name">{student.student_name}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <div className='dfjc'>
                                            <div className="circular-progress-container">
                                                <CircularProgressbar
                                                    value={student.completion != null ? (student.completion * 100) : 0}
                                                    text={student.completion != null ? `${(student.completion * 100).toFixed(0)}%` : "0%"}
                                                    styles={buildStyles({
                                                        textSize: '24px',
                                                        pathColor: '#6166AE',
                                                        textColor: '#6166AE',
                                                        trailColor: '#e0e0e0',
                                                    })}
                                                />
                                            </div>
                                        </div>
                                    </td>
                                    <td className="learning-index" style={{ width: '220px' }}>
                                        <ProgressBar style={{ height: '18px', borderRadius: '2px' }}>
                                            <ProgressBar now={student.proficiency_level?.master * 100} style={{ backgroundColor: '#24AD60' }} label={<span style={{ fontSize: '7px', fontWeight: '700' }}>{Math.floor(student.proficiency_level?.master * 100)}%</span>} />
                                            <ProgressBar now={student.proficiency_level?.proficiency * 100} style={{ backgroundColor: '#9DCA45' }} label={<span style={{ fontSize: '7px', fontWeight: '700' }}>{Math.floor(student.proficiency_level?.proficiency * 100)}%</span>} />
                                            <ProgressBar now={student.proficiency_level?.developing * 100} style={{ backgroundColor: '#FFCA28' }} label={<span style={{ fontSize: '7px', fontWeight: '700' }}>{Math.floor(student.proficiency_level?.developing * 100)}%</span>} />
                                            <ProgressBar now={student.proficiency_level?.critical * 100} style={{ backgroundColor: '#FD6845' }} label={<span style={{ fontSize: '7px', fontWeight: '700' }}>{Math.floor(student.proficiency_level?.critical * 100)}%</span>} />
                                        </ProgressBar>
                                    </td>
                                    <td className="class-students">
                                        {student.activity_log ? 
                                            student.activity_log.charAt(0).toUpperCase() + student.activity_log.slice(1) : 
                                            'Not logged in'
                                        }
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
            {isLoader ? <Loader /> : ""}
        </div>
    );
};

export default AllStudents;
