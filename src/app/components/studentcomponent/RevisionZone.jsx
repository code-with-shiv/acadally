"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import left from "../../../../public/images/studentimg/left.svg";
import RaiseBook from "../../../../public/images/studentimg/RaiseBook.svg";
import RevisionReview from "../../../../public/images/studentimg/revisionReview.svg";
import RevisionResume from "../../../../public/images/studentimg/revisionResume.svg";
import RevisionStart from "../../../../public/images/studentimg/revisionStart.svg";
import studentlamp from "../../../../public/images/studentimg/studentlamp.svg";
import studentlampgrey from "../../../../public/images/studentimg/studentlampgrey.svg";
import studentmaths from "../../../../public/images/studentimg/studentmaths.svg";
import studentmathsgrey from "../../../../public/images/studentimg/studentmathsgrey.svg";
import studentscience from "../../../../public/images/studentimg/studentscience.svg";
import studentsciencegrey from "../../../../public/images/studentimg/studentsciencegrey.svg";
import studentbio from "../../../../public/images/studentimg/studentbio.svg";
import studentbiogrey from "../../../../public/images/studentimg/studentbiogrey.svg";
import studentchemistry from "../../../../public/images/studentimg/studentchemistry.svg";
import studentchemistrygrey from "../../../../public/images/studentimg/studentchemistrygrey.svg";
import studentphysics from "../../../../public/images/studentimg/studentphysics.svg";
import studentphysicsgrey from "../../../../public/images/studentimg/studentphysicsgrey.svg";
import { useRouter, useSearchParams } from "next/navigation";
import Loader from "../../components/studentcomponent/Loader";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { FaBookmark, FaRegBookmark } from "react-icons/fa";
import FlashcardLI from "../../../../public/images/studentimg/flashcardLI.svg";
import StdVideo from "../../../../public/images/studentimg/stdVideo.svg";
import { MathJax, MathJaxContext } from "better-react-mathjax";
import {
  FaPlay,
  FaPlus,
  FaChevronRight,
  FaPause
} from "react-icons/fa";
import DOMPurify from 'dompurify';
import FlashcardApp from "../../components/studentcomponent/FlashcardApp";
import axiosInstance from "../../auth";

const RevisionZone = ({userData,myRevisionTests,teacherAssignedTests,subjectList,chapterList,setRstudentRecall}) => {
  const router = useRouter();
  const [isLoader, setIsLoader] = useState(false);
  const [activeTab, setActiveTab] = useState("teacher"); // "teacher" or "revision"

  // Popup states
  const [showCreatePopup, setShowCreatePopup] = useState(false);
  const [currentStep, setCurrentStep] = useState(1); // 1 for subject, 2 for chapters
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedChapters, setSelectedChapters] = useState([]);
  const [rFeedbackData, setRfeedbackData] = useState([]);
  const [showFlashcard, setShowFlashcard] = useState(false);
  const [currentRevId, setCurrentRevId] = useState(null); // Add this
const [currentSectionId, setCurrentSectionId] = useState(null); 

  // const closeFlashcard = () => {
  //   setShowFlashcard(false);
  // };
  

  // When subject changes, filter chapters
  // useEffect(() => {
  //   if (selectedSubject) {
  //     setFilteredChapters(
  //       chapterList.filter((ch) => ch.subject_name === selectedSubject)
  //     );
  //   }
  // }, [selectedSubject, chapterList]);


  // Sample subjects data
  // const subjects = [
  //   { id: 1, name: "Maths" },
  //   { id: 2, name: "Physics" },
  //   { id: 3, name: "Chemistry" },
  //   { id: 4, name: "Biology" }
  // ];

  const subjects = subjectList.map((name, idx) => ({
  id: name,
  name,
}));

  // Filter chapters by selected subject name
