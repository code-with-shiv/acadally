"use client";
import { useEffect, useState } from "react";
import axiosInstance from "../../auth";
import { MathJax, MathJaxContext } from "better-react-mathjax";
import Header from "../../components/Header";
import Sidebar from "../../components/Sidebar";
const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f9fafb",
  },
  header: {
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #e5e7eb",
    boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
  },
  headerContent: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "1rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: "1.5rem",
    fontWeight: "600",
    color: "#1f2937",
  },
  main: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "2rem 1rem",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "0.75rem",
    border: "1px solid #e5e7eb",
    boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
    marginBottom: "1.5rem",
  },
  questionHeader: {
    padding: "1.5rem",
    borderBottom: "1px solid #e5e7eb",
  },
  questionId: {
    backgroundColor: "#dbeafe",
    color: "#1e40af",
    padding: "0.25rem 0.75rem",
    borderRadius: "9999px",
    fontSize: "0.875rem",
    fontWeight: "500",
    display: "inline-block",
    marginBottom: "1rem",
  },
  questionTitle: {
    fontSize: "1.25rem",
    fontWeight: "700",
    color: "#111827",
  },
  content: {
    padding: "1.5rem",
  },
  optionsContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
  },
  option: {
    padding: "5px",
    borderRadius: "0.5rem",
    border: "2px solid #e5e7eb",
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    cursor: "pointer",
    transition: "all 0.2s",
    backgroundColor: "#f9fafb",
  },
  optionSelected: {
    backgroundColor: "#eff6ff",
    borderColor: "#3b82f6",
  },
  optionCorrect: {
    backgroundColor: "#f0fdf4",
    borderColor: "#22c55e",
  },
  optionCircle: {
    marginLeft: "5px",
    width: "2rem",
    height: "2rem",
    borderRadius: "50%",
    backgroundColor: "#e5e7eb",
    color: "#4b5563",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "500",
    fontSize: "0.875rem",
  },
  button: {
    width: "100%",
    padding: "0.75rem 1rem",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    borderRadius: "0.5rem",
    fontWeight: "500",
    border: "none",
    cursor: "pointer",
    transition: "background-color 0.2s",
  },
  solution: {
    backgroundColor: "#ffffff",
    borderRadius: "0.75rem",
    border: "1px solid #bbf7d0",
    borderLeft: "4px solid #22c55e",
  },
  solutionHeader: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    color: "#15803d",
    fontSize: "1.125rem",
    fontWeight: "600",
    marginBottom: "1rem",
  },
  image: {
    maxWidth: "100%",
    height: "auto",
    borderRadius: "0.5rem",
    border: "1px solid #e5e7eb",
    margin: "1rem 0",
  },
};

const additionalStyles = {
  selectContainer: {
    marginBottom: "1rem",
    padding: "1rem",
    backgroundColor: "#ffffff",
    borderRadius: "0.75rem",
    border: "1px solid #e5e7eb",
    boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
  },
  select: {
    width: "200px",
    padding: "0.5rem",
    borderRadius: "0.375rem",
    border: "1px solid #e5e7eb",
    marginRight: "1rem",
  },
  input: {
    width: "200px",
    padding: "0.5rem",
    borderRadius: "0.375rem",
    border: "1px solid #e5e7eb",
    marginRight: "1rem",
  },
  searchButton: {
    padding: "0.5rem 1rem",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    borderRadius: "0.375rem",
    border: "none",
    cursor: "pointer",
    transition: "background-color 0.2s",
  },
  error: {
    color: "#ef4444",
    marginTop: "0.5rem",
  },
  loading: {
    color: "#6b7280",
    marginTop: "0.5rem",
  },
  navigation: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "1rem",
  },
  navButton: {
    padding: "0.5rem 1rem",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    borderRadius: "0.375rem",
    border: "none",
    cursor: "pointer",
    transition: "background-color 0.2s",
    opacity: 1,
    "&:disabled": {
      opacity: 0.5,
      cursor: "not-allowed",
    },
  },
  questionCounter: {
    color: "#6b7280",
    fontSize: "0.875rem",
    display: "flex",
    alignItems: "center",
  },
  container: {
    minHeight: "100vh",
    backgroundColor: "#f9fafb",
    overflowY: "auto",
    height: "calc(100vh - 64px)", // Adjust based on your header height
  },
  main: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "2rem 1rem",
    height: "100%",
    overflowY: "auto",
  },
  content: {
    padding: "1.5rem",
    maxHeight: "500px", // Adjust this value as needed
    overflowY: "auto",
    scrollBehavior: "smooth",
  },
};

