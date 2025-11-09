"use client";
import "../../../../public/style/student.css";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { RxCross1 } from "react-icons/rx";
import QuizIcon from "../../../../public/images/studentimg/Quiz.svg";
import QuizCoin from "../../../../public/images/studentimg/quizcoin.svg";
import Coin from "../../../../public/images/studentimg/Coin.svg";
import Accuracy from "../../../../public/images/studentimg/Accuracy.svg";
import Time from "../../../../public/images/studentimg/Time.svg";
import Correct from "../../../../public/images/studentimg/Correct.svg";
import { useRouter, useSearchParams } from "next/navigation";
import axiosInstance from "../../auth";
import Loader from "../../components/studentcomponent/Loader";
import DOMPurify from "dompurify";
import { FiFlag } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import { MathJax, MathJaxContext } from "better-react-mathjax";
import ProgressTree from "../../../../public/images/studentimg/ProgressNewTree.svg";
import ProgressPlant from "../../../../public/images/studentimg/ProgressNewPlant.svg";
import ProgressHalfPlant from "../../../../public/images/studentimg/ProgressHalfPlant.svg";
import ProgressFruitTree from "../../../../public/images/studentimg/ProgressFruitTree.svg";
import HexagonCheck from "../../../../public/images/studentimg/HexagonCheck.svg";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import WithoutQuestion from "../../../../public/images/studentimg/WithoutQuestion.svg";
import ErrorPopup from "../../components/studentcomponent/modal/ErrorPopup";
import { reportIssueApi } from "../../components/studentcomponent/studentapi/reportIssueApi";
import revisionsuccess from "../../../../public/images/studentimg/revisionsuccess.svg";
import revisionwrong from "../../../../public/images/studentimg/revisionwrong.svg";
import FlashcardsubmitTest from "../../components/studentcomponent/FlashcardsubmitTest";
import { createPortal } from "react-dom";
const Quiz = () => {
  const searchParams = useSearchParams();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [showSubmitPopup, setShowSubmitPopup] = useState(false);
  const [showSavePopup, setSavePopup] = useState(false);
  const [showResultPopup, setShowResultPopup] = useState(false);
  const [showFlashcard, setShowFlashcard] = useState(false);
  const [questions, setQuestion] = useState([]);
  const [chapterId, setChapterId] = useState(0);
  const [progress, setProgress] = useState(0);
  const [courseId, setCourseId] = useState(0);
  const [sectionId, setSectionId] = useState(0);
  const [topicId, setTopicId] = useState(0);
  const [schoolId, setSchoolId] = useState(0);
  const [popupType, setPopupType] = useState("");
  const [popupAccuracy, setPopupAccuracy] = useState(0);
  const [popupTotal, setPopupTotal] = useState(0);
  const [popupCorrect, setPopupCorrect] = useState(0);
  const [popupTime, setPopupTime] = useState(0);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [coinValue, setCoinValue] = useState(0);
  const [targetCoins, setTargetCoins] = useState(0);
  const [homeId, setHomeId] = useState(0);
  const [status, setStatus] = useState(0);
  const [isLoader, setIsLoader] = useState(false);
  const [popupTitle, setTitle] = useState("");
  const [quizTitle, setQuizTitle] = useState("");
  const [startGems, setStartGems] = useState(0);
  const [revTabValue, setRevTabValue] = useState("");
  const [questionLengthCheck, setQuestionLengthCheck] = useState(false);
  const chapterIdparam = searchParams.get("chapterId");
  const courseIdparam = searchParams.get("courseId");
  const sectionIdparam = searchParams.get("section_id");
  const topicIdparam = searchParams.get("topicId");
  const popupTypeparam = searchParams.get("popupType");
  const schoolIdparam = searchParams.get("schoolId");
  const homeIdparam = searchParams.get("home");
  const resourceValueparam = searchParams.get("resourceValue");
  const statusIdparam = searchParams.get("status");
  const startGemsparam = searchParams.get("startGems");
  const Topicparam = searchParams.get("topic");
  const pagestatusparam = searchParams.get("pagestatus");
  const revidstatusparam = searchParams.get("revid");
  const chapterNameParam = searchParams.get("review_name");
  const Subjectparam = searchParams.get("subject_name");
  const revtabvalueparam = searchParams.get("tabvalue");
  const [revId, setRevId] = useState("");
  const [reviewChapterName, setReviewChapterName] = useState("");
  const [reviewTopicName, setReviewTopicName] = useState("");
  const [reviewSubjectName, setReviewSubjectName] = useState("");
  const [isBoosterPopupOpen, setIsBoosterPopupOpen] = useState(false);
  const [reportedQuestionId, setReportedQuestionId] = useState(0);
  const [rFeedbackData, setRFeedbackData] = useState([]);
  const [studentData, setStudentData] = useState();
  const [showReportPopup, setShowReportPopup] = useState(false);
  const router = useRouter();
  const [pageStatus, setPageStatus] = useState("");
  const [resourceValue, setResourceValue] = useState(0);
  const [quizErrorPopup, setQuizErrorPopup] = useState({
    show: false,
    message: "",
  });
  const [checkboxValues, setCheckboxValues] = useState({
    typo_in_question: false,
    wrong_answer: false,
    image_not_visible: false,
    mistake_in_solution: false,
    technical_issue: false,
  });
  const [textareaValue, setTextareaValue] = useState("");
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoaderApi, setIsLoaderApi] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [questionNumber, setQuestionNumber] = useState(1);
  const [totalQuestions, setTotalQuestions] = useState(1);
  const [submittedIds, setSubmittedIds] = useState([]);
  const [selectedMedia, setSelectedMedia] = useState(null);

  const [reviewMode, setReviewMode] = useState(false);
  const handleCheckboxChange = (key) => {
    setCheckboxValues((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };
  useEffect(() => {
    const handleContextMenu = (e) => {
      e.preventDefault();
    };
    document.addEventListener("contextmenu", handleContextMenu);
    // Cleanup listener on component unmount
    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
    };
  }, []);
  useEffect(() => {
    if (showResultPopup == true) {
      let interval;

      if (coinValue < targetCoins && targetCoins > 0) {
        interval = setInterval(() => {
          setCoinValue((prevValue) => {
            if (prevValue < targetCoins) {
              return prevValue + 1;
            } else {
              clearInterval(interval);
              return prevValue;
            }
          });
        }, 50);
      }
      return () => clearInterval(interval);
    }
  }, [targetCoins, showResultPopup, coinValue]); // Remove coinValue from dependencies

  const showApiError = (apiUrl, error, requestData = null) => {
    let msg = `API Error: ${apiUrl}`;
    if (error?.response?.data?.message) {
      msg += `\nMessage: ${error.response.data.message}`;
    } else if (error?.message) {
      msg += `\nMessage: ${error.message}`;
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
        reportedQuestionId,
        popupType,
        reviewChapterName,
        reviewTopicName,
        reviewSubjectName,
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
    const fetchRevisionFeedback1 = async () => {
      try {
        const response = await axiosInstance.get(
          `studentapis/rfeedback?rev_id=c8d7ae57-33bc-40a9-9773-09cb97f401e1`
        );
      } catch (err) {
        console.error("Error fetching revision feedback:", err);
        //   showApiError("/studentapis/rfeedback", err, {
        //     rev_id: revId,
        //     course_id: courseId,
        //     chapter_ids: [chapterId],
        //     section_id: sectionId
        //   });
      }
    };

    fetchRevisionFeedback1();
  }, []);

  useEffect(() => {
    if (isBoosterPopupOpen) {
      const interval = setInterval(() => {
        setProgress((oldProgress) => {
          if (oldProgress >= 100) {
            return 0; // Restart progress from 0 when it reaches 100
          }
          return Math.min(oldProgress + 2, 100);
        });
      }, 100); // Adjust speed of progress
      return () => clearInterval(interval); // Cleanup interval on unmount
    }
  }, [isBoosterPopupOpen]);

  const handleTextareaChange = (e) => {
    setTextareaValue(e.target.value);
  };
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
        showApiError("/studentapis/get_student_info", err);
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
    setIsLoader(true);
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
    formData.append("chapter", reviewChapterName || "");
    formData.append("topic", reviewChapterName || "");
    formData.append("activities", "revision test");
    formData.append("subject", questionValue || "");
    formData.append("status", "Open");
    formData.append("priority", "");
    formData.append("interface", "Student Application");
    formData.append("issue_type", "Content");
    formData.append("name", studentData?.first_name + studentData?.last_name);
    formData.append("description", description || "");
    formData.append("subjects", reviewSubjectName || "");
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
      setIsLoader(false);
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
      setIsLoader(false);
      showApiError("/onboarding/add_ticket/", error, {
        formData,
      });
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
  useEffect(() => {
    // Set state based on query parameters
    schoolIdparam ? setSchoolId(schoolIdparam) : 0;
    chapterIdparam ? setChapterId(chapterIdparam) : 0;
    courseIdparam ? setCourseId(courseIdparam) : 0;
    sectionIdparam ? setSectionId(sectionIdparam) : 0;
    topicIdparam ? setTopicId(topicIdparam) : 0;
    popupTypeparam ? setPopupType(popupTypeparam) : "";
    homeIdparam ? setHomeId(homeIdparam) : 0;
    statusIdparam ? setStatus(statusIdparam) : 0;
    startGemsparam ? setStartGems(startGemsparam) : 0;
    chapterNameParam ? setReviewChapterName(chapterNameParam) : "";
    Topicparam ? setReviewTopicName(Topicparam) : "";
    Subjectparam ? setReviewSubjectName(Subjectparam) : "";
    resourceValueparam ? setResourceValue(resourceValueparam) : 0;
    pagestatusparam ? setPageStatus(pagestatusparam) : "";
    revidstatusparam ? setRevId(revidstatusparam) : "";
    revtabvalueparam && setRevTabValue(revtabvalueparam);
  }, [
    revtabvalueparam,
    chapterIdparam,
    courseIdparam,
    sectionIdparam,
    topicIdparam,
    popupTypeparam,
    schoolIdparam,
    homeIdparam,
    statusIdparam,
    startGemsparam,
    chapterNameParam,
    Topicparam,
    Subjectparam,
    pagestatusparam,
    popupType,
    resourceValueparam,
    revidstatusparam,
  ]);
  useEffect(() => {
    const fetchCurrentQuestion = async () => {
      setIsLoader(true);
      try {
        const response = await axiosInstance.get(
          `/studentapis/get-current-question?rev_id=${revId}`
        );
        if (response?.data?.status.toLowerCase() == "success") {
          if (response.data.data.already_submit == true) {
            router.push(`/student/revisionzone?tabvalue=${revTabValue}`);
          }
          const qNum = response.data.data.question_number;
          const total = response.data.data.total_questions;
          const arr = Array(total).fill(null);
          arr[qNum - 1] = response.data.data.question;
          setSubmittedIds(response.data.data.submitted_question_ids);
          setQuestion(arr); // Fill array with nulls, set current question at correct index
          setCurrentQuestion(response.data.data.question);
          setQuestionNumber(qNum);
          setTotalQuestions(total);
          setCurrentQuestionIndex(qNum - 1);
        }
      } catch (error) {
        console.error("Failed to start test", error);
      } finally {
        setIsLoader(false);
      }
    };
    if (revId) {
      fetchCurrentQuestion();
    }
  }, [revId]);

  useEffect(() => {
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
  }, [
    currentQuestionIndex,
    questions,
    selectedOptionIndex,
    showReportPopup,
    showSubmitPopup,
    showSavePopup,
  ]);
  const handleNextQuestion = async () => {
    const nextIndex = currentQuestionIndex + 1;
    if (nextIndex >= questions.length) return;

    const questionObj = questions[nextIndex];
    const questionId = questionObj?.question_id;
    const submittedQuestionId = submittedIds[nextIndex];

    if (submittedQuestionId) {
      try {
        const reviewRes = await axiosInstance.get(
          `studentapis/r-review?rev_id=${revId}&question_id=${submittedQuestionId}`
        );
        const questionData = reviewRes?.data?.data;
        setCurrentQuestion(questionData);
        setSelectedOptionIndex(questionData.option ?? null);
        setCurrentQuestionIndex(nextIndex);
        setReviewMode(true);
      } catch (err) {
        console.log(err);
        toast.error("Review fetch failed");
      }
    } else {
      setCurrentQuestion(questionObj);
      setSelectedOptionIndex(null);
      setCurrentQuestionIndex(nextIndex);
      setReviewMode(false);
    }
    setShowReview(false);
    setQuestionNumber(nextIndex + 1);
    setQuestionStartTime(Date.now());
  };

  // Handle submit confirmation
  const handleContinue = () => {
    // setIsLoader(true);
    setShowSubmitPopup(false);
    setShowResultPopup(false);
    handleQuizCompletion();
    setShowFlashcard(true);
  };

  const handleGoHome = () => {
    setIsLoader(true);
    router.push(`/student`);
  };

  const handleReportClick = () => {
    setTextareaValue("");
    // Clear all checkboxes
    setCheckboxValues({
      typo_in_question: false,
      wrong_answer: false,
      image_not_visible: false,
      mistake_in_solution: false,
      technical_issue: false,
    });

    const currentQuestion = questions[currentQuestionIndex];
    setReportedQuestionId(currentQuestion.question_id);
    setShowReportPopup(true); // Open modal
    // Report
  };
  if (questionLengthCheck == true) {
    return (
      <div className="quiz-container">
        <div className="progress-head">
          <div className="progress-head-icon">
            <Image src={QuizIcon} alt="Readiness" className="progress-show" />
          </div>
          <div className="quizhead-container">
            <div className="progress-info">
              <span>{popupType}</span>
              <p>{popupType == "Quest" ? reviewTopicName : reviewTopicName}</p>
            </div>
            <div className="chapter-info">
              <button
                onClick={() => handleGoHome()} // Pass a function to set the state
                className="quit-btn"
              >
                <RxCross1 /> Quit
              </button>
            </div>
          </div>
        </div>
        <div
          className="question-section"
          style={{
            minHeight: "500px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div>
            <Image src={WithoutQuestion} alt="Issue" width={350} height={350} />
            <div className="locktooltip-content">
              <h5
                style={{
                  fontSize: "24px",
                  textAlign: "center",
                  marginBottom: "10px",
                }}
              >
                Hey Explorer
              </h5>
              <p
                style={{
                  fontSize: "18px",
                  textAlign: "center",
                  fontWeight: "600",
                }}
              >
                Quiz not ready, questions will be added soon!{" "}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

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

  const handleSubmitAnswer = async () => {
    setIsLoader(true);
    const questionId = questions[currentQuestionIndex]?.question_id;
    const timeTaken = Math.max(
      Math.floor((Date.now() - questionStartTime) / 1000),
      1
    );
    try {
      const res = await axiosInstance.post("studentapis/submit-answer", {
        question_id: Number(questionId),
        answer_option: Number(selectedOptionIndex) ?? -1,
        rev_id: revId,
        time_taken: Number(timeTaken),
        section_id: Number(sectionId),
      });
      // Update current question with review data
      const review = res.data?.data;

      setCurrentQuestion((prev) => ({
        ...prev, // Keep original question structure
        status: "answered",
        option: selectedOptionIndex,
        is_correct: review?.is_correct,
        correct_answer: review?.correct_answer,
        correct_solution: review?.correct_solution,
        is_correct_option: review?.correct_answer, // Use correct_answer as the correct option index
      }));

      // Update the questions array with the answered question
      setQuestion((prev) => {
        const updated = [...prev];
        updated[currentQuestionIndex] = {
          ...prev[currentQuestionIndex],
          // status: "answered",
          status: review?.status || "answered",
          option: selectedOptionIndex,
          is_correct: review?.is_correct,
          correct_answer: review?.correct_answer,
        };

        // Add the next question to the array if it exists
        if (review.next_question && !review.is_last_question) {
          const nextIndex = review.next_question.question_number - 1;
          updated[nextIndex] = review.next_question.question;
        }

        return updated;
      });
      setSubmittedIds(res.data.data.submitted_question_ids);
      setShowReview(true);

      if (review?.is_last_question === true && review?.final_results) {
        const finalResults = review.final_results;

        // Set popup data from final_results
        setPopupAccuracy(Math.round(finalResults.percentage || 0));
        setPopupCorrect(finalResults.total_correct || 0);
        setPopupTotal(finalResults.total_questions || totalQuestions);
        setPopupTime(formatTime(finalResults.total_time || 0)); // Format time in minutes/seconds

        // Set other popup data (you might want to get these from API or set defaults);
        setTitle("Revision Test Completed!");
        setCoinValue(review?.total_coins); // Calculate coins based on performance
        setTargetCoins(review?.total_coins + 200);
      }
    } catch (error) {
      toast.error("Failed to submit answer");
    } finally {
      setIsLoader(false); // Hide loader
    }
  };
  // Add helper functions
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    if (minutes > 0) {
      return `${minutes}m ${remainingSeconds}s`;
    } else {
      return `${remainingSeconds}s`;
    }
  };

  const handleQuizCompletion = async () => {
    setIsLoader(true);
    try {
      const response = await axiosInstance.get(
        `studentapis/rfeedback?rev_id=${revId}`
      );

      if (response?.data?.status?.toLowerCase() === "success") {
        const feedback = response.data.data;
        setRFeedbackData(feedback);
        // Set popup data for results
        setTitle(feedback.title || "Quiz Completed!");
        setPopupAccuracy(feedback.accuracy || 0);
        setPopupCorrect(feedback.correct_answers || 0);
        setPopupTotal(feedback.total_questions || totalQuestions);
        setPopupTime(feedback.time_spent || "0 min");
      } else {
        console.error("rfeedback API returned error status");
        toast.error("Failed to get quiz results");
      }
    } catch (error) {
      console.error("Error calling rfeedback API:", error);
      showApiError("/studentapis/rfeedback", error, { rev_id: revId });
      toast.error("Error completing quiz");
    } finally {
      setIsLoader(false);
    }
  };

  return (
    <div id="mathjax-options-wrapper">
      <MathJaxContext config={mathJaxConfig}>
        <div className="quiz-container">
          <div className="progress-head">
            <div className="progress-head-icon">
              <Image src={QuizIcon} alt="Readiness" className="progress-show" />
            </div>
            <div className="quizhead-container">
              <div className="progress-info">
                <span style={{ color: "#FF8A00" }}>{reviewChapterName}</span>
                <p>{quizTitle}</p>
              </div>
              <div className="chapter-info">
                <button
                  onClick={() => setSavePopup(true)} // Pass a function to set the state
                  className="quit-btn"
                >
                  <RxCross1 /> Quit
                </button>
              </div>
            </div>
          </div>

          <div className="question-section">
            <div className="question-section-header">
              <div>
                {Array.from({ length: totalQuestions }, (_, index) => {
                  const questionObj = questions[index];
                  const questionId = questionObj?.question_id;
                  const submittedQuestionId = submittedIds[index];
                  const isCurrent = index === currentQuestionIndex;
                  const isSubmitted = submittedQuestionId !== undefined; // Check if question is submitted
                  const isAccessible =
                    isSubmitted || index <= questionNumber - 1; // Allow access to submitted questions OR current accessible questions

                  return (
                    <button
                      key={index}
                      className={`nav-btn ${isCurrent ? "active" : ""} ${isSubmitted || isAccessible ? "orange" : ""
                        }`}
                      disabled={!isAccessible} // Only disable if not accessible
                      style={
                        !isAccessible
                          ? {
                            cursor: "not-allowed",
                            opacity: 0.5, // Make it visually clear it's disabled
                          }
                          : {}
                      }
                      onClick={async () => {
                        if (index == currentQuestionIndex) return; // Don't do anything if clicking current question

                        const questionObj = questions[index];
                        const submittedQuestionId = submittedIds[index];
                        if (submittedQuestionId) {
                          // This question was already submitted - fetch review data
                          try {
                            const reviewRes = await axiosInstance.get(
                              `studentapis/r-review?rev_id=${revId}&question_id=${submittedQuestionId}`
                            );
                            const questionData = reviewRes?.data?.data;
                            setCurrentQuestion(questionData);
                            setSelectedOptionIndex(questionData.option ?? null);
                            setCurrentQuestionIndex(index);
                            setReviewMode(true);
                            setShowReview(false); // Ensure review panel is hidden when navigating
                          } catch (err) {
                            console.log(err);
                            toast.error("Review fetch failed");
                          }
                        } else if (index <= questionNumber - 1) {
                          // This question is accessible but not submitted yet - show original question
                          setCurrentQuestion(questionObj);
                          setSelectedOptionIndex(null);
                          setCurrentQuestionIndex(index);
                          setReviewMode(false);
                          setShowReview(false);
                        }
                      }}
                    >
                      {index + 1}
                    </button>
                  );
                })}
              </div>
              <div className="question-section-report">
                <span onClick={handleReportClick} style={{ cursor: "pointer" }}>
                  <FiFlag style={{ color: "#FD6845" }} /> Report
                </span>
              </div>
            </div>
            {currentQuestion && (
              <div className="question-box">
                <>
                  <div
                    className="question"
                    // key={index}
                    style={{ marginBottom: "30px" }}
                  >
                    {currentQuestion.question.map((qItem, index) => (
                      <React.Fragment key={index}>
                        {qItem.type == "text" ? (
                          currentQuestion.is_latex ? (
                            <MathJax
                              dangerouslySetInnerHTML={{
                                __html: qItem.content,
                              }}
                            ></MathJax>
                          ) : (
                            <p
                              // className="question"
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
                              marginTop: "20px",
                            }}
                            unoptimized
                            alt="Question Image"
                          />
                        ) : null}
                      </React.Fragment>
                    ))}
                  </div>
                </>
                <div className="options">
                  {currentQuestion?.options?.map((option, index) => {
                    let labelClass = "";
                    let labelWrongClass = "";
                    let hasReviewHighlight = false;
                    // Review highlight logic
                    if (currentQuestion.status === "answered") {
                      hasReviewHighlight = true;
                      // User's selected option
                      if (currentQuestion.option === index) {
                        if (currentQuestion.is_correct) {
                          labelClass = "green-card correctanswer";
                        } else {
                          labelWrongClass = "red-card";
                        }
                      }
                      // Show green card on correct answer if user was wrong
                      if (
                        !currentQuestion.is_correct &&
                        (currentQuestion.correct_answer === index ||
                          currentQuestion.is_correct_option === index)
                      ) {
                        labelClass = "green-card";
                      }
                    }

                    const optionClass = hasReviewHighlight
                      ? `option-card ${labelWrongClass} ${labelClass}`
                      : `option-card ${selectedOptionIndex === index ? "selected" : ""
                      }`;

                    return (
                      <div
                        key={index}
                        className={optionClass}
                        style={
                          hasReviewHighlight
                            ? { pointerEvents: "none", cursor: "not-allowed" }
                            : {}
                        }
                        onClick={
                          hasReviewHighlight
                            ? undefined
                            : () => {
                              const value =
                                selectedOptionIndex === index ? -1 : index;
                              // handleCheckBox(value);
                              setSelectedOptionIndex(value);
                            }
                        }
                      >
                        <span className="option-label-box">
                          {String.fromCharCode(65 + index)}
                        </span>
                        <>
                          {option.map((optionchild, optIndex) => (
                            <div key={optIndex} className="option-text">
                              {optionchild.type === "text" ? (
                                currentQuestion.is_latex ? (
                                  <div style={{ marginBottom: "5px" }}>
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
                                  alt="Option Image"
                                  unoptimized
                                />
                              ) : null}
                            </div>
                          ))}
                        </>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {currentQuestion?.status === "answered" && (
              <div className="question-video">
                <div className="quiz-popup-btn" style={{ margin: "0px" }}>
                  <div className="question-segment">
                    <span className="question-video-img">
                      <Image src={HexagonCheck} alt="Coin Icon" />
                    </span>
                    <span style={{ color: "#5E5E5E" }}>Solution</span>
                  </div>
                </div>
                <div style={{ marginTop: "10px" }}>
                  {currentQuestion?.correct_solution?.length > 0 ? (
                    currentQuestion.correct_solution.map((qItem, index) => {
                      return (
                        <React.Fragment key={index}>
                          {qItem.type === "text" ? (
                            currentQuestion?.is_latex ? (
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
                                  marginBottom: "5px",
                                }}
                              >
                                <MathJax
                                  dangerouslySetInnerHTML={{
                                    __html: qItem.content,
                                  }}
                                ></MathJax>
                              </div>
                            ) : (
                              <p
                                style={{ marginBottom: "5px" }}
                                dangerouslySetInnerHTML={{
                                  __html: DOMPurify.sanitize(qItem.content),
                                }}
                              />
                            )
                          ) : qItem.type === "image" && qItem.content ? (
                            <div style={{ marginBottom: "10px" }}>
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
                                alt="Solution Image"
                              />
                            </div>
                          ) : null}
                        </React.Fragment>
                      );
                    })
                  ) : (
                    <p style={{ color: "#666", fontStyle: "italic" }}>
                      No solution available for this question.
                    </p>
                  )}
                </div>
              </div>
            )}

            <div
              style={{
                padding: "20px",
                backgroundColor:
                  currentQuestion?.status === "answered"
                    ? currentQuestion?.is_correct === true
                      ? "#C5ECD5"
                      : "#FFB8AA"
                    : "transparent",
                borderRadius: "8px",
              }}
            >
              {currentQuestion?.status == "answered" &&
                (currentQuestion?.is_correct == true ? (
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      flexDirection: "row",
                      color: "#24AD60",
                    }}
                  >
                    {" "}
                    <Image
                      src={revisionsuccess}
                      alt="Coin Icon"
                      width={20}
                      height={20}
                    />{" "}
                    You solved this correctly! Good luck for the next one.{" "}
                  </div>
                ) : (
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      flexDirection: "row",
                      color: "#E95436",
                    }}
                  >
                    {" "}
                    <Image
                      src={revisionwrong}
                      alt="Coin Icon"
                      width={20}
                      height={20}
                    />{" "}
                    Oh don’t worry! We are sure you’ll do next one right.{" "}
                  </div>
                ))}
              <div className="button-section">
                <button
                  className="prev-btn"
                  onClick={async () => {
                    if (currentQuestionIndex > 0) {
                      const prevIndex = currentQuestionIndex - 1;
                      const prevQuestionObj = questions[prevIndex];
                      const prevSubmittedId = submittedIds[prevIndex];
                      if (prevSubmittedId) {
                        try {
                          const reviewRes = await axiosInstance.get(
                            `studentapis/r-review?rev_id=${revId}&question_id=${prevSubmittedId}`
                          );
                          const questionData = reviewRes.data.data;
                          setCurrentQuestion(questionData);
                          setSelectedOptionIndex(questionData.option ?? null);
                          setCurrentQuestionIndex(prevIndex);
                          setReviewMode(true);
                        } catch (err) {
                          // toast.error("Review fetch failed");
                        }
                      } else {
                        setCurrentQuestion(prevQuestionObj);
                        setSelectedOptionIndex(null);
                        setCurrentQuestionIndex(prevIndex);
                        setReviewMode(false);
                      }
                    }
                  }}
                  disabled={currentQuestionIndex === 0}
                >
                  Previous Question
                </button>
                {!showReview ? (
                  <button
                    className={
                      selectedOptionIndex !== null && selectedOptionIndex > -1
                        ? "selected-btn"
                        : "next-btn"
                    }
                    // style={
                    //   selectedOptionIndex === null || selectedOptionIndex === -1
                    //     ? { opacity: 0.5, cursor: "not-allowed" }
                    //     : {}

                    // }
                    style={{
                      ...(selectedOptionIndex === null ||
                        selectedOptionIndex === -1
                        ? { opacity: 0.5, cursor: "not-allowed" }
                        : {}),
                      // Add color styling for answered questions
                      ...(currentQuestion?.status === "answered" && {
                        backgroundColor: currentQuestion?.is_correct
                          ? "#07803C"
                          : "#FD6845",
                        borderColor: currentQuestion?.is_correct
                          ? "#07803C"
                          : "#FD6845",
                        color: "white",
                      }),
                    }}
                    onClick={() => {
                      if (currentQuestion?.status === "answered") {
                        // For answered questions
                        if (currentQuestionIndex === questions.length - 1) {
                          // This is the last question and it's answered - show result popup
                          setShowResultPopup(true);
                        } else {
                          // Move to next question
                          handleNextQuestion();
                        }
                      } else {
                        // For unanswered questions - submit the answer
                        handleSubmitAnswer();
                      }
                    }}
                    disabled={
                      selectedOptionIndex === null || selectedOptionIndex === -1
                    }
                  >
                    {currentQuestion?.status == "answered"
                      ? currentQuestionIndex == questions.length - 1
                        ? "Finish"
                        : "Next Question"
                      : currentQuestionIndex == questions.length - 1
                        ? "Submit"
                        : "Submit"}
                  </button>
                ) : (
                  <button
                    className="next-btn"
                    style={{
                      // Add color styling for answered questions
                      ...(currentQuestion?.status === "answered" && {
                        backgroundColor: currentQuestion?.is_correct
                          ? "#07803C"
                          : "#FD6845",
                        borderColor: currentQuestion?.is_correct
                          ? "#07803C"
                          : "#FD6845",
                        color: "white",
                      }),
                    }}
                    onClick={() => {
                      setShowReview(false);
                      if (currentQuestionIndex === questions.length - 1) {
                        // Handle quiz completion - show result popup
                        setShowResultPopup(true);
                      } else {
                        handleNextQuestion();
                      }
                    }}
                  >
                    {currentQuestionIndex === questions.length - 1
                      ? "Finish"
                      : "Next Question"}
                  </button>
                )}
              </div>
            </div>
          </div>
          {showSavePopup && (
            createPortal(<div style={{ zIndex: 10000 }} className="popup-overlay">
              <div className="quiz-popup-box">
                <h3>Quit Quiz?</h3>
                <p>Are you sure you want to quit this quiz?</p>
                <div className="quiz-popup-btn">
                  <button
                    onClick={() => setSavePopup(false)}
                    className="cancel-btn"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      setIsLoader(true);
                      router.push(
                        `/student/revisionzone?tabvalue=${revTabValue}`
                      );
                    }}
                    className="yes-btn"
                  >
                    Yes
                  </button>
                </div>
              </div>
            </div>, document.body)
          )}

          {showErrorPopup && (
            <ErrorPopup
              message={errorMessage}
              onClose={() => setShowErrorPopup(false)}
              onReportIssue={handleReportIssue}
              loading={isLoaderApi}
            />
          )}

          <FlashcardsubmitTest
            isOpen={showFlashcard}
            onClose={() => {
              setIsLoader(true);
              router.push(`/student/revisionzone?tabvalue=${revTabValue}`);
              setShowFlashcard(false);
            }}
            rFeedbackData={rFeedbackData}
            revId={revId}
            sectionId="30"
            setIsLoader={setIsLoader}
            reviewSubjectName={reviewSubjectName}
            reviewChapterName={reviewChapterName}
            revTabValue={revTabValue}
          />
          {showResultPopup && (
            createPortal(<div style={{ zIndex: 10000 }} className="popup-overlay">
              <div
                className="test-completed-box"
              >
                <div style={{ display: "flex", justifyContent: "right" }}>
                  <div className="cod-1" style={{ width: "20%" }}>
                    <Image src={Coin} alt="Coin Icon" width={20} height={20} />
                    <span style={{ fontSize: "13px", fontWeight: "700" }}>
                      {coinValue}
                    </span>
                  </div>
                </div>
                <h3 style={{ color: "#FF8A00", fontSize: "" }}>
                  {popupType} Completed!
                </h3>
                <p style={{ fontSize: "15px", fontWeight: "700" }}>
                  {popupTitle}
                </p>
                <Image
                  src={QuizCoin}
                  alt="Quiz Coin"
                  style={{ position: "relative", top: "-40px" }}
                  width={230}
                  height={215}
                />

                <div className="popup-middle">
                  <p style={{ fontSize: "18px" }}>You have earned</p>
                  <p style={{ color: "#FF8A00", fontSize: "16px" }}>
                    <span>
                      <Image
                        src={Coin}
                        alt="Readiness"
                        className="progress-show"
                        width={25}
                        height={25}
                      />
                      +200
                    </span>{" "}
                    discovery coins.
                  </p>
                </div>

                <div
                  className="quest-multibox"
                  style={{ position: "relative", top: "-50px" }}
                >
                  <div className="quest-multibox1">
                    <Image src={Accuracy} alt="Accuracy" />
                    <span>{popupAccuracy}%</span>
                    <p>Accuracy</p>
                  </div>
                  <div className="quest-multibox2">
                    <Image src={Correct} alt="Correct" />
                    <span>
                      {popupCorrect}/{popupTotal}
                    </span>
                    <p>Correct</p>
                  </div>

                  <div className="quest-multibox3">
                    <Image src={Time} alt="Time" />
                    <span>{popupTime}</span>
                    <p>Time spent</p>
                  </div>
                </div>
                <button
                  onClick={handleContinue}
                  className="continue-btn"
                  style={{ width: "100%", position: "relative", top: "-30px" }}
                >
                  Continue
                </button>
              </div>
            </div>, document.body)
          )}

          {quizErrorPopup.show && (
            createPortal(<div style={{ zIndex: 10000 }} className="popup-overlay">
              <div className="quiz-popup-box">
                <h3>Error</h3>
                <p>{quizErrorPopup.message}</p>
                <div className="quiz-popup-btn">
                  <button
                    className="understood-btn"
                    onClick={() => {
                      handleGoHome();
                      setQuizErrorPopup({ show: false, message: "" });
                    }}
                  >
                    Back To Home
                  </button>
                </div>
              </div>
            </div>, document.body)
          )}
          {showReportPopup && (
            createPortal(<div style={{ zIndex: 10000 }} className="popup-overlay">
              <div className="report-popup-box">
                <h3 className="reportheading">
                  Report an issue in this question
                </h3>
                <p className="report-subheading">What is the issue?</p>
                <div className="report-issue-options">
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
                    className="report-textarea"
                  ></textarea>
                </div>
                <div className="quiz-popup-btn">
                  <button
                    onClick={() => setShowReportPopup(false)}
                    className="cancel-btn"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      handleSubmit(); // Call handleSubmit function
                      setShowReportPopup(false); // Close the popup after submit
                    }}
                    className="yes-btn"
                  >
                    Submit Issue
                  </button>
                </div>
              </div>
            </div>, document.body)
          )}

          {isBoosterPopupOpen && (
            createPortal(<div style={{ zIndex: 10000 }} className="popup-overlay">
              <div className="quiz-popup-box" style={{ width: "450px" }}>
                <h3 style={{ marginBottom: "20px" }}>
                  Hey Explorer, we are loading your progress for this topic:
                </h3>
                <p>{reviewTopicName}</p>
                <div className="quiz-popup-btn" style={{ marginTop: "30px" }}>
                  <div className=" customProgressWrapper">
                    <div
                      className="customProgressBar"
                      style={{
                        width: `${progress}%`,
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>, document.body)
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

          {/* Video Modal */}
          {selectedMedia && (
            createPortal(<div style={{ zIndex: 10000 }} className="modal-overlay">
              <div className="video-modal-content">
                <div className="dfjs ">
                  <h3 className=" ">Video</h3>
                  <button
                    className="close-btn"
                    style={{ position: "relative" }}
                    onClick={() => setSelectedMedia(null)}
                  >
                    {" "}
                    <RxCross2 />{" "}
                  </button>
                </div>
                <p className="modalDetail">
                  {selectedMedia.topicName}
                </p>
                <div className="video-container" style={{ marginTop: "30px" }}>
                  {selectedMedia?.url ? (
                    <video
                      width="100%"
                      className="responsive-video"
                      controls
                      controlsList="nodownload noremoteplayback"
                      onContextMenu={(e) => e.preventDefault()}
                      autoPlay={true}
                      playsInline
                    >
                      <source src={selectedMedia.url} type="video/mp4" />
                    </video>
                  ) : (
                    <p>No video available</p>
                  )}
                </div>
              </div>
            </div>, document.body)
          )}

          {isLoader ? <Loader /> : ""}
        </div>
      </MathJaxContext>
    </div>
  );
};
export default Quiz;
