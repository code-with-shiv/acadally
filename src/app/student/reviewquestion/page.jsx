// "use client";
// import React, { useEffect, useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import "../../../../public/style/student.css";
// import { RxCross1 } from "react-icons/rx";
// import { FiFlag } from "react-icons/fi";
// import { MdOutlineWatchLater } from "react-icons/md";

// import QuizIcon from "../../../../public/images/studentimg/Quiz.svg";
// import QuizCoin from "../../../../public/images/studentimg/quizcoin.svg";
// import Coin from "../../../../public/images/studentimg/Coin.svg";
// import Accuracy from "../../../../public/images/studentimg/Accuracy.svg";
// import Time from "../../../../public/images/studentimg/Time.svg";
// import Correct from "../../../../public/images/studentimg/Correct.svg";
// import BeginnerIcon from "../../../../public/images/studentimg/BeginnerIcon.svg";
// import VideoCamera from "../../../../public/images/studentimg/VideoCamera.svg";
// import HexagonCheck from "../../../../public/images/studentimg/HexagonCheck.svg";
// import useApi from "../../hooks/studentApiCall.js";
// import axios from "axios";
// import { useRouter, useSearchParams } from "next/navigation";
// import axiosInstance from "../../auth";
// import DOMPurify from "dompurify";
// // import axiosInstance from '../../auth';
// // Component for rendering the question and handling quiz logic
// const Quiz = () => {
//   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
//   const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
//   const [showSubmitPopup, setShowSubmitPopup] = useState(false);
//   const [showResultPopup, setShowResultPopup] = useState(false);
//   const [showReportPopup, setShowReportPopup] = useState(false);
//   const [reportedQuestionId, setReportedQuestionId] = useState(0);
//   const [showVideoPopup, setShowVideoPopup] = useState(false);
//   //   setVideoUrl

//   const router = useRouter();
//   const searchParams = useSearchParams();

//   const [chapterId, setChapterId] = useState(0);
//   const [courseId, setCourseId] = useState(0);
//   const [sectionId, setSectionId] = useState(0);
//   const [topicId, setTopicId] = useState(0);
//   const [schoolId, setSchoolId] = useState(0);
//   const [popupType, setPopupType] = useState("");
//   const [responseData, setResponseData] = useState(null);

//   const chapterIdparam = searchParams.get("chapter_id");
//   const courseIdparam = searchParams.get("course_id");
//   const sectionIdparam = searchParams.get("section_id");
//   const topicIdparam = searchParams.get("topic_id");
//   const popupTypeparam = searchParams.get("test_type");
//   const schoolIdparam = searchParams.get("school_id");

//   // console.log(schoolNameParam);
//   // localStorage.removeItem("quizResponses");

//   useEffect(() => {
//     // Set state based on query parameters
//     schoolIdparam ? setSchoolId(schoolIdparam) : 0;
//     chapterIdparam ? setChapterId(chapterIdparam) : 0;
//     courseIdparam ? setCourseId(courseIdparam) : 0;
//     sectionIdparam ? setSectionId(sectionIdparam) : 0;
//     topicIdparam ? setTopicId(topicIdparam) : 0;
//     popupTypeparam ? setPopupType(popupTypeparam) : "";
//   }, [
//     chapterIdparam,
//     courseIdparam,
//     sectionIdparam,
//     topicIdparam,
//     popupTypeparam,
//     schoolIdparam,
//   ]); //

//   const [videoUrl, setVideoUrl] = useState("");
//   const [checkboxValues, setCheckboxValues] = useState({
//     typo_in_question: false,
//     wrong_answer: false,
//     image_not_visible: false,
//     mistake_in_solution: false,
//     technical_issue: false,
//   });

//   const [textareaValue, setTextareaValue] = useState("");

//   const handleCheckboxChange = (key) => {
//     setCheckboxValues((prev) => ({
//       ...prev,
//       [key]: !prev[key],
//     }));
//   };

//   const handleTextareaChange = (e) => {
//     setTextareaValue(e.target.value);
//   };

