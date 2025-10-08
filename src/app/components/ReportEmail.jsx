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
    const [selectedClasses, setSelectedClasses] = useState(new Set());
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
    const [completionRateFilter, setCompletionRateFilter] = useState({
        min: 0,
        max: 100,
        enabled: false
    });
    const [isLoader, setIsLoader] = useState(false);
    const [schools, setSchools] = useState([]);
    const [classes, setClasses] = useState([]);
    const [sections, setSections] = useState([]);
    const [bulkRequestStatus, setBulkRequestStatus] = useState(null);
    const [isTrackingProgress, setIsTrackingProgress] = useState(false);
    const [cacheId, setCacheId] = useState(null);
    const [progressData, setProgressData] = useState(null);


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
            setSelectedClasses(new Set());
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

    // Fetch students when school is selected (classes are optional)
    useEffect(() => {
        if (selectedSchool) {
            const fetchStudents = async () => {
                setIsLoader(true);
                try {
                    let apiUrl = `onboarding/reports/students-with-status/?session_id=${API_SESSION_ID}&school_id=${selectedSchool.value}&page=1&page_size=100000`;
                    
                    // If specific classes are selected, filter by them
                    if (selectedClasses.size > 0) {
                        const classIds = Array.from(selectedClasses);
                        apiUrl += `&class_id=${classIds.join(',')}`;
                    }

                    const response = await axiosInstance.get(apiUrl, {
                        headers: {
                            "Content-Type": "application/json",
                        },
                    });

                    if (response.status === 200) {
                        const studentData = response.data.data.students || [];
                        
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
                                    smsStatus: student.sms_status === 'sent' ? 'Sent' : 
                                              student.sms_status === 'failed' ? 'Failed' : 'Not Sent',
                                    emailStatus: student.email_status === 'sent' ? 'Sent' : 
                                                student.email_status === 'failed' ? 'Failed' : 'Not Sent',
                                    completionRate: Math.round((student.completion_rate || 0) * 100) // Convert to percentage
                                };
                            });
                            setStudents(formattedStudents);
                            setFilteredStudents(formattedStudents);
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
    }, [selectedSchool, selectedClasses]);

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

        // Apply completion rate filter
        if (completionRateFilter.enabled) {
            filtered = filtered.filter(student => {
                const completionRate = student.completionRate || 0;
                return completionRate >= completionRateFilter.min && completionRate <= completionRateFilter.max;
            });
        }

        setFilteredStudents(filtered);
    }, [students, searchTerm, smsStatusFilter, emailStatusFilter, completionRateFilter]);


    // Cleanup effect to stop polling when component unmounts
    useEffect(() => {
        return () => {
            // Clear any ongoing polling
            setCacheId(null);
            setProgressData(null);
            setBulkRequestStatus(null);
            setIsTrackingProgress(false);
        };
    }, []);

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

    const handleSelectClass = (classId) => {
        const newSelected = new Set(selectedClasses);
        if (newSelected.has(classId)) {
            newSelected.delete(classId);
        } else {
            newSelected.add(classId);
        }
        setSelectedClasses(newSelected);
    };

    const handleSelectAllClasses = () => {
        if (selectedClasses.size === classes.length) {
            setSelectedClasses(new Set());
        } else {
            const allClassIds = new Set(classes.map(cls => cls.value));
            setSelectedClasses(allClassIds);
        }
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
                class_id: selectedClasses.size > 0 ? Array.from(selectedClasses) : null,
                user_ids: selectedStudentIds,
                message_type: messageType
            };

            // Call the new cache-based API
            const response = await axiosInstance.post('/onboarding/reports/send-bulk/', requestData, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (response.status === 200) {
                const responseData = response.data.data;
                const newCacheId = responseData.cache_id;
                
                // Set cache ID and start tracking
                setCacheId(newCacheId);
                setIsTrackingProgress(true);
                
                // Start polling for progress
                pollCacheStatus(newCacheId);
                
                // Clear selections
                setSelectedStudents(new Set());
                setSelectAll(false);
            } else {
                throw new Error('Failed to start report processing');
            }

        } catch (error) {
            console.error('Error sending reports:', error);
            alert(`Failed to send reports: ${error.response?.data?.message || error.message}`);
        } finally {
            setIsLoader(false);
        }
    };

    const handleExportCSV = async () => {
        if (selectedStudents.size === 0) {
            alert('Please select at least one student to export');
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
            
            // Prepare API request for CSV export
            const requestData = {
                school_id: selectedSchool.value,
                class_id: selectedClasses.size > 0 ? Array.from(selectedClasses) : null,
                user_ids: selectedStudentIds,
                export_type: 'csv'
            };

            // Call the export API
            const response = await axiosInstance.post('/onboarding/reports/export-csv/', requestData, {
                headers: {
                    'Content-Type': 'application/json',
                },
                responseType: 'blob', // Important for file download
            });

            if (response.status === 200) {
                // Create blob link to download
                const url = window.URL.createObjectURL(new Blob([response.data]));
                const link = document.createElement('a');
                link.href = url;
                
                // Get filename from response headers or use default
                const contentDisposition = response.headers['content-disposition'];
                let filename = `reports_export_${new Date().toISOString().split('T')[0]}.csv`;
                if (contentDisposition) {
                    const filenameMatch = contentDisposition.match(/filename="(.+)"/);
                    if (filenameMatch) {
                        filename = filenameMatch[1];
                    }
                }
                
                link.setAttribute('download', filename);
                document.body.appendChild(link);
                link.click();
                link.remove();
                window.URL.revokeObjectURL(url);
                
                alert('CSV file downloaded successfully!');
            } else {
                throw new Error('Failed to export CSV');
            }

        } catch (error) {
            console.error('Error exporting CSV:', error);
            alert(`Failed to export CSV: ${error.response?.data?.message || error.message}`);
        } finally {
            setIsLoader(false);
        }
    };

    // Poll cache status for progress updates
    const pollCacheStatus = async (cacheId) => {
        try {
            const response = await axiosInstance.get(`/onboarding/reports/cache-status/${cacheId}/`);
            
            if (response.status === 200) {
                const cacheData = response.data.data;
                setProgressData(cacheData);
                
                // Update bulk request status for UI compatibility
                const statusMapping = {
                    'PENDING': 'pending',
                    'COMPLETED': 'completed',
                    'FAILED': 'failed'
                };
                
                const mappedStatus = statusMapping[cacheData.task_status] || 'processing';
                
                // Calculate progress percentage
                // Calculate total users without double counting when both email and SMS are selected
                const emailTotal = (cacheData.email?.ongoing?.length || 0) + (cacheData.email?.sent?.length || 0) + (cacheData.email?.not_sent?.length || 0);
                const smsTotal = (cacheData.sms?.ongoing?.length || 0) + (cacheData.sms?.sent?.length || 0) + (cacheData.sms?.not_sent?.length || 0);
                
                // If both email and SMS are being processed, use the maximum count to avoid double counting
                // If only one is being processed, use that count
                const totalUsers = Math.max(emailTotal, smsTotal) || 0;
                // Calculate processed users without double counting
                const emailProcessed = (cacheData.email?.sent?.length || 0) + (cacheData.email?.not_sent?.length || 0);
                const smsProcessed = (cacheData.sms?.sent?.length || 0) + (cacheData.sms?.not_sent?.length || 0);
                
                // If both email and SMS are being processed, use the maximum count to avoid double counting
                // If only one is being processed, use that count
                const processedUsers = Math.max(emailProcessed, smsProcessed) || 0;
                const progressPercentage = totalUsers > 0 ? (processedUsers / totalUsers) * 100 : 0;
                
                setBulkRequestStatus({
                    status: mappedStatus,
                    progress_percentage: progressPercentage,
                    processed_users: processedUsers,
                    total_users: totalUsers,
                    successful_users: Math.max((cacheData.email?.sent?.length || 0), (cacheData.sms?.sent?.length || 0)),
                    failed_users: Math.max((cacheData.email?.not_sent?.length || 0), (cacheData.sms?.not_sent?.length || 0)),
                    error_message: cacheData.errors?.join(', ') || null
                });
                
                // If still processing, check again in 2 seconds
                if (cacheData.task_status === 'PENDING' || (cacheData.email?.ongoing?.length > 0) || (cacheData.sms?.ongoing?.length > 0)) {
                    setTimeout(() => {
                        pollCacheStatus(cacheId);
                    }, 2000);
                } else if (cacheData.task_status === 'COMPLETED') {
                    setIsTrackingProgress(false);
                    
                    // Refresh students data to show updated statuses
                    if (selectedSchool) {
                        // Re-fetch students with updated status
                        const fetchStudents = async () => {
                            try {
                                let apiUrl = `onboarding/reports/students-with-status/?session_id=${API_SESSION_ID}&school_id=${selectedSchool.value}&page=1&page_size=100000`;
                                
                                if (selectedClasses.size > 0) {
                                    const classIds = Array.from(selectedClasses);
                                    apiUrl += `&class_id=${classIds.join(',')}`;
                                }

                                const response = await axiosInstance.get(apiUrl, {
                                    headers: {
                                        "Content-Type": "application/json",
                                    },
                                });

                                if (response.status === 200) {
                                    const studentData = response.data.data.students || [];
                                    
                                    if (Array.isArray(studentData) && studentData.length > 0) {
                                        const formattedStudents = studentData.map((student) => {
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
                                                smsStatus: student.sms_status === 'sent' ? 'Sent' : 
                                                          student.sms_status === 'failed' ? 'Failed' : 'Not Sent',
                                                emailStatus: student.email_status === 'sent' ? 'Sent' : 
                                                            student.email_status === 'failed' ? 'Failed' : 'Not Sent',
                                                completionRate: Math.round((student.completion_rate || 0) * 100)
                                            };
                                        });
                                        setStudents(formattedStudents);
                                        setFilteredStudents(formattedStudents);
                                    }
                                }
                            } catch (error) {
                                console.error("Error refreshing students:", error);
                            }
                        };
                        fetchStudents();
                    }
                    
                    // Clear status after 5 seconds
                    setTimeout(() => {
                        setBulkRequestStatus(null);
                        setProgressData(null);
                        setCacheId(null);
                    }, 5000);
                } else if (cacheData.task_status === 'FAILED') {
                    setIsTrackingProgress(false);
                    
                    // Clear status after 5 seconds
                    setTimeout(() => {
                        setBulkRequestStatus(null);
                        setProgressData(null);
                        setCacheId(null);
                    }, 5000);
                }
            } else if (response.status === 404) {
                // Cache expired or not found
                setIsTrackingProgress(false);
                setBulkRequestStatus({
                    status: 'failed',
                    error_message: 'Cache expired or not found'
                });
                setTimeout(() => {
                    setBulkRequestStatus(null);
                    setProgressData(null);
                    setCacheId(null);
                }, 5000);
            }
        } catch (error) {
            console.error('Error polling cache status:', error);
            setIsTrackingProgress(false);
            setBulkRequestStatus({
                status: 'failed',
                error_message: 'Error checking progress'
            });
            setTimeout(() => {
                setBulkRequestStatus(null);
                setProgressData(null);
                setCacheId(null);
            }, 5000);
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
            <style jsx>{`
                @keyframes shimmer {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(100%); }
                }
                
                .filter-count {
                    background: #6166AE;
                    color: white;
                    border-radius: 50%;
                    padding: 2px 6px;
                    font-size: 10px;
                    font-weight: bold;
                    margin-left: 5px;
                    min-width: 16px;
                    text-align: center;
                    display: inline-block;
                }
                
                .filter-button {
                    position: relative;
                }
                
                .right_content {
                    height: calc(100vh - 120px) !important;
                    display: flex !important;
                    flex-direction: column !important;
                    overflow: hidden !important;
                    position: relative !important;
                    width: 100% !important;
                }
                
                .scrollable-content {
                    flex: 1 !important;
                    overflow-y: auto !important;
                    padding-bottom: 20px !important;
                    min-height: 0 !important;
                }
                
                .action-buttons-report {
                    // background: #f8f9fa !important;
                    // padding: 20px !important;
                    // border-top: 2px solid #6166AE !important;
                    // box-shadow: 0 -2px 8px rgba(0,0,0,0.1) !important;
                    // display: flex !important;
                    // justify-content: space-between !important;
                    // align-items: center !important;
                    // width: 100% !important;
                    // box-sizing: border-box !important;
                    // min-height: 80px !important;
                    // position: fixed !important;
                    // bottom: 0 !important;
                    // left: 17% !important;
                    // right: 0 !important;
                    // z-index: 9999 !important;
                    // transition: left 0.3s ease !important;
                }
                
                .main-content.expanded .action-buttons-report {
                    left: 6.5% !important;
                }
                
                .table-wrapper {
                    max-height: 60vh;
                    overflow-y: auto;
                    border: 1px solid #dee2e6;
                    border-radius: 8px;
                }
                
                .table-wrapper::-webkit-scrollbar {
                    width: 8px;
                }
                
                .table-wrapper::-webkit-scrollbar-track {
                    background: #f1f1f1;
                    border-radius: 4px;
                }
                
                .table-wrapper::-webkit-scrollbar-thumb {
                    background: #c1c1c1;
                    border-radius: 4px;
                }
                
                .table-wrapper::-webkit-scrollbar-thumb:hover {
                    background: #a8a8a8;
                }
                
                .action-buttons-group {
                    display: flex !important;
                    gap: 12px !important;
                    align-items: center !important;
                }
                
                .send-reports-button {
                    background: #6166AE !important;
                    color: white !important;
                    border: none !important;
                    padding: 12px 24px !important;
                    border-radius: 6px !important;
                    font-size: 14px !important;
                    font-weight: 600 !important;
                    cursor: pointer !important;
                    transition: all 0.3s ease !important;
                    min-width: 140px !important;
                }
                
                .send-reports-button:hover:not(:disabled) {
                    background: #4f52a8 !important;
                    transform: translateY(-1px) !important;
                    box-shadow: 0 4px 8px rgba(97, 102, 174, 0.3) !important;
                }
                
                .send-reports-button:disabled {
                    background: #ccc !important;
                    cursor: not-allowed !important;
                    transform: none !important;
                    box-shadow: none !important;
                }
                
                .export-reports-button {
                    background: #28a745 !important;
                    color: white !important;
                    border: none !important;
                    padding: 12px 24px !important;
                    border-radius: 6px !important;
                    font-size: 14px !important;
                    font-weight: 600 !important;
                    cursor: pointer !important;
                    transition: all 0.3s ease !important;
                    min-width: 140px !important;
                }
                
                .export-reports-button:hover:not(:disabled) {
                    background: #218838 !important;
                    transform: translateY(-1px) !important;
                    box-shadow: 0 4px 8px rgba(40, 167, 69, 0.3) !important;
                }
                
                .export-reports-button:disabled {
                    background: #ccc !important;
                    cursor: not-allowed !important;
                    transform: none !important;
                    box-shadow: none !important;
                }
                
                .send-options {
                    display: flex;
                    gap: 20px;
                    margin-bottom: 15px;
                }
                
                .checkbox-label {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 14px;
                    font-weight: 500;
                    cursor: pointer;
                }
                
                .checkbox-label input[type="checkbox"] {
                    width: 16px;
                    height: 16px;
                    cursor: pointer;
                }
                
                .completion-rate {
                    padding: 4px 8px;
                    border-radius: 12px;
                    font-size: 12px;
                    font-weight: 600;
                    display: inline-block;
                    min-width: 50px;
                    text-align: center;
                }
                
                .completion-rate.high {
                    background-color: #d4edda;
                    color: #155724;
                    border: 1px solid #c3e6cb;
                }
                
                .completion-rate.medium {
                    background-color: #fff3cd;
                    color: #856404;
                    border: 1px solid #ffeaa7;
                }
                
                .completion-rate.low {
                    background-color: #f8d7da;
                    color: #721c24;
                    border: 1px solid #f5c6cb;
                }
                
                
                .range-filter {
                    margin-top: 10px;
                    padding: 10px;
                    background-color: #f8f9fa;
                    border-radius: 6px;
                    border: 1px solid #dee2e6;
                }
                
                .range-inputs {
                    display: flex;
                    flex-direction: column;
                    gap: 15px;
                }
                
                .range-input-group {
                    display: flex;
                    flex-direction: column;
                    gap: 5px;
                }
                
                .range-input-group label {
                    font-size: 12px;
                    font-weight: 500;
                    color: #495057;
                }
                
                .range-input-group input[type="range"] {
                    width: 100%;
                    height: 6px;
                    border-radius: 3px;
                    background: #ddd;
                    outline: none;
                    -webkit-appearance: none;
                }
                
                .range-input-group input[type="range"]::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    appearance: none;
                    width: 18px;
                    height: 18px;
                    border-radius: 50%;
                    background: #6166AE;
                    cursor: pointer;
                    border: 2px solid #fff;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.2);
                }
                
                .range-input-group input[type="range"]::-moz-range-thumb {
                    width: 18px;
                    height: 18px;
                    border-radius: 50%;
                    background: #6166AE;
                    cursor: pointer;
                    border: 2px solid #fff;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.2);
                }
                
                .range-display {
                    text-align: center;
                    font-size: 14px;
                    font-weight: 600;
                    color: #6166AE;
                    margin-top: 10px;
                    padding: 8px;
                    background-color: #fff;
                    border-radius: 4px;
                    border: 1px solid #6166AE;
                }
            `}</style>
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

            <div className="scrollable-content">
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
                            {selectedClasses.size > 0 && (
                                <span className="filter-count">{selectedClasses.size}</span>
                            )}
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
                                    <th>Completion Rate <span className="sort-icon">↕</span></th>
                                    <th>Sms Status</th>
                                    <th>Email Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredStudents.length === 0 ? (
                                    <tr>
                                        <td colSpan="12" style={{ textAlign: 'center', padding: '20px' }}>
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
                                        <td>
                                            <span className={`completion-rate ${
                                                student.completionRate >= 80 ? 'high' : 
                                                student.completionRate >= 60 ? 'medium' : 'low'
                                            }`}>
                                                {student.completionRate || 0}%
                                            </span>
                                        </td>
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
                                {bulkRequestStatus.progress_percentage?.toFixed(1)}%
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
                        
                        {/* Detailed progress for cache-based implementation */}
                        {progressData && (
                            <div style={{ fontSize: '11px', color: '#666', marginTop: '8px', padding: '8px', backgroundColor: 'rgba(0,0,0,0.05)', borderRadius: '4px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                    <span>📧 Email: {progressData.email?.sent?.length || 0} sent, {progressData.email?.not_sent?.length || 0} failed, {progressData.email?.ongoing?.length || 0} processing</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span>📱 SMS: {progressData.sms?.sent?.length || 0} sent, {progressData.sms?.not_sent?.length || 0} failed, {progressData.sms?.ongoing?.length || 0} processing</span>
                                </div>
                                {progressData.errors && progressData.errors.length > 0 && (
                                    <div style={{ marginTop: '4px', color: '#dc3545' }}>
                                        ⚠️ Errors: {progressData.errors.join(', ')}
                                    </div>
                                )}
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

                <div className="action-buttons-group">
                    <button 
                        className="export-reports-button"
                        onClick={handleExportCSV}
                        disabled={selectedStudents.size === 0 || isLoader || isTrackingProgress}
                    >
                        📊 Export CSV
                    </button>
                    <button 
                        className="send-reports-button"
                        onClick={handleSendReports}
                        disabled={selectedStudents.size === 0 || isLoader || isTrackingProgress}
                    >
                        {isLoader ? 'Sending...' : isTrackingProgress ? 'Processing...' : 'Send Reports'}
                    </button>
                </div>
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
                        <h5>Classes</h5>
                        {classes.length > 0 && (
                            <label className="filter-checkbox">
                                <input
                                    type="checkbox"
                                    checked={selectedClasses.size === classes.length}
                                    onChange={handleSelectAllClasses}
                                />
                                Select All ({selectedClasses.size}/{classes.length})
                            </label>
                        )}
                        {classes.map((cls) => (
                            <label key={cls.value} className="filter-checkbox">
                                <input
                                    type="checkbox"
                                    checked={selectedClasses.has(cls.value)}
                                    onChange={() => handleSelectClass(cls.value)}
                                />
                                {cls.label}
                            </label>
                        ))}
                        {classes.length === 0 && selectedSchool && (
                            <div style={{ color: '#666', fontSize: '12px', fontStyle: 'italic' }}>
                                No classes found for selected school
                            </div>
                        )}
                        {!selectedSchool && (
                            <div style={{ color: '#666', fontSize: '12px', fontStyle: 'italic' }}>
                                Please select a school first
                            </div>
                        )}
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

                    <div className="filter-section">
                        <h5>Completion Rate</h5>
                        <label className="filter-checkbox">
                            <input
                                type="checkbox"
                                checked={completionRateFilter.enabled}
                                onChange={(e) => setCompletionRateFilter(prev => ({ ...prev, enabled: e.target.checked }))}
                            />
                            Enable Filter
                        </label>
                        {completionRateFilter.enabled && (
                            <div className="range-filter">
                                <div className="range-inputs">
                                    <div className="range-input-group">
                                        <label>Min: {completionRateFilter.min}%</label>
                                        <input
                                            type="range"
                                            min="0"
                                            max="100"
                                            value={completionRateFilter.min}
                                            onChange={(e) => setCompletionRateFilter(prev => ({ 
                                                ...prev, 
                                                min: Math.min(parseInt(e.target.value), prev.max) 
                                            }))}
                                        />
                                    </div>
                                    <div className="range-input-group">
                                        <label>Max: {completionRateFilter.max}%</label>
                                        <input
                                            type="range"
                                            min="0"
                                            max="100"
                                            value={completionRateFilter.max}
                                            onChange={(e) => setCompletionRateFilter(prev => ({ 
                                                ...prev, 
                                                max: Math.max(parseInt(e.target.value), prev.min) 
                                            }))}
                                        />
                                    </div>
                                </div>
                                <div className="range-display">
                                    {completionRateFilter.min}% - {completionRateFilter.max}%
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ReportEmail;