const getChaptersBySubject = (subjectName) => {
  return chapterList
    .filter((ch) => ch.subject_name === subjectName)
    .map((ch) => ({
      id: ch.chapter_id,
      name: ch.chapter_name,
      // Optionally, add icon logic here if you want icons per subject
    }));
};

  // Sample data for Teacher Assigned tests
  // const [teacherAssignedTests] = useState([
  //   {
  //     id: 1,
  //     title: "Revision Test - 1",
  //     subtitle: "Assigned on 5 Aug 2024",
  //     accuracy: 50,
  //     status: "reviewAttempt",
  //     topics: [
  //       "Knowing Our Numbers",
  //       "Whole Numbers", 
  //       "Playing with Numbers"
  //     ]
  //   },
  //   {
  //     id: 2, 
  //     title: "Revision Test - 2",
  //     subtitle: "Assigned on 10 Aug 2024",
  //     accuracy: 75,
  //     status: "resumeTest",
  //     topics: [
  //       "Basic Geometrical Ideas",
  //       "Understanding Elementary Shapes",
  //       "Symmetry"
  //     ]
  //   },
  //   {
  //     id: 3,
  //     title: "Revision Test - 3", 
  //     subtitle: "Assigned on 15 Aug 2024",
  //     accuracy: 90,
  //     status: "startTest",
  //     topics: [
  //       "Integers",
  //       "Fractions",
  //       "Decimals"
  //     ]
  //   }
  // ]);

  // Sample data for My Revision tests
  // const [myRevisionTests] = useState([
  //   {
  //     id: 4,
  //     title: "My Custom Test - 1",
  //     subtitle: "Created on 20 Aug 2024",
  //     accuracy: 85,
  //     status: "startTest",
  //     topics: [
  //       "Algebra",
  //       "Linear Equations",
  //       "Exponents and Powers"
  //     ]
  //   },
  //   {
  //     id: 5,
  //     title: "Practice Test - Math",
  //     subtitle: "Created on 22 Aug 2024", 
  //     accuracy: 65,
  //     status: "resumeTest",
  //     topics: [
  //       "Rational Numbers",
  //       "Practical Geometry",
  //       "Perimeter and Area"
  //     ]
  //   },
  //   {
  //     id: 6,
  //     title: "Quick Revision - Science",
  //     subtitle: "Created on 25 Aug 2024",
  //     accuracy: 0,
  //     status: "reviewAttempt",
  //     topics: [
  //       "Nutrition in Plants",
  //       "Nutrition in Animals",
  //       "Fibre to Fabric"
  //     ]
  //   },
  //   {
  //     id: 7,
  //     title: "Weekly Test - English",
  //     subtitle: "Created on 28 Aug 2024",
  //     accuracy: 78,
  //     status: "startTest",
  //     topics: [
  //       "Grammar Basics",
  //       "Comprehension",
  //       "Writing Skills"
  //     ]
  //   }
  // ]);

  // Get current tests based on active tab
  const getCurrentTests = () => {
    return activeTab === "teacher" ? teacherAssignedTests : myRevisionTests;
  };

  const handleGoBack = () => {
    setIsLoader(true);
    router.back();
  };

  const handleCreateRevisionTest = () => {
    setShowCreatePopup(true);
    setCurrentStep(1);
    setSelectedSubject("");
    setSelectedChapters([]);
  };

  const handleClosePopup = () => {
    setShowCreatePopup(false);
    setCurrentStep(1);
    setSelectedSubject("");
    setSelectedChapters([]);
  };

  const handleSubjectSelect = (subject) => {
    setSelectedSubject(subject);
  };

  const handleChapterSelect = (chapter) => {
    if (selectedChapters.find(ch => ch.id === chapter.id)) {
      // Remove if already selected
      setSelectedChapters(prev => prev.filter(ch => ch.id !== chapter.id));
    } else if (selectedChapters.length < 3) {
      // Add if under limit
      setSelectedChapters(prev => [...prev, chapter]);
    }
  };
const getCourseIdBySubject = (subjectName) => {
  const chapter = chapterList.find((ch) => ch.subject_name === subjectName);
  return chapter ? chapter.course_id : null;
};

//   const handleContinue = () => {
//     if (currentStep === 1 && selectedSubject) {
//       setCurrentStep(2);
//     } else if (currentStep === 2 && selectedChapters.length > 0) {
//       const courseId = getCourseIdBySubject(selectedSubject);
// console.log("Course ID for selected subject:", courseId);
//       // Create revision test with selected data
//       console.log("Creating revision test:", {
//         subject: selectedSubject,
//         chapters: selectedChapters
//       });
//       handleClosePopup();
//     }
//   };