//   console.log("schoolId", schoolId);
//   console.log("sectionId", sectionId);
//   console.log("topicId", topicId);
//   // const { data, loading, error } = useApi(
//   //   {
//   //     url: `studentapis/review_my_attempt?school_id=${schoolId}&section_id=${sectionId}&course_id=${courseId}&test_type=${popupType}&chapter_id=${chapterId}&topic_id=${topicId}`,
//   //   },
//   //   []
//   // );
// //   const { data, loading, error } = useApi(
// //     schoolId > 0
// //       ? {
// //           url: `studentapis/review_my_attempt?school_id=${schoolId}&section_id=${sectionId}&course_id=${courseId}&test_type=${popupType}&chapter_id=${chapterId}&topic_id=${topicId}`,
// //         }
// //       : "", // Prevent API call if condition is not met
// //     []
// //   );

// //   studentapis/review_my_attempt?school_id=${schoolId}&section_id=${sectionId}&course_id=${courseId}&test_type=${popupType}&chapter_id=${chapterId}&topic_id=${topicId}

// useEffect(() => {
//     const fetchReviewQuestions = async () => {
//       try {
//         const response = await axiosInstance.post(
//           "/studentapis/review_questions",
//           {
//             section_id: "140",
//             course_id: "59",
//             chapter_id: "320",
//             topic_id: "1113",
//             lu_ids: ["LU000180", "LU000181","LU000182"],
//           },
//         );
//         console.log('response1111',response.data);
//         setResponseData(response.data.data);
//       } catch (err) {
//         setError(err.message);
//         console.error("Error fetching review questions:", err);
//       }
//     };

//     fetchReviewQuestions();
//   }, []);

//   let questions = [];

//   if (responseData) {
//     console.log('111111',responseData);
//     questions = responseData;
//     console.log("questions11", responseData.data);
//     // console.log("show_popup", data.data.show_popup);
//     // points
//     // if(data.data.show_popup == true){
//     // localStorage.setItem("review", Number(data.data.points));
//     // }
//   }

//   console.log("questions22", questions);

//   //   console.log('data',data);

//   // Handle next question
//   const handleNextQuestion = () => {
//     if (currentQuestionIndex < questions.length - 1) {
//       setCurrentQuestionIndex(currentQuestionIndex + 1);
//       setSelectedOptionIndex(null);
//     } else {
//       setShowSubmitPopup(true);
//     }
//   };

// //   const handleReportClick = () => {
// //     setTextareaValue("");
// //     const currentQuestion = questions[currentQuestionIndex];
// //     console.log("currentQuestioncurrentQuestion", currentQuestion.video_url);
// //     console.log("currentQuestion", currentQuestion.question_id);
// //     setReportedQuestionId(currentQuestion.question_id);
// //     // setReportedQuestionId(currentQuestion.qdata.questionId); // Set question ID
// //     setShowReportPopup(true); // Open modal
// //   };

// //   const handleShowVideoClick = () => {
// //     const currentQuestion = questions[currentQuestionIndex];
// //     console.log("currentQuestioncurrentQuestion", currentQuestion.video_url);
// //     setVideoUrl(currentQuestion.video_url);
// //     console.log("setVideoUrl", videoUrl);
// //     setShowVideoPopup(true);
// //   };

//   // Handle previous question
//   const handlePreviousQuestion = () => {
//     if (currentQuestionIndex > 0) {
//       setCurrentQuestionIndex(currentQuestionIndex - 1);
//       setSelectedOptionIndex(null);
//     }
//   };

//   // Handle submit confirmation
//   const handleSubmitQuiz = () => {
//     setShowSubmitPopup(false);
//     setShowResultPopup(false);
//     router.push("/student");
//   };

// //   const handleSubmit = async () => {
// //     console.log("test test test");
// //     const selectedIssues = Object.keys(checkboxValues).filter(
// //       (key) => checkboxValues[key]
// //     );

