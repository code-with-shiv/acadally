import React, { useState, useEffect, useRef } from "react";
import { MathJaxContext, MathJax } from "better-react-mathjax";
import DOMPurify from "dompurify";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import { FaRegBookmark, FaBookmark } from "react-icons/fa";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import FlashcardLI from "../../../../public/images/studentimg/flashcardLI.svg";
import ConceptPractice from "../../../../public/images/studentimg/revisionRedDiamond.svg";
import ProgressLamp from "../../../../public/images/studentimg/ProgressLamp.svg";
import StdVideo from "../../../../public/images/studentimg/stdVideo.svg";
import { useRouter } from "next/navigation";

// MathJax configuration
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
    typeset: false,
  },
  options: {
    renderActions: {
      addMenu: [],
    },
  },
};

const FlashcardsubmitTest = ({
  isOpen,
  onClose,
  rFeedbackData,
  revId,
  sectionId,
  setIsLoader,
  reviewSubjectName,
  reviewChapterName,
  revTabValue= "teacher",
}) => {
  const router = useRouter();
  const flashcardContentRef = useRef(null);
  const [currentCard, setCurrentCard] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationDirection, setAnimationDirection] = useState("");
  const [bookmarkedCards, setBookmarkedCards] = useState(new Set());

  const handleStartTest = () => {
    if (setIsLoader) {
      setIsLoader(true);
    }
    router.push(`/student/revisiontest?revid=${revId}&section_id=${sectionId}`);
  };

  console.log("Feedback data:", rFeedbackData);

  // Extract feedback data from the API response
  const feedbackData = rFeedbackData?.feedback || [];
  const totalCards = feedbackData.length;

  // Get current chapter data
  const currentChapter = feedbackData[currentCard];

  useEffect(() => {
    if (isOpen) {
      setCurrentCard(0);
      setIsAnimating(false);
      setAnimationDirection("");
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!isOpen) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrevious();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "b" || e.key === "B") {
        e.preventDefault();
        toggleBookmark();
      } else if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [isOpen, currentCard, isAnimating]);

  // MathJax typesetting useEffect for LaTeX content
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
    currentCard,
    isOpen,
    feedbackData,
    currentChapter,
  ]);

  const handleNext = () => {
    if (currentCard < totalCards - 1 && !isAnimating) {
      setIsAnimating(true);
      setAnimationDirection("next");
      setTimeout(() => {
        setCurrentCard(currentCard + 1);
        setIsAnimating(false);
        setAnimationDirection("");

        // Scroll to top of the flashcard content
        if (flashcardContentRef.current) {
          flashcardContentRef.current.scrollTop = 0;
        }

        // Also scroll the main flashcard container to top
        const mainCard = document.querySelector(
          ".enhanced-flashcard-main .enhanced-flashcard-content"
        );
        if (mainCard) {
          mainCard.scrollTop = 0;
        }

        // Scroll the entire flashcard container to top
        const flashcardContainer = document.querySelector(
          ".enhanced-flashcard-container"
        );
        if (flashcardContainer) {
          flashcardContainer.scrollTop = 0;
        }
      }, 500);
    }
  };

  const handlePrevious = () => {
    if (currentCard > 0 && !isAnimating) {
      setIsAnimating(true);
      setAnimationDirection("prev");
      setTimeout(() => {
        setCurrentCard(currentCard - 1);
        setIsAnimating(false);
        setAnimationDirection("");

        // Scroll to top of the flashcard content
        if (flashcardContentRef.current) {
          flashcardContentRef.current.scrollTop = 0;
        }

        // Also scroll the main flashcard container to top
        const mainCard = document.querySelector(
          ".enhanced-flashcard-main .enhanced-flashcard-content-submit"
        );
        if (mainCard) {
          mainCard.scrollTop = 0;
        }

        // Scroll the entire flashcard container to top
        const flashcardContainer = document.querySelector(
          ".enhanced-flashcard-container"
        );
        if (flashcardContainer) {
          flashcardContainer.scrollTop = 0;
        }
      }, 500);
    }
  };

  const hasNavigationButtons = () => {
  const hasPrevious = currentCard > 0 && !isAnimating;
  const hasNext = currentCard < totalCards - 1 && !isAnimating;
  
  return hasPrevious || hasNext;
};

  const toggleBookmark = () => {
    const newBookmarked = new Set(bookmarkedCards);
    if (newBookmarked.has(currentCard)) {
      newBookmarked.delete(currentCard);
    } else {
      newBookmarked.add(currentCard);
    }
    setBookmarkedCards(newBookmarked);
  };

  const renderConceptsList = (concepts, type) => {
    if (!Array.isArray(concepts) || concepts.length === 0) {
      return (
        <div
          style={{
            textAlign: "left",
            padding: "20px",
          }}
        >
          <p style={{ margin: 0 }}>
            {type === "ace"
              ? "No concepts aced yet. Keep practicing!"
              : "Great! No concepts need additional practice."}
          </p>
        </div>
      );
    }

    const getIconForType = (type) => {
      return type === "ace" ? FlashcardLI : ConceptPractice;
    };

    return (
      <div
        style={{
          maxHeight: "150px",
          overflowY: "auto",
          padding: "0",
        }}
      >
        {concepts.map((concept, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "flex-start",
              borderBottom: "1px solid #e0e0e0",
              padding: "10px",
            }}
          >
            <Image
              src={getIconForType(type)}
              alt="Flashcard Illustration"
              style={{ width: "20px", height: "20px", marginRight: "8px" }}
            />
            <p style={{ margin: 0, fontSize: "13px", lineHeight: "1.4" , color: "#666666" }}>
              {concept}
            </p>
          </div>
        ))}
      </div>
    );
  };

  const progressPercentage = ((currentCard + 1) / totalCards) * 100;

  if (!isOpen || !feedbackData.length) return null;

  return (
    <div id="mathjax-options-wrapper">
      <MathJaxContext config={mathJaxConfig}>
        <div className="enhanced-flashcard-overlay">
          <div className="enhanced-flashcard-container">
            {/* Next Card (Background) */}
            {currentCard < totalCards - 1 && (
              <div
                className={`enhanced-flashcard-background next-card ${
                  isAnimating && animationDirection === "next"
                    ? "animating"
                    : ""
                }`}
              >
                <div className="enhanced-flashcard-header">
                  <h2 className="enhanced-flashcard-title">
                    {feedbackData[currentCard + 1]?.chapter_name ||
                      `Chapter ${currentCard + 2}`}
                  </h2>
                  <button
                    className="close-btn"
                    style={{ position: "relative" }}
                  >
                    <RxCross2 />
                  </button>
                </div>
                <div
                  // className="enhanced-flashcard-content"
                  className={`${
  hasNavigationButtons() 
    ? "enhanced-flashcard-content-submit" 
    : "enhanced-flashcard-content-submit"
}`} 
                  ref={flashcardContentRef}
                >
                  <div className="enhanced-flashcard-progress-section">
                    <div className="enhanced-flashcard-progress-info">
                      <div className="enhanced-flashcard-counter">
                        <span style={{ color: "#8AB424" }}>
                          {currentCard + 2}
                        </span>{" "}
                        of {totalCards}
                      </div>
                      <div className="enhanced-flashcard-progress-bar">
                        <div
                          className="enhanced-flashcard-progress-fill"
                          style={{
                            width: `${((currentCard + 2) / totalCards) * 100}%`,
                          }}
                        ></div>

                        <div
                          style={{
                            fontSize: "14px",
                            fontWeight: "700",
                            color: "#666666",
                            margin: "10px 0",
                            textAlign: "center",
                            fontWeight: "700",
                          }}
                        >
                          {feedbackData[currentCard + 1]?.chapter_name ||
                            `Chapter ${currentCard + 2}`}
                        </div>
                      </div>
                    </div>
                    <button className="enhanced-flashcard-bookmark-btn">
                      <FaRegBookmark className="not-bookmarked" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Previous Card (Background) */}
            {currentCard > 0 && (
              <div
                className={`enhanced-flashcard-background prev-card ${
                  isAnimating && animationDirection === "prev"
                    ? "animating"
                    : ""
                }`}
              >
                <div className="enhanced-flashcard-header">
                  <h2 className="enhanced-flashcard-title">
                    {feedbackData[currentCard - 1]?.chapter_name ||
                      `Chapter ${currentCard}`}
                  </h2>
                  <button
                    className="close-btn"
                    style={{ position: "relative" }}
                  >
                    <RxCross2 />
                  </button>
                </div>
                <div 
                // className="enhanced-flashcard-content"
                className={`${
  hasNavigationButtons() 
    ? "enhanced-flashcard-content-submit" 
    : "enhanced-flashcard-content-submit"
}`} 
                >
                  <div className="enhanced-flashcard-progress-section">
                    <div className="enhanced-flashcard-progress-info">
                      <div className="enhanced-flashcard-counter">
                        <span style={{ color: "#8AB424" }}>{currentCard}</span>{" "}
                        of {totalCards}
                      </div>
                      <div className="enhanced-flashcard-progress-bar">
                        <div
                          className="enhanced-flashcard-progress-fill"
                          style={{
                            width: `${(currentCard / totalCards) * 100}%`,
                          }}
                        ></div>

                        <div
                          style={{
                            fontSize: "14px",
                            fontWeight: "700",
                            color: "#666666",
                            margin: "15px 0",
                            textAlign: "center",
                            fontWeight: "700",
                          }}
                        >
                          {feedbackData[currentCard - 1]?.chapter_name ||
                            `Chapter ${currentCard}`}
                        </div>
                      </div>
                    </div>
                    <button className="enhanced-flashcard-bookmark-btn">
                      <FaRegBookmark className="not-bookmarked" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Main Current Card */}
            <div
              className={`enhanced-flashcard-main ${
                isAnimating ? "animating" : ""
              }`}
            >
              <div className="enhanced-flashcard-header">
                <h2 className="enhanced-flashcard-title">
                  {currentChapter?.chapter_name || `Chapter ${currentCard + 1}`}
                </h2>
                <button
                  onClick={onClose}
                  className="close-btn"
                  style={{ position: "relative" }}
                >
                  <RxCross2 />
                </button>
              </div>

              <div 
              // className="enhanced-flashcard-content"
              className={`${
  hasNavigationButtons() 
    ? "enhanced-flashcard-content-submit" 
    : "enhanced-flashcard-content-submit"
}`} 
              >
                <div
                  className="enhanced-flashcard-progress-section"
                  style={{ marginBottom: "35px" }}
                >
                  <div className="enhanced-flashcard-progress-info">
                    <div className="enhanced-flashcard-counter">
                      <span style={{ color: "#8AB424" }}>
                        {currentCard + 1}
                      </span>{" "}
                      of {totalCards}
                    </div>
                    <div className="enhanced-flashcard-progress-bar">
                      <div
                        className="enhanced-flashcard-progress-fill"
                        style={{ width: `${progressPercentage}%` }}
                      ></div>

                      <div
                        style={{
                            fontSize: "14px",
                            fontWeight: "700",
                            color: "#666666",
                            margin: "10px 0",
                            textAlign: "center",
                            fontWeight: "700",
                          }}
                      >
                        {currentChapter?.chapter_name ||
                          `Chapter ${currentCard + 1}`}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="enhanced-flashcard-points">
                  {/* Concepts you aced */}

                  {currentChapter?.ace && currentChapter.ace.length > 0 && (
                    <div
                      className="enhanced-flashcard-submit-test"
                      style={{ marginBottom: "24px", marginTop: "33px" }}
                    >
                      <div className="enhanced-flashcard-example-header">
                        <h3
                          className="enhanced-flashcard-example-title"
                          style={{
                            color: "#24AD60",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            margin: 0,
                          }}
                        >
                          Concepts you aced
                        </h3>
                      </div>
                      {/* {renderConceptsList(currentChapter?.ace, 'ace')} */}

                      {renderConceptsList(currentChapter.ace, "ace")}
                    </div>
                  )}

                  {/* Concepts that need practice */}
                  {currentChapter?.not_ace &&
                    currentChapter.not_ace.length > 0 && (
                      <div
                        className="enhanced-flashcard-submit-test"
                        style={{ marginBottom: "24px" }}
                      >
                        <div className="enhanced-flashcard-example-header">
                          <h3
                            className="enhanced-flashcard-example-title"
                            style={{
                              color: "#dc3545",
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                              margin: 0,
                            }}
                          >
                            Concepts that need practice
                          </h3>
                        </div>
                        {/* {currentChapter?.not_ace && currentChapter.not_ace.length > 0 && ( */}
                        {renderConceptsList(currentChapter?.not_ace, "not_ace")}
                        {/* ) } */}

                        <div style={{ display: "flex", justifyContent: "flex-end" }}>
                          <button className="progressBooster"
                          
                          onClick={() => {
      if (setIsLoader) {
        setIsLoader(true);
      }

      router.push(`/student/progresschapter?chapterid=${currentChapter?.chapter_id}&courseid=${rFeedbackData?.course_id}`);
      
    }}
                          >
                            Boost {' '}
                            <Image
                              src={ProgressLamp}
                              alt="Boost Icon"
                              width={20}
                              height={20}
                              className="button-icon"
                            />
                          </button>
                        </div>
                      </div>
                    )}
                </div>
              </div>

              {/* Navigation */}
              <div className="enhanced-flashcard-navigation">
                {!(currentCard === 0 || isAnimating) ? (
                <button
                  onClick={handlePrevious}
                  disabled={currentCard === 0 || isAnimating}
                  className="enhanced-flashcard-nav-btn"
                  style={{
                    opacity: currentCard === 0 || isAnimating ? 0.5 : 1,
                    cursor:
                      currentCard === 0 || isAnimating
                        ? "not-allowed"
                        : "pointer",
                  }}
                >
                  <FiArrowLeft />
                </button>
                ): <div></div>}

                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        width: "70%",
                        alignItems: "center",
                    }}
                >
                  <button
                    className="understood-btn"
                    style={{ width: "100%" }}
                    onClick={() => {
                      setIsLoader(true);
                      router.push(
                        `/student/revisionreview?tabvalue=${revTabValue}&revid=${revId}&section_id=${sectionId}&review_name=${reviewChapterName}&subject_name=${reviewSubjectName}`
                      );
                    }}
                  >
                    Review my attempt
                  </button>
                  <button
                    style={{
                      color: "rgb(255, 138, 0)",
                      fontWeight: 800,
                      backgroundColor: "transparent",
                      border: "none",
                      cursor: "pointer",
                      marginTop: "10px",
                    }}
                    onClick={() => {
                      setIsLoader(true);
                      router.push(`/student/revisionzone?tabvalue=${revTabValue}`);
                    }}
                  >
                    Go to revision
                  </button>
                </div>
            {!(currentCard === totalCards - 1 || isAnimating) ? (
                <button
                  onClick={handleNext}
                  disabled={currentCard === totalCards - 1 || isAnimating}
                  className="enhanced-flashcard-nav-btn"
                  style={{
                    opacity:
                      currentCard === totalCards - 1 || isAnimating ? 0.5 : 1,
                    cursor:
                      currentCard === totalCards - 1 || isAnimating
                        ? "not-allowed"
                        : "pointer",
                  }}
                >
                  <FiArrowRight />
                </button>
            ):<div></div>}
              </div>
            </div>
          </div>
          <div className="enhanced-flashcard-instructions">
            <p
              style={{
                margin: 0,
                fontSize: "12px",
                color: "#666",
                textAlign: "center",
              }}
            >
              Press ← or → to navigate between chapters • &apos;Esc&apos; to close
            </p>
          </div>
        </div>
      </MathJaxContext>
    </div>
  );
};

