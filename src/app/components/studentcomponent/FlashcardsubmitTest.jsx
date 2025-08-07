// import React, { useState, useEffect, useRef } from 'react';
// import { MathJaxContext, MathJax } from 'better-react-mathjax';
// import DOMPurify from 'dompurify';
// import Image from 'next/image';
// import { RxCross2 } from 'react-icons/rx';
// import { FaRegBookmark, FaBookmark } from 'react-icons/fa';
// import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
// import FlashcardLI from "../../../../public/images/studentimg/flashcardLI.svg";
// import StdVideo from "../../../../public/images/studentimg/stdVideo.svg";
// import { useRouter } from 'next/navigation';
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

// const FlashcardsubmitTest = ({ isOpen, onClose, rFeedbackData,revId,sectionId,setIsLoader }) => {
//   const router = useRouter();
//  const flashcardContentRef = useRef(null);
//    const [currentCard, setCurrentCard] = useState(0);
//    const [isAnimating, setIsAnimating] = useState(false);
//    const [animationDirection, setAnimationDirection] = useState('');
//    const [bookmarkedCards, setBookmarkedCards] = useState(new Set());


//    const handleStartTest = () => {
//     if (setIsLoader) {
//       setIsLoader(true); // Show loader from parent component
//     }
//     router.push(`/student/revisiontest?revid=${revId}&section_id=${sectionId}`);
//   };

//  console.log("Flashcard data:", rFeedbackData);
//    const lus = rFeedbackData || [];
//  console.log("Learning Units:", lus);
//  //   const flashcards = lus.map((lu, idx) => {
//  //     // Map core_concept (definition)
//  //     let definition = [];
//  //     if (
//  //       Array.isArray(lu.core_concept) &&
//  //       lu.core_concept[0] &&
//  //       Array.isArray(lu.core_concept[0])
//  //     ) {
//  //       definition = lu.core_concept[0].map(item => ({
//  //         type: item.type,
//  //         content: item.content,
//  //         isLatex: lu.is_latex
//  //       }));
//  //     }
 
//  //     // Map solved_problem (examples)
//  //  let examples = [];
//  // if (Array.isArray(lu.solved_problem)) {
//  //   if (Array.isArray(lu.solved_problem[0])) {
//  //     // 2D array
//  //     examples = lu.solved_problem.flat().map(item => ({
//  //       type: item.type,
//  //       content: item.content,
//  //       isLatex: lu.is_latex
//  //     }));
//  //   } else {
//  //     // 1D array
//  //     examples = lu.solved_problem.map(item => ({
//  //       type: item.type,
//  //       content: item.content,
//  //       isLatex: lu.is_latex
//  //     }));
//  //   }
//  // }
 
//  //     return {
//  //       id: idx + 1,
//  //       title: lu.lu_name,
//  //       content: {
//  //         definition, // array of {type, content, isLatex}
//  //         formula: "", // map if you have formula
//  //         examples,    // array of {type, content, isLatex}
//  //         note: "",    // map if you have note
//  //       },
//  //       example: lu.example || "",
//  //       isLatex: lu.is_latex,
//  //     };
//  //   });
 
 
//  const formatTextContent = (content) => {
//    if (!content) return "";
   
//    // First, sanitize the content
//    let formatted = DOMPurify.sanitize(content);
   
//    // Convert \n to <br> for line breaks
//    formatted = formatted.replace(/\\n/g, '<br>');
//    formatted = formatted.replace(/\n/g, '<br>');
   
//    // Convert **text** to <strong>text</strong> for bold
//    formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
   
//    // Handle LaTeX math expressions (keep them intact)
//    // This regex preserves \\( \\) and \\[ \\] expressions
//    formatted = formatted.replace(/\\\\/g, '\\');
   
