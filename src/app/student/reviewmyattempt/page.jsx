"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import "../../../../public/style/student.css";
import { RxCross1 } from "react-icons/rx";
import { FiFlag } from "react-icons/fi";
import { MdOutlineWatchLater } from "react-icons/md";
import QuizIcon from "../../../../public/images/studentimg/Quiz.svg";
import QuizCoin from "../../../../public/images/studentimg/quizcoin.svg";
import Coin from "../../../../public/images/studentimg/Coin.svg";
import Accuracy from "../../../../public/images/studentimg/Accuracy.svg";
import Time from "../../../../public/images/studentimg/Time.svg";
import Correct from "../../../../public/images/studentimg/Correct.svg";
import VideoCamera from "../../../../public/images/studentimg/VideoCamera.svg";
import HexagonCheck from "../../../../public/images/studentimg/HexagonCheck.svg";
import useApi from "../../hooks/studentApiCall.js";
import { useRouter, useSearchParams } from "next/navigation";
import axiosInstance from "../../auth";
import Loader from "../../components/studentcomponent/Loader";
import reviewmyicon from "../../../../public/images/studentimg/reviewmyicon.svg";
import QuestionComponent from "../../components/studentcomponent/RenderInline";
import { MathJax, MathJaxContext } from "better-react-mathjax";
import DOMPurify from "dompurify";
// Component for rendering the question and handling quiz logic
const Quiz = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [showSubmitPopup, setShowSubmitPopup] = useState(false);
  const [showResultPopup, setShowResultPopup] = useState(false);
  const [showReportPopup, setShowReportPopup] = useState(false);
  const [reportedQuestionId, setReportedQuestionId] = useState(0);
  const [showVideoPopup, setShowVideoPopup] = useState(false);
  const [isLoader, setIsLoader] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const [chapterId, setChapterId] = useState(0);
  const [courseId, setCourseId] = useState(0);
  const [sectionId, setSectionId] = useState(0);
  const [topicId, setTopicId] = useState(0);
  const [homeId, setHomeId] = useState(0);
  const [status, setStatus] = useState(0);
  const [schoolId, setSchoolId] = useState(0);
  const [popupType, setPopupType] = useState("");
  const [quizKey, setQuizKey] = useState("");

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const[studentData,setStudentData] = useState();

  const [reviewChapterName, setReviewChapterName] = useState("");
  const [reviewTopicName, setReviewTopicName] = useState("");
  const [reviewSubjectName, setReviewSubjectName] = useState("");
  
  const chapterIdparam = searchParams.get("chapter_id");
  const courseIdparam = searchParams.get("course_id");
  const sectionIdparam = searchParams.get("section_id");
  const topicIdparam = searchParams.get("topic_id");
  const popupTypeparam = searchParams.get("test_type");
  const schoolIdparam = searchParams.get("school_id");
  const homeIdparam = searchParams.get("home");
  const statusIdparam = searchParams.get("status");

  const chapterNameParam = searchParams.get("chapterName");
  const Topicparam = searchParams.get("topic");
  const Subjectparam = searchParams.get("subject");

  useEffect(() => {
    // Set state based on query parameters
    schoolIdparam ? setSchoolId(schoolIdparam) : 0;
    chapterIdparam ? setChapterId(chapterIdparam) : 0;
    courseIdparam ? setCourseId(courseIdparam) : 0;
    sectionIdparam ? setSectionId(sectionIdparam) : 0;
    topicIdparam ? setTopicId(topicIdparam) : 0;
    popupTypeparam ? setPopupType(popupTypeparam) : "";
    homeIdparam ? setHomeId(homeIdparam) : "";
    statusIdparam ? setStatus(statusIdparam) : 0;

    chapterNameParam ? setReviewChapterName(chapterNameParam) : "";
    Topicparam ? setReviewTopicName(Topicparam) : "";
    Subjectparam ? setReviewSubjectName(Subjectparam) : "";

  }, [
    chapterIdparam,
    courseIdparam,
    sectionIdparam,
    topicIdparam,
    popupTypeparam,
    schoolIdparam,
    homeIdparam,
    statusIdparam,
    chapterNameParam,
    Topicparam,
    Subjectparam
  ]); //

  console.log('homeId',homeId);
  const [videoUrl, setVideoUrl] = useState("");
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
  useEffect(() => {
    let userid = localStorage.getItem("user_id");
    if (topicId > 0) {
      let key = `${userid}_${schoolId}_${chapterId}_${topicId}_${popupType}`;
      setQuizKey(key);
    } else {
      let key = `${userid}_${schoolId}_${chapterId}_${topicId}_${popupType}`;
      setQuizKey(key);
    }
  }, [schoolId, topicId, chapterId]);

  useEffect(() => {
    if (quizKey) {
      localStorage.removeItem(`quizResponses_${quizKey}`);
    }
  }, [quizKey]);

  // const { data, loading, error } = useApi(
  //   schoolId > 0
  //     ? {
  //         url: `studentapis/review_my_attempt?school_id=${schoolId}&section_id=${sectionId}&course_id=${courseId}&test_type=${popupType}&chapter_id=${chapterId}&topic_id=${topicId}`,
  //       }
  //     : "", // Prevent API call if condition is not met
  //   []
  // );

  useEffect(() => {
    if (schoolId > 0) {
      const fetchData = async () => {
        setLoading(true);
        try {
          const response = await axiosInstance.get(
            `studentapis/review_my_attempt`,
            {
              params: {
                school_id: schoolId,
                section_id: sectionId,
                course_id: courseId,
                test_type: popupType,
                chapter_id: chapterId,
                topic_id: topicId,
              },
            }
          );
          if(response.status == 200) {
            console.log('review_my_attempt',response);
          setData(response.data);
          }
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      };
      if(schoolId > 0){
      fetchData();
      }
    }
  }, [schoolId, sectionId, courseId, popupType, chapterId, topicId]);


  let questions = [];

  if (data) {
    questions = data.data.test.responses;
  //   questions = [{
  //     "question_id": 647301,
  //     "question": [
  //         {
  //             "type": "image",
  //             "content": "https://plus.unsplash.com/premium_photo-1664299631876-f143dc691c4d?q=80&w=1897&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  //         },
  //         {
  //             "type": "text",
  //             "content": "\\begin{aligned} &\\text{Given one zero } \\alpha = \\frac{2}{3}, \\text{ quadratic polynomial } 3x^2 + px + 4 \\\\ &\\text{Sum of zeroes } \\alpha + \\beta = -\\frac{p}{3} \\\\ &\\text{Product of zeroes } \\alpha \\cdot \\beta = \\frac{4}{3} \\\\ &\\therefore \\quad \\frac{2}{3} \\cdot \\beta = \\frac{4}{3} \\\\ &\\implies \\quad \\beta = 2 \\\\ &\\therefore \\quad \\frac{2}{3} + 2 = -\\frac{p}{3} \\\\ &\\implies \\quad \\frac{8}{3} = -\\frac{p}{3} \\\\ &\\implies \\quad p = -8 \\\\ &\\therefore \\quad \\text{The value of } p \\text{ is } -8 \\text{ and the other zero is } 2. \\end{aligned}"
  //             // "content": "\\begin{aligned} &\\text{If one zero of the quadratic polynomial } 3x^2 + px + 4  \\text{ is } \\frac{2}{3},\\ &\\text{which of the following is the value of  which of the following is the value of which of the following is the value of which of the following is the value of } p \\text{ and the other zero of the polynomial?} \\end{aligned}"
  //         },
  //         {
  //             "type": "image",
  //             "content": "https://thenamesfactory.com/wp-content/uploads/2024/02/345-Funny-Monkey-Names.jpg"
  //         }
  //     ],
  //     "options": [
  //         [
  //             {
  //                 "type": "text",
  //                 "content": "\\begin{aligned} &\\quad p = 8, \\quad \\text{other zero is } -2 \\end{aligned}"
  //             }
  //         ],
  //         [
  //             {
  //                 "type": "text",
  //                 "content": "\\begin{aligned} &\\quad p = -8, \\quad \\text{other zero is } -2 \\end{aligned}"
  //             }
  //         ],
  //         [
  //             {
  //                 "type": "text",
  //                 "content": "\\begin{aligned} &\\quad p = 8, \\quad \\text{other zero is } 2 \\end{aligned}"
  //             }
  //         ],
  //         [
  //             {
  //                 "type": "text",
  //                 "content": "\\begin{aligned} &\\quad p = -8, \\quad \\text{other zero is } 2 \\end{aligned}"
  //             }
  //         ]
  //     ],
  //     "correct_answer": 3,
  //     "correct_solution": [
  //         {
  //             "type": "text",
  //             "content": "\\begin{aligned} &\\text{Given one zero } \\alpha = \\frac{2}{3}, \\text{ quadratic polynomial } 3x^2 + px + 4 \\\\ &\\text{Sum of zeroes } \\alpha + \\beta = -\\frac{p}{3} \\\\ &\\text{Product of zeroes } \\alpha \\cdot \\beta = \\frac{4}{3} \\\\ &\\therefore \\quad \\frac{2}{3} \\cdot \\beta = \\frac{4}{3} \\\\ &\\implies \\quad \\beta = 2 \\\\ &\\therefore \\quad \\frac{2}{3} + 2 = -\\frac{p}{3} \\\\ &\\implies \\quad \\frac{8}{3} = -\\frac{p}{3} \\\\ &\\implies \\quad p = -8 \\\\ &\\therefore \\quad \\text{The value of } p \\text{ is } -8 \\text{ and the other zero is } 2. \\end{aligned}"
  //         }
  //     ],
  //     "name": null,
  //     "lu_id": "LU001436 : Relationship between zeroes and coefficients of a quadratic polynomial",
  //     "lo_id": "(LU001436.003); Default - Apply",
  //     "is_clone": 0,
  //     "is_latex": true
  // }];
    if (data.data.show_popup == true) {
      localStorage.setItem("review", Number(data.data.points));
    }
  }
  // Handle next question
  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOptionIndex(null);
    } else {
      //setShowSubmitPopup(true);

      setIsLoader(true);
    setShowSubmitPopup(false);
    setShowResultPopup(false);

    if(homeId == 1){
      router.push(`/student?courseId=${courseId}&chapterId=${chapterId}&status=${status}`);
      }else if(homeId == 2){
        router.push(`/student/progresschapter?courseid=${courseId}&chapterid=${chapterId}&status=${status}`);
        }else{
        router.back();
      }
    }
  };

  const handleReportClick = () => {
    setTextareaValue("");
    const currentQuestion = questions[currentQuestionIndex];
    setReportedQuestionId(currentQuestion.question_id);
    setShowReportPopup(true); // Open modal
    // Report
  };

  const handleShowVideoClick = () => {
    const currentQuestion = questions[currentQuestionIndex];
    // setVideoUrl(currentQuestion.video_url);
    setVideoUrl(currentQuestion.url);
    setShowVideoPopup(true);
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

    setIsLoader(true);
    setShowSubmitPopup(false);
    setShowResultPopup(false);

    if(homeId == 1){
      router.push(`/student?courseId=${courseId}&chapterId=${chapterId}&status=${status}`);
    }else if(homeId == 2){
      router.push(`/student/progresschapter?courseid=${courseId}&chapterid=${chapterId}`);
      }else{
      router.back();
    }
  };


  useEffect(() => {
    const fetchStudentInfo = async () => {
      try {
        const response = await axiosInstance.get(
          "studentapis/get_student_info"
        );
        if (response.data.status == "Success") {
          setStudentData(response.data.data);
          console.log('response.data.data.studnet_id',response.data.data.student_id)
        }
      } catch (err) {
        console.error("Error fetching student info:", err);
        // setError(err.message);
      } finally {
        // setIsLoading(false);
      }
    };
    fetchStudentInfo();
  }, []);

  const handleSubmit = async () => {
    const selectedIssues = Object.keys(checkboxValues).filter(
      (key) => checkboxValues[key]
    );
    console.log('studentData',studentData);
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
    console.log('description',description);
    
let questionValue = `RQ - ${reportedQuestionId}`
// console.log('data',data);

          const formData = new FormData();
          formData.append("userid", studentData?.student_id || "");
          formData.append("class", studentData?.section_name || "");
          formData.append("is_parent", "No");
          formData.append("email", studentData?.email || "");
          formData.append("school",studentData?.school_name || "");
          formData.append("chapter", reviewChapterName || "");
          formData.append("topic", reviewTopicName || "");
          formData.append("activities", data?.data?.test?.quiz_type || "");
          formData.append("subject", questionValue || "");
          formData.append("status", "Open");
          formData.append("priority", "");
          formData.append("interface", "Student Application");
          formData.append("issue_type", "Content");
          formData.append("name", studentData?.first_name + studentData?.last_name);
          formData.append("description", description || "");
          formData.append("subjects", reviewSubjectName || "");
      
          formData.forEach((value, key) => {
            console.log(`${key}:`, value);
        });

    try {
      const response = await axiosInstance.post('/onboarding/add_ticket/', formData, {
        headers: {
          "Content-Type": "multipart/form-data",  // ✅ Ensures correct format for file uploads
        },
      });
      console.log('responseresponse',response);
      setShowReportPopup(false); // Close the popup
    } catch (error) {
      console.error("Error submitting the issue:", error);
    }
  };
  if (!questions.length) return <Loader />;

  const handleGoHome = () => {
    setIsLoader(true);
    router.back();
  };
  const processMathJaxContent = (inputStrings) => {
    if (!inputStrings) return [];
  
    const cleanedInput = inputStrings
      .replace("\\begin{aligned}", "")
      .replace("\\end{aligned}", "")
      .replaceAll("&", "")
      .trim(); // Remove spaces;
  
    // Split by line breaks (\\)
    return cleanedInput.split("\\\\").map((line) => `\\(${line}\\)`);
  };
  
  return (
    <div className="quiz-container">
      <div className="progress-head">
        <div className="progress-head-icon">
          <Image src={QuizIcon} alt="Readiness" className="progress-show" />
        </div>
        <div className="progress-details" style={{ alignItems: "center" }}>
          <div className="progress-info">
            <span>
              {data.data.test.quiz_type == "PE"
                ? "Quest"
                : popupType == "CLT"
                ? "Milestone"
                : popupType == "CRQ"
                ? "Readiness"
                : ""}
            </span>
            <p>{data.data.name}</p>
          </div>
          <div className="chapter-info">
            <button
              onClick={() => setShowSubmitPopup(true)}
              className="quit-btn"
            >
              <RxCross1 /> Quit
            </button>
          </div>
        </div>
      </div>

      <div className="question-section">
        <div className="question-section-header">
          <div >
            {questions.map((question, index) => (
              console.log('questio',questions[currentQuestionIndex]),
              <button
                key={index}
                className={`${
                  question.answer === "wrong"
                    ? "red"
                    : question.answer === "correct"
                    ? "green"
                    : question.answer === "skip"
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
            <p className="dfa" style={{ gap:"5px" , margin:'0px' }}>
              <MdOutlineWatchLater style={{ color: "#FF8A00" }} /> Time Spent on
              this Question -{" "}
              <span style={{ color: "#949494" }}>
                {" "}
                {questions[currentQuestionIndex].time}{" "}
              </span> 
            </p>
            <span onClick={handleReportClick} style={{ cursor: "pointer" }}>
              <FiFlag style={{ color: "#FD6845" }} /> Report
            </span>
          </div>
        </div>
        <div className="question-box">
          <div className="question">
            <div className="question-segment">
              <span className="question-segment-img">
                {" "}
                <Image
                  src={reviewmyicon}
                  width={40}
                  height={40}
                  alt="Coin Icon"
                />
              </span>
              <span>{questions[currentQuestionIndex].name}</span>
            </div>
            {/* {questions[currentQuestionIndex].question.type == 'text' ? (
  questions[currentQuestionIndex].is_latex ? (
    <MathJax>{`\\(${questions[currentQuestionIndex].question.content}\\)`}</MathJax>
  ) : (
    <p
      dangerouslySetInnerHTML={{
        __html: DOMPurify.sanitize(questions[currentQuestionIndex].question.content),
      }}
    ></p>
  )
) : questions[currentQuestionIndex].question.type == "image" ? (
  <Image
    src={questions[currentQuestionIndex].question.content || ""}
    width={200}
    height={200}
    alt="Question Image"
  />
) : 'llll'} */}
<MathJaxContext>
{questions[currentQuestionIndex].question.map((qItem, index) => (
  // <div key={index}>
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
   {processMathJaxContent(qItem.content).map((formattedLine, index) => (
    <div key={index} style={{ marginBottom: "5px" }}>
      <MathJax>{formattedLine}</MathJax>
    </div>
  ))}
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
  /* </div> */
))}
</MathJaxContext>


            {/* <p
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(
                  questions[currentQuestionIndex].qdata.question
                ),
              }}
            ></p> */}
          </div>
          <div className="options">
            {Object.values(questions[currentQuestionIndex].options).map(
              (option, index) => {
                const isCorrectAnswer =
                  index ===
                  questions[currentQuestionIndex].correct_answer;
                const isUserAnswer = questions[currentQuestionIndex].answer;
                const isUserOption = questions[currentQuestionIndex].option;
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

                    <MathJaxContext>

                    {option.map((optionchild, optIndex) => (
        <div key={optIndex} className="option-text">
          {/* {optionchild.type === "text" ? (
            processMathJaxContent(optionchild.content).map((formattedLine, lineIndex) => (
              <div key={lineIndex} style={{ marginBottom: "5px" }}>
                <MathJax>{formattedLine}</MathJax>
              </div>
            ))
          ) : optionchild.type === "image" && optionchild.content ? (
            <Image
              src={optionchild.content}
              width={200}
              height={200}
              alt="Option Image"
            />
          ) : null} */}
          {optionchild.type === "text" ? (
                  questions[currentQuestionIndex].is_latex ? (
                    processMathJaxContent(optionchild.content).map(
                      (formattedLine, lineIndex) => (
                        <div key={lineIndex} style={{ marginBottom: "5px" }}>
                          <MathJax>{formattedLine}</MathJax>
                        </div>
                      )
                    )
                  ) : (
                    <span className="option-text"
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
</MathJaxContext>


                    {/* <span
                      className="option-text"
                      dangerouslySetInnerHTML={{ __html: option }}
                    ></span> */}


                    
                  </div>
                );
              }
            )}
          </div>
          <div className="question-video">
            <div className=" quiz-popup-btn" style={{margin:'0px'}}>
              <div className="question-segment">
                <span className="question-video-img">
                  {" "}
                  <Image src={HexagonCheck} alt="Coin Icon" />
                </span>
                <span style={{ color: "#5E5E5E" }}>Solution</span>
              </div>

              <div
                className="question-video-btn"
                onClick={handleShowVideoClick}
              >
                <Image src={VideoCamera} alt="Coin Icon" />
                <span>Watch Video</span>
              </div>
            </div>
            <div style={{ marginTop: "10px" }}>

            <MathJaxContext>
            {/* {questions[currentQuestionIndex].qdata.correct_solution} */}
{questions[currentQuestionIndex].correct_solution.map((qItem, index) => (
  // <div key={index}>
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
   {processMathJaxContent(qItem.content).map((formattedLine, index) => (
    <div key={index} style={{ marginBottom: "5px" }}>
      <MathJax>{formattedLine}</MathJax>
    </div>
  ))}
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
  /* </div> */
))}
</MathJaxContext>
              {/* <p> */}
              {/* {questions[currentQuestionIndex].qdata.correct_solution} */}
              {/* </p> */}
            </div>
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
            {currentQuestionIndex === questions.length - 1
              ? "Finish Review"
              : "Next Question"}
          </button>
        </div>
      </div>
      {isLoader ? <Loader /> : ""}
      {/* Submit Confirmation Popup */}

      
      {showSubmitPopup && (
        <div className="popup-overlay">
          <div className="quiz-popup-box" style={{ width: "350px" }}>
            <h3>Quit ?</h3>
            <p>Are you sure you want to quit?</p>
            <div className="quiz-popup-btn">
              <button
                onClick={() => setShowSubmitPopup(false)}
                className="cancel-btn"
              >
                Cancel
              </button>
              <button onClick={handleSubmitQuiz} className="yes-btn">
                Yes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Result Popup */}
      {showResultPopup && (
        <div className="popup-overlay">
          <div className="quiz-popup-box"   style={{ width: "450px" , minHeight:'91vh'}}>
            <div style={{ display: "flex", justifyContent: "right" }}>
              <div className="cod-1" style={{ width: "20%" }}>
                <Image src={Coin} alt="Coin Icon"width={20} height={20} />
                <span>1000</span>
              </div>
            </div>

            <h3 style={{ color: "#FF8A00" }}>Quest Completed!</h3>
            <p style={{ fontSize: "15px", fontWeight: "700" }}>
              Rational numbers between two rational numbers and pattern
              involving rational numbers
            </p>
            <Image
              src={QuizCoin}
              alt="Quiz Coin"
              style={{ position: "relative", top: "-40px" }}
            />

            <div className="popup-middle">
              <p>You’ve earned</p>
              <p style={{ color: "#FF8A00" }}>
                <span>
                  <Image
                    src={Coin}
                    alt="Readiness"
                    className="progress-show"
                    width={25}
                    height={25}
                  />
                  +100
                </span>{" "}
                discovery coins.
              </p>
            </div>

            <div
              className="quest-multibox"
              style={{ position: "relative", top: "-40px" }}
            >
              <div className="quest-multibox1">
                <Image src={Accuracy} alt="Accuracy" />
                <span>50%</span>
                <p>Accuracy</p>
              </div>

              <div className="quest-multibox2">
                <Image src={Correct} alt="Correct" />
                <span>4/8</span>
                <p>Correct</p>
              </div>

              <div className="quest-multibox3">
                <Image src={Time} alt="Time" />
                <span>4 min 5 sec</span>
                <p>Time spent</p>
              </div>
            </div>
            <button
              className="continue-btn"
              style={{ width: "100%", position: "relative", top: "-10px" }}
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {/* Video Popup */}
      {showVideoPopup && (
        <div className="popup-overlay">
          <div
            className="quiz-popup-box"
            style={{ minWidth: "800px", minHeight: "500px" }}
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
                style={{position:'relative'}}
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

      {/* Report Issue Popup */}
      {showReportPopup && (
        <div className="popup-overlay">
          <div className="quiz-popup-box" style={{ minWidth: "500px" }}>
            <h3 style={{ fontSize: "22", textAlign: "left" }}>
              Report an issue in this question
            </h3>
            <p style={{ fontSize: "18", textAlign: "left" }}>
              What is the issue?
            </p>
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
                  onChange={() => handleCheckboxChange("mistake_in_solution")}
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
    </div>
  );
// return(

// <div>
//   <h1>Quiz</h1>
//   <QuestionComponent
//     responses={questions}
//     currentQuestionIndex={currentQuestionIndex}
//     setCurrentQuestionIndex={setCurrentQuestionIndex}
//     handleReportClick={handleReportClick}
//   />
// </div>

// );
};

export default Quiz;