// //     const payload = {
// //       student_id: 2,
// //       question_id: reportedQuestionId,
// //       typo_in_question: checkboxValues.typo_in_question,
// //       wrong_answer: checkboxValues.wrong_answer,
// //       image_not_visible: checkboxValues.image_not_visible,
// //       mistake_in_solution: checkboxValues.mistake_in_solution,
// //       technical_issue: checkboxValues.technical_issue,
// //       other: false,
// //       additional_comments: textareaValue,
// //       // imageMistake
// //       //   issues: selectedIssues,
// //       //   description: textareaValue,
// //     };
// //     console.log("payload", payload);
// //     console.log("checkboxValues", checkboxValues);
// //     try {
// //       const response = await axiosInstance.post(
// //         `studentapis/report_issue`,
// //         payload,
// //         {
// //           headers: { "Content-Type": "application/json" },
// //         }
// //       );
// //       console.log("Issue submitted successfully:", response.data);
// //       setShowReportPopup(false); // Close the popup
// //     } catch (error) {
// //       console.error("Error submitting the issue:", error);
// //     }
// //   };

// //   if (loading) return <div>Loading...</div>;
// //   if (error) return <div>Error loading data</div>;
// //   if (!questions.length) return <div>No quiz data available</div>;

//   const handleGoHome = () => {
//     router.push("/student");
//   };
//   console.log('questionsquestionsquestions',questions);
//   return (

//     <div className="quiz-container">
//       <div className="progress-head">
//         <div className="progress-head-icon">
//           <Image src={QuizIcon} alt="Readiness" className="progress-show" />
//         </div>
//         <div className="progress-details" style={{ alignItems: "center" }}>
//           <div className="progress-info">
//             {/* test_type: popupType == "Quest" ? "PE" : popupType == "Milestone" ? "CLT" : popupType == "Readiness" ? "CRQ" : '', */}
//             {/* <span>
//               {responseData.data.test.quiz_type == "PE"
//                 ? "Quest"
//                 : popupType == "CLT"
//                 ? "Milestone"
//                 : popupType == "CRQ"
//                 ? "Readiness"
//                 : ""}
//             </span> */}

//             {/* <p>{responseData.data.name}</p> */}
//             <p>Test Quiz</p>
//           </div>
//           <div className="chapter-info">
//             <button onClick={handleGoHome} className="quit-btn">
//               <RxCross1 /> Quit
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="question-section">
//         <div className="question-section-header">
//           <div className="question-navigation">
//             {questions.map((question, index) => (
//                 console.log('questionsquestionsquestions',questions),
//               <button
//                 key={index}
//                 className={`${
//                   question.answer === "wrong"
//                     ? "red"
//                     : question.answer === "correct"
//                     ? "green"
//                     : question.answer === "skip"
//                     ? "gray"
//                     : ""
//                 } ${index === currentQuestionIndex ? "active" : ""}`}
//                 onClick={() => setCurrentQuestionIndex(index)}
//               >
//                 {index + 1}
//               </button>
//             ))}
//           </div>

//           <div className="question-section-report dfa">
//             <p className="dfa">
//               <MdOutlineWatchLater style={{ color: "#FF8A00" }} /> Time Spent on
//               this Question -{" "}
//               <span style={{ color: "#949494" }}>
//                 {" "}
//                 {questions[currentQuestionIndex].time_taken}{" "}
//               </span>
//             </p>
//             <span onClick={handleReportClick} style={{ cursor: "pointer" }}>
//               <FiFlag style={{ color: "#FD6845" }} /> Report
//             </span>
//           </div>
//         </div>
//         {/* src={questions[currentQuestionIndex].icon} width={100} height={100} */}
//         <div className="question-box">
//           <div className="question">
//             <div className="question-segment">
//               <span className="question-segment-img">
//                 {" "}
//                 <Image
//                   src={questions[currentQuestionIndex].icon ? questions[currentQuestionIndex].icon : ''}
//                   width={40}
//                   height={40}
//                   alt="Coin Icon"
//                 />
//               </span>
//               <span>{questions[currentQuestionIndex].lu_name}</span>
//             </div>
//             {/* <p>{questions[currentQuestionIndex].qdata.question}</p> */}
//             <p
//               dangerouslySetInnerHTML={{
//                 __html: DOMPurify.sanitize(
//                   questions[currentQuestionIndex].qdata.question
//                 ),
//               }}
//             ></p>
//           </div>

