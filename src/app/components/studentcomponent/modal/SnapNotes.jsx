import React, { useState, useEffect, useRef } from "react";
import { MathJaxContext, MathJax } from "better-react-mathjax";
import DOMPurify from "dompurify";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import { FaRegBookmark, FaBookmark } from "react-icons/fa";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import FlashcardLI from "../../../../../public/images/studentimg/flashcardLI.svg";
import StdVideo from "../../../../../public/images/studentimg/stdVideo.svg";
import { useRouter } from "next/navigation";
import Gems from "../../../../../public/images/studentimg/Gems.svg";
import axiosInstance from "../../../auth";
import { createPortal } from "react-dom";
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
const SnapNotes = ({
  isOpen,
  onClose,
  rFeedbackData,
  revId,
  sectionId,
  setIsLoader,
  review_name,
  subject_name,
  // New props for quest/booster functionality:
  resourceData,
  handleQuestQuiz,
  handleBoosterRedirect,
  balanceData,
  chapterId,
  courseId,
  schoolId,
  chapterName,
  userData,
  setFreeTrialBtcNew1,
  setIsSubscriptionEndedPopUp,
  paaData = null,
  quizlength = 0,
  handleBoostClickpopup = null,
  fetchStudentBookmarks = null,
  handleBoostClick = null,
  showBoostButton = false,
  setShowVideoPlayer,
  setShowUpgradePopup,
}) => {
  const router = useRouter();
  const flashcardContentRef = useRef(null);
  const [currentCard, setCurrentCard] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationDirection, setAnimationDirection] = useState("");
  const [bookmarkedCards, setBookmarkedCards] = useState(new Set());
  const [selectedMedia, setSelectedMedia] = useState(null);
  const handleStartTest = () => {
    if (setIsLoader) {
      setIsLoader(true);
    }

    // Check if we have quest or booster available
    if (resourceData?.data[0]?.having_PE) {
      // Handle Quest
      handleQuestQuiz(
        revId,
        resourceData.data[0].required_gem,
        resourceData.data[0].reward_awarded,
        resourceData.data[0].topic_name,
        schoolId,
        sectionId,
        resourceData.data[0].is_topic_submit,
        resourceData.data[0].is_topic_open,
        chapterName,
        subject_name
      );
    } else if (
      resourceData?.data[0]?.having_PAA &&
      resourceData?.data[0]?.topic_button_disable === false
    ) {
      // Handle Booster
      handleBoosterRedirect();
    }
  };

  const lus = rFeedbackData || [];
  const renderBoostButton = () => {
    if (!paaData || !handleBoostClickpopup || !fetchStudentBookmarks) {
      return (
        <button className="understood-btn" style={{ width: "35%" }}>
          Boost
        </button>
      );
    }

    return quizlength > 0 && paaData?.data?.booster_enable ? (
      <button
        className={
          paaData?.data?.version == 2
            ? "Booster-start-btn-mastery"
            : "Booster-start-btn"
        }
        onClick={() => {
          // fetchStudentBookmarks(paaData?.data?.lu_list);
          handleBoostClick();
          // Optionally close the current modal
          onClose();
        }}
      >
        {paaData?.data?.version == 2 ? "Boost to Mastery" : "Boost"}
      </button>
    ) : (
      !(quizlength < 1 && paaData?.data?.version === 2) && (
        <button
          className="Booster-start-btn"
          onClick={() => {
            handleBoostClickpopup();
            // Optionally close the current modal
            onClose();
          }}
        >
          Boost
        </button>
      )
    );
  };

  const formatTextContent = (content) => {
    if (!content) return "";

    // First, sanitize the content
    let formatted = DOMPurify.sanitize(content);

    // Convert \n to <br> for line breaks
    // formatted = formatted.replace(/\\n/g, "<br>");
    formatted = formatted.replace(/\n/g, "<br>");

    // Convert **text** to <strong>text</strong> for bold
    formatted = formatted.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");

    // Handle LaTeX math expressions (keep them intact)
    // This regex preserves \\( \\) and \\[ \\] expressions
    formatted = formatted.replace(/\\\\/g, "\\");

    return formatted;
  };

  const flashcards = lus.map((lu, idx) => {
    // Map core_concept (definition) - Fix the mapping logic
    let definition = [];
    if (Array.isArray(lu.core_concept) && lu.core_concept.length > 0) {
      // The API returns core_concept as a simple array, not nested
      definition = lu.core_concept.map((item) => ({
        type: item.type,
        content: item.content,
        isLatex: lu.is_latex,
      }));
    }

    // Map solved_problem (examples) - also simplify this
    let examples = [];
    if (Array.isArray(lu.solved_problem) && lu.solved_problem.length > 0) {
      examples = lu.solved_problem.map((item) => ({
        type: item.type,
        content: item.content,
        isLatex: lu.is_latex,
      }));
    }

    return {
      id: idx + 1,
      title: lu.lu_name || lu.name, // Use 'name' instead of 'lu_name'
      bookmark: lu.book_card,
      content: {
        definition, // array of {type, content, isLatex}
        formula: "", // map if you have formula
        examples, // array of {type, content, isLatex}
        note: "", // map if you have note
      },
      example: lu.example || "",
      isLatex: lu.is_latex,
      videoUrl: lu.video_url, // Assuming 'video' is a field in the API response
      videocount: lu.count,
    };
  });
  const totalCards = flashcards.length;
  // Initialize bookmarked cards based on API data
  useEffect(() => {
    if (isOpen && flashcards.length > 0) {
      const initialBookmarks = new Set();
      flashcards.forEach((card, index) => {
        if (card.bookmark === true) {
          initialBookmarks.add(index);
        }
      });
      setBookmarkedCards(initialBookmarks);
      setCurrentCard(0);
      setIsAnimating(false);
      setAnimationDirection("");
    }
  }, [isOpen]);

  const removeBookmark = async (luId) => {
    try {
      const response = await axiosInstance.delete(
        "/studentapis/remove_bookmark",
        {
          data: {
            lu_id: luId,
          },
        }
      );
      return true;
    } catch (error) {
      console.error(
        "Error removing bookmark:",
        error.response?.data || error.message
      );
      if (error.response) {
        console.error("Response status:", error.response.status);
        console.error("Response headers:", error.response.headers);
      }
      return false;
    }
  };
  const handleVideoClick = (video_url) => {
    setSelectedMedia({
      topicName: flashcards[currentCard]?.title || "Learning Unit",
      metadata: "Educational Video",
      url: video_url,
    });
  };
  const addBookmark = async (luId) => {
    try {
      const response = await axiosInstance.post("/studentapis/add_bookmark", {
        lu_id: luId,
      });
      return true;
    } catch (error) {
      console.error(
        "Error adding bookmark:",
        error.response?.data || error.message
      );
      if (error.response) {
        console.error("Response status:", error.response.status);
        console.error("Response headers:", error.response.headers);
      }
      return false;
    }
  };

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

  // Add this MathJax typesetting useEffect for LaTeX content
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
  }, [currentCard, isOpen, rFeedbackData, flashcards]);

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

  const toggleBookmark = async () => {
    const currentLu = lus[currentCard];

    if (!currentLu || !currentLu.lu_id) {
      console.error("No LU ID available for bookmark operation");
      console.error("Available fields:", Object.keys(currentLu || {}));
      return;
    }

    const isCurrentlyBookmarked = bookmarkedCards.has(currentCard);
    // Store the original state before optimistic update
    const originalBookmarkedState = new Set(bookmarkedCards);

    // Optimistically update UI
    const newBookmarked = new Set(bookmarkedCards);
    if (isCurrentlyBookmarked) {
      newBookmarked.delete(currentCard);
    } else {
      newBookmarked.add(currentCard);
    }

    // Update the state immediately
    setBookmarkedCards(newBookmarked);
    // Make API call
    let apiSuccess;
    if (isCurrentlyBookmarked) {
      apiSuccess = await removeBookmark(currentLu.lu_id);
    } else {
      apiSuccess = await addBookmark(currentLu.lu_id);
    }

    // If API call failed, revert the UI change
    if (!apiSuccess) {
      console.error("API call failed, reverting bookmark state");
      setBookmarkedCards(originalBookmarkedState);
    }
  };
  const progressPercentage = ((currentCard + 1) / totalCards) * 100;
  if (!isOpen) return null;

  const hasNavigationButtons = () => {
    const hasPrevious = currentCard > 0 && !isAnimating;
    const hasNext = currentCard < totalCards - 1 && !isAnimating;
    const hasStartTest =
      resourceData?.data[0]?.having_PE ||
      resourceData?.data[0]?.having_PAA ||
      showBoostButton;

    return hasPrevious || hasNext || hasStartTest;
  };
  return (
    createPortal(<div id="mathjax-options-wrapper" style={{ zIndex: 10000 }}>
      <MathJaxContext config={mathJaxConfig}>
        <div className="enhanced-flashcard-overlay">
          <div className="enhanced-flashcard-container">
            {currentCard < totalCards - 1 && (
              <div
                className={`enhanced-flashcard-background next-card ${isAnimating && animationDirection === "next"
                  ? "animating"
                  : ""
                  }`}
              >
                <div className="enhanced-flashcard-header">
                  <h2 className="enhanced-flashcard-title">
                    {flashcards[currentCard + 1].title}
                  </h2>
                  <button
                    className="close-btn"
                    style={{ position: "relative" }}
                  >
                    <RxCross2 />
                  </button>
                </div>
                <div
                  className={`${hasNavigationButtons()
                    ? "enhanced-flashcard-content"
                    : "enhanced-flashcard-content-nobutton"
                    }`}
                  ref={flashcardContentRef}
                >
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
                          style={{
                            width: `${((currentCard + 1) / totalCards) * 100}%`,
                          }}
                        ></div>
                      </div>
                    </div>

                    {/* Next card bookmark button: */}
                    <button className="enhanced-flashcard-bookmark-btn">
                      {bookmarkedCards.has(currentCard + 1) ? (
                        <FaBookmark className="bookmarked" />
                      ) : (
                        <FaRegBookmark className="not-bookmarked" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
            {currentCard > 0 && (
              <div
                className={`enhanced-flashcard-background prev-card ${isAnimating && animationDirection === "prev"
                  ? "animating"
                  : ""
                  }`}
              >
                <div className="enhanced-flashcard-header">
                  <h2 className="enhanced-flashcard-title">
                    {flashcards[currentCard - 1]?.title}
                  </h2>
                  <button
                    className="close-btn"
                    style={{ position: "relative" }}
                  >
                    <RxCross2 />
                  </button>
                </div>
                <div
                  className={`${hasNavigationButtons()
                    ? "enhanced-flashcard-content"
                    : "enhanced-flashcard-content-nobutton"
                    }`}
                >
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
                          style={{
                            width: `${(currentCard / totalCards) * 100}%`,
                          }}
                        ></div>
                      </div>
                    </div>

                    <button className="enhanced-flashcard-bookmark-btn">
                      {bookmarkedCards.has(currentCard - 1) ? (
                        <FaBookmark className="bookmarked" />
                      ) : (
                        <FaRegBookmark className="not-bookmarked" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
            {/* Main Current Card */}
            <div
              className={`enhanced-flashcard-main ${isAnimating ? "animating" : ""
                }`}
            >
              <div className="enhanced-flashcard-header">
                <h2 className="enhanced-flashcard-title">
                  {flashcards[currentCard]?.title}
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
                className={`${hasNavigationButtons()
                  ? "enhanced-flashcard-content"
                  : "enhanced-flashcard-content-nobutton"
                  }`}
              >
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
                    </div>
                  </div>
                  <button
                    onClick={toggleBookmark}
                    className="enhanced-flashcard-bookmark-btn"
                  >
                    {bookmarkedCards.has(currentCard) ? (
                      <FaBookmark className="bookmarked" />
                    ) : (
                      <FaRegBookmark className="not-bookmarked" />
                    )}
                  </button>
                </div>

                <div className="enhanced-flashcard-points">
                  {Array.isArray(
                    flashcards[currentCard]?.content?.definition
                  ) &&
                    flashcards[currentCard]?.content?.definition?.length >
                    0 && (
                      <div className="enhanced-flashcard-point">
                        <div className="enhanced-flashcard-point-text">
                          {flashcards[currentCard]?.content?.definition?.map(
                            (fItem, index) => {
                              if (fItem.type === "text") {
                                // Split by <BP> if present, otherwise treat as one concept
                                const parts = fItem.content.includes("<BP>")
                                  ? fItem.content.split("<BP>").filter(Boolean)
                                  : [fItem.content];
                                return parts.map((part, subIdx) => (
                                  <React.Fragment key={`${index}-${subIdx}`}>
                                    <div
                                      style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 12,
                                        marginBottom: 16,
                                        justifyContent: "flex-start",
                                      }}
                                    >
                                      <Image
                                        src={FlashcardLI}
                                        alt="flashcard icon"
                                        width={15}
                                        height={15}
                                      />
                                      {fItem.isLatex ? (
                                        <MathJax
                                          dangerouslySetInnerHTML={{
                                            __html: part.trim(),
                                          }}
                                        />
                                      ) : (
                                        <p
                                          style={{
                                            margin: 0,
                                            textAlign: "center",
                                          }}
                                          dangerouslySetInnerHTML={{
                                            __html: DOMPurify.sanitize(
                                              part.trim()
                                            ),
                                          }}
                                        ></p>
                                      )}
                                    </div>
                                    <hr
                                      style={{
                                        width: "100%",
                                        margin: "12px auto",
                                        border: "0",
                                        borderTop: "1px solid #e0e0e0",
                                      }}
                                    />
                                  </React.Fragment>
                                ));
                              } else if (
                                fItem.type === "image" &&
                                fItem.content
                              ) {
                                return (
                                  <React.Fragment key={index}>
                                    <div
                                      style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 12,
                                        marginBottom: 16,
                                        justifyContent: "flex-start",
                                      }}
                                    >
                                      <Image
                                        src={fItem.content}
                                        width={0}
                                        height={0}
                                        sizes="100vw"
                                        style={{
                                          width: "auto", // Auto width based on natural dimensions
                                          height: "auto", // Auto height based on natural dimensions
                                          maxWidth: "300px", // Maximum width constraint
                                          maxHeight: "300px", // Maximum height constraint
                                          marginTop: "20px",
                                          marginLeft: "25px",
                                        }}
                                        unoptimized
                                        alt="Formula Image"
                                      />
                                    </div>
                                    <hr
                                      style={{
                                        width: "60%",
                                        margin: "12px auto",
                                        border: "0",
                                        borderTop: "1px solid #e0e0e0",
                                      }}
                                    />
                                  </React.Fragment>
                                );
                              } else {
                                return null;
                              }
                            }
                          )}
                        </div>
                      </div>
                    )}
                </div>

                {/* Example Box */}
                <div className="enhanced-flashcard-example">
                  <div className="enhanced-flashcard-example-header">
                    <h3 className="enhanced-flashcard-example-title">
                      Example
                    </h3>

                    {flashcards[currentCard]?.videocount > 0 && (
                      <button
                        className="enhanced-flashcard-example-video-btn"
                        onClick={() => {
                          if (
                            userData?.is_b2c == true &&
                            userData?.is_valid_plan == false
                          ) {
                            if (userData?.subscription_id == null) {
                              setFreeTrialBtcNew1(true); // Show free trial expired popup
                            } else {
                              setIsSubscriptionEndedPopUp(true); // Show subscription ended popup
                            }
                            return;
                            // }
                          }
                          // B2B user logic (when is_b2c is false) - Your current case
                          if (userData?.is_valid_plan && userData?.plan_access?.video_access) {
                            // User has valid plan and video access - play video
                            handleVideoClick(flashcards[currentCard]?.videoUrl);
                          } else {
                            // User doesn't have valid plan or video access - show upgrade popup
                            setShowUpgradePopup(true);
                          }
                        }}
                      >
                        <Image
                          src={StdVideo}
                          alt="flashcard icon"
                          width={20}
                          height={20}
                        />
                        Watch Video
                      </button>
                    )}
                  </div>
                  <p className="enhanced-flashcard-example-text">
                    {flashcards[currentCard]?.content?.examples &&
                      flashcards[currentCard]?.content?.examples?.length > 0 ? (
                      flashcards[currentCard]?.content?.examples?.map(
                        (item, idx) => (
                          <React.Fragment key={idx}>
                            {item.type === "text" ? (
                              item.isLatex ? (
                                <MathJax
                                  dangerouslySetInnerHTML={{
                                    __html: formatTextContent(item.content),
                                  }}
                                />
                              ) : (
                                <p
                                  dangerouslySetInnerHTML={{
                                    __html: formatTextContent(
                                      DOMPurify.sanitize(item.content)
                                    ),
                                  }}
                                />
                              )
                            ) : item.type === "image" && item.content ? (
                              <>
                                <Image
                                  src={item.content}
                                  width={0}
                                  height={0}
                                  sizes="100vw"
                                  style={{
                                    width: "auto", // Auto width based on natural dimensions
                                    height: "auto", // Auto height based on natural dimensions
                                    maxWidth: "300px", // Maximum width constraint
                                    maxHeight: "300px", // Maximum height constraint
                                    marginTop: "20px",
                                  }}
                                  unoptimized
                                  alt="Example Image"
                                />
                              </>
                            ) : null}
                          </React.Fragment>
                        )
                      )
                    ) : (
                      <span>No examples available.</span>
                    )}
                  </p>
                </div>
              </div>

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
                ) : (
                  <div></div>
                )}

                {/* Conditional Button based on having_PE or having_PAA */}
                {resourceData?.data[0]?.having_PE ||
                  resourceData?.data[0]?.having_PAA ? (
                  <>
                    {(() => {
                      if (resourceData?.data[0]?.having_PE) {
                        return (
                          <button
                            className="understood-btn"
                            style={{ width: "35%" }}
                            onClick={handleStartTest}
                          >
                            {resourceData?.data[0]?.is_topic_open ? (
                              "Resume Quest"
                            ) : (
                              <span className="quest-button-content">
                                Start Quest
                                (Use{" "}
                                {resourceData?.data[0]?.required_gem}
                                <Image
                                  src={Gems}
                                  alt="Gems"
                                  width={15}
                                  height={15}
                                  style={{
                                    verticalAlign: "middle",
                                    marginLeft: "4px",
                                  }}
                                />
                                )
                              </span>
                            )}
                          </button>
                        );
                      } else if (
                        resourceData?.data[0]?.having_PAA &&
                        resourceData?.data[0]?.topic_button_disable === false
                      ) {
                        return (
                          <button
                            className="btn-rgt"
                            style={{ width: "35%" }}
                            onClick={handleStartTest}
                          >
                            Start Booster
                          </button>
                        );
                      }
                    })()}
                  </>
                ) : (
                  showBoostButton && renderBoostButton()
                )}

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
                ) : (
                  <div></div>
                )}
              </div>
            </div>
          </div>
          <div className="enhanced-flashcard-instructions">
            {/* Press ← or → to navigate, 'B' to bookmark, 'Esc' to close */}
          </div>
        </div>

        {selectedMedia && (
          createPortal(<div style={{ zIndex: 10000 }} className="modal-overlay">
            <div className="video-modal-content">
              <div className="dfjs ">
                <h3 className=" ">Video</h3>
                <button
                  className="close-btn"
                  style={{ position: "relative" }}
                  onClick={() => setSelectedMedia(null)}
                >
                  {" "}
                  <RxCross2 />{" "}
                </button>
              </div>
              <p className="modalDetail">
                {selectedMedia.topicName}
              </p>
              <div className="video-container" style={{ marginTop: "30px" }}>
                {selectedMedia?.url ? (
                  <video
                    width="100%"
                    className="responsive-video"
                    controls
                    controlsList="nodownload noremoteplayback"
                    onContextMenu={(e) => e.preventDefault()}
                    autoPlay={true}
                    playsInline
                  >
                    <source src={selectedMedia.url} type="video/mp4" />
                  </video>
                ) : (
                  <p>No video available</p>
                )}
              </div>
            </div>
          </div>, document.body)
        )}
      </MathJaxContext>
    </div>, document.body)
  );
};

export default SnapNotes;
