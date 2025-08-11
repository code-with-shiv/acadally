import React, { useState, useEffect, useRef } from "react";
import { MathJaxContext, MathJax } from "better-react-mathjax";
import DOMPurify from "dompurify";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import { FaRegBookmark, FaBookmark } from "react-icons/fa";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import FlashcardLI from "../../../../public/images/studentimg/flashcardLI.svg";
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

    return (
      <div
        style={{
          maxHeight: "200px",
          overflowY: "auto",
          padding: "10px 0",
        }}
      >
        {concepts.map((concept, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "flex-start",
              marginBottom: "12px",
              padding: "8px",
            }}
          >
            <p style={{ margin: 0, fontSize: "14px", lineHeight: "1.4" }}>
              {concept}
              <hr
                style={{
                  width: "100%",
                  border: "none",
                  borderTop: "1px solid #e0e0e0",
                  clear: "both",
                }}
              />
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
                            width: `${((currentCard + 2) / totalCards) * 100}%`,
                          }}
                        ></div>

                        <div
                          style={{
                            fontSize: "14px",
                            color: "#666",
                            marginTop: "8px",
                            marginBottom: "8px",
                            textAlign: "center",
                            fontWeight: "500",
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
                <div className="enhanced-flashcard-content">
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
                            color: "#666",
                            marginTop: "8px",
                            marginBottom: "8px",
                            textAlign: "center",
                            fontWeight: "500",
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

              <div className="enhanced-flashcard-content">
                <div
                  className="enhanced-flashcard-progress-section"
                  style={{ marginBottom: "25px" }}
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
                          color: "#666",
                          marginTop: "8px",
                          marginBottom: "8px",
                          textAlign: "center",
                          fontWeight: "500",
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
                      style={{ marginBottom: "24px" }}
                    >
                      <div className="enhanced-flashcard-example-header">
                        <h3
                          className="enhanced-flashcard-example-title"
                          style={{
                            color: "#28a745",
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
                      </div>
                    )}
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
                    cursor:
                      currentCard === 0 || isAnimating
                        ? "not-allowed"
                        : "pointer",
                  }}
                >
                  <FiArrowLeft />
                </button>
                <button
                  className="understood-btn"
                  style={{ width: "100%" }}
                  onClick={() => {
                    setIsLoader(true);
                    router.push(
                      `/student/revisionreview?revid=${revId}&section_id=${sectionId}&review_name=${reviewChapterName}&subject_name=${reviewSubjectName}`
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
                    router.push(`/student/revisionzone`);
                  }}
                >
                  Go to revision
                </button>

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