export default FlashcardsubmitTest;

























// import React, { useState, useEffect, useRef } from "react";
// import { MathJaxContext, MathJax } from "better-react-mathjax";
// import DOMPurify from "dompurify";
// import Image from "next/image";
// import { RxCross2 } from "react-icons/rx";
// import { FaRegBookmark, FaBookmark } from "react-icons/fa";
// import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
// import FlashcardLI from "../../../../public/images/studentimg/flashcardLI.svg";
// import StdVideo from "../../../../public/images/studentimg/stdVideo.svg";
// import { useRouter } from "next/navigation";

// // MathJax configuration
// const mathJaxConfig = {
//   tex: {
//     inlineMath: [
//       ["$", "$"],
//       ["\\(", "\\)"],
//     ],
//     displayMath: [
//       ["$$", "$$"],
//       ["\\[", "\\]"],
//     ],
//     processEscapes: true,
//   },
//   svg: {
//     fontCache: "global",
//   },
//   startup: {
//     typeset: false,
//   },
//   options: {
//     renderActions: {
//       addMenu: [],
//     },
//   },
// };

// // ULTRA FAST TypewriterText Component
// const TypewriterText = ({ 
//   text, 
//   speed = 3, // EXTREME FAST default speed
//   delay = 0, 
//   className = "",
//   style = {},
//   onComplete = null,
//   isLatex = false 
// }) => {
//   const [displayText, setDisplayText] = useState("");
//   const [isComplete, setIsComplete] = useState(false);

