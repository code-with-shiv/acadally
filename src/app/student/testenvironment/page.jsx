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
// import ProgressPopupTree from "../../../../public/images/studentimg/ProgressPopupTree.svg";
// Component for rendering the question and handling quiz logic ProgressPopupTree.svg
// import Loader from "../../components/studentcomponent/Loader";
import ProgressPopupTree from "../../../../public/images/studentimg/ProgressPopupTree.svg";
import ProgressConcept from "../../../../public/images/studentimg/ProgressConcept.svg";
import ProgressTree from "../../../../public/images/studentimg/ProgressNewTree.svg";
import ProgressPlant from "../../../../public/images/studentimg/ProgressNewPlant.svg";
import ProgressHalfPlant from "../../../../public/images/studentimg/ProgressHalfPlant.svg";
import ProgressFruitTree from "../../../../public/images/studentimg/ProgressFruitTree.svg";
import ProgressLamp from "../../../../public/images/studentimg/ProgressLamp.svg";

import feedback4 from "../../../../public/images/studentimg/feedbackPopupFruitTree.svg";
import feedback2 from "../../../../public/images/studentimg/feedbackPopupHalfPlant.svg";
import feedback1 from "../../../../public/images/studentimg/feedbackPopupPlan.svg";
import feedback3 from "../../../../public/images/studentimg/feedbackPopupTree.svg";