//    return formatted;
//  };
//  console.log("Formatted Text Content:", formatTextContent);
//  const flashcards = rFeedbackData?.feedback?.map((lu, idx) => {
//    // Map core_concept (definition) - Fix the mapping logic
//    let definition = [];
//    if (Array.isArray(lu.core_concept) && lu.core_concept.length > 0) {
//      // The API returns core_concept as a simple array, not nested
//      definition = lu.core_concept.map(item => ({
//        type: item.type,
//        content: item.content,
//        isLatex: lu.is_latex
//      }));
//    }
 
//    // Map solved_problem (examples) - also simplify this
//    let examples = [];
//    if (Array.isArray(lu.solved_problem) && lu.solved_problem.length > 0) {
//      examples = lu.solved_problem.map(item => ({
//        type: item.type,
//        content: item.content,
//        isLatex: lu.is_latex
//      }));
//    }
 
//    return {
//      id: idx + 1,
//      title: lu.name, // Use 'name' instead of 'lu_name'
//      content: {
//        definition, // array of {type, content, isLatex}
//        formula: "", // map if you have formula
//        examples,    // array of {type, content, isLatex}
//        note: "",    // map if you have note
//      },
//      example: lu.example || "",
//      isLatex: lu.is_latex,
//    };
//  });
//    const totalCards = flashcards?.length;
 
//    useEffect(() => {
//      if (isOpen) {
//        setCurrentCard(0);
//        setIsAnimating(false);
//        setAnimationDirection('');
//      }
//    }, [isOpen]);
 
//    useEffect(() => {
//      const handleKeyPress = (e) => {
//        if (!isOpen) return;
//        if (e.key === 'ArrowLeft') {
//          e.preventDefault();
//          handlePrevious();
//        } else if (e.key === 'ArrowRight') {
//          e.preventDefault();
//          handleNext();
//        } else if (e.key === 'b' || e.key === 'B') {
//          e.preventDefault();
//          toggleBookmark();
//        } else if (e.key === 'Escape') {
//          e.preventDefault();
//          onClose();
//        }
//      };
 
//      window.addEventListener('keydown', handleKeyPress);
//      return () => window.removeEventListener('keydown', handleKeyPress);
//    }, [isOpen, currentCard, isAnimating]);
 
//    const handleNext = () => {
//      if (currentCard < totalCards - 1 && !isAnimating) {
//        setIsAnimating(true);
//        setAnimationDirection('next');
//        setTimeout(() => {
//          setCurrentCard(currentCard + 1);
//          setIsAnimating(false);
//          setAnimationDirection('');
         
//       // Scroll to top of the flashcard content
//       if (flashcardContentRef.current) {
//         flashcardContentRef.current.scrollTop = 0;
//       }
      
//       // Also scroll the main flashcard container to top
//       const mainCard = document.querySelector('.enhanced-flashcard-main .enhanced-flashcard-content');
//       if (mainCard) {
//         mainCard.scrollTop = 0;
//       }
      
//       // Scroll the entire flashcard container to top
//       const flashcardContainer = document.querySelector('.enhanced-flashcard-container');
//       if (flashcardContainer) {
//         flashcardContainer.scrollTop = 0;
//       }
//        }, 500);
//      }
//    };
 
//    const handlePrevious = () => {
//      if (currentCard > 0 && !isAnimating) {
//        setIsAnimating(true);
//        setAnimationDirection('prev');
//        setTimeout(() => {
//          setCurrentCard(currentCard - 1);
//          setIsAnimating(false);
//          setAnimationDirection('');
//         // Scroll to top of the flashcard content
//       if (flashcardContentRef.current) {
//         flashcardContentRef.current.scrollTop = 0;
//       }
      
//       // Also scroll the main flashcard container to top
//       const mainCard = document.querySelector('.enhanced-flashcard-main .enhanced-flashcard-content');
//       if (mainCard) {
//         mainCard.scrollTop = 0;
//       }
      
//       // Scroll the entire flashcard container to top
//       const flashcardContainer = document.querySelector('.enhanced-flashcard-container');
//       if (flashcardContainer) {
//         flashcardContainer.scrollTop = 0;
//       }
//          // if (flashcardTopRef.current) {
//          //   flashcardTopRef.current.scrollIntoView({ behavior: "auto" });
//          // } else {
//          //   window.scrollTo(0, 0);
//          // }
//          // window.scrollTo({ top: 0, behavior: "auto" });
//        }, 500);
//      }
//    };
 
