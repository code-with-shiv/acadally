'use client';
import '../../../../public/style/teacher.css';
import React, { useEffect, useState, useMemo } from 'react';
import Select from 'react-select';
import { FiChevronDown , FiSearch} from 'react-icons/fi';
import Image from 'next/image';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import ProgressBar from 'react-bootstrap/ProgressBar';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-circular-progressbar/dist/styles.css';
import User from '../../../../public/images/teacher/User.svg';
import Loader from "./Loader";
import { useTeacherClassesList } from '../../hooks/teacher/useTeacherClassesList';
import { useAllStudents } from '../../hooks/teacher/useAllStudents';
import Skeleton from '../Skeleton';
import { useRouter } from "next/navigation";
import PasswordPopup from './modals/PasswordPopup';
import { restoreStudentPassword, exportStudents } from '../../api/teacherAPI';

const AllStudents = () => {
    const router = useRouter();
    const [isLoader, setIsLoader] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedClass, setSelectedClass] = useState({ value: '', label: 'All Classes'  });
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [selectedActivityFilter, setSelectedActivityFilter] = useState({  value: '', label: 'All Students' });
    // Password popup state
    const [showPasswordPopup, setShowPasswordPopup] = useState(false);
    const [passwordData, setPasswordData] = useState(null);
    const [selectedStudentName, setSelectedStudentName] = useState('');
    const [restoringPasswordForStudent, setRestoringPasswordForStudent] = useState(null);
    
    // Export state
    const [isExporting, setIsExporting] = useState(false);

    const { classesList, loading: classesLoading, error: classesError } = useTeacherClassesList(18);
    
    // Use the custom hook for fetching students
    const classId = selectedClass?.sectionId || null;
    const courseId = selectedCourse?.courseId || selectedClass?.courseId || null;
    const activityLog = selectedActivityFilter?.value || null;
    
    const { students: studentsData, loading, error, refetch } = useAllStudents(classId, courseId, activityLog);
    
    // Filter students based on search query
    const filteredStudents = useMemo(() => {
        if (!searchQuery.trim()) {
            return studentsData;
        }
        return studentsData.filter(student => 
            student.student_name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [studentsData, searchQuery]);
    
    // Debug logging
    console.log('AllStudentsList - studentsData:', studentsData);
    console.log('AllStudentsList - studentsData length:', studentsData?.length);
    console.log('AllStudentsList - loading:', loading);
    console.log('AllStudentsList - error:', error);

    // Memoize class options to prevent recalculating on every render
    const classOptions = useMemo(() => {
        const options = classesList?.map((classData) => ({
            value: classData.class_name,
            label: classData.class_name,
            sectionId: classData.section_id.toString(), 
            courseId: classData.course_id.toString(),
        })) || [];
        return [
            { value: '', label: 'All Classes' },
            ...options
        ];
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
        setSearchQuery('');
    };

    const handleRestorePassword = async (studentId, studentName, event) => {
        event.stopPropagation(); // Prevent row click when button is clicked
 
        try {
            setRestoringPasswordForStudent(studentId);
            const response = await restoreStudentPassword(studentId);
            
            if (response.status === 'success') {
                setPasswordData(response.data);
                setSelectedStudentName(studentName);
                setShowPasswordPopup(true);
            } else {
                alert('Failed to restore password: ' + response.message);
            }
        } catch (error) {
            console.error('Error restoring password:', error);
            alert('Error restoring password. Please try again.');
        } finally {
            setRestoringPasswordForStudent(null);
        }
    };

    const handleClosePasswordPopup = () => {
        setShowPasswordPopup(false);
        setPasswordData(null);
        setSelectedStudentName('');
    };

    // Export students function
    const handleExportStudents = async () => {
        setIsExporting(true);
        try {
            await exportStudents(classId, courseId, activityLog);
            // Success is handled by the download
        } catch (error) {
            console.error('Export failed:', error);
            alert('Failed to export students. Please try again.');
        } finally {
            setIsExporting(false);
        }
    };

    return (
        <div className="child-page">

            <div className="studentlogin-header-container">
                {/* <div className="classheading">
                    <span onClick={handleBackButtonClick} style={{ cursor: 'pointer' }}>
                        <Image src={Left} alt="Back Icon" width={20} height={20} />
                    </span>
                    <h2>All Students</h2>
                </div> */}
                
                <div className="filters-container" >
                    
                    <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                        <div className="filter-group" style={{gap: '0px'}}>
                            <label>Class</label>
                            
                                <div>
                                    <Select
                                        className="resource-filter"
                                        instanceId="class-select"
                                        value={selectedClass}
                                        onChange={handleClassChange}
                                        options={classOptions}
                                        placeholder="Select Class"
                                        styles={customStyles}
                                        isSearchable={false}
                                        components={{ DropdownIndicator: () => <FiChevronDown /> }}
                                    />
                                </div>
                        </div>

                        <div className="filter-group"  style={{gap: '0px'}}>
                            <label>Activity Status</label>
                            
                            <div>
                                <Select
                                    className="resource-filter"
                                    instanceId="activity-filter"
                                    value={selectedActivityFilter}
                                    onChange={handleActivityFilterChange}
                                    options={activityFilterOptions}
                                    placeholder="Select Activity Status"
                                    styles={customStyles}
                                    isSearchable={false}
                                    components={{ DropdownIndicator: () => <FiChevronDown /> }}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="search-container">
                        <input
                            type="text"
                            placeholder="Search Student..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <FiSearch/>
                    </div>



                    {/* <div style={{ display: 'flex', gap: '10px', marginTop: '25px' }}>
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
                    </div> */}
                </div>

                <div className="students-summary">
                    <div>
                        <h3 style={{ margin: 0, color: '#333' }}>
                            {filteredStudents.length} Student{filteredStudents.length !== 1 ? 's' : ''}
                        </h3>
                        <p style={{ margin: '5px 0 0 0', color: '#666', fontSize: '14px' }}>
                            {selectedClass ? `From ${selectedClass.label}` : 'From all classes'}
                            {selectedActivityFilter && selectedActivityFilter.value && 
                                ` • ${selectedActivityFilter.label}`
                            }
                            {searchQuery && ` • Searching for "${searchQuery}"`}
                        </p>
                    </div>

                    {/* Only show export button when "Not Logged In" is selected */}
                    {selectedActivityFilter && selectedActivityFilter.value === 'not_logged_in' && (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '5px' }}>
                            <button 
                                onClick={handleExportStudents}
                                disabled={isExporting || loading}
                                style={{
                                    padding: '8px 16px',
                                    backgroundColor: isExporting ? '#ccc' : '#6166AE',
                                    border: 'none',
                                    borderRadius: '8px',
                                    cursor: isExporting ? 'not-allowed' : 'pointer',
                                    fontSize: '14px',
                                    color: 'white',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '5px'
                                }}
                            >
                                {isExporting ? 'Exporting...' : 'Export CSV'}
                            </button>
                            <p style={{ 
                                margin: 0, 
                                fontSize: '11px', 
                                color: '#666', 
                                fontStyle: 'italic',
                                textAlign: 'right'
                            }}>
                                Export CSV Button will only show when &quot;Not Logged In&quot; is selected
                            </p>
                        </div>
                    )}
                </div>

            </div>





            <div className="students-table-container">
                <table className="students-table">
                    <thead>
                        <tr>
                            <th style={{ textAlign: 'left' }}>Student Name</th>
                            {/* <th>Completion Rate (C.R.)</th>
                            <th>Proficiency</th> */}
                            <th>Activity Log</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody style={{ width: '100%' }}>
                        {loading ? (
                            // Shimmer effect for loading state
                            Array(5).fill('').map((_, index) => (
                                <tr key={index} className='studentlist-skeleton'>
                                    {/* <td className="student-name">
                                        <div className="student-info">
                                            <div className="studentlist-icon-container">
                                                <Skeleton width="30px" height="30px" borderRadius="50%" />
                                            </div>
                                            <Skeleton width="100px" height="20px" style={{ marginLeft: '10px' }} />
                                        </div>
                                    </td>
                                    <td className="concept-reach">
                                        <Skeleton width="50px" height="50px" borderRadius="50%" />
                                    </td> */}
                                    <td className="skelet0n15020">
                                        <Skeleton width="150px" height="20px"/>
                                    </td>
                                    <td className="skelet0n15020">
                                        <Skeleton width="150px" height="15px" />
                                    </td>
                                    <td className="skelet0n15020">
                                        <Skeleton width="120px" height="32px" />
                                    </td>
                                </tr>
                            ))
                        ) : error ? (
                            <tr>
                                <td colSpan="5" style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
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
                                <td colSpan="5" style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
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
                        ) : filteredStudents.length === 0 ? (
                            <tr>
                                <td colSpan="5" style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                                    <p>No students found matching &quot;{searchQuery}&quot;</p>
                                    <button 
                                        onClick={() => setSearchQuery('')}
                                        style={{
                                            padding: '8px 16px',
                                            backgroundColor: '#6166AE',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '4px',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        Clear Search
                                    </button>
                                </td>
                            </tr>
                        ) : (
                            filteredStudents.map((student, index) => (
                                <tr 
                                    key={index} 
                                    style={{"border-bottom": "1px solid #efefef" }}
                                >
                                    <td className="student-name">
                                        <div className="student-info">
                                            <div className="studentlist-icon-container">
                                                <Image src={User} alt="Student Icon" width={30} height={30} />
                                            </div>
                                            <span className="class-name">{student.student_name}</span>
                                        </div>
                                    </td>





                                    {/* <td>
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
                                            <ProgressBar now={student.proficiency_level?.master * 100} style={{ backgroundColor: '#24AD60' }} label={Math.floor(student.proficiency_level?.master * 100) >= 10 ? <span style={{ fontSize: '7px', fontWeight: '700' }}>{Math.floor(student.proficiency_level?.master * 100)}%</span> : ''} />
                                            <ProgressBar now={student.proficiency_level?.proficiency * 100} style={{ backgroundColor: '#9DCA45' }} label={Math.floor(student.proficiency_level?.proficiency * 100) >= 10 ? <span style={{ fontSize: '7px', fontWeight: '700' }}>{Math.floor(student.proficiency_level?.proficiency * 100)}%</span> : ''} />
                                            <ProgressBar now={student.proficiency_level?.developing * 100} style={{ backgroundColor: '#FFCA28' }} label={Math.floor(student.proficiency_level?.developing * 100) >= 10 ? <span style={{ fontSize: '7px', fontWeight: '700' }}>{Math.floor(student.proficiency_level?.developing * 100)}%</span> : ''} />
                                            <ProgressBar now={student.proficiency_level?.critical * 100} style={{ backgroundColor: '#FD6845' }} label={Math.floor(student.proficiency_level?.critical * 100) >= 10 ? <span style={{ fontSize: '7px', fontWeight: '700' }}>{Math.floor(student.proficiency_level?.critical * 100)}%</span> : ''} />
                                        </ProgressBar>
                                    </td> */}
                                    
                                    
                                    
                                    
                                    
                                    <td className="class-students">
                                        {student.activity_log ? 
                                            student.activity_log.charAt(0).toUpperCase() + student.activity_log.slice(1) : 
                                            'Not logged in'
                                        }
                                    </td>
                                    <td className="action">
                                        <button 
                                            onClick={(e) => handleRestorePassword(student.student_id, student.student_name, e)}
                                            disabled={restoringPasswordForStudent !== null && restoringPasswordForStudent == student.student_id}
                                            style={{
                                                background: '#6166AE',
                                                color: 'white',
                                                border: 'none',
                                                padding: '8px 16px',
                                                borderRadius: '6px',
                                                cursor: (restoringPasswordForStudent !== null && restoringPasswordForStudent == student.student_id) ? 'not-allowed' : 'pointer',
                                                fontSize: '12px',
                                                fontWeight: '500',
                                                opacity: (restoringPasswordForStudent !== null && restoringPasswordForStudent == student.student_id) ? 0.6 : 1,
                                                transition: 'all 0.2s ease',
                                                width: '150px',
                                            }}
                                        >
                                            {(restoringPasswordForStudent !== null && restoringPasswordForStudent == student.student_id) ? 'Restoring...' : 'Restore Password'}
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
            {isLoader ? <Loader /> : ""}
            
            {/* Password Popup */}
            <PasswordPopup
                isOpen={showPasswordPopup}
                onClose={handleClosePasswordPopup}
                passwordData={passwordData}
                studentName={selectedStudentName}
            />
        
        </div>
    );
};

export default AllStudents;