const handleContinue = async () => {
  setIsLoader(true);
  if (currentStep === 1 && selectedSubject) {
    setCurrentStep(2);
    setIsLoader(false);
  } else if (currentStep === 2 && selectedChapters.length > 0) {
    setIsLoader(true);
    const courseId = getCourseIdBySubject(selectedSubject);
    // Get section_id from the first selected chapter (or however you want to select it)
    const sectionId = chapterList.find(
      (ch) => ch.chapter_id === selectedChapters[0].id
    )?.section_id;

    const chapterIds = selectedChapters.map((ch) => ch.id);

    try {
      
      await axiosInstance.post("/studentapis/initialize-revision-test",
        {
          course_id: courseId,
          section_id: sectionId,
          chapter_ids: chapterIds,
        }
      );
      // Optionally, refresh revision tests or show a success message here
      setRstudentRecall(prev => prev == 0 ? 1 : 0); 
      handleClosePopup();
    } catch (error) {
      // Handle error (show error message, etc.)
      console.error("Failed to initialize revision test", error);
    } finally {
      setIsLoader(false);
    }
  }
};

  const canContinue = () => {
    if (currentStep === 1) return selectedSubject !== "";
    if (currentStep === 2) return selectedChapters.length > 0;
    return false;
  };

  // const getRevisionIcon = (status) => {
  //   switch (status) {
  //     case "reviewAttempt":
  //       return RevisionReview;
  //     case "resumeTest":
  //       return RevisionResume;
  //     case "startTest":
  //       return RevisionStart;
  //     default:
  //       return RevisionReview;
  //   }
  // };

  // Update the getRevisionIcon function (around line 281)
const getRevisionIcon = (is_open, session_status) => {
  // Handle API-based test conditions
  if (is_open !== null && session_status !== null) {
    if (is_open === true && session_status === "active") {
      return RevisionResume; // Resume Test - paused/in-progress
    }
    if (is_open === true && session_status === "completed") {
      return RevisionReview; // Review Attempt - completed test
    }
    if (is_open === false && session_status === "active") {
      return RevisionStart; // Start Test - new test
    }
  }
  
  // Fallback for legacy status-based logic (if still needed)
  return RevisionReview; // Default fallback
};

  // const getAccuracyCircleStyle = (accuracy) => ({
  //   background: `conic-gradient(#FF8A00 ${accuracy * 3.6}deg, #e0e0e0 0deg)`
  // });

//   const handleStartTest = async (rev_id) => {
//   setIsLoader(true);
//   try {
//     const response = await axiosInstance.get(`/studentapis/get-current-question?rev_id=${rev_id}`);
//     // You can handle navigation or state update here, e.g.:
//     // router.push(`/student/revision-test/${rev_id}`);
//     // Or show the first question, etc.
//     console.log("Start Test response:", response.data);
//   } catch (error) {
//     console.error("Failed to start test", error);
//   } finally {
//     setIsLoader(false);
//   }
// };

//   const getActionButtons = (is_open = null, session_status = null) => {
//   // For API-based tests (myRevisionTests)
//   if (is_open !== null && session_status !== null) {
//     if (is_open === true && session_status === "active") {
//       return (
//         <button className="revision-btn">
//           Resume Test <FaChevronRight />
//         </button>
//       );
//     }
//     if (is_open === true && session_status === "completed") {
//       return (
//         <button className="revision-btn">
//           Review Attempt <FaChevronRight />
//         </button>
//       );
//     }
//     if (is_open === false && session_status === "active") {
//       return (
//         <button className="revision-btn">
//           Start Test <FaChevronRight />
//         </button>
//       );
//     }
//     // Add more conditions if needed
//     return null;
//   }
// };