//    const toggleBookmark = () => {
//      const newBookmarked = new Set(bookmarkedCards);
//      if (newBookmarked.has(currentCard)) {
//        newBookmarked.delete(currentCard);
//      } else {
//        newBookmarked.add(currentCard);
//      }
//      setBookmarkedCards(newBookmarked);
//    };
 
//    const progressPercentage = ((currentCard + 1) / totalCards) * 100;
 
//    if (!isOpen) return null;
 
//    // Helper to render array of {type, content}
//    const renderContentArray = (arr) =>
//      Array.isArray(arr) && arr.length > 0
//        ? arr.map((item, idx) =>
//            item.type === "text" ? (
//              <span key={idx}>{item.content}</span>
//            ) : item.type === "image" ? (
//              // If image is a relative path, adjust as needed
//              <img key={idx} src={item.content} alt="" style={{ maxWidth: 200, maxHeight: 200, display: "block", margin: "8px 0" }} />
//            ) : null
//          )
//        : null;
 
//    return (
//      <div id="mathjax-options-wrapper">
//        <MathJaxContext config={mathJaxConfig}>
//          <div className="enhanced-flashcard-overlay">
//            <div className="enhanced-flashcard-container">
//              {/* Next Card (Background) */}
//              {currentCard < totalCards - 1 && (
//                <div
//                  className={`enhanced-flashcard-background next-card ${
//                    isAnimating && animationDirection === "next"
//                      ? "animating"
//                      : ""
//                  }`}
//                >
//                  <div className="enhanced-flashcard-header">
//                    <h2 className="enhanced-flashcard-title">
//                      {flashcards[currentCard + 1].title}
//                    </h2>
//                    <button
//                      className="close-btn"
//                      style={{ position: "relative" }}
//                    >
//                      <RxCross2 />
//                    </button>
//                  </div>
//                  <div
//                    className="enhanced-flashcard-content"
//                    ref={flashcardContentRef}
//                  >
//                    <div className="enhanced-flashcard-progress-section">
//                      <div className="enhanced-flashcard-progress-info">
//                        <div className="enhanced-flashcard-counter">
//                          <span style={{ color: "#8AB424" }}>
//                            {currentCard + 1}
//                          </span>{" "}
//                          of {totalCards}
//                        </div>
//                        <div className="enhanced-flashcard-progress-bar">
//                          <div
//                            className="enhanced-flashcard-progress-fill"
//                            style={{
//                              width: `${
//                                ((currentCard + 1) / totalCards) * 100
//                              }%`,
//                            }}
//                          ></div>
//                        </div>
//                      </div>
//                      <button className="enhanced-flashcard-bookmark-btn">
//                        <FaRegBookmark className="not-bookmarked" />
//                      </button>
//                    </div>
//                  </div>
//                </div>
//              )}

