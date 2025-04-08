"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import "../../../../public/style/student.css";
import { RxCross1 } from "react-icons/rx";
import { MdOutlineWatchLater } from "react-icons/md";
import QuizIcon from "../../../../public/images/studentimg/Quiz.svg";
import BeginnerIcon from "../../../../public/images/studentimg/BeginnerIcon.svg";
import axiosInstance from "../../auth";
import { useRouter, useSearchParams } from "next/navigation";
import { MathJax, MathJaxContext } from "better-react-mathjax";
import reviewmyicon from "../../../../public/images/studentimg/reviewmyicon.svg";
import DOMPurify from "dompurify";
const ReviewQuestion = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [showSubmitPopup, setShowSubmitPopup] = useState(false);
  const [showResultPopup, setShowResultPopup] = useState(false);
  const [showReportPopup, setShowReportPopup] = useState(false);
  const [showVideoPopup, setShowVideoPopup] = useState(false);
  const [showBadgePopup, setShowBadgePopup] = useState(true);
  const [responseData, setResponseData] = useState([]);
  const [chapterId, setChapterId] = useState(0);
  const [courseId, setCourseId] = useState(0);
  const [sectionId, setSectionId] = useState(0);
  const [topicId, setTopicId] = useState(0);
  const [topicName, setTopicName] = useState("");
  const [schoolId, setSchoolId] = useState(0);
  const [luIds, setLuIds] = useState("");
  const chapterIdparam = searchParams.get("chapterId");
  const courseIdparam = searchParams.get("courseId");
  const sectionIdparam = searchParams.get("sectionId");
  const topicIdparam = searchParams.get("topicId");
  const luidsparam = searchParams.get("lu_ids");
  const schoolIdparam = searchParams.get("schoolId");
  const topicNameparam = searchParams.get("topicname");
  useEffect(() => {
    // Set state based on query parameters
    schoolIdparam ? setSchoolId(schoolIdparam) : 0;
    chapterIdparam ? setChapterId(chapterIdparam) : 0;
    courseIdparam ? setCourseId(courseIdparam) : 0;
    sectionIdparam ? setSectionId(sectionIdparam) : 0;
    topicIdparam ? setTopicId(topicIdparam) : 0;
    luidsparam ? setLuIds(luidsparam) : "";
    topicNameparam ? setTopicName(topicNameparam) : "";
  }, [
    chapterIdparam,
    courseIdparam,
    sectionIdparam,
    topicIdparam,
    luidsparam,
    schoolIdparam,
    topicNameparam,
  ]); //

  useEffect(() => {
    const fetchReviewQuestions = async () => {
      try {
        const response = await axiosInstance.post(
          "/studentapis/review_questions",
          {
            section_id: sectionId,
            course_id: courseId,
            chapter_id: chapterId,
            topic_id: topicId,
            lu_ids: luIds.split(","),
          }
        );
        setResponseData(response.data.data.question_data);
      } catch (err) {
        console.error("Error fetching review questions:", err);
      }
    };
    if (schoolId > 0) {
      fetchReviewQuestions();
    }
  }, [chapterId, courseId, sectionId, topicId, schoolId, luIds]);

  useEffect(() => {
    // When using better-react-mathjax, typesetting is handled by the MathJaxContext
    // We only need to manually trigger typesetting in special cases
    const timer = setTimeout(() => {
      if (
        window.MathJax &&
        typeof window.MathJax.typesetPromise === "function"
      ) {
        window.MathJax.typesetPromise().catch((err) =>
          console.error("MathJax typesetting failed:", err)
        );
      }
    }, 100); // Small delay to ensure content is rendered
    return () => clearTimeout(timer);
  }, [currentQuestionIndex]);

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

  // Handle next question
  const handleNextQuestion = () => {
    if (currentQuestionIndex < responseData.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOptionIndex(null);
    } else {
      router.push(
        `/student/progresschapter?courseid=${courseId}&chapterid=${chapterId}&tab=performance`
      );
    }
  };

  // Handle previous question
  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setSelectedOptionIndex(null);
    }
  };

  const handleGoHome = () => {
    router.push(
      `/student/progresschapter?courseid=${courseId}&chapterid=${chapterId}&tab=performance`
    );
  };

  return (
    <MathJaxContext config={mathJaxConfig}>
      <div className="quiz-container">
        <div className="progress-head">
          <div className="progress-head-icon">
            <Image src={QuizIcon} alt="Readiness" className="progress-show" />
          </div>
          <div className="progress-details" style={{ alignItems: "center" }}>
            <div className="progress-info">
              <span>Quest</span>
              <p>{topicName}</p>
            </div>
            <div className="chapter-info">
              <button onClick={handleGoHome} className="quit-btn">
                <RxCross1 /> Quit
              </button>
            </div>
          </div>
        </div>

        <div className="question-section">
          <div className="question-section-header">
            <div>
              {responseData.map((response, index) => (
                <button
                  key={index}
                  className={`${
                    response.answer == "wrong"
                      ? "red"
                      : response.answer == "correct"
                      ? "green"
                      : response.answer == "skip"
                      ? "gray"
                      : ""
                  } ${index === currentQuestionIndex ? "active" : ""}`}
                  onClick={() => setCurrentQuestionIndex(index)}
                >
                  {index + 1}
                </button>
              ))}
            </div>

            <div className="question-section-report dfa">
              <p className="dfa">
                <MdOutlineWatchLater style={{ color: "#FF8A00" }} /> Time Spent
                on this Question -{" "}
                <span style={{ color: "#949494" }}>
                  {" "}
                  {responseData[currentQuestionIndex]?.time}{" "}
                </span>
              </p>
            </div>
          </div>
          <div className="question-box">
            <div className="question">
              <div className="question-segment">
                <span className="question-segment-img">
                  {" "}
                  <Image
                    src={reviewmyicon}
                    alt="Coin Icon"
                    width={40}
                    height={40}
                  />
                </span>
                <span>{responseData[currentQuestionIndex]?.name}</span>
              </div>
              <>
                {responseData[currentQuestionIndex]?.question?.map(
                  (qItem, index) => (
                    <React.Fragment key={index}>
                      {qItem.type == "text" ? (
                        responseData[currentQuestionIndex].is_latex ? (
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
                              className="questionreview"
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
                          width={200}
                          height={200}
                          alt="Question Image"
                        />
                      ) : null}
                    </React.Fragment>
                  )
                )}
              </>
            </div>
            <div className="options">
              {responseData[currentQuestionIndex]?.options &&
                Array.isArray(
                  Object.values(responseData[currentQuestionIndex].options)
                ) &&
                Object.values(responseData[currentQuestionIndex].options).map(
                  (option, index) => {
                    const isCorrectAnswer =
                      index ===
                      responseData[currentQuestionIndex].correct_answer;
                    const isUserAnswer =
                      responseData[currentQuestionIndex].answer;
                    const isUserOption =
                      responseData[currentQuestionIndex].option;

                    let labelClass = "";
                    let labelWrongClass = "";
                    // Set `labelClass` for the correct answer
                    if (isCorrectAnswer) {
                      labelClass = "green-card"; // Default class for correct answers
                      if (isUserAnswer == "correct") {
                        labelClass += " correctanswer"; // Add extra class for a correct user answer
                      }
                    }
                    // Set `labelWrongClass` for the wrong user option
                    if (isUserAnswer == "wrong" && isUserOption === index) {
                      labelWrongClass = "red-card";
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
                                responseData[currentQuestionIndex].is_latex ? (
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
                  }
                )}
            </div>
          </div>
          <div className="button-section">
            <button
              className="prev-btn"
              onClick={handlePreviousQuestion}
              disabled={currentQuestionIndex === 0}
            >
              Previous Question
            </button>
            <button className="next-btn" onClick={handleNextQuestion}>
              {currentQuestionIndex === responseData.length - 1
                ? "Finish Review"
                : "Next Question"}
            </button>
          </div>
        </div>
      </div>
    </MathJaxContext>
  );
};

export default ReviewQuestion;
