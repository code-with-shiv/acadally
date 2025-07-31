"use client";
import React, { useState } from "react";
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
import { 
  FaPlay, 
  FaPlus, 
  FaChevronRight,
  FaPause
} from "react-icons/fa";

const RevisionZone = () => {
  const router = useRouter();
  const [isLoader, setIsLoader] = useState(false);
  const [activeTab, setActiveTab] = useState("teacher"); // "teacher" or "revision"
  
  // Popup states
  const [showCreatePopup, setShowCreatePopup] = useState(false);
  const [currentStep, setCurrentStep] = useState(1); // 1 for subject, 2 for chapters
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedChapters, setSelectedChapters] = useState([]);

  // Sample subjects data
  const subjects = [
    { id: 1, name: "Maths" },
    { id: 2, name: "Physics" },
    { id: 3, name: "Chemistry" },
    { id: 4, name: "Biology" }
  ];

  // Sample chapters data (based on selected subject)
  const chaptersData = {
    "Maths": [
      { id: 1, name: "Lines and Angles", icon: studentmaths },
      { id: 2, name: "Triangles", icon: studentmaths },
      { id: 3, name: "Quadrilaterals", icon: studentmaths },
      { id: 4, name: "Circles", icon: studentmaths },
      { id: 5, name: "Coordinate Geometry", icon: studentmaths }
    ],
    "Physics": [
      { id: 1, name: "Motion", icon: studentphysics },
      { id: 2, name: "Force and Laws of Motion", icon: studentphysics },
      { id: 3, name: "Gravitation", icon: studentphysics },
      { id: 4, name: "Work and Energy", icon: studentphysics },
      { id: 5, name: "Sound", icon: studentphysics }
    ],
    "Chemistry": [
      { id: 1, name: "Matter in Our Surroundings", icon: studentchemistry },
      { id: 2, name: "Is Matter Around Us Pure", icon: studentchemistry },
      { id: 3, name: "Atoms and Molecules", icon: studentchemistry },
      { id: 4, name: "Structure of Atom", icon: studentchemistry },
      { id: 5, name: "Chemical Reactions", icon: studentchemistry }
    ],
    "Biology": [
      { id: 1, name: "Life Processes", icon: studentbio },
      { id: 2, name: "Control and Coordination", icon: studentbio },
      { id: 3, name: "Reproduction", icon: studentbio },
      { id: 4, name: "Heredity and Evolution", icon: studentbio },
      { id: 5, name: "Our Environment", icon: studentbio }
    ]
  };

  // Sample data for Teacher Assigned tests
  const [teacherAssignedTests] = useState([
    {
      id: 1,
      title: "Revision Test - 1",
      subtitle: "Assigned on 5 Aug 2024",
      accuracy: 50,
      status: "reviewAttempt",
      topics: [
        "Knowing Our Numbers",
        "Whole Numbers", 
        "Playing with Numbers"
      ]
    },
    {
      id: 2, 
      title: "Revision Test - 2",
      subtitle: "Assigned on 10 Aug 2024",
      accuracy: 75,
      status: "resumeTest",
      topics: [
        "Basic Geometrical Ideas",
        "Understanding Elementary Shapes",
        "Symmetry"
      ]
    },
    {
      id: 3,
      title: "Revision Test - 3", 
      subtitle: "Assigned on 15 Aug 2024",
      accuracy: 90,
      status: "startTest",
      topics: [
        "Integers",
        "Fractions",
        "Decimals"
      ]
    }
  ]);

  // Sample data for My Revision tests
  const [myRevisionTests] = useState([
    {
      id: 4,
      title: "My Custom Test - 1",
      subtitle: "Created on 20 Aug 2024",
      accuracy: 85,
      status: "startTest",
      topics: [
        "Algebra",
        "Linear Equations",
        "Exponents and Powers"
      ]
    },
    {
      id: 5,
      title: "Practice Test - Math",
      subtitle: "Created on 22 Aug 2024", 
      accuracy: 65,
      status: "resumeTest",
      topics: [
        "Rational Numbers",
        "Practical Geometry",
        "Perimeter and Area"
      ]
    },
    {
      id: 6,
      title: "Quick Revision - Science",
      subtitle: "Created on 25 Aug 2024",
      accuracy: 0,
      status: "reviewAttempt",
      topics: [
        "Nutrition in Plants",
        "Nutrition in Animals",
        "Fibre to Fabric"
      ]
    },
    {
      id: 7,
      title: "Weekly Test - English",
      subtitle: "Created on 28 Aug 2024",
      accuracy: 78,
      status: "startTest",
      topics: [
        "Grammar Basics",
        "Comprehension",
        "Writing Skills"
      ]
    }
  ]);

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

  const handleContinue = () => {
    if (currentStep === 1 && selectedSubject) {
      setCurrentStep(2);
    } else if (currentStep === 2 && selectedChapters.length > 0) {
      // Create revision test with selected data
      console.log("Creating revision test:", {
        subject: selectedSubject,
        chapters: selectedChapters
      });
      handleClosePopup();
    }
  };

  const canContinue = () => {
    if (currentStep === 1) return selectedSubject !== "";
    if (currentStep === 2) return selectedChapters.length > 0;
    return false;
  };

  const getRevisionIcon = (status) => {
    switch (status) {
      case "reviewAttempt":
        return RevisionReview;
      case "resumeTest":
        return RevisionResume;
      case "startTest":
        return RevisionStart;
      default:
        return RevisionReview;
    }
  };

  const getAccuracyCircleStyle = (accuracy) => ({
    background: `conic-gradient(#FF8A00 ${accuracy * 3.6}deg, #e0e0e0 0deg)`
  });

  const getActionButtons = (test) => {
    switch (test.status) {
      case "reviewAttempt":
        return (
          <button 
            className="revision-btn"
          >
            Review Attempt <FaChevronRight />
          </button>
        );
      case "resumeTest":
        return (
          <button 
            className="revision-btn" 
          >
            Resume Test <FaChevronRight />
          </button>
        );
      case "startTest":
        return (
          <button 
            className="revision-btn"
          >
            Start Test <FaChevronRight />
          </button>
        );
      default:
        return null;
    }
  };

  const getPlayIcon = (test) => {
    if (test.status === "resumeTest") {
      return <FaPause />;
    }
    return <FaPlay />;
  };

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
            <button 
              className={`revision-tab ${activeTab === "teacher" ? "active" : ""}`}
              onClick={() => setActiveTab("teacher")}
            >
              Assigned by Teacher
            </button>
            <button 
              className={`revision-tab ${activeTab === "revision" ? "active" : ""}`}
              onClick={() => setActiveTab("revision")}
            >
              My Revision
            </button>
          </div>

          {activeTab === "revision" && (
            <button 
              className="revision-create-btn"
              onClick={handleCreateRevisionTest}
            >
              <FaPlus /> Create New Revision Test
            </button>
          )}
        </div>





        <div className="revision-tests-container">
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

                        {/* Conditional rendering based on status */}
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

              {currentStep === 2 && (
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
      
      {isLoader && <Loader />}
    </div>
  );
};

export default RevisionZone;