//           <div className="options">
//             {Object.values(questions[currentQuestionIndex].qdata.options).map(
//               (option, index) => {
//                 console.log('testnew',questions[currentQuestionIndex]);
//                 const isCorrectAnswer =
//                   index ===
//                   questions[currentQuestionIndex].qdata.correct_answer;
//                 const isUserAnswer = questions[currentQuestionIndex].answer;
//                 const isUserOption = questions[currentQuestionIndex].option;
//                 console.log("isCorrectAnswer", isCorrectAnswer);
//                 console.log("isUserAnswer", isUserAnswer);
//                 console.log("isUserOption", isUserOption);

//                 let labelClass = "";
//                 let labelWrongClass = "";

//                 // Set `labelClass` for the correct answer
//                 if (isCorrectAnswer) {
//                   labelClass = "green-card"; // Default class for correct answers
//                   if (isUserAnswer == "correct") {
//                     labelClass += " correctanswer"; // Add extra class for a correct user answer
//                   }
//                 }

//                 // Set `labelWrongClass` for the wrong user option
//                 if (isUserAnswer == "wrong" && isUserOption === index) {
//                   labelWrongClass = "red-card";
//                 }

//                 return (
//                   <div
//                     key={index}
//                     className={`option-card ${labelWrongClass} ${labelClass} 
//         `}
//                     style={{
//                       pointerEvents: "none", // Disable pointer interactions
//                       cursor: "not-allowed", // Change cursor to indicate disabled state
//                     }}
//                   >
//                     <span className="option-label-box">
//                       {String.fromCharCode(65 + index)}
//                     </span>
//                     {/* <span className="option-text">{option}</span>
//                      */}
//                     <span
//                       className="option-text"
//                       dangerouslySetInnerHTML={{ __html: option }}
//                     ></span>
//                   </div>
//                 );
//               }
//             )}
//           </div>

//           {/* <div className="question-video">
//             <div className=" quiz-popup-btn">
//               <div className="question-segment">
//                 <span className="question-video-img">
//                   {" "}
//                   <Image src={HexagonCheck} alt="Coin Icon" />
//                 </span>
//                 <span style={{ color: "#5E5E5E" }}>Solution</span>
//               </div>

//               <div
//                 className="question-video-btn"
//                 //   onClick={() => setShowVideoPopup(true)}
//                 onClick={handleShowVideoClick}
//               >
//                 <Image src={VideoCamera} alt="Coin Icon" />
//                 <span>Watch Video</span>
//               </div>
//             </div>
//             <div style={{ marginTop: "10px" }}>
//               <p>
//                 Displacement is a vector quantity that depends on the initial
//                 and final positions. Displacement, unlike distance, takes into
//                 account the direction of motion. In this case. Since Usha ends
//                 up where she started after swimming 180 m, her displacement is
//                 zero.
//               </p>
//             </div>
//           </div> */}
//         </div>

//         <div className="button-section">
//           <button
//             className="prev-btn"
//             onClick={handlePreviousQuestion}
//             disabled={currentQuestionIndex === 0}
//           >
//             Previous Question
//           </button>
//           <button className="next-btn" onClick={handleNextQuestion}>
//             {currentQuestionIndex === questions.length - 1
//               ? "Submit Quiz"
//               : "Next Question"}
//           </button>
//         </div>
//       </div>

//       {/* Submit Confirmation Popup */}
//       {/* {showSubmitPopup && (
//         <div className="popup-overlay">
//           <div className="quiz-popup-box">
//             <h3>Submit Quiz?</h3>
//             <p>Are you sure you want to submit this quiz?</p>

//             <div className="quiz-popup-red">
//               <p style={{ margin: "0px" }}>Attention!</p>
//               <p style={{ margin: "0px" }}>
//                 Any unanswered questions will be scored as zero.
//               </p>
//             </div>

