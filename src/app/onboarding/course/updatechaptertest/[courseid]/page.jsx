'use client';
import React, { useState, useEffect } from 'react';
import Header from '../../../../components/Header';
import Sidebar from '../../../../components/Sidebar';
import { useWindowResize } from '../../../../hooks/useWindowResize';
import axiosInstance from '../../../../../app/auth';
import Loader from '../../../../components/Loader';
import { toast } from 'react-toastify';
import { ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import { FaAngleDown, FaAngleUp } from 'react-icons/fa';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { FaArrowLeft } from "react-icons/fa";

const API_SESSION_ID = process.env.NEXT_PUBLIC_ONBOARDING_SESSION_ID;

export default function UpdateChapterTest({ params }) {
  const { isCollapsed, isSmallScreen, setIsCollapsed } = useWindowResize();
  const [sidebarActive, setSidebarActive] = useState("Courses");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const searchParams = useSearchParams();
  const { courseid } = params;

  // Course data states
  const [courseData, setCourseData] = useState(null);
  const [chaptersData, setChaptersData] = useState([]);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  
  // Update states
  const [isUpdating, setIsUpdating] = useState(false);
  const [chapterStatuses, setChapterStatuses] = useState({});

  // Toggle sidebar
  const toggleSidebar = () => {
    if (!isSmallScreen) {
      setIsCollapsed(!isCollapsed);
    }
  };


  // Handle update chapters (call API per chapter sequentially with small payload)
  const handleUpdateChapters = async () => {
    if (chaptersData.length === 0) {
      toast.warning('No chapters available to update');
      return;
    }

    setIsUpdating(true);
    const sectionId = searchParams.get("section_id");
    const schoolId = searchParams.get("school_id");

    try {
      for (const chapter of chaptersData) {
        // Determine missing tests for this chapter
        const hasCLT = chapter.quizzes.some(quiz => quiz.includes('CLT'));
        const hasCRQ = chapter.quizzes.some(quiz => quiz.includes('CRQ'));
        const hasPE = chapter.quizzes.some(quiz => quiz.includes('PE'));

        const perChapterPayload = [];

        if (!hasCLT) {
          perChapterPayload.push({
            chapter_id: chapter.chapterId,
            section_id: parseInt(sectionId),
            course_id: parseInt(courseid),
            school_id: parseInt(schoolId),
            test_type: "CLT",
            topic_id: null,
            force_update: true
          });
        }

        if (!hasCRQ) {
          perChapterPayload.push({
            chapter_id: chapter.chapterId,
            section_id: parseInt(sectionId),
            course_id: parseInt(courseid),
            school_id: parseInt(schoolId),
            test_type: "CRQ",
            topic_id: null,
            force_update: true
          });
        }

        if (!hasPE && chapter.topics && chapter.topics.length > 0) {
          chapter.topics.forEach((topic) => {
            perChapterPayload.push({
              chapter_id: chapter.chapterId,
              section_id: parseInt(sectionId),
              course_id: parseInt(courseid),
              school_id: parseInt(schoolId),
              test_type: "PE",
              topic_id: topic.topic_id || topic.id,
              force_update: true
            });
          });
        }

        // Skip if no tests needed for this chapter
        if (perChapterPayload.length === 0) {
          continue;
        }

        // Mark chapter as loading
        setChapterStatuses(prev => ({
          ...prev,
          [chapter.chapterId]: { type: 'loading', message: 'Generating tests...' }
        }));

        try {
          const response = await axiosInstance.post('onboarding/course/generate-tests/', {
            test_data: perChapterPayload
          });

          if (response.data.status === 'success') {
            const testResults = response.data.data.response.data || [];
            const successful = testResults.filter(t => t.status === 'Success').length;
            const failed = testResults.filter(t => t.status !== 'Success').length;

            if (failed === 0) {
              setChapterStatuses(prev => ({
                ...prev,
                [chapter.chapterId]: { type: 'success', message: `All ${successful} tests generated successfully!` }
              }));
            } else {
              const errorMessages = testResults
                .filter(t => t.status !== 'Success')
                .map(t => `${t.original_config?.test_type}: ${t.message}`)
                .join(', ');
              setChapterStatuses(prev => ({
                ...prev,
                [chapter.chapterId]: { type: 'warning', message: `${successful} succeeded, ${failed} failed. ${errorMessages}` }
              }));
            }
          } else {
            setChapterStatuses(prev => ({
              ...prev,
              [chapter.chapterId]: { type: 'warning', message: response.data.message || 'Failed to generate tests' }
            }));
          }
        } catch (error) {
          setChapterStatuses(prev => ({
            ...prev,
            [chapter.chapterId]: { type: 'warning', message: error?.response?.data?.message || error.message || 'Request failed' }
          }));
        }
      }

      // Refresh after processing all chapters
      await fetchCourseData();
      toast.success('Test generation complete');
    } catch (e) {
      // global fallback
      toast.error('Failed to generate tests, please try again.');
    } finally {
      setIsUpdating(false);
    }
  };

  // Fetch course data and chapters using optimized API
  useEffect(() => {
    const fetchCourseData = async () => {
      if (!courseid) return;

      try {
        setLoading(true);
        // Get section_id from URL parameters
        const sectionId = searchParams.get("section_id");
        if (!sectionId) {
          setError('Section ID is required');
          return;
        }
        
        const response = await axiosInstance.get(`onboarding/course/${courseid}/chapters-for-update/?section_id=${sectionId}`);
        
        if (response.status === 200) {
          const course = response.data.data;
          
          if (course) {
            setCourseData(course);
            
            // Format chapters data for display - only show chapters without tests
            if (course.chapters && course.chapters.length > 0) {
              const formattedChapters = course.chapters
                .map((chapter) => ({
                  id: chapter.id,
                  chapterId: chapter.id,
                  chapterName: chapter.name,
                  quizzes: chapter.quizzes || [],
                  topics: chapter.topics || [],
                  is_locked: chapter.is_locked
                }))
                .filter(chapter => {
                  // Don't show locked chapters
                  if (chapter.is_locked) {
                    return false;
                  }
                  
                  // Check if chapter has all three test types (CLT, CRQ, and PE)
                  const hasCLT = chapter.quizzes.some(quiz => quiz.includes('CLT'));
                  const hasCRQ = chapter.quizzes.some(quiz => quiz.includes('CRQ'));
                  const hasPE = chapter.quizzes.some(quiz => quiz.includes('PE'));
                  
                  // Show chapter if it's missing ANY of the three test types
                  const isMissingAnyTest = !hasCLT || !hasCRQ || !hasPE;
                  
                  return isMissingAnyTest;
                });
              
              setChaptersData(formattedChapters);
              setIsDataLoaded(true);
            } else {
              setChaptersData([]);
              setIsDataLoaded(true);
            }
          } else {
            setError('Course not found');
          }
        }
      } catch (err) {
        console.error('Error fetching course data:', err);
        setError('Failed to fetch course data');
        toast.error('Failed to fetch course data');
      } finally {
        setLoading(false);
      }
    };

    fetchCourseData();
  }, [courseid]);


  const schoolId_url = searchParams.get("school_id");

  return (
    <div className="container">
      <Sidebar isCollapsed={isCollapsed} sidebarActive={sidebarActive} />
      <div className={`main-content ${isCollapsed ? 'expanded' : ''}`}>
        <Header toggleSidebar={toggleSidebar} />
        <main>
          <ToastContainer />
          {loading && <Loader />}
          
          <div className="right_content">
            <div className="update-chapter-header">
              <div className="header-left">
                <Link 
                  href={`/onboarding/course/list?school_id=${schoolId_url}`} 
                  className="back-button"
                    style={{color: 'white'}}
                >
                  <FaArrowLeft />
                </Link>
                <h2>Update Chapter</h2>
              </div>
              {courseData && (
                <div className="course-info">
                  <span className="course-name">Course: {courseData.course_name}</span>
                  <span className="school-name">School: {courseData.school_name}</span>
                </div>
              )}
            </div>

            {isDataLoaded && (
              <div className="chapters-table-section">
                <div className="table-container">
                  <table className="chapters-table">
                    <thead>
                      <tr>
                        <th>Chapter</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {chaptersData.length > 0 ? (
                        chaptersData.map((chapter, index) => {
                          // Check which tests are missing
                          const hasCLT = chapter.quizzes.some(quiz => quiz.includes('CLT'));
                          const hasCRQ = chapter.quizzes.some(quiz => quiz.includes('CRQ'));
                          const hasPE = chapter.quizzes.some(quiz => quiz.includes('PE'));
                          
                          const missingTests = [];
                          if (!hasCLT) missingTests.push('CLT');
                          if (!hasCRQ) missingTests.push('CRQ');
                          if (!hasPE) missingTests.push('PE');
                          
                          const missingText = missingTests.length > 0 
                            ? `Missing: ${missingTests.join(', ')}`
                            : 'Ready for generation';
                          
                          const statusClass = missingTests.length > 0 
                            ? 'missing-tests' 
                            : 'no-tests-status';
                          
                          const chapterStatus = chapterStatuses[chapter.chapterId];
                          
                          return (
                            <React.Fragment key={chapter.id || index}>
                              <tr>
                                <td className="chapter-name">{chapter.chapterName}</td>
                                <td>
                                  <span className={statusClass}>
                                    {missingText}
                                  </span>
                                </td>
                              </tr>
                              {chapterStatus && (
                                <tr className="status-row">
                                  <td colSpan="2" className={`status-message ${chapterStatus.type}`}>
                                    <div className="status-content">
                                      <span className="status-icon">
                                        {chapterStatus.type === 'success' ? '✅' : '⚠️'}
                                      </span>
                                      <span className="status-text">{chapterStatus.message}</span>
                                    </div>
                                  </td>
                                </tr>
                              )}
                            </React.Fragment>
                          );
                        })
                      ) : (
                        <tr>
                          <td colSpan="2" className="no-data">
                            All chapters have complete test sets (CLT, CRQ, and PE)
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Update Chapters Button */}
                <div className="update-chapters-section">
                  <button 
                    onClick={handleUpdateChapters}
                    disabled={chaptersData.length === 0 || isUpdating}
                    className={`update-chapters-btn ${chaptersData.length === 0 ? 'disabled' : ''}`}
                  >
                    {isUpdating ? (
                      <>
                        <div className="spinner"></div>
                        Generating Tests...
                      </>
                    ) : (
                      `Generate Tests for ${chaptersData.length} Chapter${chaptersData.length !== 1 ? 's' : ''}`
                    )}
                  </button>
                  
                  {chaptersData.length > 0 && (
                    <p className="selection-info">
                      {chaptersData.length} chapter{chaptersData.length !== 1 ? 's' : ''} without tests - ready for generation
                    </p>
                  )}
                </div>
              </div>
            )}

            {error && (
              <div className="error-message">
                <p>{error}</p>
              </div>
            )}
          </div>
        </main>
      </div>

      <style jsx>{`
        .right_content {
          padding: 20px;
          background: #f8f9fa;
          min-height: 100vh;
        }

        .update-chapter-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
          background: white;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .header-left {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .back-button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: #6c5ce7;
          color: white;
          border-radius: 50%;
          text-decoration: none;
          transition: background-color 0.2s;
          color: white !important;
        }

        .back-button:hover {
          background: #5a4fcf;
        }

        .update-chapter-header h2 {
          color: #333;
          font-size: 24px;
          font-weight: 600;
          margin: 0;
        }

        .course-info {
          display: flex;
          flex-direction: column;
          gap: 5px;
          text-align: right;
        }

        .course-name, .school-name {
          font-size: 14px;
          color: #666;
        }

        .course-name {
          font-weight: 600;
        }

        .chapters-table-section {
          background: white;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .table-container {
          margin-bottom: 20px;
          max-height: 500px;
          overflow-y: auto;
          border-radius: 8px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }

        /* Custom vertical scrollbar styling */
        .table-container::-webkit-scrollbar {
          width: 8px;
        }

        .table-container::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 4px;
        }

        .table-container::-webkit-scrollbar-thumb {
          background: #c1c1c1;
          border-radius: 4px;
        }

        .table-container::-webkit-scrollbar-thumb:hover {
          background: #a8a8a8;
        }

        .chapters-table {
          width: 100%;
          border-collapse: collapse;
        }

        .chapters-table th,
        .chapters-table td {
          padding: 12px;
          text-align: left;
          border-bottom: 1px solid #eee;
        }

        .chapters-table th {
          background-color: #f8f9fa;
          font-weight: 600;
          color: #333;
        }

        .quizzes-cell {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .quiz-tag {
          background: #e3f2fd;
          color: #1976d2;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: 500;
          margin: 2px;
          display: inline-block;
        }

        .quiz-tag.chapter-progress {
          background: #fff3e0;
          color: #f57c00;
        }

        .quiz-tag.no-tests {
          background: #ffebee;
          color: #d32f2f;
        }

        .no-data {
          text-align: center;
          color: #666;
          font-style: italic;
          padding: 40px;
        }

        .update-section {
          display: flex;
          justify-content: flex-end;
        }

        .update-button {
          background: #6c5ce7;
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 4px;
          cursor: pointer;
          font-weight: 600;
          transition: background-color 0.2s;
        }

        .update-button:hover:not(:disabled) {
          background: #5a4fcf;
        }

        .update-button:disabled {
          background: #ccc;
          cursor: not-allowed;
        }

        .error-message {
          background: #ffebee;
          color: #c62828;
          padding: 12px;
          border-radius: 4px;
          margin-top: 20px;
        }

        .error-message p {
          margin: 0;
        }

        /* Chapter name styling */
        .chapter-name {
          font-weight: 600;
          color: #333;
        }

        .no-tests-status {
          background: #fff3e0;
          color: #f57c00;
          padding: 6px 12px;
          border-radius: 16px;
          font-size: 14px;
          font-weight: 500;
        }

        .missing-tests {
          background: #ffebee;
          color: #d32f2f;
          padding: 6px 12px;
          border-radius: 16px;
          font-size: 14px;
          font-weight: 500;
        }

        /* Status message rows */
        .status-row {
          background: #f8f9fa;
        }

        .status-message {
          padding: 8px 16px;
          border-left: 4px solid transparent;
        }

        .status-message.success {
          background: #e8f5e8;
          border-left-color: #4caf50;
        }

        .status-message.warning {
          background: #fff3e0;
          border-left-color: #ff9800;
        }

        .status-content {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .status-icon {
          font-size: 16px;
        }

        .status-text {
          font-size: 14px;
          font-weight: 500;
        }

        /* Update chapters section */
        .update-chapters-section {
          margin-top: 20px;
          padding: 20px;
          background: #f8f9fa;
          border-radius: 8px;
          text-align: center;
        }

        .update-chapters-btn {
          background: #6c5ce7;
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 6px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 0 auto;
        }

        .update-chapters-btn:hover:not(.disabled) {
          background: #5a4fcf;
          transform: translateY(-1px);
        }

        .update-chapters-btn.disabled {
          background: #ccc;
          cursor: not-allowed;
          transform: none;
        }

        .selection-info {
          margin-top: 10px;
          color: #666;
          font-size: 14px;
        }

        .spinner {
          width: 16px;
          height: 16px;
          border: 2px solid #ffffff;
          border-top: 2px solid transparent;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