//   // Enhanced LaTeX detection function
//   const detectLatex = (content) => {
//     if (isLatex === true) {
//       console.log("🔥 Explicit LaTeX flag TRUE");
//       return true;
//     }
    
//     if (!content) return false;
    
//     // LaTeX pattern detection
//     const latexPatterns = [
//       /\\\(/,          // \(
//       /\\\)/,          // \)
//       /\\\[/,          // \[
//       /\\\]/,          // \]
//       /\$\$/,          // $$
//       /\$[^$]+\$/,     // $...$
//       /\\[a-zA-Z]+/,   // LaTeX commands like \alpha, \beta, \frac
//       /\\frac/,        // fractions
//       /\\sqrt/,        // square root
//       /\\sum/,         // summation
//       /\\int/,         // integral
//       /\\lim/,         // limit
//       /\\log/,         // logarithm
//       /\\sin|\\cos|\\tan/, // trig functions
//       /\^[{]?[^}]*[}]?/,   // superscript
//       /_[{]?[^}]*[}]?/,    // subscript
//     ];
    
//     const hasLatex = latexPatterns.some(pattern => pattern.test(content));
//     if (hasLatex) {
//       console.log("🔥 LaTeX patterns detected:", content.substring(0, 50));
//     }
//     return hasLatex;
//   };