//             <div className="quiz-popup-btn">
//               <button
//                 onClick={() => setShowSubmitPopup(false)}
//                 className="cancel-btn"
//               >
//                 Cancel
//               </button>
//               <button onClick={handleSubmitQuiz} className="yes-btn">
//                 Yes
//               </button>
//             </div>
//           </div>
//         </div>
//       )} */}

//       {/* Result Popup */}
//       {/* {showResultPopup && (
//         <div className="popup-overlay">
//           <div className="quiz-popup-box" style={{ height: "97vh" }}>
//             <div style={{ display: "flex", justifyContent: "right" }}>
//               <div className="cod-1" style={{ width: "20%" }}>
//                 <Image src={Coin} alt="Coin Icon" />
//                 <span>1000</span>
//               </div>
//             </div>

//             <h3 style={{ color: "#FF8A00" }}>Quest Completed!</h3>
//             <p style={{ fontSize: "15px", fontWeight: "700" }}>
//               Rational numbers between two rational numbers and pattern
//               involving rational numbers
//             </p>
//             <Image
//               src={QuizCoin}
//               alt="Quiz Coin"
//               style={{ position: "relative", top: "-40px" }}
//             />

//             <div className="popup-middle">
//               <p>You’ve earned</p>
//               <p style={{ color: "#FF8A00" }}>
//                 <span>
//                   <Image
//                     src={Coin}
//                     alt="Readiness"
//                     className="progress-show"
//                     width={25}
//                     height={25}
//                   />
//                   +100
//                 </span>{" "}
//                 discovery coins.
//               </p>
//             </div>

//             <div
//               className="quest-multibox"
//               style={{ position: "relative", top: "-40px" }}
//             >
//               <div className="quest-multibox1">
//                 <Image src={Accuracy} alt="Accuracy" />
//                 <span>50%</span>
//                 <p>Accuracy</p>
//               </div>

//               <div className="quest-multibox2">
//                 <Image src={Correct} alt="Correct" />
//                 <span>4/8</span>
//                 <p>Correct</p>
//               </div>

//               <div className="quest-multibox3">
//                 <Image src={Time} alt="Time" />
//                 <span>4 min 5 sec</span>
//                 <p>Time spent</p>
//               </div>
//             </div>
//             <button
//               className="continue-btn"
//               style={{ width: "100%", position: "relative", top: "-10px" }}
//             >
//               Continue
//             </button>
//           </div>
//         </div>
//       )} */}

//       {/* Video Popup */}
//       {/* {showVideoPopup && (
//         <div className="popup-overlay">
//           <div
//             className="quiz-popup-box"
//             style={{ minWidth: "800px", minHeight: "500px" }}
//           >
//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 margin: "20px 0",
//               }}
//             >
//               <h6 style={{ fontSize: "18px" }}>Solution Video</h6>
//               <button
//                 onClick={() => setShowVideoPopup(false)}
//                 className="video-cross"
//               >
//                 <RxCross1 size={16} />
//               </button>
//             </div>
//             <div className="video-container">
//               <iframe
//                 width="100%"
//                 height="400px"
//                 src={videoUrl}
//                 frameBorder="0"
//                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                 allowFullScreen
//               ></iframe>
//             </div>
//           </div>
//         </div>
//       )} */}