const getActionButtons = (is_open = null, session_status = null, rev_id = null,section_id,review_name,chapter_ids = []) => {
  // For API-based tests (myRevisionTests)
  const chapterData = chapterList.find(ch => ch.chapter_id === section_id);
  const sectionId = chapterData?.section_id;
  const courseId = chapterData?.course_id; // Add course_id

  // Convert chapter_ids to string format for API call
  const chapterIdsString = Array.isArray(chapter_ids) ? chapter_ids.join(',') : chapter_ids;

  console.log("Chapter IDs for API call:", chapterIdsString);
   // Get subject name from chapter list
  const subjectName = chapterData?.subject_name || '';

  if (is_open !== null && session_status !== null) {
    if (is_open === true && session_status === "active") {
      return (
        <button className="revision-btn" 
        // onClick={() => router.push(`/student/revisiontest?revid=${rev_id}&section_id=${sectionId}`)}
        onClick={() => {
    setIsLoader(true);
    router.push(`/student/revisiontest?revid=${rev_id}&section_id=${sectionId}&review_name=${review_name}&subject_name=${encodeURIComponent(subjectName)}`);
  }}
        >
          Resume Test <FaChevronRight />
        </button>
      );
    }
    if (is_open === true && session_status === "completed") {
      return (
        <button className="revision-btn"
        onClick={() => {
    setIsLoader(true);
    router.push(`/student/revisionreview?revid=${rev_id}&section_id=${sectionId}&review_name=${review_name}&subject_name=${encodeURIComponent(subjectName)}`);
  }}
         >
          Review Attempt <FaChevronRight />
        </button>
      );
    }
    if (is_open === false && session_status === "active") {
      return (
        <button className="revision-btn" 
        onClick={()=>fetchRevisionFeedback(courseId,sectionId,rev_id,review_name,subjectName,chapterIdsString)}
        // onClick={() => router.push(`/student/revisiontest?revid=${rev_id}&section_id=${sectionId}`)}
        >
          Start Test <FaChevronRight />
        </button>
      );
    }
    // Add more conditions if needed
    return null;
  }
};
  const getPlayIcon = (test) => {
    if (test.status === "resumeTest") {
      return <FaPause />;
    }
    return <FaPlay />;
  };

  const getSubjectIcon = (subjectName) => {
  switch (subjectName.toLowerCase()) {
    case "math":
    case "maths":
      return studentmaths;
    case "science":
      return studentscience;
    case "biology":
      return studentbio;
    case "chemistry":
      return studentchemistry;
    case "physics":
      return studentphysics;
    default:
      return studentlamp; // fallback icon
  }
};


// const mathJaxConfig = {
//     tex: {
//       inlineMath: [
//         ["$", "$"],
//         ["\\(", "\\)"],
//       ],
//       displayMath: [
//         ["$$", "$$"],
//         ["\\[", "\\]"],
//       ],
//       processEscapes: true,
//     },
//     svg: {
//       fontCache: "global",
//     },
//     startup: {
//       typeset: true,
//     },
//   };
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
  }, [rFeedbackData]);

