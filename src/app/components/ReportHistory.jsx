"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axiosInstance from '../auth';
import Loader from './Loader';

const ReportHistory = () => {
    const router = useRouter();
    const [historyData, setHistoryData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [sortField, setSortField] = useState('report_send_date');
    const [sortDirection, setSortDirection] = useState('desc');

    useEffect(() => {
        fetchReportHistory();
    }, []);

    const fetchReportHistory = async () => {
        try {
            setIsLoading(true);
            const response = await axiosInstance.get('/onboarding/reports/history/', {
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (response.status === 200 && response.data.data) {
                console.log("Report history data received:", response.data.data);
                setHistoryData(response.data.data);
            }
        } catch (error) {
            console.error("Error fetching report history:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSort = (field) => {
        if (sortField === field) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortDirection('asc');
        }
    };

    const sortedData = [...historyData].sort((a, b) => {
        let aValue = a[sortField];
        let bValue = b[sortField];

        if (sortField === 'created_at') {
            aValue = new Date(aValue);
            bValue = new Date(bValue);
        }

        if (sortDirection === 'asc') {
            return aValue > bValue ? 1 : -1;
        } else {
            return aValue < bValue ? 1 : -1;
        }
    });


    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    const handleExport = async (schoolId) => {
        try {
            setIsLoading(true);
            const response = await axiosInstance.get(`/onboarding/reports/export/${schoolId}/`, {
                headers: {
                    "Content-Type": "application/json",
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
                let filename = 'report_export.csv';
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
            }
        } catch (error) {
            console.error("Error exporting report:", error);
            alert("Failed to export report. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return <Loader />;
    }

    return (
        <div className="report-history-container">
            <div className="report-history-header">
                <div className="header-content">
                    <div className="header-text">
                        <h2>History</h2>
                        <p>View and manage previously sent reports</p>
                    </div>
                    <button 
                        className="send-report-btn"
                        onClick={() => router.push('/onboarding/reportemail')}
                    >
                        <span className="btn-icon">+</span>
                        Send Report
                    </button>
                </div>
            </div>

            <div className="history-table-container">
                <table className="history-table">
                    <thead>
                        <tr>
                            <th 
                                className={`sortable ${sortField === 'school_name' ? 'active' : ''}`}
                                onClick={() => handleSort('school_name')}
                            >
                                    School Name
                                    <span className={`sort-icon ${sortField === 'school_name' && sortDirection === 'desc' ? 'desc' : ''}`}>▼</span>
                            </th>
                            <th 
                                className={`sortable ${sortField === 'classes' ? 'active' : ''}`}
                                onClick={() => handleSort('classes')}
                            >
                                    Classes
                             </th>
                            <th 
                                className={`sortable ${sortField === 'report_send_date' ? 'active' : ''}`}
                                onClick={() => handleSort('report_send_date')}
                            >
                                    <span className="th-icon">📅 </span>
                                    Report Sent on
                                    <span className={`sort-icon ${sortField === 'report_send_date' && sortDirection === 'desc' ? 'desc' : ''}`}>▼</span>
                            </th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedData.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="no-data">
                                    <div className="no-data-content">
                                        <span className="no-data-icon">🏫</span>
                                        <p>No report history found</p>
                                        <span>Reports you send will appear here</span>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            sortedData.map((report, index) => (
                                <React.Fragment key={report.id || index}>
                                    <tr className="history-row">
                                        <td className="school-name">
                                            <div className="school-info">
                                                <span>{report.school_name || 'N/A'}</span>
                                            </div>
                                        </td>
                                        <td className="classroom">
                                            <div className="classroom-info">
                                                <span>{report.classes || 'N/A'}</span>
                                            </div>
                                        </td>
                            <td className="report-date">
                                {formatDate(report.report_send_date)}
                            </td>
                                        <td className="action">
                                            <button 
                                                className="r-export-btn"
                                                onClick={() => handleExport(report.school_id)}
                                            >
                                                <span className="export-icon">⬇️</span>
                                                Export
                                            </button>
                                        </td>
                                    </tr>
                                </React.Fragment>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ReportHistory;