//       {/* Report Issue Popup */}
//       {/* {showReportPopup && (
//         <div className="popup-overlay">
//           <div className="quiz-popup-box" style={{ minWidth: "500px" }}>
//             <h3 style={{ fontSize: "22", textAlign: "left" }}>
//               Report an issue in this question
//             </h3>
//             <p style={{ fontSize: "18", textAlign: "left" }}>
//               What is the issue?
//             </p>
//             <div className="report-issue-options">
//               <label>
//                 <input
//                   type="checkbox"
//                   checked={checkboxValues.incorrect}
//                   onChange={() => handleCheckboxChange("typo_in_question")}
//                 />{" "}
//                 There is a typo in this question{" "}
//               </label>
//               <label>
//                 <input
//                   type="checkbox"
//                   checked={checkboxValues.noCorrectOption}
//                   onChange={() => handleCheckboxChange("wrong_answer")}
//                 />{" "}
//                 The answer is wrong
//               </label>
//               <label>
//                 <input
//                   type="checkbox"
//                   checked={checkboxValues.noImage}
//                   onChange={() => handleCheckboxChange("image_not_visible")}
//                 />{" "}
//                 I can not see the image
//               </label>
//               <label>
//                 <input
//                   type="checkbox"
//                   checked={checkboxValues.imageMistake}
//                   onChange={() => handleCheckboxChange("mistake_in_solution")}
//                 />{" "}
//                 There is a mistake in the solution
//               </label>
//               <label>
//                 <input
//                   type="checkbox"
//                   checked={checkboxValues.techIssue}
//                   onChange={() => handleCheckboxChange("technical_issue")}
//                 />{" "}
//                 There is some tech issue
//               </label>
//             </div>
//             <div style={{ marginTop: "10px", textAlign: "left" }}>
//               <p>Describe the issue:</p>
//               <textarea
//                 value={textareaValue}
//                 onChange={handleTextareaChange}
//                 placeholder="Type here"
//                 rows="4"
//                 className="report-textarea"
//               ></textarea>
//             </div>
//             <div className="quiz-popup-btn">
//               <button
//                 onClick={() => setShowReportPopup(false)}
//                 className="cancel-btn"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={() => {
//                   handleSubmit(); // Call handleSubmit function
//                   setShowReportPopup(false); // Close the popup after submit
//                 }}
//                 className="yes-btn"
//               >
//                 Submit Issue
//               </button>
//             </div>
//           </div>
//         </div>
//       )} */}
//     </div>
//   );
// };

// export default Quiz;


'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import '../../../../public/style/student.css';
import { RxCross1 } from "react-icons/rx";
import { FiFlag } from "react-icons/fi";
import { MdOutlineWatchLater } from "react-icons/md";
import QuizIcon from '../../../../public/images/studentimg/Quiz.svg';
import QuizCoin from '../../../../public/images/studentimg/quizcoin.svg';
import Coin from '../../../../public/images/studentimg/Coin.svg';
import Accuracy from '../../../../public/images/studentimg/Accuracy.svg';
import Time from '../../../../public/images/studentimg/Time.svg';
import Correct from '../../../../public/images/studentimg/Correct.svg';
import BeginnerIcon from '../../../../public/images/studentimg/BeginnerIcon.svg';
import VideoCamera from '../../../../public/images/studentimg/VideoCamera.svg';
import HexagonCheck from '../../../../public/images/studentimg/HexagonCheck.svg';
import CoinSparc from '../../../../public/images/studentimg/CoinSparc.svg';
import axiosInstance from '../../auth';
import { useRouter, useSearchParams } from 'next/navigation';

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
    const [responseData,setResponseData] =useState([]);



    
  const [chapterId, setChapterId] = useState(0);
  const [courseId, setCourseId] = useState(0);
  const [sectionId, setSectionId] = useState(0);
  const [topicId, setTopicId] = useState(0);
  const [schoolId, setSchoolId] = useState(0);
  const [luIds, setLuIds] = useState("");
  // const[quizKey, setQuizKey] = useState('');

  const chapterIdparam = searchParams.get("chapterId");
  const courseIdparam = searchParams.get("courseId");
  const sectionIdparam = searchParams.get("sectionId");
  const topicIdparam = searchParams.get("topicId");
  const luidsparam = searchParams.get("lu_ids");
  const schoolIdparam = searchParams.get("schoolId");
