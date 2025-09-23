"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axiosInstance from '../auth';
import Loader from './Loader';
import { FaChevronLeft, FaChevronRight, FaPlus, FaCaretUp, FaCaretDown } from 'react-icons/fa';
import { TbCaretUpDownFilled } from 'react-icons/tb';
import "../../../public/style/pagination.css";

const ReportHistory = () => {
    const router = useRouter();
    const [historyData, setHistoryData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [sortField, setSortField] = useState('report_send_date');
    const [sortDirection, setSortDirection] = useState('desc');
    
    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [pagination, setPagination] = useState({});

    useEffect(() => {
        fetchReportHistory();
    }, [currentPage, pageSize]);

    const fetchReportHistory = async () => {
        try {
            setIsLoading(true);
            const response = await axiosInstance.get('/onboarding/reports/history/', {
                headers: {
                    "Content-Type": "application/json",
                },
                params: {
                    page: currentPage,
                    page_size: pageSize
                }
            });

            if (response.status === 200 && response.data.data) {
                console.log("Report history data received:", response.data.data);
                
                // Handle new paginated response format
                if (response.data.data.results) {
                    setHistoryData(response.data.data.results);
                    setPagination(response.data.data.pagination);
                    setTotalRecords(response.data.data.pagination.total_records);
                    setTotalPages(response.data.data.pagination.total_pages);
                } else {
                    // Fallback for old format (backward compatibility)
                    setHistoryData(response.data.data);
                    setPagination({});
                    setTotalRecords(response.data.data.length);
                    setTotalPages(1);
                }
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
            setSortDirection('desc');
        }
        // Reset to first page when sorting changes
        setCurrentPage(1);
    };

    // Handle page change
    const handlePageChange = (newPage) => {
        if (newPage > 0 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    // Since sorting is now handled server-side, we use the data as-is
    const sortedData = historyData;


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
        <div className="right_content">
            {isLoading ? <Loader /> : ''}
            <div className="table_head">
                <p>History</p>
                <div className="table_head_right">
                    <button onClick={() => router.push('/onboarding/reportemail')}>
                        <FaPlus /> Send Report
                    </button>
                </div>
            </div>

            <div className="table-wrapper" style={{height:'600px'}}>
                <table className="table">
                    <thead>
                        <tr>
                            <th 
                                className={`sortable ${sortField === 'school_name' ? 'active' : ''}`}
                                onClick={() => handleSort('school_name')}
                            >
                                <div className="th-content">
                                    School Name
                                    <span>
                                        {sortField === 'school_name' 
                                            ? (sortDirection === 'desc' ? <FaCaretDown /> : <FaCaretUp />)
                                            : <TbCaretUpDownFilled />
                                        }
                                    </span>
                                </div>
                            </th>
                            <th 
                                className={`sortable ${sortField === 'classes' ? 'active' : ''}`}
                                onClick={() => handleSort('classes')}
                            >
                                <div className="th-content">
                                    Classes
                                    <span>
                                        {sortField === 'classes' 
                                            ? (sortDirection === 'desc' ? <FaCaretDown /> : <FaCaretUp />)
                                            : <TbCaretUpDownFilled />
                                        }
                                    </span>
                                </div>
                            </th>
                            <th 
                                className={`sortable ${sortField === 'report_send_date' ? 'active' : ''}`}
                                onClick={() => handleSort('report_send_date')}
                            >
                                <div className="th-content">
                                    Report Sent on
                                    <span>
                                        {sortField === 'report_send_date' 
                                            ? (sortDirection === 'desc' ? <FaCaretDown /> : <FaCaretUp />)
                                            : <TbCaretUpDownFilled />
                                        }
                                    </span>
                                </div>
                            </th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody className="tbody_scroll">
                        {sortedData.length > 0 ? (
                            sortedData.map((report, index) => (
                                <tr key={report.id || index}>
                                    <td>{report.school_name || 'N/A'}</td>
                                    <td>{report.classes || 'N/A'}</td>
                                    <td>{formatDate(report.report_send_date)}</td>
                                    <td>
                                        <button 
                                            className="r-export-btn"
                                            onClick={() => handleExport(report.school_id)}
                                        >
                                            <span className="export-icon">⬇️</span>
                                            Export
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={4} className="no-data-message">
                                    No report history found. Reports you send will appear here.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination controls */}
            {totalPages > 1 && (
                <div className="pagination-container">
                    <div className="pagination-controls">
                        <button 
                            className="pagination-button"
                            onClick={() => handlePageChange(currentPage - 1)} 
                            disabled={currentPage === 1}
                        >
                            <FaChevronLeft />
                        </button>
                        
                        {(() => {
                            let pages = [];
                            const maxPagesToShow = 5;
                            
                            if (totalPages <= maxPagesToShow) {
                                pages = Array.from({ length: totalPages }, (_, i) => i + 1);
                            } else {
                                pages.push(1);
                                
                                if (currentPage > 2) {
                                    pages.push(currentPage - 1);
                                }
                                
                                if (currentPage !== 1 && currentPage !== totalPages) {
                                    pages.push(currentPage);
                                }
                                
                                if (currentPage < totalPages - 1) {
                                    pages.push(currentPage + 1);
                                }
                                
                                pages.push(totalPages);
                                
                                pages = Array.from(new Set(pages)).sort((a, b) => a - b);
                                
                                const pagesWithEllipses = [];
                                for (let i = 0; i < pages.length; i++) {
                                    pagesWithEllipses.push(pages[i]);
                                    
                                    if (i < pages.length - 1 && pages[i + 1] - pages[i] > 1) {
                                        pagesWithEllipses.push('...');
                                    }
                                }
                                
                                pages = pagesWithEllipses;
                            }
                            
                            return pages.map((page, index) => 
                                page === '...' ? (
                                    <span key={`ellipsis-${index}`} className="pagination-ellipsis">...</span>
                                ) : (
                                    <button
                                        key={`page-${page}`}
                                        className={`pagination-number ${currentPage === page ? 'active' : ''}`}
                                        onClick={() => handlePageChange(page)}
                                    >
                                        {page}
                                    </button>
                                )
                            );
                        })()}
                        
                        <button 
                            className="pagination-button"
                            onClick={() => handlePageChange(currentPage + 1)} 
                            disabled={currentPage === totalPages}
                        >
                            <FaChevronRight />
                        </button>
                    </div>
                    
                    <div className="pagination-info">
                        <span>
                            Showing {historyData.length} of {totalRecords} results
                        </span>
                        <select 
                            value={pageSize} 
                            onChange={(e) => {
                                setPageSize(Number(e.target.value));
                                setCurrentPage(1);
                            }}
                            className="pagination-size-selector"
                        >
                            {[5, 10, 20, 50].map(size => (
                                <option key={`size-${size}`} value={size}>
                                    {size} per page
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ReportHistory;