//   useEffect(() => {
//     if (!text) return;
    
//     const isLatexContent = detectLatex(text);
//     console.log(`🔄 TypewriterText Animation:`);
//     console.log(`   - isLatex prop: ${isLatex}`);
//     console.log(`   - pattern detected: ${isLatexContent}`);
//     console.log(`   - text: "${text.substring(0, 50)}..."`);
    
//     setDisplayText("");
//     setIsComplete(false);
    
//     const timer = setTimeout(() => {
//       // ALL content gets ULTRA FAST typewriter animation
//       console.log("⌨️ STARTING ULTRA FAST TYPEWRITER ANIMATION");
//       let currentIndex = 0;
//       const cleanText = text.replace(/<[^>]*>/g, ''); // Remove HTML tags for animation
      
//       const interval = setInterval(() => {
//         if (currentIndex <= cleanText.length) {
//           // For animation, show the clean text character by character
//           setDisplayText(text.substring(0, currentIndex)); // Use original text with HTML/LaTeX
//           currentIndex++;
//         } else {
//           clearInterval(interval);
//           setDisplayText(text); // Ensure we show the complete original text
//           setIsComplete(true);
//           onComplete && onComplete();
//         }
//       }, speed);

//       return () => clearInterval(interval);
//     }, delay);

//     return () => clearTimeout(timer);
//   }, [text, speed, delay, isLatex, onComplete]);

