"use client";
import React, { useState, useEffect } from 'react';
import { FiChevronDown, FiSearch, FiFilter } from 'react-icons/fi';
import { RxCross2 } from "react-icons/rx";
import Select from 'react-select';
import 'bootstrap/dist/css/bootstrap.min.css';
import axiosInstance from '../auth';
import Loader from './Loader';

const API_SESSION_ID = process.env.NEXT_PUBLIC_ONBOARDING_SESSION_ID;

const ReportEmail = () => {
    const [selectedSchool, setSelectedSchool] = useState(null);
    const [selectedClass, setSelectedClass] = useState(null);
    const [selectedSection, setSelectedSection] = useState(null);
    const [students, setStudents] = useState([]);
    const [filteredStudents, setFilteredStudents] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedStudents, setSelectedStudents] = useState(new Set());
    const [selectAll, setSelectAll] = useState(false);
    const [showFilter, setShowFilter] = useState(false);
    const [smsChecked, setSmsChecked] = useState(true);
    const [emailChecked, setEmailChecked] = useState(true);
    const [smsStatusFilter, setSmsStatusFilter] = useState({
        sent: false,
        notSent: false
    });
    const [emailStatusFilter, setEmailStatusFilter] = useState({
        sent: false,
        notSent: false
    });
    const [isLoader, setIsLoader] = useState(false);
    const [schools, setSchools] = useState([]);
    const [classes, setClasses] = useState([]);
    const [sections, setSections] = useState([]);
    const [bulkRequestStatus, setBulkRequestStatus] = useState(null);
    const [reportStatuses, setReportStatuses] = useState({});
    const [isTrackingProgress, setIsTrackingProgress] = useState(false);

    // Fetch report statuses for students
    const fetchReportStatuses = async (schoolId, sectionId = null, userIds = null) => {
        try {
            let apiUrl = `onboarding/reports/student-statuses/?school_id=${schoolId}`;
            
            if (sectionId) {
                apiUrl += `&section_id=${sectionId}`;
            }
            
            if (userIds && userIds.length > 0) {
                apiUrl += `&user_ids=${userIds.join(',')}`;
            }
            
            
            const response = await axiosInstance.get(apiUrl, {
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (response.status === 200 && response.data.data) {
                const statusMap = {};
                response.data.data.forEach(status => {
                    statusMap[status.user_id] = {
                        email_status: status.email_status,
                        sms_status: status.sms_status,
                        email_sent_at: status.email_sent_at,
                        sms_sent_at: status.sms_sent_at,
                        email_error_message: status.email_error_message,
                        sms_error_message: status.sms_error_message
                    };
                });
                setReportStatuses(statusMap);
            }
        } catch (error) {
            console.error("Error fetching report statuses:", error);
            setReportStatuses({});
        }
    };

    // Fetch schools on component mount
    useEffect(() => {
        const fetchSchools = async () => {
            try {
                const response = await axiosInstance.get(`onboarding/schools/filter?session_id=${API_SESSION_ID}&page_size=1000`, {
                    headers: {
                        "Content-Type": "application/json",
                    },
                });

                if (response.status === 200) {
                    const formattedSchools = response.data.data.map((item) => ({
                        label: item.school_name,
                        value: item.public_id,
                    }));
                    setSchools(formattedSchools);
                }
            } catch (error) {
                console.error("Error fetching schools:", error);
            }
        };
        fetchSchools();
    }, []);

    // Fetch classes/sections when school is selected
    useEffect(() => {
        if (selectedSchool) {
            // Reset class selection when school changes
            setSelectedClass(null);
            setStudents([]);
            setFilteredStudents([]);
            
            const fetchClasses = async () => {
                try {
                    const response = await axiosInstance.get(
                        `onboarding/schools/${selectedSchool.value}/sections_names/?session_id=${API_SESSION_ID}`,
                        {
                            headers: {
                                "Content-Type": "application/json",
                            },
                        }
                    );

                    if (response.status === 200) {
                        const formattedClasses = response.data.data.map((item) => ({
                            label: item.section_name,
                            value: item.public_id,
                        }));
                        setClasses(formattedClasses);
                    }
                } catch (error) {
                    console.error("Error fetching classes:", error);
                }
            };
            fetchClasses();
        }
    }, [selectedSchool]);

    // Fetch students when school is selected (class is optional)
    useEffect(() => {
        if (selectedSchool) {
            const fetchStudents = async () => {
                setIsLoader(true);
                try {
                    let apiUrl = `onboarding/teachers_students/list/?session_id=${API_SESSION_ID}&school_id=${selectedSchool.value}&page=1&page_size=100000`;
                    
                    if (selectedClass && selectedClass.value) {
                        apiUrl += `&class_id=${selectedClass.value}`;
                    }
                    

                    const response = await axiosInstance.get(apiUrl, {
                        headers: {
                            "Content-Type": "application/json",
                        },
                    });

                    if (response.status === 200) {
                        
                        // Try different possible data structures
                        let studentData = [];
                        if (response.data.data.students) {
                            studentData = response.data.data.students;
                        } else if (response.data.data.data && response.data.data.data.students) {
                            studentData = response.data.data.data.students;
                        } else if (Array.isArray(response.data.data)) {
                            studentData = response.data.data;
                        }
                        
                        
                        if (Array.isArray(studentData) && studentData.length > 0) {
                            const formattedStudents = studentData.map((student) => {
                                // Extract user details from the nested user_id object
                                const userDetails = student.user_id || {};
                                return {
                                    id: String(userDetails.user_id || ''),
                                    userName: String(userDetails.username || ''),
                                    userId: String(userDetails.user_id || ''),
                                    firstName: String(userDetails.first_name || ''),
                                    lastName: String(userDetails.last_name || ''),
                                    classSection: String(student.class_name || ''),
                                    mobileNumber: String(userDetails.phone_number || ''),
                                    emailId: String(userDetails.email || ''),
                                    smsStatus: 'Not Sent', // Default status, will be updated with real data
                                    emailStatus: 'Not Sent' // Default status, will be updated with real data
                                };
                            });
                            setStudents(formattedStudents);
                            setFilteredStudents(formattedStudents);
                            
                            // Fetch report statuses for these students
                            const userIds = formattedStudents.map(s => s.userId);
                            fetchReportStatuses(selectedSchool.value, selectedClass?.value, userIds);
                        } else {
                            setStudents([]);
                            setFilteredStudents([]);
                        }
                    }
                } catch (error) {
                    console.error("Error fetching students:", error);
                } finally {
                    setIsLoader(false);
                }
            };
            fetchStudents();
        }
    }, [selectedSchool, selectedClass]);

    useEffect(() => {
        let filtered = students;

        // Apply search filter
        if (searchTerm) {
            filtered = filtered.filter(student =>
                student.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                student.emailId.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Apply SMS status filter
        if (smsStatusFilter.sent || smsStatusFilter.notSent) {
            filtered = filtered.filter(student => {
                if (smsStatusFilter.sent && smsStatusFilter.notSent) return true;
                if (smsStatusFilter.sent) return student.smsStatus === 'Sent';
                if (smsStatusFilter.notSent) return student.smsStatus === 'Not Sent' || student.smsStatus === 'Failed';
                return true;
            });
        }

        // Apply Email status filter
        if (emailStatusFilter.sent || emailStatusFilter.notSent) {
            filtered = filtered.filter(student => {
                if (emailStatusFilter.sent && emailStatusFilter.notSent) return true;
                if (emailStatusFilter.sent) return student.emailStatus === 'Sent';
                if (emailStatusFilter.notSent) return student.emailStatus === 'Not Sent' || student.emailStatus === 'Failed';
                return true;
            });
        }

        setFilteredStudents(filtered);
    }, [students, searchTerm, smsStatusFilter, emailStatusFilter]);

    // Update students with real report statuses when reportStatuses changes
    useEffect(() => {
        if (Object.keys(reportStatuses).length > 0) {
            const updatedStudents = students.map(student => {
                const status = reportStatuses[student.userId];
                if (status) {
                    return {
                        ...student,
                        smsStatus: status.sms_status === 'sent' ? 'Sent' : 
                                  status.sms_status === 'failed' ? 'Failed' : 'Not Sent',
                        emailStatus: status.email_status === 'sent' ? 'Sent' : 
                                    status.email_status === 'failed' ? 'Failed' : 'Not Sent'
                    };
                }
                return student;
            });
            setStudents(updatedStudents);
            setFilteredStudents(updatedStudents);
        }
    }, [reportStatuses]);

    const handleSelectAll = () => {
        if (selectAll) {
            setSelectedStudents(new Set());
        } else {
            const allIds = new Set(filteredStudents.map(student => student.id));
            setSelectedStudents(allIds);
        }
        setSelectAll(!selectAll);
    };

    const handleSelectStudent = (studentId) => {
        const newSelected = new Set(selectedStudents);
        if (newSelected.has(studentId)) {
            newSelected.delete(studentId);
        } else {
            newSelected.add(studentId);
        }
        setSelectedStudents(newSelected);
        setSelectAll(newSelected.size === filteredStudents.length);
    };

    const handleSendReports = async () => {
        if (selectedStudents.size === 0) {
            alert('Please select at least one student');
            return;
        }

        if (!selectedSchool) {
            alert('Please select a school');
            return;
        }

        try {
            setIsLoader(true);
            
            // Get selected student IDs
            const selectedStudentIds = Array.from(selectedStudents);
            
            // Determine message type based on checkboxes
            let messageType = 'both';
            if (emailChecked && !smsChecked) {
                messageType = 'email';
            } else if (smsChecked && !emailChecked) {
                messageType = 'sms';
            } else if (!emailChecked && !smsChecked) {
                alert('Please select at least one delivery method (Email or SMS)');
                return;
            }

            // Prepare API request
            const requestData = {
                school_id: selectedSchool.value,
                section_id: selectedClass?.value || null,
                user_ids: selectedStudentIds,
                message_type: messageType
            };


            // Call the API
            const response = await axiosInstance.post('/onboarding/reports/send-bulk/', requestData, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (response.status === 200) {
                const responseData = response.data.data;
                alert(`Reports sent successfully! Request ID: ${responseData.request_id}\nTotal users: ${responseData.total_users}`);
                
                // Optional: Track progress
                if (responseData.request_id) {
                    trackBulkRequestProgress(responseData.request_id);
                }
                
                // Clear selections
                setSelectedStudents(new Set());
                setSelectAll(false);
            } else {
                throw new Error('Failed to send reports');
            }

        } catch (error) {
            console.error('Error sending reports:', error);
            alert(`Failed to send reports: ${error.response?.data?.message || error.message}`);
        } finally {
            setIsLoader(false);
        }
    };

    // Track bulk request progress
    const trackBulkRequestProgress = async (requestId) => {
        try {
            setIsTrackingProgress(true);
            const response = await axiosInstance.get(`/onboarding/reports/bulk-status/${requestId}/`);
            
            if (response.status === 200) {
                const statusData = response.data.data;
                setBulkRequestStatus(statusData);
                
                
                // If still processing, check again in 2 seconds
                if (statusData.status === 'processing') {
                    setTimeout(() => {
                        trackBulkRequestProgress(requestId);
                    }, 2000);
                } else if (statusData.status === 'completed') {
                    setIsTrackingProgress(false);
                    
                    // Refresh report statuses to show updated statuses
                    if (selectedSchool) {
                        const userIds = Array.from(selectedStudents);
                        fetchReportStatuses(selectedSchool.value, selectedClass?.value, userIds);
                    }
                    
                    // Clear status after 5 seconds
                    setTimeout(() => {
                        setBulkRequestStatus(null);
                    }, 5000);
                } else if (statusData.status === 'failed') {
                    setIsTrackingProgress(false);
                    
                    // Clear status after 5 seconds
                    setTimeout(() => {
                        setBulkRequestStatus(null);
                    }, 5000);
                } else if (statusData.status === 'pending') {
                    // If still pending, check again in 1 second
                    setTimeout(() => {
                        trackBulkRequestProgress(requestId);
                    }, 1000);
                }
            }
        } catch (error) {
            console.error('Error tracking bulk request progress:', error);
            setIsTrackingProgress(false);
        }
    };

    // Helper functions for progress styling
    const getProgressTitle = (status) => {
        switch (status) {
            case 'pending': return '⏳ Preparing Reports...';
            case 'processing': return '🔄 Sending Reports...';
            case 'completed': return '✅ Reports Sent Successfully!';
            case 'failed': return '❌ Failed to Send Reports';
            default: return 'Processing Reports...';
        }
    };

    const getProgressBackgroundColor = (status) => {
        switch (status) {
            case 'pending': return '#fff3cd';
            case 'processing': return '#d1ecf1';
            case 'completed': return '#d4edda';
            case 'failed': return '#f8d7da';
            default: return '#f8f9fa';
        }
    };

    const getProgressBorderColor = (status) => {
        switch (status) {
            case 'pending': return '#ffeaa7';
            case 'processing': return '#bee5eb';
            case 'completed': return '#c3e6cb';
            case 'failed': return '#f5c6cb';
            default: return '#dee2e6';
        }
    };

    const getProgressTextColor = (status) => {
        switch (status) {
            case 'pending': return '#856404';
            case 'processing': return '#0c5460';
            case 'completed': return '#155724';
            case 'failed': return '#721c24';
            default: return '#495057';
        }
    };

    const getProgressBarColor = (status) => {
        switch (status) {
            case 'pending': return '#ffc107';
            case 'processing': return '#17a2b8';
            case 'completed': return '#28a745';
            case 'failed': return '#dc3545';
            default: return '#6166AE';
        }
    };

    const customStyles = {
        control: (base) => ({
            ...base,
            border: '1px solid #ddd',
            boxShadow: 'none',
            borderRadius: '8px',
            minHeight: '40px',
            '&:hover': {
                borderColor: '#6166AE',
            },
        }),
        valueContainer: (base) => ({
            ...base,
            padding: '5px 12px',
        }),
        placeholder: (base) => ({
            ...base,
            color: '#999',
            fontSize: '14px',
        }),
        singleValue: (base) => ({
            ...base,
            color: '#333',
            fontSize: '14px',
        }),
        dropdownIndicator: (base) => ({
            ...base,
            color: '#666',
        }),
        indicatorSeparator: () => ({
            display: 'none',
        }),
    };

    return (
        <div className="right_content">
            {isLoader && <Loader />}
            {/* Header */}
            <div className="table_head">
                <p>Report email</p>
                <div className="window-controls">
                    <div className="control-dot"></div>
                    <div className="control-dot"></div>
                    <div className="control-dot"></div>
                </div>
            </div>

            {/* Filter Dropdowns */}
            <div className="filter-dropdowns">
                <div className="dropdown-group" style={{ zIndex: 1000 }}>
                    <label>School</label>
                    <Select
                        value={selectedSchool}
                        onChange={setSelectedSchool}
                        options={schools}
                        placeholder="Select School"
                        styles={customStyles}
                        isSearchable={true}
                        isClearable={true}
                        components={{ 
                            DropdownIndicator: ({ selectProps }) => 
                                selectProps.menuIsOpen ? <FiSearch /> : <FiChevronDown />
                        }}
                        noOptionsMessage={() => "No schools found"}
                        filterOption={(option, inputValue) => {
                            return option.label.toLowerCase().includes(inputValue.toLowerCase());
                        }}
                    />
                </div>
                <div className="dropdown-group">
                    <label>Class</label>
                    <Select
                        value={selectedClass}
                        onChange={setSelectedClass}
                        options={classes}
                        placeholder="Select Class"
                        styles={customStyles}
                        isSearchable={true}
                        isClearable={true}
                        components={{ 
                            DropdownIndicator: ({ selectProps }) => 
                                selectProps.menuIsOpen ? <FiSearch /> : <FiChevronDown />
                        }}
                        noOptionsMessage={() => "No classes found"}
                        filterOption={(option, inputValue) => {
                            return option.label.toLowerCase().includes(inputValue.toLowerCase());
                        }}
                    />
                </div>
            </div>

            {/* Student List Section */}
            <div className="student-list-section">
                <div className="student-list-header">
                    <h3>Student List</h3>
                    <span className="selection-count">{selectedStudents.size} of {filteredStudents.length} selected</span>
                </div>

                <div className="search-filter-bar">
                    <div className="search-box">
                        <FiSearch className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search students..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button 
                        className={`filter-button ${showFilter ? 'active' : ''}`}
                        onClick={() => setShowFilter(!showFilter)}
                    >
                        <FiFilter />
                    </button>
                </div>

                {/* Student Table */}
                <div className="table-wrapper">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>
                                    <input
                                        type="checkbox"
                                        checked={selectAll}
                                        onChange={handleSelectAll}
                                    />
                                </th>
                                <th>User Name <span className="sort-icon">↕</span></th>
                                <th>User ID <span className="sort-icon">↕</span></th>
                                <th>First Name <span className="sort-icon">↕</span></th>
                                <th>Last Name <span className="sort-icon">↕</span></th>
                                <th>Class - Section <span className="sort-icon">↕</span></th>
                                <th>Mobile Number</th>
                                <th>Email ID <span className="sort-icon">↕</span></th>
                                <th></th>
                                <th>Sms Status</th>
                                <th>Email Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredStudents.length === 0 ? (
                                <tr>
                                    <td colSpan="11" style={{ textAlign: 'center', padding: '20px' }}>
                                        No students found. Please select a school and class.
                                    </td>
                                </tr>
                            ) : (
                                filteredStudents.map((student, index) => {
                                    // Ensure student is a valid object
                                    if (!student || typeof student !== 'object') {
                                        return null;
                                    }
                                    // Generate a unique key using the user_id from the formatted data
                                    const uniqueKey = student.id || `student-${index}`;
                                    return (
                                    <tr key={uniqueKey}>
                                    <td>
                                        <input
                                            type="checkbox"
                                            checked={selectedStudents.has(uniqueKey)}
                                            onChange={() => handleSelectStudent(uniqueKey)}
                                        />
                                    </td>
                                    <td>{String(student.userName || '')}</td>
                                    <td>{String(student.userId || '')}</td>
                                    <td>{String(student.firstName || '')}</td>
                                    <td>{String(student.lastName || '')}</td>
                                    <td>{String(student.classSection || '')}</td>
                                    <td>{String(student.mobileNumber || '')}</td>
                                    <td>{String(student.emailId || '')}</td>
                                    <td></td>
                                    <td>
                                        <span className={`status-dot ${
                                            student.smsStatus === 'Sent' ? 'sent' : 
                                            student.smsStatus === 'Failed' ? 'failed' : 'not-sent'
                                        }`}>
                                            {student.smsStatus}
                                        </span>
                                    </td>
                                    <td>
                                        <span className={`status-dot ${
                                            student.emailStatus === 'Sent' ? 'sent' : 
                                            student.emailStatus === 'Failed' ? 'failed' : 'not-sent'
                                        }`}>
                                            {student.emailStatus}
                                        </span>
                                    </td>
                                </tr>
                                );
                            })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="action-buttons-report">
                <div className="send-options">
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            checked={smsChecked}
                            onChange={(e) => setSmsChecked(e.target.checked)}
                        />
                        SMS
                    </label>
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            checked={emailChecked}
                            onChange={(e) => setEmailChecked(e.target.checked)}
                        />
                        Email
                    </label>
                </div>
                {/* Enhanced Progress Indicator */}
                {bulkRequestStatus && (
                    <div style={{ 
                        marginBottom: '15px', 
                        padding: '15px', 
                        backgroundColor: getProgressBackgroundColor(bulkRequestStatus.status),
                        borderRadius: '8px',
                        border: `1px solid ${getProgressBorderColor(bulkRequestStatus.status)}`,
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}>
                        <div style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'space-between',
                            marginBottom: '10px'
                        }}>
                            <div style={{ 
                                fontSize: '16px', 
                                fontWeight: '600',
                                color: getProgressTextColor(bulkRequestStatus.status)
                            }}>
                                {getProgressTitle(bulkRequestStatus.status)}
                            </div>
                            <div style={{ 
                                fontSize: '14px', 
                                fontWeight: '500',
                                color: getProgressTextColor(bulkRequestStatus.status)
                            }}>
                                {bulkRequestStatus.progress_percentage.toFixed(1)}%
                            </div>
                        </div>
                        
                        <div style={{ fontSize: '13px', color: '#666', marginBottom: '8px' }}>
                            {bulkRequestStatus.processed_users} of {bulkRequestStatus.total_users} users processed
                        </div>
                        
                        <div style={{ 
                            width: '100%', 
                            height: '6px', 
                            backgroundColor: '#e9ecef', 
                            borderRadius: '3px',
                            marginBottom: '8px',
                            overflow: 'hidden'
                        }}>
                            <div style={{ 
                                width: `${bulkRequestStatus.progress_percentage}%`, 
                                height: '100%', 
                                backgroundColor: getProgressBarColor(bulkRequestStatus.status),
                                borderRadius: '3px',
                                transition: 'width 0.5s ease',
                                position: 'relative'
                            }}>
                                {bulkRequestStatus.status === 'processing' && (
                                    <div style={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        right: 0,
                                        bottom: 0,
                                        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
                                        animation: 'shimmer 1.5s infinite'
                                    }}></div>
                                )}
                            </div>
                        </div>
                        
                        {bulkRequestStatus.status === 'completed' && (
                            <div style={{ fontSize: '12px', color: '#28a745', fontWeight: '500' }}>
                                ✅ Successfully sent: {bulkRequestStatus.successful_users} | Failed: {bulkRequestStatus.failed_users}
                            </div>
                        )}
                        
                        {bulkRequestStatus.status === 'failed' && bulkRequestStatus.error_message && (
                            <div style={{ fontSize: '12px', color: '#dc3545', fontWeight: '500' }}>
                                ❌ Error: {bulkRequestStatus.error_message}
                            </div>
                        )}
                        
                        {bulkRequestStatus.status === 'processing' && (
                            <div style={{ fontSize: '12px', color: '#666' }}>
                                🔄 Sending reports... Please wait
                            </div>
                        )}
                    </div>
                )}

                <button 
                    className="send-reports-button"
                    onClick={handleSendReports}
                    disabled={selectedStudents.size === 0 || isLoader || isTrackingProgress}
                >
                    {isLoader ? 'Sending...' : isTrackingProgress ? 'Processing...' : 'Send Reports'}
                </button>
            </div>

            {/* Filter Sidebar */}
            {showFilter && (
                <div className="filter-sidebar">
                    <div className="filter-header">
                        <h4>Filter</h4>
                        <button 
                            className="close-filter"
                            onClick={() => setShowFilter(false)}
                        >
                            <RxCross2 />
                        </button>
                    </div>
                    
                    <div className="filter-section">
                        <h5>SMS report status</h5>
                        <label className="filter-checkbox">
                            <input
                                type="checkbox"
                                checked={smsStatusFilter.sent}
                                onChange={(e) => setSmsStatusFilter(prev => ({ ...prev, sent: e.target.checked }))}
                            />
                            Sent
                        </label>
                        <label className="filter-checkbox">
                            <input
                                type="checkbox"
                                checked={smsStatusFilter.notSent}
                                onChange={(e) => setSmsStatusFilter(prev => ({ ...prev, notSent: e.target.checked }))}
                            />
                            Not Sent / Failed
                        </label>
                    </div>

                    <div className="filter-section">
                        <h5>Email report status</h5>
                        <label className="filter-checkbox">
                            <input
                                type="checkbox"
                                checked={emailStatusFilter.sent}
                                onChange={(e) => setEmailStatusFilter(prev => ({ ...prev, sent: e.target.checked }))}
                            />
                            Sent
                        </label>
                        <label className="filter-checkbox">
                            <input
                                type="checkbox"
                                checked={emailStatusFilter.notSent}
                                onChange={(e) => setEmailStatusFilter(prev => ({ ...prev, notSent: e.target.checked }))}
                            />
                            Not Sent / Failed
                        </label>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ReportEmail;
