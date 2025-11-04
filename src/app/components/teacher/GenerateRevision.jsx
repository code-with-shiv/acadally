import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Left from "../../../../public/images/teacher/left.svg";
import Loader from "../../components/teacher/Loader";
import Ai_button from "../../../../public/images/teacher/Ai_Blue_Button.svg";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Addquestion from "../../../../public/images/teacher/addquestion.svg";
import Questiondelete from "../../../../public/images/teacher/questiondelete.svg";
import Ai_circle from "../../../../public/images/teacher/Ai_circle_button.svg";
import RightBlueArrow from "../../../../public/images/teacher/rightBlueArrow.svg";
import RevisionEdit from "../../../../public/images/teacher/revisionEdit.svg";
import Totalquestion from "../../../../public/images/teacher/totalquestion.svg";
import { FaArrowLeft , FaArrowRight , FaMinus , FaPlus} from "react-icons/fa6";
// import { FaArrowRight } from "react-icons/fa6";
import { MathJax, MathJaxContext } from "better-react-mathjax";
import { fetchGradeSubjects, fetchSubjectChapters, generateRevisionTest, fetchRevisionStudents, assignRevisionTest, fetchChapterTopics, configureRevisionQuestions, fetchChapterTopicsWithSubtopics, fetchQuestionPool, fetchReplacementQuestion } from "../../api/teacherAPI";
import Select from "react-select";
import { FiChevronDown, FiSearch } from "react-icons/fi";
// import { FaMinus } from "react-icons/fa6";
// import { FaPlus } from "react-icons/fa6";
import SuccesPopup from '../../../../public/images/teacher/SuccesPopup.svg';
import CLTIcon from '../../../../public/images/teacher/CLTIcon.svg';
import Summary1 from '../../../../public/images/teacher/Summary1.svg';
import Summary2 from '../../../../public/images/teacher/Summary2.svg';
import Summary3 from '../../../../public/images/teacher/Summary3.svg';
import CustomizeTest from "../../../../public/images/teacher/customizeTest.svg";
import ReportFlag from '../../../../public/images/teacher/ReportFlag.svg';
import ReportBadge from '../../../../public/images/teacher/ReportBadge.svg';
import { useRouter } from "next/navigation";