//   // CRITICAL: Determine final rendering mode based on content
//   const isLatexContent = detectLatex(text);
  
//   if (isLatexContent) {
//     console.log("📐 FINAL: MathJax render with typewriter animation");
//     return displayText ? (
//       <MathJax
//         className={className}
//         style={{...style, textAlign: "left"}}
//         dangerouslySetInnerHTML={{ __html: displayText }}
//       />
//     ) : (
//       <span className={className} style={style}></span>
//     );
//   }

//   // For regular text - show typewriter effect
//   console.log("📝 FINAL: Regular text typewriter render");
//   return (
//     <div className={className} style={style}>
//       <span>{displayText}</span>
//       {!isComplete && <span className="typewriter-cursor">|</span>}
//     </div>
//   );
// };

// // ULTRA FAST typewriter styles with quicker cursor blink
// const typewriterStyles = `
//   .typewriter-cursor {
//     animation: blink 0.5s infinite;
//     color: #8AB424;
//     font-weight: bold;
//   }
  
//   @keyframes blink {
//     0%, 70% { opacity: 1; }
//     71%, 100% { opacity: 0; }
//   }
// `;

// const FlashcardsubmitTest = ({
//   isOpen,
//   onClose,
//   rFeedbackData,
//   revId,
//   sectionId,
//   setIsLoader,
//   reviewSubjectName,
//   reviewChapterName,
// }) => {
//   const router = useRouter();
//   const flashcardContentRef = useRef(null);
//   const [currentCard, setCurrentCard] = useState(0);
//   const [isAnimating, setIsAnimating] = useState(false);
//   const [animationDirection, setAnimationDirection] = useState("");
//   const [bookmarkedCards, setBookmarkedCards] = useState(new Set());
//   const [cardChangeKey, setCardChangeKey] = useState(0); // Add for typewriter resets

//   const handleStartTest = () => {
//     if (setIsLoader) {
//       setIsLoader(true);
//     }
//     router.push(`/student/revisiontest?revid=${revId}&section_id=${sectionId}`);
//   };

//   console.log("Feedback data:", rFeedbackData);

//   // Extract feedback data from the API response
//   const feedbackData = rFeedbackData?.feedback || [];
//   const totalCards = feedbackData.length;

//   // Get current chapter data
//   const currentChapter = feedbackData[currentCard];

//   useEffect(() => {
//     if (isOpen) {
//       setCurrentCard(0);
//       setIsAnimating(false);
//       setAnimationDirection("");
//       setCardChangeKey(0); // Reset typewriter key
//     }
//   }, [isOpen]);

//   useEffect(() => {
//     const handleKeyPress = (e) => {
//       if (!isOpen) return;
//       if (e.key === "ArrowLeft") {
//         e.preventDefault();
//         handlePrevious();
//       } else if (e.key === "ArrowRight") {
//         e.preventDefault();
//         handleNext();
//       } else if (e.key === "b" || e.key === "B") {
//         e.preventDefault();
//         toggleBookmark();
//       } else if (e.key === "Escape") {
//         e.preventDefault();
//         onClose();
//       }
//     };

//     window.addEventListener("keydown", handleKeyPress);
//     return () => window.removeEventListener("keydown", handleKeyPress);
//   }, [isOpen, currentCard, isAnimating]);

//   const handleNext = () => {
//     if (currentCard < totalCards - 1 && !isAnimating) {
//       setIsAnimating(true);
//       setAnimationDirection("next");
//       setTimeout(() => {
//         setCurrentCard(currentCard + 1);
//         setCardChangeKey(prev => prev + 1); // Reset typewriter animations
//         setIsAnimating(false);
//         setAnimationDirection("");

