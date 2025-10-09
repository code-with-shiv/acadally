import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Left from "../../../../public/images/teacher/left.svg";
import Loader from "../../components/teacher/Loader";
import Ai_button from "../../../../public/images/teacher/Ai_Blue_Button.svg";
import Ai_circle from "../../../../public/images/teacher/Ai_circle_button.svg";
import RightBlueArrow from "../../../../public/images/teacher/rightBlueArrow.svg";
import RevisionEdit from "../../../../public/images/teacher/revisionEdit.svg";
import { MathJax, MathJaxContext } from "better-react-mathjax";
import { fetchGradeSubjects, fetchSubjectChapters, generateRevisionTest, fetchRevisionStudents, assignRevisionTest, fetchChapterTopics } from "../../api/teacherAPI";
import Select from "react-select";
import { FiChevronDown } from "react-icons/fi";
import SuccesPopup from '../../../../public/images/teacher/SuccesPopup.svg';
import CLTIcon from '../../../../public/images/teacher/CLTIcon.svg';
import Summary1 from '../../../../public/images/teacher/Summary1.svg';
import Summary2 from '../../../../public/images/teacher/Summary2.svg';
import Summary3 from '../../../../public/images/teacher/Summary3.svg';
import CustomizeTest from "../../../../public/images/teacher/customizeTest.svg";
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
  const [selectedChapterForCustomization, setSelectedChapterForCustomization] = useState(null);
  const [selectedTopics, setSelectedTopics] = useState({});
  const [chapterTopics, setChapterTopics] = useState([]);
  const [isLoadingTopics, setIsLoadingTopics] = useState(false);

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
    setSelectedChapters(prev => {
      if (prev.includes(chapterId)) {
        // Remove chapter if already selected
        const newSelection = prev.filter(id => id !== chapterId);
        setModalData(prevData => ({ ...prevData, selectedChapters: newSelection }));
        return newSelection;
      } else {
        // Add chapter if not selected (max 3 chapters)
        if (prev.length < 3) {
          const newSelection = [...prev, chapterId];
          setModalData(prevData => ({ ...prevData, selectedChapters: newSelection }));
          return newSelection;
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

      // Call the API
      const response = await generateRevisionTest(modalData.selectedCourseId, selectedChapters);
      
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
    if (!studentsData || !studentsData.classes) return 0;
    return studentsData.classes.reduce((total, classData) => {
      return total + (classData.students ? classData.students.length : 0);
    }, 0);
  };















  // // Handle class filter click
  // const handleClassFilterClick = (sectionId) => {
  //   // Only allow filtering if there are multiple classes
  //   if (studentsData && studentsData.classes && studentsData.classes.length > 1) {
  //     setSelectedClassFilter(selectedClassFilter === sectionId ? null : sectionId);
  //   }
  // };

  // // Check if multiple classes exist
  // const hasMultipleClasses = () => {
  //   return studentsData && studentsData.classes && studentsData.classes.length > 1;
  // };

  // // Get filtered questions based on selected class (if any)
  // const getClassFilteredQuestions = (questions) => {
  //   if (!selectedClassFilter || !studentsData || !studentsData.classes) {
  //     return questions;
  //   }

  //   // Find the selected class
  //   const selectedClass = studentsData.classes.find(cls => cls.section_id === selectedClassFilter);
  //   if (!selectedClass || !selectedClass.students) {
  //     return questions;
  //   }
  //   // Extract student IDs from the selected class
  //   const studentIds = selectedClass.students.map(student => student.student_id);
  //   return questions.filter(question => {
  //     return true;
  //   });
  // };
















  // Reset difficulty/chapter filters whenever you leave the review step (4)
  useEffect(() => {
    if (currentStep !== 4) {
      setSelectedDifficultyFilter(null);
      setSelectedFilterChapter(null);
    }
  }, [currentStep]);

  // Handle customize topics popup
  const handleCustomizeTopicsClick = async (chapter) => {
    setSelectedChapterForCustomization(chapter);
    setShowCustomizeTopicsPopup(true);
    setIsLoadingTopics(true);
    
    try {
      const response = await fetchChapterTopics(modalData.selectedCourseId, chapter.chapter_id);
      if (response.status === 'success') {
        setChapterTopics(response.data.topics);
        
        // Initialize selected topics based on is_assigned_to_all
        const initialSelectedTopics = {};
        response.data.topics.forEach(topic => {
          if (topic.is_assigned_to_all) {
            if (!initialSelectedTopics[chapter.chapter_id]) {
              initialSelectedTopics[chapter.chapter_id] = [];
            }
            initialSelectedTopics[chapter.chapter_id].push(topic.topic_id);
          }
        });
        
        setSelectedTopics(prev => ({
          ...prev,
          ...initialSelectedTopics
        }));
      }
    } catch (error) {
      console.error('Error fetching chapter topics:', error);
    } finally {
      setIsLoadingTopics(false);
    }
  };

  // Handle topic selection in popup
  const handleTopicSelection = (chapterId, topicId) => {
    setSelectedTopics(prev => {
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

  // Handle select all topics
  const handleSelectAllTopics = (chapterId) => {
    const availableTopics = chapterTopics.filter(topic => !topic.is_assigned_to_all);
    const availableTopicIds = availableTopics.map(topic => topic.topic_id);
    const assignedTopicIds = chapterTopics.filter(topic => topic.is_assigned_to_all).map(topic => topic.topic_id);
    
    setSelectedTopics(prev => {
      const currentChapterTopics = prev[chapterId] || [];
      const allAvailableSelected = availableTopicIds.every(id => currentChapterTopics.includes(id));
      
      if (allAvailableSelected) {
        // Unselect all available topics, keep only the assigned ones
        return {
          ...prev,
          [chapterId]: assignedTopicIds
        };
      } else {
        // Select all available topics plus existing assigned ones
        return {
          ...prev,
          [chapterId]: [...new Set([...assignedTopicIds, ...availableTopicIds])]
        };
      }
    });
  };

  // Apply topic selection
  const handleApplyTopicSelection = () => {
    setShowCustomizeTopicsPopup(false);
    setSelectedChapterForCustomization(null);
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
    if (currentStep > 1) {
      // Skip step 3 when going back from step 4 - go directly to step 2
      if (currentStep === 4) {
        setCurrentStep(2);
      } else if (currentStep === 2) {
        setModalData({ ...modalData, selectedGrade: null });
        setCurrentStep(1);
      } else {
        setCurrentStep(currentStep - 1);
      }
      // Scroll to top when moving to previous step
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleGoBack = () => {
    router.back();
  };

  // Function to handle test assignment
  const handleAssignTest = async () => {
    try {
      setIsLoader(true);
      
      // Extract test_id and test_name from generatedTestData
      const revisionTestId = generatedTestData?.test_id;
      const testName = generatedTestData?.test_name;
      
      // Extract section_ids from studentsData
      const sectionIds = studentsData?.classes?.map(classData => classData.section_id) || [];
      
      if (!revisionTestId) {
        console.error('No test ID found');
        return;
      }
      
      if (sectionIds.length === 0) {
        console.error('No section IDs found');
        return;
      }
      
      // Call the assign test API
      const response = await assignRevisionTest(
        revisionTestId,
        "byclasses", // assignment_mode based on the API screenshot
        sectionIds,
        testName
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
              Select upto 3 chapters to include. Only chapters you&lsquo;ve assigned will be available.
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
        
        return (
          <div className="generate-revision-content">
            <h2 style={{marginBottom:'20px'}}>Review Questions</h2>
            <div className="questions-overview">
              <div>
                <h5>Questions Overview</h5>
                <p>{meta.total_question_count} Questions</p>
                <div className="question-filters">
                  <button 
                    className={`filter-btn-green ${selectedDifficultyFilter === 'basic' ? 'active' : ''}`} 
                    style={{padding:'5px 10px'}}
                    onClick={() => handleDifficultyFilterClick('basic')}
                  >
                    {meta.basic_questions_count} Basic
                  </button>
                  <button 
                    className={`filter-btn-blue ${selectedDifficultyFilter === 'advanced' ? 'active' : ''}`} 
                    style={{padding:'5px 10px'}}
                    onClick={() => handleDifficultyFilterClick('advanced')}
                  >
                    {meta.advance_questions_count} Advanced
                  </button>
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
              </div>
            </div>

            <div className="questions-list">
              {filteredQuestions?.map((item, index) => (
                <div key={item.question_id || index} className="question-card">
                  <div className="question-header">
                    <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                      <Image src={item.icon} alt="Assignment Icon" width={50} height={50} />
                      <div className="revision-details" style={{gap:'0px'}}>
                        <h3>{getChapterName(item.chapter_id)}
                          <button className={`filter-btn-${item.level === 'basic' ? 'green' : 'blue'}`} style={{padding:'5px 10px' , marginLeft:'10px'}}>
                            {item.level === 'basic' ? 'Basic' : 'Advanced'}
                          </button>
                        </h3>
                        <p>Subtopic : {item.lu_name}</p>
                      </div>
                    </div>
                  
                    {/* <button className="replace-btn">Replace</button> */}
                  </div>
                  <div className="question" style={{ margin: "15px 0px" }}>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                      <div className="revision-question-number" >
                        {index + 1}.
                      </div>
                      <div className="question-content" style={{ flex: 1 }}>
                        {item.question_text.map((qItem, qIdx) =>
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
                    {item.options.map((optionArr, optIdx) => (
                      <div
                        key={optIdx}
                        className={`option-item ${
                          showAnswers && item.correctoption === String.fromCharCode(65 + optIdx) ? "correct" : ""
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
              ))}
            </div>

          </div>
        );









        case 5:
          return (
            <div className="generate-revision-content">
              <h2>Assign</h2>
              <div className="assign-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Test Name</label>
                    <input
                      type="text"
                      placeholder="Math Revision Test 1"
                      value={modalData.testName}
                      onChange={(e) => setModalData({...modalData, testName: e.target.value})}
                    />
                  </div>
                  <div className="form-group">
                    <label>Assign To</label>
                    <select>
                      <option>Classes</option>
                    </select>
                  </div>
                </div>

                <div className="classes-section">
                  <h3>Classes 09</h3>
                  <div className="classes-grid">
                    {/* {classes.map((classItem) => (
                      <div key={classItem.id} className="class-card-assign">
                        <input type="checkbox" />
                        <div>
                          <h4>{classItem.name}</h4>
                          <p>{classItem.students} Students</p>
                        </div>
                      </div>
                    ))} */}
                  </div>
                </div>
              </div>
            </div>
          );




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
                    <h3>{generatedTestData?.test_name}</h3>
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
                        <p>Classes</p>
                      </div>
                    </div>

                    <div className="revision-class-card" style={{gap: '15px' , flexDirection: 'row'}}>
                      <Image src={Summary2} className="icon-container" alt="Assignment Icon" width={25} height={25} />
                      <div className="class-info" style={{ flexDirection:'column' , alignItems:'flex-start' , margin:'0px'}}> 
                        <h5 style={{fontSize:'20px'}}>Total Students</h5>
                        <p>{getTotalStudentsCount()} Students</p>
                      </div>
                    </div>

                    <div className="revision-class-card" style={{gap: '15px' , flexDirection: 'row'}}>
                      <Image src={Summary3} alt="Assignment Icon" width={40} height={40} />
                      <div className="class-info" style={{ flexDirection:'column' , alignItems:'flex-start' , margin:'0px'}}> 
                        <h5 style={{fontSize:'20px'}}>Questions</h5>
                        <p>{generatedTestData?.meta?.total_question_count || 18} ({generatedTestData?.meta?.basic_questions_count || 6} Basic, {generatedTestData?.meta?.advance_questions_count || 12} Advanced) </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="revision-item">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '15px' }}>
                  <h3 className="assigned-questions-title">Assigned to</h3>
 
                </div>
                <div className="assigned-to-section">
                  <div className="class-cards-container">
                    {studentsData && studentsData.classes && studentsData.classes.length > 0 ? (
                      studentsData.classes.map((classData, index) => (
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
                    ) : (<></>)}
                  </div>
                </div>
              </div>
            </div>

            <div className="assigned-questions">
              <h4 className="assigned-questions-title">
                Assigned Questions ({generatedTestData?.questions?.length || 10})
                {selectedClassFilter && studentsData && studentsData.classes && (
                  <span style={{ fontSize: '14px', fontWeight: '400', color: '#666', marginLeft: '10px' }}>
                    - Filtered by {studentsData.classes.find(cls => cls.section_id === selectedClassFilter)?.class_name}
                  </span>
                )}
              </h4>
              <div className="questions-summary">
                {generatedTestData?.questions?.map((question, index) => {
                  const chapterData = generatedTestData?.meta?.chapter_summary?.find(
                    ch => ch.chapter_id === question.chapter_id
                  );
                  
                  return (
                    <div key={index} className="question-summary-item">
                      <div className="question-summary-header">
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <span className="question-type-badge">{chapterData?.name}</span>
                          <span className="subtopic-text"> Subtopic : {question.lu_name}</span>
                        </div>
                        <button 
                          className={`filter-btn-${question.level === 'basic' ? 'green' : 'blue'}`}
                          style={{padding:'5px 10px'}}
                        >
                          {question.level === 'basic' ? 'Basic' : 'Advanced'}
                        </button>
                      </div>
                      <div className="question-summary-content">
                        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                          <div className="revision-question-number" >
                            {index + 1}.
                          </div>
                          <div className="question" style={{ flex: 1, width: '100%', overflow: 'hidden' , margin:'0px' }}>
                            {question.question_text?.map((qItem, qIdx) =>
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
        {currentStep > 1 && currentStep < 6 && currentStep !== 3 && (
          <button className="modal-no-button" style={{width:'170px'}} onClick={handlePrevStep}>
            Back
          </button>
        )}
        {currentStep === 2 && (
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              className="customize-topics-button"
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
              Next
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
          <button
            className="modal-yes-button" 
            style={{width:'170px'}}
            onClick={handleNextStep}
          >
            Next
          </button>
        )}
        {currentStep === 6 && (
          <button
            className="modal-yes-button" style={{width:'170px'}}
            onClick={() => setShowConfirmAssignPopup(true)}
          >
            Assign Test
          </button>
        )}

        {/* Confirmation Popup */}
        {showConfirmAssignPopup && (
          <div className="triangle-popup-overlay">
            <div className="success-popup" style={{ width: 400, height: 250 }}>
              <div className="success-popup-content" style={{ padding: '32px 24px 24px 24px', textAlign: 'center' }}>
                <h3 style={{ color: '#222', fontWeight: 600, fontSize: '22px', marginBottom: '12px' }}>Assign Revision</h3>
                <p style={{ color: '#5E5E5E', fontSize: '16px', marginBottom: '28px' }}>Are you sure you want to assign this test?</p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
                  <button
                    className="modal-no-button"
                    style={{ minWidth: 160 }}
                    onClick={() => setShowConfirmAssignPopup(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="modal-yes-button"
                    style={{ minWidth: 160 }}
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
          </div>
        )}
      </div>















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
                      chapterTopics.length > 0 && (
                        chapterTopics.every(topic => topic.is_assigned_to_all) ||
                        (chapterTopics.filter(topic => !topic.is_assigned_to_all).length > 0 && 
                         chapterTopics.filter(topic => !topic.is_assigned_to_all).every(topic =>
                           selectedTopics[selectedChapterForCustomization.chapter_id]?.includes(topic.topic_id)
                         ))
                      )
                    }
                    onChange={() => handleSelectAllTopics(selectedChapterForCustomization.chapter_id)}
                    disabled={
                      chapterTopics.length === 0 || 
                      chapterTopics.every(topic => topic.is_assigned_to_all)
                    }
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
                    const isSelected = selectedTopics[selectedChapterForCustomization.chapter_id]?.includes(topic.topic_id) || false;
                    const isDisabled = topic.is_assigned_to_all;
                    
                    return (
                      <div 
                        key={topic.topic_id} 
                        className="progress-item"
                        style={{ 
                          opacity: isDisabled ? 0.7 : 1
                        }}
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
                            disabled={isDisabled}
                            onChange={() => !isDisabled && handleTopicSelection(selectedChapterForCustomization.chapter_id, topic.topic_id)}
                            style={{ 
                              cursor: isDisabled ? 'not-allowed' : 'pointer'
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
    </div>
    </MathJaxContext>
  );
};

export default GenerateRevision;