const GenerateRevision = () => {
  const router = useRouter();
  const [isLoader, setIsLoader] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [grades, setGrades] = useState([]);
  const [chapters, setChapters] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [modalData, setModalData] = useState({
    selectedGrade: "",
    selectedSubject: "",
    selectedSubjectId: null,
    selectedCourseId: null,
    selectedChapters: [],
    testName: "",
    assignTo: [],
    generatedQuestions: [],
  });

  const [selectedChapters, setSelectedChapters] = useState([]);
  const [isGeneratingTest, setIsGeneratingTest] = useState(false);
  const [generatedTestData, setGeneratedTestData] = useState(null);
  const [progressPercent, setProgressPercent] = useState(0);
  const [isLoadingChapters, setIsLoadingChapters] = useState(false);
  const [selectedFilterChapter, setSelectedFilterChapter] = useState(null);
  const [selectedDifficultyFilter, setSelectedDifficultyFilter] = useState(null);
  const [studentsData, setStudentsData] = useState(null);
  const [selectedClassFilter, setSelectedClassFilter] = useState(null);
  const [showAnswers, setShowAnswers] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [showConfirmAssignPopup, setShowConfirmAssignPopup] = useState(false);
  const [showCustomizeTopicsPopup, setShowCustomizeTopicsPopup] = useState(false);
  const [showCustomizeTestPopup, setShowCustomizeTestPopup] = useState(false);
  const [showAddQuestionPopup, setShowAddQuestionPopup] = useState(false);
  const [showDeleteQuestionPopup, setShowDeleteQuestionPopup] = useState(false);
  const [showChangeAssignmentTypePopup, setShowChangeAssignmentTypePopup] = useState(false);
  const [showGoBackConfirmPopup, setShowGoBackConfirmPopup] = useState(false);
  const [showRenameTestPopup, setShowRenameTestPopup] = useState(false);
  const [showAssignChaptersTopicsPopup, setShowAssignChaptersTopicsPopup] = useState(false);
  const [showChangeTabsPopup, setShowChangeTabsPopup] = useState(false);
  const [showCancelCustomizationPopup, setShowCancelCustomizationPopup] = useState(false);
  const [newTestName, setNewTestName] = useState('');
  const [pendingAssignToChange, setPendingAssignToChange] = useState(null);
  const [pendingNavigation, setPendingNavigation] = useState(null);
  const [questionToDelete, setQuestionToDelete] = useState(null);
  const [selectedChapterForCustomization, setSelectedChapterForCustomization] = useState(null);
  const [selectedTopics, setSelectedTopics] = useState({});
  const [tempSelectedTopics, setTempSelectedTopics] = useState({}); // Temporary state for popup
  const [chapterTopics, setChapterTopics] = useState([]);
  const [isLoadingTopics, setIsLoadingTopics] = useState(false);
  const [customTestConfig, setCustomTestConfig] = useState({}); // Store question counts for customize test
  const [savedTestConfig, setSavedTestConfig] = useState({}); // Saved configuration after clicking Next
  const [tempTestConfig, setTempTestConfig] = useState({}); // Backup for cancel functionality
  
  // Add Question popup state
  const [addQuestionData, setAddQuestionData] = useState({
    chapter: null,
    topic: null,
    subTopic: null,
    difficultyLevel: null
  });
  const [addQuestionOptions, setAddQuestionOptions] = useState({
    chapters: [],
    topics: [],
    subTopics: []
  });
  const [fetchedQuestion, setFetchedQuestion] = useState(null);
  const [lastTestPayload, setLastTestPayload] = useState(null);
  
  // Replace question state
  const [replacementQuestions, setReplacementQuestions] = useState({}); // {question_id: [displayed replacements]}
  const [allFetchedReplacements, setAllFetchedReplacements] = useState({}); // {question_id: [all fetched from API]}
  const [currentSlideIndex, setCurrentSlideIndex] = useState({}); // {question_id: slideIndex}
  const [isReplacingQuestion, setIsReplacingQuestion] = useState({});  // {question_id: boolean}
  




  // New state variables for assign functionality
  const [assignTo, setAssignTo] = useState({ value: 'classes', label: 'Classes' });
  const [selectedClass, setSelectedClass] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [assignStudentsData, setAssignStudentsData] = useState(null);
  
  // State for tracking selected classes and students
  const [selectedClasses, setSelectedClasses] = useState([]);
  const [selectedStudents, setSelectedStudents] = useState([]);
  
  // State for select all and filters
  const [selectAll, setSelectAll] = useState(false);
  const [filterByBadge, setFilterByBadge] = useState(false);
  const [filterByFlag, setFilterByFlag] = useState(false);

  // Dropdown options
  const assignToOptions = [
    { value: 'student', label: 'Student' },
    { value: 'classes', label: 'Classes' }
  ];

  // Dynamic class options from API data
  const classOptions = useMemo(() => {
    if (!assignStudentsData || !assignStudentsData.classes) {
      return [{ value: 'all', label: 'All' }];
    }
    
    const allOption = { value: 'all', label: 'All' };
    const classOptionsArray = assignStudentsData.classes.map(classData => ({
      value: classData.section_id,
      label: classData.class_name,
      studentCount: classData.students ? classData.students.length : 0
    }));
    
    return [allOption, ...classOptionsArray];
  }, [assignStudentsData]);

  // Handlers
  const handleAssignToChange = (selectedOption) => {
    // Check if there are any selections made
    const hasSelections = selectedClasses.length > 0 || selectedStudents.length > 0;
    
    // If selections exist and trying to change assignment type, show confirmation popup
    if (hasSelections && selectedOption.value !== assignTo.value) {
      setPendingAssignToChange(selectedOption);
      setShowChangeAssignmentTypePopup(true);
    } else {
      // No selections, directly change
      applyAssignToChange(selectedOption);
    }
  };

  // Apply the assignment type change
  const applyAssignToChange = (selectedOption) => {
    setAssignTo(selectedOption);
    setSelectedClass(null); // Reset class selection when assign to changes
    setSearchQuery(""); // Reset search when assign to changes
    setSelectedClasses([]); // Reset selected classes
    setSelectedStudents([]); // Reset selected students
    setSelectAll(false); // Reset select all
    setFilterByBadge(false); // Reset badge filter
    setFilterByFlag(false); // Reset flag filter
  };

  // Handle confirmation of assignment type change
  const handleConfirmAssignmentTypeChange = () => {
    if (pendingAssignToChange) {
      applyAssignToChange(pendingAssignToChange);
    }
    setShowChangeAssignmentTypePopup(false);
    setPendingAssignToChange(null);
  };

  // Handle cancellation of assignment type change
  const handleCancelAssignmentTypeChange = () => {
    setShowChangeAssignmentTypePopup(false);
    setPendingAssignToChange(null);
    // Keep current assignTo value (no change)
  };

  const handleClassChange = (selectedOption) => {
    setSelectedClass(selectedOption);
  };

  // Handler for class selection checkbox
  const handleClassSelection = (sectionId) => {
    setSelectedClasses(prev => 
      prev.includes(sectionId) 
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  // Handler for student selection checkbox
  const handleStudentSelection = (studentId) => {
    setSelectedStudents(prev => 
      prev.includes(studentId) 
        ? prev.filter(id => id !== studentId)
        : [...prev, studentId]
    );
  };

  // Handler for select all checkbox
  const handleSelectAll = (checked) => {
    setSelectAll(checked);
    
    if (assignTo.value === 'classes') {
      // Select/deselect all classes
      if (checked && assignStudentsData && assignStudentsData.classes) {
        const allClassIds = assignStudentsData.classes.map(classData => classData.section_id);
        setSelectedClasses(allClassIds);
      } else {
        setSelectedClasses([]);
      }
    } else {
      // Select/deselect all students (filtered or all)
      if (checked && assignStudentsData && assignStudentsData.classes) {
        let studentsToSelect = [];
        
        if (selectedClass && selectedClass.value !== 'all') {
          // Get students from selected class only
          const selectedClassData = assignStudentsData.classes.find(
            classData => classData.section_id == selectedClass.value
          );
          studentsToSelect = selectedClassData ? selectedClassData.students : [];
        } else {
          // Get all students from all classes (when "All" is selected or no selection)
          studentsToSelect = assignStudentsData.classes.flatMap(classData => classData.students);
        }
        
        // Apply search filter
        if (searchQuery) {
          studentsToSelect = studentsToSelect.filter(student =>
            student.student_name.toLowerCase().includes(searchQuery.toLowerCase())
          );
        }
        
        // Apply badge/flag filters
        if (filterByBadge) {
          studentsToSelect = studentsToSelect.filter(student => student.badge);
        }
        if (filterByFlag) {
          studentsToSelect = studentsToSelect.filter(student => student.flag);
        }
        
        const studentIds = studentsToSelect.map(student => student.student_id);
        setSelectedStudents(studentIds);
      } else {
        setSelectedStudents([]);
      }
    }
  };

  // Handler for badge filter button (mutually exclusive with flag)
  const handleBadgeFilter = () => {
    setFilterByBadge(prev => !prev);
    setFilterByFlag(false); // Disable flag when badge is selected
    setSelectAll(false); // Reset select all when filter changes
  };

  // Handler for flag filter button (mutually exclusive with badge)
  const handleFlagFilter = () => {
    setFilterByFlag(prev => !prev);
    setFilterByBadge(false); // Disable badge when flag is selected
    setSelectAll(false); // Reset select all when filter changes
  };

  // Effect to automatically update "Select All" checkbox state
  useEffect(() => {
    if (!assignStudentsData || !assignStudentsData.classes) {
      setSelectAll(false);
      return;
    }

    if (assignTo.value === 'classes') {
      // Check if all classes are selected
      const allClassIds = assignStudentsData.classes.map(classData => classData.section_id);
      const allSelected = allClassIds.length > 0 && allClassIds.every(id => selectedClasses.includes(id));
      setSelectAll(allSelected);
    } else if (assignTo.value === 'student') {
      // Check if all visible students are selected
      let studentsToCheck = [];
      
      if (selectedClass && selectedClass.value !== 'all') {
        const selectedClassData = assignStudentsData.classes.find(
          classData => classData.section_id == selectedClass.value
        );
        studentsToCheck = selectedClassData ? selectedClassData.students : [];
      } else {
        studentsToCheck = assignStudentsData.classes.flatMap(classData => classData.students);
      }
      
      // Apply search filter
      if (searchQuery) {
        studentsToCheck = studentsToCheck.filter(student =>
          student.student_name.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }
      
      // Apply badge/flag filters
      if (filterByBadge) {
        studentsToCheck = studentsToCheck.filter(student => student.badge);
      }
      if (filterByFlag) {
        studentsToCheck = studentsToCheck.filter(student => student.flag);
      }
      
      const allStudentIds = studentsToCheck.map(student => student.student_id);
      const allSelected = allStudentIds.length > 0 && allStudentIds.every(id => selectedStudents.includes(id));
      setSelectAll(allSelected);
    }
  }, [assignTo, assignStudentsData, selectedClasses, selectedStudents, selectedClass, searchQuery, filterByBadge, filterByFlag]);

  // Fetch grades from API
  const fetchGrades = async () => {
    try {
      setIsLoader(true);
      const response = await fetchGradeSubjects();
      console.log('API Response:', response);
      if (response.success && response.data) {
        setGrades(response.data);
      } else if (response.data) {
        setGrades(response.data);
      }
    } catch (error) {
      console.error('Error fetching grades:', error);
    } finally {
      setIsLoader(false);
    }
  };

  // Fetch grades on component mount
  useEffect(() => {
    fetchGrades();
  }, []);

  // Fetch chapters from API
  const fetchChapters = async (courseId) => {
    try {
      setIsLoadingChapters(true);
      const response = await fetchSubjectChapters(courseId);
      console.log('Chapters API Response:', response);
      let chaptersData = [];
      if (response.success && response.data) {
        if (Array.isArray(response.data.chapters)) {
          chaptersData = response.data.chapters;
        } else if (response.data.chapters && response.data.chapters.length > 0 && response.data.chapters[0].chapters) {
          chaptersData = response.data.chapters[0].chapters;
        } else if (Array.isArray(response.data)) {
          chaptersData = response.data;
        }
      } else if (response.data) {
        if (Array.isArray(response.data.chapters)) {
          chaptersData = response.data.chapters;
        } else if (Array.isArray(response.data)) {
          chaptersData = response.data;
        }
      }
      
      console.log('Processed chapters data:', chaptersData);
      setChapters(chaptersData);
    } catch (error) {
      console.error('Error fetching chapters:', error);
      setChapters([]);
    } finally {
      setIsLoadingChapters(false);
    }
  };

  // Reset selected subject when grade changes
  useEffect(() => {
    setSelectedSubject(null);
    setChapters([]);
    setSelectedChapters([]);
    setModalData(prev => ({
      ...prev,
      selectedSubject: "",
      selectedSubjectId: null,
      selectedCourseId: null,
      selectedChapters: []
    }));
  }, [modalData.selectedGrade]);

  // Get subjects for selected grade
  const getSubjectsForSelectedGrade = useMemo(() => {
    console.log('Getting subjects for grade:', modalData.selectedGrade);
    console.log('Available grades:', grades);
    if (!modalData.selectedGrade || !grades.length) return [];
    
    const selectedGradeData = grades.find(grade => grade.grade_name === modalData.selectedGrade);
    console.log('Selected grade data:', selectedGradeData);
    const subjects = selectedGradeData ? selectedGradeData.subjects : [];
    console.log('Subjects for selected grade:', subjects);
    return subjects;
  }, [modalData.selectedGrade, grades]);

  // Generate subject options for the dropdown (do NOT include a placeholder option here)
  // The Select component will show a placeholder via its `placeholder` prop.
  const subjectOptions = useMemo(() => {
    return (
      getSubjectsForSelectedGrade?.map((subject) => ({
        value: subject.subject_name,
        label: subject.subject_name,
        subjectId: subject.subject_id,
        courseId: subject.course_id,
      })) || []
    );
  }, [getSubjectsForSelectedGrade]);

  // Auto-select first subject when subject options are available
  useEffect(() => {
    console.log('subjectOptions changed:', subjectOptions);
    console.log('selectedSubject:', selectedSubject);
    // Auto-select the first available subject option (if any) — placeholder is handled by Select.placeholder
    if (subjectOptions.length > 0 && !selectedSubject) {
      const firstSubject = subjectOptions[0];
      console.log('Auto-selecting first subject:', firstSubject);
      if (firstSubject) {
        handleSubjectChange(firstSubject);
      }
    }
  }, [subjectOptions, selectedSubject]);

  // Handle subject dropdown change
  const handleSubjectChange = (selectedOption) => {
    console.log('Subject selected:', selectedOption);
    setSelectedSubject(selectedOption);
    setSelectedChapters([]); // Reset selected chapters when subject changes
    setModalData({ 
      ...modalData, 
      selectedSubject: selectedOption?.value || '',
      selectedSubjectId: selectedOption?.subjectId || null,
      selectedCourseId: selectedOption?.courseId || null,
      selectedChapters: []
    });
    
    // Fetch chapters for the selected subject
    if (selectedOption?.courseId) {
      fetchChapters(selectedOption.courseId);
    }
  };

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

  const handleChapterSelection = (chapterId) => {
    // Find the chapter data to check topic count
    const chapter = chapters.find(ch => ch.chapter_id == chapterId);
    
    // If chapter has 0 topics and is not already selected, open customize topics popup
    if (chapter && (!chapter.topic_ids || chapter.topic_ids.length == 0)) {
      if (!selectedChapters.includes(chapterId)) {
        handleCustomizeTopicsClick(chapter);
        return;
      }
    }
    
    setSelectedChapters(prev => {
      if (prev.includes(chapterId)) {
        // Remove chapter if already selected
        const newSelection = prev.filter(id => id !== chapterId);
        setModalData(prevData => ({ ...prevData, selectedChapters: newSelection }));
        
        // Clear saved test configuration when chapters change
        setSavedTestConfig({});
        
        return newSelection;
      } else {
        // Add chapter if not selected (max 3 chapters)
        if (prev.length < 3) {
          const newSelection = [...prev, chapterId];
          setModalData(prevData => ({ ...prevData, selectedChapters: newSelection }));
          
          // Clear saved test configuration when chapters change
          setSavedTestConfig({});
          
          return newSelection;
        } else {
          // Show toast when max limit is reached
          toast.warning("You can select a maximum of 3 chapters");
        }
        return prev;
      }
    });
  };

  // Function to generate revision test
  const handleGenerateTest = async () => {
    try {
      setIsGeneratingTest(true);
      setProgressPercent(0);
      
      // Build chapters array with required format
      const selectedChapterData = chapters.filter(chapter => 
        selectedChapters.includes(chapter.chapter_id)
      );
      
      const chaptersPayload = selectedChapterData.map(chapter => {
        console.log('Chapter data for payload:', {
          chapter_id: chapter.chapter_id,
          basic_question: chapter.basic_question,
          advance_question: chapter.advance_question,
          default_basic_question: chapter.default_basic_question,
          default_advance_question: chapter.default_advance_question
        });
        
        return {
          chapter_id: chapter.chapter_id,
          topic_ids: chapter.topic_ids || [],
          basic_question_count: chapter.basic_question !== undefined ? chapter.basic_question : (chapter.default_basic_question || 0),
          advance_question_count: chapter.advance_question !== undefined ? chapter.advance_question : (chapter.default_advance_question || 0)
        };
      });

      console.log('Final payload to API:', chaptersPayload);
      
      // Save the payload for Add Question functionality
      setLastTestPayload({
        course_id: modalData.selectedCourseId,
        chapters: chaptersPayload
      });
      
      // Start progress bar animation
      const progressInterval = setInterval(() => {
        setProgressPercent(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90; // Keep at 90% until API completes
          }
          return prev + Math.random() * 10;
        });
      }, 200);

      // Call the API with the new format
      const response = await generateRevisionTest(
        modalData.selectedCourseId, 
        chaptersPayload
      );
      
      // Complete the progress bar
      clearInterval(progressInterval);
      setProgressPercent(100);
      
      if (response && response.data) {
        setGeneratedTestData(response.data);
        
        // Fetch students data for the same course and chapters
        await fetchStudentsData();
        
        // Wait a moment to show 100% completion, then move to next step
        setTimeout(() => {
          setCurrentStep(4);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 1000);
      }
    } catch (error) {
      console.error('Error generating test:', error);
      setProgressPercent(0);
    } finally {
      setIsGeneratingTest(false);
    }
  };

  // Function to fetch students data
  const fetchStudentsData = async () => {
    try {
      const studentsResponse = await fetchRevisionStudents(modalData.selectedCourseId, selectedChapters);
      console.log('Students data:', studentsResponse);
      if (studentsResponse && studentsResponse.data) {
        setStudentsData(studentsResponse.data);
      }
    } catch (error) {
      console.error('Error fetching students data:', error);
    }
  };

  // Function to fetch assign students data for step 5
  const fetchAssignStudentsData = async () => {
    try {
      if (!modalData.selectedCourseId || !selectedChapters.length) {
        console.log('Missing course ID or chapters for assign students fetch');
        return;
      }
      
      const studentsResponse = await fetchRevisionStudents(modalData.selectedCourseId, selectedChapters);
      console.log('Assign Students data:', studentsResponse);
      if (studentsResponse && studentsResponse.data) {
        setAssignStudentsData(studentsResponse.data);
      }
    } catch (error) {
      console.error('Error fetching assign students data:', error);
    }
  };

  // Get chapter name by chapter_id
  const getChapterName = (chapterId) => {
    const chapter = generatedTestData?.meta?.chapter_summary?.find(ch => ch.chapter_id === chapterId);
    return chapter ? chapter.name : '';
  };

  // Filter questions based on selected chapter and difficulty
  const getFilteredQuestions = () => {
    if (!generatedTestData?.questions) return [];
    
    let filteredQuestions = generatedTestData.questions;
    
    // Filter by chapter if selected
    if (selectedFilterChapter !== null) {
      filteredQuestions = filteredQuestions.filter(question => 
        question.chapter_id === selectedFilterChapter
      );
    }
    
    // Filter by difficulty if selected
    if (selectedDifficultyFilter) {
      filteredQuestions = filteredQuestions.filter(question => 
        question.level === selectedDifficultyFilter
      );
    }
    
    return filteredQuestions;
  };

  // Handle chapter filter click
  const handleChapterFilterClick = (chapterId) => {
    setSelectedFilterChapter(selectedFilterChapter === chapterId ? null : chapterId);
  };

  // Handle difficulty filter click
  const handleDifficultyFilterClick = (difficulty) => {
    setSelectedDifficultyFilter(selectedDifficultyFilter === difficulty ? null : difficulty);
  };

  // Calculate total students from all classes
  const getTotalStudentsCount = () => {
    if (assignTo.value === 'classes') {
      // Count students only from selected classes
      if (!assignStudentsData || !assignStudentsData.classes) return 0;
      return assignStudentsData.classes
        .filter(classData => selectedClasses.includes(classData.section_id))
        .reduce((total, classData) => {
          return total + (classData.students ? classData.students.length : 0);
        }, 0);
    } else {
      // Count selected individual students
      return selectedStudents.length;
    }
  };


  // Reset difficulty/chapter filters whenever you leave the review step (4)
  useEffect(() => {
    if (currentStep !== 4) {
      setSelectedDifficultyFilter(null);
      setSelectedFilterChapter(null);
    }
  }, [currentStep]);

  // Fetch assign students data when reaching step 5
  useEffect(() => {
    if (currentStep === 5) {
      fetchAssignStudentsData();
    }
  }, [currentStep, modalData.selectedCourseId, selectedChapters]);
  
  // Set "All" as default selection when data is loaded in step 5
  useEffect(() => {
    if (currentStep === 5 && assignTo.value === 'student' && assignStudentsData && !selectedClass) {
      setSelectedClass({ value: 'all', label: 'All' });
    }
  }, [currentStep, assignStudentsData, assignTo.value]);

  // Intercept navigation when in steps 4, 5, or 6
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (currentStep === 4 || currentStep === 5 || currentStep === 6) {
        e.preventDefault();
        e.returnValue = '';
        return '';
      }
    };

    const handleRouteChange = () => {
      if (currentStep === 4 || currentStep === 5 || currentStep === 6) {
        const confirmLeave = window.confirm('Changing tabs will cause all your selections to be removed. Proceed anyway?');
        if (!confirmLeave) {
          window.history.pushState(null, '', window.location.pathname);
        }
      }
    };

    // Store the current step in sessionStorage so Sidebar can check it
    if (currentStep === 4 || currentStep === 5 || currentStep === 6) {
      sessionStorage.setItem('generateRevisionInProgress', 'true');
      sessionStorage.setItem('generateRevisionStep', currentStep.toString());
    } else {
      sessionStorage.removeItem('generateRevisionInProgress');
      sessionStorage.removeItem('generateRevisionStep');
    }

    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('popstate', handleRouteChange);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, [currentStep]);

  // Listen for custom navigation event from Sidebar
  useEffect(() => {
    const handleNavigationRequest = (e) => {
      if (currentStep === 4 || currentStep === 5 || currentStep === 6) {
        e.preventDefault();
        setPendingNavigation(e.detail.path);
        setShowChangeTabsPopup(true);
      }
    };

    window.addEventListener('requestNavigation', handleNavigationRequest);

    return () => {
      window.removeEventListener('requestNavigation', handleNavigationRequest);
    };
  }, [currentStep]);

  // Cleanup sessionStorage when component unmounts
  useEffect(() => {
    return () => {
      sessionStorage.removeItem('generateRevisionInProgress');
      sessionStorage.removeItem('generateRevisionStep');
    };
  }, []);

  // Handle customize topics popup
  const handleCustomizeTopicsClick = async (chapter) => {
    setSelectedChapterForCustomization(chapter);
    setShowCustomizeTopicsPopup(true);
    setIsLoadingTopics(true);
    
    try {
      const response = await fetchChapterTopics(modalData.selectedCourseId, chapter.chapter_id);
      if (response.status == 'success') {
        setChapterTopics(response.data.topics);
        
        // Determine the initial topic selection
        let initialTopicIds = [];
        
        // Priority 1: Check if chapter has topic_ids in state
        if (selectedTopics[chapter.chapter_id] && selectedTopics[chapter.chapter_id].length > 0) {
          initialTopicIds = selectedTopics[chapter.chapter_id];
        }
        // Priority 2: If chapter has topic_ids from the chapters state, use those
        else if (chapter.topic_ids && chapter.topic_ids.length > 0) {
          initialTopicIds = chapter.topic_ids;
        }
        // Priority 3: Initialize with is_assigned_to_all topics
        else {
          initialTopicIds = response.data.topics
            .filter(topic => topic.is_assigned_to_all)
            .map(topic => topic.topic_id);
        }
        
        // Set both main and temporary state with the initial values
        setSelectedTopics(prev => ({
          ...prev,
          [chapter.chapter_id]: initialTopicIds
        }));
        
        setTempSelectedTopics({
          [chapter.chapter_id]: initialTopicIds
        });
      }
    } catch (error) {
      console.error('Error fetching chapter topics:', error);
    } finally {
      setIsLoadingTopics(false);
    }
  };

  // Handle topic selection in popup (uses temporary state)
  const handleTopicSelection = (chapterId, topicId) => {
    setTempSelectedTopics(prev => {
      const chapterTopics = prev[chapterId] || [];
      const isSelected = chapterTopics.includes(topicId);
      
      if (isSelected) {
        return {
          ...prev,
          [chapterId]: chapterTopics.filter(id => id !== topicId)
        };
      } else {
        return {
          ...prev,
          [chapterId]: [...chapterTopics, topicId]
        };
      }
    });
  };

  // Handle select all topics (uses temporary state)
  const handleSelectAllTopics = (chapterId) => {
    const allTopicIds = chapterTopics.map(topic => topic.topic_id);
    
    setTempSelectedTopics(prev => {
      const currentChapterTopics = prev[chapterId] || [];
      // Check if ALL topics (including assigned ones) are currently selected
      const allTopicsSelected = allTopicIds.every(id => currentChapterTopics.includes(id));
      
      if (allTopicsSelected) {
        // Unselect all topics (including assigned ones)
        return {
          ...prev,
          [chapterId]: []
        };
      } else {
        // Select all topics (including assigned ones)
        return {
          ...prev,
          [chapterId]: allTopicIds
        };
      }
    });
  };

  // Apply topic selection
  const handleApplyTopicSelection = async () => {
    if (!selectedChapterForCustomization) return;
    
    try {
      // Get selected topic IDs for the current chapter from temporary state
      const chapterId = selectedChapterForCustomization.chapter_id;
      const selectedTopicIds = tempSelectedTopics[chapterId] || [];
      
      // Call the API to configure questions
      const response = await configureRevisionQuestions(
        modalData.selectedCourseId,
        [{
          chapter_id: chapterId,
          topic_ids: selectedTopicIds
        }]
      );
      
      if (response && response.data) {
        // Commit temporary state to main state
        setSelectedTopics(prev => ({
          ...prev,
          [chapterId]: selectedTopicIds
        }));
        
        // Get the question configuration from the response
        const chapterConfig = response.data.chapters.find(ch => ch.chapter_id === chapterId);
        
        // Update the chapters state with the new topic_ids and question configuration
        setChapters(prevChapters => 
          prevChapters.map(chapter => 
            chapter.chapter_id === chapterId 
              ? { 
                  ...chapter, 
                  topic_ids: selectedTopicIds,
                  default_basic_question: chapterConfig?.default_basic_question || 0,
                  default_advance_question: chapterConfig?.default_advance_question || 0,
                  basic_question: chapterConfig?.default_basic_question || 0,
                  advance_question: chapterConfig?.default_advance_question || 0,
                  min_question: chapterConfig?.min_question || 0,
                  max_question: chapterConfig?.max_question || 0,
                  default_question: chapterConfig?.default_question || 0
                }
              : chapter
          )
        );
        
        // If topics were selected and chapter is not already selected, select it now
        if (selectedTopicIds.length > 0 && !selectedChapters.includes(chapterId)) {
          // Check if we can add more chapters (max 3)
          if (selectedChapters.length < 3) {
            const newSelection = [...selectedChapters, chapterId];
            setSelectedChapters(newSelection);
            setModalData(prevData => ({ 
              ...prevData, 
              selectedChapters: newSelection 
            }));
          }
        }
        // If no topics are selected (count is 0) and chapter is selected, uncheck it
        else if (selectedTopicIds.length === 0 && selectedChapters.includes(chapterId)) {
          const newSelection = selectedChapters.filter(id => id !== chapterId);
          setSelectedChapters(newSelection);
          setModalData(prevData => ({ 
            ...prevData, 
            selectedChapters: newSelection 
          }));
        }
        
        // Clear saved test configuration for ONLY this specific chapter (keep other chapters' config)
        setSavedTestConfig(prev => {
          const updated = { ...prev };
          delete updated[chapterId]; // Remove only this chapter's saved config
          return updated;
        });
      }
      
      setShowCustomizeTopicsPopup(false);
      setSelectedChapterForCustomization(null);
      setTempSelectedTopics({}); // Clear temporary state
    } catch (error) {
      console.error('Error applying topic selection:', error);
      // Still close the popup even if there's an error
      setShowCustomizeTopicsPopup(false);
      setSelectedChapterForCustomization(null);
      setTempSelectedTopics({}); // Clear temporary state
    }
  };

  // Calculate total questions from customTestConfig
  const calculateTotalQuestions = () => {
    let totalBasic = 0;
    let totalAdvance = 0;
    
    Object.values(customTestConfig).forEach(config => {
      if (config.basic_enabled) totalBasic += config.basic_question;
      if (config.advance_enabled) totalAdvance += config.advance_question;
    });
    
    return {
      total: totalBasic + totalAdvance,
      basic: totalBasic,
      advance: totalAdvance
    };
  };

  // Handle increase question count
  const handleIncreaseQuestion = (chapterId, questionType) => {
    setCustomTestConfig(prev => {
      const chapterConfig = prev[chapterId];
      if (!chapterConfig) return prev;
      
      const currentTotal = chapterConfig.basic_question + chapterConfig.advance_question;
      if (currentTotal >= chapterConfig.max_question) return prev;
      
      const newValue = chapterConfig[questionType] + 1;
      const enabledField = questionType == 'basic_question' ? 'basic_enabled' : 'advance_enabled';
      
      return {
        ...prev,
        [chapterId]: {
          ...chapterConfig,
          [questionType]: newValue,
          [enabledField]: true // Auto-check the checkbox when count increases
        }
      };
    });
  };

  // Handle decrease question count
  const handleDecreaseQuestion = (chapterId, questionType) => {
    setCustomTestConfig(prev => {
      const chapterConfig = prev[chapterId];
      if (!chapterConfig) return prev;
      
      if (chapterConfig[questionType] <= 0) return prev;
      
      const newValue = chapterConfig[questionType] - 1;
      const otherType = questionType == 'basic_question' ? 'advance_question' : 'basic_question';
      const otherEnabledField = questionType == 'basic_question' ? 'advance_enabled' : 'basic_enabled';
      const totalAfterDecrease = newValue + chapterConfig[otherType];
      
      if (totalAfterDecrease < chapterConfig.min_question) return prev;
      
      // Prevent decreasing to 0 if the other type is already at 0 (at least one type must have questions)
      if (newValue == 0) {
        const otherEnabled = chapterConfig[otherEnabledField] && chapterConfig[otherType] > 0;
        if (!otherEnabled) {
          // Cannot have both types at 0, return without changes
          return prev;
        }
      }
      
      const enabledField = questionType === 'basic_question' ? 'basic_enabled' : 'advance_enabled';
      
      return {
        ...prev,
        [chapterId]: {
          ...chapterConfig,
          [questionType]: newValue,
          [enabledField]: newValue > 0 // Auto-uncheck if count reaches 0
        }
      };
    });
  };

  // Handle chapter checkbox toggle
  const handleChapterCheckboxToggle = (chapterId, questionType) => {
    setCustomTestConfig(prev => {
      const chapterConfig = prev[chapterId];
      if (!chapterConfig) return prev;
      
      const enabledField = questionType == 'basic_question' ? 'basic_enabled' : 'advance_enabled';
      const otherEnabledField = questionType == 'basic_question' ? 'advance_enabled' : 'basic_enabled';
      const otherQuestionType = questionType == 'basic_question' ? 'advance_question' : 'basic_question';
      const prevValueField = questionType == 'basic_question' ? 'prev_basic_question' : 'prev_advance_question';
      
      const currentlyEnabled = chapterConfig[enabledField] && chapterConfig[questionType] > 0;
      const newEnabledState = !currentlyEnabled;
      
      // Prevent unchecking if the other type is already unchecked (at least one must be checked)
      if (!newEnabledState) {
        const otherEnabled = chapterConfig[otherEnabledField] && chapterConfig[otherQuestionType] > 0;
        if (!otherEnabled) {
          // Cannot uncheck both types, return without changes
          return prev;
        }
      }
      
      // Get default value from chapters
      const defaultValue = questionType == 'basic_question' 
        ? chapters.find(ch => ch.chapter_id == chapterId)?.default_basic_question || 0
        : chapters.find(ch => ch.chapter_id == chapterId)?.default_advance_question || 0;
      
      let newQuestionValue = 0;
      let prevValue = chapterConfig[prevValueField];
      
      if (newEnabledState) {
        // Enabling: restore previous value or use default
        const currentOtherTypeCount = chapterConfig[otherQuestionType];
        const availableQuestions = chapterConfig.max_question - currentOtherTypeCount;
        const desiredValue = prevValue || defaultValue;
        
        // Set to the minimum of desired value and available questions
        newQuestionValue = Math.min(Math.max(desiredValue, 1), availableQuestions);
      } else {
        // Disabling: store current value before setting to 0
        prevValue = chapterConfig[questionType] > 0 ? chapterConfig[questionType] : defaultValue;
        newQuestionValue = 0;
      }
      
      return {
        ...prev,
        [chapterId]: {
          ...chapterConfig,
          [enabledField]: newEnabledState,
          [questionType]: newQuestionValue,
          [prevValueField]: prevValue // Store previous value
        }
      };
    });
  };

  // Handle total checkbox toggle (applies to all chapters)
  const handleTotalCheckboxToggle = (questionType) => {
    setCustomTestConfig(prev => {
      const updated = { ...prev };
      const enabledField = questionType === 'basic_question' ? 'basic_enabled' : 'advance_enabled';
      const otherEnabledField = questionType === 'basic_question' ? 'advance_enabled' : 'basic_enabled';
      const otherQuestionType = questionType === 'basic_question' ? 'advance_question' : 'basic_question';
      const prevValueField = questionType === 'basic_question' ? 'prev_basic_question' : 'prev_advance_question';
      
      // Check if any chapter has this type enabled with count > 0
      const anyEnabled = Object.values(updated).some(config => config[enabledField] && config[questionType] > 0);
      const newEnabledState = !anyEnabled;
      
      // Prevent unchecking if ALL chapters have the other type disabled
      if (!newEnabledState) {
        const allOtherDisabled = Object.values(updated).every(config => 
          !config[otherEnabledField] || config[otherQuestionType] === 0
        );
        if (allOtherDisabled) {
          // Cannot uncheck both types for all chapters, return without changes
          return prev;
        }
      }
      
      // Update all chapters
      Object.keys(updated).forEach(chapterId => {
        const chapterConfig = updated[chapterId];
        
        // Check if this specific chapter has the other type enabled
        const otherTypeEnabled = chapterConfig[otherEnabledField] && chapterConfig[otherQuestionType] > 0;
        
        // Only update if we're enabling OR if the other type is enabled
        if (newEnabledState || otherTypeEnabled) {
          const defaultValue = questionType === 'basic_question' 
            ? chapters.find(ch => ch.chapter_id == chapterId)?.default_basic_question || 0
            : chapters.find(ch => ch.chapter_id == chapterId)?.default_advance_question || 0;
          
          let newQuestionValue = 0;
          let prevValue = chapterConfig[prevValueField];
          
          if (newEnabledState) {
            // Enabling: restore previous value or use default
            const currentOtherTypeCount = chapterConfig[otherQuestionType];
            const availableQuestions = chapterConfig.max_question - currentOtherTypeCount;
            const desiredValue = prevValue || defaultValue;
            
            // Set to the minimum of desired value and available questions
            newQuestionValue = Math.min(Math.max(desiredValue, 1), availableQuestions);
          } else {
            // Disabling: store current value before setting to 0
            prevValue = chapterConfig[questionType] > 0 ? chapterConfig[questionType] : defaultValue;
            newQuestionValue = 0;
          }
          
          updated[chapterId] = {
            ...updated[chapterId],
            [enabledField]: newEnabledState,
            [questionType]: newQuestionValue,
            [prevValueField]: prevValue // Store previous value
          };
        }
      });
      
      return updated;
    });
  };

  // Handle Customize Test button click
  const handleCustomizeTestClick = async () => {
    try {
      // Get selected chapters data
      const selectedChapterData = chapters.filter(chapter => 
        selectedChapters.includes(chapter.chapter_id)
      );
      
      // Build the chapters array with chapter_id and topic_ids
      const chaptersPayload = selectedChapterData.map(chapter => ({
        chapter_id: chapter.chapter_id,
        topic_ids: chapter.topic_ids || []
      }));
      
      // Call the API to get question configuration for all selected chapters
      const response = await configureRevisionQuestions(
        modalData.selectedCourseId,
        chaptersPayload
      );
      
      if (response && response.data && response.data.chapters) {
        // Initialize customTestConfig with the response data
        const testConfig = {};
        response.data.chapters.forEach(chapterConfig => {
          const chapterId = chapterConfig.chapter_id;
          
          // Check if this chapter has saved configuration
          if (savedTestConfig[chapterId]) {
            // Use saved configuration for this chapter
            testConfig[chapterId] = savedTestConfig[chapterId];
          } else {
            // Use fresh API defaults for this chapter (new or topics changed)
            testConfig[chapterId] = {
              basic_question: chapterConfig.default_basic_question || 0,
              advance_question: chapterConfig.default_advance_question || 0,
              min_question: chapterConfig.min_question || 0,
              max_question: chapterConfig.max_question || 0,
              default_question: chapterConfig.default_question || 0,
              basic_enabled: true,
              advance_enabled: true
            };
          }
        });
        
        setCustomTestConfig(testConfig);
        
        // Save backup for cancel functionality
        setTempTestConfig(JSON.parse(JSON.stringify(testConfig)));
        
        // Update all chapters with their question configurations and icons
        setChapters(prevChapters => 
          prevChapters.map(chapter => {
            // Find if this chapter has configuration in the response
            const chapterConfig = response.data.chapters.find(ch => ch.chapter_id === chapter.chapter_id);
            
            if (chapterConfig) {
              return {
                ...chapter,
                icon: chapterConfig.icon || chapter.icon, // Add icon from API
                default_basic_question: chapterConfig.default_basic_question || 0,
                default_advance_question: chapterConfig.default_advance_question || 0,
                min_question: chapterConfig.min_question || 0,
                max_question: chapterConfig.max_question || 0,
                default_question: chapterConfig.default_question || 0
              };
            }
            return chapter;
          })
        );
      }
      
      // Open the customize test popup
      setShowCustomizeTestPopup(true);
    } catch (error) {
      console.error('Error fetching question configuration:', error);
      // Still open the popup even if there's an error
      setShowCustomizeTestPopup(true);
    }
  };

  // Handle Apply/Next button in Customize Test popup
  const handleApplyCustomTestConfig = async () => {
    console.log('Applying custom test config:', customTestConfig);
    
    // Save the current configuration
    setSavedTestConfig(JSON.parse(JSON.stringify(customTestConfig)));
    
    // Update chapters with the customized question counts
    setChapters(prevChapters => 
      prevChapters.map(chapter => {
        const config = customTestConfig[chapter.chapter_id];
        if (config) {
          console.log(`Updating chapter ${chapter.chapter_id}:`, {
            basic_question: config.basic_question,
            advance_question: config.advance_question
          });
          return {
            ...chapter,
            // Use the actual count from config (which is already 0 when checkbox unchecked)
            basic_question: config.basic_question,
            advance_question: config.advance_question
          };
        }
        return chapter;
      })
    );
    
    // Close the popup
    setShowCustomizeTestPopup(false);
    
    // Move to step 3 and generate test with customized configuration
    setCurrentStep(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Call the generate test API with customized configuration
    try {
      setIsGeneratingTest(true);
      setProgressPercent(0);
      
      // Build chapters array with customized configuration
      const chaptersPayload = Object.keys(customTestConfig)
        .filter(chapterId => selectedChapters.includes(parseInt(chapterId)))
        .map(chapterId => {
          const config = customTestConfig[chapterId];
          const chapter = chapters.find(ch => ch.chapter_id === parseInt(chapterId));
          
          console.log('Chapter data for customized payload:', {
            chapter_id: parseInt(chapterId),
            basic_question: config.basic_question,
            advance_question: config.advance_question
          });
          
          return {
            chapter_id: parseInt(chapterId),
            topic_ids: chapter?.topic_ids || [],
            basic_question_count: config.basic_question,
            advance_question_count: config.advance_question
          };
        });

      console.log('Final customized payload to API:', chaptersPayload);
      
      // Save the payload for Add Question functionality
      setLastTestPayload({
        course_id: modalData.selectedCourseId,
        chapters: chaptersPayload
      });
      
      // Start progress bar animation
      const progressInterval = setInterval(() => {
        setProgressPercent(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90; // Keep at 90% until API completes
          }
          return prev + Math.random() * 10;
        });
      }, 200);

      // Call the API with the customized configuration
      const response = await generateRevisionTest(
        modalData.selectedCourseId, 
        chaptersPayload
      );
      
      // Complete the progress bar
      clearInterval(progressInterval);
      setProgressPercent(100);
      
      if (response && response.data) {
        setGeneratedTestData(response.data);
        
        // Fetch students data for the same course and chapters
        await fetchStudentsData();
        
        // Wait a moment to show 100% completion, then move to next step
        setTimeout(() => {
          setCurrentStep(4);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 1000);
      }
    } catch (error) {
      console.error('Error generating test with custom config:', error);
      setProgressPercent(0);
      setCurrentStep(2); // Go back to step 2 on error
    } finally {
      setIsGeneratingTest(false);
    }
  };

  // Handle Cancel button in Customize Test popup
  const handleCancelCustomTestConfig = () => {
    // Show confirmation popup instead of directly closing
    setShowCancelCustomizationPopup(true);
  };

  // Handle confirming cancel customization
  const handleConfirmCancelCustomization = () => {
    // Restore the backup configuration (discard changes)
    setCustomTestConfig(JSON.parse(JSON.stringify(tempTestConfig)));
    
    // Close both popups
    setShowCancelCustomizationPopup(false);
    setShowCustomizeTestPopup(false);
  };

  // Handle canceling the cancel customization (stay in customize popup)
  const handleCancelCancelCustomization = () => {
    // Just close the confirmation popup, keep customize popup open
    setShowCancelCustomizationPopup(false);
  };

  // Handle opening Add Question popup
  const handleOpenAddQuestionPopup = () => {
    if (!lastTestPayload) {
      console.error('No test payload available');
      return;
    }

    // Build chapter options from last test payload
    const chapterOptions = lastTestPayload.chapters.map(chapterData => {
      const chapterInfo = chapters.find(ch => ch.chapter_id == chapterData.chapter_id);
      return {
        value: chapterData.chapter_id,
        label: chapterInfo?.chapter_name || `Chapter ${chapterData.chapter_id}`,
        topic_ids: chapterData.topic_ids
      };
    });

    setAddQuestionOptions(prev => ({
      ...prev,
      chapters: chapterOptions
    }));

    setShowAddQuestionPopup(true);
  };

  // Handle chapter selection in Add Question popup
  const handleAddQuestionChapterChange = async (selectedChapter) => {
    setAddQuestionData({
      chapter: selectedChapter,
      topic: null,
      subTopic: null,
      difficultyLevel: null
    });
    setFetchedQuestion(null);

    if (!selectedChapter || !lastTestPayload) return;

    try {
      // Fetch topics with subtopics for the selected chapter
      const response = await fetchChapterTopicsWithSubtopics(
        lastTestPayload.course_id,
        selectedChapter.value
      );

      if (response && response.data && response.data.topics) {
        // Filter topics to only show those in the selected topic_ids
        const selectedTopicIds = selectedChapter.topic_ids || [];
        const filteredTopics = response.data.topics.filter(topic =>
          selectedTopicIds.includes(topic.topic_id)
        );

        // Build topic options
        const topicOptions = filteredTopics.map(topic => ({
          value: topic.topic_id,
          label: topic.topic_name,
          lu_list: topic.lu_list || []
        }));

        setAddQuestionOptions(prev => ({
          ...prev,
          topics: topicOptions,
          subTopics: []
        }));
      }
    } catch (error) {
      console.error('Error fetching topics:', error);
    }
  };

  // Handle topic selection in Add Question popup
  const handleAddQuestionTopicChange = (selectedTopic) => {
    setAddQuestionData(prev => ({
      ...prev,
      topic: selectedTopic,
      subTopic: null,
      difficultyLevel: null
    }));
    setFetchedQuestion(null);

    if (!selectedTopic) {
      setAddQuestionOptions(prev => ({ ...prev, subTopics: [] }));
      return;
    }

    // Build subtopic options from lu_list
    const subTopicOptions = selectedTopic.lu_list.map(lu => ({
      value: lu.lu_id,
      label: lu.lu_name
    }));

    setAddQuestionOptions(prev => ({
      ...prev,
      subTopics: subTopicOptions
    }));
  };

  // Handle fetching question from pool
  const handleFetchQuestion = async () => {
    if (!addQuestionData.subTopic || !addQuestionData.difficultyLevel) {
      console.error('SubTopic and Difficulty Level are required');
      return;
    }

    try {
      const response = await fetchQuestionPool(
        addQuestionData.subTopic.value,
        addQuestionData.difficultyLevel.value
      );

      if (response && response.data && response.data.questions && response.data.questions.length > 0) {
        setFetchedQuestion(response.data.questions[0]);
      }
    } catch (error) {
      console.error('Error fetching question:', error);
    }
  };

  // Handle Add button click in Add Question popup
  const handleAddQuestionSubmit = async () => {
    // Validate all fields are selected
    if (!addQuestionData.subTopic || !addQuestionData.difficultyLevel) {
      console.error('SubTopic and Difficulty Level are required');
      return;
    }

    // Check max question limit for the selected chapter
    const selectedChapterId = addQuestionData.chapter.value;
    const currentChapterQuestionCount = generatedTestData.questions.filter(
      q => q.chapter_id === selectedChapterId
    ).length;

    // Find max question limit for this specific chapter from question_configuration array
    const chapterConfig = generatedTestData?.question_configuration?.find(
      config => config.chapter_id === selectedChapterId
    );
    const maxQuestionsPerChapter = chapterConfig?.max_question;
    
    if (currentChapterQuestionCount >= maxQuestionsPerChapter) {
      toast.error("Maximum question limit for this chapter has been reached");
      return;
    }

    try {
      // Fetch question from pool
      const response = await fetchQuestionPool(
        addQuestionData.subTopic.value,
        addQuestionData.difficultyLevel.value === 'basic' ? 1 : 2
      );

      if (response && response.data && response.data.questions && response.data.questions.length > 0) {
        const newQuestion = response.data.questions[0];
        
        // Add chapter_id and icon to the question
        const chapterInfo = chapters.find(ch => ch.chapter_id === addQuestionData.chapter.value);
        newQuestion.chapter_id = addQuestionData.chapter.value;
        newQuestion.icon = chapterInfo?.icon || CLTIcon;
        
        // Add the question to generated test data (at the beginning)
        setGeneratedTestData(prev => {
          if (!prev || !prev.questions) return prev;

          // Add new question at the TOP of the array
          const updatedQuestions = [newQuestion, ...prev.questions];
          
          // Update chapter_summary with new counts per chapter
          const updatedChapterSummary = prev.meta.chapter_summary.map(chapterSum => {
            const chapterQuestionsCount = updatedQuestions.filter(
              q => q.chapter_id === chapterSum.chapter_id
            ).length;
            
            return {
              ...chapterSum,
              chapter_question_count: chapterQuestionsCount
            };
          });
          
          // Update meta counts
          const updatedMeta = {
            ...prev.meta,
            total_question_count: updatedQuestions.length,
            basic_questions_count: updatedQuestions.filter(q => q.level === 'basic').length,
            advance_questions_count: updatedQuestions.filter(q => q.level === 'advanced').length,
            chapter_summary: updatedChapterSummary
          };

          return {
            ...prev,
            questions: updatedQuestions,
            meta: updatedMeta
          };
        });

        console.log('Question added successfully');
        
        // Show success toast
        toast.success("Question added successfully!");
        
        // Close popup and reset
        setShowAddQuestionPopup(false);
        setAddQuestionData({
          chapter: null,
          topic: null,
          subTopic: null,
          difficultyLevel: null
        });
        setFetchedQuestion(null);
      } else {
        // No questions available
        toast.warning("No questions available for the selected criteria");
      }
    } catch (error) {
      console.error('Error fetching and adding question:', error);
      
      // Show error toast
      toast.error("Failed to add question. Please try again.");
      return;
    }
  };

  // Handle delete question button click
  const handleDeleteQuestionClick = (question) => {
    setQuestionToDelete(question);
    setShowDeleteQuestionPopup(true);
  };

  // Handle confirm delete question
  const handleConfirmDeleteQuestion = () => {
    if (!questionToDelete) return;

    // Check minimum question limit for the chapter
    const chapterQuestionCount = generatedTestData.questions.filter(
      q => q.chapter_id === questionToDelete.chapter_id
    ).length;

    // Find min question limit for this specific chapter from question_configuration array
    const chapterConfig = generatedTestData?.question_configuration?.find(
      config => config.chapter_id == questionToDelete.chapter_id
    );
    const minQuestionsPerChapter = chapterConfig?.min_question;

    if (chapterQuestionCount <= minQuestionsPerChapter) {
      toast.error(`Cannot delete question. Minimum ${minQuestionsPerChapter} question per chapter required.`);
      setShowDeleteQuestionPopup(false);
      setQuestionToDelete(null);
      return;
    }

    setGeneratedTestData(prev => {
      if (!prev || !prev.questions) return prev;

      // Remove the question from the array
      const updatedQuestions = prev.questions.filter(
        q => q.question_id !== questionToDelete.question_id
      );

      // Update chapter_summary with new counts per chapter
      const updatedChapterSummary = prev.meta.chapter_summary.map(chapterSum => {
        const chapterQuestionsCount = updatedQuestions.filter(
          q => q.chapter_id === chapterSum.chapter_id
        ).length;
        
        return {
          ...chapterSum,
          chapter_question_count: chapterQuestionsCount
        };
      });

      // Update meta counts
      const updatedMeta = {
        ...prev.meta,
        total_question_count: updatedQuestions.length,
        basic_questions_count: updatedQuestions.filter(q => q.level === 'basic').length,
        advance_questions_count: updatedQuestions.filter(q => q.level === 'advanced').length,
        chapter_summary: updatedChapterSummary
      };

      return {
        ...prev,
        questions: updatedQuestions,
        meta: updatedMeta
      };
    });

    // Show success toast
    toast.success("Question deleted successfully!");

    // Close popup and reset
    setShowDeleteQuestionPopup(false);
    setQuestionToDelete(null);
  };




  // Handle Replace button click
  const handleReplaceQuestionClick = async (question) => {
    const questionId = question.question_id;
    
    // Check if we already have all fetched replacements stored
    const fetchedReplacements = allFetchedReplacements[questionId];
    const currentDisplayedCount = replacementQuestions[questionId]?.length || 0;
    
    if (fetchedReplacements && fetchedReplacements.length > 0) {
      // We have fetched replacements from API
      
      // Check if we can show more
      if (currentDisplayedCount < fetchedReplacements.length) {
        // Add one more replacement to display
        const nextReplacement = fetchedReplacements[currentDisplayedCount];
        
        setReplacementQuestions(prev => ({
          ...prev,
          [questionId]: [...(prev[questionId] || []), nextReplacement]
        }));
        
        setIsReplacingQuestion(prev => ({ ...prev, [questionId]: true }));
        
        // Move to the newly added replacement
        setCurrentSlideIndex(prev => ({
          ...prev,
          [questionId]: currentDisplayedCount + 1
        }));
        
        console.log(`Showing replacement ${currentDisplayedCount + 1} of ${fetchedReplacements.length}`);
        return;
      } else {
        // Already showing all fetched replacements
        console.log('All replacements already displayed');
        return;
      }
    }

    // No fetched replacements yet, fetch from API
    try {
      setIsLoader(true);
      setIsReplacingQuestion(prev => ({ ...prev, [questionId]: true }));
      
      // Fetch ALL replacement questions from API
      const response = await fetchReplacementQuestion(
        question.lu_id,
        question.level == 'basic' ? 1 : 2,
        questionId
      );

      if (response && response.data && response.data.questions && response.data.questions.length > 0) {
        const allReplacements = response.data.questions;
        
        // Add chapter_id and icon to all replacement questions
        const processedReplacements = allReplacements.map(replacement => ({
          ...replacement,
          chapter_id: question.chapter_id,
          icon: question.icon
        }));
        
        // Store ALL fetched replacements (hidden)
        setAllFetchedReplacements(prev => ({
          ...prev,
          [questionId]: processedReplacements
        }));
        
        // Show only the FIRST replacement
        setReplacementQuestions(prev => ({
          ...prev,
          [questionId]: [processedReplacements[0]]
        }));
        
        // Set current slide to the first replacement (index 1)
        setCurrentSlideIndex(prev => ({
          ...prev,
          [questionId]: 1
        }));
        
        console.log(`Fetched ${processedReplacements.length} replacement questions, showing 1st`);
      }
    } catch (error) {
      console.error('Error fetching replacement questions:', error);
    } finally {
      setIsLoader(false);
    }
  };

  // Handle slide navigation
  const handleSlideNavigation = (questionId, direction) => {
    setCurrentSlideIndex(prev => {
      const currentIndex = prev[questionId] || 0;
      const maxIndex = (replacementQuestions[questionId]?.length || 0);
      let newIndex = currentIndex + direction;
      
      // Wrap around
      if (newIndex < 0) newIndex = maxIndex;
      if (newIndex > maxIndex) newIndex = 0;
      
      return { ...prev, [questionId]: newIndex };
    });
  };

  // Get current question to display (original or replacement)
  const getCurrentQuestion = (originalQuestion) => {
    const questionId = originalQuestion.question_id;
    const slideIndex = currentSlideIndex[questionId] || 0;
    
    if (slideIndex === 0) {
      return originalQuestion; // Original question
    } else {
      const replacements = replacementQuestions[questionId] || [];
      return replacements[slideIndex - 1] || originalQuestion;
    }
  };

  // MathJax configuration
  const mathJaxConfig = {
    tex: {
      inlineMath: [["$", "$"], ["\\(", "\\)"]],
    },
    startup: {
      typeset: true,
    },
    options: {
      enableMenu: false,
      renderActions: {
        addMenu: [],
      }
    }
  };


  const steps = [
    {
      number: 1,
      title: "Select Grade",
      status:
        currentStep === 1
          ? "active"
          : currentStep > 1
          ? "completed"
          : "inactive",
    },
    {
      number: 2,
      title: "Select Chapters",
      status:
        currentStep === 2
          ? "active"
          : currentStep > 2
          ? "completed"
          : "inactive",
    },
    {
      number: 3,
      title: "Test Generation",
      status:
        currentStep === 3
          ? "active"
          : currentStep > 3
          ? "completed"
          : "inactive",
    },
    {
      number: 4,
      title: "Review Questions",
      status:
        currentStep === 4
          ? "active"
          : currentStep > 4
          ? "completed"
          : "inactive",
    },
    {
      number: 5,
      title: "Assign",
      status:
        currentStep === 5
          ? "active"
          : currentStep > 5
          ? "completed"
          : "inactive",
    },
    // { number: 5, title: 'Assign', status: currentStep === 5 ? 'active' : currentStep > 5 ? 'completed' : 'inactive' },
    {
      number: 6,
      title: "Summary",
      status: currentStep === 6 ? "active" : "inactive",
    },
  ];

  const handleNextStep = () => {
    if (currentStep < 6) {
      setCurrentStep(currentStep + 1);
      // Scroll to top when moving to next step
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevStep = () => {
    // Show confirmation popup when going back from step 4 (Review Questions)
    if (currentStep === 4) {
      setShowGoBackConfirmPopup(true);
      return;
    }

    if (currentStep > 1) {
      if (currentStep === 2) {
        setModalData({ ...modalData, selectedGrade: null });
        setCurrentStep(1);
      } else {
        setCurrentStep(currentStep - 1);
      }
      // Scroll to top when moving to previous step
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Handle confirmation of going back from step 4
  const handleConfirmGoBack = () => {
    setShowGoBackConfirmPopup(false);
    // Go back to step 2 (skip step 3)
    setCurrentStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle cancellation of going back
  const handleCancelGoBack = () => {
    setShowGoBackConfirmPopup(false);
  };

  // Handle Change Tabs popup
  const handleCancelChangeTab = () => {
    setShowChangeTabsPopup(false);
    setPendingNavigation(null);
  };

  const handleConfirmChangeTab = () => {
    setShowChangeTabsPopup(false);
    // Clear sessionStorage before navigation
    sessionStorage.removeItem('generateRevisionInProgress');
    sessionStorage.removeItem('generateRevisionStep');
    
    if (pendingNavigation) {
      router.push(pendingNavigation);
      setPendingNavigation(null);
    }
  };

  // Handle opening rename test popup
  const handleOpenRenameTestPopup = () => {
    setNewTestName(generatedTestData?.test_name || '');
    setShowRenameTestPopup(true);
  };

  // Handle saving renamed test
  const handleSaveRenamedTest = () => {
    if (newTestName.trim() && generatedTestData) {
      // Update the test name in generatedTestData
      setGeneratedTestData({
        ...generatedTestData,
        test_name: newTestName.trim()
      });
    }
    setShowRenameTestPopup(false);
    setNewTestName('');
  };

  // Handle canceling rename
  const handleCancelRename = () => {
    setShowRenameTestPopup(false);
    setNewTestName('');
  };

  const handleGoBack = () => {
    // Clear sessionStorage when going back
    sessionStorage.removeItem('generateRevisionInProgress');
    sessionStorage.removeItem('generateRevisionStep');
    router.back();
  };

  // Function to handle test assignment
  const handleAssignTest = async () => {
    try {
      setIsLoader(true);
      
      // Extract test_id and test_name from generatedTestData
      const revisionTestId = generatedTestData?.test_id;
      const testName = generatedTestData?.test_name;
      
      if (!revisionTestId) {
        console.error('No test ID found');
        return;
      }
      
      // Get all question IDs from current questions (including replaced ones)
      const questionIds = generatedTestData?.questions?.map((question) => {
        const currentQuestion = getCurrentQuestion(question);
        return currentQuestion.question_id;
      }) || [];

      // Prepare payload based on assignment mode
      let payload = {
        revision_test_id: revisionTestId,
        test_name: testName,
        question_ids: questionIds  // Include question_ids for both modes
      };

      if (assignTo.value === 'classes') {
        // Classes mode - send section_ids and question_ids
        if (selectedClasses.length == 0) {
          console.error('No classes selected');
          return;
        }
        
        payload.assignment_mode = 'byclasses';
        payload.section_ids = selectedClasses;
        
      } else {
        // Students mode - send student_ids and question_ids
        if (selectedStudents.length == 0) {
          console.error('No students selected');
          return;
        }
        
        payload.assignment_mode = 'bystudents';
        payload.student_ids = selectedStudents;
      }
      
      console.log('Assigning test with payload:', payload);
      
      // Call the assign test API
      const response = await assignRevisionTest(
        payload.revision_test_id,
        payload.assignment_mode,
        payload.assignment_mode == 'byclasses' ? payload.section_ids : payload.student_ids,
        payload.test_name,
        payload.question_ids
      );
      
      console.log('Test assigned successfully:', response);
      
      if (response && response.status === 'success') {
        // Show success popup
        setShowSuccessPopup(true);
        
        // Hide popup and redirect after 3 seconds
        setTimeout(() => {
          setShowSuccessPopup(false);
          router.push('/teacher/revision');
        }, 3000);
      }
      
    } catch (error) {
      console.error('Error assigning test:', error);
    } finally {
      setIsLoader(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="generate-revision-content">
            <h2>Select Grade</h2>
            <div className="grade-selection">
              {grades && grades.length > 0 ? (
                grades.map((gradeData, index) => (
                  <div
                    key={index}
                    className={`grade-card ${
                      modalData.selectedGrade === gradeData.grade_name ? "selected" : ""
                    }`}
                    onClick={() => {
                      console.log('Grade selected:', gradeData);
                      setModalData({ ...modalData, selectedGrade: gradeData.grade_name });
                      // Auto-navigate to next step after selection
                      setTimeout(() => {
                        console.log('Navigating to step 2');
                        setCurrentStep(2);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }, 300);
                    }}
                  >
                    <div className="grade-card-radio">
                      <div
                        className={`radio-circle ${
                          modalData.selectedGrade === gradeData.grade_name ? "selected" : ""
                        }`}
                      >
                        {modalData.selectedGrade === gradeData.grade_name && (
                          <div className="radio-dot"></div>
                        )}
                      </div>
                    </div>
                    <div className="grade-card-content">
                      <span>{gradeData.grade_name}</span>
                      <p>{gradeData.sections_no} Sections</p>
                    </div>
                  </div>
                ))
              ) : (
                <div>Loading grades...</div>
              )}
            </div>
          </div>
        );


        
        // =============================================
        // --------------- CASE 2 ----------------------
        // =============================================



      case 2:
        return (
          <div className="generate-revision-content">

            <div className="dfjs" style={{marginBottom: '30px'}}>
              <h2>Select Chapters</h2>
              <div className="subject-dropdown">
                <Select
                  instanceId="subject-select"
                  value={selectedSubject}
                  onChange={handleSubjectChange}
                  options={subjectOptions}
                  placeholder="Select Subject"
                  styles={customStyles}
                  isSearchable={false}
                  components={{ DropdownIndicator: () => <FiChevronDown /> }}
                  getOptionDisabled={(e) => e.isDisabled}
                />
              </div>
            </div>
            <p
              style={{
                margin: "20px 0px",
                color: "#949494",
                fontSize: "16px",
                fontWeight: "700",
              }}
            >
              Select upto 3 chapters to include.
            </p>

            <div className="chapters-grid">
              {isLoadingChapters ? (
                <Loader />
              ) : chapters && chapters.length > 0 ? (
                chapters.map((chapter) => (
                  <div
                    key={chapter.chapter_id}
                    className={`gen-chapter-card ${
                      selectedChapters.includes(chapter.chapter_id) ? "genselected" : ""
                    }`}
                  >
                    <div className="chapters-grid-customTopic">                    
                      <input
                        type="checkbox"
                        checked={selectedChapters.includes(chapter.chapter_id)}
                        onChange={() => handleChapterSelection(chapter.chapter_id)}
                      />
                      <button onClick={() => handleCustomizeTopicsClick(chapter)}
                          className="customize-topics-button"
                        >
                        <Image src={RevisionEdit} alt="Edit Icon" width={15} height={15} />
                        Customize Topics
                      </button>
                    </div>

                    <span>{chapter.chapter_name}</span>
                    <p>{chapter.topic_ids ? chapter.topic_ids.length : 0} topics</p>
                  </div>
                ))
              ) : (
                <div style={{ textAlign: 'center', color: '#949494', padding: '20px' }}>
                  {modalData.selectedSubject ? 'No chapters found for this subject' : 'Please select a subject to view chapters'}
                </div>
              )}
            </div>
          </div>
        );


        // =============================================
        // --------------- CASE 3 ----------------------
        // =============================================


      case 3:
        const selectedChapterNames = chapters
          .filter(chapter => selectedChapters.includes(chapter.chapter_id))
          .map(chapter => chapter.chapter_name);
        return (
          <div className="generate-revision-content">
            <div className="test-generation-header">
              <div className="magic-icon">
                <Image src={Ai_circle} alt="Back Icon" width={35} height={35} />{" "}
                <span>Test Generation</span>
              </div>
              <p>Selected Chapters:</p>
              <div className="selected-chapters">
                {selectedChapterNames.map((chapterName, index) => (
                  <span key={index} className="chapter-tag">{chapterName}</span>
                ))}
              </div>
            </div>
            <div className="generation-status">
              <div className="magic-icon-large">
                <Image src={Ai_button} alt="Back Icon" width={50} height={50} />{" "}
                <span>Generating your Test!</span>
              </div>
              <p>
                Analyzing curriculum and creating questions based on Bloom&apos;s
                Taxonomy
              </p>
              <div className="gen-progress-bar">
                <div 
                  className="gen-progress-fill"
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
            </div>
          </div>
        );



        
      // =============================================
      // --------------- CASE 4 ----------------------
      // =============================================



      case 4:
        if (!generatedTestData) {
          return (
            <div className="generate-revision-content">
              <Loader />
            </div>
          );
        }

        const { meta, questions } = generatedTestData;
        const filteredQuestions = getFilteredQuestions();
        
        // Calculate actual current counts from questions array
        const currentBasicCount = generatedTestData.questions?.filter(q => q.level == 'basic').length || 0;
        const currentAdvancedCount = generatedTestData.questions?.filter(q => q.level == 'advanced').length || 0;
        
        // Check if all chapters have reached their max question limit
        const allChaptersAtMaxLimit = (() => {
          if (!generatedTestData?.question_configuration || !Array.isArray(generatedTestData.question_configuration)) {
            console.log('No question_configuration found or not an array');
            return false;
          }
          
          const result = generatedTestData.question_configuration.every(config => {
            const currentChapterQuestionCount = generatedTestData.questions?.filter(
              q => q.chapter_id === config.chapter_id
            ).length || 0;
            
            console.log(`Chapter ${config.chapter_id}: ${currentChapterQuestionCount}/${config.max_question} questions`);
            
            return currentChapterQuestionCount >= config.max_question;
          });
          
          console.log('All chapters at max limit:', result);
          return result;
        })();
        
        return (
          <div className="generate-revision-content">
            <h2 style={{marginBottom:'20px'}}>Review Questions</h2>
            <div className="questions-overview">
              <div>
                <h5>Questions Overview</h5>
                <p>{meta.total_question_count} Questions</p>
                <div className="question-filters">
                  {currentBasicCount > 0 && (
                    <button 
                      className={`filter-btn-green ${selectedDifficultyFilter === 'basic' ? 'active' : ''}`} 
                      style={{padding:'5px 10px'}}
                      onClick={() => handleDifficultyFilterClick('basic')}
                    >
                      {currentBasicCount} Basic
                    </button>
                  )}
                  {currentAdvancedCount > 0 && (
                    <button 
                      className={`filter-btn-blue ${selectedDifficultyFilter === 'advanced' ? 'active' : ''}`} 
                      style={{padding:'5px 10px'}}
                      onClick={() => handleDifficultyFilterClick('advanced')}
                    >
                      {currentAdvancedCount} Advanced
                    </button>
                  )}
                </div>
              </div>

              <div>
                {meta.chapter_summary.map((chapter, index) => (
                  <div 
                    key={index} 
                    className={`overview-item ${selectedFilterChapter === chapter.chapter_id ? 'active' : ''}`}
                    onClick={() => handleChapterFilterClick(chapter.chapter_id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <span>{chapter.name}</span>
                    <span className="question-count">{chapter.chapter_question_count} Questions <Image src={RightBlueArrow} alt="Right Arrow" width={20} height={20} /></span>
                  </div>
                ))}
              </div>
            </div>

            <div className="displayQuestionsHeader">
              {/* <h3 className="section-title">Question List</h3> */}
              <h3 className="section-title">Displaying {filteredQuestions.length}/{meta.total_question_count} questions</h3>
              <div className="dfa g10">
                <h4
                  className="section-title"
                  style={{ margin: "0px", fontSize: "16px", color: "#6166AE" }}
                >
                  {" "}
                  Show Answers{" "}
                </h4>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    className="select-topic-checkbox" 
                    checked={showAnswers}
                    onChange={(e) => setShowAnswers(e.target.checked)}
                  />
                  <span className="slider"></span>
                </label>
                <button
                  className="modal-yes-button" 
                  style={{
                    width:'160px', 
                    display:'flex', 
                    alignItems:'center', 
                    justifyContent:'center', 
                    gap:'5px',
                    opacity: allChaptersAtMaxLimit ? 0.5 : 1,
                    cursor: allChaptersAtMaxLimit ? 'not-allowed' : 'pointer'
                  }}
                  onClick={(e) => {
                    console.log('Add Questions button clicked. Disabled:', allChaptersAtMaxLimit);
                    if (!allChaptersAtMaxLimit) {
                      handleOpenAddQuestionPopup();
                    }
                  }}
                  disabled={allChaptersAtMaxLimit}
                >
                  <Image src={Addquestion} alt="Back Icon" width={15} height={15} />
                  Add Questions
                </button>
              </div>
            </div>

            <div className="questions-list">
              {filteredQuestions?.map((item, index) => {
                const currentQuestion = getCurrentQuestion(item);
                const questionId = item.question_id;
                const slideIndex = currentSlideIndex[questionId] || 0;
                const totalSlides = 1 + (replacementQuestions[questionId]?.length || 0);
                const isReplacing = isReplacingQuestion[questionId];
                
                // Check how many replacements are available
                const fetchedCount = allFetchedReplacements[questionId]?.length || 0;
                const displayedCount = replacementQuestions[questionId]?.length || 0;
                const canAddMore = fetchedCount > displayedCount;

                return (
                <div key={item.question_id || index} className="question-card">
                  <div className="question-header">

                  <div className="question-icontextbox">
                    <Image src={generatedTestData?.icon} alt="Assignment Icon" width={50} height={50} />
                    <div className="revision-details" >
                      <h3>{getChapterName(currentQuestion.chapter_id)}
                        <button className={`filter-btn-${currentQuestion.level === 'basic' ? 'green' : 'blue'}`} style={{padding:'5px 10px' , marginLeft:'10px'}}>
                          {currentQuestion.level === 'basic' ? 'Basic' : 'Advanced'}
                        </button>
                      </h3>
                      <p>Subtopic : {currentQuestion.lu_name}</p>
                    </div>
                  </div>

                  {/* Show slide buttons only if Replace was clicked */}
                  {isReplacing && totalSlides > 1 && (
                    <div className="slidebtns" >
                      <button 
                        className="slide-btn prev-btn"
                        onClick={() => handleSlideNavigation(questionId, -1)}
                      >
                        <FaArrowLeft />
                      </button>
                      <div className="slide-indicator">
                        <span>{slideIndex + 1} of {totalSlides}</span>
                        <div className="dots">
                          {Array.from({ length: totalSlides }).map((_, idx) => (
                            <div key={idx} className={`dot ${idx === slideIndex ? 'active' : ''}`}></div>
                          ))}
                        </div>
                      </div>
                      <button 
                        className="slide-btn next-btn"
                        onClick={() => handleSlideNavigation(questionId, 1)}
                      >
                        <FaArrowRight />
                      </button>
                    </div>
                  )}
                  

                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <button 
                      className="delete-btn"
                      onClick={() => handleDeleteQuestionClick(item)}
                    >
                      <Image src={Questiondelete} alt="question delete Icon" width={20} height={20} />
                    </button>
                    <button 
                      className="replace-btn"
                      onClick={() => handleReplaceQuestionClick(item)}
                      disabled={!canAddMore && fetchedCount > 0}
                      style={{
                        opacity: (!canAddMore && fetchedCount > 0) ? 0.5 : 1,
                        cursor: (!canAddMore && fetchedCount > 0) ? 'not-allowed' : 'pointer'
                      }}
                    >
                      {fetchedCount > 0 
                        ? `Replace (${displayedCount}/${fetchedCount})` 
                        : 'Replace'
                      }
                    </button>
                  </div>
                   


                  </div>
                  <div className="question" style={{ margin: "15px 0px" }}>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                      <div className="revision-question-number" >
                        {index + 1}.
                      </div>
                      <div className="question-content" style={{ flex: 1 }}>
                        {currentQuestion.question_text.map((qItem, qIdx) =>
                          qItem.type === "text" && qItem.content ? (
                            <MathJax
                              key={qIdx}
                              dynamic
                              style={{
                                fontSize: "18px",
                                fontFamily: "'Times New Roman', Times, serif",
                                color: "#222",
                              }}
                            >
                              <span dangerouslySetInnerHTML={{ __html: qItem.content }} />
                            </MathJax>
                          ) : qItem.type === "image" && qItem.content ? (
                            <img
                              key={qIdx}
                              src={qItem.content}
                              alt="Question"
                              style={{ maxWidth: 200, marginTop: 10 }}
                            />
                          ) : null
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="options-grid">
                    {currentQuestion.options.map((optionArr, optIdx) => (
                      <div
                        key={optIdx}
                        className={`option-item ${
                          showAnswers && currentQuestion.correctoption === String.fromCharCode(65 + optIdx) ? "correct" : ""
                        }`}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                          }}
                        >
                          <span className="option-marker">
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span className="option-text questionOption">
                            {optionArr.map((optChild, childIdx) =>
                              optChild.type === "text" && optChild.content ? (
                                <MathJax
                                  key={childIdx}
                                  dynamic
                                  style={{
                                    fontSize: "16px",
                                    fontFamily: "'Times New Roman', Times, serif",
                                    color: "#333",
                                  }}
                                >
                                  <span dangerouslySetInnerHTML={{ __html: optChild.content }} />
                                </MathJax>
                              ) : optChild.type === "image" && optChild.content ? (
                                <img
                                  key={childIdx}
                                  src={optChild.content}
                                  alt="Option"
                                  style={{ maxWidth: 200, marginTop: 10 }}
                                />
                              ) : null
                            )}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
              })}
            </div>

          </div>
        );






        // =============================================
        // --------------- CASE 5 ----------------------
        // =============================================


        case 5:
          return (
            <div className="generate-revision-content">
              <h2>Assign</h2>
              <div className="assign-form">
                <div className="form-row">
                  <div style={{display: 'flex', alignItems: 'center', gap:'10px'}}>
                    <div className="form-group">
                      <label>Assign To</label>
                      <div className="subject-dropdown" style={{maxWidth:'200px'}}>
                        <Select
                          instanceId="assign-to-select"
                          value={assignTo}
                          onChange={handleAssignToChange}
                          options={assignToOptions}
                          placeholder="Select Assign To"
                          styles={customStyles}
                          isSearchable={false}
                          components={{ DropdownIndicator: () => <FiChevronDown /> }}
                        />
                      </div>
                    </div>

                    {assignTo && assignTo.value === 'student' &&  (
                      <div className="form-group" >
                        <label>Select Class</label>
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
                    )}
                  </div>

                  {assignTo && assignTo.value === 'student' && (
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
                  )}
                </div>

                <div className="classes-section">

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

                      {/* Show filter buttons only when Assign To is "Student" */}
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
                        // Show classes when "Classes" is selected
                        assignStudentsData.classes.map((classData) => (
                          <div 
                            key={classData.section_id} 
                            className={`gen-chapter-card ${
                              selectedClasses.includes(classData.section_id) ? "genselected" : ""
                            }`}
                            onClick={(e) => {
                              // Only trigger if not clicking on checkbox directly
                              if (e.target.type !== 'checkbox') {
                                handleClassSelection(classData.section_id);
                              }
                            }}
                            style={{ cursor: 'pointer' }}
                          >
                            <input 
                              type="checkbox" 
                              checked={selectedClasses.includes(classData.section_id)}
                              onChange={() => handleClassSelection(classData.section_id)}
                            />
                              <span>{classData.class_name}</span>
                              <p>{classData.students ? classData.students.length : 0} Students</p>
                          </div>
                        ))
                      ) : (
                        (() => {
                          let studentsToShow = [];
                          if (selectedClass && selectedClass.value !== 'all') {
                            // Show students from specific selected class
                            const selectedClassData = assignStudentsData.classes.find(
                              classData => classData.section_id == selectedClass.value
                            );
                            // Add className to each student when filtering by specific class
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

                          // Filter by search query
                          if (searchQuery) {
                            studentsToShow = studentsToShow.filter(student =>
                              student.student_name.toLowerCase().includes(searchQuery.toLowerCase())
                            );
                          }

                          // Filter by badge
                          if (filterByBadge) {
                            studentsToShow = studentsToShow.filter(student => student.badge);
                          }

                          // Filter by flag
                          if (filterByFlag) {
                            studentsToShow = studentsToShow.filter(student => student.flag);
                          }

                          // Check if no students match the filter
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

                          return studentsToShow.map((student) => (
                            <div 
                              key={student.student_id} 
                              className={`gen-chapter-card ${
                                selectedStudents.includes(student.student_id) ? "genselected" : ""
                              }`}
                              onClick={(e) => {
                                // Only trigger if not clicking on checkbox directly
                                if (e.target.type !== 'checkbox') {
                                  handleStudentSelection(student.student_id);
                                }
                              }}
                              style={{ cursor: 'pointer' }}
                            >
                              <div className="chapters-grid-customTopic">                    
                                <input 
                                  type="checkbox" 
                                  checked={selectedStudents.includes(student.student_id)}
                                  onChange={() => handleStudentSelection(student.student_id)}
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
                              {student.className && <p>{student.className}</p> }
                            </div>
                          ));
                        })()
                      )
                    ) : (
                      <div style={{ textAlign: 'center', color: '#949494', padding: '20px' }}>
                        Loading classes and students...
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );



      // =============================================
      // --------------- CASE 6 ----------------------
      // =============================================


      case 6:
        const selectedChapterNamesForSummary = chapters
          .filter(chapter => selectedChapters.includes(chapter.chapter_id))
          .map(chapter => chapter.chapter_name);

        return (
          <div className="generate-revision-content">
            <h2 style={{ marginBottom: '20px' }}>Summary</h2>

            <div className="revision-items">
              <div className="revision-item">
                <div className="revision-item-header">
                  <div className="revision-details">
                    <h3 
                      style={{ display: 'flex', alignItems: 'center' , gap:'10px' , cursor:'pointer'}}
                      onClick={handleOpenRenameTestPopup}
                    >
                      {generatedTestData?.test_name} 
                      <Image src={RevisionEdit} alt="Edit Icon" width={20} height={20} />
                    </h3>
                    <p>{selectedChapterNamesForSummary.join(' - ')}</p>
                  </div>
                  <div className="revision-item-right">
                    <div className="grade-badge">{modalData.selectedGrade}</div>
                  </div>
                </div>

                <div className="assigned-to-section">
                  <div className="class-cards-container">
                    <div className="revision-class-card" style={{gap: '15px' , flexDirection: 'row'}}>
                      <Image src={Summary1} className="icon-container" alt="Assignment Icon" width={25} height={25} />
                      <div className="class-info" style={{ flexDirection:'column' , alignItems:'flex-start' , margin:'0px'}}> 
                        <h5 style={{fontSize:'20px'}}>Assignment Type</h5>
                        <p>{assignTo.value === 'classes' ? 'Classes' : 'Individual Students'}</p>
                      </div>
                    </div>

                    <div className="revision-class-card" style={{gap: '15px' , flexDirection: 'row'}}>
                      <Image src={Summary2} className="icon-container" alt="Assignment Icon" width={25} height={25} />
                      <div className="class-info" style={{ flexDirection:'column' , alignItems:'flex-start' , margin:'0px'}}> 
                        <h5 style={{fontSize:'20px'}}>Total Students</h5>
                        <p>
                          {assignTo.value === 'classes' 
                            ? getTotalStudentsCount() 
                            : selectedStudents.length
                          } Students
                        </p>
                      </div>
                    </div>

                    <div className="revision-class-card" style={{gap: '15px' , flexDirection: 'row'}}>
                      <Image src={Summary3} alt="Assignment Icon" width={40} height={40} />
                      <div className="class-info" style={{ flexDirection:'column' , alignItems:'flex-start' , margin:'0px'}}> 
                        <h5 style={{fontSize:'20px'}}>Questions</h5>
                        <p>{generatedTestData?.meta?.total_question_count} ({generatedTestData?.meta?.basic_questions_count} Basic, {generatedTestData?.meta?.advance_questions_count } Advanced) </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="revision-item">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                  <h3 className="assigned-questions-title">Assigned to</h3>
 
                </div>
                <div className="assigned-to-section">
                  <div className="class-cards-container">
                    {assignTo.value === 'classes' ? (
                      // Show selected classes
                      assignStudentsData && assignStudentsData.classes && assignStudentsData.classes.length > 0 ? (
                        assignStudentsData.classes
                          .filter(classData => selectedClasses.includes(classData.section_id))
                          .map((classData, index) => (
                            <div 
                              key={index} 
                              className={`revision-class-card `}
                            >
                              <div className="class-info" style={{ flexDirection:'column' , alignItems:'flex-start' , margin:'0px'}}> 
                                <h5 style={{fontSize:'18px'}}>{classData.class_name}</h5>
                                <p>Students : {classData.students ? classData.students.length : 0}</p>
                              </div>
                            </div>
                          ))
                      ) : (<></>)
                    ) : (
                      // Show selected students grouped by class
                      assignStudentsData && assignStudentsData.classes && assignStudentsData.classes.length > 0 ? (
                        (() => {
                          // Get all students from all classes with class info
                          const allStudents = assignStudentsData.classes.flatMap(classData => 
                            classData.students.map(student => ({
                              ...student,
                              className: classData.class_name,
                              section_id: classData.section_id
                            }))
                          );
                          
                          // Filter to only selected students
                          const selectedStudentsData = allStudents.filter(student => 
                            selectedStudents.includes(student.student_id)
                          );
                          
                          // Group students by class
                          const groupedByClass = selectedStudentsData.reduce((acc, student) => {
                            if (!acc[student.section_id]) {
                              acc[student.section_id] = {
                                className: student.className,
                                count: 0
                              };
                            }
                            acc[student.section_id].count++;
                            return acc;
                          }, {});
                          
                          // Convert to array and render
                          return Object.entries(groupedByClass).map(([section_id, classInfo], index) => (
                            <div 
                              key={index} 
                              className={`revision-class-card `}
                            >
                              <div className="class-info" style={{ flexDirection:'column' , alignItems:'flex-start' , margin:'0px'}}> 
                                <h5 style={{fontSize:'18px'}}>{classInfo.className}</h5>
                                <p>Students : {classInfo.count}</p>
                              </div>
                            </div>
                          ));
                        })()
                      ) : (<></>)
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="assigned-questions">
              <h4 className="assigned-questions-title">
                Assigned Questions ({generatedTestData?.questions?.length})
                {selectedClassFilter && studentsData && studentsData.classes && (
                  <span style={{ fontSize: '14px', fontWeight: '400', color: '#666', marginLeft: '10px' }}>
                    - Filtered by {studentsData.classes.find(cls => cls.section_id === selectedClassFilter)?.class_name}
                  </span>
                )}
              </h4>
              <div className="questions-summary">
                {generatedTestData?.questions?.map((question, index) => {
                  // Get the currently active question (original or replacement)
                  const currentQuestion = getCurrentQuestion(question);
                  
                  const chapterData = generatedTestData?.meta?.chapter_summary?.find(
                    ch => ch.chapter_id === currentQuestion.chapter_id
                  );
                  
                  return (
                    <div key={index} className="question-summary-item">
                      <div className="question-summary-header">
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <span className="question-type-badge">{chapterData?.name}</span>
                          <span className="subtopic-text"> Subtopic : {currentQuestion.lu_name}</span>
                        </div>
                        <button 
                          className={`filter-btn-${currentQuestion.level === 'basic' ? 'green' : 'blue'}`}
                          style={{padding:'5px 10px'}}
                        >
                          {currentQuestion.level === 'basic' ? 'Basic' : 'Advanced'}
                        </button>
                      </div>
                      <div className="question-summary-content">
                        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                          <div className="revision-question-number" >
                            {index + 1}.
                          </div>
                          <div className="question" style={{ flex: 1, width: '100%', overflow: 'hidden' , margin:'0px' }}>
                            {currentQuestion.question_text?.map((qItem, qIdx) =>
                              qItem.type === "text" && qItem.content ? (
                                <MathJax
                                  key={qIdx}
                                  dynamic
                                  style={{
                                    fontSize: "16px",
                                    fontFamily: "'Times New Roman', Times, serif",
                                    color: "#222",
                                  }}
                                >
                                  <span dangerouslySetInnerHTML={{ __html: qItem.content }} />
                                </MathJax>
                              ) : qItem.type === "image" && qItem.content ? (
                                <img
                                  key={qIdx}
                                  src={qItem.content}
                                  alt="Question"
                                  style={{ maxWidth: '100%', height: 'auto', marginTop: 10, display: 'block' }}
                                />
                              ) : null
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }) || (<div>No questions available</div>)}
              </div>
            </div>
          </div>
        );

      default:
        return <div>Step not found</div>;
    }
  };

  return (
    <MathJaxContext config={mathJaxConfig}>
      <div className="child-page" 
      style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        flexDirection: 'column' 
      }}
      >
      <div className="class-overview-header">
        <div className="classheading">
          <button
            // onClick={handleGoBack}
            onClick={() =>
              currentStep === 1 ? handleGoBack() : handlePrevStep()
            }
            style={{ cursor: "pointer" }}
          >
            <Image src={Left} alt="Back Icon" width={20} height={20} />
          </button>
          <h2>Generate Revision</h2>
        </div>
      </div>

      <div className="revision-header">
        {steps.map((step, index) => {
          // Determine connector class based on current and next step status
          let connectorClass = "inactive";
          if (index < steps.length - 1) {
            const nextStep = steps[index + 1];
            if (
              step.status === "completed" &&
              nextStep.status === "completed"
            ) {
              connectorClass = "active"; // Green line between completed steps
            } else if (
              step.status === "completed" &&
              nextStep.status === "active"
            ) {
              connectorClass = "connecting-to-active"; // Purple line from completed to active
            }
          }

          return (
            <div key={step.number} className={`gen-step ${step.status}`}>
              <div className="gen-step-number">
                {step.status === "completed" ? "✓" : step.number}
              </div>
              <span className="gen-step-title">{step.title}</span>
              {index < steps.length - 1 && (
                <div className={`gen-connector ${connectorClass}`}></div>
              )}
            </div>
          );
        })}
      </div>

      <div className="generate-revision-body" style={{ 
        flex: '1', 
        display: 'flex', 
        flexDirection: 'column' 
      }}>{renderStepContent()}</div>


      <div className="generate-revision-footer" style={{gap:'10px'}}>
        {currentStep > 1 && currentStep < 7 && currentStep !== 3 && (
          <button className="modal-no-button" style={{width:'170px'}} onClick={handlePrevStep}>
            Back
          </button>
        )}
        {currentStep === 2 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              className="customize-topics-button"
              style={{
                opacity: selectedChapters.length < 1 ? 0.5 : 1,
                cursor: selectedChapters.length < 1 ? 'not-allowed' : 'pointer'
              }}
              disabled={selectedChapters.length < 1}
              onClick={handleCustomizeTestClick}
            >
              <Image src={CustomizeTest} alt="Customize Test Icon" width={15} height={15} />
              Customize Test
            </button>

            <button
              className="modal-yes-button" 
              style={{
                width:'170px',
                opacity: selectedChapters.length < 1 ? 0.5 : 1,
                cursor: selectedChapters.length < 1 ? 'not-allowed' : 'pointer'
              }}
              disabled={selectedChapters.length < 1}
              onClick={() => {
                setCurrentStep(3);
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setTimeout(() => {
                  handleGenerateTest();
                }, 500);
              }}
            >
              Create Test
            </button>
          </div>
        )}
        {currentStep === 4 && (
          <button
            className="modal-yes-button" 
            style={{width:'170px'}}
            onClick={handleNextStep}
          >
            Next
          </button>
        )}
        {currentStep === 5 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>



            <p style={{ margin: 0 , color:'#6166AE' , fontWeight:'600' }}>
              {assignTo.value === 'classes' 
                ? `${selectedClasses.length} ${selectedClasses.length === 1 ? 'Class' : 'Classes'} Selected`
                : `${selectedStudents.length} ${selectedStudents.length === 1 ? 'Student' : 'Students'} Selected`
              }
            </p>

            <button
              className="modal-yes-button" 
              style={{
                width:'170px',
                opacity: (selectedClasses.length == 0 && selectedStudents.length == 0) ? 0.5 : 1,
                cursor: (selectedClasses.length == 0 && selectedStudents.length == 0) ? 'not-allowed' : 'pointer'
              }}
              onClick={() => setShowAssignChaptersTopicsPopup(true)}
              disabled={selectedClasses.length == 0 && selectedStudents.length == 0}
            >
              Next
            </button>

          </div>
        )}
        {currentStep === 6 && (
          <button
            className="modal-yes-button" style={{width:'170px'}}
            onClick={() => setShowConfirmAssignPopup(true)}
          >
            Assign Test
          </button>
        )}
      </div>





        {/* Confirmation Popup */}
        {showConfirmAssignPopup && (
          <div className="triangle-popup-overlay">
            <div className="tch-small-modal-content">
                <h3 >Assign Revision</h3>
                <p >Are you sure you want to assign this test?</p>
                <div className="smallpopupbuttons">
                  <button
                    className="modal-no-button"
                    style={{ flex: 1 }}
                    onClick={() => setShowConfirmAssignPopup(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="modal-yes-button"
                    style={{ flex: 1 }}
                    onClick={() => {
                      setShowConfirmAssignPopup(false);
                      handleAssignTest();
                    }}
                  >
                    Assign Revision
                  </button>
                </div>
            </div>
          </div>
        )}


      {/* Customize Test Popup */}
      {showCustomizeTestPopup && (
        <div className="triangle-popup-overlay">
          <div className="tch-modal-content">

              <div className="customize-test-body">
                {/* Total Questions Section */}
              <div className="total-questions-section">
          
                <div className="question-summary-section">
                  <div className="question-summary-icon">
                    <Image src={Totalquestion} alt="Questions Icon" width={30} height={30} />
                  </div>
                  <div className="question-summary-info">
                    <span className="question-summary-label">Total Questions</span>
                    <span className="question-summary-count">{calculateTotalQuestions().total}</span>
                  </div>
                </div>
                <div className="question-type-checkboxes">
                  <div className="checkbox-item">
                    <div className="checkbox-container">
                      <input 
                        type="checkbox" 
                        id="basic-questions"
                        checked={Object.values(customTestConfig).some(config => config.basic_enabled && config.basic_question > 0)}
                        onChange={() => handleTotalCheckboxToggle('basic_question')}
                      />
                      <label htmlFor="basic-questions">Basic Questions</label>
                    </div>
                    <span className="checkbox-question-count">{calculateTotalQuestions().basic}</span>
                  </div>
                  <div className="checkbox-item">
                    <div className="checkbox-container">
                      <input 
                        type="checkbox" 
                        id="advanced-questions"
                        checked={Object.values(customTestConfig).some(config => config.advance_enabled && config.advance_question > 0)}
                        onChange={() => handleTotalCheckboxToggle('advance_question')}
                      />
                      <label htmlFor="advanced-questions">Advanced Questions</label>
                    </div>
                    <span className="checkbox-question-count">{calculateTotalQuestions().advance}</span>
                  </div>
                </div>
              </div>
                {/* Chapter Configuration */}
                <div className="chapter-configuration-section">
                  <h4 className="chapter-configuration-title">Chapter Configuration</h4>
                
                  {/* Dynamically render selected chapters */}
                  {chapters
                    .filter(chapter => selectedChapters.includes(chapter.chapter_id))
                    .map((chapter) => {
                      const config = customTestConfig[chapter.chapter_id];
                      if (!config) return null;
                      
                      const chapterTotal = config.basic_question + config.advance_question;
                      
                      return (
                        <div key={chapter.chapter_id} className="chapter-config-item">
                          <div className="chapter-config-header">
                            <div className="chapter-config-icon">
                              <Image src={chapter.icon} alt="Chapter Icon" width={40} height={40} />
                            </div>
                            <div className="chapter-config-info">
                              <span className="class-name">{chapter.chapter_name}</span>
                              <span className="class-students">Total Questions : {chapterTotal}</span>
                            </div>
                          </div>
                          
                          <div className="question-distribution">
                            <div className="question-type-row">
                              <div className="question-type-checkbox">
                                <input 
                                  type="checkbox" 
                                  id={`${chapter.chapter_id}-basic`}
                                  checked={config.basic_enabled && config.basic_question > 0}
                                  onChange={() => handleChapterCheckboxToggle(chapter.chapter_id, 'basic_question')}
                                />
                                <label htmlFor={`${chapter.chapter_id}-basic`}>Basic Questions</label>
                              </div>
                              <div className="question-controls">
                                <button 
                                  className="question-btn decrease"
                                  onClick={() => handleDecreaseQuestion(chapter.chapter_id, 'basic_question')}
                                  disabled={
                                    config.basic_question <= 0 || 
                                    (config.basic_question + config.advance_question <= config.min_question) ||
                                    (config.basic_question === 1 && config.advance_question === 0)
                                  }
                                  style={{
                                    cursor: (
                                      config.basic_question <= 0 || 
                                      (config.basic_question + config.advance_question <= config.min_question) ||
                                      (config.basic_question === 1 && config.advance_question === 0)
                                    ) ? 'not-allowed' : 'pointer',
                                    opacity: (
                                      config.basic_question <= 0 || 
                                      (config.basic_question + config.advance_question <= config.min_question) ||
                                      (config.basic_question === 1 && config.advance_question === 0)
                                    ) ? 0.5 : 1
                                  }}
                                >
                                  <FaMinus />
                                </button>
                                <span className="config-question-number">{config.basic_question}</span>
                                <button 
                                  className="question-btn increase"
                                  onClick={() => handleIncreaseQuestion(chapter.chapter_id, 'basic_question')}
                                  disabled={config.basic_question + config.advance_question >= config.max_question}
                                  style={{
                                    cursor: (config.basic_question + config.advance_question >= config.max_question) ? 'not-allowed' : 'pointer',
                                    opacity: (config.basic_question + config.advance_question >= config.max_question) ? 0.5 : 1
                                  }}
                                >
                                  <FaPlus />
                                </button>
                              </div>
                            </div>
                            
                            <div className="question-type-row">
                              <div className="question-type-checkbox">
                                <input 
                                  type="checkbox" 
                                  id={`${chapter.chapter_id}-advanced`}
                                  checked={config.advance_enabled && config.advance_question > 0}
                                  onChange={() => handleChapterCheckboxToggle(chapter.chapter_id, 'advance_question')}
                                />
                                <label htmlFor={`${chapter.chapter_id}-advanced`}>Advanced Questions</label>
                              </div>
                              <div className="question-controls">
                                <button 
                                  className="question-btn decrease"
                                  onClick={() => handleDecreaseQuestion(chapter.chapter_id, 'advance_question')}
                                  disabled={
                                    config.advance_question <= 0 || 
                                    (config.basic_question + config.advance_question <= config.min_question) ||
                                    (config.advance_question === 1 && config.basic_question === 0)
                                  }
                                  style={{
                                    cursor: (
                                      config.advance_question <= 0 || 
                                      (config.basic_question + config.advance_question <= config.min_question) ||
                                      (config.advance_question === 1 && config.basic_question === 0)
                                    ) ? 'not-allowed' : 'pointer',
                                    opacity: (
                                      config.advance_question <= 0 || 
                                      (config.basic_question + config.advance_question <= config.min_question) ||
                                      (config.advance_question === 1 && config.basic_question === 0)
                                    ) ? 0.5 : 1
                                  }}
                                >
                                  <FaMinus />
                                </button>
                                <span className="config-question-number">{config.advance_question}</span>
                                <button 
                                  className="question-btn increase"
                                  onClick={() => handleIncreaseQuestion(chapter.chapter_id, 'advance_question')}
                                  disabled={config.basic_question + config.advance_question >= config.max_question}
                                  style={{
                                    cursor: (config.basic_question + config.advance_question >= config.max_question) ? 'not-allowed' : 'pointer',
                                    opacity: (config.basic_question + config.advance_question >= config.max_question) ? 0.5 : 1
                                  }}
                                >
                                  <FaPlus />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}

                </div>
              </div>
              {/* Modal Buttons */}
              <div className="dfjs">
                <button
                  className="modal-no-button" 
                  style={{ width:'48%' }}
                  onClick={handleCancelCustomTestConfig}
                >
                  Cancel
                </button>
                <button
                  className="modal-yes-button"
                  style={{ width:'48%' }}
                  onClick={handleApplyCustomTestConfig}
                >
                 Create Test
                </button>
              </div>
            </div>
          </div>
      )}


      {/* Customize Topics Popup */}
      {showCustomizeTopicsPopup && selectedChapterForCustomization && (
        <div className="triangle-popup-overlay">
          <div className="tch-modal-content">
              <div className="dfjs">
                <h3>Customize Topic Selection</h3>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <input
                    type="checkbox"
                    id="selectAll"
                    checked={
                      chapterTopics.length > 0 && 
                      chapterTopics.every(topic =>
                        tempSelectedTopics[selectedChapterForCustomization.chapter_id]?.includes(topic.topic_id)
                      )
                    }
                    onChange={() => handleSelectAllTopics(selectedChapterForCustomization.chapter_id)}
                    disabled={chapterTopics.length === 0}
                  />
                  <label htmlFor="selectAll" style={{ color: '#6166AE', fontSize: '14px', fontWeight: 500 }}>
                    Select All
                  </label>
                </div>
              </div>
            


            
              <div className="topics-list">
                {isLoadingTopics ? (
                  <div style={{ textAlign: 'center', color: '#949494', padding: '20px' }}>
                    Loading topics...
                  </div>
                ) : chapterTopics && chapterTopics.length > 0 ? (
                  chapterTopics.map((topic, index) => {
                    const isSelected = tempSelectedTopics[selectedChapterForCustomization.chapter_id]?.includes(topic.topic_id) || false;
                    
                    return (
                      <div 
                        key={topic.topic_id} 
                        className="progress-item"
                      >
                        <label 
                          htmlFor={`topic-${topic.topic_id}`} 
                          style={{ 
                            fontSize: '14px',
                            textAlign: 'left',
                          }}
                        >
                          {topic.topic_name}
                        </label>

                        <div>
                          <input
                            type="checkbox"
                            id={`topic-${topic.topic_id}`}
                            checked={isSelected}
                            onChange={() => handleTopicSelection(selectedChapterForCustomization.chapter_id, topic.topic_id)}
                            style={{ 
                              cursor: 'pointer'
                            }}
                          />
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div style={{ textAlign: 'center', color: '#949494', padding: '20px' }}>
                    No topics available for this chapter
                  </div>
                )}
              </div>


              {/* Modal Buttons */}
                <div className="dfjs">
                  <button
                    className="modal-no-button" 
                    style={{ width:'48%' }}
                    onClick={() => {
                      // Discard temporary changes and restore original state
                      setTempSelectedTopics({});
                      setShowCustomizeTopicsPopup(false);
                      setSelectedChapterForCustomization(null);
                      setChapterTopics([]);
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    className="modal-yes-button"
                    style={{ width:'48%' }}
                    onClick={handleApplyTopicSelection}
                  >
                    Apply Selection
                  </button>
                </div>
            </div>
          </div>
      )}



      {/* Add Question Popup */}
      {showAddQuestionPopup && (
        <div className="triangle-popup-overlay">
          <div className="tch-modal-content" style={{ maxHeight: '90vh', overflowY: 'auto' }}>
              <h4 className="chapter-configuration-title" style={{marginBottom: '20px'}}>Add Question</h4>
                  
              {/* Chapter Dropdown */}
              <div className="add-question-dropdown">
                <label>Chapter</label>
                <Select
                  instanceId="add-question-chapter-select"
                  value={addQuestionData.chapter}
                  onChange={handleAddQuestionChapterChange}
                  options={addQuestionOptions.chapters}
                  placeholder="Select Chapter"
                  styles={customStyles}
                  isSearchable={false}
                  components={{ DropdownIndicator: () => <FiChevronDown /> }}
                />
              </div>

              {/* Topic Dropdown */}
              <div className="add-question-dropdown">
                <label>Topic</label>
                <Select
                  instanceId="add-question-topic-select"
                  value={addQuestionData.topic}
                  onChange={handleAddQuestionTopicChange}
                  options={addQuestionOptions.topics}
                  placeholder="Select Topic"
                  styles={customStyles}
                  isSearchable={false}
                  isDisabled={!addQuestionData.chapter}
                  components={{ DropdownIndicator: () => <FiChevronDown /> }}
                />
              </div>

              {/* Sub Topic Dropdown */}
              <div className="add-question-dropdown">
                <label>Sub Topic</label>
                <Select
                  instanceId="add-question-subtopic-select"
                  value={addQuestionData.subTopic}
                  onChange={(selected) => {
                    setAddQuestionData(prev => ({ ...prev, subTopic: selected }));
                    setFetchedQuestion(null);
                  }}
                  options={addQuestionOptions.subTopics}
                  placeholder="Select Sub Topic"
                  styles={customStyles}
                  isSearchable={false}
                  isDisabled={!addQuestionData.topic}
                  components={{ DropdownIndicator: () => <FiChevronDown /> }}
                />
              </div>

              {/* Difficulty Level Dropdown */}
              <div className="add-question-dropdown">
                <label>Difficulty Level</label>
                <Select
                  instanceId="add-question-difficulty-select"
                  value={addQuestionData.difficultyLevel}
                  onChange={(selected) => {
                    setAddQuestionData(prev => ({ ...prev, difficultyLevel: selected }));
                  }}
                  options={[
                    { value: 'basic', label: 'Basic' },
                    { value: 'advanced', label: 'Advanced' }
                  ]}
                  placeholder="Choose difficulty level"
                  styles={customStyles}
                  isSearchable={false}
                  isDisabled={!addQuestionData.subTopic}
                  components={{ DropdownIndicator: () => <FiChevronDown /> }}
                />
              </div>

              {/* No Preview - Question will be added directly to list when Add is clicked */}

              {/* Buttons */}
              <div className="dfjs" style={{gap:'10px', marginTop:'30px'}}>
                <button
                  className="modal-no-button"
                  style={{ flex: 1 }}
                  onClick={() => {
                    setShowAddQuestionPopup(false);
                    setAddQuestionData({
                      chapter: null,
                      topic: null,
                      subTopic: null,
                      difficultyLevel: null
                    });
                    setFetchedQuestion(null);
                  }}
                >
                  Cancel
                </button>
                <button
                  className="modal-yes-button"
                  style={{ 
                    flex: 1,
                    opacity: !addQuestionData.subTopic || !addQuestionData.difficultyLevel ? 0.5 : 1,
                    cursor: !addQuestionData.subTopic || !addQuestionData.difficultyLevel ? 'not-allowed' : 'pointer'
                  }}
                  onClick={handleAddQuestionSubmit}
                  disabled={!addQuestionData.subTopic || !addQuestionData.difficultyLevel}
                >
                  Add
                </button>
              </div>
          </div>
        </div>
      )}


      {/* Delete Question Confirmation Popup */}
      {showDeleteQuestionPopup && (
        <div className="triangle-popup-overlay">
          <div className="tch-small-modal-content">
              <h3>
                Delete Question
              </h3>
              <p>
                If you delete, you will not be able to recover this question.
              </p>
              <p>
                Are you sure you want to proceed?
              </p>

              {/* Buttons */}
              <div  className="smallpopupbuttons">
                <button
                  className="modal-no-button"
                  style={{ flex: 1 }}
                  onClick={() => {
                    setShowDeleteQuestionPopup(false);
                    setQuestionToDelete(null);
                  }}
                >
                  No
                </button>
                <button
                  className="modal-yes-button"
                  style={{ flex: 1 }}
                  onClick={handleConfirmDeleteQuestion}
                >
                  Yes
                </button>
              </div>
          </div>
        </div>
      )}


      {/* Change Assignment Type Confirmation Popup */}
      {showChangeAssignmentTypePopup && (
        <div className="triangle-popup-overlay">
          <div className="tch-small-modal-content">
              <h3>
                Change Assignment Type?
              </h3>
              <p>
               All previous selections will be overwritten.
              </p>
              <div className="smallpopupbuttons">
                <button
                  className="modal-no-button"
                  style={{ flex: 1 }}
                  onClick={handleCancelAssignmentTypeChange}
                >
                  No
                </button>
                <button
                  className="modal-yes-button"
                  style={{ flex: 1 }}
                  onClick={handleConfirmAssignmentTypeChange}
                >
                  Yes
                </button>
              </div>
          </div>
        </div>
      )}

      {/* Rename Test Popup */}
      {showRenameTestPopup && (
        <div className="triangle-popup-overlay">
          <div className="tch-small-modal-content">
              <h3>
                Rename Test
              </h3>
              <div style={{ margin: '20px 0' }}>
                <label style={{ display: 'block', margin: '0px', color: '#5E5E5E', fontSize: '14px', fontWeight: '500' , textAlign:'left' }}>
                  Test Name
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="text"
                    value={newTestName}
                    onChange={(e) => setNewTestName(e.target.value)}
                    placeholder="Enter test name"
                    style={{
                      width: '100%',
                      padding: '10px 35px 10px 10px',
                      borderRadius: '8px',
                      border: '1px solid #6166AE',
                      fontSize: '16px',
                      outline: 'none',
                      boxShadow: '0px 2px 5px rgba(0,0,0,0.06)'
                    }}
                  />
                  {newTestName && (
                    <button
                      onClick={() => setNewTestName('')}
                      style={{
                        position: 'absolute',
                        right: '10px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#999',
                        fontSize: '18px',
                        padding: '0',
                        width: '20px',
                        height: '20px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>
              <div className="smallpopupbuttons">
                <button
                  className="modal-no-button"
                  style={{ flex: 1 }}
                  onClick={handleCancelRename}
                >
                  Cancel
                </button>
                <button
                  className="modal-yes-button"
                  style={{ 
                    flex: 1,
                    opacity: !newTestName.trim() ? 0.5 : 1,
                    cursor: !newTestName.trim() ? 'not-allowed' : 'pointer'
                  }}
                  onClick={handleSaveRenamedTest}
                  disabled={!newTestName.trim()}
                >
                  Save Changes
                </button>
              </div>
          </div>
        </div>
      )}




      {/* Go Back Confirmation Popup */}
      {showGoBackConfirmPopup && (
        <div className="triangle-popup-overlay">
          <div className="tch-small-modal-content">
              <h3>
                Go Back?
              </h3>
              <p>
               All changes you make will be discarded.
              </p>
              <div className="smallpopupbuttons">
                <button
                  className="modal-no-button"
                  style={{ flex: 1 }}
                  onClick={handleCancelGoBack}
                >
                  Cancel
                </button>
                <button
                  className="modal-yes-button"
                  style={{ flex: 1 }}
                  onClick={handleConfirmGoBack}
                >
                  Go back
                </button>
              </div>
          </div>
        </div>
      )}


      {/* Assign Chapters/Topics Popup */}
      {showAssignChaptersTopicsPopup && (
        <div className="triangle-popup-overlay">
          <div className="tch-small-modal-content">
              <h3>
                Assign Chapters/Topics
              </h3>
              <p>
                Certain chapters or topics are not yet assigned to the selected class(es). Proceeding will automatically assign them. Would you like to continue?
              </p>
              <div className="smallpopupbuttons">
                <button
                  className="modal-no-button"
                  style={{ flex: 1 }}
                  onClick={() => setShowAssignChaptersTopicsPopup(false)}
                >
                  Cancel
                </button>
                <button
                  className="modal-yes-button"
                  style={{ flex: 1 }}
                  onClick={() => {
                    setShowAssignChaptersTopicsPopup(false);
                    handleNextStep();
                  }}
                >
                  Yes
                </button>
              </div>
          </div>
        </div>
      )}



      {/* Change Tabs Confirmation Popup */}
      {showChangeTabsPopup && (
        <div className="triangle-popup-overlay">
          <div className="tch-small-modal-content">
              <h3>
                Change Tabs?
              </h3>
              <p>
                Changing tabs will cause all your selections to be removed. Proceed anyway?
              </p>
              <div className="smallpopupbuttons">
                <button
                  className="modal-no-button"
                  style={{ flex: 1 }}
                  onClick={handleCancelChangeTab}
                >
                  Cancel
                </button>
                <button
                  className="modal-yes-button"
                  style={{ flex: 1 }}
                  onClick={handleConfirmChangeTab}
                >
                  Proceed
                </button>
              </div>
          </div>
        </div>
      )}
   



      {/* Cancel Customization Confirmation Popup */}
      {showCancelCustomizationPopup && (
        <div className="triangle-popup-overlay">
          <div className="tch-small-modal-content">
            <h3>
              Cancel Customization?
            </h3>
            <p>
              All changes made will be lost. Proceed?
            </p>
            <div className="smallpopupbuttons">
              <button
                className="modal-no-button"
                style={{ flex: 1 }}
                onClick={handleCancelCancelCustomization}
              >
                No
              </button>
              <button
                className="modal-yes-button"
                style={{ flex: 1 }}
                onClick={handleConfirmCancelCustomization}
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}





      {showSuccessPopup && (
        <div className="success-popup-overlay">
          <div className="success-popup">
            <div className="success-popup-content">
              <Image src={SuccesPopup} alt="Success Icon" className="success-icon" width={80} height={80} />
              <h3 style={{color:'#5E5E5E'}}>Successful</h3>
              <p style={{color:'#949494'}}>Your Revision test has been assigned successfully! </p>
            </div>
          </div>
        </div>
      )}




      {isLoader ? <Loader /> : ""}
      <ToastContainer
        position="bottom-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </div>
    </MathJaxContext>
  );
};

export default GenerateRevision;
