"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { FiArrowLeft } from "react-icons/fi";
import { RxCross1 } from "react-icons/rx";
import HexagonCheck from "../../../../public/images/studentimg/HexagonCheck.svg";
import BoosterFlag from "../../../../public/images/studentimg/BoosterFlag.svg";
import ProgressTree from "../../../../public/images/studentimg/ProgressNewTree.svg";
import axiosInstance from "../../auth";
import { useRouter, useSearchParams } from "next/navigation";
import LoaderPaa from "../../components/studentcomponent/LoaderPaa";
import opacitytree1 from "../../../../public/images/studentimg/opacitytree1.svg";
import opacitytree2 from "../../../../public/images/studentimg/opacitytree2.svg";
import opacitytree3 from "../../../../public/images/studentimg/opacitytree3.svg";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ProgressNewPlant from "../../../../public/images/studentimg/ProgressNewPlant.svg";
import ProgressFruitTree from "../../../../public/images/studentimg/ProgressFruitTree.svg";
import ProgressHalfPlant from "../../../../public/images/studentimg/ProgressHalfPlant.svg";
import { MathJax, MathJaxContext } from "better-react-mathjax";
import DOMPurify from "dompurify";
import boosterLUicon from "../../../../public/images/studentimg/boosterLUicon.svg";
import greenflag from "../../../../public/images/studentimg/greenflag.svg";
import ErrorPopup from "../../components/studentcomponent/modal/ErrorPopup";
import { reportIssueApi } from "../../components/studentcomponent/studentapi/reportIssueApi";
import ChatBotOpen from "../../components/studentcomponent/modal/ChatBotOpen";
import ChatBotScreen from "../../components/studentcomponent/modal/ChatBotScreen";
import { getStudentAllyIcon } from '../../components/studentcomponent/studentapi/studentapis';
// Component for rendering the question and handling quiz logic
const BoosterReview = ({
  homeId,
  resourceValue,
  pageStatus,
  startpaaValue,
}) => {
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [showSubmitPopup, setShowSubmitPopup] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  // const[recallLatex,setRecallLatex] = useState(0);
  const [showVideoPopup, setShowVideoPopup] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showReportPopup, setShowReportPopup] = useState(false);
  const [isLoader, setIsloader] = useState(false);
  const [data, setData] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [reportedQuestionId, setReportedQuestionId] = useState(0);
  const searchParams = useSearchParams();
  const [progressPercentage, setProgressPercentage] = useState(0);
  const [progressLevel, setProgressLevel] = useState(0);
  const [studentData, setStudentData] = useState([]);
  const [topicName, setTopicName] = useState("");
  const [schoolId, setSchoolId] = useState(0);
  const [chapterName, setChapterName] = useState("");
  const [luId, setLuId] = useState("");
  const [subjectName, setSubjectName] = useState("");
  const [paaVersion, setPaaVersion] = useState(homeId);
  const [luList, setLuList] = useState([]);
  const [isOptionSelected, setIsOptionSelected] = useState(false);
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoaderApi, setIsLoaderApi] = useState(false);

  
    const [aiOpen, setAiOpen] = useState(false);
    const[firstReviewCall,setFirstReviewCall] = useState(true);
    const [isAttempt, setIsAttempt] = useState(false);

  // Extract parameters from the URL
  const chapterId = searchParams.get("chapterid");
  const sectionId = searchParams.get("sectionid");
  const courseId = searchParams.get("courseid");
  const topicId = searchParams.get("topicid");
  const version = searchParams.get("version");
  const boosterKey = searchParams.get("booster_key");
  const onlytopic = searchParams.get("only_topic");
  const LuIdParam = searchParams.get("lu_id");
  const router = useRouter();
  const [params, setParams] = useState({});


  
                 const [allyIconUpdateTrigger, setAllyIconUpdateTrigger] = useState(0);
                     const [chatIconUrl, setChatIconUrl] = useState(null);
                   const fetchAllyIcon = async () => {
                     try {
                       const iconData = await getStudentAllyIcon();
                       console.log("Current ally icon:", iconData);
                        
                       if (iconData?.status?.toLowerCase() === 'success' && iconData?.data) {
                         setChatIconUrl(iconData.data); // Set the URL from the data field
                       }
                   
                       
                     } catch (error) {
                       console.error("Failed to fetch ally icon:", error);
                     }
                   };
                   
                   
                   useEffect(() => {
                       fetchAllyIcon();
                   }, [allyIconUpdateTrigger]); // Runs when userData changes
                   
  
                 
    useEffect(() => {
      typeofbadge ? setTypeBadge(typeofbadge) : 0;
    }, [typeofbadge]);



  useEffect(() => {
    if (LuIdParam) {
      setLuId(LuIdParam);
    }
  }, [LuIdParam]);

  useEffect(() => {
    if (!chapterId || !sectionId || !courseId || !topicId) return;

    let baseParams = {
      chapter_id: chapterId,
      section_id: sectionId,
      course_id: courseId,
      topic_id: topicId,
    };
    // Only add version and boosterKey if homeId is not 3
    if (homeId !== 3) {
      if (version || boosterKey) {
        baseParams = {
          ...baseParams,
          version: version,
          booster_key: boosterKey,
        };
      }
    }
    // Add only_topic parameter if needed
    if (onlytopic == 1) {
      setParams({
        ...baseParams,
        only_topic: false,
      });
    } else {
      setParams(baseParams);
    }
  }, [
    chapterId,
    sectionId,
    courseId,
    topicId,
    version,
    boosterKey,
    onlytopic,
    homeId,
  ]);

  const showApiError = (apiUrl, error, requestData = null) => {
    let msg = `API Error: ${apiUrl}`;
    if (error?.response?.data?.message) {
      msg += `\nMessage: ${error.response.data.message}`;
    } else if (error?.message) {
      msg += `\nMessage: ${error.message}`;
    } else if (error) {
      msg += `\nResponse: ${error}`;
    }
    if (requestData) {
      msg += `\nRequest Data: ${JSON.stringify(requestData)}`;
    }
    setErrorMessage(msg);
    setShowErrorPopup(true);
  };

  const handleReportIssue = async (errorMessage) => {
    setIsLoaderApi(true);
    try {
      await reportIssueApi({
        studentData: studentData,
        reportedQuestionId: "001",
        popupType: "001",
        reviewChapterName: chapterId,
        reviewTopicName: topicId,
        reviewSubjectName: courseId,
        description: errorMessage,
      });

      setShowErrorPopup(false);
      router.push("/student");
    } catch (error) {
      console.error("Error submitting the issue:", error);
    } finally {
      setIsLoaderApi(false);
    }
  };
  useEffect(() => {
    const fetchData = async () => {
      setIsloader(true);
      let apiUrl;
      try {
        // let apiUrl;
        if (homeId == 3 && startpaaValue == 0) {
          apiUrl = "/studentapis/paa_review_2";
        } else {
          apiUrl = "/studentapis/paa_review";
        }
        const response = await axiosInstance.get(apiUrl, {
          params: params, // Use `params` directly
        });

        if (response?.data?.status?.toLowerCase() == "success") {
          const progress =
            (response?.data?.data?.topic_bar?.topic_percentage / 100) * 100;
          setTopicName(response?.data?.data?.topic_name);
          setChapterName(response?.data?.data?.chapter_name);
          setSubjectName(response?.data?.data?.subject_name);
          setSchoolId(response?.data?.data?.school_id);
          setProgressPercentage(progress);
          setProgressLevel(response?.data?.data?.topic_bar?.label);
          setLuList(response?.data?.data?.lu_list);
          setPaaVersion(response?.data?.data?.version);

          const transformData = (apiData) => {
            return apiData.map((item) => ({
              question_id: item.question_id,
              question: item.question || "", // Keep the HTML content
              options: Object.values(item.options), // Convert options object to an array

              answer: item.answer, // Selected answer
              correct_answer: item.correct_answer, // Correct answer
              correct_solution: item.correct_solution, // Solution text
              name: item.name,
              is_latex: item.is_latex,
              url: item.url,
            }));
          };
          const transformedData = transformData(
            response.data.data.question_data
          );
          setQuestions(transformedData);
          setData(transformedData);
          setIsloader(false);
        }
      } catch (err) {
        setIsloader(false);
        showApiError(apiUrl, err, {
          params: params, // Use `params` directly
        });
        console.error("Error fetching data:", err.message);
      }
    };

    if (params.section_id > 0) {
      fetchData();
    }
  }, [params, homeId]); // Depend on `params`

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions?.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOptionIndex(null);
      setIsOptionSelected(false);
    }
  };
  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setSelectedOptionIndex(null);
      setIsOptionSelected(false);
    }
  };
  const handleQuitReview = async () => {
    setIsloader(true);
    if (homeId == 3 && startpaaValue == 0) {
      const url = `/student/resourcelist?courseid=${courseId}&chapterid=${chapterId}&sectionid=${sectionId}&topicid=${topicId}&topicname=${topicName}&home=${homeId}&resourceValue=${resourceValue}&pagestatus=${pageStatus}&chaptername=${chapterName}&subjectname=${subjectName}&schoolid=${schoolId}${
        luId ? `&lu_id=${luId}` : ""
      }`;
      router.push(url);
    } else {
      try {
        const response = await axiosInstance.post("/test_generator/start_paa", {
          section_id: params.section_id,
          course_id: params.course_id,
          chapter_id: params.chapter_id,
          topic_id: params.topic_id,
          lu_ids: luList,
          chapter_name: chapterName,
          subject_name: subjectName,
          topic_name: topicName,
        });
        if (response?.data?.status?.toLowerCase() == "success") {
          localStorage.removeItem("paa");
          localStorage.setItem("paa", JSON.stringify(response.data));

          const url = `/student/booster?home=${homeId}&resourceValue=${resourceValue}&pagestatus=${pageStatus}${
            luId ? `&lu_id=${luId}` : ""
          }`;
          router.push(url);
          setIsloader(false);
        }
      } catch (error) {
        setIsloader(false);

        showApiError(`/test_generator/start_paa`, error, {
          section_id: params.section_id,
          course_id: params.course_id,
          chapter_id: params.chapter_id,
          topic_id: params.topic_id,
          lu_ids: luList,
          chapter_name: chapterName,
          subject_name: subjectName,
          topic_name: topicName,
        });
        console.error("Error starting PAA test:", error);
      }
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
    }, 200); // Small delay to ensure content is rendered

    return () => clearTimeout(timer);
  }, [currentQuestionIndex, questions, showReportPopup]);

  useEffect(() => {
    const fetchStudentInfo = async () => {
      try {
        const response = await axiosInstance.get(
          "studentapis/get_student_info"
        );
        if (response?.data?.status?.toLowerCase() == "success") {
          setStudentData(response.data.data);
        }
      } catch (err) {
        console.error("Error fetching student info:", err);
      } finally {
      }
    };
    fetchStudentInfo();
  }, []);

  const handleSubmit = async () => {
    if (!textareaValue.trim()) {
      toast.error("Please describe the issue", {
        position: "bottom-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
      });
      return;
    }
    setIsloader(true);
    const selectedIssues = Object.keys(checkboxValues).filter(
      (key) => checkboxValues[key]
    );
    let descriptions = [];

    if (checkboxValues.typo_in_question == true) {
      descriptions.push("There is a typo in this question");
    }
    if (checkboxValues.wrong_answer == true) {
      descriptions.push("The answer is wrong");
    }
    if (checkboxValues.image_not_visible == true) {
      descriptions.push("I can not see the image");
    }
    if (checkboxValues.mistake_in_solution == true) {
      descriptions.push("There is a mistake in the solution");
    }
    if (checkboxValues.technical_issue == true) {
      descriptions.push("There is some tech issue");
    }
    if (textareaValue) {
      descriptions.push(textareaValue);
    }

    let description = descriptions.join(", ");
    let questionValue = `RQ - ${reportedQuestionId}`;
    const formData = new FormData();
    formData.append("userid", studentData?.student_id || "");
    formData.append("class", studentData?.section_name || "");
    formData.append("is_parent", "No");
    formData.append("email", studentData?.email || "");
    formData.append("school", studentData?.school_name || "");
    formData.append("chapter", chapterName || "");
    formData.append("topic", topicName || "");
    formData.append("activities", "Booster" || "");
    formData.append("subject", questionValue || "");
    formData.append("status", "Open");
    formData.append("priority", "");
    formData.append("interface", "Student Application");
    formData.append("issue_type", "Content");
    formData.append("name", studentData?.first_name + studentData?.last_name);
    formData.append("description", description || "");
    formData.append("subjects", subjectName || "");
    try {
      const response = await axiosInstance.post(
        "/onboarding/add_ticket/",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data", // ✅ Ensures correct format for file uploads
          },
        }
      );
      setShowReportPopup(false); // Close the popup
      setIsloader(false);

      toast.success("Ticket Created Successfully!", {
        position: "bottom-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
    } catch (error) {
      setIsloader(false);
      toast.error(error, {
        position: "bottom-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
      console.error("Error submitting the issue:", error);
    }
  };
  const [checkboxValues, setCheckboxValues] = useState({
    typo_in_question: false,
    wrong_answer: false,
    image_not_visible: false,
    mistake_in_solution: false,
    technical_issue: false,
  });

  const [textareaValue, setTextareaValue] = useState("");
  const handleCheckboxChange = (key) => {
    setCheckboxValues((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleTextareaChange = (e) => {
    setTextareaValue(e.target.value);
  };

  const handleReportClick = () => {
    setTextareaValue("");
    const currentQuestion = questions[currentQuestionIndex];
    setReportedQuestionId(currentQuestion.question_id);
    setShowReportPopup(true); // Open modal
    // Report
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
    startup: {
      typeset: true,
    },
    options: {
      enableMenu: false, // Disable the right-click menu
      renderActions: {
        addMenu: [], // Disable the menu
      },
    },
  };

  return (
    <div id="mathjax-options-wrapper">
      <MathJaxContext config={mathJaxConfig}>
        <div
          className={
            paaVersion == 2 ? "v2-booster-container" : "booster-container"
          }
        >
          <div className="dfjs">
            <div className="progressheader">
              <span style={{ display: "flex" }} onClick={handleQuitReview}>
                <FiArrowLeft
                  className={
                    paaVersion == 2 ? "v2-booster-backicon" : "booster-backicon"
                  }
                />
              </span>
              <h2>Booster</h2>
            </div>

            <span
              className={paaVersion == 2 ? "v2-boosterReport" : "boosterReport"}
              onClick={() => {
                handleReportClick();
                setShowReportPopup(true);
              }}
            >
              <Image
                src={paaVersion == 2 ? greenflag : BoosterFlag}
                alt="Booster Flag"
                width={20}
                height={20}
              />
              Report
            </span>
          </div>

          <div className="booster-progressCard">
            <div style={{ width: "100%", padding: "10px 10px 5px" }}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "5px",
                  width: "100%",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span className="chapterTitle" style={{ color: "#8AB424" }}>
                    {topicName}
                  </span>
                </div>
              </div>
            </div>
            <div className="booster-flowerplant-box">
              <div className="booster-plant-container">
                <Image
                  src={ProgressNewPlant}
                  alt="plant"
                  width={35}
                  height={35}
                />
                <Image
                  src={progressLevel >= 1 ? ProgressHalfPlant : opacitytree1}
                  alt="plant"
                  width={35}
                  height={35}
                />
                <Image
                  src={progressLevel >= 2 ? ProgressTree : opacitytree3}
                  alt="plant"
                  width={35}
                  height={35}
                />
                <Image
                  src={progressLevel >= 3 ? ProgressFruitTree : opacitytree2}
                  alt="plant"
                  width={35}
                  height={35}
                />
              </div>
              <div className="progress-flowerbar-background">
                <div
                  className="progress-flowerbar-fill"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
              <div className="std-progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
            </div>
          </div>
          <div className="question-section">
            <div className="question-box">
              <div className="boosterQuestion">
                <div className="booster-question-segment">
                  <span className="question-segment-img booster-review-icon">
                    <Image
                      src={boosterLUicon}
                      className="quizQuestion-icon"
                      alt="Coin Icon"
                    />
                  </span>
                  <span
                    className="boosterQuestionSegment"
                    style={{ color: "#3EA8FF" }}
                  >
                    {questions[currentQuestionIndex]?.name || "Question"}
                  </span>
                </div>
                {questions[currentQuestionIndex]?.question && (
                  <>
                    {questions[currentQuestionIndex]?.question.map(
                      (qItem, index) => (
                        <React.Fragment key={index}>
                          {qItem.type == "text" ? (
                            questions[currentQuestionIndex].is_latex ? (
                              <div
                                style={{
                                  maxWidth: "100%",
                                  overflow: "hidden",
                                  whiteSpace: "normal",
                                  wordBreak: "break-word",
                                  display: "block",
                                  lineHeight: "1.5",
                                  padding: "5px",
                                  textAlign: "left",
                                }}
                              >
                                <div
                                  className="dummytxt"
                                  key={`math-content-${currentQuestionIndex}-${index}`}
                                  style={{
                                    border: "0",
                                    marginBottom: "5px",
                                  }}
                                >
                                  <MathJax
                                    dangerouslySetInnerHTML={{
                                      __html: qItem.content,
                                    }}
                                  ></MathJax>
                                </div>
                              </div>
                            ) : (
                              <p
                                className="dummytxt"
                                style={{ border: "0" }}
                                dangerouslySetInnerHTML={{
                                  __html: DOMPurify.sanitize(qItem.content),
                                }}
                              ></p>
                            )
                          ) : qItem.type == "image" && qItem.content ? (
                            <Image
                              src={qItem.content}
                              width={0}
                            height={0}
                            sizes="100vw"
                            style={{
                              width: "auto", // Auto width based on natural dimensions
                              height: "auto", // Auto height based on natural dimensions
                              maxWidth: "300px", // Maximum width constraint
                              maxHeight: "300px", // Maximum height constraint
                              
                            }}                            
                            unoptimized
                              alt="Question Image"
                            />
                          ) : null}
                        </React.Fragment>
                      )
                    )}
                  </>
                )}
              </div>
              <div className="options">
                {questions[currentQuestionIndex]?.options?.map(
                  (option, index) => {
                    const correctIndex =
                      questions[currentQuestionIndex]?.correct_answer;
                    const selectedAnswer =
                      questions[currentQuestionIndex]?.answer;

                    let labelClass = "";
                    let labelWrongClass = "";
                    if (index === correctIndex) {
                      labelClass = "green-card";
                      if (selectedAnswer === correctIndex) {
                        labelClass += " booster-correctanswer";
                      }
                    }
                    if (
                      selectedAnswer !== correctIndex &&
                      index === selectedAnswer
                    ) {
                      labelWrongClass = "booster-red-card";
                    }

                    return (
                      <div
                        key={index}
                        className={`option-card ${labelWrongClass} ${labelClass}`}
                        style={{
                          pointerEvents: "none", // Disable pointer interactions
                          cursor: "not-allowed", // Change cursor to indicate disabled state
                        }}
                      >
                        <span className="option-label-box">
                          {String.fromCharCode(65 + index)}
                        </span>
                        <>
                          {option.map((optionchild, optIndex) => (
                            <div key={optIndex} className="option-text">
                              {optionchild.type === "text" ? (
                                questions[currentQuestionIndex].is_latex ? (
                                  <div
                                    key={optIndex}
                                    style={{ marginBottom: "5px" }}
                                  >
                                    <MathJax
                                      dangerouslySetInnerHTML={{
                                        __html: optionchild.content,
                                      }}
                                    ></MathJax>
                                  </div>
                                ) : (
                                  <span
                                    className="option-text"
                                    dangerouslySetInnerHTML={{
                                      __html: DOMPurify.sanitize(
                                        optionchild.content
                                      ),
                                    }}
                                  ></span>
                                )
                              ) : optionchild.type === "image" &&
                                optionchild.content ? (
                                <Image
                                  src={optionchild.content}
                                  width={0}
                            height={0}
                            sizes="100vw"
                            style={{
                              width: "auto", // Auto width based on natural dimensions
                              height: "auto", // Auto height based on natural dimensions
                              maxWidth: "225px", // Maximum width constraint
                              maxHeight: "225px", // Maximum height constraint
                             
                            }}                            
                            unoptimized
                                  alt="Option Image"
                                />
                              ) : null}
                            </div>
                          ))}
                        </>
                      </div>
                    );
                  }
                )}
              </div>
              <div className="question-video">
                <div className=" quiz-popup-btn" style={{ margin: "0px" }}>
                  <div className="booster-question-segment">
                    <span className="question-video-img">
                      {" "}
                      <Image src={HexagonCheck} alt="Coin Icon" />
                    </span>
                    <span
                      className="boosterQuestionSolution"
                      style={{ color: "#5E5E5E" }}
                    >
                      Solution
                    </span>
                  </div>
                </div>
                <div style={{ marginTop: "10px" }}>
                  <>
                    {questions[currentQuestionIndex]?.correct_solution.map(
                      (qItem, index) => (
                        <React.Fragment key={index}>
                          {qItem.type == "text" ? (
                            questions[currentQuestionIndex].is_latex ? (
                              <div
                                style={{
                                  maxWidth: "100%",
                                  overflow: "hidden",
                                  whiteSpace: "normal",
                                  wordBreak: "break-word",
                                  display: "block",
                                  lineHeight: "1.5",
                                  padding: "5px",
                                  textAlign: "left",
                                }}
                              >
                                <div
                                  key={index}
                                  style={{ marginBottom: "5px" }}
                                >
                                  <MathJax
                                    dangerouslySetInnerHTML={{
                                      __html: qItem.content,
                                    }}
                                  ></MathJax>
                                </div>
                              </div>
                            ) : (
                              <p
                                dangerouslySetInnerHTML={{
                                  __html: DOMPurify.sanitize(qItem.content),
                                }}
                              ></p>
                            )
                          ) : qItem.type == "image" && qItem.content ? (
                            <Image
                              src={qItem.content}
                              width={0}
                            height={0}
                            sizes="100vw"
                            style={{
                              width: "auto", // Auto width based on natural dimensions
                              height: "auto", // Auto height based on natural dimensions
                              maxWidth: "300px", // Maximum width constraint
                              maxHeight: "300px", // Maximum height constraint
                              
                            }}                            
                            unoptimized
                              alt="Question Solution Image"
                            />
                          ) : null}
                        </React.Fragment>
                      )
                    )}
                  </>
                </div>
              </div>
            </div>
            <div className="button-section" style={{ marginTop: "40px" }}>
              <button
                className={paaVersion == 2 ? "v2-btn-lft" : "btn-lft"}
                onClick={handlePreviousQuestion}
                disabled={currentQuestionIndex === 0}
                style={{
                  width: "180px",
                  height: "50px",
                  opacity: currentQuestionIndex === 0 ? 0.4 : 1,
                  cursor:
                    currentQuestionIndex === 0 ? "not-allowed" : "pointer",
                }}
              >
                Previous
              </button>
              <button
                className={paaVersion == 2 ? "v2-btn-rgt" : "btn-rgt"}
                style={{ width: "180px", height: "50px" }}
                onClick={
                  currentQuestionIndex == questions?.length - 1
                    ? handleQuitReview
                    : handleNextQuestion
                }
              >
                Next
              </button>
            </div>
          </div>

          {showVideoPopup && (
            <div className="popup-overlay">
              <div
                className="video-modal-content"
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    margin: "20px 0",
                  }}
                >
                  <h6 style={{ fontSize: "18px" }}>Solution Video</h6>
                  <button
                    onClick={() => setShowVideoPopup(false)}
                    className="close-btn"
                    style={{ position: "relative" }}
                  >
                    <RxCross1 size={16} />
                  </button>
                </div>
                <div className="video-container">
                  <iframe
                    width="100%"
                    height="400px"
                    src={videoUrl}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          )}

          {showErrorPopup && (
            <ErrorPopup
              message={errorMessage}
              onClose={() => setShowErrorPopup(false)}
              onReportIssue={handleReportIssue}
              loading={isLoaderApi}
            />
          )}

          {showReportPopup && (
            <div className="popup-overlay">
              <div className="report-popup-box">
                <h3 className="reportheading">
                  Report an issue in this question
                </h3>
                <p className="report-subheading">What is the issue?</p>
                <div className="report-issue-options boosterCheckbox">
                  <label>
                    <input
                      type="checkbox"
                      checked={checkboxValues.incorrect}
                      onChange={() => handleCheckboxChange("typo_in_question")}
                    />{" "}
                    There is a typo in this question{" "}
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      checked={checkboxValues.noCorrectOption}
                      onChange={() => handleCheckboxChange("wrong_answer")}
                    />{" "}
                    The answer is wrong
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      checked={checkboxValues.noImage}
                      onChange={() => handleCheckboxChange("image_not_visible")}
                    />{" "}
                    I can not see the image
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      checked={checkboxValues.imageMistake}
                      onChange={() =>
                        handleCheckboxChange("mistake_in_solution")
                      }
                    />{" "}
                    There is a mistake in the solution
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      checked={checkboxValues.techIssue}
                      onChange={() => handleCheckboxChange("technical_issue")}
                    />{" "}
                    There is some tech issue
                  </label>
                </div>
                <div style={{ marginTop: "10px", textAlign: "left" }}>
                  <p>Describe the issue:</p>
                  <textarea
                    value={textareaValue}
                    onChange={handleTextareaChange}
                    placeholder="Type here"
                    rows="4"
                    className="booster-report-textarea"
                  ></textarea>
                </div>
                <div className="quiz-popup-btn">
                  <button
                    onClick={() => setShowReportPopup(false)}
                    className="btn-lft"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      handleSubmit(); // Call handleSubmit function
                      setShowReportPopup(false); // Close the popup after submit
                    }}
                    className="btn-rgt"
                  >
                    Submit Issue
                  </button>
                </div>
              </div>
            </div>
          )}

          {showSubmitPopup && (
            <div className="popup-overlay">
              <div className="quiz-popup-box">
                <h3>Quit Quiz??</h3>
                <p>
                  Are you sure you want to quit? Your quiz progress will not be
                  saved.
                </p>
                <div className="quiz-popup-btn" style={{ gap: "15px" }}>
                  <button
                    className="btn-lft"
                    style={{ width: "170px" }}
                    onClick={() => setShowSubmitPopup(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn-rgt"
                    style={{ width: "170px" }}
                    onClick={handleQuitReview}
                  >
                    Yes
                  </button>
                </div>
              </div>
            </div>
          )}
          <ToastContainer
            position="bottom-center"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="colored"
          />


          <ChatBotOpen
          aiOpen={aiOpen}
          onClick={() => setAiOpen(true)}
          // title="Chat with AI Assistant"
          ariaLabel="Toggle AI chat"
          // New button props
          showActionButtons={true}
          onAttemptSimilar={() => {
            console.log("Attempt similar question clicked");
            setIsAttempt(true);
            setAiOpen(true);
            // Add your logic here
          }}
          onLearnWithAlly={() => {
            console.log("Learn with Ally clicked");
            setIsAttempt(false);
            setAiOpen(true); // Open chatbot or add other logic
          }}
          attemptButtonText="Attempt similar question"
          learnButtonText="Learn with Ally"
          buttonsDisabled={false}
          chatIconUrl={chatIconUrl}
        />

        <ChatBotScreen
  isOpen={aiOpen}
  onToggle={() => setAiOpen(!aiOpen)}
  review_my_attempt={true}
  isReviewButtonAttemptText={isAttempt}
  currentQuestionId={questions[currentQuestionIndex]?.question_id}
  currentQuestionText={questions[currentQuestionIndex]?.question}
  isLatex={questions[currentQuestionIndex]?.is_latex}
  currentQuestionOptions={questions[currentQuestionIndex]?.options}
  selectedOption={questions[currentQuestionIndex]?.answer} // This should be 'answer', not 'option'
  correctAnswer={questions[currentQuestionIndex]?.correct_answer}
userAnswer={
    // Determine if user's answer was correct or wrong using the same logic
    questions[currentQuestionIndex]?.answer === questions[currentQuestionIndex]?.correct_answer
      ? "correct"
      : "wrong"
  } // User's selected answer
  setFirstReviewCall={setFirstReviewCall}
  firstReviewCall={firstReviewCall}
  chatIconUrl={chatIconUrl} onAllyIconUpdate={() => setAllyIconUpdateTrigger(prev => prev + 1)}
/>


          {isLoader ? <LoaderPaa /> : ""}
        </div>
      </MathJaxContext>
    </div>
  );
};

export default BoosterReview;
