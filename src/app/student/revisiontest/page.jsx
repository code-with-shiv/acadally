"use client";
import "../../../../public/style/student.css";
import React, { useEffect, useRef, useState } from "react";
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
import { MathJax, MathJaxContext } from "better-react-mathjax";
import ProgressConcept from "../../../../public/images/studentimg/ProgressConcept.svg";
import ProgressTree from "../../../../public/images/studentimg/ProgressNewTree.svg";
import ProgressPlant from "../../../../public/images/studentimg/ProgressNewPlant.svg";
import ProgressHalfPlant from "../../../../public/images/studentimg/ProgressHalfPlant.svg";
import ProgressFruitTree from "../../../../public/images/studentimg/ProgressFruitTree.svg";
import feedback4 from "../../../../public/images/studentimg/feedbackPopupFruitTree.svg";
import feedback2 from "../../../../public/images/studentimg/feedbackPopupHalfPlant.svg";
import feedback1 from "../../../../public/images/studentimg/feedbackPopupPlan.svg";
import feedback3 from "../../../../public/images/studentimg/feedbackPopupTree.svg";
import ProficientIcon from "../../../../public/images/studentimg/ProficientIcon.svg";
import BeginnerIcon from "../../../../public/images/studentimg/BeginnerIcon.svg";
import DevelopingIcon from "../../../../public/images/studentimg/DevelopingIcon.svg";
import MasterIcon from "../../../../public/images/studentimg/MasterIcon.svg";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import WithoutQuestion from "../../../../public/images/studentimg/WithoutQuestion.svg";
import Typewriter from "typewriter-effect";
import ErrorPopup from "../../components/studentcomponent/modal/ErrorPopup";
import { reportIssueApi } from "../../components/studentcomponent/studentapi/reportIssueApi";
import revisionsuccess from "../../../../public/images/studentimg/revisionsuccess.svg";
import revisionwrong from "../../../../public/images/studentimg/revisionwrong.svg";
import FlashcardsubmitTest from "../../components/studentcomponent/FlashcardsubmitTest";
const Quiz = () => {
  const searchParams = useSearchParams();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [showSubmitPopup, setShowSubmitPopup] = useState(false);
  const [showSavePopup, setSavePopup] = useState(false);
  const [showResultPopup, setShowResultPopup] = useState(false);
  const [responses, setResponses] = useState([]);
  const [showFlashcard, setShowFlashcard] = useState(false);
  const [questions, setQuestion] = useState([]);
  const [chapterId, setChapterId] = useState(0);
  const [progress, setProgress] = useState(0);
  const [courseId, setCourseId] = useState(0);
  const [sectionId, setSectionId] = useState(0);
  const [topicId, setTopicId] = useState(0);
  const [schoolId, setSchoolId] = useState(0);
  const [popupType, setPopupType] = useState("");
  const [popupCoin, setPopupCoin] = useState("");
  const [popupAccuracy, setPopupAccuracy] = useState(0);
  const [popupTotal, setPopupTotal] = useState(0);
  const [popupCorrect, setPopupCorrect] = useState(0);
  const [popupTime, setPopupTime] = useState(0);
  const [quizKey, setQuizKey] = useState(0);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [testData, setTestData] = useState(null);
  const [error, setError] = useState(null);
  const [coinValue, setCoinValue] = useState(0);
  const [targetCoins, setTargetCoins] = useState(0);
  const [homeId, setHomeId] = useState(0);
  const [status, setStatus] = useState(0);
  const [responsesCheck, setResponsesCheck] = useState(false);
  const [isLoader, setIsLoader] = useState(false);
  const [popupTitle, setTitle] = useState("");
  const [quizTitle, setQuizTitle] = useState("");
  const [startGems, setStartGems] = useState(0);
  const [isPopupOpenFeedback, setIsPopupOpenFeedback] = useState(false);
  const [isPopupOpenFeedbackClt, setIsPopupOpenFeedbackClt] = useState(false);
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
  const chapterNameParam = searchParams.get("chapterName");
  const Topicparam = searchParams.get("topic");
  const Subjectparam = searchParams.get("subject");
  const pagestatusparam = searchParams.get("pagestatus");
  const revidstatusparam = searchParams.get("revid");
    const [revId,setRevId] = useState("");
  const [reviewChapterName, setReviewChapterName] = useState("");
  const [reviewTopicName, setReviewTopicName] = useState("");
  const [reviewSubjectName, setReviewSubjectName] = useState("");
  const [isBoosterPopupOpen, setIsBoosterPopupOpen] = useState(false);
  const [reportedQuestionId, setReportedQuestionId] = useState(0);
  const [isFirstRender, setIsFirstRender] = useState(1);
  const [rFeedbackData, setRFeedbackData] = useState([]);
  const [feedbackType, setFeedbackType] = useState("");
  const [studentData, setStudentData] = useState();
  const [showReportPopup, setShowReportPopup] = useState(false);
  const router = useRouter();
  const [validSequenceClt, setValidSequenceClt] = useState([]);
  const [progressClt, setProgressClt] = useState(0);
  const [pageStatus, setPageStatus] = useState("");
  const [resourceValue, setResourceValue] = useState(0);
  const [quizErrorPopup, setQuizErrorPopup] = useState({
    show: false,
    message: "",
  });
  const [reviewData, setReviewData] = useState(null);
  const imageMap = {
    0: ProgressPlant,
    1: ProgressHalfPlant,
    2: ProgressTree,
    3: ProgressFruitTree,
  };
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
const [reviewMode, setReviewMode] = useState(false);
  const handleCheckboxChange = (key) => {
    setCheckboxValues((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };
console.log('sectionId',sectionId);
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

  const showApiError = (apiUrl, error, requestData = null) => {
    console.log(error);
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


 // Replace the existing fetchStudentInfoq useEffect (lines 191-204) with this:



useEffect(() => {
  const fetchRevisionFeedback1 = async () => {
    // if (!revId) return; // Only call when revId is available
    
    try {
      

      const response = await axiosInstance.get(
        `studentapis/rfeedback?rev_id=c8d7ae57-33bc-40a9-9773-09cb97f401e1`
      );
      
     console.log("Revision feedback response:", response.data);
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
    let quiz_type =
      popupType == "Quest"
        ? "PE"
        : popupType == "Milestone"
        ? "CLT"
        : popupType == "Readiness"
        ? "CRQ"
        : "";

    const formData = new FormData();
    formData.append("userid", studentData?.student_id || "");
    formData.append("class", studentData?.section_name || "");
    formData.append("is_parent", "No");
    formData.append("email", studentData?.email || "");
    formData.append("school", studentData?.school_name || "");
    formData.append("chapter", reviewChapterName || "");
    formData.append("topic", reviewTopicName || "");
    formData.append("activities", quiz_type || "");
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
    revidstatusparam ? setRevId(revidstatusparam): "";
  }, [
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
    revidstatusparam
  ]);
  // useEffect(() => {
  //   const userid = localStorage.getItem("user_id");
  //   const key = `${userid}_${schoolId}_${chapterId}_${topicId}_${popupType}`;
  //   setQuizKey(key);
  // }, [schoolId, topicId, chapterId, popupType]);


//   useEffect(() => {
//   const userid = localStorage.getItem("user_id");
//   if (
//     userid &&
//     Number(schoolId) > 0 &&
//     Number(chapterId) > 0 &&
//     // Number(topicId) > 0 &&
//     popupType
//   ) {
//     const key = `${userid}_${schoolId}_${chapterId}_${topicId}_${popupType}`;
//     setQuizKey(key);
//   }
// }, [schoolId, topicId, chapterId, popupType]);

//   if (typeof window !== "undefined") {
//     const point = localStorage.getItem("reward_awarded");
//   }

 useEffect(() => {
  const fetchCurrentQuestion = async () => {
    setIsLoader(true);
    try {
      const response = await axiosInstance.get(`/studentapis/get-current-question?rev_id=${revId}`);
    if (response?.data?.status.toLowerCase() == "success") {
  const qNum = response.data.data.question_number;
  const total = response.data.data.total_questions;
  const arr = Array(total).fill(null);
  arr[qNum - 1] = response.data.data.question;
  setSubmittedIds(response.data.data.submitted_question_ids);
        // console.log("nextQ.data.data.submitted_question_ids", response.data.data.submitted_question_ids);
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
  // Handle next question
//   const handleNextQuestion = async () => {
//   const questionId = questions[currentQuestionIndex]?.question_id;
//   const timeTaken = Math.max(Math.floor((Date.now() - questionStartTime) / 1000), 1);
//   try {
//     const res = await axiosInstance.post("studentapis/submit-answer",
//       {
//         question_id: Number(questionId),
//         answer_option: Number(selectedOptionIndex) ?? -1,
//         rev_id: revId,
//         time_taken: Number(timeTaken),
//         section_id: Number(sectionId),
//       }
//     );

//     // Use next_question from response to update state
//     const nextQ = res.data?.data?.next_question;
//     if (nextQ) {
        
//       setCurrentQuestion(nextQ.question); // update current question
//       setQuestionNumber(nextQ.question_number);
//       setTotalQuestions(nextQ.total_questions);
//       setSelectedOptionIndex(null); // reset selection for next question
//       setCurrentQuestionIndex(nextQ.question_number - 1); // <-- Add this line
//       // Optionally update questions array if you use it for navigation
//       setQuestion((prev) => {
//         const updated = [...prev];
//         updated[nextQ.question_number - 1] = nextQ.question;
//         return updated;
//       });
//     }

//     console.log("test resres", res);
//   } catch (error) {
//     console.log(error);
//     // showApiError("studentapis/submit-answer", error, {
//     //   question_id: questionId,
//     //   answer_option: selectedOptionIndex ?? -1,
//     //   rev_id: revId,
//     //   time_taken: timeTaken,
//     //   section_id: sectionId,
//     // });
//   }
//   };
// const handleNextQuestion = () => {
//   // Move to the next question in the array
//   if (currentQuestionIndex < questions.length - 1) {
//     const nextIndex = currentQuestionIndex + 1;
//     const nextQuestion = questions[nextIndex];
//     setCurrentQuestion(nextQuestion);
//     setCurrentQuestionIndex(nextIndex);
//     setSelectedOptionIndex(null);
//     setShowReview(false);
//     setQuestionNumber(nextIndex + 1);
//     setQuestionStartTime(Date.now());
//   }
// };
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
  // Handle previous question
  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setSelectedOptionIndex(null);
    }
  };

  // Handle submit confirmation
  const handleContinue = () => {
    // setIsLoader(true);
    setShowSubmitPopup(false);
    setShowResultPopup(false);
    handleQuizCompletion();
    setShowFlashcard(true);
    // if (popupType == "Quest" || popupType == "Readiness") {
    //   setIsPopupOpenFeedback(true);
    // } else if (popupType == "Milestone") {
    //   setIsPopupOpenFeedbackClt(true);
    // }
  };

console.log("currentQuestioncurrentQuestioncurrentQuestion", currentQuestion);
  const handleCheckBox = (index, clickRes = "") => {
    const endTime = Date.now(); // Record the time when leaving the current question
    const timeTaken = Math.max(
      Math.floor((endTime - questionStartTime) / 1000),
      1
    );
    setQuestionStartTime(Date.now());

  };

  useEffect(() => {
    let interval;
    // Increment coins one by one until targetCoins
    if (coinValue < targetCoins) {
      interval = setInterval(() => {
        setCoinValue((prevValue) => {
          if (prevValue < targetCoins) {
            return prevValue + 1; // Increment by 1
          } else {
            clearInterval(interval); // Stop the interval when the target is reached
            return prevValue;
          }
        });
      }, 50); // Adjust speed by changing the interval duration
    }
    return () => clearInterval(interval); // Clean up the interval
  }, [coinValue, targetCoins, homeId, router, startGems]);

  const handlereview = () => {
    setIsLoader(true);

    let quiz_type =
      popupType == "Quest"
        ? "PE"
        : popupType == "Milestone"
        ? "CLT"
        : popupType == "Readiness"
        ? "CRQ"
        : "";

    router.push(
      `/student/reviewmyattempt?school_id=${schoolId}&section_id=${sectionId}&course_id=${courseId}&test_type=${quiz_type}&chapter_id=${chapterId}&home=${homeId}&resourceValue=${resourceValue}&pagestatus=${pageStatus}&topic_id=${topicId}&chapterName=${chapterNameParam}&topic=${Topicparam}&subject=${Subjectparam}`
    );
  };

  const handlegotojournybooster = () => {
    setIsLoader(true);
    router.push(
      `/student/progresschapter?courseid=${courseId}&chapterid=${chapterId}`
    );
  };

  const handleGoHome = () => {
    setIsLoader(true);
    let quiz_type =
      popupType == "Quest"
        ? "PE"
        : popupType == "Milestone"
        ? "CLT"
        : popupType == "Readiness"
        ? "CRQ"
        : "";

    let redirectValue;
    if (quiz_type == "CRQ") {
      redirectValue = `${chapterId}1`;
    } else if (quiz_type == "CLT") {
      redirectValue = `${chapterId}0`;
    } else {
      redirectValue = `${topicId}1`;
    }
    if (homeId == 1) {
      router.push(`/student?courseId=${courseId}&chapterId=${redirectValue}`);
    } else if (homeId == 2) {
      router.push(
        `/student/progresschapter?courseid=${courseId}&chapterid=${chapterId}`
      );
    } else if (homeId == 3) {
      router.push(
        `/student/resourcelist?courseid=${courseId}&chapterid=${chapterId}&sectionid=${sectionId}&topicid=${topicId}&topicname=${Topicparam}&home=${homeId}&resourceValue=${resourceValue}&pagestatus=${pageStatus}&chaptername=${chapterNameParam}&subjectname=${Subjectparam}&schoolid=${schoolId}`
      );
    } else {
      router.push(
        `/student/progresschapter?courseid=${courseId}&chapterid=${chapterId}&tab=performance`
      );
    }
  };

  const handleReportClick = () => {
    const currentQuestion = questions[currentQuestionIndex];
    setReportedQuestionId(currentQuestion.questionId);
    setShowReportPopup(true); // Open modal
    // Report
  };

  // if (questions.length < 1 || !localStorage.getItem(`quizResponses_${quizKey}`)) {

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

  //   return <Loader />;
  // }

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
  const questionId = questions[currentQuestionIndex]?.question_id;
  const timeTaken = Math.max(Math.floor((Date.now() - questionStartTime) / 1000), 1);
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
    // setCurrentQuestion({
    //   ...currentQuestion,
    //   ...review,
    //   status: "answered",
    //   option: selectedOptionIndex,
    // });
    
    setCurrentQuestion(prev => ({
      ...prev, // Keep original question structure
      status: "answered",
      option: selectedOptionIndex,
      is_correct: review?.is_correct,
      correct_answer: review?.correct_answer,
      correct_solution: review?.correct_solution,
      is_correct_option: review?.correct_answer, // Use correct_answer as the correct option index
    }));
    
    // Update the questions array with the answered question
    setQuestion(prev => {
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
      
      // Set other popup data (you might want to get these from API or set defaults)
      setTitle("Revision Test Completed!");
      setPopupCoin(calculateCoins(finalResults.percentage)); // Calculate coins based on performance
      setTargetCoins(calculateCoins(finalResults.percentage));
      
      console.log("Final results received:", finalResults);
    }
  } catch (error) {
    toast.error("Failed to submit answer");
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

const calculateCoins = (percentage) => {
  // Calculate coins based on performance
  if (percentage >= 90) return 50;
  if (percentage >= 80) return 40;
  if (percentage >= 70) return 30;
  if (percentage >= 60) return 20;
  if (percentage >= 50) return 10;
  return 5; // Participation coins
};

const handleQuizCompletion = async () => {
  setIsLoader(true);
  try {
    console.log("Calling rfeedback API for rev_id:", revId);
    
    const response = await axiosInstance.get(`studentapis/rfeedback?rev_id=${revId}`);
    
    if (response?.data?.status?.toLowerCase() === "success") {
      const feedback = response.data.data;
      setRFeedbackData(feedback);
      
      console.log("Quiz feedback received:", feedback);
      
      // Set popup data for results
      setTitle(feedback.title || "Quiz Completed!");
      setPopupCoin(feedback.coins_earned || 0);
      setPopupAccuracy(feedback.accuracy || 0);
      setPopupCorrect(feedback.correct_answers || 0);
      setPopupTotal(feedback.total_questions || totalQuestions);
      setPopupTime(feedback.time_spent || "0 min");
      setTargetCoins(feedback.coins_earned || 0);
      
      // Show result popup
      // setShowResultPopup(true);
      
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
console.log("11currentQuestion", currentQuestion);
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
                <span>{popupType}</span>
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
  {/* <div>
   {Array.from({ length: totalQuestions }, (_, index) => {
  const questionObj = questions[index];
  const questionId = questionObj?.question_id;
  const isSubmitted = submittedIds.includes(questionId);
  const isCurrent = index === currentQuestionIndex;
  const submittedQuestionId = submittedIds[index]; // <-- Get questionId from submittedIds array
console.log("submittedIds",submittedQuestionId);
console.log("isCurrent",isCurrent);
const isDisabled = index > questionNumber - 1;
console.log("isDisabled",questionNumber - 1);
  return (
    <button
      key={index}
      className={`nav-btn ${index === currentQuestionIndex ? "active" : ""} ${!isDisabled ? "orange" : ""}`}
      disabled={isDisabled}
      style={
        isDisabled
          ? {
            //   opacity: 0.5,
              cursor: "not-allowed",
            }
          : {}
      }
onClick={async () => {
//   if (index === currentQuestionIndex) return;
  const questionObj = questions[index];
  const questionId = questionObj?.question_id;
  
  const submittedQuestionId = submittedIds[index];
  console.log("submittedQuestionIdsubmittedQuestionId", submittedQuestionId);
  if (submittedQuestionId) {
    try {
      const reviewRes = await axiosInstance.get(
        `studentapis/r-review?rev_id=${revId}&question_id=${submittedQuestionId}`
      );
      const questionData = reviewRes?.data?.data;
      setCurrentQuestion(questionData);
      setSelectedOptionIndex(questionData.option ?? null);
      setCurrentQuestionIndex(index);
      setReviewMode(true);
    } catch (err) {
        console.log(err);
      toast.error("Review fetch failed");
    }
  } else {
    setCurrentQuestion(questionObj);
    setSelectedOptionIndex(null);
    setCurrentQuestionIndex(index);
    setReviewMode(false);
  }
}}
    >
      {index + 1}
    </button>
  );
})}
  </div> */}
  <div>
  {Array.from({ length: totalQuestions }, (_, index) => {
    const questionObj = questions[index];
    const questionId = questionObj?.question_id;
    const submittedQuestionId = submittedIds[index];
    const isCurrent = index === currentQuestionIndex;
    const isSubmitted = submittedQuestionId !== undefined; // Check if question is submitted
    const isAccessible = isSubmitted || index <= questionNumber - 1; // Allow access to submitted questions OR current accessible questions
    
    console.log("Question", index + 1, "- Submitted:", isSubmitted, "- Accessible:", isAccessible);
    
    return (
      <button
        key={index}
        className={`nav-btn ${isCurrent ? "active" : ""} ${isSubmitted || isAccessible? "orange" : ""}`}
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
          if (index === currentQuestionIndex) return; // Don't do anything if clicking current question
          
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
{currentQuestion &&(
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
                            width={200}
                            height={200}
                            style={{ marginTop: "20px" }}
                            alt="Question Image"
                          />
                        ) : null}
                      </React.Fragment>
                    )
                  )}
                </div>
              </>
              {/* <div className="options">
                {currentQuestion?.options?.map(
                  (option, index) => (
                    <div
                      key={index}
                      className={`option-card ${selectedOptionIndex === index ? "selected" : ""}`}
                      onClick={() => {
                        const value = selectedOptionIndex == index ? -1 : index;
                        handleCheckBox(value);
                        setSelectedOptionIndex(value);
                        }}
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
                                width={200}
                                height={200}
                                alt="Option Image"
                              />
                            ) : null}
                          </div>
                        ))}
                      </>
                    </div>
                  )
                )}
              </div> */}
              {/* <div className="options">
  {currentQuestion?.options?.map((option, index) => {
    let labelClass = "";
    let labelWrongClass = "";

   // Use review API fields if present
    if (currentQuestion.status === "answered") {
      // Highlight user's selected option
      if (currentQuestion.option === index) {
        if (currentQuestion.is_correct) {
          labelClass = "green-card correctanswer";
        } else {
          labelWrongClass = "red-card";
        }
      }
      // Highlight correct option if user was wrong
      if (!currentQuestion.is_correct && currentQuestion.is_correct_option === index) {
        labelClass = "green-card";
      }
    }

    const optionClass =
      labelClass || labelWrongClass
        ? `option-card ${labelWrongClass} ${labelClass}`
        : `option-card ${selectedOptionIndex === index ? "selected" : ""}`;
const hasReviewHighlight = labelClass || labelWrongClass;
    return (
      <div
        key={index}
        className={`${optionClass}`}
        style={
          hasReviewHighlight
            ? { pointerEvents: "none" }
            : {}
        }
       onClick={
          hasReviewHighlight
            ? undefined
            : () => {
                const value = selectedOptionIndex == index ? -1 : index;
                handleCheckBox(value);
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
                      __html: DOMPurify.sanitize(optionchild.content),
                    }}
                  ></span>
                )
              ) : optionchild.type === "image" && optionchild.content ? (
                <Image
                  src={optionchild.content}
                  width={200}
                  height={200}
                  alt="Option Image"
                />
              ) : null}
            </div>
          ))}
        </>
      </div>
    );
  })}
</div> */}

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
      : `option-card ${selectedOptionIndex === index ? "selected" : ""}`;

    return (
      <div
        key={index}
        className={optionClass}
        style={hasReviewHighlight ? { pointerEvents: "none", cursor: "not-allowed" } : {}}
        onClick={hasReviewHighlight
            ? undefined
            : () => {
                const value = selectedOptionIndex === index ? -1 : index;
                handleCheckBox(value);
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
                      __html: DOMPurify.sanitize(optionchild.content),
                    }}
                  ></span>
                )
              ) : optionchild.type === "image" && optionchild.content ? (
                <Image
                  src={optionchild.content}
                  width={200}
                  height={200}
                  alt="Option Image"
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

            {/* <div className="button-section">
              <button
                className="prev-btn"
                onClick={() => {
                  handlePreviousQuestion();
                  handleCheckBox(-1, "skip");
                }}
                disabled={currentQuestionIndex === 0}
              >
                Previous Question
              </button>
              <button
                className={
  selectedOptionIndex !== null && selectedOptionIndex > -1
    ? "selected-btn"
    : "next-btn"
}
style={
    selectedOptionIndex === null || selectedOptionIndex === -1
      ? {
          opacity: 0.5,
          cursor: "not-allowed",
        //   background: "#e0e0e0",
        //   color: "#888",
        //   border: "1px solid #ccc",
        }
      : {}
  }
                onClick={() => {
                  handleCheckBox(-1, "skip");
                  handleNextQuestion();
                }}
                disabled={selectedOptionIndex === null || selectedOptionIndex === -1}
              >
                
                {currentQuestionIndex === questions.length - 1
                  ? "Submit Quiz"
                  : "Next Question"}
              </button>
            </div> */}

            {/* <div className="button-section">
  <button
    className="prev-btn"
    // onClick={handlePreviousQuestion}
    onClick={async () => {
  if (currentQuestionIndex > 0) {
    const prevIndex = currentQuestionIndex - 1;
    const prevQuestionObj = questions[prevIndex];
    const prevQuestionId = prevQuestionObj?.question_id;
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
        console.log(err);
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
      style={
        selectedOptionIndex === null || selectedOptionIndex === -1
          ? { opacity: 0.5, cursor: "not-allowed" }
          : {}
      }
      onClick={handleSubmitAnswer}
      disabled={selectedOptionIndex === null || selectedOptionIndex === -1}
    >
      {currentQuestionIndex === questions.length - 1
        ? "Submit Quiz"
        : "Next Question"}
    </button>
  ) : (
    <button
      className="next-btn"
      onClick={() => {
        setShowReview(false);
        handleNextQuestion();
      }}
    >
      {currentQuestionIndex === questions.length - 1
        ? "Finish"
        : "Next Question"}
    </button>
  )}
</div> */}

<div style={{
  padding: "20px",
 backgroundColor: currentQuestion?.status === "answered" 
    ? (currentQuestion?.is_correct === true ? "#C5ECD5" : "#FFB8AA") 
    : "transparent",  borderRadius: "8px"
}}>
   {currentQuestion?.status == "answered" &&( currentQuestion?.is_correct == true ? (<div style={{ display:'flex', gap:'10px' , flexDirection:'row' , color:'#24AD60'}}> <Image src={revisionsuccess} alt="Coin Icon" width={20} height={20} /> You solved this correctly! Good luck for the next one.  </div>):(<div style={{ display:'flex', gap:'10px' , flexDirection:'row' , color:'#E95436'}}> <Image src={revisionwrong} alt="Coin Icon" width={20} height={20} /> Oh don’t worry!  We are sure you’ll do next one right.  </div>)
   )}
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
      style={
        selectedOptionIndex === null || selectedOptionIndex === -1
          ? { opacity: 0.5, cursor: "not-allowed" }
          : {}
      }
      // onClick={currentQuestion?.status == "answered" ?handleNextQuestion : handleSubmitAnswer}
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
      disabled={selectedOptionIndex === null || selectedOptionIndex === -1}
    >
      {/* {currentQuestionIndex === questions.length - 1
        ? "Submit Quiz"
        : "Next Question11"} */}
        
        {currentQuestion?.status == "answered"
        ? (currentQuestionIndex == questions.length - 1 ? "Finish" : "Next Question")
        : (currentQuestionIndex == questions.length - 1 ? "Next Question" : "Submit")
      }
    </button>
  ) : (
    <button
      className="next-btn"
  //     onClick={() => {
  //   setShowReview(false);
  //   if (currentQuestionIndex === questions.length - 1) {
  //     // Handle quiz completion
  //     handleSubmitAnswer();
  //   } else {
  //     handleNextQuestion();
  //   }
  // }}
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
          {showSubmitPopup && (
            <div className="popup-overlay">
              <div className="quiz-popup-box">
                <h3>Submit Quiz?</h3>
                <p>Are you sure you want to submit this quiz?</p>

                {responsesCheck && (
                  <div className="quiz-popup-red">
                    <p style={{ margin: "0px" }}>Attention!</p>
                    <p style={{ margin: "0px" }}>
                      Any unanswered questions will be scored as zero.
                    </p>
                  </div>
                )}
                <div className="quiz-popup-btn">
                  <button
                    onClick={() => setShowSubmitPopup(false)}
                    className="cancel-btn"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleSaveQuiz(true)}
                    className="yes-btn"
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          )}
          {showSavePopup && (
            <div className="popup-overlay">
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
                    onClick={() => handleSaveQuiz(false)}
                    className="yes-btn"
                  >
                    Yes
                  </button>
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

<FlashcardsubmitTest
  isOpen={showFlashcard} 
  onClose={() => setShowFlashcard(false)} 
  rFeedbackData={rFeedbackData} 
  revId={revId}
  sectionId="30"
  setIsLoader={setIsLoader}
  
/>
          {showResultPopup && (
            <div className="popup-overlay">
              <div
                className="quiz-popup-box"
                style={{ width: "450px", maxHeight: "95vh" }}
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
                      +{popupCoin}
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
            </div>
          )}

          {isPopupOpenFeedback && (
            <div className="modal-overlay">
              <div
                className="progress-modal-content"
                onClick={(e) => e.stopPropagation()}
              >
                <h2>{popupTitle}</h2>
                <div className="button-icon">
                  <Image
                    src={
                      feedbackData?.icon_tag == "developing"
                        ? feedback2
                        : feedbackData?.icon_tag == "proficient"
                        ? feedback3
                        : feedbackData?.icon_tag == "beginner"
                        ? feedback1
                        : feedbackData?.icon_tag == "master"
                        ? feedback4
                        : feedback1 // Default fallback
                    }
                    alt="Boost Icon"
                    width={180}
                    height={180}
                  />
                </div>
                <div className="progressPopupContent">
                  <h3>
                    <Typewriter
                      onInit={(typewriter) => {
                        typewriter
                          .typeString(feedbackData.feedback_msg)
                          .start();
                      }}
                      options={{
                        cursor: "",
                        delay: 10,
                        loop: false,
                        autoStart: false,
                      }}
                    />
                  </h3>
                  <div className="progressConceptList">
                    {feedbackData?.lu_list?.length > 0 ? (
                      <>
                        <div className="progressConceptBox">
                          <Image
                            src={ProgressConcept}
                            alt="Boost Icon"
                            width={30}
                            height={30}
                          />
                          <p>
                            <Typewriter
                              onInit={(typewriter) => {
                                typewriter
                                  .typeString("Concepts that need practice:")
                                  .start();
                              }}
                              options={{
                                cursor: "",
                                delay: 10,
                                loop: false,
                                autoStart: false,
                              }}
                            />
                          </p>
                        </div>

                        {feedbackData?.lu_list?.map((item, index) => (
                          <p key={index}>
                            <Typewriter
                              onInit={(typewriter) => {
                                typewriter.typeString(item.lu_name).start();
                              }}
                              options={{
                                cursor: "",
                                delay: 10,
                                loop: false,
                                autoStart: false,
                              }}
                            />
                          </p>
                        ))}
                      </>
                    ) : null}
                  </div>
                </div>
                <div className="quiz-popup-btn">
                  <button className="cancel-btn" onClick={handleGoHome}>
                    Go to journey
                  </button>
                  <button className="yes-btn" onClick={handlereview}>
                    Review my attempt
                  </button>
                </div>
              </div>
            </div>
          )}

          {isPopupOpenFeedbackClt && (
            <div className="modal-overlay">
              <div
                className="progress-modal-content-progressbar"
                onClick={(e) => e.stopPropagation()}
                style={{ padding: "0px" }}
              >
                <div className="progress-modal-progressbar">
                  <h2 style={{ padding: "20px", marginBottom: "10px" }}>
                    {popupTitle}
                  </h2>

                  <div style={{ position: "relative", top: "10px" }}>
                    {validSequenceClt.length > 0 ? (
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          width: `${progressClt}%`,
                          transition: "width 0.3s ease-in-out",
                          position: "relative",
                          top: "20px",
                          zIndex: "10",
                          minHeight: "30px",
                        }}
                      >
                        {validSequenceClt.map((num, i) => (
                          <div
                            key={i}
                            style={{
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              flex: 1,
                            }}
                          >
                            <Image
                              src={imageMap[num]}
                              alt="progress stage"
                              width={35}
                              height={35}
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div style={{ minHeight: "35px" }}></div>
                    )}

                    <div className="progress-flowerbar-background">
                      <div
                        className="progress-flowerbar-fill"
                        style={{ width: `${progressClt}%` }}
                      ></div>
                    </div>
                    <div className="std-progress-bar">
                      <div
                        className="progress-fill"
                        style={{ width: `${progressClt}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div
                  className="progressPopupContent"
                  style={{ margin: "20px" }}
                >
                  <h3>
                    <Typewriter
                      onInit={(typewriter) => {
                        typewriter
                          .typeString(feedbackData.feedback_msg)
                          .start();
                      }}
                      options={{
                        cursor: "",
                        delay: 10,
                        loop: false,
                        autoStart: false,
                      }}
                    />
                  </h3>

                  <div className="progressConceptList">
                    {feedbackData?.lu_list?.length > 0 && (
                      <>
                        <div className="progressConceptBox">
                          <Image
                            src={ProgressConcept}
                            alt="Boost Icon"
                            width={20}
                            height={20}
                          />
                          <p>
                            <Typewriter
                              onInit={(typewriter) => {
                                typewriter
                                  .typeString("Concepts that need practice:")
                                  .start();
                              }}
                              options={{
                                cursor: "",
                                delay: 10,
                                loop: false,
                                autoStart: false,
                              }}
                            />
                          </p>
                        </div>
                        {feedbackData?.lu_list?.map((item, index) => (
                          <div
                            className="dfjs"
                            key={index}
                            style={{ gap: "10px" }}
                          >
                            <div className="progress-icon">
                              <Image
                                src={
                                  item.lu_status === "developing"
                                    ? DevelopingIcon
                                    : item.lu_status === "proficient"
                                    ? ProficientIcon
                                    : item.lu_status === "beginner"
                                    ? BeginnerIcon
                                    : item.lu_status === "master"
                                    ? MasterIcon
                                    : BeginnerIcon // Default fallback
                                }
                                alt="Progress Icon"
                              />
                            </div>

                            <p>
                              <Typewriter
                                onInit={(typewriter) => {
                                  typewriter.typeString(item.lu_name).start();
                                }}
                                options={{
                                  cursor: "",
                                  delay: 10,
                                  loop: false,
                                  autoStart: false,
                                }}
                              />
                            </p>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                  <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <button
                      className="gotojournybooster"
                      onClick={handlegotojournybooster}
                    >
                      View Progress
                    </button>
                  </div>
                </div>

                <div className="quiz-popup-btn" style={{ margin: "20px" }}>
                  <button className="cancel-btn" onClick={handleGoHome}>
                    Go to journey
                  </button>
                  <button className="yes-btn" onClick={handlereview}>
                    Review my attempt
                  </button>
                </div>
              </div>
            </div>
          )}

          {quizErrorPopup.show && (
            <div className="popup-overlay">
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
            </div>
          )}
          {showReportPopup && (
            <div className="popup-overlay">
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
            </div>
          )}

          {isBoosterPopupOpen && (
            <div className="popup-overlay">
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
          {isLoader ? <Loader /> : ""}
        </div>
      </MathJaxContext>
    </div>
  );
};
export default Quiz;
