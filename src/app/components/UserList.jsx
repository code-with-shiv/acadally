"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axiosInstance from '../auth';
import Loader from './Loader';
import { FaChevronLeft, FaChevronRight, FaSearch, FaTimes, FaCaretUp, FaCaretDown } from 'react-icons/fa';
import { TbCaretUpDownFilled } from 'react-icons/tb';
import { IoSearchOutline } from 'react-icons/io5';
import "../../../public/style/pagination.css";
import "../../../public/style/onboarding.css";

const UserList = () => {
    const router = useRouter();
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [sortField, setSortField] = useState('created_at');
    const [sortDirection, setSortDirection] = useState('desc');
    
    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [totalUsers, setTotalUsers] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    
    // Search state
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchUsers();
    }, [currentPage, pageSize]);

    const fetchUsers = async () => {
        try {
            setIsLoading(true);
            const response = await axiosInstance.get('/onboarding/users/universal-list/', {
                headers: {
                    "Content-Type": "application/json",
                },
                params: {
                    page: currentPage,
                    page_size: pageSize,
                    search: searchTerm,
                    session_id: 2 // You may want to get this from context or props
                }
            });

            if (response.data.status === 'success') {
                setUsers(response.data.data.users);
                setTotalUsers(response.data.data.pagination.total_users);
                setTotalPages(response.data.data.pagination.total_pages);
            } else {
                console.error('Error fetching users:', response.data.message);
            }
        } catch (error) {
            console.error('Error fetching users:', error);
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

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    const handlePageSizeChange = (newPageSize) => {
        setPageSize(newPageSize);
        setCurrentPage(1);
    };

    const handleSearchInputChange = (value) => {
        setSearchTerm(value);
    };

    const handleSearch = () => {
        setCurrentPage(1);
        fetchUsers();
    };

    const handleClearSearch = () => {
        setSearchTerm('');
        setCurrentPage(1);
        fetchUsers();
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    const handleUsernameClick = (user) => {
        // Only redirect if we have the required school information
        if (user.school_id && user.school_name && user.school_code && user.school_board) {
            const params = new URLSearchParams({
                schoolEditId: user.school_id,
                schoolName: user.school_name,
                schoolCode: user.school_code,
                schoolBoard: user.school_board,
                user: user.user_id,
                role: user.role
            });
            
            const url = `/onboarding/userdashboard/createuser?${params.toString()}`;
            router.push(url);
        } else {
            console.warn('Cannot redirect: Missing school information for user', user);
        }
    };

    const getRoleBadgeClass = (role) => {
        switch (role) {
            case 'student':
                return 'role-badge student';
            case 'teacher':
                return 'role-badge teacher';
            case 'admin':
            case 'system_admin':
                return 'role-badge admin';
            default:
                return 'role-badge default';
        }
    };

    if (isLoading) {
        return <Loader />;
    }

    return (
        <div className="right_content">
            <div className="table_head">
                <div className="table_head_left">
                    <h2>Users ({totalUsers})</h2>
                </div>
                <div className="table_head_right" style={{ height:'45px'}}>
                    <div className="search-container">
                        <input
                            type="text"
                            className="custom-input"
                            placeholder="Search by user ID, username, name, email, or phone..."
                            value={searchTerm}
                            onChange={(e) => handleSearchInputChange(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                            style={{ padding: "12px 40px 12px 40px" }}
                        />
                        {/* <IoSearchOutline className="search-icon" /> */}
                    </div>
                    <button 
                        onClick={handleSearch}
                        style={{ marginRight: '8px' }}
                        disabled={!searchTerm.trim()}
                    >
                        <FaSearch /> Search
                    </button>
                    {searchTerm && (
                        <button 
                            onClick={handleClearSearch}
                            style={{ marginRight: '8px' }}
                        >
                            <FaTimes /> Clear
                        </button>
                    )}
                </div>
            </div>

            <div className="table-wrapper" style={{ height: '600px' }}>
                <table className="table">
                    <thead>
                        <tr>
                            <th 
                                className={`sortable ${sortField === 'user_id' ? 'active' : ''}`}
                                onClick={() => handleSort('user_id')}
                            >
                                <div className="th-content">
                                    User ID
                                    <span>
                                        {sortField === 'user_id' 
                                            ? (sortDirection === 'desc' ? <FaCaretDown /> : <FaCaretUp />)
                                            : <TbCaretUpDownFilled />
                                        }
                                    </span>
                                </div>
                            </th>
                            <th 
                                className={`sortable ${sortField === 'username' ? 'active' : ''}`}
                                onClick={() => handleSort('username')}
                            >
                                <div className="th-content">
                                    Username
                                    <span>
                                        {sortField === 'username' 
                                            ? (sortDirection === 'desc' ? <FaCaretDown /> : <FaCaretUp />)
                                            : <TbCaretUpDownFilled />
                                        }
                                    </span>
                                </div>
                            </th>
                            <th 
                                className={`sortable ${sortField === 'first_name' ? 'active' : ''}`}
                                onClick={() => handleSort('first_name')}
                            >
                                <div className="th-content">
                                    Name
                                    <span>
                                        {sortField === 'first_name' 
                                            ? (sortDirection === 'desc' ? <FaCaretDown /> : <FaCaretUp />)
                                            : <TbCaretUpDownFilled />
                                        }
                                    </span>
                                </div>
                            </th>
                            <th 
                                className={`sortable ${sortField === 'email' ? 'active' : ''}`}
                                onClick={() => handleSort('email')}
                            >
                                <div className="th-content">
                                    Email
                                    <span>
                                        {sortField === 'email' 
                                            ? (sortDirection === 'desc' ? <FaCaretDown /> : <FaCaretUp />)
                                            : <TbCaretUpDownFilled />
                                        }
                                    </span>
                                </div>
                            </th>
                            <th 
                                className={`sortable ${sortField === 'phone_number' ? 'active' : ''}`}
                                onClick={() => handleSort('phone_number')}
                            >
                                <div className="th-content">
                                    Phone
                                    <span>
                                        {sortField === 'phone_number' 
                                            ? (sortDirection === 'desc' ? <FaCaretDown /> : <FaCaretUp />)
                                            : <TbCaretUpDownFilled />
                                        }
                                    </span>
                                </div>
                            </th>
                            <th 
                                className={`sortable ${sortField === 'role' ? 'active' : ''}`}
                                onClick={() => handleSort('role')}
                            >
                                <div className="th-content">
                                    Role
                                    <span>
                                        {sortField === 'role' 
                                            ? (sortDirection === 'desc' ? <FaCaretDown /> : <FaCaretUp />)
                                            : <TbCaretUpDownFilled />
                                        }
                                    </span>
                                </div>
                            </th>
                            <th 
                                className={`sortable ${sortField === 'school_name' ? 'active' : ''}`}
                                onClick={() => handleSort('school_name')}
                            >
                                <div className="th-content">
                                    School
                                    <span>
                                        {sortField === 'school_name' 
                                            ? (sortDirection === 'desc' ? <FaCaretDown /> : <FaCaretUp />)
                                            : <TbCaretUpDownFilled />
                                        }
                                    </span>
                                </div>
                            </th>
                            <th 
                                className={`sortable ${sortField === 'class_name' ? 'active' : ''}`}
                                onClick={() => handleSort('class_name')}
                            >
                                <div className="th-content">
                                    Class
                                    <span>
                                        {sortField === 'class_name' 
                                            ? (sortDirection === 'desc' ? <FaCaretDown /> : <FaCaretUp />)
                                            : <TbCaretUpDownFilled />
                                        }
                                    </span>
                                </div>
                            </th>
                            <th 
                                className={`sortable ${sortField === 'created_at' ? 'active' : ''}`}
                                onClick={() => handleSort('created_at')}
                            >
                                <div className="th-content">
                                    Created At
                                    <span>
                                        {sortField === 'created_at' 
                                            ? (sortDirection === 'desc' ? <FaCaretDown /> : <FaCaretUp />)
                                            : <TbCaretUpDownFilled />
                                        }
                                    </span>
                                </div>
                            </th>
                        </tr>
                    </thead>
                    <tbody className="tbody_scroll">
                        {users.length > 0 ? (
                            users.map((user, index) => (
                                <tr key={user.user_id || index}>
                                    <td>
                                        <span style={{ 
                                            fontFamily: 'monospace', 
                                            fontSize: '13px',
                                            color: '#666',
                                            fontWeight: '500'
                                        }}>
                                            {user.user_id || 'N/A'}
                                        </span>
                                    </td>
                                    <td>
                                        {user.school_id && user.school_name && user.school_code && user.school_board ? (
                                            <span 
                                                className="clickable-username"
                                                onClick={() => handleUsernameClick(user)}
                                                style={{
                                                    color: '#1976d2',
                                                    cursor: 'pointer',
                                                    textDecoration: 'underline',
                                                    fontWeight: '500'
                                                }}
                                                title="Click to edit user"
                                            >
                                                {user.username || 'N/A'}
                                            </span>
                                        ) : (
                                            <span style={{ color: '#666' }}>
                                                {user.username || 'N/A'}
                                            </span>
                                        )}
                                    </td>
                                    <td>{`${user.first_name || ''} ${user.last_name || ''}`.trim() || 'N/A'}</td>
                                    <td>{user.email || 'N/A'}</td>
                                    <td>{user.phone_number || 'N/A'}</td>
                                    <td>
                                        <span 
                                            className={getRoleBadgeClass(user.role)}
                                            style={{
                                                padding: '4px 8px',
                                                borderRadius: '4px',
                                                fontSize: '12px',
                                                fontWeight: '500',
                                                textTransform: 'capitalize',
                                                backgroundColor: user.role === 'student' ? '#e3f2fd' : 
                                                              user.role === 'teacher' ? '#f3e5f5' : 
                                                              user.role === 'admin' ? '#fff3e0' : '#f5f5f5',
                                                color: user.role === 'student' ? '#1976d2' : 
                                                       user.role === 'teacher' ? '#7b1fa2' : 
                                                       (user.role === 'admin' || user.role === 'system_admin') ? '#f57c00' : '#666'
                                            }}
                                        >
                                            {user.role || 'N/A'}
                                        </span>
                                    </td>
                                    <td>{user.school_name || 'N/A'}</td>
                                    <td>{user.class_name || 'N/A'}</td>
                                    <td>{formatDate(user.created_at)}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={9} className="no-data-message">
                                    No users found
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
                            Showing {users.length} of {totalUsers} results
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

export default UserList;