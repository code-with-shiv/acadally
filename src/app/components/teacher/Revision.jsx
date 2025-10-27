import React, { useState, useEffect, useMemo, useRef } from 'react';
import Image from 'next/image';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { useRouter } from 'next/navigation';
import CLTIcon from '../../../../public/images/teacher/CLTIcon.svg';
import BookAlt from '../../../../public/images/teacher/book-alt.svg';
import ReportShot from '../../../../public/images/teacher/ReportShot.svg';
import { fetchRevisionTests, fetchGradeSubjects } from '../../api/teacherAPI';
import Loader from './Loader';
import Select from "react-select";
import { FiChevronDown, FiSearch } from "react-icons/fi";

const Revision = () => {
  const router = useRouter();
  const [selectedGrade, setSelectedGrade] = useState(null);
  const [revisionData, setRevisionData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [grades, setGrades] = useState([]);
  const [isLoadingGrades, setIsLoadingGrades] = useState(false);
  const [isTooltipVisible, setIsTooltipVisible] = useState(false);
  const [selectedOption, setSelectedOption] = useState('date-assigned-new-to-old');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoader, setIsLoader] = useState(false);
  const tooltipRef = useRef(null);
  const buttonRef = useRef(null);

  // Sorting options
  const sortingOptions = [
    { id: 'date-assigned-new-to-old', label: 'Date assigned - New to Old' },
    { id: 'date-assigned-old-to-new', label: 'Date assigned - Old to New' },
  ];

  const handleTooltipToggle = () => {
    setIsTooltipVisible(!isTooltipVisible);
  };

  const handleSelectOption = (optionId) => {
    setSelectedOption(optionId);
    setIsTooltipVisible(false);
    sortRevisionData(optionId);
  };

  const sortRevisionData = (sortOption) => {
    const sortedData = [...revisionData];
    
    switch (sortOption) {
      case 'date-assigned-new-to-old':
        sortedData.sort((a, b) => b.datetime - a.datetime);
        break;
      case 'date-assigned-old-to-new':
        sortedData.sort((a, b) => a.datetime - b.datetime);
        break;
      default:
        sortedData.sort((a, b) => b.datetime - a.datetime);
    }
    
    setRevisionData(sortedData);
  };

  // Close tooltip when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (tooltipRef.current && !tooltipRef.current.contains(event.target) &&
          buttonRef.current && !buttonRef.current.contains(event.target)) {
        setIsTooltipVisible(false);
      }
    };

    if (isTooltipVisible) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isTooltipVisible]);

  const formatDateTime = (timestamp) => {
    const date = new Date(timestamp * 1000); // Convert to milliseconds
    const options = {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    };
    return date.toLocaleDateString('en-US', options);
  };

  // Function to fetch grades from API
  const fetchGrades = async () => {
    try {
      setIsLoadingGrades(true);
      const response = await fetchGradeSubjects();
      if (response && response.data && response.data.length > 0) {
        setGrades(response.data);
        // Auto-select "All" option
        const allOption = { value: 'all', label: 'All', grade: 'all' };
        setSelectedGrade(allOption);
      }
    } catch (error) {
      console.error('Error fetching grades:', error);
    } finally {
      setIsLoadingGrades(false);
    }
  };

  // Generate grade options for the dropdown
  const gradeOptions = useMemo(() => {
    const allOption = { value: 'all', label: 'All', grade: 'all' };
    const gradeList = grades?.map((gradeData) => ({
      value: gradeData.grade_name,
      label: gradeData.grade_name,
      grade: gradeData.grade,
      sectionsNo: gradeData.sections_no,
      subjects: gradeData.subjects
    })) || [];
    return [allOption, ...gradeList];
  }, [grades]);

  // Custom styles for react-select (same as ClassDropdown)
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

  // Handle grade dropdown change
  const handleGradeChange = (selectedOption) => {
     setSelectedGrade(selectedOption);
    fetchRevisionData(selectedOption);
  };

  // Function to get accuracy color based on percentage
  const getAccuracyColor = (accuracy) => {
    const percentage = Math.round(accuracy * 100);
    if (percentage >= 66.67) {
      return '#24AD60';
    } else if (percentage > 33.33) {
      return '#FFCA28'; 
    } else {
      return '#FD6845'; 
    }
  };

  // Function to fetch revision tests
  const fetchRevisionData = async (gradeFilter = null) => {
    try {
      setIsLoading(true);
      const response = await fetchRevisionTests('assigned');

      if (response && response.data) {
        let filteredData = response.data;
        if (gradeFilter && gradeFilter.grade && gradeFilter.grade !== 'all') {
          filteredData = response.data.filter(revision => revision.grade === gradeFilter.grade);
        }
        
        // Apply current sorting
        switch (selectedOption) {
          case 'date-assigned-new-to-old':
            filteredData.sort((a, b) => b.datetime - a.datetime);
            break;
          case 'date-assigned-old-to-new':
            filteredData.sort((a, b) => a.datetime - b.datetime);
            break;
          default:
            filteredData.sort((a, b) => b.datetime - a.datetime);
        }
        
        setRevisionData(filteredData);
      }
    } catch (error) {
      console.error('Error fetching revision tests:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch data on component mount
  useEffect(() => {
    fetchGrades();
    fetchRevisionData();
  }, []);

  useEffect(() => {
    if (selectedGrade && selectedGrade.grade) {
      fetchRevisionData(selectedGrade);
    }
  }, [selectedGrade]);

  const handleRevisionReportForTest = (revisionTestId, sectionId) => {
    setIsLoader(true);
    router.push(`/teacher/revision-report?revision_test_id=${revisionTestId}${sectionId ? `&section_id=${sectionId}` : ''}`);
  };

  const handleRevisionReportForClass = (revisionTestId, sectionId) => {
    setIsLoader(true);
    handleRevisionReportForTest(revisionTestId, sectionId);
  };
   // Reset loading when component unmounts or route changes
  useEffect(() => {
    return () => {
      setIsLoader(false);
    };
  }, []);

  const handleGenerateRevision = () => {
    setIsLoader(true);
    router.push('/teacher/generate-revision');
  };

  const handleViewQuestions = (revisionTestId) => {
    setIsLoader(true);
    router.push(`/teacher/revisionquestion?revision_test_id=${revisionTestId}`);
  };

  const handleAssignMore = (revision) => {
    setIsLoader(true);
    // Build URL with all necessary parameters
    const params = new URLSearchParams({
      grade: revision.grade,
      course_id: revision.course_id,
      chapter_ids: revision.chapter_ids.join(','),
      test_id: revision.test_id,
      assignment_mode: revision.assignment_mode,
      test_name: revision.test_name,
      // test_code: revision.test_code,
      // subject: revision.subject
    });

    // Add assigned IDs based on assignment mode
    if (revision.assignment_mode === 'byclasses' && revision.assigned_section_ids) {
      params.append('assigned_section_ids', revision.assigned_section_ids.join(','));
    } else if (revision.assignment_mode === 'bystudents' && revision.assigned_student_ids) {
      params.append('assigned_student_ids', revision.assigned_student_ids.join(','));
    }

    router.push(`/teacher/revision/revisonassignmore?${params.toString()}`);
  };

  // Filter revisionData based on search query
  const filteredRevisionData = revisionData.filter(revision => {
    const search = searchQuery.trim().toLowerCase();
    if (!search) return true;
    return (
      revision.test_code?.toLowerCase().includes(search) ||
      revision.test_name?.toLowerCase().includes(search) ||
      revision.subject?.toLowerCase().includes(search)
    );
  });

  return (
    <div className="parent-page">
      {/* Header Section */}
      <div className="revision-header">
        <h1>Revision</h1>
        <div className="revision-header-actions">
          {/* <button className="modal-no-button" style={{width:'170px'}}>Draft (1)</button> */}
          <button 
            className="modal-yes-button" 
            style={{width:'170px'}}
            onClick={handleGenerateRevision}
            disabled={isLoader}
          >
            Generate Revision
          </button>
        </div>
      </div>

      {/* Revision History Section */}
      <div className="revision-history">
        <div className="revision-history-header">
          <h2>Revision History</h2>
          <div className="revision-filters">



        {/* Search Bar */}
          <div style={{ position: 'relative', width: '50%' }}>
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search here..."
              style={{
                width: '100%',
                padding: '10px 10px 10px 35px',
                borderRadius: '8px',
                border: '1px solid #6166AE',
                fontSize: '16px',
                outline: 'none',
                boxShadow: '0px 2px 5px rgba(0,0,0,0.06)'
              }}
            />
            <FiSearch style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#6166AE', fontSize: '22px' }} />
          </div>
            

            <div style={{ fontSize: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center' , width:'65px'}} onClick={handleTooltipToggle}>
              <div className="tch_repo_tooltip-container-click" style={{ marginRight: '5px' }} ref={buttonRef}>
                <Image src={ReportShot} alt="Sort" width={15} height={15} />
                
                {isTooltipVisible && (
                  <div className="tch_repo_tooltip-click" ref={tooltipRef}>
                    <div
                      className="chart-Legend"
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        flexDirection: 'column',
                      }}
                    >
                      {sortingOptions.map((option, index) => (
                        <p
                          key={index}
                          id={option.id}
                          className={selectedOption === option.id ? 'active' : ''}
                          style={{ fontSize: '13px', cursor: 'pointer', padding: '8px', width: '100%', margin: '0px' }}
                          onClick={() => handleSelectOption(option.id)}
                        >
                          {option.label}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              Sort by
            </div>
            
            <div className="grade-filter">
              <Select
                instanceId="grade-select"
                value={selectedGrade}
                onChange={handleGradeChange}
                options={gradeOptions}
                placeholder="Select Grade"
                styles={customStyles}
                isSearchable={false}
                components={{ DropdownIndicator: () => <FiChevronDown /> }}
                isLoading={isLoadingGrades}
              />
            </div>
          </div>
        </div>

        

        {/* Revision Items */}
        <div className="revision-items">
          {isLoading ? (
            <Loader />
          ) : filteredRevisionData.length > 0 ? (
            filteredRevisionData.map((revision, index) => (
              <div key={index} className="revision-item">
                <div className="revision-item-header">
                  <div className="revision-item-left">
                    <Image src={revision.icon} alt="Subject Icon" width={50} height={50} />
                    <div className="revision-details">
                      <h3>{revision.test_code} - {revision.test_name} - {revision.subject}</h3>
                      <p>Chapters: {revision.chapters.length.toString().padStart(2, '0')} ({revision.chapters.join(' | ')}) | <span 
                        style={{ textDecoration: 'underline', cursor: 'pointer' }}
                        onClick={() => handleViewQuestions(revision.test_id)}
                      >
                        {revision.question_count} Questions
                      </span></p>
                    </div>
                  </div>
                  <div className="revision-item-right">
                    <div className="assigned-info">
                      <Image src={BookAlt} alt="book" width={15} height={15} />
                      <span>Assigned On: {formatDateTime(revision.datetime)}</span>
                    </div>
                    <div className="grade-badge">Grade {revision.grade}</div>
                  </div>
                </div>

                <div className="assigned-to-section">
                  <h4>Assigned to</h4>
                  <div className="class-cards-container">
                    {revision.assignment_info.map((classItem, classIndex) => (
                      <div
                        key={classIndex}
                        className="revision-class-card"
                        style={{ cursor: 'pointer' }}
                        onClick={() => handleRevisionReportForClass(revision.test_id, classItem.section_id)}
                      >
                        <div className="class-info">
                          <h5>{classItem.class_name}</h5>
                          <p>Students: {classItem.students_count}</p>
                        </div>
                        <div className="class-metrics">
                          <div className="accuracy-section">
                            <span 
                              className="accuracy-label" 
                              style={{ color: getAccuracyColor(classItem.accuracy) }}
                            >
                              {Math.round(classItem.accuracy * 100)}%
                            </span>
                            <span className="metric-label">Accuracy</span>
                          </div>

                          <div className="accuracy-section">
                            <div style={{ width: 40, height: 40 }}>
                              <CircularProgressbar
                                value={Math.round(classItem.completion * 100)}
                                text={`${Math.round(classItem.completion * 100)}%`}
                                strokeWidth={12}
                                styles={buildStyles({
                                  textSize: '24px',
                                  pathColor: `#3B82F6`,
                                  textColor: '#3B82F6',
                                  trailColor: '#E2E8F0',
                                })}
                              />
                            </div>
                            <span className="metric-label">Completion</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="revision-actions">
                    {!revision.is_all_classes_assigned && (
                      <button 
                        className="modal-no-button" 
                        style={{width:'170px'}}
                        onClick={() => handleAssignMore(revision)}
                        disabled={isLoader}
                      >
                        Assign to More
                      </button>
                    )}
                    <button className="modal-yes-button" 
                    style={{width:'170px'}} 
                    onClick={() => handleRevisionReportForTest(revision.test_id, revision.assignment_info[0]?.section_id)}
                    disabled={isLoader}
                    >
                      Reports
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
              <p>No revision tests found</p>
            </div>
          )}
        </div>
      </div>
      {isLoader ? <Loader /> : ""}
    </div>
  );
};

export default Revision;