//         // Scroll to top of the flashcard content
//         if (flashcardContentRef.current) {
//           flashcardContentRef.current.scrollTop = 0;
//         }

//         // Also scroll the main flashcard container to top
//         const mainCard = document.querySelector(
//           ".enhanced-flashcard-main .enhanced-flashcard-content"
//         );
//         if (mainCard) {
//           mainCard.scrollTop = 0;
//         }

//         // Scroll the entire flashcard container to top
//         const flashcardContainer = document.querySelector(
//           ".enhanced-flashcard-container"
//         );
//         if (flashcardContainer) {
//           flashcardContainer.scrollTop = 0;
//         }
//       }, 500);
//     }
//   };

//   const handlePrevious = () => {
//     if (currentCard > 0 && !isAnimating) {
//       setIsAnimating(true);
//       setAnimationDirection("prev");
//       setTimeout(() => {
//         setCurrentCard(currentCard - 1);
//         setCardChangeKey(prev => prev + 1); // Reset typewriter animations
//         setIsAnimating(false);
//         setAnimationDirection("");

//         // Scroll to top of the flashcard content
//         if (flashcardContentRef.current) {
//           flashcardContentRef.current.scrollTop = 0;
//         }

//         // Also scroll the main flashcard container to top
//         const mainCard = document.querySelector(
//           ".enhanced-flashcard-main .enhanced-flashcard-content"
//         );
//         if (mainCard) {
//           mainCard.scrollTop = 0;
//         }

//         // Scroll the entire flashcard container to top
//         const flashcardContainer = document.querySelector(
//           ".enhanced-flashcard-container"
//         );
//         if (flashcardContainer) {
//           flashcardContainer.scrollTop = 0;
//         }
//       }, 500);
//     }
//   };

//   const toggleBookmark = () => {
//     const newBookmarked = new Set(bookmarkedCards);
//     if (newBookmarked.has(currentCard)) {
//       newBookmarked.delete(currentCard);
//     } else {
//       newBookmarked.add(currentCard);
//     }
//     setBookmarkedCards(newBookmarked);
//   };

//   const renderConceptsList = (concepts, type) => {
//     if (!Array.isArray(concepts) || concepts.length === 0) {
//       return (
//         <div
//           style={{
//             textAlign: "left",
//             padding: "20px",
//           }}
//         >
//           <TypewriterText
//             key={`no-concepts-${type}-${cardChangeKey}`}
//             text={type === "ace"
//               ? "No concepts aced yet. Keep practicing!"
//               : "Great! No concepts need additional practice."}
//             speed={2} // ULTRA FAST
//             delay={type === "ace" ? 100 : 300}
//             style={{ margin: 0 }}
//             isLatex={false}
//           />
//         </div>
//       );
//     }

//     return (
//       <div
//         style={{
//           maxHeight: "200px",
//           overflowY: "auto",
//           padding: "10px 0",
//         }}
//       >
//         {concepts.map((concept, index) => (
//           <div
//             key={index}
//             style={{
//               display: "flex",
//               alignItems: "flex-start",
//               marginBottom: "12px",
//               padding: "8px",
//             }}
//           >
//             <div style={{ flex: 1 }}>
//               <TypewriterText
//                 key={`${type}-concept-${cardChangeKey}-${index}`}
//                 text={concept}
//                 speed={1} // EXTREME FAST - fastest for concept lists
//                 delay={index * 25 + (type === "ace" ? 200 : 600)} // Very short delays
//                 style={{ 
//                   margin: 0, 
//                   fontSize: "14px", 
//                   lineHeight: "1.4",
//                   textAlign: "left"
//                 }}
//                 isLatex={false}
//               />
//               <hr
//                 style={{
//                   width: "100%",
//                   border: "none",
//                   borderTop: "1px solid #e0e0e0",
//                   clear: "both",
//                   marginTop: "8px",
//                 }}
//               />
//             </div>
//           </div>
//         ))}
//       </div>
//     );
//   };

//   const progressPercentage = ((currentCard + 1) / totalCards) * 100;

//   if (!isOpen || !feedbackData.length) return null;