//              {/* Previous Card (Background) */}
//              {/* {currentCard > 0 && (
//            <div className={`enhanced-flashcard-background prev-card ${isAnimating && animationDirection === 'prev' ? 'animating' : ''}`}>
//              <div className="enhanced-flashcard-header">
//                <h2 className="enhanced-flashcard-title">
//                  {flashcards[currentCard - 1].title}
//                </h2>
//                <button className="close-btn" style={{ position: 'relative' }}>
//                  <RxCross2 />
//                </button>
//              </div>
//              <div className="enhanced-flashcard-content">
//                <div className="enhanced-flashcard-progress-section">
//                  <div className="enhanced-flashcard-progress-info">
//                    <div className="enhanced-flashcard-counter">
//                      <span style={{ color: "#8AB424" }}>{currentCard}</span> of {totalCards}
//                    </div>
//                    <div className="enhanced-flashcard-progress-bar">
//                      <div
//                        className="enhanced-flashcard-progress-fill"
//                        style={{ width: `${(currentCard / totalCards) * 100}%` }}
//                      ></div>
//                    </div>
//                  </div>
//                  <button className="enhanced-flashcard-bookmark-btn">
//                    <FaRegBookmark className="not-bookmarked" />
//                  </button>
//                </div>
//              </div>
//            </div>
//          )} */}
//              {currentCard > 0 && (
//                <div
//                  className={`enhanced-flashcard-background prev-card ${
//                    isAnimating && animationDirection === "prev"
//                      ? "animating"
//                      : ""
//                  }`}
//                >
//                  <div className="enhanced-flashcard-header">
//                    <h2 className="enhanced-flashcard-title">
//                      {flashcards[currentCard - 1].title}
//                    </h2>
//                    <button
//                      className="close-btn"
//                      style={{ position: "relative" }}
//                    >
//                      <RxCross2 />
//                    </button>
//                  </div>
//                  <div className="enhanced-flashcard-content">
//                    <div className="enhanced-flashcard-progress-section">
//                      <div className="enhanced-flashcard-progress-info">
//                        <div className="enhanced-flashcard-counter">
//                          <span style={{ color: "#8AB424" }}>
//                            {currentCard + 1}
//                          </span>{" "}
//                          of {totalCards}
//                        </div>
//                        <div className="enhanced-flashcard-progress-bar">
//                          <div
//                            className="enhanced-flashcard-progress-fill"
//                            style={{
//                              width: `${(currentCard / totalCards) * 100}%`,
//                            }}
//                          ></div>
//                        </div>
//                      </div>
//                      <button className="enhanced-flashcard-bookmark-btn">
//                        <FaRegBookmark className="not-bookmarked" />
//                      </button>
//                    </div>
//                  </div>
//                </div>
//              )}
//              {/* Main Current Card */}
//              <div
//                className={`enhanced-flashcard-main ${
//                  isAnimating ? "animating" : ""
//                }`}
//              >
//                <div className="enhanced-flashcard-header">
//                  <h2 className="enhanced-flashcard-title">
//                    {/* {flashcards[currentCard]?.title} */}
//                    title.....
//                  </h2>
//                  <button
//                    onClick={onClose}
//                    className="close-btn"
//                    style={{ position: "relative" }}
//                  >
//                    <RxCross2 />
//                  </button>
//                </div>

//                <div className="enhanced-flashcard-content">
//                  <div className="enhanced-flashcard-progress-section">
//                    <div className="enhanced-flashcard-progress-info">
//                      <div className="enhanced-flashcard-counter">
//                        <span style={{ color: "#8AB424" }}>
//                          {currentCard + 1}
//                        </span>{" "}
//                        of {totalCards}
//                      </div>
//                      <div className="enhanced-flashcard-progress-bar">
//                        <div
//                          className="enhanced-flashcard-progress-fill"
//                          style={{ width: `${progressPercentage}%` }}
//                        ></div>
//                      </div>
//                    </div>
//                  </div>

//                  <div className="enhanced-flashcard-points">
//                    <div className="enhanced-flashcard-example">
//                      <div className="enhanced-flashcard-example-header">
//                        <h3 className="enhanced-flashcard-example-title">
//                          Concepts you aced
//                        </h3>
//                      </div>
//                      <p className="enhanced-flashcard-example-text">
//                        hhsjdsadhgs hskhd
//                      </p>

//                      <p className="enhanced-flashcard-example-text">
//                        hhsjdsadhgs hskhd
//                      </p>
//                      <p className="enhanced-flashcard-example-text">
//                        hhsjdsadhgs hskhd
//                      </p>
//                    </div>
                   
//                    <br />

//                    <div className="enhanced-flashcard-example">
//                      <div className="enhanced-flashcard-example-header">
//                        <h3 className="enhanced-flashcard-example-title">
//                          Concepts that need practice
//                        </h3>
//                      </div>
//                      <p className="enhanced-flashcard-example-text">
//                        hhsjdsadhgs hskhd
//                      </p>
//                      <p className="enhanced-flashcard-example-text">
//                        hhsjdsadhgs hskhd
//                      </p>
//                      <p className="enhanced-flashcard-example-text">
//                        hhsjdsadhgs hskhd
//                      </p>
//                    </div>

