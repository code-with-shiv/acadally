import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Left from "../../../../public/images/teacher/left.svg";
import Loader from "../../components/teacher/Loader";
import Ai_button from "../../../../public/images/teacher/Ai_Blue_Button.svg";
import Ai_circle from "../../../../public/images/teacher/Ai_circle_button.svg";
import { MathJax, MathJaxContext } from "better-react-mathjax";
import { fetchGradeSubjects, fetchSubjectChapters } from "../../api/teacherAPI";
import Select from "react-select";
import { FiChevronDown } from "react-icons/fi";

import CLTIcon from '../../../../public/images/teacher/CLTIcon.svg';
import Summary1 from '../../../../public/images/teacher/Summary1.svg';
import Summary2 from '../../../../public/images/teacher/Summary2.svg';
import Summary3 from '../../../../public/images/teacher/Summary3.svg';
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

  // Fetch grades from API
  const fetchGrades = async () => {
    try {
      setIsLoader(true);
      const response = await fetchGradeSubjects();
      console.log('API Response:', response);
      
      if (response.success && response.data) {
        setGrades(response.data);
      } else if (response.data) {
        // If response structure is different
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
      setIsLoader(true);
      const response = await fetchSubjectChapters(courseId);
      console.log('Chapters API Response:', response);
      
      if (response.success && response.data && response.data.chapters && response.data.chapters.length > 0) {
        // The API returns nested structure, so we need to extract the chapters array
        const chaptersData = response.data.chapters[0].chapters || [];
        setChapters(chaptersData);
      } else if (response.data && response.data.chapters) {
        const chaptersData = response.data.chapters[0]?.chapters || [];
        setChapters(chaptersData);
      }
    } catch (error) {
      console.error('Error fetching chapters:', error);
      setChapters([]);
    } finally {
      setIsLoader(false);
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
    if (!modalData.selectedGrade || !grades.length) return [];
    
    const selectedGradeData = grades.find(grade => grade.grade_name === modalData.selectedGrade);
    return selectedGradeData ? selectedGradeData.subjects : [];
  }, [modalData.selectedGrade, grades]);

  // Generate subject options for the dropdown
  const subjectOptions = useMemo(() => {
    const options = [
      { value: '', label: 'Select Subject', subjectId: null, courseId: null, isDisabled: true }
    ];

    // Add actual subject options if subjects are available
    return [...options, ...(getSubjectsForSelectedGrade?.map((subject) => ({
      value: subject.subject_name,
      label: subject.subject_name,
      subjectId: subject.subject_id,
      courseId: subject.course_id,
    })) || [])];
  }, [getSubjectsForSelectedGrade]);

  // Auto-select first subject when subject options are available
  useEffect(() => {
    if (subjectOptions.length > 1 && !selectedSubject) {
      // Get the first non-disabled option (skip the placeholder)
      const firstSubject = subjectOptions.find(option => !option.isDisabled);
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

  // MathJax configuration
  const mathJaxConfig = {
    tex: {
      inlineMath: [
        ["$", "$"],
        ["\\(", "\\)"],
      ],
      displayMath: [
        ["$$", "$$"],
        ["\\[", "\\]"],
      ],
      processEscapes: true,
    },
    svg: {
      fontCache: "global",
    },
    startup: {
      typeset: true,
    },
  };

  // Sample question data
  const questionData = [
    {
      question_id: 1,
      question: [
        {
          type: "text",
          content: "If 4 is a factor of x and 104 is a multiple of x, which of the following cannot be the value of x?"
        }
      ],
      options: [
        [{ type: "text", content: "8" }],
        [{ type: "text", content: "26" }],
        [{ type: "text", content: "52" }],
        [{ type: "text", content: "13" }]
      ],
      correct_answer: 3,
      is_latex: false
    },
    {
      question_id: 2,
      question: [
        {
          type: "text",
          content: "Solve for x: $2x + 3 = 7$"
        }
      ],
      options: [
        [{ type: "text", content: "$x = 1$" }],
        [{ type: "text", content: "$x = 2$" }],
        [{ type: "text", content: "$x = 3$" }],
        [{ type: "text", content: "$x = 4$" }]
      ],
      correct_answer: 1,
      is_latex: true
    }
  ];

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
    // { number: 5, title: 'Assign', status: currentStep === 5 ? 'active' : currentStep > 5 ? 'completed' : 'inactive' },
    {
      number: 5,
      title: "Summary",
      status: currentStep === 5 ? "active" : "inactive",
    },
  ];

  const classes = [
    { id: 1, name: "Class 9A", students: 32 },
    { id: 2, name: "Class 9A", students: 32 },
    { id: 3, name: "Class 9A", students: 32 },
    { id: 4, name: "Class 9A", students: 32 },
    { id: 5, name: "Class 9A", students: 32 },
    { id: 6, name: "Class 9A", students: 32 },
  ];

  const handleNextStep = () => {
    if (currentStep < 6) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  //   const handleGoBack = () => {
  //     // Navigate back to revision page
  //     router.push('/teacher/revision');
  //   };
  const handleGoBack = () => {
    // setIsLoader(true);
    router.back();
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
                      {/* <div className="grade-icon">📚</div> */}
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
                {/* <label>Subject</label> */}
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
              Choose 2 to 3 Chapters to include
            </p>

            <div className="chapters-grid">
              {chapters && chapters.length > 0 ? (
                chapters.map((chapter) => (
                  <div
                    key={chapter.chapter_id}
                    className={`gen-chapter-card ${
                      selectedChapters.includes(chapter.chapter_id) ? "genselected" : ""
                    }`}
                    onClick={() => handleChapterSelection(chapter.chapter_id)}
                  >
                    <input
                      type="checkbox"
                      checked={selectedChapters.includes(chapter.chapter_id)}
                      onChange={() => handleChapterSelection(chapter.chapter_id)}
                      onClick={(e) => e.stopPropagation()}
                    />
                    <span>{chapter.chapter_name}</span>
                  </div>
                ))
              ) : (
                <div>
                  {modalData.selectedSubject ? 'Loading chapters...' : 'Please select a subject to view chapters'}
                </div>
              )}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="generate-revision-content">
            <div className="test-generation-header">
              <div className="magic-icon">
                <Image src={Ai_circle} alt="Back Icon" width={35} height={35} />{" "}
                <span>Test Generation</span>
              </div>
              <p>Selected Chapters:</p>
              <div className="selected-chapters">
                <span className="chapter-tag">Number System</span>
                <span className="chapter-tag">Polynomials</span>
                <span className="chapter-tag">Linear Equations</span>
              </div>
            </div>
            <div className="generation-status">
              <div className="magic-icon-large">
                <Image src={Ai_button} alt="Back Icon" width={50} height={50} />{" "}
                <span>Generating your Test!</span>
              </div>
              <p>
                Analyzing curriculum and creating questions based on Bloom's
                Taxonomy*
              </p>
              <div className="gen-progress-bar">
                <div className="gen-progress-fill"></div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="generate-revision-content">
            <h2>Review Questions</h2>
            <div className="questions-overview">
              <div>
                <h5>Questions Overview</h5>
                <p>18 Questions</p>
                <div className="question-filters">
                  <button className="filter-btn-green">6 Basic</button>
                  <button className="filter-btn-blue">12 Advanced</button>
                </div>
              </div>

              <div>
                <div className="overview-item">
                  <span>The Living Organisms Characteristics and Habitats</span>
                  <span className="question-count">6 Questions →</span>
                </div>
                <div className="overview-item">
                  <span>Chemical Effects of Electric Current</span>
                  <span className="question-count">6 Questions →</span>
                </div>
                <div className="overview-item">
                  <span>Conservation of Plants and Animals</span>
                  <span className="question-count">6 Questions →</span>
                </div>
              </div>
            </div>

            <div className="dfjs">
              <h3 className="section-title">Question List (10)</h3>

              <div className="dfa g10">
                <h4
                  className="section-title"
                  style={{ margin: "0px", fontSize: "16px", color: "#6166AE" }}
                >
                  {" "}
                  Show Answers{" "}
                </h4>
                <label className="switch">
                  <input type="checkbox" className="select-topic-checkbox" />
                  <span className="slider"></span>
                </label>
              </div>
            </div>

            <div className="questions-list">
              {questionData?.map((item, index) => (
                <div key={item.question_id || index} className="question-card">
                  <div className="question-header">
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <Image src={CLTIcon} className="icon-container" alt="Assignment Icon" width={20} height={20} />
                      <div className="revision-details">
                        <h3>6001 - Revision Test   -  {index + 1} <button className="filter-btn-green" style={{padding:'5px 10px'}}>Basic</button></h3>
                        <p>Chapters: 03 (Integers , Fractions, Decimals)</p>
                      </div>
                    </div>
                  
                    <button className="replace-btn">Replace</button>
                  </div>
                  <div className="question" style={{ margin: "15px 0px" }}>
                    {item.question.map((qItem, qIdx) =>
                      qItem.type === "text" ? (
                        item.is_latex ? (
                          <MathJax
                            key={qIdx}
                            dynamic
                            style={{
                              fontSize: "18px",
                              fontFamily: "'Times New Roman', Times, serif",
                              color: "#222",
                            }}
                          >
                            {qItem.content.replace(/<[^>]+>/g, "")}
                          </MathJax>
                        ) : (
                          <span
                            key={qIdx}
                            style={{
                              fontSize: "18px",
                              fontFamily: "'Times New Roman', Times, serif",
                              color: "#222",
                            }}
                            dangerouslySetInnerHTML={{ __html: qItem.content }}
                          />
                        )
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
                  <div className="options-grid">
                    {item.options.map((optionArr, optIdx) => (
                      <div
                        key={optIdx}
                        className={`option-item ${
                          item.correct_answer === optIdx ? "correct" : ""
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
                          <span className="option-text">
                            {optionArr.map((optChild, childIdx) =>
                              optChild.type === "text" ? (
                                item.is_latex ? (
                                  <MathJax
                                    key={childIdx}
                                    dynamic
                                    style={{
                                      fontSize: "16px",
                                      fontFamily:
                                        "'Times New Roman', Times, serif",
                                      color: "#333",
                                    }}
                                  >
                                    {optChild.content.replace(/<[^>]+>/g, "")}
                                  </MathJax>
                                ) : (
                                  <span
                                    key={childIdx}
                                    style={{
                                      fontSize: "16px",
                                      fontFamily:
                                        "'Times New Roman', Times, serif",
                                      color: "#333",
                                    }}
                                    dangerouslySetInnerHTML={{
                                      __html: optChild.content,
                                    }}
                                  />
                                )
                              ) : optChild.type === "image" &&
                                optChild.content ? (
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

      //   case 5:
      //     return (
      //       <div className="generate-revision-content">
      //         <h2>Assign</h2>
      //         <div className="assign-form">
      //           <div className="form-row">
      //             <div className="form-group">
      //               <label>Test Name</label>
      //               <input
      //                 type="text"
      //                 placeholder="Math Revision Test 1"
      //                 value={modalData.testName}
      //                 onChange={(e) => setModalData({...modalData, testName: e.target.value})}
      //               />
      //             </div>
      //             <div className="form-group">
      //               <label>Assign To</label>
      //               <select>
      //                 <option>Classes</option>
      //               </select>
      //             </div>
      //           </div>

      //           <div className="classes-section">
      //             <h3>Classes 09</h3>
      //             <div className="classes-grid">
      //               {classes.map((classItem) => (
      //                 <div key={classItem.id} className="class-card-assign">
      //                   <input type="checkbox" />
      //                   <div>
      //                     <h4>{classItem.name}</h4>
      //                     <p>{classItem.students} Students</p>
      //                   </div>
      //                 </div>
      //               ))}
      //             </div>
      //           </div>
      //         </div>
      //       </div>
      //     );

      case 5:
        return (
          <div className="generate-revision-content">
            <h2>Summary</h2>


            <div className="revision-items">
              <div className="revision-item">
                <div className="revision-item-header">
                  <div className="revision-details">
                    <h3>Math Revision Test 1</h3>
                    <p>Number System , Polynomials, Linear Equations</p>
                  </div>
                  <div className="revision-item-right">
                    <div className="grade-badge">Grade 7</div>
                  </div>
                </div>

                <div className="assigned-to-section">
                  <div className="class-cards-container">
                    <div className="revision-class-card" style={{gap: '15px' , flexDirection: 'row'}}>
                      <Image src={Summary1} className="icon-container" alt="Assignment Icon" width={25} height={25} />
                      <div className="class-info" style={{ flexDirection:'column' , alignItems:'flex-start' , margin:'0px'}}> 
                        <h5 style={{fontSize:'20px'}}>Assignment Type</h5>
                        <p>Individual Students </p>
                      </div>
                    </div>

                    <div className="revision-class-card" style={{gap: '15px' , flexDirection: 'row'}}>
                      <Image src={Summary2} className="icon-container" alt="Assignment Icon" width={25} height={25} />
                      <div className="class-info" style={{ flexDirection:'column' , alignItems:'flex-start' , margin:'0px'}}> 
                        <h5 style={{fontSize:'20px'}}>Total Students</h5>
                        <p>12 Students</p>
                      </div>
                    </div>

                    <div className="revision-class-card" style={{gap: '15px' , flexDirection: 'row'}}>
                      <Image src={Summary3} className="icon-container" alt="Assignment Icon" width={25} height={25} />
                      <div className="class-info" style={{ flexDirection:'column' , alignItems:'flex-start' , margin:'0px'}}> 
                        <h5 style={{fontSize:'20px'}}>Questions</h5>
                        <p>18 (6 Basic, 12 Advanced) </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="revision-item">
                <h3 className="assigned-questions-title">Assigned to</h3>
                <div className="assigned-to-section">
                  <div className="class-cards-container">
                    <div className="revision-class-card">
                      <div className="class-info" style={{ flexDirection:'column' , alignItems:'flex-start' , margin:'0px'}}> 
                        <h5 style={{fontSize:'18px'}}>Class 7A </h5>
                        <p>Students : 32/50</p>
                      </div>
                    </div>

                    <div className="revision-class-card">
                      <div className="class-info" style={{ flexDirection:'column' , alignItems:'flex-start' , margin:'0px'}}> 
                        <h5 style={{fontSize:'18px'}}>Class 7B</h5>
                        <p>Students : 32/50</p>
                      </div>
                    </div>

                    <div className="revision-class-card">
                      {/* <Image src={Summary3} className="icon-container" alt="Assignment Icon" width={25} height={25} /> */}
                      <div className="class-info" style={{ flexDirection:'column' , alignItems:'flex-start' , margin:'0px'}}> 
                        <h5 style={{fontSize:'18px'}}>Class 7A </h5>
                        <p>Students : 32/50</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>


            <div className="assigned-questions">
              <h4 className="assigned-questions-title">Assigned Questions (10)</h4>
              <div className="questions-summary">
                <div className="question-summary-item">
                  <div className="question-summary-header">
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span className="question-type-badge">Number System</span>
                      <span className="subtopic-text">Subtopic: Rational Numbers</span>
                    </div>
                    <span className="difficulty-badge advanced">Advance</span>
                  </div>
                  <div className="question-summary-content">
                    <span className="question-text">
                      1 - If 4 is a factor of x and 104 is a multiple of x, which of the following cannot be the value of x?
                    </span>
                  </div>
                </div>
                <div className="question-summary-item">
                  <div className="question-summary-header">
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span className="question-type-badge">Number System</span>
                      <span className="subtopic-text">Subtopic: Rational Numbers</span>
                    </div>
                    <span className="difficulty-badge basic">Basic</span>
                  </div>
                  <div className="question-summary-content">
                    <span className="question-text">
                      2 - If 4 is a factor of x and 104 is a multiple of x, which of the following cannot be the value of x?
                    </span>
                  </div>
                </div>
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
      <div className="generate-revision-page">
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

      <div className="generate-revision-body">{renderStepContent()}</div>


      <div className="generate-revision-footer">
        {currentStep > 1 && currentStep < 6 && (
          <button className="modal-no-button" style={{width:'170px'}} onClick={handlePrevStep}>
            Back
          </button>
        )}
        {currentStep > 1 && currentStep < 5 && (
          <button
            className="modal-yes-button" 
            style={{
              width:'170px',
              opacity: currentStep === 2 && selectedChapters.length < 2 ? 0.5 : 1,
              cursor: currentStep === 2 && selectedChapters.length < 2 ? 'not-allowed' : 'pointer'
            }}
            disabled={currentStep === 2 && selectedChapters.length < 2}
            onClick={
              currentStep === 3
                ? () => setTimeout(handleNextStep, 2000)
                : handleNextStep
            }
          >
            {currentStep === 2
              ? `Create Test`
              : "Next"}
          </button>
        )}
        {/* {currentStep === 5 && (
            <button className="next-button" onClick={handleNextStep}>
              Next 5/5
            </button>
          )} */}
        {currentStep === 5 && (
          <button
            className="modal-yes-button" style={{width:'170px'}}
            onClick={() => {
              handleGoBack();
            }}
          >
            Assign Test
          </button>
        )}
      </div>

      {isLoader ? <Loader /> : ""}
    </div>
    </MathJaxContext>
  );
};

export default GenerateRevision;