//   return (
//     <div id="mathjax-options-wrapper">
//       <style dangerouslySetInnerHTML={{ __html: typewriterStyles }} />
//       <MathJaxContext config={mathJaxConfig}>
//         <div className="enhanced-flashcard-overlay">
//           <div className="enhanced-flashcard-container">
//             {/* Next Card (Background) */}
//             {currentCard < totalCards - 1 && (
//               <div
//                 className={`enhanced-flashcard-background next-card ${
//                   isAnimating && animationDirection === "next"
//                     ? "animating"
//                     : ""
//                 }`}
//               >
//                 <div className="enhanced-flashcard-header">
//                   <TypewriterText
//                     key={`next-title-${cardChangeKey}`}
//                     text={feedbackData[currentCard + 1]?.chapter_name ||
//                       `Chapter ${currentCard + 2}`}
//                     speed={2} // ULTRA FAST
//                     className="enhanced-flashcard-title"
//                     isLatex={false}
//                   />
//                   <button
//                     className="close-btn"
//                     style={{ position: "relative" }}
//                   >
//                     <RxCross2 />
//                   </button>
//                 </div>
//                 <div
//                   className="enhanced-flashcard-content"
//                   ref={flashcardContentRef}
//                 >
//                   <div className="enhanced-flashcard-progress-section">
//                     <div className="enhanced-flashcard-progress-info">
//                       <div className="enhanced-flashcard-counter">
//                         <span style={{ color: "#8AB424" }}>
//                           {currentCard + 2}
//                         </span>{" "}
//                         of {totalCards}
//                       </div>
//                       <div className="enhanced-flashcard-progress-bar">
//                         <div
//                           className="enhanced-flashcard-progress-fill"
//                           style={{
//                             width: `${((currentCard + 2) / totalCards) * 100}%`,
//                           }}
//                         ></div>

//                         <div
//                           style={{
//                             fontSize: "14px",
//                             color: "#666",
//                             marginTop: "8px",
//                             marginBottom: "8px",
//                             textAlign: "center",
//                             fontWeight: "500",
//                           }}
//                         >
//                           {feedbackData[currentCard + 1]?.chapter_name ||
//                             `Chapter ${currentCard + 2}`}
//                         </div>
//                       </div>
//                     </div>
//                     <button className="enhanced-flashcard-bookmark-btn">
//                       <FaRegBookmark className="not-bookmarked" />
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Previous Card (Background) */}
//             {currentCard > 0 && (
//               <div
//                 className={`enhanced-flashcard-background prev-card ${
//                   isAnimating && animationDirection === "prev"
//                     ? "animating"
//                     : ""
//                 }`}
//               >
//                 <div className="enhanced-flashcard-header">
//                   <TypewriterText
//                     key={`prev-title-${cardChangeKey}`}
//                     text={feedbackData[currentCard - 1]?.chapter_name ||
//                       `Chapter ${currentCard}`}
//                     speed={2} // ULTRA FAST
//                     className="enhanced-flashcard-title"
//                     isLatex={false}
//                   />
//                   <button
//                     className="close-btn"
//                     style={{ position: "relative" }}
//                   >
//                     <RxCross2 />
//                   </button>
//                 </div>
//                 <div className="enhanced-flashcard-content">
//                   <div className="enhanced-flashcard-progress-section">
//                     <div className="enhanced-flashcard-progress-info">
//                       <div className="enhanced-flashcard-counter">
//                         <span style={{ color: "#8AB424" }}>{currentCard}</span>{" "}
//                         of {totalCards}
//                       </div>
//                       <div className="enhanced-flashcard-progress-bar">
//                         <div
//                           className="enhanced-flashcard-progress-fill"
//                           style={{
//                             width: `${(currentCard / totalCards) * 100}%`,
//                           }}
//                         ></div>

//                         <div
//                           style={{
//                             fontSize: "14px",
//                             color: "#666",
//                             marginTop: "8px",
//                             marginBottom: "8px",
//                             textAlign: "center",
//                             fontWeight: "500",
//                           }}
//                         >
//                           {feedbackData[currentCard - 1]?.chapter_name ||
//                             `Chapter ${currentCard}`}
//                         </div>
//                       </div>
//                     </div>
//                     <button className="enhanced-flashcard-bookmark-btn">
//                       <FaRegBookmark className="not-bookmarked" />
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Main Current Card */}
//             <div
//               className={`enhanced-flashcard-main ${
//                 isAnimating ? "animating" : ""
//               }`}
//             >
//               <div className="enhanced-flashcard-header">
//                 <TypewriterText
//                   key={`main-title-${cardChangeKey}`}
//                   text={currentChapter?.chapter_name || `Chapter ${currentCard + 1}`}
//                   speed={1} // EXTREME FAST - main title
//                   className="enhanced-flashcard-title"
//                   isLatex={false}
//                 />
//                 <button
//                   onClick={onClose}
//                   className="close-btn"
//                   style={{ position: "relative" }}
//                 >
//                   <RxCross2 />
//                 </button>
//               </div>

//               <div className="enhanced-flashcard-content">
//                 <div
//                   className="enhanced-flashcard-progress-section"
//                   style={{ marginBottom: "25px" }}
//                 >
//                   <div className="enhanced-flashcard-progress-info">
//                     <div className="enhanced-flashcard-counter">
//                       <span style={{ color: "#8AB424" }}>
//                         {currentCard + 1}
//                       </span>{" "}
//                       of {totalCards}
//                     </div>
//                     <div className="enhanced-flashcard-progress-bar">
//                       <div
//                         className="enhanced-flashcard-progress-fill"
//                         style={{ width: `${progressPercentage}%` }}
//                       ></div>

