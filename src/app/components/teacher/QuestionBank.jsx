"use client";
import React, { useState, useEffect } from "react";
import Select from "react-select";
import Image from "next/image";
import AiButton from "../../../../public/images/teacher/aiButton.svg";
import { FiChevronDown } from "react-icons/fi";
import axiosInstance from "../../auth";
import { MathJax, MathJaxContext } from "better-react-mathjax";
import Loader from "../../components/teacher/Loader";
const QuestionBank = () => {
  const [subjects, setSubjects] = useState([]);

  const [grades, setGrades] = useState([]);
  const [publications, setpublications] = useState([]);
  const [chapters, setChapters] = useState([]);
  const [isSearched, setIsSearched] = useState(false);

//   const [topics, settopics] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questionData, setQuestionData] = useState(null);
  const [isLoader, setIsLoader] = useState(false);
  const [filters, setFilters] = useState({
    subject: null,
    grade: null,
    publications: null,
    chapter: null,
    // topic: null,
    level: null,
  });

  const customStyles = {
    control: (base) => ({
      ...base,
      border: "1px solid #6166AE",
      boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.1)",
      borderRadius: "8px",
      padding: "5px",
      cursor: "pointer",
      "&:hover": {
        borderColor: "#6166AE",
      },
    }),
    valueContainer: (base) => ({
      ...base,
      padding: "5px 15px",
    }),
    placeholder: (base) => ({
      ...base,
      color: "#949494",
      fontSize: "16px",
      overflow: "hidden",
      whiteSpace: "nowrap",
      textOverflow: "ellipsis",
    }),
    singleValue: (base) => ({
      ...base,
      color: "#3B3B3B",
      fontSize: "16px",
    }),
    dropdownIndicator: (base) => ({
      ...base,
      color: "#6166AE",
    }),
    indicatorSeparator: () => ({
      display: "none",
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
        ? "#6166AE26"
        : isFocused
        ? "rgba(246, 246, 246, 1)"
        : "white",
      color: isSelected ? "#6166AE" : "#000",
      cursor: "pointer",
      ":hover": {
        backgroundColor: "#6166AE26",
        color: "#6166AE",
      },
    }),
  };

  const levelOptions = [
    { value: 1, label: "Apply" },
    { value: 2, label: "Analyze" }
    // { value: 1, label: "Create" },
    // { value: 2, label: "Evaluate" },
    // { value: 3, label: "Analyze" },
    // { value: 4, label: "Apply" },
    // { value: 5, label: "Understand" },
    // { value: 6, label: "Remember" },
  ];

  //   const handleFilterChange = (name, selectedOption) => {
  //     setFilters({
  //       ...filters,
  //       [name]: selectedOption,
  //     });
  //   };

  const handleFilterChange = (name, selectedOption) => {
     
    if (name == "subject") {
      setFilters({
        subject: selectedOption,
        grade: null,
        publications: null,
        chapter: null,
        // topic: null,
        level: null,
      });
    } else if (name == "grade") {
      setFilters({
        ...filters,
        grade: selectedOption,
        publications: null,
        chapter: null,
        // topic: null,
        level: null,
      });
    } else if (name === "publications") {
      setFilters({
        ...filters,
        publications: selectedOption,
        chapter: null,
        // topic: null,
        level: null,
      });

    }else if (name === "chapter") {
      setFilters({
        ...filters,
        chapter: selectedOption,
        // topic: null,
        level: null,
      });
    } 
    // else if (name === "topic") {
    //   setFilters({
    //     ...filters,
    //     topic: selectedOption,
    //     level: null,
    //   });
    // } 
    else if (name === "level") {
      setFilters({
        ...filters,
        level: selectedOption,
      });
    }
    setQuestionData([]); 
    setIsSearched(false);
  };
  useEffect(() => {
    const fetchCourseData = async () => {
      let apiUrl = `studentapis/get_course_data?`;
      if (filters.subject !== null) {
        apiUrl += `subject=${filters.subject.value}`;
      }
      if (filters.grade !== null) {
        apiUrl += `&grade=${filters.grade.value}`;
      }

      if (filters?.publications !== null ) {
        apiUrl += `&publication=${filters.publications.value}`;
      }
console.log("filters.chapter", filters);
      if (filters.chapter !== null) {
        apiUrl += `&chapter=${filters.chapter.value}`;
      }
    //   if (filters.topic !== null) {
    //     apiUrl += `&topic=${filters.topic.value}`;
    //   }
      if (filters.level !== null) {
        apiUrl += `&level=${filters.level.value}`;
      }
      try {
        const response = await axiosInstance.get(apiUrl);
        if (response.data.status == "SUCCESS") {
          if (
            response.data.data.subjects &&
            response.data.data.subjects.length > 0
          ) {
            const formattedSubjects = response.data.data.subjects.map(
              (subj) => ({
                value: subj,
                label: subj.charAt(0).toUpperCase() + subj.slice(1),
              })
            );
            setSubjects(formattedSubjects);
          }

          if (
            response.data.data.grades &&
            response.data.data.grades.length > 0
          ) {
            const formattedgardes = response.data.data.grades.map(
              (gradevalue) => ({
                value: gradevalue,
                label: `Grade ${gradevalue}`,
              })
            );
            setGrades(formattedgardes);
          }

          if (
            response.data.data.publication &&
            response.data.data.publication.length > 0
          ) {
            const formattedpublication = response.data.data.publication.map(
              (publicationvalue) => ({
                value: publicationvalue,
                label: publicationvalue,
              })
            );
            setpublications(formattedpublication);
          }

          if (
            response.data.data.chapters &&
            response.data.data.chapters.length > 0
          ) {
            const formattedchapters = response.data.data.chapters.map(
              (chaptervalue) => ({
                value: chaptervalue,
                label: chaptervalue,
              })
            );
            setChapters(formattedchapters);
          }

        //   if (
        //     response.data.data.topics &&
        //     response.data.data.topics.length > 0
        //   ) {
        //     const formattedtopics = response.data.data.topics.map(
        //       (topicsvalue) => ({
        //         value: topicsvalue,
        //         label: topicsvalue,
        //       })
        //     );
        //     settopics(formattedtopics);
        //   }
        }
      } catch (error) {
        console.error("Error fetching course data:", error);
      }
    };

    fetchCourseData();
  }, [filters]);

  const handleSearch = async () => {
    setIsSearched(true);
    setIsLoader(true);
    let apiUrl = `studentapis/get_course_data?`;
    if (filters.subject !== null) {
      apiUrl += `&subject=${filters.subject.value}`;
    }
    if (filters.grade !== null) {
      apiUrl += `&grade=${filters.grade.value}`;
    }

    if (filters.publications !== null) {
      apiUrl += `&publication=${filters.publications.value}`;
    }
    if (filters.chapter !== null) {
      apiUrl += `&chapter=${filters.chapter.value}`;
    }
    // if (filters.topic !== null) {
    //   apiUrl += `&topic=${filters.topic.value}`;
    // }
    if (filters.level !== null) {
      apiUrl += `&level=${filters.level.value}`;
    }

    try {
      const response = await axiosInstance.get(apiUrl);
      const data = response?.data;
      if (data.status == "SUCCESS") {
        if (data?.data?.qdata && data?.data?.qdata?.length > 0) {
          setQuestionData(data?.data?.qdata);
          setCurrentQuestionIndex(0);
        } else {
          setQuestionData([]);
        }
      } else {
        setQuestionData([]);
      }
      setIsLoader(false);
    } catch (err) {
      setIsLoader(false);
      setQuestionData([]);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      const container = document.getElementById("mathjax-options-wrapper");
      if (
        container &&
        window.MathJax &&
        typeof window.MathJax.typesetPromise === "function"
      ) {
        window.MathJax.typesetPromise([container]).catch((err) =>
          console.error("MathJax typesetting failed:", err)
        );
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [currentQuestionIndex, questionData]);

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
// console.log("questionData", filters.chapter);
  return (
    <div id="mathjax-options-wrapper">
      <MathJaxContext config={mathJaxConfig}>
        <div className="question-bank-container">
          <div className="filters-section">
            <div className="filter-group">
              <label>Subject</label>
              <Select
                instanceId="subject-select"
                value={filters.subject}
                onChange={(option) => handleFilterChange("subject", option)}
                options={subjects}
                styles={customStyles}
                isSearchable={false}
                placeholder="Subject"
                components={{ DropdownIndicator: () => <FiChevronDown /> }}
              />
            </div>
            <div className="filter-group">
              <label>Grade</label>
              <Select
                instanceId="grade-select"
                value={filters.grade}
                onChange={(option) => handleFilterChange("grade", option)}
                options={grades}
                styles={customStyles}
                isSearchable={false}
                components={{ DropdownIndicator: () => <FiChevronDown /> }}
                placeholder="Grade"
                isDisabled={!filters.subject}
              />
            </div>

             <div className="filter-group">
              <label>Book Tittle</label>
              <Select
                instanceId="publication-select"
                value={filters.publications}
                onChange={(option) => handleFilterChange("publications", option)}
                options={publications}
                styles={customStyles}
                isSearchable={false}
                components={{ DropdownIndicator: () => <FiChevronDown /> }}
                placeholder="Book Tittle"
                isDisabled={!filters.grade}
              />
            </div>

            <div className="filter-group">
              <label>Chapter</label>
              <Select
                instanceId="chapter-select"
                value={filters.chapter}
                onChange={(option) => handleFilterChange("chapter", option)}
                options={chapters}
                styles={customStyles}
                isSearchable={false}
                components={{ DropdownIndicator: () => <FiChevronDown /> }}
                placeholder="Chapter"
                isDisabled={!filters.publications}
              />
            </div>
            {/* <div className="filter-group">
              <label>Topic</label>
              <Select
                instanceId="chapter-select"
                value={filters.topic}
                onChange={(option) => handleFilterChange("topic", option)}
                options={topics}
                styles={customStyles}
                isSearchable={false}
                components={{ DropdownIndicator: () => <FiChevronDown /> }}
                placeholder="Topic"
                isDisabled={!filters.chapter}
              />
            </div> */}
            <div className="filter-group">
              <label>Level</label>
              <Select
                instanceId="level-select"
                value={filters.level}
                onChange={(option) => handleFilterChange("level", option)}
                options={levelOptions}
                styles={customStyles}
                isSearchable={false}
                components={{ DropdownIndicator: () => <FiChevronDown /> }}
                placeholder="Level"
               isDisabled={!filters.chapter}
              />
            </div>
            <button
              className="generate-button-container"
              onClick={handleSearch}
              disabled={
    !filters.subject ||
    !filters.grade ||
    !filters.publications ||
    !filters.chapter ||
    // !filters.topic ||
    !filters.level
  }
   style={{
    cursor:
      !filters.subject ||
      !filters.grade ||
      !filters.publications ||
      !filters.chapter ||
    //   !filters.topic ||
      !filters.level
        ? "not-allowed"
        : "pointer",
  }}
            >
              <div className="generate-button">
                <span className="generate-icon">
                  <Image
                    src={AiButton}
                    alt="AI Button"
                    width={25}
                    height={25}
                  />
                </span>
                <span className="button-text">Generate</span>
              </div>
            </button>
          </div>
          {/* <div className="questions-header" style={{ margin: "15px 0px" }}>
            <h2>Grade 7 - Science - Acids</h2>
            <p>Showing 5 Questions (Apply Level)</p>
          </div> */}
          <div className="questions-header" style={{ margin: "15px 0px" }}>
            <h2>
              {filters.grade?.label ? filters.grade?.label : null}
              {filters.grade?.label && filters.subject?.label
                ? `- ${filters.subject?.label}`
                : null}
              {/* {filters.chapter ? ` - ${filters.chapter.label}` : ""} */}
            </h2>
            <p>
              Showing {questionData ? questionData.length : 0} Questions
              {filters.level ? ` (${filters.level.label} Level)` : ""}
            </p>
          </div>


          {isSearched && Array.isArray(questionData) && questionData?.length == 0 && (
  <div style={{ color: "red", fontWeight: "bold", margin: "20px 0", fontSize: "18px" }}>
    No questions found for the selected criteria.
  </div>
)}

          <div className="questions-list">
            {questionData?.map((item, index) => {
              // For debugging:
              console.log("itemmmmm", item);
              return (
                <div key={item.question_id || index} className="question-card">
                  <div className="question-header">
                    <span className="question-number">
                      Question {index + 1}
                    </span>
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
                            {/* {qItem.content}
                             */}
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
                                    {/* {optChild.content} */}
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
              );
            })}
          </div>
        </div>
      </MathJaxContext>

      {isLoader ? <Loader /> : ""}
    </div>
  );
};

export default QuestionBank;