import ProficientIcon from "../../../../public/images/studentimg/ProficientIcon.svg";
import BeginnerIcon from "../../../../public/images/studentimg/BeginnerIcon.svg";
import DevelopingIcon from "../../../../public/images/studentimg/DevelopingIcon.svg";
import MasterIcon from "../../../../public/images/studentimg/MasterIcon.svg";
const Quiz = () => {
  const studentbaseUrl = process.env.NEXT_PUBLIC_STUDENT_API_URL;
  const searchParams = useSearchParams();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [showSubmitPopup, setShowSubmitPopup] = useState(false);
  const [showSavePopup, setSavePopup] = useState(false);
  const [showResultPopup, setShowResultPopup] = useState(false);
  const [responses, setResponses] = useState([]);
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
  const [mathJaxLoaded, setMathJaxLoaded] = useState(false);
  const [isPopupOpenFeedback, setIsPopupOpenFeedback] = useState(false);
  const [isPopupOpenFeedbackClt, setIsPopupOpenFeedbackClt] = useState(false);
  const chapterIdparam = searchParams.get("chapterId");
  const courseIdparam = searchParams.get("courseId");
  const sectionIdparam = searchParams.get("sectionId");
  const topicIdparam = searchParams.get("topicId");
  const popupTypeparam = searchParams.get("popupType");
  const schoolIdparam = searchParams.get("schoolId");
  const homeIdparam = searchParams.get("home");
  const statusIdparam = searchParams.get("status");
  const startGemsparam = searchParams.get("startGems");

  const chapterNameParam = searchParams.get("chapterName");
  const Topicparam = searchParams.get("topic");
  const Subjectparam = searchParams.get("subject");

  const [reviewChapterName, setReviewChapterName] = useState("");
  const [reviewTopicName, setReviewTopicName] = useState("");
  const [reviewSubjectName, setReviewSubjectName] = useState("");
  const [isBoosterPopupOpen, setIsBoosterPopupOpen] = useState(false);
  const [reportedQuestionId, setReportedQuestionId] = useState(0);
  // const isFirstRender = useRef(true);
  const [isFirstRender, setIsFirstRender] = useState(1);
  // console.log("================================",)
  const [feedbackData, setFeedbackData] = useState([]);
  const [titleFeedback, setTitleFeedback] = useState('');
  const [feedbackType, setFeedbackType] = useState('');
  const [studentData, setStudentData] = useState();
  const [showReportPopup, setShowReportPopup] = useState(false);
  const router = useRouter();

  const [validSequenceClt, setValidSequenceClt] = useState([]);
  const [progressClt, setProgressClt] = useState(0);
 


  const imageMap = {
    0: ProgressPlant,
    1: ProgressHalfPlant,
    2: ProgressTree,
    3: ProgressFruitTree,
  };
  console.log('feedbackData11', feedbackData);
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

  const startPaaTest = async () => {
    // console.log('paa',paa);
    // setIsLoader(true);
    setIsBoosterPopupOpen(true);
    console.log('feedbackData', feedbackData);
    const formattedList = feedbackData?.topic_lu;
    try {

      const response = await axiosInstance.post('/test_generator/start_paa', {
        section_id: feedbackData?.section_id,
        course_id: feedbackData?.course_id,
        chapter_id: feedbackData?.chapter_id,
        topic_id: feedbackData?.topic_id,
        lu_ids: formattedList,
        subject_name: reviewSubjectName,
        chapter_name: reviewChapterName,
        topic_name: reviewTopicName,
      });
      // setIsBoosterPopupOpen(false);
      // console.log('responseresponse',response);

      if (response.data.status == 'Success') {
        localStorage.removeItem('paa');
        localStorage.setItem('paa', JSON.stringify(response.data));

        router.push(
          `/student/booster?&home=${homeId}`
        );
        // setIsLoader(false);
        setIsBoosterPopupOpen(false);
        // setIsBoosterPopupOpen(false);
      }

      console.log('PAA Test Started:', response.data);
    } catch (error) {
      setIsBoosterPopupOpen(false);
      // setIsLoader(false);
      // setIsBoosterPopupOpen(false);
      console.error('Error starting PAA test:', error);
    }
  };

  const handleTextareaChange = (e) => {
    setTextareaValue(e.target.value);
  };

  useEffect(() => {
    const fetchStudentInfo = async () => {
      try {
        const response = await axiosInstance.get(
          "studentapis/get_student_info"
        );
        if (response.data.status == "Success") {
          setStudentData(response.data.data);
          console.log('response.data.data.studnet_id', response.data.data.student_id)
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
    console.log('studentData', studentData);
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
    console.log('description', description);

    let questionValue = `RQ - ${reportedQuestionId}`
    let quiz_type =
      popupType == "Quest"
        ? "PE"
        : popupType == "Milestone"
          ? "CLT"
          : popupType == "Readiness"
            ? "CRQ"
            : "";
    // console.log('data',data);
    // popupType
    //    const formData = new FormData();
    //   formData.append("userid", studentData?.student_id || "");
    //   formData.append("class", studentData?.section_name || "");
    //   formData.append("is_parent", "No");
    //   formData.append("email", studentData?.email || "");
    //   formData.append("school",studentData?.school_name || "");
    //   formData.append("chapter", "selectedChapter?.label" || "");
    //   formData.append("topic", "selectedTopic?.label" || "");
    //   formData.append("activities", "data?.data?.test?.quiz_type" || "");
    //   formData.append("subject", questionValue || "");
    //   formData.append("status", "Open");
    //   formData.append("priority", "");
    //   formData.append("issue_type", "Content");
    //   formData.append("name", studentData?.first_name + studentData?.last_name);
    //   formData.append("description", description || "");
    //   formData.append("subjects", "selectedSubject?.label" || "");

    //   formData.forEach((value, key) => {
    //     console.log(`${key}:`, value);
    // });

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

    formData.forEach((value, key) => {
      console.log(`${key}:`, value);
    });

    try {
      const response = await axiosInstance.post('/onboarding/add_ticket/', formData, {
        headers: {
          "Content-Type": "multipart/form-data",  // ✅ Ensures correct format for file uploads
        },
      });
      console.log('responseresponse', response);
      setShowReportPopup(false); // Close the popup
    } catch (error) {
      console.error("Error submitting the issue:", error);
    }
  };
  // localStorage.removeItem(`quizResponses_${quizKey}`);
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
    popupType
  ]);

  useEffect(() => {
    let userid = localStorage.getItem("user_id");
    console.log('userid', userid);
    if (topicId > 0) {
      let key = `${userid}_${schoolId}_${chapterId}_${topicId}_${popupType}`;
      setQuizKey(key);
    } else {
      let key = `${userid}_${schoolId}_${chapterId}_${topicId}_${popupType}`;
      setQuizKey(key);
    }
  }, [schoolId, topicId, chapterId]);
  console.log('quizKey', quizKey);
  if (typeof window !== "undefined") {
    const point = localStorage.getItem("reward_awarded");
    console.log('point', point);
  }

  // localStorage.removeItem(
  //   `quizResponses_${quizKey}`
  // );
  // useEffect(() => {
  //   if (isFirstRender.current) {
  //     isFirstRender.current = false;
  //     return;
  //   }

  //   const fetchData = async () => {
  //     const apiParams = {
  //       test_type:
  //         popupType == "Quest"
  //           ? "PE"
  //           : popupType == "Milestone"
  //           ? "CLT"
  //           : popupType == "Readiness"
  //           ? "CRQ"
  //           : "",
  //       chapter_id: parseInt(chapterId, 10),
  //       section_id: parseInt(sectionId, 10),
  //       course_id: parseInt(courseId, 10),
  //       school_id: parseInt(schoolId, 10),
  //       topic_id: parseInt(topicId, 10),
  //       required_gems:parseInt(startGems, 10),
  //     };
  //     try {
  //       const response = await axiosInstance.get(
  //         `studentapis/gen_or_get_save_data`,
  //         { params: apiParams } // Pass the variable here
  //       );
  //       console.log('quiz response',response);
  //       setQuizTitle(response.data.data.name);
  //       const convertQuestions = (data) => {
  //         return data.data.record.map((question) => {
  //           const { question_id, qdata, option, time_taken } = question;
  //           const { question: questionText, options } = qdata;
  //           // Extract the options from the object and clean the HTML tags
  //           const optionsArray = Object.values(options).map((option) =>
  //             option.replace(/<[^>]+>/g, "").trim()
  //           );
  //           return {
  //             questionId: question_id.toString(),
  //             selectedOption: option,
  //             timeTaken: time_taken,
  //             question: questionText.replace(/<[^>]+>/g, "").trim(),
  //             options: optionsArray,
  //             answer: optionsArray[0], // Assume the first option is the correct answer, modify based on your logic
  //           };
  //         });
  //       };

  //       const questionsdata = convertQuestions(response.data);
  //       const extractedData = questionsdata.map(
  //         ({ questionId, selectedOption, timeTaken }) => ({
  //           questionId,
  //           selectedOption,
  //           timeTaken,
  //         })
  //       );

  //       const storedResponses = localStorage.getItem(
  //         `quizResponses_${quizKey}`
  //       );
  //       console.log('quiz storedResponses',storedResponses);
  //       if (!storedResponses || storedResponses.length < 1) {
  //         localStorage.setItem(
  //           `quizResponses_${quizKey}`,
  //           JSON.stringify(extractedData)
  //         );
  //       }
  //       setQuestion(questionsdata);
  //       setTestData(response.data); // Update the state with the fetched data
  //     } catch (err) {
  //       console.error("Error fetching test data:", err);
  //       setError(err.message); // Capture error message
  //     }
  //   };

  //   if (schoolId > 0 && courseId > 0 && chapterId > 0 && sectionId > 0 && topicId > 0 && popupType !== null) {
  //     fetchData();
  //   }

  // }, [
  //   schoolId,
  //   chapterId,
  //   sectionId,
  //   courseId,
  //   topicId,
  //   popupType,
  //   quizKey,
  // ]); // Empty dependency array ensures the effect runs only once
  useEffect(() => {
    // if (isFirstRender) {
    //   setIsFirstRender(false); // Update state to prevent further skips
    //   return;
    // }

    const fetchData = async () => {
      const apiParams = {
        test_type:
          popupType === "Quest"
            ? "PE"
            : popupType === "Milestone"
              ? "CLT"
              : popupType === "Readiness"
                ? "CRQ"
                : "",
        chapter_id: parseInt(chapterId, 10),
        section_id: parseInt(sectionId, 10),
        course_id: parseInt(courseId, 10),
        school_id: parseInt(schoolId, 10),
        topic_id: parseInt(topicId, 10),
        required_gems: parseInt(startGems, 10),
      };

      try {
        const response = await axiosInstance.get(
          `studentapis/gen_or_get_save_data`,
          { params: apiParams }
        );
        console.log("quiz response", response);
        if (response?.data?.data?.submit_flag == true) {
          let redirectValue;
          if(popupType == "CRQ"){
            redirectValue = `${chapterId}1`;
          }else if(popupType == "CLT"){
            redirectValue = `${chapterId}0`;
          }else{
            redirectValue = `${topicId}1`;
          }
          if (homeId == 1) {
            router.push(`/student?courseId=${courseId}&chapterId=${redirectValue}`);
          } else if (homeId == 2) {
            router.push(`/student/progresschapter?courseid=${courseId}&chapterid=${chapterId}`);
          } else {
            router.push(`/student/progresschapter?courseid=${courseId}&chapterid=${chapterId}`);
          }
          return;
        }
        setQuizTitle(response.data.data.name);

        const convertQuestions = (data) => {
          return data.data.question_data.map((questionsvalue) => {
            const { question_id, question, option, time_taken, options, answer, is_latex } = questionsvalue;
            console.log('questionquestionquestion', question);
            // const { question: question, options } = question;
            // const optionsArray = Object.values(options).map((opt) =>
            //   opt.replace(/<[^>]+>/g, "").trim()
            // );
            const optionsArray = Object.values(options).map((opt) =>
              opt
            );
            return {
              questionId: question_id.toString(),
              selectedOption: option,
              timeTaken: time_taken,
              question: question,
              is_latex: is_latex,
              // question: question.replace(/<[^>]+>/g, "").trim(),
              options: optionsArray,
              // answer: optionsArray[0], // Modify logic as needed
              answer: answer, // Modify logic as needed
            };
          });
        };

        const questionsdata = convertQuestions(response.data);
        const extractedData = questionsdata.map(
          ({ questionId, selectedOption, timeTaken }) => ({
            questionId,
            selectedOption,
            timeTaken,
          })
        );
        console.log('questionsdataquestionsdata', questionsdata);
        console.log('extractedDataextractedData', extractedData);
        const storedResponses = localStorage.getItem(`quizResponses_${quizKey}`);
        console.log("quiz storedResponses", storedResponses);

        if (!storedResponses || storedResponses.length < 1) {
          localStorage.setItem(`quizResponses_${quizKey}`, JSON.stringify(extractedData));
        }

        setQuestion(questionsdata);
        setTestData(response.data);
      } catch (err) {
        console.error("Error fetching test data:", err);
        setError(err.message);
      }
    };

    // isFirstRender && schoolId > 0 && courseId > 0 && chapterId > 0 && sectionId > 0 && topicId > 0 && popupType !== null

    if (schoolId > 0 && courseId > 0 && chapterId > 0 && sectionId > 0 && popupType !== null) {
      setIsFirstRender(false);
      fetchData();
    }
  }, [isFirstRender, schoolId, chapterId, sectionId, courseId, topicId, popupType, quizKey]);
  useEffect(() => {
    // When using better-react-mathjax, typesetting is handled by the MathJaxContext
    // We only need to manually trigger typesetting in special cases
    const timer = setTimeout(() => {
      if (window.MathJax && typeof window.MathJax.typesetPromise === 'function') {
        window.MathJax.typesetPromise()
          .catch((err) => console.error("MathJax typesetting failed:", err));
      }
    }, 100); // Small delay to ensure content is rendered
    
    return () => clearTimeout(timer);
  }, [currentQuestionIndex, questions]);
  // Handle next question
  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOptionIndex(null);
    } else {
      const finalData = JSON.parse(
        localStorage.getItem(`quizResponses_${quizKey}`)
      );
      // Ensure finalData is an array before calling .some()
      if (Array.isArray(finalData)) {
        const hasNegativeSelection = finalData.some(
          (item) => item.selectedOption < 0
        );
        setResponsesCheck(hasNegativeSelection);
      } else {
        console.error("finalData is not an array");
      }
      setShowSubmitPopup(true);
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
  const handleContinue = () => {
    // setIsLoader(true);
    setShowSubmitPopup(false);
    setShowResultPopup(false);

    console.log('feedbackType', feedbackType);

    // let quiz_type =
    //   popupType == "Quest"
    //     ? "PE"
    //     : popupType == "Milestone"
    //     ? "CLT"
    //     : popupType == "Readiness"
    //     ? "CRQ"
    //     : "";

    if (popupType == 'Quest' || popupType == 'Readiness') {
      setIsPopupOpenFeedback(true);
    } else if (popupType == 'Milestone') {
      setIsPopupOpenFeedbackClt(true);
    }


    // router.push(
    //   `/student/feedback?school_id=${schoolId}&section_id=${sectionId}&course_id=${courseId}&test_type=${popupType}&chapter_id=${chapterId}&topic_id=${topicId}&home=${homeId}&status=${status}`
    // );

  };

  const handleSaveQuiz = async (value) => {
    setIsLoader(true);
    let quiz_type =
      popupType == "Quest"
        ? "PE"
        : popupType == "Milestone"
          ? "CLT"
          : popupType == "Readiness"
            ? "CRQ"
            : "";
    let chapter_id = parseInt(chapterId, 10);
    let section_id = parseInt(sectionId, 10);
    let course_id = parseInt(courseId, 10);
    let school_id = parseInt(schoolId, 10);
    let topic_id = parseInt(topicId, 10);

    let quizpoint = 0;
    if (typeof window !== "undefined") {
      quizpoint = localStorage.getItem("reward_awarded");
    }
    const storedResponsessubmit = localStorage.getItem(
      `quizResponses_${quizKey}`
    );
    let submitparsedResponses = [];
    let submitquizres = [];
    if (storedResponsessubmit) {
      submitparsedResponses = JSON.parse(storedResponsessubmit);
      submitquizres = submitparsedResponses.map(
        ({ questionId, selectedOption, timeTaken }) => ({
          question_id: Number(questionId),
          option: selectedOption,
          time_taken: timeTaken,
        })
      );
    }

    const payload = {
      school_id: school_id,
      section_id: section_id,
      course_id: course_id,
      chapter_id: chapter_id,
      topic_id: topic_id,
      reward_point: Number(quizpoint),
      sequence: "",
      submit_flag: value,
      test: {
        quiz_type: quiz_type,
        responses: submitquizres,
      },
    };
    try {
      const response = await axiosInstance.post(
        "studentapis/submit_test",
        payload,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (value) {
        localStorage.setItem("quizfeedback", JSON.stringify(response.data));
        setTitle(response.data.data.title);
        console.log('response.data.data.feedback', response.data.data.feedback)
        setFeedbackData(response.data.data.feedback);


        const totaltopiccount = response.data.data.feedback.topic_bar.length;
        console.log("totaltopiccount", totaltopiccount);
        // Count occurrences of "no_attempt"
        const noAttemptCount = response.data.data.feedback.topic_bar.filter(
          (topic) => topic == -1
        ).length;

        // Subtract "no_attempt" count
        const finalCount = totaltopiccount - noAttemptCount;
        console.log("finalCount", finalCount);

        const progressPercentage =
          totaltopiccount == 0 ? 0 : (finalCount / totaltopiccount) * 100;
        const validSequence = response.data.data.feedback.topic_bar.filter((num) =>
          [0, 1, 2, 3].includes(num)
        );
        console.log("progressPercentage", progressPercentage);
        console.log("validSequence", validSequence);

        setValidSequenceClt(validSequence);
        setProgressClt(progressPercentage);

        setFeedbackType(response.data.data.quiz_type);
        setPopupCoin(response.data.data.coins);
        let accuracy_num = response.data.data.accuracy * 100;
        let accuracy_nums = parseFloat(accuracy_num.toFixed(2));
        setPopupAccuracy(accuracy_nums);
        setPopupTotal(response.data.data.total);
        setPopupCorrect(response.data.data.correct);
        setPopupTime(response.data.data.total_time);
        setShowResultPopup(true);
        setIsPopupOpenFeedback(false);
        setIsLoader(false);
        setCoinValue(response.data.data.balance.total_coins);
        setTargetCoins(
          response.data.data.balance.total_coins + response.data.data.coins
        );
      } else {
        setShowResultPopup(false);
        setIsLoader(true);

        // const redirectValue = quiz_type == "CRQ" ? 1 : 0 ;

        let redirectValue;
        if(quiz_type == "CRQ"){
          redirectValue = `${chapter_id}1`;
        }else if(quiz_type == "CLT"){
          redirectValue = `${chapter_id}0`;
        }else{
          redirectValue = `${topic_id}1`;
        }

        if (homeId == 1) {
          router.push(`/student?courseId=${course_id}&chapterId=${redirectValue}&status=${status}`);
        } else if (homeId == 2) {
          router.push(`/student/progresschapter?courseid=${course_id}&chapterid=${chapter_id}`);
        } else {
          router.push(`/student/progresschapter?courseid=${course_id}&chapterid=${chapter_id}&tab=performance`);
        }

      }
    } catch (error) {
      if (error.response && error.response.status === 409) {
        console.log("Handled 409 error as successful response");
        // Treat 409 as 200, proceed with the success logic
        if (value) {
          setShowResultPopup(true);
        } else {
          setShowResultPopup(false);
        }
      } else {
        // Handle other errors (network issues, server errors, etc.)
        console.error("Error submitting quiz:", error);
      }
    }
  };

  useEffect(() => {
    const storedResponses = localStorage.getItem(`quizResponses_${quizKey}`);
    if (storedResponses) {
      const parsedResponses = JSON.parse(storedResponses);
      setResponses(parsedResponses);
      for (let i = questions.length - 1; i >= 0; i--) {
        const { questionId } = questions[i]; // Current question's questionId
        // Find the corresponding response in parsedResponses
        const matchingResponse = parsedResponses.find(
          (response) => response.questionId == questionId
        );
        if (matchingResponse && matchingResponse.timeTaken > 0) {
          // selectedOption
          const questionIndex = questions.findIndex(
            (question) => question.questionId === questionId
          );

          if (matchingResponse) {
            setCurrentQuestionIndex(questionIndex);
            break; // Stop after finding the first match (from the end)
          }
        }
      }
    }
  }, [quizKey, questions]);

  
  const handleCheckBox = (index, clickRes = "") => {
    const endTime = Date.now(); // Record the time when leaving the current question
    const timeTaken = Math.max(
      Math.floor((endTime - questionStartTime) / 1000),
      1
    );
    const questionId = questions[currentQuestionIndex].questionId;
    setQuestionStartTime(Date.now());
    setResponses((prevResponses) => {
      const updatedResponses = [...prevResponses];
      const existingResponseIndex = updatedResponses.findIndex(
        (response) => response.questionId === questionId
      );
      if (existingResponseIndex >= 0) {
        if (!(clickRes == "skip")) {
          updatedResponses[existingResponseIndex].selectedOption = index;
        }
        updatedResponses[existingResponseIndex].timeTaken =
          (updatedResponses[existingResponseIndex].timeTaken || 0) + timeTaken;
      } else {
        // Add a new response
        updatedResponses.push({ questionId, selectedOption: index, timeTaken });
      }

      // Persist updated responses to localStorage
      localStorage.setItem(
        `quizResponses_${quizKey}`,
        JSON.stringify(updatedResponses)
      );
      setQuestionStartTime(Date.now());
      return updatedResponses;
    });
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


  //   useEffect(() => {
  //     const fetchFeedback = async () => {
  //       try {
  //         const response = await axiosInstance.get("/studentapis/get_feedback", {
  //           params: {
  //             course_id: 1,
  //             section_id: 2,
  //             chapter_id: 139,
  //             topic_id: 1,
  //             test_type: "PE",
  //           },
  //         });
  // console.log('get_feedback', response);
  //         // setFeedback(response.data);

  //         if(response.status == 200) {
  //           setFeedbackData(response.data);
  //           setTitleFeedback(response.data.title);

  //         }

  //       } catch (err) {
  //         console.error("Error fetching feedback:", err);
  //         // setError(err.message);
  //       }
  //     };

  //     fetchFeedback();
  //   }, []);
  // Hook for MathJax re-rendering
  // useEffect(() => {
  //   // With better-react-mathjax, typesetting is handled automatically
  //   // when MathJax components are rendered or updated
  //   // No need to manually call typesetPromise

  //   // If you need to force typesetting, you can use the MathJaxContext's API
  //   // but this is generally not necessary
  // }, [currentQuestionIndex]);



  // const processMathJaxContent = (inputString) => {
  //   if (!inputString) return [];
  //   const cleanedInput = inputString
  //     .replace("\\begin{aligned}", "")
  //     .replace("\\end{aligned}", "")
  //     .replaceAll("&", "")
  //     .trim();
  //   return cleanedInput.split("\\\\").map((line) => `\\(${line.trim()}\\)`);
  // };

  // const processMathJaxContent = (inputString) => {
  //   if (!inputString) return [];

  //   const cleanedInput = inputString
  //     .replace("\\begin{aligned}", "")
  //     .replace("\\end{aligned}", "")
  //     .replaceAll("&", "")
  //     .trim();

  //   return [`\\(${cleanedInput}\\)`]; // Returning an array with a single formatted string
  // };

 

  console.log('data', responses);

  const handlereview = () => {
    setIsLoader(true);
    console.log("handleReview");
    let quiz_type =
      popupType == "Quest"
        ? "PE"
        : popupType == "Milestone"
          ? "CLT"
          : popupType == "Readiness"
            ? "CRQ"
            : "";

    router.push(
      `/student/reviewmyattempt?school_id=${schoolId}&section_id=${sectionId}&course_id=${courseId}&test_type=${quiz_type}&chapter_id=${chapterId}&home=${homeId}&topic_id=${topicId}&status=${status}`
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
            if(quiz_type == "CRQ"){
              redirectValue = `${chapterId}1`;
            }else if(quiz_type == "CLT"){
              redirectValue = `${chapterId}0`;
            }else{
              redirectValue = `${topicId}1`;
            }
    if (homeId == 1) {
      router.push(`/student?courseId=${courseId}&chapterId=${redirectValue}&status=${status}`);
    } else if (homeId == 2) {
      router.push(`/student/progresschapter?courseid=${courseId}&chapterid=${chapterId}`);
    } else {
      router.push(`/student/progresschapter?courseid=${courseId}&chapterid=${chapterId}&tab=performance`);
    }

    // router.push(`/student?courseId=${courseId}&chapterId=${chapterId}&status=${status}`);
  };

  // useEffect(() => {
  //   const fetchStudentInfo = async () => {
  //     try {
  //       const response = await axiosInstance.get(
  //         "studentapis/get_student_info"
  //       );
  //       if (response.data.status == "Success") {
  //         setStudentData(response.data.data);
  //         console.log('response.data.data.studnet_id',response.data.data.student_id)
  //       }
  //     } catch (err) {
  //       console.error("Error fetching student info:", err);
  //       // setError(err.message);
  //     } finally {
  //       // setIsLoading(false);
  //     }
  //   };
  //   fetchStudentInfo();
  // }, []);

  const handleReportClick = () => {
    // setTextareaValue("");
    const currentQuestion = questions[currentQuestionIndex];
    console.log('currentQuestion', currentQuestion.questionId);

    setReportedQuestionId(currentQuestion.question_id);
    setShowReportPopup(true); // Open modal
    // Report
  };



  // const processMathJaxContent = (inputStrings) => {
  //   if (!inputStrings) return [];

  //   const cleanedInput = inputStrings
  //     .replace("\\begin{aligned}", "")
  //     .replace("\\end{aligned}", "")
  //     .replaceAll("&", "")
  //     .trim(); // Remove spaces;

  //   // Split by line breaks (\\)
  //   return cleanedInput.split("\\\\").map((line) => `\\(${line}\\)`);
  // };

//   useEffect(() => {
//     if (window.MathJax) {
//       window.MathJax.typesetPromise().catch((err) =>
//         console.error("MathJax typesetting failed:", err)
//       );
//     }
//   }, [currentQuestionIndex]);
// console.log('currentQuestionIndex',currentQuestionIndex);

//   if (questions < 1) {
//     return <Loader />;
//   }

// useEffect(() => {
//   const loadMathJax = () => {
//     if (window.MathJax) {
//       console.log("MathJax Found!");
//       if (typeof window.MathJax.typesetPromise === "function") {
//         console.log("MathJax is Ready!");
//         window.MathJax.typesetPromise()
//           .then(() => setMathJaxLoaded(true)) // Mark MathJax as loaded
//           .catch((err) => console.error("MathJax typesetting failed:", err));
//       } else {
//         console.warn("MathJax is not fully ready. Retrying...");
//         setTimeout(loadMathJax, 500); // Retry after 500ms
//       }
//     } else {
//       console.warn("MathJax is not loaded yet. Waiting...");
//       setTimeout(loadMathJax, 500); // Retry after 500ms
//     }
//   };

//   loadMathJax();
// }, [currentQuestionIndex]);


// Show loader if MathJax is still loading or no questions available
if ( questions.length < 1) {
  return <Loader />;
}

  const mathJaxConfig = {
    tex: {
      inlineMath: [["$", "$"], ["\\(", "\\)"]],
      displayMath: [["$$", "$$"], ["\\[", "\\]"]],
      processEscapes: true
    },
    svg: {
      fontCache: 'global'
    },
    startup: {
      typeset: true
    }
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
            {/* <div className="question-navigation"> */}
            <div>
              {questions.map((_, index) => (
                // <>
                <button
                  key={index}
                  className={`${index == currentQuestionIndex ? "active" : ""
                    } ${responses.some(
                      (item) =>
                        item.questionId == questions[index].questionId &&
                        item.timeTaken > 0
                    )
                      ? ` ${responses.some(
                        (item) =>
                          item.questionId == questions[index].questionId &&
                          item.selectedOption > -1
                      )
                        ? "orange"
                        : "light-orange"
                      }`
                      : "nav-btn"
                    }`}
                  onClick={() => {
                    setCurrentQuestionIndex(index);
                    handleCheckBox(-1, "skip");
                  }}
                  disabled={`${responses.some(
                    (item) =>
                      item.questionId == questions[index].questionId &&
                      item.timeTaken < 1
                  )
                    ? true
                    : ""
                    }`}
                >
                  {index + 1}
                </button>


                // </>
              ))}
              {/* <span onClick={handleReportClick} style={{ cursor: "pointer" }}>
                <FiFlag style={{ color: "#FD6845" }} /> Report
              </span> */}
            </div>
            <div className="question-section-report"><span onClick={handleReportClick} style={{ cursor: "pointer" }}>
              <FiFlag style={{ color: "#FD6845" }} /> Report
            </span></div>
          </div>

          <div className="question-box">
            {/* <p className="question" dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(
                  questions[currentQuestionIndex].question
                ),
              }}>
            </p> */}


            <>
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
                        < div className="question" key={index} style={{ marginBottom: "5px" }}>

                          <MathJax dangerouslySetInnerHTML={{ __html: qItem.content }}></MathJax>
                        </div>
                      </div>
                    ) : (
                      <p className="question"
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
            </>
            <div className="options">
              {questions[currentQuestionIndex].options.map((option, index) => (
                <div
                  key={index}
                  className={`option-card ${responses.find(
                    (response) =>
                      response.questionId ===
                      questions[currentQuestionIndex].questionId
                  )?.selectedOption === index
                    ? "selected"
                    : ""
                    }`}
                  onClick={() => {
                    setSelectedOptionIndex((prevIndex) => {
                      let value = -1;
                      const currentResponse = responses.find(
                        (response) =>
                          response.questionId ==
                          questions[currentQuestionIndex].questionId
                      );
                      console.log('response.questionId', responses);
                      console.log('questions[currentQuestionIndex].questionId', questions[currentQuestionIndex].questionId);
                      console.log('currentResponse', currentResponse);
                      console.log('prevIndex', prevIndex);

                      if (prevIndex == null || prevIndex == undefined) {
                        console.log('currentResponse1', currentResponse);
                        if (currentResponse) {
                          console.log('currentResponse2', currentResponse);
                          if (currentResponse.selectedOption == index &&
                            currentResponse.selectedOption > -1
                          ) {
                            console.log('currentResponse3', currentResponse);
                            value = -1;
                          } else {
                            console.log('currentResponse4', index);
                            value = index;
                          }
                        } else {
                        }
                      } else if (currentResponse.selectedOption !== index) {
                        console.log('currentResponse5', index);
                        value = index;
                      } else {
                        console.log('handleCheckBoxhandleCheckBox', value);
                      }
                      // Return the new index
                      handleCheckBox(value);
                      console.log('handleCheckBox', value);
                      return value;
                    });
                  }}
                >
                  <span className="option-label-box">
                    {String.fromCharCode(65 + index)}
                  </span>
                  {/* <span className="option-text" dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(
                  option
                ),
              }}>
                
              </span> */}
                  <>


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
                            <div style={{ marginBottom: "5px" }}>
                                  <MathJax dangerouslySetInnerHTML={{ __html: optionchild.content }}></MathJax>
                                </div>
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
                  </>
                </div>
              ))}
            </div>
          </div>

          <div className="button-section">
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
              className={`${responses.find(
                (response) =>
                  response.questionId ==
                  questions[currentQuestionIndex].questionId
              )?.selectedOption > -1
                ? "selected-btn"
                : "next-btn"
                }`}
              onClick={() => {
                handleCheckBox(-1, "skip");
                handleNextQuestion();
              }}
            >
              {currentQuestionIndex === questions.length - 1
                ? "Submit Quiz"
                : "Next Question"}
            </button>
          </div>
          {/* {isLoader ? <Loader /> : ""} */}
        </div>
        {
          showSubmitPopup && (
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
          )
        }
        {
          showSavePopup && (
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
          )
        }

        {/* Result Popup */}
        {
          showResultPopup && (
            <div className="popup-overlay">
              <div
                className="quiz-popup-box"
                style={{ width: "450px", maxHeight: '95vh' }}
              >
                <div style={{ display: "flex", justifyContent: "right" }}>
                  <div className="cod-1" style={{ width: "20%" }}>
                    <Image src={Coin} alt="Coin Icon" width={20} height={20} />
                    <span style={{ fontSize: '13px', fontWeight: '700' }}>{coinValue}</span>
                  </div>
                </div>
                <h3 style={{ color: "#FF8A00", fontSize: '' }}>{popupType} Completed!</h3>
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
                  <p style={{ fontSize: '18px' }} >You&apos;ve earned</p>
                  <p style={{ color: "#FF8A00", fontSize: '16px' }}>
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
          )
        }

        {
          isPopupOpenFeedback && (
            <div className="modal-overlay">
              <div
                className="progress-modal-content"
                onClick={(e) => e.stopPropagation()}
              >
                {/* FeedbackData */}
                <h2>{popupTitle}</h2>
                <div className="button-icon">
                  <Image
                    src={
                      feedbackData.icon_tag == "developing"
                        ? feedback2
                        : feedbackData.icon_tag == "proficient"
                          ? feedback3
                          : feedbackData.icon_tag == "beginner"
                            ? feedback1
                            : feedbackData.icon_tag == "master"
                              ? feedback4
                              : feedback1 // Default fallback
                    }
                    alt="Boost Icon"
                    width={180}
                    height={180}
                  />

                </div>
                <div className="progressPopupContent">
                  <h3>{feedbackData.feedback_msg}</h3>

                  <div className="progressConceptList">
                    {feedbackData?.lu_list.length > 0 ? (
                      <>
                        <div className="progressConceptBox">
                          <Image
                            src={ProgressConcept}
                            alt="Boost Icon"
                            width={30}
                            height={30}
                          />
                          <p>Concepts that need practice:</p>
                        </div>

                        {feedbackData.lu_list.map((item, index) => (
                          <p key={index}>{item.lu_name}</p>
                        ))}
                      </>
                    ) : null}
                  </div>


                  {/* {feedbackData?.quiz_type === "PE" && feedbackData?.lu_list.length > 0 &&(
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button className="progressBooster" onClick={startPaaTest}>
                  Boost
                  <Image
                    src={ProgressLamp}
                    alt="Boost Icon"
                    width={20}
                    height={20}
                    className="button-icon"
                  />
                </button>
              </div>
)} */}
                  {feedbackData?.quiz_type == "PE" && feedbackData?.topic_lu?.length > 0 && (
                    <div style={{ display: "flex", justifyContent: "flex-end" }}>
                      <button className="progressBooster" onClick={startPaaTest}>
                        Boost
                        <Image
                          src={ProgressLamp}
                          alt="Boost Icon"
                          width={20}
                          height={20}
                          className="button-icon"
                        />
                      </button>
                    </div>
                  )}


                </div>
                <div className="quiz-popup-btn">
                  <button className="cancel-btn" onClick={handleGoHome}>Go to journey</button>
                  <button className="yes-btn" onClick={handlereview}>Review my attempt</button>
                </div>
              </div>
            </div>
          )
        }


        {
          isPopupOpenFeedbackClt && (
            //       <div className="modal-overlay" onClick={() => setIsPopupOpen(false)}>
            //         <div className="progress-modal-content" onClick={(e) => e.stopPropagation()}>
            //           <h2>{popupTitle}</h2>
            //           <div className="progressPopupContent">
            //             <h3>{feedbackData.feedback_msg}</h3>

            //             <div className="progressConceptList">
            //               {feedbackData?.lu_list.length > 0 ? (
            // <>
            //             <div className="progressConceptBox">
            //               <Image
            //                 src={ProgressConcept}
            //                 alt="Boost Icon"
            //                 width={30}
            //                 height={30}
            //               />
            //               <p>Concepts that need practice:</p>
            //             </div>

            //       {feedbackData.lu_list.map((item, index) => (
            //         <div key={index} className="dfjs" style={{ gap: '5px', marginBottom: '5px' }}>
            //           <div className="progress-icon">
            //             <Image
            //               src={
            //                 item.lu_status == "developing"
            //                   ? DevelopingIcon
            //                   : item.lu_status == "proficient"
            //                   ? ProficientIcon
            //                   : item.lu_status == "beginner"
            //                   ? BeginnerIcon
            //                   : item.lu_status == "master"
            //                   ? MasterIcon
            //                   : BeginnerIcon // Default fallback
            //               }
            //               alt="Proficient Icon"
            //             />
            //           </div>
            //           <p style={{ width: '100%' }}>{item.lu_name}</p>
            //         </div>
            //       ))}
            //     </>
            //   ) : null}

            //             </div >
            //           </div>
            //           <div className="quiz-popup-btn">
            //           <button className="cancel-btn" onClick={handleGoHome}>Go to journey</button>
            //           <button className="yes-btn" onClick={handlereview}>Review my attempt</button>
            //           </div>
            //         </div>
            //       </div>


            <div
              className="modal-overlay"
            >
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
                        {validSequenceClt.map(
                          (num, i) => (
                            console.log("num", num),
                            (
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
                            )
                          )
                        )}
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
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{ width: `${progressClt}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="progressPopupContent" style={{ margin: "20px" }}>
                  <h3>{feedbackData.feedback_msg}</h3>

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
                          <p>Concepts that need practice:</p>
                        </div>
                        {feedbackData?.lu_list?.map((item, index) => (
                          <div className="dfjs" key={index} style={{ gap: "10px" }}>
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
                            <p>{item.lu_name}</p>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                </div>
                <div className="quiz-popup-btn" style={{ margin: "20px" }}>
                  <button className="cancel-btn" onClick={handleGoHome}>Go to journey</button>
                  <button className="yes-btn" onClick={handlereview}>Review my attempt</button>
                </div>
              </div>
            </div>
          )
        }



        {
          showReportPopup && (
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
                    I can&apos;t see the image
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
          )
        }

        {
          isBoosterPopupOpen && (
            <div className="popup-overlay">
              <div className="quiz-popup-box" style={{ width: "450px" }}>
                {/* <div className="popup-header" style={{ marginTop: '20px', padding: '10px' }}>
              <button
                className="close-btn"
                style={{ padding: '8px' }}
                onClick={() => setIsPopupOpen(false)}
              >
                <RxCross2 />
              </button>
            </div> */}
                <h3 style={{ marginBottom: '20px' }}>Hey Explorer, we are loading your progress for this topic:</h3>
                <p>{reviewTopicName}</p>
                <div className="quiz-popup-btn" style={{ marginTop: '30px' }}>
                  <div className=" customProgressWrapper">
                    <div
                      className='customProgressBar'
                      style={{
                        width: `${progress}%`,
                      }}
                    >
                      {/* {progress}% */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        }

        {isLoader ? <Loader /> : ""}

      </div >
    </MathJaxContext >
  );

};
export default Quiz;
