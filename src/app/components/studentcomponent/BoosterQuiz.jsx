"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { FiArrowLeft } from "react-icons/fi";
import axiosInstance from "../../auth";
import { MathJax, MathJaxContext } from "better-react-mathjax";
import DOMPurify from "dompurify";
import ProgressTree from "../../../../public/images/studentimg/ProgressNewTree.svg";
import opacitytree1 from "../../../../public/images/studentimg/opacitytree1.svg";
import opacitytree2 from "../../../../public/images/studentimg/opacitytree2.svg";
import opacitytree3 from "../../../../public/images/studentimg/opacitytree3.svg";
import { useRouter } from "next/navigation";
import Paapopup from "../../../../public/images/studentimg/Paapopup.png";
import greenflag from "../../../../public/images/studentimg/greenflag.svg";
import ProgressNewPlant from "../../../../public/images/studentimg/ProgressNewPlant.svg";
import ProgressFruitTree from "../../../../public/images/studentimg/ProgressFruitTree.svg";
import ProgressHalfPlant from "../../../../public/images/studentimg/ProgressHalfPlant.svg";
import LoaderPaa from "../../components/studentcomponent/LoaderPaa";
import BoosterFlag from "../../../../public/images/studentimg/BoosterFlag.svg";
import boosternoquestion from "../../../../public/images/studentimg/boosternoquestion.svg";
import v2Noboost from "../../../../public/images/studentimg/v2Noboost.svg";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ReadingWomen from "../../../../public/images/studentimg/readingWomen.svg";
import Boostermingcute from "../../../../public/images/studentimg/boostermingcute.svg";
import SaplingPopup from "../../../../public/images/studentimg/SaplingPopup.svg";
import PlantPopup from "../../../../public/images/studentimg/PlantPopup.svg";
import TreePopup from "../../../../public/images/studentimg/TreePopup.svg";
import MasterPopup from "../../../../public/images/studentimg/MasterPopup.svg";
import ErrorPopup from "../../components/studentcomponent/modal/ErrorPopup";
import { reportIssueApi } from "../../components/studentcomponent/studentapi/reportIssueApi";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import coin from "../../../../public/images/studentimg/Coin.svg";
import { createPortal } from "react-dom";
const BoosterQuiz = ({
  homeId,
  startpaaValue,
  resourceValue,
  pageStatus,
  luId,
}) => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_LEAP_API_URL;
  const router = useRouter();
  const [readingWomenpopup, setReadingWomenpopup] = useState(false);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [showSubmitPopup, setShowSubmitPopup] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [testResponse, setTestResponse] = useState({}); // Store questionid: answer pair
  const [boosterModule, setBoosterModule] = useState(null);
  const [isLoader, setIsloader] = useState(false);
  const [paaData, setPaaData] = useState([]);
  const [progressPercentage, setProgressPercentage] = useState(0);
  const [progressLevel, setProgressLevel] = useState(0);
  const [showReportPopup, setShowReportPopup] = useState(false);
  const [isPopupOpenFeedback, setIsPopupOpenFeedback] = useState(false);
  const [isBeginnerpopup, setIsBeginnerpopup] = useState(false);
  const [showNextQuestion, setShowNextQuestion] = useState(false);
  const [studentData, setStudentData] = useState([]);
  const [textareaValue, setTextareaValue] = useState("");
  const [reportedQuestionId, setReportedQuestionId] = useState(0);
  const [popupMsg, setPopupMsg] = useState("");
  const [topicAfterValue, setTopicAfterValue] = useState(0);
  const [checkboxValues, setCheckboxValues] = useState({
    typo_in_question: false,
    wrong_answer: false,
    image_not_visible: false,
    mistake_in_solution: false,
    technical_issue: false,
  });
  const [quizErrorPopup, setQuizErrorPopup] = useState({
    show: false,
    message: "",
  });
  const [showCorrect, setShowCorrect] = useState(false);
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoaderApi, setIsLoaderApi] = useState(false);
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
        reviewChapterName: "001",
        reviewTopicName: "001",
        reviewSubjectName: "001",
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
    const storedPaa = localStorage.getItem("paa");
    if (storedPaa) {
      try {
        const parsedPaa = JSON.parse(storedPaa);
        if (parsedPaa?.status?.toLowerCase() == "success") {
          setPaaData(parsedPaa);
          const progress =
            (parsedPaa?.data?.topic_bar?.topic_percentage / 100) * 100;

          setProgressPercentage(progress);
          setProgressLevel(parsedPaa?.data?.topic_bar?.label);
        }
      } catch (error) {
        console.error("Error parsing paa:", error);
      }
    }
  }, []);

  const questions = paaData?.data?.booster_module?.map((item) => ({
    questionid: item.question_id, // Keep question_id as questionid
    question: item.question, // Retain HTML tags
    options: Object.values(item.options), // Convert options object to array
    is_latex: item.is_latex,
    lu_name: item.name,
    ...(API_BASE_URL &&
      API_BASE_URL.includes("demo") && { correct_answer: item.correct_answer }),
  }));

  const handleOptionSelect = (index) => {
    setSelectedOptionIndex(index);
    setTestResponse((prev) => ({
      ...prev,
      [questions[currentQuestionIndex]?.questionid]: index, // Storing 1-based index
    }));
  };
  const handleNextQuestion = () => {
    setSelectedOptionIndex(null);
    setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
  };

  const handleTextareaChange = (e) => {
    setTextareaValue(e.target.value);
  };

  const handleSubmitQuiz = async () => {
    setShowCorrect(false);
    const finalData = {
      section_id: paaData?.data?.section_id,
      course_id: paaData?.data?.course_id,
      chapter_id: paaData?.data?.chapter_id,
      topic_id: paaData?.data?.topic_id,
      booster_key: paaData?.data?.booster_key,
      global_key: paaData?.data?.global_key,
      test_response: testResponse,
      lu_ids: paaData?.data?.lu_list,
      version: paaData?.data?.version,
    };

    try {
      setIsloader(true);
      const response = await axiosInstance.post(
        "/test_generator/submit_booster",
        finalData
      );
      if (response?.data?.status?.toLowerCase() == "success") {

        if (response?.data?.data?.show_first_time_topic_coin == true) {
          localStorage.setItem("show_first_time_topic_coin", JSON.stringify(response?.data?.data?.show_first_time_topic_coin));
        }
        if (response?.data?.data?.booster_module.length > 0) {
          setBoosterModule(response?.data?.data?.booster_module);
        }
        setTopicAfterValue(response?.data?.data?.topic_after);
        if (
          (response?.data?.data?.step == 1 ||
            response?.data?.data?.step == 3) &&
          response?.data?.data?.booster_module?.length > 0 &&
          response?.data?.data?.submit == false
        ) {
          if (response?.data?.data?.step == 3) {
            const msg3 = [
              "Great! You've got the hang of the basics. Let's try the main concept again.",
              "Awesome! You've built a strong base. Now it's time to take on the main challenge.",
              "Amazing! You've connected the dots. Now, let's see how you tackle the main concept.",
            ];
            const randomMsg3 = msg3[Math.floor(Math.random() * msg3.length)];
            setPopupMsg(randomMsg3);
          } else {
            const msg1 = [
              "Hey! This concept needs a quick power-up. Let's revisit a few basics before we bounce back!",
              "Hey! Time for a quick refresher. Let's unlock the basics and get back on track!",
              "Hold on! This part needs a little warm-up. Let's go back a bit to leap forward!",
            ];
            const randomMsg1 = msg1[Math.floor(Math.random() * msg1.length)];
            setPopupMsg(randomMsg1);
          }
          setShowSubmitPopup(false);
          if (response.data.data.submit == true) {
            setShowNextQuestion(true);
          } else {
            setShowNextQuestion(false);
          }
          setReadingWomenpopup(true);
        } else if (
          response.data.data.topic_before == 0 &&
          response.data.data.topic_after == 1
        ) {
          setShowSubmitPopup(false);
          if (response.data.data.submit == true) {
            setShowNextQuestion(true);
          } else {
            setShowNextQuestion(false);
          }
          setIsPopupOpenFeedback(true);
        } else if (
          response.data.data.topic_before == 1 &&
          response.data.data.topic_after == 2
        ) {
          const url = `/student/advancepaa?id=1&home=${homeId}&start=${startpaaValue}&resourceValue=${resourceValue}&pagestatus=${pageStatus}${luId ? `&lu_id=${luId}` : ""
            }`;
          router.push(url);
        } else if (
          response.data.data.topic_before == 0 &&
          response.data.data.topic_after == 2
        ) {
          const url = `/student/advancepaa?id=2&home=${homeId}&start=${startpaaValue}&resourceValue=${resourceValue}&pagestatus=${pageStatus}${luId ? `&lu_id=${luId}` : ""
            }`;
          router.push(url);
        } else if (
          (response.data.data.topic_before == 2 &&
            response.data.data.topic_after == 3) ||
          response.data.data.topic_after == 3
        ) {
          const url = `/student/advancepaa?id=3&home=${homeId}&start=${startpaaValue}&resourceValue=${resourceValue}&pagestatus=${pageStatus}${luId ? `&lu_id=${luId}` : ""
            }`;
          router.push(url);
        } else if (response?.data?.data?.boost_flag == true) {
          setShowSubmitPopup(false);
          if (response.data.data.submit == true) {
            setShowNextQuestion(true);
          } else {
            setShowNextQuestion(false);
          }
          setIsBeginnerpopup(true);
        } else if (response.data.data.submit == true) {
          const url = `/student/boosterreview?booster_key=${paaData?.data?.booster_key
            }&chapterid=${paaData?.data?.chapter_id}&sectionid=${paaData?.data?.section_id
            }&courseid=${paaData?.data?.course_id}&topicid=${paaData?.data?.topic_id
            }&version=${paaData?.data?.version
            }&home=${homeId}&only_topic=1&start=${startpaaValue}&resourceValue=${resourceValue}&pagestatus=${pageStatus}${luId ? `&lu_id=${luId}` : ""
            }`;
          router.push(url);
        } else if (response.data.data.submit == false) {
          setShowSubmitPopup(false);
          setCurrentQuestionIndex(0);
          setSelectedOptionIndex(null);
          setTestResponse({});
          // Reset the questions from booster_module
          if (paaData?.data?.booster_module) {
            setPaaData((prev) => ({
              ...prev,
              data: {
                ...prev.data,
                booster_module: response.data.data.booster_module, // Keep the booster questions
              },
            }));
          }
          // Update local storage to refresh the quiz state
          localStorage.setItem("paa", JSON.stringify(paaData));
        }
      }
    } catch (error) {
      showApiError(`/test_generator/submit_booster`, error, {
        finalData,
      });
      console.error("Error submitting:", error.response?.data || error.message);
    } finally {
      setIsloader(false);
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

  const handleContinue = () => {
    setIsPopupOpenFeedback(false);
    setIsBeginnerpopup(false);
    setReadingWomenpopup(false);
    if (showNextQuestion == true) {
      const url = `/student/boosterreview?booster_key=${paaData?.data?.booster_key
        }&chapterid=${paaData?.data?.chapter_id}&sectionid=${paaData?.data?.section_id
        }&courseid=${paaData?.data?.course_id}&topicid=${paaData?.data?.topic_id
        }&version=${paaData?.data?.version
        }&home=${homeId}&only_topic=1&start=${startpaaValue}&resourceValue=${resourceValue}&pagestatus=${pageStatus}${luId ? `&lu_id=${luId}` : ""
        }`;
      router.push(url);
    } else {
      setCurrentQuestionIndex(0);
      setSelectedOptionIndex(null);
      setTestResponse({});
      // Reset the questions from booster_module
      if (paaData?.data?.booster_module) {
        setPaaData((prev) => ({
          ...prev,
          data: {
            ...prev.data,
            booster_module: boosterModule, // Keep the booster questions
          },
        }));
      }
      // Update local storage to refresh the quiz state
      localStorage.setItem("paa", JSON.stringify(paaData));
    }
  };

  const handleCheckboxChange = (key) => {
    setCheckboxValues((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleQuitReview = () => {
    setIsloader(true);
    const url = `/student/booster?home=${homeId}&resourceValue=${resourceValue}&pagestatus=${pageStatus}${luId ? `&lu_id=${luId}` : ""
      }`;
    router.push(url);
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

  const handleReportClick = () => {
    setTextareaValue("");
    const currentQuestion = questions[currentQuestionIndex];
    setReportedQuestionId(currentQuestion.questionid);
    setShowReportPopup(true); // Open modal
    // Report
  };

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
    formData.append("chapter", paaData?.data?.chapter_name || "");
    formData.append("topic", paaData?.data?.topic_name || "");
    formData.append("activities", "Booster" || "");
    formData.append("subject", questionValue || "");
    formData.append("status", "Open");
    formData.append("priority", "");
    formData.append("interface", "Student Application");
    formData.append("issue_type", "Content");
    formData.append("name", studentData?.first_name + studentData?.last_name);
    formData.append("description", description || "");
    formData.append("subjects", paaData?.data?.subject_name || "");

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

  const handleJourney = () => {
    setIsloader(true);
    if (homeId == 1) {
      router.push(
        `/student?chapterId=${paaData?.data?.topic_id}0&courseId=${paaData?.data?.course_id}`
      );
    } else if (homeId == 2) {
      router.push(
        `/student/progresschapter?chapterid=${paaData?.data?.chapter_id}&courseid=${paaData?.data?.course_id}`
      );
    } else {
      router.push(`/student/`);
    }
  };

  return (
    <div id="mathjax-options-wrapper">
      <MathJaxContext config={mathJaxConfig}>
        <div
          className={
            paaData?.data?.version == 2
              ? "v2-booster-container"
              : "booster-container"
          }
        >
          <div className="dfjs">
            <div className="progressheader">
              <span
                onClick={() => setShowSubmitPopup(true)}
                style={{ display: "flex" }}
              >
                <FiArrowLeft
                  className={
                    paaData?.data?.version == 2
                      ? "v2-booster-backicon"
                      : "booster-backicon"
                  }
                />
              </span>
              <h2>Booster</h2>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
              <span
                className={
                  paaData?.data?.version == 2
                    ? "v2-boosterReport"
                    : "boosterReport"
                }
                onClick={() => {
                  handleReportClick();
                  setShowReportPopup(true);
                }}
              >
                <Image
                  src={paaData?.data?.version == 2 ? greenflag : BoosterFlag}
                  alt="Booster Flag"
                  width={20}
                  height={20}
                />
                Report
              </span>

              {API_BASE_URL && API_BASE_URL.includes("demo") && (
                <>
                  <span
                    style={{
                      cursor: "pointer",
                      marginLeft: "5px",
                      color:
                        paaData?.data?.version == 2 ? "#24ad60" : "#3EA8FF",
                    }}
                    onClick={() => setShowCorrect((prev) => !prev)}
                  >
                    {showCorrect ? <FaEye /> : <FaEyeSlash />}
                  </span>

                  {showCorrect && (
                    <div
                      className="correct-answer-box"
                      style={{
                        color: "#2FAB79",
                        fontWeight: "bold",
                        fontSize: "14px",
                        textAlign: "center",
                        padding: "5px",
                        border: "1px solid #00A763",
                        borderRadius: "5px",
                      }}
                    >
                      {questions[currentQuestionIndex]?.correct_answer !==
                        undefined
                        ? String.fromCharCode(
                          65 + questions[currentQuestionIndex]?.correct_answer
                        )
                        : "N/A"}
                    </div>
                  )}
                </>
              )}
            </div>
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
                    {paaData?.data?.topic_name}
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

          {questions && questions?.length > 0 ? (
            <div className="question-section">
              <div className="question-box">
                <>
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
                      className="boosterQuestion"
                      style={{ marginBottom: "30px" }}
                    >
                      {questions[currentQuestionIndex]?.question?.map(
                        (qItem, index) => (
                          <React.Fragment key={index}>
                            {qItem.type === "text" ? (
                              questions[currentQuestionIndex].is_latex ? (
                                <MathJax
                                  dangerouslySetInnerHTML={{
                                    __html: qItem.content,
                                  }}
                                ></MathJax>
                              ) : (
                                <p
                                  // className="boosterQuestion"
                                  dangerouslySetInnerHTML={{
                                    __html: DOMPurify.sanitize(qItem.content),
                                  }}
                                ></p>
                              )
                            ) : qItem.type === "image" && qItem.content ? (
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
                    </div>
                  </div>
                </>
                <div className="options">
                  {questions[currentQuestionIndex]?.options?.map(
                    (option, index) => (
                      <div
                        key={index}
                        className={`option-card ${selectedOptionIndex === index ? "selected" : ""
                          }`}
                        onClick={() => handleOptionSelect(index)}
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
                    )
                  )}
                </div>
              </div>

              <div className="button-section" style={{ marginTop: "40px" }}>
                <div></div>
                <button
                  className={
                    paaData?.data?.version == 2 ? "v2-btn-rgt" : "btn-rgt"
                  }
                  onClick={() =>
                    currentQuestionIndex < questions?.length - 1
                      ? handleNextQuestion()
                      : handleSubmitQuiz()
                  }
                  disabled={selectedOptionIndex === null}
                  style={{
                    opacity: selectedOptionIndex === null ? "40%" : "100%",
                  }}
                >
                  Next
                </button>
              </div>
            </div>
          ) : (
            <>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                {/* v2Noboost */}
                <Image
                  src={
                    paaData?.data?.version == 2 ? v2Noboost : boosternoquestion
                  }
                  alt="Issue"
                  width={350}
                  height={350}
                />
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
              <div className="button-section" style={{ marginTop: "60px" }}>
                <div></div>
                <button
                  className={
                    paaData?.data?.version == 2 ? "v2-btn-rgt" : "btn-rgt"
                  }
                  onClick={() => handleJourney()}
                >
                  Go to Journey
                </button>
              </div>
            </>
          )}
          {showSubmitPopup && (
            <div className="popup-overlay">
              <div className="quiz-popup-box">
                <h3>Quit Quiz?</h3>
                <p>Are you sure you want to quit?</p>
                <p>Your quiz progress won’t be saved.</p>
                <div className="quiz-popup-btn" style={{ gap: "15px" }}>
                  <button
                    className={
                      paaData?.data?.version == 2 ? "v2-btn-lft" : "btn-lft"
                    }
                    style={{ width: "170px" }}
                    onClick={() => setShowSubmitPopup(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className={
                      paaData?.data?.version == 2 ? "v2-btn-rgt" : "btn-rgt"
                    }
                    style={{ width: "170px" }}
                    onClick={handleQuitReview}
                  >
                    Yes
                  </button>
                </div>
              </div>
            </div>
          )}

          {isBeginnerpopup && (
            createPortal(<div className="popup-overlay" style={{ zIndex: 10000 }}>
              <div
                className="quiz-popup-box"
                style={{ width: "450px", minHeight: "350px" }}
              >
                <h3 style={{ color: "#3EA8FF" }}>
                  Yay! You have aced the concept
                </h3>
                <p
                  style={{
                    fontSize: "18px",
                    fontWeight: "700",
                    width: "80%",
                    margin: "0 auto",
                    marginTop: "20px",
                    color: "#666666",
                  }}
                >
                  {questions[currentQuestionIndex]?.lu_name}
                </p>
                <div className="button-icon" style={{ marginTop: "35px" }}>
                  <Image
                    src={
                      topicAfterValue == 0
                        ? SaplingPopup
                        : topicAfterValue == 1
                          ? PlantPopup
                          : topicAfterValue == 2
                            ? TreePopup
                            : topicAfterValue == 3
                              ? MasterPopup
                              : SaplingPopup
                    }
                    alt="Boost Icon"
                    width={150}
                    height={130}
                  />
                </div>
                <p
                  style={{
                    color: "#535353",
                    fontSize: "20px",
                    fontWeight: 700,
                    marginTop: "10px",
                  }}
                >
                  {topicAfterValue == 0
                    ? "Beginner"
                    : topicAfterValue == 1
                      ? "Developing"
                      : topicAfterValue == 2
                        ? "Proficient"
                        : topicAfterValue == 3
                          ? "Master"
                          : "Beginner"}
                </p>

                {/* <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    marginTop: "10px",
                    gap: "4px",
                  }}
                >
                  <span
                    style={{
                      fontWeight: "bold",
                      fontSize: "18px",
                      color: "#3EA8FF",
                    }}
                  >
                    You’ve Earned
                  </span>
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "bold",
                      fontSize: "20px",
                      color: "#535353",
                    }}
                  >
                    <Image src={coin} alt="Coin" style={{ marginRight: "6px" }} /> 10 Coins
                  </span>
                </div> */}
                <p
                  style={{
                    fontSize: "18px",
                    fontWeight: "700",
                    margin: "0 auto",
                    marginTop: "10px",
                    color: "#949494",
                  }}
                >
                  It’s time to grow with the next concept!
                </p>
                <div className="quiz-popup-btn" style={{ marginTop: "30px" }}>
                  <button
                    className="btn-rgt"
                    style={{ width: "100%" }}
                    onClick={handleContinue}
                  >
                    Continue
                  </button>
                </div>
              </div>
            </div>, document.body)
          )}

          {quizErrorPopup.show && (
            createPortal(<div className="popup-overlay" style={{ zIndex: 10000 }}>
              <div className="quiz-popup-box">
                <h3>Error</h3>
                <p>{quizErrorPopup.message}</p>
                <div className="quiz-popup-btn">
                  <button
                    className="btn-rgt"
                    style={{ width: "100%" }}
                    onClick={() => {
                      handleQuitReview();
                      setQuizErrorPopup({ show: false, message: "" });
                    }}
                  >
                    Back To Booster
                  </button>
                </div>
              </div>
            </div>, document.body)
          )}

          {readingWomenpopup && (
            createPortal(<div className="popup-overlay" style={{ zIndex: 10000 }}>
              <div
                className="quiz-popup-box"
                style={{ Width: "450px", minHeight: "350px" }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    width: "100%",
                    justifyContent: "space-between",
                  }}
                >
                  <Image
                    src={Boostermingcute}
                    alt="Boost Icon"
                    width={30}
                    height={30}
                  />
                  <h3> Hey Explorer! </h3>
                  <div></div>
                </div>
                <div className="button-icon" style={{ marginTop: "20px" }}>
                  <Image
                    src={ReadingWomen}
                    alt="Boost Icon"
                    width={250}
                    height={180}
                  />
                </div>
                <p
                  style={{ fontWeight: "700", width: "70%", margin: "0 auto" }}
                >
                  {" "}
                  {popupMsg}
                </p>
                <div className="quiz-popup-btn" style={{ marginTop: "60px" }}>
                  <button
                    className="btn-rgt"
                    style={{ width: "100%" }}
                    onClick={handleContinue}
                  >
                    Continue
                  </button>
                </div>
              </div>
            </div>, document.body)
          )}
          {isPopupOpenFeedback && (
            createPortal(<div className="popup-overlay" style={{ zIndex: 10000 }}>
              <div
                className="quiz-popup-box"
                style={{ minWidth: "450px", minHeight: "350px" }}
              >
                <h3 style={{ color: "#3EA8FF" }}>
                  Yay! You have aced the concept
                </h3>
                <p
                  style={{
                    fontWeight: 700,
                    width: "80%",
                    margin: "0 auto",
                  }}
                >
                  {questions[currentQuestionIndex]?.lu_name}
                </p>
                <div className="button-icon" style={{ marginTop: "60px" }}>
                  <Image
                    src={Paapopup}
                    alt="Boost Icon"
                    width={250}
                    height={85}
                  />
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    marginTop: "22px",
                    gap: "4px",
                  }}
                >
                  <span
                    style={{
                      fontWeight: "bold",
                      fontSize: "18px",
                      color: "#3EA8FF",
                    }}
                  >
                    You’ve Earned
                  </span>
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "bold",
                      fontSize: "20px",
                      color: "#535353",
                    }}
                  >
                    <Image src={coin} alt="Coin" style={{ marginRight: "6px" }} /> 30 Coins
                  </span>
                </div>

                <div className="quiz-popup-btn" style={{ marginTop: "60px" }}>
                  <button
                    className="btn-rgt"
                    style={{ width: "100%" }}
                    onClick={handleContinue}
                  >
                    Continue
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

          {showReportPopup && (
            createPortal(<div className="popup-overlay" style={{ zIndex: 10000 }}>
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
          {/* {isLoader ? <LoaderPaa /> : ""} */}
          {isLoader ? <LoaderPaa /> : ""}
        </div>
      </MathJaxContext>
    </div>
  );
};

export default BoosterQuiz;