//                       <div
//                         style={{
//                           fontSize: "14px",
//                           color: "#666",
//                           marginTop: "8px",
//                           marginBottom: "8px",
//                           textAlign: "center",
//                           fontWeight: "500",
//                         }}
//                       >
//                         {currentChapter?.chapter_name ||
//                           `Chapter ${currentCard + 1}`}
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="enhanced-flashcard-points">
//                   {/* Concepts you aced */}
//                   {currentChapter?.ace && currentChapter.ace.length > 0 && (
//                     <div
//                       className="enhanced-flashcard-submit-test"
//                       style={{ marginBottom: "24px" }}
//                     >
//                       <div className="enhanced-flashcard-example-header">
//                         <TypewriterText
//                           key={`ace-header-${cardChangeKey}`}
//                           text="Concepts you aced"
//                           speed={2} // ULTRA FAST
//                           delay={50}
//                           className="enhanced-flashcard-example-title"
//                           style={{
//                             color: "#28a745",
//                             display: "flex",
//                             alignItems: "center",
//                             gap: "8px",
//                             margin: 0,
//                           }}
//                           isLatex={false}
//                         />
//                       </div>
//                       {renderConceptsList(currentChapter.ace, "ace")}
//                     </div>
//                   )}

//                   {/* Concepts that need practice */}
//                   {currentChapter?.not_ace &&
//                     currentChapter.not_ace.length > 0 && (
//                       <div
//                         className="enhanced-flashcard-submit-test"
//                         style={{ marginBottom: "24px" }}
//                       >
//                         <div className="enhanced-flashcard-example-header">
//                           <TypewriterText
//                             key={`not-ace-header-${cardChangeKey}`}
//                             text="Concepts that need practice"
//                             speed={2} // ULTRA FAST
//                             delay={400}
//                             className="enhanced-flashcard-example-title"
//                             style={{
//                               color: "#dc3545",
//                               display: "flex",
//                               alignItems: "center",
//                               gap: "8px",
//                               margin: 0,
//                             }}
//                             isLatex={false}
//                           />
//                         </div>
//                         {renderConceptsList(currentChapter?.not_ace, "not_ace")}
//                       </div>
//                     )}
//                 </div>
//               </div>

//               {/* Navigation */}
//               <div className="enhanced-flashcard-navigation">
//                 <button
//                   onClick={handlePrevious}
//                   disabled={currentCard === 0 || isAnimating}
//                   className="enhanced-flashcard-nav-btn"
//                   style={{
//                     opacity: currentCard === 0 || isAnimating ? 0.5 : 1,
//                     cursor:
//                       currentCard === 0 || isAnimating
//                         ? "not-allowed"
//                         : "pointer",
//                   }}
//                 >
//                   <FiArrowLeft />
//                 </button>
//                 <button
//                   className="understood-btn"
//                   style={{ width: "100%" }}
//                   onClick={() => {
//                     setIsLoader(true);
//                     router.push(
//                       `/student/revisionreview?revid=${revId}&section_id=${sectionId}&review_name=${reviewChapterName}&subject_name=${reviewSubjectName}`
//                     );
//                   }}
//                 >
//                   Review my attempt
//                 </button>
//                 <button
//                   style={{
//                     color: "rgb(255, 138, 0)",
//                     fontWeight: 800,
//                     backgroundColor: "transparent",
//                     border: "none",
//                     cursor: "pointer",
//                     marginTop: "10px",
//                   }}
//                   onClick={() => {
//                     setIsLoader(true);
//                     router.push(`/student/revisionzone`);
//                   }}
//                 >
//                   Go to revision
//                 </button>

//                 <button
//                   onClick={handleNext}
//                   disabled={currentCard === totalCards - 1 || isAnimating}
//                   className="enhanced-flashcard-nav-btn"
//                   style={{
//                     opacity:
//                       currentCard === totalCards - 1 || isAnimating ? 0.5 : 1,
//                     cursor:
//                       currentCard === totalCards - 1 || isAnimating
//                         ? "not-allowed"
//                         : "pointer",
//                   }}
//                 >
//                   <FiArrowRight />
//                 </button>
//               </div>
//             </div>
//           </div>
//           <div className="enhanced-flashcard-instructions">
//             <p
//               style={{
//                 margin: 0,
//                 fontSize: "12px",
//                 color: "#666",
//                 textAlign: "center",
//               }}
//             >
//               Press ← or → to navigate between chapters • &apos;Esc&apos; to close
//             </p>
//           </div>
//         </div>
//       </MathJaxContext>
//     </div>
//   );
// };

// export default FlashcardsubmitTest;