const fetchRevisionFeedback = async (courseId,sectionId,rev_id,review_name,subjectName,chapterIdsString) => {
    // if (!revId) return; // Only call when revId is available
    
    setIsLoader(true);
    // router.push(`/student/revisionreview?revid=${rev_id}&section_id=${sectionId}&review_name=${review_name}&subject_name=${encodeURIComponent(subjectName)}`);

    try {
      const response = await axiosInstance.get(`studentapis/show_flash_card?chapter_ids=${chapterIdsString}&course_id=${courseId}`);
      // const response = await axiosInstance.get(`studentapis/show_flash_card?topic_ids=314,315,316&chapter_ids=1457247480&course_id=730`);
      
      if (response?.data?.status?.toLowerCase() == "success") {
        const feedbackData = response?.data?.data?.learning_units;
        console.log("Revision feedback received:", feedbackData);
         // Store the current revision data
      setCurrentRevId(rev_id);
      setCurrentSectionId(sectionId);
        setRfeedbackData(feedbackData);
        setShowFlashcard(true);
      }

    } catch (err) {
      console.error("Error fetching revision feedback:", err);
      // Optionally show error
      // showApiError("/studentapis/rfeedback", err);
    }finally{
      setIsLoader(false);
    }
  };
  
  // fetchRevisionFeedback();
  return (
    <div className="revisionZone">
      <div className="profile-back-arrow">
        <span style={{ cursor: "pointer" }} onClick={handleGoBack}>
          <Image
            src={left}
            alt="Back Icon"
          />
        </span>
        <h4>Revision Zone</h4>
      </div>

      <div className="revision-main-container">

        <div className="revision-header">
          <div className="revision-tabs">
            {/* <button 
              className={`revision-tab ${activeTab === "teacher" ? "active" : ""}`}
              onClick={() => setActiveTab("teacher")}
            >
              Assigned by Teacher
            </button> */}
            {userData?.is_b2c !== true && (
      <button
        className={`revision-tab ${activeTab === "teacher" ? "active" : ""}`}
        onClick={() => setActiveTab("teacher")}
      >
        Assigned by Teacher
      </button>
    )}
            <button 
              className={`revision-tab ${activeTab === "revision" ? "active" : ""}`}
              onClick={() => {userData?.is_b2c == false ? setActiveTab("revision") : null}}
            style={userData?.is_b2c === true ? { cursor: "default", pointerEvents: "none"} : {}}
            >
              My Revision
            </button>
          </div>

          {(activeTab === "revision" || userData?.is_b2c === true) && (
            <button 
              className="revision-create-btn"
              onClick={handleCreateRevisionTest}
            >
              <FaPlus /> Create New Revision Test
            </button>
          )}
        </div>





        {/* <div className="revision-tests-container">

          
          {getCurrentTests().length > 0 ? (
            getCurrentTests().map((test) => (
                <div key={test.id} className="revision-test-card">
                    <div className="revision-test-header">
                        <Image
                            src={getRevisionIcon(test.status)}
                            alt="Revision Icon"
                            className="revision-header-icon"
                        />
                        <div className="revision-test-info">
                            <h3 className="revision-test-title">{test.title}</h3>
                            <p className="revision-test-subtitle">{test.subtitle}</p>
                        </div>

                        
                        {test.status === "reviewAttempt" && (
                            <div className="revision-accuracy-percentage">
                                <span className="revision-accuracy-percentage-txt">
                                    {test.accuracy}%
                                </span>
                                <p style={{ fontSize: "12px", color: "#7CB342", fontWeight: "600", margin: "0" }}>
                                    Accuracy
                                </p>
                            </div>
                        )}

                        {test.status === "resumeTest" && (
                            <button className="revision-play-icon">
                                <FaPause />
                            </button>
                        )}

                    </div>

                    <div className="revision-topics-list">
                        {test.topics.map((topic, index) => (
                            <div key={index} className="revision-topic-item">
                                <Image
                                    src={RaiseBook}
                                    alt="Raise Book Icon"
                                    className="revision-topic-icon"
                                />
                                <span>{topic}</span>
                            </div>
                        ))}
                    </div>

                    <div className="revision-action-buttons">
                    {getActionButtons(test)}
                    </div>
                </div>
            ))
          ) : (
            <div className="revision-empty-state">
              <h3>No Revision Tests Available</h3>
              <p>
                {activeTab === "teacher" 
                  ? "No tests have been assigned by your teacher yet."
                  : "Create your first revision test to get started."
                }
              </p>
            </div>
          )}
        </div> */}

        <div className="revision-tests-container">
  {userData?.is_b2c === true ? (
    myRevisionTests.length > 0 ? (
      myRevisionTests.map((test) => (
        console.log("Test data:", test), // Debugging line

        <div key={test.rev_id} className="revision-test-card">
          <div className="revision-test-header">
            <Image
              src={getRevisionIcon(test.is_open, test.session_status)}
              alt="Revision Icon"
              className="revision-header-icon"
            />
            <div className="revision-test-info">
              <h3 className="revision-test-title">{test.test_name}</h3>
              <p className="revision-test-subtitle">
                
                {test.is_open == false || test.session_status == "active" ? "Assigned on: 12 Aug 20225": "Submitted on: 12 Aug 20225"}</p>
            </div>
            {/* Conditional rendering based on status */}
            {test.is_open == true || test.session_status == "completed" && (
              <div className="revision-accuracy-percentage">
                <span className="revision-accuracy-percentage-txt">
                  {test.total_questions > 0
        ? Math.round((test.total_correct / test.total_questions) * 100)
        : 0
      }%
                </span>
                <p style={{ fontSize: "12px", color: "#7CB342", fontWeight: "600", margin: "0" }}>
                  Accuracy
                </p>
              </div>
            )}
            {test.is_open == true && test.session_status == "active" && (
              <button className="revision-play-icon">
                <FaPause />
              </button>
            )}
          </div>
          <div className="revision-topics-list">
            {test.chapter_names.map((topic, index) => (
              <div key={index} className="revision-topic-item">
                <Image
                  src={RaiseBook}
                  alt="Raise Book Icon"
                  className="revision-topic-icon"
                />
                <span>{topic}</span>
              </div>
            ))}
          </div>
          <div className="revision-action-buttons">
            {getActionButtons(test.is_open,test.session_status,test.rev_id,test.chapter_ids[0],test.test_name,test.chapter_ids)}
          </div>
        </div>
      ))
    ) : (
      <div className="revision-empty-state">
        <h3>No Revision Tests Available</h3>
        <p>Create your first revision test to get started.</p>
      </div>
    )
  ) :
  // (
  //   myRevisionTests.length > 0 ? (
  //     myRevisionTests.map((test) => (
  //       console.log("Test data:", test), // Debugging line
  //       <div key={test.rev_id} className="revision-test-card">
  //         <div className="revision-test-header">
  //           <Image
  //             src={getRevisionIcon(test.status)}
  //             alt="Revision Icon"
  //             className="revision-header-icon"
  //           />
  //           <div className="revision-test-info">
  //             <h3 className="revision-test-title">{test.test_name}</h3>
  //             <p className="revision-test-subtitle">
                
  //               {test.is_open == false || test.session_status == "active" ? "Assigned on: 12 Aug 20225": "Submitted on: 12 Aug 20225"}</p>
  //           </div>
  //           {/* Conditional rendering based on status */}
  //           {test.is_open == true || test.session_status == "completed" && (
  //             <div className="revision-accuracy-percentage">
  //               <span className="revision-accuracy-percentage-txt">
  //                 {test.total_questions > 0
  //       ? Math.round((test.total_correct / test.total_questions) * 100)
  //       : 0
  //     }%
  //               </span>
  //               <p style={{ fontSize: "12px", color: "#7CB342", fontWeight: "600", margin: "0" }}>
  //                 Accuracy
  //               </p>
  //             </div>
  //           )}
  //           {test.is_open == true && test.session_status == "active" && (
  //             <button className="revision-play-icon">
  //               <FaPause />
  //             </button>
  //           )}
  //         </div>
  //         <div className="revision-topics-list">
  //           {test.chapter_names.map((topic, index) => (
  //             <div key={index} className="revision-topic-item">
  //               <Image
  //                 src={RaiseBook}
  //                 alt="Raise Book Icon"
  //                 className="revision-topic-icon"
  //               />
  //               <span>{topic}</span>
  //             </div>
  //           ))}
  //         </div>
  //         <div className="revision-action-buttons">
  //           {getActionButtons(test.is_open,test.session_status,test.rev_id,test.chapter_ids[0],test.test_name)}
  //         </div>
  //       </div>
  //     ))
  //   ) : (
  //     <div className="revision-empty-state">
  //       <h3>No Revision Tests Available</h3>
  //       <p>Create your first revision test to get started.</p>
  //     </div>
  //   )
  // )}
   (
    // B2B users see different tests based on active tab
    activeTab === "teacher" ? (
      // Show Teacher Assigned Tests
      teacherAssignedTests.length > 0 ? (
        teacherAssignedTests.map((test) => (
          <div key={test.rev_id || test.id} className="revision-test-card">
            <div className="revision-test-header">
              <Image
                src={getRevisionIcon(test.is_open, test.session_status)}
                alt="Revision Icon"
                className="revision-header-icon"
              />
              <div className="revision-test-info">
                <h3 className="revision-test-title">{test.test_name || test.title}</h3>
                <p className="revision-test-subtitle">
                  Assigned on: 12 Aug 2025
                </p>
              </div>
              {/* Show accuracy for teacher assigned tests */}
              <div className="revision-accuracy-percentage">
                <span className="revision-accuracy-percentage-txt">
                  {test.total_questions > 0
                    ? Math.round((test.total_correct / test.total_questions) * 100)
                    : test.accuracy || 0
                  }%
                </span>
                <p style={{ fontSize: "12px", color: "#7CB342", fontWeight: "600", margin: "0" }}>
                  Accuracy
                </p>
              </div>
            </div>
            <div className="revision-topics-list">
              {(test.chapter_names || test.topics || []).map((topic, index) => (
                <div key={index} className="revision-topic-item">
                  <Image
                    src={RaiseBook}
                    alt="Raise Book Icon"
                    className="revision-topic-icon"
                  />
                  <span>{topic}</span>
                </div>
              ))}
            </div>
            <div className="revision-action-buttons">
              {test.rev_id ? (
                getActionButtons(test.is_open, test.session_status, test.rev_id, test.chapter_ids?.[0], test.test_name,test.chapter_ids)
              ) : (
                <button className="revision-btn">
                  Start Test <FaChevronRight />
                </button>
              )}
            </div>
          </div>
        ))
      ) : (
        <div className="revision-empty-state">
          <h3>No Teacher Assigned Tests</h3>
          <p>No tests have been assigned by your teacher yet.</p>
        </div>
      )
    ) : (
      // Show My Revision Tests for B2B users
      myRevisionTests.length > 0 ? (
        myRevisionTests.map((test) => (
          <div key={test.rev_id} className="revision-test-card">
            <div className="revision-test-header">
              <Image
                src={getRevisionIcon(test.is_open, test.session_status)}
                alt="Revision Icon"
                className="revision-header-icon"
              />
              <div className="revision-test-info">
                <h3 className="revision-test-title">{test.test_name}</h3>
                <p className="revision-test-subtitle">
                  {test.is_open === false || test.session_status === "active" 
                    ? "Created on: 12 Aug 2025" 
                    : "Submitted on: 12 Aug 2025"}
                </p>
              </div>
              {/* Conditional rendering based on status */}
              {(test.is_open === true || test.session_status === "completed") && (
                <div className="revision-accuracy-percentage">
                  <span className="revision-accuracy-percentage-txt">
                    {test.total_questions > 0
                      ? Math.round((test.total_correct / test.total_questions) * 100)
                      : 0
                    }%
                  </span>
                  <p style={{ fontSize: "12px", color: "#7CB342", fontWeight: "600", margin: "0" }}>
                    Accuracy
                  </p>
                </div>
              )}
              {test.is_open === true && test.session_status === "active" && (
                <button className="revision-play-icon">
                  <FaPause />
                </button>
              )}
            </div>
            <div className="revision-topics-list">
              {test.chapter_names.map((topic, index) => (
                <div key={index} className="revision-topic-item">
                  <Image
                    src={RaiseBook}
                    alt="Raise Book Icon"
                    className="revision-topic-icon"
                  />
                  <span>{topic}</span>
                </div>
              ))}
            </div>
            <div className="revision-action-buttons">
              {getActionButtons(test.is_open, test.session_status, test.rev_id, test.chapter_ids[0], test.test_name,test.chapter_ids)}
            </div>
          </div>
        ))
      ) : (
        <div className="revision-empty-state">
          <h3>No Revision Tests Available</h3>
          <p>Create your first revision test to get started.</p>
        </div>
      )
    )
  )}
</div>
      </div>

      {showCreatePopup && (
        <div className="popup-overlay">
          <div
            className="b2c-subscription-action"
            style={{ maxHeight: "95vh" }}
          >
            <div
              className="popup-header"
              style={{ justifyContent: "space-between" }}
            >
              <h2>{currentStep === 1 ? "Select Subject" : "Select Chapters"}</h2>
              <button
                className="close-btn"
                onClick={handleClosePopup}
              >
                <RxCross2 />
              </button>
            </div>
            <p className="chapter-instruction">
                Choose upto 3 chapters to begin your revision.
            </p>

            {/* Progress indicator */}
            <div className="revision-progress-indicator">
                <div>
                    <span className="revision-progress-step">{currentStep} </span>
                    <span className="revision-progress-text"> of 2</span>
                </div>
              
              <div className="revision-progress-bar-container">
                <div 
                  className="revision-progress-bar-filled" 
                  style={{ width: "50%" }}
                ></div>
                <div
                  className="revision-progress-bar-filled" 
                  style={{ 
                    width: "50%", 
                    backgroundColor: currentStep === 2 ? "#6FCF97" : "#D1D1D1" 
                  }}
                ></div>
              </div>
            </div>

            <div className="revisionZone-content">
              {currentStep === 1 && (
                <div className="subject-selection">
                  {subjects.map((subject) => (
                    <div
                      key={subject.id}
                      className={`subject-item ${selectedSubject === subject.name ? "selected" : ""}`}
                      onClick={() => handleSubjectSelect(subject.name)}
                    >
                      {subject.name}
                    </div>
                  ))}
                </div>
              )}

              {/* {currentStep === 2 && (
                <div>
                  {chaptersData[selectedSubject]?.map((chapter) => (
                    <div
                      key={chapter.id}
                      className={`revision-chapter-item ${selectedChapters.find(ch => ch.id === chapter.id) ? "selected" : ""}`}
                      onClick={() => handleChapterSelect(chapter)}
                    >
                      <div className="revision-chapter-content">
                        <div className="cardimg">
                            <Image
                            src={chapter.icon}
                            alt="chapter-icon"
                            className="avatar"
                            width={30}
                            height={30}
                            />
                        </div>
                        <span className="chapter-name">{chapter.name}</span>
                      </div>
                      <div className="revision-chapter-checkbox">
                        {selectedChapters.find(ch => ch.id === chapter.id) ? (
                          <div className="revision-checkbox-selected">
                            ✓
                          </div>
                        ) : (
                          <div className="revision-checkbox-unselected">
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )} */}
              {currentStep === 2 && (
  <div>
    {getChaptersBySubject(selectedSubject).map((chapter) => (
      <div
        key={chapter.id}
        className={`revision-chapter-item ${selectedChapters.find(ch => ch.id === chapter.id) ? "selected" : ""}`}
        onClick={() => handleChapterSelect(chapter)}
      >
        <div className="revision-chapter-content">
          <div className="cardimg">
            {/* You can set icon based on subject if needed */}
            <Image
              src={getSubjectIcon(selectedSubject)} // or use a function to pick icon by subject
              alt="chapter-icon"
              className="avatar"
              width={30}
              height={30}
            />
          </div>
          <span className="chapter-name">{chapter.name}</span>
        </div>
        <div className="revision-chapter-checkbox">
          {selectedChapters.find(ch => ch.id === chapter.id) ? (
            <div className="revision-checkbox-selected">
              ✓
            </div>
          ) : (
            <div className="revision-checkbox-unselected"></div>
          )}
        </div>
      </div>
    ))}
  </div>
)}
            </div>

            <div className="popup-footer" style={{marginTop: "40px"}}>
                <button
                className="claim-btn"
                onClick={handleContinue}
                disabled={!canContinue()}
                
                style={{
                    width: "100%",
                    opacity: canContinue() ? 1 : 0.5,
                    cursor: canContinue() ? "pointer" : "not-allowed"
                }}
                >
                Continue
                </button>
            </div>
          </div>
        </div>
      )}

      {/* Remove the old static popup */}
      {/* <div className="popup-overlay">
          <div
            className="b2c-subscription-action"
            style={{ maxHeight: "95vh" }}
          >
            <div
              className="popup-header"
              style={{ justifyContent: "space-between" }}
            >
              <h2>Select Subject</h2>
              <button
                className="close-btn"
              >
                <RxCross2 />
              </button>
            </div>

            <div className="revisionZone-content">
              
              

            </div>




              <button
                className="claim-btn"
              >
                Continue
              </button>
          </div>
        </div> */}
      {/* <FlashcardApp isOpen={showFlashcard} onClose={closeFlashcard} /> */}
      <FlashcardApp
  isOpen={showFlashcard} 
  onClose={() => setShowFlashcard(false)} 
  rFeedbackData={rFeedbackData} 
  revId={currentRevId}
  sectionId={currentSectionId}
  setIsLoader={setIsLoader}
  
/>
      {isLoader && <Loader />}
    </div>
  );
};

export default RevisionZone;