console.log('chapterIdparam',chapterId);
  // console.log(schoolNameParam);
  // localStorage.removeItem("quizResponses");

  useEffect(() => {
    // Set state based on query parameters
    schoolIdparam ? setSchoolId(schoolIdparam) : 0;
    chapterIdparam ? setChapterId(chapterIdparam) : 0;
    courseIdparam ? setCourseId(courseIdparam) : 0;
    sectionIdparam ? setSectionId(sectionIdparam) : 0;
    topicIdparam ? setTopicId(topicIdparam) : 0;
    luidsparam ? setLuIds(luidsparam) : "";
  }, [
    chapterIdparam,
    courseIdparam,
    sectionIdparam,
    topicIdparam,
    luidsparam,
    schoolIdparam,
  ]); //

  // useEffect(() => {
  //   let userid = localStorage.getItem('user_id');
  //   if(topicId > 0){
  //   let key = `${userid}_${schoolId}_${chapterId}_${topicId}_${popupType}`;
  //   setQuizKey(key);
  //   }else{
  //   let key = `${userid}_${schoolId}_${chapterId}_${topicId}_${popupType}`;
  //   setQuizKey(key);
  //   }
  // },[schoolId,topicId,chapterId])

  // useEffect(() => {
  //   if(quizKey){
  //   localStorage.removeItem(`quizResponses_${quizKey}`);
  //   }
  // },[quizKey])

    useEffect(() => {
    const fetchReviewQuestions = async () => {
      try {
        const response = await axiosInstance.post(
          "/studentapis/review_questions",
          {
            // section_id: "140",
            // course_id: "59",
            // chapter_id: "320",
            // topic_id: "1113",
            // lu_ids: ["LU000180", "LU000181","LU000182"],
            section_id: sectionId,
            course_id: courseId,
            chapter_id: chapterId,
            topic_id: topicId,
            lu_ids: luIds.split(",")
          },
        );
        // const luIdsArray = luIds.split(",");

        // console.log('wwww',{
        //     chapterId,
        //     courseId,
        //     sectionId,
        //     topicId,
        //     schoolId,
        //     luIds
        // });
        
        console.log('response1111',response.data.data);
        // if(response.status == 'Success') {
        setResponseData(response.data.data);
        // }
      } catch (err) {
        // setError(err.message);
        console.error("Error fetching review questions:", err);
      }
    };
    if(schoolId > 0){
    fetchReviewQuestions();
    }
  }, [ chapterId,
    courseId,
    sectionId,
    topicId,
    schoolId,
    luIds]);

    // Handle next question
    const handleNextQuestion = () => {
        if (currentQuestionIndex < responseData.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
            setSelectedOptionIndex(null);
        } else {
            // setShowSubmitPopup(true);
            router.back();
        }
    };

    // Handle previous question
    const handlePreviousQuestion = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(currentQuestionIndex - 1);
            setSelectedOptionIndex(null);
        }
    };

    // Handle submit confirmation
    const handleSubmitQuiz = () => {
        setShowSubmitPopup(false);
        setShowResultPopup(true);
    };

    
console.log('qqqq111',responseData[0]);
console.log('qqq22',responseData);
if (responseData[0]?.qdata) {
    console.log('qdata:', responseData[0].qdata);
} else {
    console.log('qdata is undefined or not present');
}