export default function QuestionPage() {
  const [showSolution, setShowSolution] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [searchType, setSearchType] = useState("qids"); // or 'luids'
  const [searchId, setSearchId] = useState("");
  const [questionData, setQuestionData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
   const [isSmallScreen, setIsSmallScreen] = useState(false);
  const [error, setError] = useState(null);
   const [sidebarActive, setSidebarActive] = useState("questionlist");
   const [isCollapsed, setIsCollapsed] = useState(false);
  // Add new state for current question index
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  // Add the createMarkup function
  const createMarkup = (htmlContent) => {
    return { __html: htmlContent };
  };

  const handleSearch = async () => {
    if (!searchId) {
      setError("Please enter an ID");
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      // Handle both single and multiple IDs
      const ids = searchId.includes(",")
        ? searchId.split(",").map((id) => id.trim())
        : [searchId.trim()];

      // Format IDs based on search type
      const formattedIds =
        searchType === "qids" ? ids.map((id) => parseInt(id)) : ids;

      const paramKey = searchType === "qids" ? "qids" : "lu_ids";

      const response = await axiosInstance.post(
        "/test_generator/read_question_data",
        {
          [paramKey]: formattedIds,
        }
      );

      const data = response.data;
      console.log(data);

      if (data.status === "success") {
        if (data.data && data.data.length > 0) {
          setQuestionData(data);
          setShowSolution(false);
          setSelectedOption(null);
          setCurrentQuestionIndex(0);
        } else {
          setError(
            `No ${searchType === "qids" ? "questions" : "LUIDs"} found with ID${
              ids.length > 1 ? "s" : ""
            }: ${searchId}`
          );
          setQuestionData(null);
        }
      } else {
        setError(data.message || "Failed to fetch question data");
        setQuestionData(null);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch question data");
      setQuestionData(null);
    } finally {
      setIsLoading(false);
    }
  };

  const question = questionData?.data[currentQuestionIndex];
  useEffect(() => {
    // When using better-react-mathjax, typesetting is handled by the MathJaxContext
    // We only need to manually trigger typesetting in special cases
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
    }, 200); // Small delay to ensure content is rendered

    return () => clearTimeout(timer);
  }, [currentQuestionIndex, questionData, question, showSolution]);
  // Add navigation handlers
  const handlePrevQuestion = () => {
    setCurrentQuestionIndex((prev) => Math.max(0, prev - 1));
    setShowSolution(false);
    setSelectedOption(null);
  };

  const handleNextQuestion = () => {
    setCurrentQuestionIndex((prev) =>
      Math.min(questionData.data.length - 1, prev + 1)
    );
    setShowSolution(false);
    setSelectedOption(null);
  };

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
  
    // Handle screen width change
    useEffect(() => {
      const handleResize = () => {
        if (window.innerWidth < 925) {
          setIsSmallScreen(true);
          setIsCollapsed(true);
        } else {
          setIsSmallScreen(false);
          setIsCollapsed(false);
        }
      };
  
      window.addEventListener("resize", handleResize);
      handleResize();
  
      return () => window.removeEventListener("resize", handleResize);
    }, []);
  
    const toggleSidebar = () => {
      if (!isSmallScreen) {
        setIsCollapsed(!isCollapsed);
      }
    };
    
  return (
    // <>
    <div className="app-container" style={{ 
    // display: "flex",
    // minHeight: "100vh",
    // overflow: "hidden",
    marginTop: "20px",
    
  }}>
    <Sidebar isCollapsed={isCollapsed} sidebarActive={sidebarActive} />
    <div className={`main-content ${isCollapsed ? "expanded" : ""}`} style={{
      flex: 1,
      // marginLeft: isCollapsed ? "80px" : "280px",
      transition: "margin-left 0.3s ease",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      height: "100vh",
      // marginTop:"20px"
    }}>
      <Header toggleSidebar={toggleSidebar} />
      <div style={{
        flex: 1,
        overflowY: "auto",
        padding: "20px"
      }}>
        <div id="mathjax-options-wrapper">
        <MathJaxContext config={mathJaxConfig}>
          <div style={{
            backgroundColor: "#fff",
            borderRadius: "8px",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
            marginBottom: "20px",
            maxHeight: "calc(100vh - 123px)",
            overflowY: "auto"
          }}>
          <header style={styles.header}>
            <div style={styles.headerContent}>
              <h1 style={styles.title}>Question Bank</h1>
            </div>
          </header>

          <main style={styles.main}>
            <div style={additionalStyles.selectContainer}>
              <select
                style={additionalStyles.select}
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
              >
                <option value="qids">Question ID</option>
                <option value="lu_ids">LUID</option> {/* Update option value */}
              </select>
              <input
                type="text"
                style={additionalStyles.input}
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSearch();
                  }
                }}
                placeholder={`Enter ${
                  searchType === "qids" ? "Question ID(s)" : "LUID(s)"
                }`}
              />
              <button
                style={additionalStyles.searchButton}
                onClick={handleSearch}
                disabled={isLoading}
              >
                {isLoading ? "Searching..." : "Search"}
              </button>
              {error && <div style={additionalStyles.error}>{error}</div>}
            </div>
            {questionData && !isLoading && (
              <>
                <div style={additionalStyles.navigation}>
                  <button
                    style={{
                      ...additionalStyles.navButton,
                      opacity: currentQuestionIndex === 0 ? 0.5 : 1,
                    }}
                    onClick={handlePrevQuestion}
                    disabled={currentQuestionIndex === 0}
                  >
                    Previous
                  </button>
                  <span style={additionalStyles.questionCounter}>
                    Question {currentQuestionIndex + 1} of{" "}
                    {questionData.data.length}
                  </span>
                  <button
                    style={{
                      ...additionalStyles.navButton,
                      opacity:
                        currentQuestionIndex === questionData.data.length - 1
                          ? 0.5
                          : 1,
                    }}
                    onClick={handleNextQuestion}
                    disabled={
                      currentQuestionIndex === questionData.data.length - 1
                    }
                  >
                    Next
                  </button>
                </div>
                <div style={styles.card}>
                  <div style={styles.questionHeader}>
                    {/* <span style={styles.questionId}>Question {question.question_id}</span> */}
                    <span style={styles.questionId}>
                      {searchType === "qids" ? "Question ID: " : "LUID: "}
                      {searchId}
                    </span>
                    <h2 style={styles.questionTitle}>{question.name}</h2>
                  </div>

                  <div style={styles.content} className="question">
                    {question.question.map((item, index) => (
                      <div key={index}>
                        {item.type === "text" && (
                          <div
                            dangerouslySetInnerHTML={createMarkup(item.content)}
                            style={{
                              color: "#374151",
                              fontSize: "1.125rem",
                              lineHeight: "1.75",
                            }}
                          />
                        )}
                        {item.type === "latex" && (
                          <MathJax
                            style={{
                              color: "#374151",
                              fontSize: "1.125rem",
                              lineHeight: "1.75",
                            }}
                          >
                            {item.content}
                          </MathJax>
                        )}
                        {item.type === "image" && item.content && (
                          <img
                            src={item.content}
                            alt={`Question ${index + 1}`}
                            style={styles.image}
                          />
                        )}
                      </div>
                    ))}
                    {/* {question.question.map((item, index) => (
                      <div key={index}>
                        {item.type === "text" && (
                          <div
                            dangerouslySetInnerHTML={createMarkup(item.content)}
                            style={{
                              color: "#374151",
                              fontSize: "1.125rem",
                              lineHeight: "1.75",
                            }}
                          />
                        )}
                        {item.type === "image" && item.content && (
                          <img
                            src={item.content}
                            alt={`Question ${index + 1}`}
                            style={styles.image}
                          />
                        )}
                      </div>
                    ))} */}
                  </div>
                </div>

                <div style={styles.card}>
                  <div style={styles.content}>
                    <h3
                      style={{
                        fontSize: "1.125rem",
                        fontWeight: "600",
                        marginBottom: "1rem",
                      }}
                    >
                      Choose the correct option
                    </h3>
                    <div style={styles.optionsContainer}>
                      {question.options.map((option, index) => (
                        <div
                          key={index}
                          // onClick={() => handleOptionClick(index)}
                          style={{
                            ...styles.option,
                            ...(selectedOption === index &&
                              styles.optionSelected),
                            ...(question.correct_answer === index &&
                              styles.optionCorrect),
                              
                          }}
                        >
                          <span style={styles.optionCircle}>
                            {String.fromCharCode(65 + index)}
                          </span>
                          <div>
                            {option.map((item, itemIndex) => (
                              <div key={itemIndex}>
                                {item.type === "text" && (
                                  <div
                                    dangerouslySetInnerHTML={createMarkup(
                                      item.content
                                    )}
                                    style={{
                                      color: "#374151",
                                      fontSize: "1.125rem",
                                      lineHeight: "1.75",
                                    }}
                                  />
                                )}
                                {item.type === "latex" && (
                                  <MathJax
                                    style={{
                                      color: "#374151",
                                      fontSize: "1.125rem",
                                      lineHeight: "1.75",
                                    }}
                                  >
                                    {item.content}
                                  </MathJax>
                                )}
                                {item.type === "image" && item.content && (
                                  <img
                                    src={item.content}
                                    alt={`Option ${String.fromCharCode(
                                      65 + index
                                    )}-${itemIndex + 1}`}
                                    style={styles.image}
                                  />
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                      {/* {question.options.map((option, index) => (
                        <div
                          key={index}
                          // onClick={() => handleOptionClick(index)}
                          style={{
                            ...styles.option,
                            ...(selectedOption === index &&
                              styles.optionSelected),
                            ...(question.correct_answer === index &&
                              styles.optionCorrect),
                          }}
                        >
                          <span style={styles.optionCircle}>
                            {String.fromCharCode(65 + index)}
                          </span>
                          <div>
                            {option.map((item, itemIndex) => (
                              <div
                                key={itemIndex}
                                dangerouslySetInnerHTML={createMarkup(
                                  item.content
                                )}
                              />
                            ))}
                          </div>
                        </div>
                      ))} */}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setShowSolution(!showSolution)}
                  style={{
                    ...styles.button,
                    backgroundColor: showSolution ? "#1d4ed8" : "#2563eb",
                  }}
                >
                  {showSolution ? "Hide Solution" : "Show Solution"}
                </button>

                {showSolution && (
                  <div
                    style={{
                      ...styles.card,
                      ...styles.solution,
                      marginTop: "1rem",
                    }}
                  >
                    <div style={styles.content}>
                      <h3 style={styles.solutionHeader}>
                        <svg
                          style={{ width: "1.25rem", height: "1.25rem" }}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        Solution
                      </h3>
                      {/* {question.correct_solution.map((item, index) => (
                        <div key={index}>
                          {item.type === "text" && (
                            <div
                              dangerouslySetInnerHTML={createMarkup(
                                item.content
                              )}
                              style={{
                                color: "#374151",
                                fontSize: "1.125rem",
                                lineHeight: "1.75",
                              }}
                            />
                          )}
                          {item.type === "image" && item.content && (
                            <img
                              src={item.content}
                              alt={`Solution ${index + 1}`}
                              style={styles.image}
                            />
                          )}
                        </div>
                      ))} */}
                      {question.correct_solution.map((item, index) => (
                        <div key={index}>
                          {item.type === "text" && (
                            <div
                              dangerouslySetInnerHTML={createMarkup(
                                item.content
                              )}
                              style={{
                                color: "#374151",
                                fontSize: "1.125rem",
                                lineHeight: "1.75",
                              }}
                            />
                          )}
                          {item.type === "latex" && (
                            <MathJax
                              style={{
                                color: "#374151",
                                fontSize: "1.125rem",
                                lineHeight: "1.75",
                              }}
                            >
                              {item.content}
                            </MathJax>
                          )}
                          {item.type === "image" && item.content && (
                            <img
                              src={item.content}
                              alt={`Solution ${index + 1}`}
                              style={styles.image}
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {isLoading && (
              <div style={additionalStyles.loading}>
                Loading question data...
              </div>
            )}
          </main>
        </div>
      </MathJaxContext>
      </div>
    </div>
    </div>
    </div>
  );
}