//                    {/* {Array.isArray(flashcards[currentCard]?.content?.definition) && flashcards[currentCard]?.content?.definition?.length > 0 && (
//    <div className="enhanced-flashcard-point">
//      <div className="enhanced-flashcard-point-text">
//        {flashcards[currentCard]?.content?.definition?.map((fItem, index) => {
//          console.log("Flashcard Item:", fItem);
//          if (fItem.type === "text") {
//            // Split by <BP> if present, otherwise treat as one concept
//            const parts = fItem.content.includes("<BP>")
//              ? fItem.content.split("<BP>").filter(Boolean)
//              : [fItem.content];
//            return parts.map((part, subIdx) => (
//              <React.Fragment key={`${index}-${subIdx}`}>
//                <div
//                  style={{
//                    display: "flex",
//                    alignItems: "center",
//                    gap: 12,
//                    marginBottom: 16,
//                    justifyContent: "flex-start",
//                  }}
//                >
//                  <Image src={FlashcardLI} alt="flashcard icon" width={15} height={15} />
//                  {fItem.isLatex ? (
//                    <MathJax dangerouslySetInnerHTML={{ __html: part.trim() }} />
//                  ) : (
//                    <p
//                      style={{ margin: 0, textAlign: "center" }}
//                      dangerouslySetInnerHTML={{
//                        __html: DOMPurify.sanitize(part.trim()),
//                      }}
//                    ></p>
//                  )}
//                </div>
//                <hr style={{ width: "100%", margin: "12px auto", border: "0", borderTop: "1px solid #e0e0e0" }} />
//              </React.Fragment>
//            ));
//          } else if (fItem.type === "image" && fItem.content) {
//            return (
//              <React.Fragment key={index}>
//                <div
//                  style={{
//                    display: "flex",
//                    alignItems: "center",
//                    gap: 12,
//                    marginBottom: 16,
//                    justifyContent: "flex-start",
//                  }}
//                >
//                  <Image
//                    src={fItem.content}
//                    width={200}
//                    height={200}
//                    style={{ marginTop: "20px" }}
//                    alt="Formula Image"
//                  />
//                </div>
//                <hr style={{ width: "60%", margin: "12px auto", border: "0", borderTop: "1px solid #e0e0e0" }} />
//              </React.Fragment>
//            );
//          } else {
//            return null;
//          }
//        })}
//      </div>
//    </div>
//  )} */}
//                  </div>

//                  {/* Example Box */}
//                  {/* <div className="enhanced-flashcard-example">
//                <div className="enhanced-flashcard-example-header">
//                  <h3 className="enhanced-flashcard-example-title">
//                    Example
//                  </h3>
//                  <button className="enhanced-flashcard-example-video-btn">
//                    <Image
//                      src={StdVideo}
//                      alt="flashcard icon"
//                      width={20}
//                      height={20}
//                    />
//                    Watch Video
//                  </button>
//                </div>
//                <p className="enhanced-flashcard-example-text">
 
//      {flashcards[currentCard]?.content?.examples && flashcards[currentCard]?.content?.examples?.length > 0 ? (
//    flashcards[currentCard]?.content?.examples?.map((item, idx) => (
//      <React.Fragment key={idx}>
//        {item.type === "text" ? (
//          item.isLatex ? (
//            <MathJax
//              dangerouslySetInnerHTML={{
//                __html: formatTextContent(item.content),
//              }}
//            />
//          ) : (
//            <p
//              dangerouslySetInnerHTML={{
//                __html: formatTextContent(DOMPurify.sanitize(item.content)),
//              }}
//            />
//          )
//        ) : item.type === "image" && item.content ? (
//          <></>
//          // <Image
//          //   src={item.content}
//          //   width={200}
//          //   height={200}
//          //   style={{ marginTop: "20px" }}
//          //   alt="Example Image"
//          // />
//        ) : null}
//      </React.Fragment>
//    ))
//  ) : (
//    <span>No examples available.</span>
//  )}
//                </p>
//              </div> */}
//                </div>