console.log('qqqq',responseData);
const handleGoHome = () => {
        router.back();
      };
    return (
        <div className="quiz-container">
            <div className="progress-head">
                <div className='progress-head-icon'>
                    <Image src={QuizIcon} alt="Readiness" className="progress-show" />
                </div>
                <div className="progress-details" style={{ alignItems: 'center' }}>
                    <div className="progress-info">
                        <span>Quest</span>
                        <p>Importance of Nutrients</p>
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
                    <div className="question-navigation">
                        {responseData.map((response, index) => (
                            console.log('responseData1212',responseData),
                            <button
                                key={index}
                                // className={`nav-btn ${index === currentQuestionIndex ? 'active' : ''}`}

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

// className={`${
    //                   question.answer === "wrong"
    //                     ? "red"
    //                     : question.answer === "correct"
    //                     ? "green"
    //                     : question.answer === "skip"
    //                     ? "gray"
    //                     : ""
    //                 } ${index === currentQuestionIndex ? "active" : ""}`}
                            

                        ))}
                    </div>

                    <div className="question-section-report dfa">
                    <p className="dfa">
             <MdOutlineWatchLater style={{ color: "#FF8A00" }} /> Time Spent on
               this Question -{" "}
               <span style={{ color: "#949494" }}>
                 {" "}
                 {responseData[currentQuestionIndex]?.time_taken}{" "}
               </span>
             </p>
                        {/* <span onClick={() => setShowReportPopup(true)} style={{ cursor: 'pointer' }}><FiFlag style={{ color: '#FD6845' }} /> Report</span> */}
                    </div>
                </div>

                <div className="question-box">
                    <div className="question">
                        <div className="question-segment">
                            <span className='question-segment-img' > <Image src={BeginnerIcon} alt="Coin Icon" /></span>
                            <span>{responseData?.lu_name ? responseData?.lu_name : 'Definition of Line Segment'}</span>
                        </div>
                        {/* <p>{responseData[currentQuestionIndex].qdata.question}</p> */}
                    </div>


                    <div className="options">
             {responseData[currentQuestionIndex]?.qdata?.options &&
    Array.isArray(Object.values(responseData[currentQuestionIndex].qdata.options)) &&
    Object.values(responseData[currentQuestionIndex].qdata.options).map((option, index) => {
                 console.log('testnew',responseData[currentQuestionIndex]);
                 const isCorrectAnswer =
                   index ===
                   responseData[currentQuestionIndex].qdata.correct_answer;
                 const isUserAnswer = responseData[currentQuestionIndex].answer;
                 const isUserOption = responseData[currentQuestionIndex].option;
                 console.log("isCorrectAnswer", isCorrectAnswer);
                 console.log("isUserAnswer", isUserAnswer);
                 console.log("isUserOption", isUserOption);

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
                     className={`option-card ${labelWrongClass} ${labelClass} 
         `}
                     style={{
                     pointerEvents: "none", // Disable pointer interactions
                       cursor: "not-allowed", // Change cursor to indicate disabled state
                     }}
                   >
                     <span className="option-label-box">
                       {String.fromCharCode(65 + index)}
                     </span>
                     {/* <span className="option-text">{option}</span>
                    */}
                     <span
                       className="option-text"
                       dangerouslySetInnerHTML={{ __html: option }}
                     ></span>
                   </div>
                 );
               }
             )}
           </div>

           {/* <div className="options">
                 
                 {
                     responseData[currentQuestionIndex]?.qdata?.options &&
                     Array.isArray(Object.values(responseData[currentQuestionIndex].qdata.options)) &&
                     Object.values(responseData[currentQuestionIndex].qdata.options).map((option, index) => (
                         <div
                             key={index}
                             className={`option-card ${selectedOptionIndex === index ? 'selected' : ''}`}
                             onClick={() => setSelectedOptionIndex(index)}
                         >
                             <span className="option-label-box">{String.fromCharCode(65 + index)}</span>
                             {/* <span className="option-text">{option}</span> */}
                             {/* <span
                                       className="option-text"
                                       dangerouslySetInnerHTML={{ __html: option }}
                                     ></span>
                         </div>
                     ))
                 } */}
                 
                 
                                     {/* </div> */} 

                    {/* <div className='question-video'>
                        <div className="quiz-popup-btn">
                            <div className="question-segment">
                                <span className='question-video-img'><Image src={HexagonCheck} alt="Coin Icon" /></span>
                                <span style={{ color: '#5E5E5E' }}>Solution</span>
                            </div>

                            <div className="question-video-btn" onClick={() => setShowVideoPopup(true)}>
                                <Image src={VideoCamera} alt="Coin Icon" />
                                <span>Watch Video</span>
                            </div>
                        </div>
                        <div style={{ marginTop: '10px' }}>
                            <p>Displacement is a vector quantity that depends on the initial and final positions. Displacement, unlike distance, takes into account the direction of motion. In this case. Since Usha ends up where she started after swimming 180 m, her displacement is zero.</p>
                        </div>
                    </div> */}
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
                        {currentQuestionIndex === responseData.length - 1 ? 'Finish Review' : 'Next Question'}
                    </button>
                    {/* onClick={handleGoHome} */}
                </div>
            </div>
        </div>
    );
};

export default ReviewQuestion;
