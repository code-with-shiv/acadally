'use client';
import '../../../../public/style/teacher.css';
import React, { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import { useRouter, useSearchParams } from "next/navigation";
import { FiChevronDown, FiSearch } from "react-icons/fi";
import Select from 'react-select';
import Loader from './Loader';
import Left from '../../../../public/images/teacher/left.svg';
import ReportBadge from '../../../../public/images/teacher/ReportBadge.svg';
import ReportFlag from '../../../../public/images/teacher/ReportFlag.svg';
import { fetchRevisionStudents, assignRevisionTest } from '../../api/teacherAPI';

const RevisionAssignMore = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    
    // Get URL parameters
    const gradeParam = searchParams.get('grade');
    const courseIdParam = searchParams.get('course_id');
    const chapterIdsParam = searchParams.get('chapter_ids');
    const testIdParam = searchParams.get('test_id');
    const assignmentModeParam = searchParams.get('assignment_mode');
    const assignedSectionIdsParam = searchParams.get('assigned_section_ids');
    const assignedStudentIdsParam = searchParams.get('assigned_student_ids');
    const testNameParam = searchParams.get('test_name');
    const testCodeParam = searchParams.get('test_code');
    const subjectParam = searchParams.get('subject');
    
    const [isLoader, setIsLoader] = useState(false);
    const [assignStudentsData, setAssignStudentsData] = useState(null);
    const [assignTo, setAssignTo] = useState({ value: 'classes', label: 'Classes' });
    const [selectedClass, setSelectedClass] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedClasses, setSelectedClasses] = useState([]);
    const [selectedStudents, setSelectedStudents] = useState([]);
    const [selectAll, setSelectAll] = useState(false);
    const [filterByBadge, setFilterByBadge] = useState(false);
    const [filterByFlag, setFilterByFlag] = useState(false);
    
    // Parse already assigned IDs from URL
    const alreadyAssignedSectionIds = assignedSectionIdsParam 
        ? assignedSectionIdsParam.split(',').map(id => parseInt(id)) 
        : [];
    const alreadyAssignedStudentIds = assignedStudentIdsParam 
        ? assignedStudentIdsParam.split(',').map(id => parseInt(id)) 
        : [];
    
    // Set initial assignment mode based on URL parameter (LOCKED - cannot change)
    useEffect(() => {
        if (assignmentModeParam === 'byclasses') {
            setAssignTo({ value: 'classes', label: 'Classes' });
        } else if (assignmentModeParam === 'bystudents') {
            setAssignTo({ value: 'student', label: 'Student' });
        }
    }, [assignmentModeParam]);
    
    // Dynamic class options from API data with "All" option at the beginning
    const classOptions = useMemo(() => {
        if (!assignStudentsData || !assignStudentsData.classes) return [{ value: 'all', label: 'All' }];
        
        const allOption = { value: 'all', label: 'All' };
        const classOptionsArray = assignStudentsData.classes.map(classData => ({
            value: classData.section_id,
            label: classData.class_name
        }));
        
        return [allOption, ...classOptionsArray];
    }, [assignStudentsData]);
    
    // Custom styles for react-select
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
    
    // Fetch assign students data
    const fetchAssignStudentsData = async () => {
        try {
            setIsLoader(true);
            const chapterIds = chapterIdsParam ? chapterIdsParam.split(',').map(id => parseInt(id)) : [];
            const response = await fetchRevisionStudents(parseInt(courseIdParam), chapterIds);
            
            if (response && response.data) {
                setAssignStudentsData(response.data);
            }
        } catch (error) {
            console.error('Error fetching assign students data:', error);
        } finally {
            setIsLoader(false);
        }
    };
    
    // Fetch data on component mount
    useEffect(() => {
        if (courseIdParam && chapterIdsParam) {
            fetchAssignStudentsData();
        }
    }, [courseIdParam, chapterIdsParam]);
    
    // Set "All" as default selection when data is loaded
    useEffect(() => {
        if (assignTo.value === 'student' && assignStudentsData && !selectedClass) {
            setSelectedClass({ value: 'all', label: 'All' });
        }
    }, [assignStudentsData, assignTo.value]);
    
    // Auto-update "Select All" checkbox based on selections
    useEffect(() => {
        if (!assignStudentsData || !assignStudentsData.classes) {
            setSelectAll(false);
            return;
        }

        if (assignTo.value === 'classes') {
            // Get all class IDs (including already assigned ones)
            const allClassIds = assignStudentsData.classes.map(c => c.section_id);
            
            // Check if all classes (both new and already assigned) are in selectedClasses
            // Already assigned classes should always be in selectedClasses
            const combinedSelectedClasses = [...new Set([...selectedClasses, ...alreadyAssignedSectionIds])];
            const allSelected = allClassIds.length > 0 && allClassIds.every(id => combinedSelectedClasses.includes(id));
            setSelectAll(allSelected);
        } else {
            // For students - check if all visible/filtered students are selected
            let allStudents = [];
            
            if (selectedClass && selectedClass.value !== 'all') {
                const classData = assignStudentsData.classes.find(c => c.section_id == selectedClass.value);
                allStudents = classData ? classData.students : [];
            } else {
                allStudents = assignStudentsData.classes.flatMap(c => c.students);
            }
            
            // Apply filters
            if (searchQuery) {
                allStudents = allStudents.filter(s => 
                    s.student_name.toLowerCase().includes(searchQuery.toLowerCase())
                );
            }
            if (filterByBadge) {
                allStudents = allStudents.filter(s => s.badge);
            }
            if (filterByFlag) {
                allStudents = allStudents.filter(s => s.flag);
            }
            
            const allStudentIds = allStudents.map(s => s.student_id);
            
            // Check if all students (both new and already assigned) are selected
            const combinedSelectedStudents = [...new Set([...selectedStudents, ...alreadyAssignedStudentIds])];
            const allSelected = allStudentIds.length > 0 && allStudentIds.every(id => combinedSelectedStudents.includes(id));
            setSelectAll(allSelected);
        }
    }, [assignTo, assignStudentsData, selectedClasses, selectedStudents, selectedClass, searchQuery, filterByBadge, filterByFlag, alreadyAssignedSectionIds, alreadyAssignedStudentIds]);
    
    // Handlers
    const handleClassChange = (selectedOption) => {
        setSelectedClass(selectedOption);
    };
    
    const handleClassSelection = (sectionId) => {
        // Don't allow deselecting already assigned classes
        if (alreadyAssignedSectionIds.includes(sectionId)) return;
        
        setSelectedClasses(prev => 
            prev.includes(sectionId) 
                ? prev.filter(id => id !== sectionId)
                : [...prev, sectionId]
        );
    };
    
    const handleStudentSelection = (studentId) => {
        // Don't allow deselecting already assigned students
        if (alreadyAssignedStudentIds.includes(studentId)) return;
        
        setSelectedStudents(prev => 
            prev.includes(studentId) 
                ? prev.filter(id => id !== studentId)
                : [...prev, studentId]
        );
    };
    
    const handleSelectAll = (checked) => {
        if (assignTo.value === 'classes') {
            if (checked) {
                const allClassIds = assignStudentsData.classes.map(c => c.section_id);
                setSelectedClasses(allClassIds);
            } else {
                // Keep only already assigned classes
                setSelectedClasses(alreadyAssignedSectionIds);
            }
        } else {
            // For students
            let allStudents = [];
            if (selectedClass && selectedClass.value !== 'all') {
                const classData = assignStudentsData.classes.find(c => c.section_id == selectedClass.value);
                allStudents = classData ? classData.students : [];
            } else {
                allStudents = assignStudentsData.classes.flatMap(c => c.students);
            }
            
            // Apply filters
            if (searchQuery) {
                allStudents = allStudents.filter(s => 
                    s.student_name.toLowerCase().includes(searchQuery.toLowerCase())
                );
            }
            if (filterByBadge) {
                allStudents = allStudents.filter(s => s.badge);
            }
            if (filterByFlag) {
                allStudents = allStudents.filter(s => s.flag);
            }
            
            if (checked) {
                const allStudentIds = allStudents.map(s => s.student_id);
                setSelectedStudents([...new Set([...alreadyAssignedStudentIds, ...allStudentIds])]);
            } else {
                // Keep only already assigned students
                setSelectedStudents(alreadyAssignedStudentIds);
            }
        }
        setSelectAll(checked);
    };
    
    const handleBadgeFilter = () => {
        setFilterByBadge(prev => !prev);
        setFilterByFlag(false);
        setSelectAll(false);
    };
    
    const handleFlagFilter = () => {
        setFilterByFlag(prev => !prev);
        setFilterByBadge(false);
        setSelectAll(false);
    };
    
    const handleGoBack = () => {
        router.back();
    };
    
    const handleAssignMore = async () => {
        try {
            setIsLoader(true);
            
            // Prepare payload
            const payload = {
                revision_test_id: parseInt(testIdParam),
                test_name: testNameParam,
                assignment_mode: assignTo.value === 'classes' ? 'byclasses' : 'bystudents'
            };
            
            if (assignTo.value === 'classes') {
                // Send only newly selected classes (exclude already assigned)
                const newlySelectedClasses = selectedClasses.filter(
                    id => !alreadyAssignedSectionIds.includes(id)
                );
                payload.section_ids = newlySelectedClasses;
            } else {
                // Send only newly selected students (exclude already assigned)
                const newlySelectedStudents = selectedStudents.filter(
                    id => !alreadyAssignedStudentIds.includes(id)
                );
                payload.student_ids = newlySelectedStudents;
            }
            
            const response = await assignRevisionTest(
                payload.revision_test_id,
                payload.assignment_mode,
                assignTo.value === 'classes' ? payload.section_ids : payload.student_ids,
                payload.test_name,
                null
            );
            
            if (response && response.status === 'success') {
                router.push('/teacher/revision');
            }
        } catch (error) {
            console.error('Error assigning more:', error);
        } finally {
            setIsLoader(false);
        }
    };
    
    return (
            <div className="child-page">
                <div className="class-overview-header">
                    <div className="classheading">
                        <button onClick={handleGoBack} style={{ cursor: 'pointer' }}>
                            <Image src={Left} alt="Back Icon" width={20} height={20} />
                        </button>
                        <h2>Assign to More</h2>
                    </div>

                    {/* Only show filters for students mode */}
                    {assignTo.value === 'student' && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <div className="form-group">
                                <div className="subject-dropdown" style={{maxWidth:'200px'}}>
                                    <Select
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

                            <div style={{ position: 'relative'}}>
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={e => setSearchQuery(e.target.value)}
                                    placeholder="Search students..."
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
                        </div>
                    )}
                </div>

                <div className="classes-section">
                    
                    <div className="revision-assign-more-name">
                        <span>Test Name:</span>
                        <h3>{testNameParam ? ` ${testNameParam}` 
                            : testNameParam || 'N/A'
                        }</h3>
                    </div>



                    <div className="assigned-to-header">
                        <h3>
                            {assignStudentsData && assignTo.value === 'classes' 
                                ? `Classes (${assignStudentsData.classes ? assignStudentsData.classes.length : 0})` 
                                : assignTo.value === 'student' && selectedClass && selectedClass.value !== 'all'
                                    ? `Students from ${classOptions.find(c => c.value === selectedClass.value)?.label || 'Selected Class'}`
                                    : assignTo.value === 'student'
                                        ? 'All Students'
                                        : 'Classes'
                            }
                        </h3>

                        <div className="assignedtoFlagBadgeHeader">
                            <div className="assignedtoFlagBadgeCheckbox">
                                <input
                                    type="checkbox"
                                    checked={selectAll}
                                    onChange={(e) => handleSelectAll(e.target.checked)}
                                />
                                Select All
                            </div>

                            {assignTo.value === 'student' && (
                                <div className="assignedtoFlagBadge">
                                    <button 
                                        className={`assignedtoBadgeBtn ${filterByBadge ? 'active' : ''}`}
                                        onClick={handleBadgeFilter}
                                        disabled={filterByFlag}
                                        style={{
                                            backgroundColor: filterByBadge ? '#D1FFE5' : 'transparent',
                                            color: filterByBadge ? '#24AD60' : '#24AD60',
                                            opacity: filterByFlag ? 0.5 : 1,
                                            cursor: filterByFlag ? 'not-allowed' : 'pointer'
                                        }}
                                    >
                                        <Image src={ReportBadge} alt="Badge Icon" width={15} height={15} />
                                        Select Badged
                                    </button>
                                    <button 
                                        className={`assignedtoFlagBtn ${filterByFlag ? 'active' : ''}`}
                                        onClick={handleFlagFilter}
                                        disabled={filterByBadge}
                                        style={{
                                            backgroundColor: filterByFlag ? '#FFE2DB' : 'transparent',
                                            color: filterByFlag ? '#FD6845' : '#FD6845',
                                            opacity: filterByBadge ? 0.5 : 1,
                                            cursor: filterByBadge ? 'not-allowed' : 'pointer'
                                        }}
                                    >
                                        <Image src={ReportFlag} alt="Flag Icon" width={15} height={15} />
                                        Select Flagged
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="chapters-grid">
                        {assignStudentsData && assignStudentsData.classes ? (
                            assignTo.value === 'classes' ? (
                                (() => {
                                    // Sort classes: already assigned first, then unassigned
                                    const sortedClasses = [...assignStudentsData.classes].sort((a, b) => {
                                        const aIsAssigned = alreadyAssignedSectionIds.includes(a.section_id);
                                        const bIsAssigned = alreadyAssignedSectionIds.includes(b.section_id);
                                        
                                        // Already assigned come first
                                        if (aIsAssigned && !bIsAssigned) return -1;
                                        if (!aIsAssigned && bIsAssigned) return 1;
                                        return 0;
                                    });

                                    return sortedClasses.map((classData) => {
                                        const isAlreadyAssigned = alreadyAssignedSectionIds.includes(classData.section_id);
                                        const isSelected = selectedClasses.includes(classData.section_id) || isAlreadyAssigned;
                                        
                                        return (
                                            <div 
                                                key={classData.section_id} 
                                                className={`gen-chapter-card ${isSelected ? "genselected" : ""}`}
                                                style={{ opacity: isAlreadyAssigned ? 0.7 : 1 }}
                                            >
                                                <input 
                                                    type="checkbox" 
                                                    checked={isSelected}
                                                    onChange={() => handleClassSelection(classData.section_id)}
                                                    disabled={isAlreadyAssigned}
                                                    style={{ cursor: isAlreadyAssigned ? 'not-allowed' : 'pointer' }}
                                                />
                                                <span>{classData.class_name}</span>
                                                <p>{classData.students ? classData.students.length : 0} Students {isAlreadyAssigned ? '(Already Assigned)' : ''}</p>
                                            </div>
                                        );
                                    });
                                })()
                            ) : (
                                (() => {
                                    let studentsToShow = [];
                                    if (selectedClass && selectedClass.value !== 'all') {
                                        // Show students from specific selected class
                                        const selectedClassData = assignStudentsData.classes.find(
                                            classData => classData.section_id == selectedClass.value
                                        );
                                        studentsToShow = selectedClassData ? selectedClassData.students.map(student => ({
                                            ...student,
                                            className: selectedClassData.class_name
                                        })) : [];
                                    } else {
                                        // Show all students from all classes (when "All" is selected or no selection)
                                        studentsToShow = assignStudentsData.classes.flatMap(classData => 
                                            classData.students.map(student => ({
                                                ...student,
                                                className: classData.class_name
                                            }))
                                        );
                                    }

                                    if (searchQuery) {
                                        studentsToShow = studentsToShow.filter(student =>
                                            student.student_name.toLowerCase().includes(searchQuery.toLowerCase())
                                        );
                                    }

                                    if (filterByBadge) {
                                        studentsToShow = studentsToShow.filter(student => student.badge);
                                    }

                                    if (filterByFlag) {
                                        studentsToShow = studentsToShow.filter(student => student.flag);
                                    }

                                    if (studentsToShow.length === 0) {
                                        let message = 'No students found';
                                        if (filterByBadge && filterByFlag) {
                                            message = 'No students found with both badge and flag';
                                        } else if (filterByBadge) {
                                            message = 'No students found with badge';
                                        } else if (filterByFlag) {
                                            message = 'No students found with flag';
                                        } else if (searchQuery) {
                                            message = `No students found matching "${searchQuery}"`;
                                        }
                                        
                                        return (
                                            <div style={{ 
                                                textAlign: 'center', 
                                                color: '#949494', 
                                                padding: '40px 20px',
                                                gridColumn: '1 / -1' 
                                            }}>
                                                <p style={{ fontSize: '16px', fontWeight: '500' }}>{message}</p>
                                                {(filterByBadge || filterByFlag) && (
                                                    <p style={{ fontSize: '14px', marginTop: '10px' }}>
                                                        Try removing filters to see more students
                                                    </p>
                                                )}
                                            </div>
                                        );
                                    }

                                    // Sort students: already assigned first, then unassigned
                                    const sortedStudents = studentsToShow.sort((a, b) => {
                                        const aIsAssigned = alreadyAssignedStudentIds.includes(a.student_id);
                                        const bIsAssigned = alreadyAssignedStudentIds.includes(b.student_id);
                                        
                                        // Already assigned come first
                                        if (aIsAssigned && !bIsAssigned) return -1;
                                        if (!aIsAssigned && bIsAssigned) return 1;
                                        return 0;
                                    });

                                    return sortedStudents.map((student) => {
                                        const isAlreadyAssigned = alreadyAssignedStudentIds.includes(student.student_id);
                                        const isSelected = selectedStudents.includes(student.student_id) || isAlreadyAssigned;
                                        
                                        return (
                                            <div 
                                                key={student.student_id} 
                                                className={`gen-chapter-card ${isSelected ? "genselected" : ""}`}
                                                style={{ opacity: isAlreadyAssigned ? 0.7 : 1 }}
                                            >
                                                <div className="chapters-grid-customTopic">                    
                                                    <input 
                                                        type="checkbox" 
                                                        checked={isSelected}
                                                        onChange={() => handleStudentSelection(student.student_id)}
                                                        disabled={isAlreadyAssigned}
                                                        style={{ cursor: isAlreadyAssigned ? 'not-allowed' : 'pointer' }}
                                                    />
                                                    <div>
                                                        {student.flag && (
                                                            <Image src={ReportFlag} alt="Flag Icon" width={15} height={15} />
                                                        )}
                                                        {student.badge && (
                                                            <Image src={ReportBadge} alt="Badge Icon" width={15} height={15} />
                                                        )}
                                                    </div>
                                                </div>
                                                <span>{student.student_name}</span>
                                                {student.className && <p>{student.className} {isAlreadyAssigned ? '(Already Assigned)' : ''}</p>}
                                            </div>
                                        );
                                    });
                                })()
                            )
                        ) : (
                            <div style={{ textAlign: 'center', color: '#949494', padding: '20px' }}>
                                Loading classes and students...
                            </div>
                        )}
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '20px', gap: '10px' }}>
                    <button className="modal-no-button" style={{width:'170px'}} onClick={handleGoBack}>
                        Cancel
                    </button>
                    <button 
                        className="modal-yes-button" 
                        style={{
                            width:'170px',
                            opacity: (() => {
                                // Check if there are any newly selected items (not already assigned)
                                const hasNewClasses = selectedClasses.some(id => !alreadyAssignedSectionIds.includes(id));
                                const hasNewStudents = selectedStudents.some(id => !alreadyAssignedStudentIds.includes(id));
                                return (hasNewClasses || hasNewStudents) ? 1 : 0.5;
                            })(),
                            cursor: (() => {
                                const hasNewClasses = selectedClasses.some(id => !alreadyAssignedSectionIds.includes(id));
                                const hasNewStudents = selectedStudents.some(id => !alreadyAssignedStudentIds.includes(id));
                                return (hasNewClasses || hasNewStudents) ? 'pointer' : 'not-allowed';
                            })()
                        }}
                        onClick={handleAssignMore}
                        disabled={(() => {
                            // Disable if no new selections (only already assigned items are selected)
                            const hasNewClasses = selectedClasses.some(id => !alreadyAssignedSectionIds.includes(id));
                            const hasNewStudents = selectedStudents.some(id => !alreadyAssignedStudentIds.includes(id));
                            return !hasNewClasses && !hasNewStudents;
                        })()}
                    >
                        Assign
                    </button>
                </div>

                {isLoader && <Loader />}
            </div>
    );
};

export default RevisionAssignMore;