//                {/* Navigation */}
//                <div className="enhanced-flashcard-navigation">
//                  <button
//                    onClick={handlePrevious}
//                    disabled={currentCard === 0 || isAnimating}
//                    className="enhanced-flashcard-nav-btn"
//                  >
//                    <FiArrowLeft />
//                  </button>

//                  <button
//                    className="understood-btn"
//                    style={{ width: "70%" }}
//                    onClick={handleStartTest}
//                  >
//                    Start Test
//                  </button>

//                  <button
//                    onClick={handleNext}
//                    disabled={currentCard === totalCards - 1 || isAnimating}
//                    className="enhanced-flashcard-nav-btn"
//                  >
//                    <FiArrowRight />
//                  </button>
//                </div>
//              </div>
//            </div>
//            <div className="enhanced-flashcard-instructions">
//              {/* Press ← or → to navigate, 'B' to bookmark, 'Esc' to close */}
//            </div>
//          </div>
//        </MathJaxContext>
//      </div>
//    );
// };

// export default FlashcardsubmitTest;

import React, { useState, useEffect, useRef } from 'react';
import { MathJaxContext, MathJax } from 'better-react-mathjax';
import DOMPurify from 'dompurify';
import Image from 'next/image';
import { RxCross2 } from 'react-icons/rx';
import { FaRegBookmark, FaBookmark } from 'react-icons/fa';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import FlashcardLI from "../../../../public/images/studentimg/flashcardLI.svg";
import StdVideo from "../../../../public/images/studentimg/stdVideo.svg";
import { useRouter } from 'next/navigation';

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

const FlashcardsubmitTest = ({ isOpen, onClose, rFeedbackData, revId, sectionId, setIsLoader }) => {
  const router = useRouter();
  const flashcardContentRef = useRef(null);
  const [currentCard, setCurrentCard] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationDirection, setAnimationDirection] = useState('');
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
      setAnimationDirection('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!isOpen) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrevious();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'b' || e.key === 'B') {
        e.preventDefault();
        toggleBookmark();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isOpen, currentCard, isAnimating]);

  const handleNext = () => {
    if (currentCard < totalCards - 1 && !isAnimating) {
      setIsAnimating(true);
      setAnimationDirection('next');
      setTimeout(() => {
        setCurrentCard(currentCard + 1);
        setIsAnimating(false);
        setAnimationDirection('');
        
        // Scroll to top of the flashcard content
        if (flashcardContentRef.current) {
          flashcardContentRef.current.scrollTop = 0;
        }
        
        // Also scroll the main flashcard container to top
        const mainCard = document.querySelector('.enhanced-flashcard-main .enhanced-flashcard-content');
        if (mainCard) {
          mainCard.scrollTop = 0;
        }
        
        // Scroll the entire flashcard container to top
        const flashcardContainer = document.querySelector('.enhanced-flashcard-container');
        if (flashcardContainer) {
          flashcardContainer.scrollTop = 0;
        }
      }, 500);
    }
  };

  const handlePrevious = () => {
    if (currentCard > 0 && !isAnimating) {
      setIsAnimating(true);
      setAnimationDirection('prev');
      setTimeout(() => {
        setCurrentCard(currentCard - 1);
        setIsAnimating(false);
        setAnimationDirection('');
        
        // Scroll to top of the flashcard content
        if (flashcardContentRef.current) {
          flashcardContentRef.current.scrollTop = 0;
        }
        
        // Also scroll the main flashcard container to top
        const mainCard = document.querySelector('.enhanced-flashcard-main .enhanced-flashcard-content');
        if (mainCard) {
          mainCard.scrollTop = 0;
        }
        
        // Scroll the entire flashcard container to top
        const flashcardContainer = document.querySelector('.enhanced-flashcard-container');
        if (flashcardContainer) {
          flashcardContainer.scrollTop = 0;
        }
      }, 500);
    }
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
        <div style={{ 
          textAlign: 'left', 
          padding: '20px', 
        //   color: '#666',
        //   backgroundColor: type === 'ace' ? '#f0f8f0' : '#fff8f0',
        //   borderRadius: '8px',
        //   border: type === 'ace' ? '2px dashed #28a745' : '2px dashed #ffc107'
        }}>
          <p style={{ margin: 0}}>
            {type === 'ace' 
              ? 'No concepts aced yet. Keep practicing!' 
              : 'Great! No concepts need additional practice.'}
          </p>
        </div>
      );
    }

    return (
      <div style={{ 
        maxHeight: '200px', 
        overflowY: 'auto',
        padding: '10px 0'
      }}>
        {concepts.map((concept, index) => (
          <div key={index} 
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            marginBottom: '12px',
            padding: '8px',
            // backgroundColor: type === 'ace' ? '#f0f8f0' : '#fff0f0',
            // borderRadius: '6px',
            // border: `1px solid ${type === 'ace' ? '#d4edda' : '#f8d7da'}`
          }}
          >

            <p style={{ margin: 0, fontSize: '14px', lineHeight: '1.4' }}>
              {concept}
             <hr style={{ 
  width: '100%', 
  border: 'none', 
  borderTop: '1px solid #e0e0e0',
  clear: 'both'
}}/>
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
                    {feedbackData[currentCard + 1]?.chapter_name || `Chapter ${currentCard + 2}`}
                  </h2>
                  <button
                    className="close-btn"
                    style={{ position: "relative" }}
                  >
                    <RxCross2 />
                  </button>
                </div>
                <div
                  className="enhanced-flashcard-content"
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
                            width: `${
                              ((currentCard + 2) / totalCards) * 100
                            }%`,
                          }}
                        ></div>
                        

                        <div style={{ 
            fontSize: '14px', 
            color: '#666', 
            marginTop: '8px',
            marginBottom: '8px',
            textAlign: 'center',
            fontWeight: '500'
          }}>
            {feedbackData[currentCard + 1]?.chapter_name || `Chapter ${currentCard + 2}`}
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
                    {feedbackData[currentCard - 1]?.chapter_name || `Chapter ${currentCard}`}
                  </h2>
                  <button
                    className="close-btn"
                    style={{ position: "relative" }}
                  >
                    <RxCross2 />
                  </button>
                </div>
                <div className="enhanced-flashcard-content">
                  <div className="enhanced-flashcard-progress-section">
                    <div className="enhanced-flashcard-progress-info">
                      <div className="enhanced-flashcard-counter">
                        <span style={{ color: "#8AB424" }}>
                          {currentCard}
                        </span>{" "}
                        of {totalCards}
                      </div>
                      <div className="enhanced-flashcard-progress-bar">
                        <div
                          className="enhanced-flashcard-progress-fill"
                          style={{
                            width: `${(currentCard / totalCards) * 100}%`,
                          }}
                        ></div>

                        <div style={{ 
            fontSize: '14px', 
            color: '#666', 
            marginTop: '8px',
            marginBottom: '8px',
            textAlign: 'center',
            fontWeight: '500'
          }}>
            {feedbackData[currentCard - 1]?.chapter_name || `Chapter ${currentCard}`}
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

              <div className="enhanced-flashcard-content">
                <div className="enhanced-flashcard-progress-section">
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

                      <div style={{ 
          fontSize: '14px', 
          color: '#666', 
          marginTop: '8px',
          marginBottom: '8px',
          textAlign: 'center',
          fontWeight: '500'
        }}>
          {currentChapter?.chapter_name || `Chapter ${currentCard + 1}`}
        </div>
                    </div>
                  </div>
                </div>

                <div className="enhanced-flashcard-points">
                  {/* Concepts you aced */}

                    {currentChapter?.ace && currentChapter.ace.length > 0 && (
                  <div className="enhanced-flashcard-submit-test" style={{ marginBottom: '24px' }}>
                    <div className="enhanced-flashcard-example-header" 
                    >
                      <h3 className="enhanced-flashcard-example-title" 
                      style={{ 
                        color: "#28a745",
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        margin: 0
                      }}
                      >
                        Concepts you aced
                      </h3>
                    </div>
                    {/* {renderConceptsList(currentChapter?.ace, 'ace')} */}

                 
      {renderConceptsList(currentChapter.ace, 'ace')}
    
                  </div>
                    )}

                  {/* Concepts that need practice */}
                    {currentChapter?.not_ace && currentChapter.not_ace.length > 0 && (
                  <div className="enhanced-flashcard-submit-test" style={{ marginBottom: '24px' }}>
                    <div className="enhanced-flashcard-example-header"
                    >
                      <h3 className="enhanced-flashcard-example-title" 
                      style={{ 
                        color: "#dc3545",
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        margin: 0
                      }}>
                        Concepts that need practice
                      </h3>
                    </div>
                    {/* {currentChapter?.not_ace && currentChapter.not_ace.length > 0 && ( */}
      {renderConceptsList(currentChapter?.not_ace, 'not_ace')}
    {/* ) } */}
                   
                  </div>)}

                  {/* Summary section */}
                  {/* <div className="enhanced-flashcard-summary" style={{ 
                    marginTop: '20px', 
                    padding: '15px', 
                    backgroundColor: '#f8f9fa', 
                    borderRadius: '8px',
                    border: '1px solid #e9ecef'
                  }}>
                    <h4 style={{ margin: '0 0 10px 0', color: '#495057' }}>Chapter Summary</h4>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                      <span style={{ color: '#28a745' }}>
                        ✅ Aced: {currentChapter?.ace?.length || 0} concepts
                      </span>
                      <span style={{ color: '#dc3545' }}>
                        📚 Need Practice: {currentChapter?.not_ace?.length || 0} concepts
                      </span>
                    </div>
                    <div style={{ 
                      marginTop: '10px', 
                      padding: '8px', 
                      backgroundColor: '#e9ecef', 
                      borderRadius: '4px',
                      textAlign: 'center',
                      fontSize: '12px',
                      color: '#6c757d'
                    }}>
                      Overall Performance: {currentChapter?.ace?.length || 0} out of {(currentChapter?.ace?.length || 0) + (currentChapter?.not_ace?.length || 0)} concepts mastered
                    </div>
                  </div> */}
                </div>
              </div>

              {/* Navigation */}
              <div className="enhanced-flashcard-navigation">
                <button
                  onClick={handlePrevious}
                  disabled={currentCard === 0 || isAnimating}
                  className="enhanced-flashcard-nav-btn"
                  style={{
                    opacity: currentCard === 0 || isAnimating ? 0.5 : 1,
                    cursor: currentCard === 0 || isAnimating ? 'not-allowed' : 'pointer'
                  }}
                >
                  <FiArrowLeft />
                </button>

                <button
                  className="understood-btn"
                  style={{ width: "70%" }}
                  onClick={handleStartTest}
                >
                  Start Test
                </button>

                <button
                  onClick={handleNext}
                  disabled={currentCard === totalCards - 1 || isAnimating}
                  className="enhanced-flashcard-nav-btn"
                  style={{
                    opacity: currentCard === totalCards - 1 || isAnimating ? 0.5 : 1,
                    cursor: currentCard === totalCards - 1 || isAnimating ? 'not-allowed' : 'pointer'
                  }}
                >
                  <FiArrowRight />
                </button>
              </div>
            </div>
          </div>
          <div className="enhanced-flashcard-instructions">
            <p style={{ 
              margin: 0, 
              fontSize: '12px', 
              color: '#666',
              textAlign: 'center'
            }}>
              Press ← or → to navigate between chapters • 'Esc' to close
            </p>
          </div>
        </div>
      </MathJaxContext>
    </div>
  );
};

export default FlashcardsubmitTest;