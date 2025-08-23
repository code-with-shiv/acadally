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

  console.log("Flashcard data:", rFeedbackData);
  const lus = rFeedbackData || [];
  console.log("Learning Units:", lus);

  const renderBoostButton = () => {
    if (!paaData || !handleBoostClickpopup || !fetchStudentBookmarks) {
      return <button className="understood-btn" style={{ width:"35%" }}>Boost</button>;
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
      videocount:lu.count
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
      console.log("Making DELETE request to remove bookmark for:", luId);
      const response = await axiosInstance.delete(
        "/studentapis/remove_bookmark",
        {
          data: {
            lu_id: luId,
          },
        }
      );
      console.log("Remove bookmark response:", response.data);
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
      console.log("Making POST request to add bookmark for:", luId);
      const response = await axiosInstance.post("/studentapis/add_bookmark", {
        lu_id: luId,
      });
      console.log("Add bookmark response:", response.data);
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

  useEffect(() => {
    console.log("Bookmarked cards state changed:", bookmarkedCards);
    console.log(
      "Current card bookmark status:",
      bookmarkedCards.has(currentCard)
    );
  }, [bookmarkedCards, currentCard]);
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
        // if (flashcardTopRef.current) {
        //   flashcardTopRef.current.scrollIntoView({ behavior: "auto" });
        // } else {
        //   window.scrollTo(0, 0);
        // }
        // window.scrollTo({ top: 0, behavior: "auto" });
      }, 500);
    }
  };

  const toggleBookmark = async () => {
    const currentLu = lus[currentCard];
    console.log("Current LU data:", currentLu);
    console.log("Current card index:", currentCard);

    if (!currentLu || !currentLu.lu_id) {
      console.error("No LU ID available for bookmark operation");
      console.error("Available fields:", Object.keys(currentLu || {}));
      return;
    }

    const isCurrentlyBookmarked = bookmarkedCards.has(currentCard);
    console.log("Is currently bookmarked:", isCurrentlyBookmarked);

    // Store the original state before optimistic update
    const originalBookmarkedState = new Set(bookmarkedCards);

    // Optimistically update UI
    const newBookmarked = new Set(bookmarkedCards);
    if (isCurrentlyBookmarked) {
      newBookmarked.delete(currentCard);
      console.log("Removing bookmark - UI updated optimistically");
    } else {
      newBookmarked.add(currentCard);
      console.log("Adding bookmark - UI updated optimistically");
    }

    // Update the state immediately
    setBookmarkedCards(newBookmarked);
    console.log("Updated bookmarked cards:", newBookmarked);

    // Make API call
    let apiSuccess;
    if (isCurrentlyBookmarked) {
      console.log("Removing bookmark for LU ID:", currentLu.lu_id);
      apiSuccess = await removeBookmark(currentLu.lu_id);
    } else {
      console.log("Adding bookmark for LU ID:", currentLu.lu_id);
      apiSuccess = await addBookmark(currentLu.lu_id);
    }

    console.log("API success:", apiSuccess);

    // If API call failed, revert the UI change
    if (!apiSuccess) {
      console.error("API call failed, reverting bookmark state");
      setBookmarkedCards(originalBookmarkedState);
    } else {
      console.log("Bookmark operation successful");
      // REMOVE THIS LINE - it's causing issues:
      // setBookmarkedCards(prev => new Set(prev));
    }
  };
  const progressPercentage = ((currentCard + 1) / totalCards) * 100;

  if (!isOpen) return null;

  // Helper to render array of {type, content}
  const renderContentArray = (arr) =>
    Array.isArray(arr) && arr.length > 0
      ? arr.map((item, idx) =>
          item.type === "text" ? (
            <span key={idx}>{item.content}</span>
          ) : item.type === "image" ? (
            // If image is a relative path, adjust as needed
            <img
              key={idx}
              src={item.content}
              alt=""
              style={{
                maxWidth: 200,
                maxHeight: 200,
                display: "block",
                margin: "8px 0",
              }}
            />
          ) : null
        )
      : null;
const hasNavigationButtons = () => {
  const hasPrevious = currentCard > 0 && !isAnimating;
  const hasNext = currentCard < totalCards - 1 && !isAnimating;
  const hasStartTest = (resourceData?.data[0]?.having_PE || resourceData?.data[0]?.having_PAA) || showBoostButton;
  
  return hasPrevious || hasNext || hasStartTest;
};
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
                  // className="enhanced-flashcard-content"
                  className={`${
  hasNavigationButtons() 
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
                className={`enhanced-flashcard-background prev-card ${
                  isAnimating && animationDirection === "prev"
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
                // className="enhanced-flashcard-content"
                 className={`${
  hasNavigationButtons() 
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
              className={`enhanced-flashcard-main ${
                isAnimating ? "animating" : ""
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
              // className="enhanced-flashcard-content"
               className={`${
  hasNavigationButtons() 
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
                              console.log("Flashcard Item:", fItem);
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
                                          marginLeft:"25px",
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

                    {/* <button className="enhanced-flashcard-example-video-btn">
                      <Image
                        src={StdVideo}
                        alt="flashcard icon"
                        width={20}
                        height={20}
                      />
                      Watch Video
                    </button> */}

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
                          // Default logic
                          userData?.is_valid_plan
                            ? handleVideoClick(
                                flashcards[currentCard]?.videoUrl
                              )
                            : setShowUpgradePopup(true);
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
                                {/* <Image
                                  src={item.content}
                                  width={200}
                                  height={200}
                                  style={{ marginTop: "20px" }}
                                  alt="Example Image"
                                /> */}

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
                                Start Quest (Use{" "}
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
          <div className="modal-overlay">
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
                {selectedMedia.topicName} -{" "}
                <span>{selectedMedia.metadata}</span>
              </p>
              <div className="video-container" style={{ marginTop: "30px" }}>
                {selectedMedia?.url ? (
                  <video
                    width="100%"
                    height="400px"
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
          </div>
        )}
      </MathJaxContext>
    </div>
  );
};

export default SnapNotes;

// import React, { useState, useEffect, useRef } from "react";
// import { MathJaxContext, MathJax } from "better-react-mathjax";
// import DOMPurify from "dompurify";
// import Image from "next/image";
// import { RxCross2 } from "react-icons/rx";
// import { FaRegBookmark, FaBookmark } from "react-icons/fa";
// import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
// import FlashcardLI from "../../../../../public/images/studentimg/flashcardLI.svg";
// import StdVideo from "../../../../../public/images/studentimg/stdVideo.svg";
// import { useRouter } from "next/navigation";
// import Gems from "../../../../../public/images/studentimg/Gems.svg";
// import axiosInstance from "../../../auth";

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

// // TypewriterText Component - LaTeX shows instantly, regular text types
// const TypewriterText = ({
//   text,
//   speed = 50,
//   delay = 0,
//   className = "",
//   style = {},
//   onComplete = null,
//   isLatex = false
// }) => {
//   const [displayText, setDisplayText] = useState("");
//   const [isComplete, setIsComplete] = useState(false);

//   useEffect(() => {
//     if (!text) return;

//     setDisplayText("");
//     setIsComplete(false);

//     const timer = setTimeout(() => {
//       if (isLatex) {
//         // For LaTeX - show INSTANTLY without any character animation
//         console.log("🔥 LaTeX INSTANT display:", text);
//         setDisplayText(text);
//         setIsComplete(true);
//         onComplete && onComplete();
//       } else {
//         // For regular text - use character-by-character typewriter
//         console.log("⌨️ Regular text typewriter:", text);
//         let currentIndex = 0;
//         const cleanText = text.replace(/<[^>]*>/g, '');

//         const interval = setInterval(() => {
//           if (currentIndex <= cleanText.length) {
//             setDisplayText(cleanText.slice(0, currentIndex));
//             currentIndex++;
//           } else {
//             clearInterval(interval);
//             setIsComplete(true);
//             onComplete && onComplete();
//           }
//         }, speed);

//         return () => clearInterval(interval);
//       }
//     }, delay);

//     return () => clearTimeout(timer);
//   }, [text, speed, delay, isLatex, onComplete]);

//   // CRITICAL: Early return for LaTeX with MathJax
//   if (isLatex) {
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
//   return (
//     <div className={className} style={style}>
//       <span>{displayText}</span>
//       {!isComplete && <span className="typewriter-cursor">|</span>}
//     </div>
//   );
// };

// // Typewriter styles
// const typewriterStyles = `
//   .typewriter-cursor {
//     animation: blink 1s infinite;
//     color: #8AB424;
//     font-weight: bold;
//   }

//   @keyframes blink {
//     0%, 50% { opacity: 1; }
//     51%, 100% { opacity: 0; }
//   }
// `;

// const SnapNotes = ({
//   isOpen,
//   onClose,
//   rFeedbackData,
//   revId,
//   sectionId,
//   setIsLoader,
//   review_name,
//   subject_name,
//   // New props for quest/booster functionality:
//   resourceData,
//   handleQuestQuiz,
//   handleBoosterRedirect,
//   balanceData,
//   chapterId,
//   courseId,
//   schoolId,
//   chapterName,
//   userData,
//   setFreeTrialBtcNew1,
//   setIsSubscriptionEndedPopUp,
//   paaData = null,
//   quizlength = 0,
//   handleBoostClickpopup = null,
//   fetchStudentBookmarks = null,
//   handleBoostClick = null,
//   showBoostButton = false,
// }) => {
//   const router = useRouter();
//   const flashcardContentRef = useRef(null);
//   const [currentCard, setCurrentCard] = useState(0);
//   const [isAnimating, setIsAnimating] = useState(false);
//   const [animationDirection, setAnimationDirection] = useState("");
//   const [bookmarkedCards, setBookmarkedCards] = useState(new Set());
//   const [cardChangeKey, setCardChangeKey] = useState(0); // Add this for typewriter resets

//   const handleStartTest = () => {
//     if (setIsLoader) {
//       setIsLoader(true);
//     }

//     // Check if we have quest or booster available
//     if (resourceData?.data[0]?.having_PE) {
//       // Handle Quest
//       handleQuestQuiz(
//         revId,
//         resourceData.data[0].required_gem,
//         resourceData.data[0].reward_awarded,
//         resourceData.data[0].topic_name,
//         schoolId,
//         sectionId,
//         resourceData.data[0].is_topic_submit,
//         resourceData.data[0].is_topic_open,
//         chapterName,
//         subject_name
//       );
//     } else if (
//       resourceData?.data[0]?.having_PAA &&
//       resourceData?.data[0]?.topic_button_disable === false
//     ) {
//       // Handle Booster
//       handleBoosterRedirect();
//     }
//   };

//   console.log("Flashcard data:", rFeedbackData);
//   const lus = rFeedbackData || [];
//   console.log("Learning Units:", lus);

//   const renderBoostButton = () => {
//     if (!paaData || !handleBoostClickpopup) {
//       return (
//         <button
//           className="understood-btn"
//           style={{ width: "70%" }}
//           onClick={() => console.log('Default boost button clicked')}
//         >
//           Boost
//         </button>
//       );
//     }

//     return quizlength > 0 && paaData?.data?.booster_enable ? (
//       <button
//         className={paaData?.data?.version == 2 ? "v2-btn-rgt understood-btn" : "btn-rgt understood-btn"}
//         style={{ width: "70%" }}
//         onClick={() => {
//           console.log('Boost to Mastery clicked');
//           handleBoostClick && handleBoostClick();
//           onClose();
//         }}
//       >
//         {paaData?.data?.version == 2 ? "Boost to Mastery" : "Boost"}
//       </button>
//     ) : (
//       !(quizlength < 1 && paaData?.data?.version === 2) && (
//         <button
//           className="understood-btn"
//           style={{ width: "70%" }}
//           onClick={() => {
//             console.log('Handle boost click popup called');
//             handleBoostClickpopup();
//             onClose();
//           }}
//         >
//           Boost
//         </button>
//       )
//     );
//   };

//   const formatTextContent = (content) => {
//     if (!content) return "";

//     // First, sanitize the content
//     let formatted = DOMPurify.sanitize(content);

//     // Convert \n to <br> for line breaks
//     formatted = formatted.replace(/\\n/g, "<br>");
//     formatted = formatted.replace(/\n/g, "<br>");

//     // Convert **text** to <strong>text</strong> for bold
//     formatted = formatted.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");

//     // Handle LaTeX math expressions (keep them intact)
//     // This regex preserves \\( \\) and \\[ \\] expressions
//     formatted = formatted.replace(/\\\\/g, "\\");

//     return formatted;
//   };

//   const flashcards = lus.map((lu, idx) => {
//     // Map core_concept (definition) - Fix the mapping logic
//     let definition = [];
//     if (Array.isArray(lu.core_concept) && lu.core_concept.length > 0) {
//       // The API returns core_concept as a simple array, not nested
//       definition = lu.core_concept.map((item) => {
//         const isItemLatex = item.is_latex === true || lu.is_latex === true;
//         console.log(`📝 Definition item ${idx}: isLatex=${isItemLatex}`, item);
//         return {
//           type: item.type,
//           content: item.content,
//           isLatex: isItemLatex,
//         };
//       });
//     }

//     // Map solved_problem (examples) - also simplify this
//     let examples = [];
//     if (Array.isArray(lu.solved_problem) && lu.solved_problem.length > 0) {
//       examples = lu.solved_problem.map((item) => {
//         const isItemLatex = item.is_latex === true || lu.is_latex === true;
//         console.log(`📝 Example item ${idx}: isLatex=${isItemLatex}`, item);
//         return {
//           type: item.type,
//           content: item.content,
//           isLatex: isItemLatex,
//         };
//       });
//     }

//     return {
//       id: idx + 1,
//       title: lu.lu_name || lu.name, // Use 'name' instead of 'lu_name'
//       bookmark: lu.book_card,
//       content: {
//         definition, // array of {type, content, isLatex}
//         formula: "", // map if you have formula
//         examples, // array of {type, content, isLatex}
//         note: "", // map if you have note
//       },
//       example: lu.example || "",
//       isLatex: lu.is_latex,
//     };
//   });
//   const totalCards = flashcards.length;

//   // Initialize bookmarked cards based on API data
//   useEffect(() => {
//     if (isOpen && flashcards.length > 0) {
//       const initialBookmarks = new Set();
//       flashcards.forEach((card, index) => {
//         if (card.bookmark === true) {
//           initialBookmarks.add(index);
//         }
//       });
//       setBookmarkedCards(initialBookmarks);
//       setCurrentCard(0);
//       setIsAnimating(false);
//       setAnimationDirection("");
//       setCardChangeKey(0); // Reset typewriter key
//     }
//   }, [isOpen]);

//   const removeBookmark = async (luId) => {
//     try {
//       console.log("Making DELETE request to remove bookmark for:", luId);
//       const response = await axiosInstance.delete(
//         "/studentapis/remove_bookmark",
//         {
//           data: {
//             lu_id: luId,
//           },
//         }
//       );
//       console.log("Remove bookmark response:", response.data);
//       return true;
//     } catch (error) {
//       console.error(
//         "Error removing bookmark:",
//         error.response?.data || error.message
//       );
//       return false;
//     }
//   };

//   const addBookmark = async (luId) => {
//     try {
//       console.log("Making POST request to add bookmark for:", luId);
//       const response = await axiosInstance.post("/studentapis/add_bookmark", {
//         lu_id: luId,
//       });
//       console.log("Add bookmark response:", response.data);
//       return true;
//     } catch (error) {
//       console.error(
//         "Error adding bookmark:",
//         error.response?.data || error.message
//       );
//       return false;
//     }
//   };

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

//   const toggleBookmark = async () => {
//     const currentLu = lus[currentCard];
//     console.log("Current LU data:", currentLu);
//     console.log("Current card index:", currentCard);

//     if (!currentLu || !currentLu.lu_id) {
//       console.error("No LU ID available for bookmark operation");
//       console.error("Available fields:", Object.keys(currentLu || {}));
//       return;
//     }

//     const isCurrentlyBookmarked = bookmarkedCards.has(currentCard);
//     console.log("Is currently bookmarked:", isCurrentlyBookmarked);

//     // Store the original state before optimistic update
//     const originalBookmarkedState = new Set(bookmarkedCards);

//     // Optimistically update UI
//     const newBookmarked = new Set(bookmarkedCards);
//     if (isCurrentlyBookmarked) {
//       newBookmarked.delete(currentCard);
//       console.log("Removing bookmark - UI updated optimistically");
//     } else {
//       newBookmarked.add(currentCard);
//       console.log("Adding bookmark - UI updated optimistically");
//     }

//     // Update the state immediately
//     setBookmarkedCards(newBookmarked);
//     console.log("Updated bookmarked cards:", newBookmarked);

//     // Make API call
//     let apiSuccess;
//     if (isCurrentlyBookmarked) {
//       console.log("Removing bookmark for LU ID:", currentLu.lu_id);
//       apiSuccess = await removeBookmark(currentLu.lu_id);
//     } else {
//       console.log("Adding bookmark for LU ID:", currentLu.lu_id);
//       apiSuccess = await addBookmark(currentLu.lu_id);
//     }

//     console.log("API success:", apiSuccess);

//     // If API call failed, revert the UI change
//     if (!apiSuccess) {
//       console.error("API call failed, reverting bookmark state");
//       setBookmarkedCards(originalBookmarkedState);
//     } else {
//       console.log("Bookmark operation successful");
//     }
//   };

//   const progressPercentage = ((currentCard + 1) / totalCards) * 100;

//   if (!isOpen) return null;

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
//                     text={flashcards[currentCard + 1].title}
//                     speed={30}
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
//                       </div>
//                     </div>
//                     <button className="enhanced-flashcard-bookmark-btn">
//                       {bookmarkedCards.has(currentCard + 1) ? (
//                         <FaBookmark className="bookmarked" />
//                       ) : (
//                         <FaRegBookmark className="not-bookmarked" />
//                       )}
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
//                     text={flashcards[currentCard - 1]?.title}
//                     speed={30}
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
//                         <span style={{ color: "#8AB424" }}>
//                           {currentCard}
//                         </span>{" "}
//                         of {totalCards}
//                       </div>
//                       <div className="enhanced-flashcard-progress-bar">
//                         <div
//                           className="enhanced-flashcard-progress-fill"
//                           style={{
//                             width: `${(currentCard / totalCards) * 100}%`,
//                           }}
//                         ></div>
//                       </div>
//                     </div>
//                     <button className="enhanced-flashcard-bookmark-btn">
//                       {bookmarkedCards.has(currentCard - 1) ? (
//                         <FaBookmark className="bookmarked" />
//                       ) : (
//                         <FaRegBookmark className="not-bookmarked" />
//                       )}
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
//                   text={flashcards[currentCard]?.title || ""}
//                   speed={40}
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
//                 <div className="enhanced-flashcard-progress-section">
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
//                     </div>
//                   </div>
//                   <button
//                     onClick={toggleBookmark}
//                     className="enhanced-flashcard-bookmark-btn"
//                   >
//                     {bookmarkedCards.has(currentCard) ? (
//                       <FaBookmark className="bookmarked" />
//                     ) : (
//                       <FaRegBookmark className="not-bookmarked" />
//                     )}
//                   </button>
//                 </div>

//                 <div className="enhanced-flashcard-points">
//                   {Array.isArray(
//                     flashcards[currentCard]?.content?.definition
//                   ) &&
//                     flashcards[currentCard]?.content?.definition?.length >
//                       0 && (
//                       <div className="enhanced-flashcard-point">
//                         <div className="enhanced-flashcard-point-text">
//                           {flashcards[currentCard]?.content?.definition?.map(
//                             (fItem, index) => {
//                               console.log("🔍 Processing definition item:", fItem);
//                               console.log("🔍 IsLatex:", fItem.isLatex);

//                               if (fItem.type === "text") {
//                                 // Split by <BP> if present, otherwise treat as one concept
//                                 const parts = fItem.content.includes("<BP>")
//                                   ? fItem.content.split("<BP>").filter(Boolean)
//                                   : [fItem.content];

//                                 return parts.map((part, subIdx) => (
//                                   <React.Fragment key={`${index}-${subIdx}`}>
//                                     <div
//                                       style={{
//                                         display: "flex",
//                                         alignItems: "flex-start",
//                                         gap: 12,
//                                         marginBottom: 16,
//                                         justifyContent: "flex-start",
//                                       }}
//                                     >
//                                       <Image
//                                         src={FlashcardLI}
//                                         alt="flashcard icon"
//                                         width={15}
//                                         height={15}
//                                       />
//                                       <div style={{ flex: 1 }}>
//                                         <TypewriterText
//                                           key={`definition-${cardChangeKey}-${index}-${subIdx}`}
//                                           text={part.trim()}
//                                           speed={25}
//                                           delay={index * 500 + subIdx * 300}
//                                           isLatex={fItem.isLatex}
//                                           style={{ margin: 0, textAlign: "left" }}
//                                         />
//                                       </div>
//                                     </div>
//                                     <hr
//                                       style={{
//                                         width: "100%",
//                                         margin: "12px auto",
//                                         border: "0",
//                                         borderTop: "1px solid #e0e0e0",
//                                       }}
//                                     />
//                                   </React.Fragment>
//                                 ));
//                               } else if (
//                                 fItem.type === "image" &&
//                                 fItem.content
//                               ) {
//                                 return (
//                                   <React.Fragment key={index}>
//                                     <div
//                                       style={{
//                                         display: "flex",
//                                         alignItems: "center",
//                                         gap: 12,
//                                         marginBottom: 16,
//                                         justifyContent: "flex-start",
//                                       }}
//                                     >
//                                       <Image
//                                         src={fItem.content}
//                                         width={200}
//                                         height={200}
//                                         style={{ marginTop: "20px" }}
//                                         alt="Formula Image"
//                                       />
//                                     </div>
//                                     <hr
//                                       style={{
//                                         width: "60%",
//                                         margin: "12px auto",
//                                         border: "0",
//                                         borderTop: "1px solid #e0e0e0",
//                                       }}
//                                     />
//                                   </React.Fragment>
//                                 );
//                               } else {
//                                 return null;
//                               }
//                             }
//                           )}
//                         </div>
//                       </div>
//                     )}
//                 </div>

//                 {/* Example Box */}
//                 <div className="enhanced-flashcard-example">
//                   <div className="enhanced-flashcard-example-header">
//                     <TypewriterText
//                       key={`example-header-${cardChangeKey}`}
//                       text="Example"
//                       speed={60}
//                       delay={1000}
//                       className="enhanced-flashcard-example-title"
//                       isLatex={false}
//                     />
//                     <button className="enhanced-flashcard-example-video-btn">
//                       <Image
//                         src={StdVideo}
//                         alt="flashcard icon"
//                         width={20}
//                         height={20}
//                       />
//                       Watch Video
//                     </button>
//                   </div>
//                   <div className="enhanced-flashcard-example-text">
//                     {flashcards[currentCard]?.content?.examples &&
//                     flashcards[currentCard]?.content?.examples?.length > 0 ? (
//                       flashcards[currentCard]?.content?.examples?.map(
//                         (item, idx) => (
//                           <React.Fragment key={idx}>
//                             {item.type === "text" ? (
//                               <TypewriterText
//                                 key={`example-${cardChangeKey}-${idx}`}
//                                 text={formatTextContent(item.content)}
//                                 speed={15}
//                                 delay={1500 + idx * 300}
//                                 isLatex={item.isLatex}
//                               />
//                             ) : item.type === "image" && item.content ? (
//                               <Image
//                                 src={item.content}
//                                 width={200}
//                                 height={200}
//                                 style={{ marginTop: "20px" }}
//                                 alt="Example Image"
//                               />
//                             ) : null}
//                           </React.Fragment>
//                         )
//                       )
//                     ) : (
//                       <TypewriterText
//                         key={`no-examples-${cardChangeKey}`}
//                         text="No examples available."
//                         speed={40}
//                         delay={1500}
//                         isLatex={false}
//                       />
//                     )}
//                   </div>
//                 </div>
//               </div>

//               <div className="enhanced-flashcard-navigation">
//                 {/* Only show previous button if not at first card and not animating */}
//                 {!(currentCard === 0 || isAnimating) && (
//                   <button
//                     onClick={handlePrevious}
//                     className="enhanced-flashcard-nav-btn"
//                   >
//                     <FiArrowLeft />
//                   </button>
//                 )}

//                 {/* Conditional Button based on having_PE or having_PAA */}
//                 {resourceData?.data[0]?.having_PE ||
//                 resourceData?.data[0]?.having_PAA ? (
//                   <>
//                     {(() => {
//                       if (resourceData?.data[0]?.having_PE) {
//                         return (
//                           <button
//                             className="understood-btn"
//                             style={{ width: "70%" }}
//                             onClick={handleStartTest}
//                           >
//                             {resourceData?.data[0]?.is_topic_open ? (
//                               "Resume Quest"
//                             ) : (
//                               <span className="quest-button-content">
//                                 Start Quest (Use{" "}
//                                 {resourceData?.data[0]?.required_gem}
//                                 <Image
//                                   src={Gems}
//                                   alt="Gems"
//                                   width={15}
//                                   height={15}
//                                   style={{
//                                     verticalAlign: "middle",
//                                     marginLeft: "4px",
//                                   }}
//                                 />
//                                 )
//                               </span>
//                             )}
//                           </button>
//                         );
//                       } else if (
//                         resourceData?.data[0]?.having_PAA &&
//                         resourceData?.data[0]?.topic_button_disable === false
//                       ) {
//                         return (
//                           <button
//                             className="btn-rgt"
//                             style={{ width: "70%" }}
//                             onClick={handleStartTest}
//                           >
//                             Start Booster
//                           </button>
//                         );
//                       }
//                     })()}
//                   </>
//                 ) : (
//                   showBoostButton && renderBoostButton()
//                 )}

//                 {/* Only show next button if not at last card and not animating */}
//                 {!(currentCard === totalCards - 1 || isAnimating) && (
//                   <button
//                     onClick={handleNext}
//                     className="enhanced-flashcard-nav-btn"
//                   >
//                     <FiArrowRight />
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>
//           <div className="enhanced-flashcard-instructions">
//             {/* Press ← or → to navigate, 'B' to bookmark, 'Esc' to close */}
//           </div>
//         </div>
//       </MathJaxContext>
//     </div>
//   );
// };

// export default SnapNotes;

// import React, { useState, useEffect, useRef } from "react";
// import { MathJaxContext, MathJax } from "better-react-mathjax";
// import DOMPurify from "dompurify";
// import Image from "next/image";
// import { RxCross2 } from "react-icons/rx";
// import { FaRegBookmark, FaBookmark } from "react-icons/fa";
// import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
// import FlashcardLI from "../../../../../public/images/studentimg/flashcardLI.svg";
// import StdVideo from "../../../../../public/images/studentimg/stdVideo.svg";
// import { useRouter } from "next/navigation";
// import Gems from "../../../../../public/images/studentimg/Gems.svg";
// import axiosInstance from "../../../auth";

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

// // FIXED TypewriterText Component - ALL content gets typewriter effect
// const TypewriterText = ({
//   text,
//   speed = 50,
//   delay = 0,
//   className = "",
//   style = {},
//   onComplete = null,
//   isLatex = false
// }) => {
//   const [displayText, setDisplayText] = useState("");
//   const [isComplete, setIsComplete] = useState(false);

//   // Enhanced LaTeX detection function - BUT WE'LL USE IT ONLY FOR RENDERING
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
//       // CRITICAL CHANGE: ALL content gets typewriter animation (including LaTeX)
//       console.log("⌨️ STARTING TYPEWRITER ANIMATION FOR ALL CONTENT");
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

// // Typewriter styles
// const typewriterStyles = `
//   .typewriter-cursor {
//     animation: blink 1s infinite;
//     color: #8AB424;
//     font-weight: bold;
//   }

//   @keyframes blink {
//     0%, 50% { opacity: 1; }
//     51%, 100% { opacity: 0; }
//   }
// `;

// const SnapNotes = ({
//   isOpen,
//   onClose,
//   rFeedbackData,
//   revId,
//   sectionId,
//   setIsLoader,
//   review_name,
//   subject_name,
//   resourceData,
//   handleQuestQuiz,
//   handleBoosterRedirect,
//   balanceData,
//   chapterId,
//   courseId,
//   schoolId,
//   chapterName,
//   userData,
//   setFreeTrialBtcNew1,
//   setIsSubscriptionEndedPopUp,
//   paaData = null,
//   quizlength = 0,
//   handleBoostClickpopup = null,
//   fetchStudentBookmarks = null,
//   handleBoostClick = null,
//   showBoostButton = false,
// }) => {
//   const router = useRouter();
//   const flashcardContentRef = useRef(null);
//   const [currentCard, setCurrentCard] = useState(0);
//   const [isAnimating, setIsAnimating] = useState(false);
//   const [animationDirection, setAnimationDirection] = useState("");
//   const [bookmarkedCards, setBookmarkedCards] = useState(new Set());
//   const [cardChangeKey, setCardChangeKey] = useState(0);

//   const handleStartTest = () => {
//     if (setIsLoader) {
//       setIsLoader(true);
//     }

//     if (resourceData?.data[0]?.having_PE) {
//       handleQuestQuiz(
//         revId,
//         resourceData.data[0].required_gem,
//         resourceData.data[0].reward_awarded,
//         resourceData.data[0].topic_name,
//         schoolId,
//         sectionId,
//         resourceData.data[0].is_topic_submit,
//         resourceData.data[0].is_topic_open,
//         chapterName,
//         subject_name
//       );
//     } else if (
//       resourceData?.data[0]?.having_PAA &&
//       resourceData?.data[0]?.topic_button_disable === false
//     ) {
//       handleBoosterRedirect();
//     }
//   };

//   console.log("Flashcard data:", rFeedbackData);
//   const lus = rFeedbackData || [];
//   console.log("Learning Units:", lus);

//   const renderBoostButton = () => {
//     if (!paaData || !handleBoostClickpopup || !fetchStudentBookmarks) {
//       return <button className="understood-btn">Boost</button>;
//     }

//     return quizlength > 0 && paaData?.data?.booster_enable ? (
//       <button
//         className={
//           paaData?.data?.version == 2
//             ? "v2-btn-rgt understood-btn"
//             : "btn-rgt understood-btn"
//         }
//         onClick={() => {
//           handleBoostClick();
//           onClose();
//         }}
//       >
//         {paaData?.data?.version == 2 ? "Boost to Mastery" : "Boost"}
//       </button>
//     ) : (
//       !(quizlength < 1 && paaData?.data?.version === 2) && (
//         <button
//           className="understood-btn"
//           onClick={() => {
//             handleBoostClickpopup();
//             onClose();
//           }}
//         >
//           Boost
//         </button>
//       )
//     );
//   };

//   const formatTextContent = (content) => {
//     if (!content) return "";

//     // First, sanitize the content
//     let formatted = DOMPurify.sanitize(content);

//     // Convert \n to <br> for line breaks
//     formatted = formatted.replace(/\\n/g, "<br>");
//     formatted = formatted.replace(/\n/g, "<br>");

//     // Convert **text** to <strong>text</strong> for bold
//     formatted = formatted.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");

//     // Handle LaTeX math expressions (keep them intact)
//     // This regex preserves \\( \\) and \\[ \\] expressions
//     formatted = formatted.replace(/\\\\/g, "\\");

//     return formatted;
//   };

//   // Enhanced flashcards mapping with better LaTeX detection
//   const flashcards = lus.map((lu, idx) => {
//     // Map core_concept (definition)
//     let definition = [];
//     if (Array.isArray(lu.core_concept) && lu.core_concept.length > 0) {
//       definition = lu.core_concept.map((item) => {
//         const itemLatex = Boolean(item.is_latex);
//         const luLatex = Boolean(lu.is_latex);
//         const finalLatex = itemLatex || luLatex;

//         console.log(`📝 MAPPING Definition ${idx}:`);
//         console.log(`   - item.is_latex: ${item.is_latex} -> ${itemLatex}`);
//         console.log(`   - lu.is_latex: ${lu.is_latex} -> ${luLatex}`);
//         console.log(`   - FINAL isLatex: ${finalLatex}`);
//         console.log(`   - content: "${item.content?.substring(0, 50) || 'N/A'}"`);

//         return {
//           type: item.type,
//           content: item.content,
//           isLatex: finalLatex,
//         };
//       });
//     }

//     // Map solved_problem (examples)
//     let examples = [];
//     if (Array.isArray(lu.solved_problem) && lu.solved_problem.length > 0) {
//       examples = lu.solved_problem.map((item) => {
//         const itemLatex = Boolean(item.is_latex);
//         const luLatex = Boolean(lu.is_latex);
//         const finalLatex = itemLatex || luLatex;

//         console.log(`📝 MAPPING Example ${idx}: isLatex=${finalLatex}`);
//         return {
//           type: item.type,
//           content: item.content,
//           isLatex: finalLatex,
//         };
//       });
//     }

//     return {
//       id: idx + 1,
//       title: lu.lu_name || lu.name,
//       bookmark: lu.book_card,
//       content: {
//         definition,
//         formula: "",
//         examples,
//         note: "",
//       },
//       example: lu.example || "",
//       isLatex: Boolean(lu.is_latex),
//     };
//   });

//   const totalCards = flashcards.length;

//   // Initialize bookmarked cards based on API data
//   useEffect(() => {
//     if (isOpen && flashcards.length > 0) {
//       const initialBookmarks = new Set();
//       flashcards.forEach((card, index) => {
//         if (card.bookmark === true) {
//           initialBookmarks.add(index);
//         }
//       });
//       setBookmarkedCards(initialBookmarks);
//       setCurrentCard(0);
//       setIsAnimating(false);
//       setAnimationDirection("");
//       setCardChangeKey(0);
//     }
//   }, [isOpen]);

//   // All your existing functions stay the same...
//   const removeBookmark = async (luId) => {
//     try {
//       console.log("Making DELETE request to remove bookmark for:", luId);
//       const response = await axiosInstance.delete(
//         "/studentapis/remove_bookmark",
//         {
//           data: {
//             lu_id: luId,
//           },
//         }
//       );
//       console.log("Remove bookmark response:", response.data);
//       return true;
//     } catch (error) {
//       console.error(
//         "Error removing bookmark:",
//         error.response?.data || error.message
//       );
//       return false;
//     }
//   };

//   const addBookmark = async (luId) => {
//     try {
//       console.log("Making POST request to add bookmark for:", luId);
//       const response = await axiosInstance.post("/studentapis/add_bookmark", {
//         lu_id: luId,
//       });
//       console.log("Add bookmark response:", response.data);
//       return true;
//     } catch (error) {
//       console.error(
//         "Error adding bookmark:",
//         error.response?.data || error.message
//       );
//       return false;
//     }
//   };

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
//         setCardChangeKey(prev => prev + 1);
//         setIsAnimating(false);
//         setAnimationDirection("");

//         if (flashcardContentRef.current) {
//           flashcardContentRef.current.scrollTop = 0;
//         }

//         const mainCard = document.querySelector(
//           ".enhanced-flashcard-main .enhanced-flashcard-content"
//         );
//         if (mainCard) {
//           mainCard.scrollTop = 0;
//         }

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
//         setCardChangeKey(prev => prev + 1);
//         setIsAnimating(false);
//         setAnimationDirection("");

//         if (flashcardContentRef.current) {
//           flashcardContentRef.current.scrollTop = 0;
//         }

//         const mainCard = document.querySelector(
//           ".enhanced-flashcard-main .enhanced-flashcard-content"
//         );
//         if (mainCard) {
//           mainCard.scrollTop = 0;
//         }

//         const flashcardContainer = document.querySelector(
//           ".enhanced-flashcard-container"
//         );
//         if (flashcardContainer) {
//           flashcardContainer.scrollTop = 0;
//         }
//       }, 500);
//     }
//   };

//   const toggleBookmark = async () => {
//     const currentLu = lus[currentCard];
//     console.log("Current LU data:", currentLu);

//     if (!currentLu || !currentLu.lu_id) {
//       console.error("No LU ID available for bookmark operation");
//       return;
//     }

//     const isCurrentlyBookmarked = bookmarkedCards.has(currentCard);
//     const originalBookmarkedState = new Set(bookmarkedCards);

//     const newBookmarked = new Set(bookmarkedCards);
//     if (isCurrentlyBookmarked) {
//       newBookmarked.delete(currentCard);
//     } else {
//       newBookmarked.add(currentCard);
//     }

//     setBookmarkedCards(newBookmarked);

//     let apiSuccess;
//     if (isCurrentlyBookmarked) {
//       apiSuccess = await removeBookmark(currentLu.lu_id);
//     } else {
//       apiSuccess = await addBookmark(currentLu.lu_id);
//     }

//     if (!apiSuccess) {
//       setBookmarkedCards(originalBookmarkedState);
//     }
//   };

//   const progressPercentage = ((currentCard + 1) / totalCards) * 100;

//   if (!isOpen) return null;

//   return (
//     <div id="mathjax-options-wrapper">
//       <style dangerouslySetInnerHTML={{ __html: typewriterStyles }} />
//       <MathJaxContext config={mathJaxConfig}>
//         <div className="enhanced-flashcard-overlay">
//           <div className="enhanced-flashcard-container">
//             {/* Background cards code... */}

//             {/* Main Current Card */}
//             <div className={`enhanced-flashcard-main ${isAnimating ? "animating" : ""}`}>
//               <div className="enhanced-flashcard-header">
//                 <TypewriterText
//                   key={`main-title-${cardChangeKey}`}
//                   text={flashcards[currentCard]?.title || ""}
//                   speed={40}
//                   className="enhanced-flashcard-title"
//                   isLatex={false}
//                 />
//                 <button onClick={onClose} className="close-btn">
//                   <RxCross2 />
//                 </button>
//               </div>

//               <div className="enhanced-flashcard-content">
//                 <div className="enhanced-flashcard-progress-section">
//                   <div className="enhanced-flashcard-progress-info">
//                     <div className="enhanced-flashcard-counter">
//                       <span style={{ color: "#8AB424" }}>{currentCard + 1}</span> of {totalCards}
//                     </div>
//                     <div className="enhanced-flashcard-progress-bar">
//                       <div
//                         className="enhanced-flashcard-progress-fill"
//                         style={{ width: `${progressPercentage}%` }}
//                       ></div>
//                     </div>
//                   </div>
//                   <button onClick={toggleBookmark} className="enhanced-flashcard-bookmark-btn">
//                     {bookmarkedCards.has(currentCard) ? (
//                       <FaBookmark className="bookmarked" />
//                     ) : (
//                       <FaRegBookmark className="not-bookmarked" />
//                     )}
//                   </button>
//                 </div>

//                 {/* MAIN CONTENT WITH TYPEWRITER ANIMATION FOR ALL TEXT */}
//                 <div className="enhanced-flashcard-points">
//                   {Array.isArray(flashcards[currentCard]?.content?.definition) &&
//                     flashcards[currentCard]?.content?.definition?.length > 0 && (
//                       <div className="enhanced-flashcard-point">
//                         <div className="enhanced-flashcard-point-text">
//                           {flashcards[currentCard]?.content?.definition?.map((fItem, index) => {
//                             console.log(`🎯 RENDERING definition item ${index}:`);
//                             console.log(`   - type: ${fItem.type}`);
//                             console.log(`   - isLatex: ${fItem.isLatex}`);
//                             console.log(`   - content: "${fItem.content?.substring(0, 50) || 'N/A'}"`);

//                             if (fItem.type === "text") {
//                               const parts = fItem.content.includes("<BP>")
//                                 ? fItem.content.split("<BP>").filter(Boolean)
//                                 : [fItem.content];
//                               return parts.map((part, subIdx) => (
//                                 <React.Fragment key={`${index}-${subIdx}`}>
//                                   <div style={{
//                                     display: "flex",
//                                     alignItems: "center",
//                                     gap: 12,
//                                     marginBottom: 16,
//                                     justifyContent: "flex-start",
//                                   }}>
//                                     <Image
//                                       src={FlashcardLI}
//                                       alt="flashcard icon"
//                                       width={15}
//                                       height={15}
//                                     />
//                                     <div style={{ flex: 1 }}>
//                                       <TypewriterText
//                                         key={`definition-${cardChangeKey}-${index}-${subIdx}`}
//                                         text={part.trim()}
//                                         speed={25}
//                                         delay={index * 500 + subIdx * 300}
//                                         isLatex={fItem.isLatex}
//                                         style={{ margin: 0, textAlign: "left" }}
//                                       />
//                                     </div>
//                                   </div>
//                                   <hr style={{
//                                     width: "100%",
//                                     margin: "12px auto",
//                                     border: "0",
//                                     borderTop: "1px solid #e0e0e0",
//                                   }} />
//                                 </React.Fragment>
//                               ));
//                             } else if (fItem.type === "image" && fItem.content) {
//                               return (
//                                 <React.Fragment key={index}>
//                                   <div style={{
//                                     display: "flex",
//                                     alignItems: "center",
//                                     gap: 12,
//                                     marginBottom: 16,
//                                     justifyContent: "flex-start",
//                                   }}>
//                                     <Image
//                                       src={fItem.content}
//                                       width={200}
//                                       height={200}
//                                       style={{ marginTop: "20px" }}
//                                       alt="Formula Image"
//                                     />
//                                   </div>
//                                   <hr style={{
//                                     width: "60%",
//                                     margin: "12px auto",
//                                     border: "0",
//                                     borderTop: "1px solid #e0e0e0",
//                                   }} />
//                                 </React.Fragment>
//                               );
//                             }
//                             return null;
//                           })}
//                         </div>
//                       </div>
//                     )}
//                 </div>

//                 {/* Example Box */}
//                 <div className="enhanced-flashcard-example">
//                   <div className="enhanced-flashcard-example-header">
//                     <TypewriterText
//                       key={`example-header-${cardChangeKey}`}
//                       text="Example"
//                       speed={60}
//                       delay={1000}
//                       className="enhanced-flashcard-example-title"
//                       isLatex={false}
//                     />
//                     <button className="enhanced-flashcard-example-video-btn">
//                       <Image src={StdVideo} alt="flashcard icon" width={20} height={20} />
//                       Watch Video
//                     </button>
//                   </div>
//                   <div className="enhanced-flashcard-example-text">
//                     {flashcards[currentCard]?.content?.examples &&
//                     flashcards[currentCard]?.content?.examples?.length > 0 ? (
//                       flashcards[currentCard]?.content?.examples?.map((item, idx) => (
//                         <React.Fragment key={idx}>
//                           {item.type === "text" ? (
//                             <TypewriterText
//                               key={`example-${cardChangeKey}-${idx}`}
//                               text={formatTextContent(item.content)}
//                               speed={15}
//                               delay={1500 + idx * 300}
//                               isLatex={item.isLatex}
//                             />
//                           ) : item.type === "image" && item.content ? (
//                             <Image
//                               src={item.content}
//                               width={200}
//                               height={200}
//                               style={{ marginTop: "20px" }}
//                               alt="Example Image"
//                             />
//                           ) : null}
//                         </React.Fragment>
//                       ))
//                     ) : (
//                       <TypewriterText
//                         key={`no-examples-${cardChangeKey}`}
//                         text="No examples available."
//                         speed={40}
//                         delay={1500}
//                         isLatex={false}
//                       />
//                     )}
//                   </div>
//                 </div>
//               </div>

//               {/* Navigation buttons... */}
//               <div className="enhanced-flashcard-navigation">
//                 <button
//                   onClick={handlePrevious}
//                   disabled={currentCard === 0 || isAnimating}
//                   className="enhanced-flashcard-nav-btn"
//                   style={{
//                     opacity: currentCard === 0 || isAnimating ? 0.5 : 1,
//                     cursor: currentCard === 0 || isAnimating ? "not-allowed" : "pointer",
//                   }}
//                 >
//                   <FiArrowLeft />
//                 </button>

//                 {resourceData?.data[0]?.having_PE || resourceData?.data[0]?.having_PAA ? (
//                   <>
//                     {(() => {
//                       if (resourceData?.data[0]?.having_PE) {
//                         return (
//                           <button
//                             className="understood-btn"
//                             style={{ width: "70%" }}
//                             onClick={handleStartTest}
//                           >
//                             {resourceData?.data[0]?.is_topic_open ? (
//                               "Resume Quest"
//                             ) : (
//                               <span className="quest-button-content">
//                                 Start Quest (Use {resourceData?.data[0]?.required_gem}
//                                 <Image
//                                   src={Gems}
//                                   alt="Gems"
//                                   width={15}
//                                   height={15}
//                                   style={{ verticalAlign: "middle", marginLeft: "4px" }}
//                                 />)
//                               </span>
//                             )}
//                           </button>
//                         );
//                       } else if (
//                         resourceData?.data[0]?.having_PAA &&
//                         resourceData?.data[0]?.topic_button_disable === false
//                       ) {
//                         return (
//                           <button
//                             className="btn-rgt"
//                             style={{ width: "70%" }}
//                             onClick={handleStartTest}
//                           >
//                             Start Booster
//                           </button>
//                         );
//                       }
//                     })()}
//                   </>
//                 ) : (
//                   showBoostButton && renderBoostButton()
//                 )}

//                 <button
//                   onClick={handleNext}
//                   disabled={currentCard === totalCards - 1 || isAnimating}
//                   className="enhanced-flashcard-nav-btn"
//                   style={{
//                     opacity: currentCard === totalCards - 1 || isAnimating ? 0.5 : 1,
//                     cursor: currentCard === totalCards - 1 || isAnimating ? "not-allowed" : "pointer",
//                   }}
//                 >
//                   <FiArrowRight />
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </MathJaxContext>
//     </div>
//   );
// };

// export default SnapNotes;

// import React, { useState, useEffect, useRef } from "react";
// import { MathJaxContext, MathJax } from "better-react-mathjax";
// import DOMPurify from "dompurify";
// import Image from "next/image";
// import { RxCross2 } from "react-icons/rx";
// import { FaRegBookmark, FaBookmark } from "react-icons/fa";
// import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
// import FlashcardLI from "../../../../../public/images/studentimg/flashcardLI.svg";
// import StdVideo from "../../../../../public/images/studentimg/stdVideo.svg";
// import { useRouter } from "next/navigation";
// import Gems from "../../../../../public/images/studentimg/Gems.svg";
// import axiosInstance from "../../../auth";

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

// // FIXED TypewriterText Component - ALL content gets typewriter effect
// const TypewriterText = ({
//   text,
//   speed = 5,
//   delay = 0,
//   className = "",
//   style = {},
//   onComplete = null,
//   isLatex = false
// }) => {
//   const [displayText, setDisplayText] = useState("");
//   const [isComplete, setIsComplete] = useState(false);

//   // Enhanced LaTeX detection function - BUT WE'LL USE IT ONLY FOR RENDERING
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
//       // CRITICAL CHANGE: ALL content gets typewriter animation (including LaTeX)
//       console.log("⌨️ STARTING TYPEWRITER ANIMATION FOR ALL CONTENT");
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

// // Typewriter styles
// const typewriterStyles = `
//   .typewriter-cursor {
//     animation: blink 1s infinite;
//     color: #8AB424;
//     font-weight: bold;
//   }

//   @keyframes blink {
//     0%, 50% { opacity: 1; }
//     51%, 100% { opacity: 0; }
//   }
// `;

// const SnapNotes = ({
//   isOpen,
//   onClose,
//   rFeedbackData,
//   revId,
//   sectionId,
//   setIsLoader,
//   review_name,
//   subject_name,
//   resourceData,
//   handleQuestQuiz,
//   handleBoosterRedirect,
//   balanceData,
//   chapterId,
//   courseId,
//   schoolId,
//   chapterName,
//   userData,
//   setFreeTrialBtcNew1,
//   setIsSubscriptionEndedPopUp,
//   paaData = null,
//   quizlength = 0,
//   handleBoostClickpopup = null,
//   fetchStudentBookmarks = null,
//   handleBoostClick = null,
//   showBoostButton = false,
// }) => {
//   const router = useRouter();
//   const flashcardContentRef = useRef(null);
//   const [currentCard, setCurrentCard] = useState(0);
//   const [isAnimating, setIsAnimating] = useState(false);
//   const [animationDirection, setAnimationDirection] = useState("");
//   const [bookmarkedCards, setBookmarkedCards] = useState(new Set());
//   const [cardChangeKey, setCardChangeKey] = useState(0);

//   const handleStartTest = () => {
//     if (setIsLoader) {
//       setIsLoader(true);
//     }

//     if (resourceData?.data[0]?.having_PE) {
//       handleQuestQuiz(
//         revId,
//         resourceData.data[0].required_gem,
//         resourceData.data[0].reward_awarded,
//         resourceData.data[0].topic_name,
//         schoolId,
//         sectionId,
//         resourceData.data[0].is_topic_submit,
//         resourceData.data[0].is_topic_open,
//         chapterName,
//         subject_name
//       );
//     } else if (
//       resourceData?.data[0]?.having_PAA &&
//       resourceData?.data[0]?.topic_button_disable === false
//     ) {
//       handleBoosterRedirect();
//     }
//   };

//   console.log("Flashcard data:", rFeedbackData);
//   const lus = rFeedbackData || [];
//   console.log("Learning Units:", lus);

//   const renderBoostButton = () => {
//     if (!paaData || !handleBoostClickpopup || !fetchStudentBookmarks) {
//       return <button className="understood-btn">Boost</button>;
//     }

//     return quizlength > 0 && paaData?.data?.booster_enable ? (
//       <button
//         className={
//           paaData?.data?.version == 2
//             ? "v2-btn-rgt understood-btn"
//             : "btn-rgt understood-btn"
//         }
//         onClick={() => {
//           handleBoostClick();
//           onClose();
//         }}
//       >
//         {paaData?.data?.version == 2 ? "Boost to Mastery" : "Boost"}
//       </button>
//     ) : (
//       !(quizlength < 1 && paaData?.data?.version === 2) && (
//         <button
//           className="understood-btn"
//           onClick={() => {
//             handleBoostClickpopup();
//             onClose();
//           }}
//         >
//           Boost
//         </button>
//       )
//     );
//   };

//   const formatTextContent = (content) => {
//     if (!content) return "";

//     // First, sanitize the content
//     let formatted = DOMPurify.sanitize(content);

//     // Convert \n to <br> for line breaks
//     formatted = formatted.replace(/\\n/g, "<br>");
//     formatted = formatted.replace(/\n/g, "<br>");

//     // Convert **text** to <strong>text</strong> for bold
//     formatted = formatted.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");

//     // Handle LaTeX math expressions (keep them intact)
//     // This regex preserves \\( \\) and \\[ \\] expressions
//     formatted = formatted.replace(/\\\\/g, "\\");

//     return formatted;
//   };

//   // Enhanced flashcards mapping with better LaTeX detection
//   const flashcards = lus.map((lu, idx) => {
//     // Map core_concept (definition)
//     let definition = [];
//     if (Array.isArray(lu.core_concept) && lu.core_concept.length > 0) {
//       definition = lu.core_concept.map((item) => {
//         const itemLatex = Boolean(item.is_latex);
//         const luLatex = Boolean(lu.is_latex);
//         const finalLatex = itemLatex || luLatex;

//         console.log(`📝 MAPPING Definition ${idx}:`);
//         console.log(`   - item.is_latex: ${item.is_latex} -> ${itemLatex}`);
//         console.log(`   - lu.is_latex: ${lu.is_latex} -> ${luLatex}`);
//         console.log(`   - FINAL isLatex: ${finalLatex}`);
//         console.log(`   - content: "${item.content?.substring(0, 50) || 'N/A'}"`);

//         return {
//           type: item.type,
//           content: item.content,
//           isLatex: finalLatex,
//         };
//       });
//     }

//     // Map solved_problem (examples)
//     let examples = [];
//     if (Array.isArray(lu.solved_problem) && lu.solved_problem.length > 0) {
//       examples = lu.solved_problem.map((item) => {
//         const itemLatex = Boolean(item.is_latex);
//         const luLatex = Boolean(lu.is_latex);
//         const finalLatex = itemLatex || luLatex;

//         console.log(`📝 MAPPING Example ${idx}: isLatex=${finalLatex}`);
//         return {
//           type: item.type,
//           content: item.content,
//           isLatex: finalLatex,
//         };
//       });
//     }

//     return {
//       id: idx + 1,
//       title: lu.lu_name || lu.name,
//       bookmark: lu.book_card,
//       content: {
//         definition,
//         formula: "",
//         examples,
//         note: "",
//       },
//       example: lu.example || "",
//       isLatex: Boolean(lu.is_latex),
//     };
//   });

//   const totalCards = flashcards.length;

//   // Initialize bookmarked cards based on API data
//   useEffect(() => {
//     if (isOpen && flashcards.length > 0) {
//       const initialBookmarks = new Set();
//       flashcards.forEach((card, index) => {
//         if (card.bookmark === true) {
//           initialBookmarks.add(index);
//         }
//       });
//       setBookmarkedCards(initialBookmarks);
//       setCurrentCard(0);
//       setIsAnimating(false);
//       setAnimationDirection("");
//       setCardChangeKey(0);
//     }
//   }, [isOpen]);

//   // All your existing functions stay the same...
//   const removeBookmark = async (luId) => {
//     try {
//       console.log("Making DELETE request to remove bookmark for:", luId);
//       const response = await axiosInstance.delete(
//         "/studentapis/remove_bookmark",
//         {
//           data: {
//             lu_id: luId,
//           },
//         }
//       );
//       console.log("Remove bookmark response:", response.data);
//       return true;
//     } catch (error) {
//       console.error(
//         "Error removing bookmark:",
//         error.response?.data || error.message
//       );
//       return false;
//     }
//   };

//   const addBookmark = async (luId) => {
//     try {
//       console.log("Making POST request to add bookmark for:", luId);
//       const response = await axiosInstance.post("/studentapis/add_bookmark", {
//         lu_id: luId,
//       });
//       console.log("Add bookmark response:", response.data);
//       return true;
//     } catch (error) {
//       console.error(
//         "Error adding bookmark:",
//         error.response?.data || error.message
//       );
//       return false;
//     }
//   };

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

//   // MathJax typesetting useEffect for LaTeX content with typewriter effect
//   useEffect(() => {
//     // We only need to manually trigger typesetting in special cases
//     const timer = setTimeout(() => {
//       const container = document.getElementById("mathjax-options-wrapper");
//       if (
//         container &&
//         window.MathJax &&
//         typeof window.MathJax.typesetPromise === "function"
//       ) {
//         window.MathJax.typesetPromise([container]).catch((err) =>
//           console.error("MathJax typesetting failed:", err)
//         );
//       }
//     }, 200); // Small delay to ensure content is rendered

//     return () => clearTimeout(timer);
//   }, [
//     currentCard,
//     isOpen,
//     cardChangeKey,
//     rFeedbackData,
//     flashcards,
//   ]);

//   const handleNext = () => {
//     if (currentCard < totalCards - 1 && !isAnimating) {
//       setIsAnimating(true);
//       setAnimationDirection("next");
//       setTimeout(() => {
//         setCurrentCard(currentCard + 1);
//         setCardChangeKey(prev => prev + 1);
//         setIsAnimating(false);
//         setAnimationDirection("");

//         if (flashcardContentRef.current) {
//           flashcardContentRef.current.scrollTop = 0;
//         }

//         const mainCard = document.querySelector(
//           ".enhanced-flashcard-main .enhanced-flashcard-content"
//         );
//         if (mainCard) {
//           mainCard.scrollTop = 0;
//         }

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
//         setCardChangeKey(prev => prev + 1);
//         setIsAnimating(false);
//         setAnimationDirection("");

//         if (flashcardContentRef.current) {
//           flashcardContentRef.current.scrollTop = 0;
//         }

//         const mainCard = document.querySelector(
//           ".enhanced-flashcard-main .enhanced-flashcard-content"
//         );
//         if (mainCard) {
//           mainCard.scrollTop = 0;
//         }

//         const flashcardContainer = document.querySelector(
//           ".enhanced-flashcard-container"
//         );
//         if (flashcardContainer) {
//           flashcardContainer.scrollTop = 0;
//         }
//       }, 500);
//     }
//   };

//   const toggleBookmark = async () => {
//     const currentLu = lus[currentCard];
//     console.log("Current LU data:", currentLu);

//     if (!currentLu || !currentLu.lu_id) {
//       console.error("No LU ID available for bookmark operation");
//       return;
//     }

//     const isCurrentlyBookmarked = bookmarkedCards.has(currentCard);
//     const originalBookmarkedState = new Set(bookmarkedCards);

//     const newBookmarked = new Set(bookmarkedCards);
//     if (isCurrentlyBookmarked) {
//       newBookmarked.delete(currentCard);
//     } else {
//       newBookmarked.add(currentCard);
//     }

//     setBookmarkedCards(newBookmarked);

//     let apiSuccess;
//     if (isCurrentlyBookmarked) {
//       apiSuccess = await removeBookmark(currentLu.lu_id);
//     } else {
//       apiSuccess = await addBookmark(currentLu.lu_id);
//     }

//     if (!apiSuccess) {
//       setBookmarkedCards(originalBookmarkedState);
//     }
//   };

//   const progressPercentage = ((currentCard + 1) / totalCards) * 100;

//   if (!isOpen) return null;

//   return (
//     <div id="mathjax-options-wrapper">
//       <style dangerouslySetInnerHTML={{ __html: typewriterStyles }} />
//       <MathJaxContext config={mathJaxConfig}>
//         <div className="enhanced-flashcard-overlay">
//           <div className="enhanced-flashcard-container">

//             {/* NEXT CARD (Background) - COMPLETE IMPLEMENTATION */}
//             {currentCard < totalCards - 1 && (
//               <div
//                 className={`enhanced-flashcard-background next-card ${
//                   isAnimating && animationDirection === "next" ? "animating" : ""
//                 }`}
//               >
//                 <div className="enhanced-flashcard-header">
//                   <TypewriterText
//                     key={`next-title-${cardChangeKey}`}
//                     text={flashcards[currentCard + 1]?.title || ""}
//                     speed={30}
//                     className="enhanced-flashcard-title"
//                     isLatex={false}
//                   />
//                   <button className="close-btn" style={{ position: "relative" }}>
//                     <RxCross2 />
//                   </button>
//                 </div>
//                 <div className="enhanced-flashcard-content" ref={flashcardContentRef}>
//                   <div className="enhanced-flashcard-progress-section">
//                     <div className="enhanced-flashcard-progress-info">
//                       <div className="enhanced-flashcard-counter">
//                         <span style={{ color: "#8AB424" }}>{currentCard + 2}</span> of {totalCards}
//                       </div>
//                       <div className="enhanced-flashcard-progress-bar">
//                         <div
//                           className="enhanced-flashcard-progress-fill"
//                           style={{ width: `${((currentCard + 2) / totalCards) * 100}%` }}
//                         ></div>
//                       </div>
//                     </div>
//                     <button className="enhanced-flashcard-bookmark-btn">
//                       {bookmarkedCards.has(currentCard + 1) ? (
//                         <FaBookmark className="bookmarked" />
//                       ) : (
//                         <FaRegBookmark className="not-bookmarked" />
//                       )}
//                     </button>
//                   </div>

//                   {/* Next card content preview */}
//                   <div className="enhanced-flashcard-points">
//                     {Array.isArray(flashcards[currentCard + 1]?.content?.definition) &&
//                       flashcards[currentCard + 1]?.content?.definition?.length > 0 && (
//                         <div className="enhanced-flashcard-point">
//                           <div className="enhanced-flashcard-point-text">
//                             {flashcards[currentCard + 1]?.content?.definition?.slice(0, 2).map((fItem, index) => {
//                               if (fItem.type === "text") {
//                                 const parts = fItem.content.includes("<BP>")
//                                   ? fItem.content.split("<BP>").filter(Boolean)
//                                   : [fItem.content];
//                                 return parts.slice(0, 1).map((part, subIdx) => (
//                                   <div key={`${index}-${subIdx}`} style={{
//                                     display: "flex",
//                                     alignItems: "center",
//                                     gap: 12,
//                                     marginBottom: 16,
//                                     opacity: 0.7
//                                   }}>
//                                     <Image src={FlashcardLI} alt="flashcard icon" width={15} height={15} />
//                                     <div style={{ flex: 1 }}>
//                                       <span style={{ fontSize: "0.9em" }}>
//                                         {part.trim().substring(0, 50)}...
//                                       </span>
//                                     </div>
//                                   </div>
//                                 ));
//                               }
//                               return null;
//                             })}
//                           </div>
//                         </div>
//                       )}
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* PREVIOUS CARD (Background) - COMPLETE IMPLEMENTATION */}
//             {currentCard > 0 && (
//               <div
//                 className={`enhanced-flashcard-background prev-card ${
//                   isAnimating && animationDirection === "prev" ? "animating" : ""
//                 }`}
//               >
//                 <div className="enhanced-flashcard-header">
//                   <TypewriterText
//                     key={`prev-title-${cardChangeKey}`}
//                     text={flashcards[currentCard - 1]?.title || ""}
//                     speed={30}
//                     className="enhanced-flashcard-title"
//                     isLatex={false}
//                   />
//                   <button className="close-btn" style={{ position: "relative" }}>
//                     <RxCross2 />
//                   </button>
//                 </div>
//                 <div className="enhanced-flashcard-content">
//                   <div className="enhanced-flashcard-progress-section">
//                     <div className="enhanced-flashcard-progress-info">
//                       <div className="enhanced-flashcard-counter">
//                         <span style={{ color: "#8AB424" }}>{currentCard}</span> of {totalCards}
//                       </div>
//                       <div className="enhanced-flashcard-progress-bar">
//                         <div
//                           className="enhanced-flashcard-progress-fill"
//                           style={{ width: `${(currentCard / totalCards) * 100}%` }}
//                         ></div>
//                       </div>
//                     </div>
//                     <button className="enhanced-flashcard-bookmark-btn">
//                       {bookmarkedCards.has(currentCard - 1) ? (
//                         <FaBookmark className="bookmarked" />
//                       ) : (
//                         <FaRegBookmark className="not-bookmarked" />
//                       )}
//                     </button>
//                   </div>

//                   {/* Previous card content preview */}
//                   <div className="enhanced-flashcard-points">
//                     {Array.isArray(flashcards[currentCard - 1]?.content?.definition) &&
//                       flashcards[currentCard - 1]?.content?.definition?.length > 0 && (
//                         <div className="enhanced-flashcard-point">
//                           <div className="enhanced-flashcard-point-text">
//                             {flashcards[currentCard - 1]?.content?.definition?.slice(0, 2).map((fItem, index) => {
//                               if (fItem.type === "text") {
//                                 const parts = fItem.content.includes("<BP>")
//                                   ? fItem.content.split("<BP>").filter(Boolean)
//                                   : [fItem.content];
//                                 return parts.slice(0, 1).map((part, subIdx) => (
//                                   <div key={`${index}-${subIdx}`} style={{
//                                     display: "flex",
//                                     alignItems: "center",
//                                     gap: 12,
//                                     marginBottom: 16,
//                                     opacity: 0.7
//                                   }}>
//                                     <Image src={FlashcardLI} alt="flashcard icon" width={15} height={15} />
//                                     <div style={{ flex: 1 }}>
//                                       <span style={{ fontSize: "0.9em" }}>
//                                         {part.trim().substring(0, 50)}...
//                                       </span>
//                                     </div>
//                                   </div>
//                                 ));
//                               }
//                               return null;
//                             })}
//                           </div>
//                         </div>
//                       )}
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* MAIN CURRENT CARD - COMPLETE IMPLEMENTATION */}
//             <div className={`enhanced-flashcard-main ${isAnimating ? "animating" : ""}`}>
//               <div className="enhanced-flashcard-header">
//                 <TypewriterText
//                   key={`main-title-${cardChangeKey}`}
//                   text={flashcards[currentCard]?.title || ""}
//                   speed={40}
//                   className="enhanced-flashcard-title"
//                   isLatex={false}
//                 />
//                 <button onClick={onClose} className="close-btn">
//                   <RxCross2 />
//                 </button>
//               </div>

//               <div className="enhanced-flashcard-content">
//                 <div className="enhanced-flashcard-progress-section">
//                   <div className="enhanced-flashcard-progress-info">
//                     <div className="enhanced-flashcard-counter">
//                       <span style={{ color: "#8AB424" }}>{currentCard + 1}</span> of {totalCards}
//                     </div>
//                     <div className="enhanced-flashcard-progress-bar">
//                       <div
//                         className="enhanced-flashcard-progress-fill"
//                         style={{ width: `${progressPercentage}%` }}
//                       ></div>
//                     </div>
//                   </div>
//                   <button onClick={toggleBookmark} className="enhanced-flashcard-bookmark-btn">
//                     {bookmarkedCards.has(currentCard) ? (
//                       <FaBookmark className="bookmarked" />
//                     ) : (
//                       <FaRegBookmark className="not-bookmarked" />
//                     )}
//                   </button>
//                 </div>

//                 {/* MAIN CONTENT WITH TYPEWRITER ANIMATION FOR ALL TEXT */}
//                 <div className="enhanced-flashcard-points">
//                   {Array.isArray(flashcards[currentCard]?.content?.definition) &&
//                     flashcards[currentCard]?.content?.definition?.length > 0 && (
//                       <div className="enhanced-flashcard-point">
//                         <div className="enhanced-flashcard-point-text">
//                           {flashcards[currentCard]?.content?.definition?.map((fItem, index) => {
//                             console.log(`🎯 RENDERING definition item ${index}:`);
//                             console.log(`   - type: ${fItem.type}`);
//                             console.log(`   - isLatex: ${fItem.isLatex}`);
//                             console.log(`   - content: "${fItem.content?.substring(0, 50) || 'N/A'}"`);

//                             if (fItem.type === "text") {
//                               const parts = fItem.content.includes("<BP>")
//                                 ? fItem.content.split("<BP>").filter(Boolean)
//                                 : [fItem.content];
//                               return parts.map((part, subIdx) => (
//                                 <React.Fragment key={`${index}-${subIdx}`}>
//                                   <div style={{
//                                     display: "flex",
//                                     alignItems: "center",
//                                     gap: 12,
//                                     marginBottom: 16,
//                                     justifyContent: "flex-start",
//                                   }}>
//                                     <Image
//                                       src={FlashcardLI}
//                                       alt="flashcard icon"
//                                       width={15}
//                                       height={15}
//                                     />
//                                     <div style={{ flex: 1 }}>
//                                       <TypewriterText
//                                         key={`definition-${cardChangeKey}-${index}-${subIdx}`}
//                                         text={part.trim()}
//                                         speed={25}
//                                         delay={index * 500 + subIdx * 300}
//                                         isLatex={fItem.isLatex}
//                                         style={{ margin: 0, textAlign: "left" }}
//                                       />
//                                     </div>
//                                   </div>
//                                   <hr style={{
//                                     width: "100%",
//                                     margin: "12px auto",
//                                     border: "0",
//                                     borderTop: "1px solid #e0e0e0",
//                                   }} />
//                                 </React.Fragment>
//                               ));
//                             } else if (fItem.type === "image" && fItem.content) {
//                               return (
//                                 <React.Fragment key={index}>
//                                   <div style={{
//                                     display: "flex",
//                                     alignItems: "center",
//                                     gap: 12,
//                                     marginBottom: 16,
//                                     justifyContent: "flex-start",
//                                   }}>
//                                     <Image
//                                       src={fItem.content}
//                                        width={0} // Set to 0 for auto sizing
//           height={0} // Set to 0 for auto sizing
//           sizes="100vw" // Tell Next.js about responsive behavior
//           style={{
//             width: "100%", // Auto width
//             height: "auto", // Auto height
//             marginTop: "20px",
//             // maxWidth: "400px", // Maximum width constraint
//             // maxHeight: "300px", // Maximum height constraint
//             // borderRadius: "8px",
//             // boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
//           }}

//           unoptimized
//                                       alt="Formula Image"
//                                     />
//                                   </div>
//                                   <hr style={{
//                                     width: "60%",
//                                     margin: "12px auto",
//                                     border: "0",
//                                     borderTop: "1px solid #e0e0e0",
//                                   }} />
//                                 </React.Fragment>
//                               );
//                             }
//                             return null;
//                           })}
//                         </div>
//                       </div>
//                     )}
//                 </div>

//                 {/* Example Box */}
//                 <div className="enhanced-flashcard-example">
//                   <div className="enhanced-flashcard-example-header">
//                     <TypewriterText
//                       key={`example-header-${cardChangeKey}`}
//                       text="Example"
//                       speed={60}
//                       delay={1000}
//                       className="enhanced-flashcard-example-title"
//                       isLatex={false}
//                     />
//                     <button className="enhanced-flashcard-example-video-btn">
//                       <Image src={StdVideo} alt="flashcard icon" width={20} height={20} />
//                       Watch Video
//                     </button>
//                   </div>
//                   <div className="enhanced-flashcard-example-text">
//                     {flashcards[currentCard]?.content?.examples &&
//                     flashcards[currentCard]?.content?.examples?.length > 0 ? (
//                       flashcards[currentCard]?.content?.examples?.map((item, idx) => (
//                         <React.Fragment key={idx}>
//                           {item.type === "text" ? (
//                             <TypewriterText
//                               key={`example-${cardChangeKey}-${idx}`}
//                               text={formatTextContent(item.content)}
//                               speed={15}
//                               delay={1500 + idx * 300}
//                               isLatex={item.isLatex}
//                             />
//                           ) : item.type === "image" && item.content ? (
//                             <Image
//                               src={item.content}
//                                width={0} // Set to 0 for auto sizing
//           height={0} // Set to 0 for auto sizing
//           sizes="100vw" // Tell Next.js about responsive behavior
//           style={{
//             width: "100%", // Auto width
//             height: "auto", // Auto height
//             marginTop: "20px",
//             // maxWidth: "400px", // Maximum width constraint
//             // maxHeight: "300px", // Maximum height constraint
//             // borderRadius: "8px",
//             // boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
//           }}

//           unoptimized
//                               alt="Example Image"
//                             />
//                           ) : null}
//                         </React.Fragment>
//                       ))
//                     ) : (
//                       <TypewriterText
//                         key={`no-examples-${cardChangeKey}`}
//                         text="No examples available."
//                         speed={40}
//                         delay={1500}
//                         isLatex={false}
//                       />
//                     )}
//                   </div>
//                 </div>
//               </div>

//               {/* Navigation buttons */}
//               <div className="enhanced-flashcard-navigation">
//                 <button
//                   onClick={handlePrevious}
//                   disabled={currentCard === 0 || isAnimating}
//                   className="enhanced-flashcard-nav-btn"
//                   style={{
//                     opacity: currentCard === 0 || isAnimating ? 0.5 : 1,
//                     cursor: currentCard === 0 || isAnimating ? "not-allowed" : "pointer",
//                   }}
//                 >
//                   <FiArrowLeft />
//                 </button>

//                 {resourceData?.data[0]?.having_PE || resourceData?.data[0]?.having_PAA ? (
//                   <>
//                     {(() => {
//                       if (resourceData?.data[0]?.having_PE) {
//                         return (
//                           <button
//                             className="understood-btn"
//                             style={{ width: "70%" }}
//                             onClick={handleStartTest}
//                           >
//                             {resourceData?.data[0]?.is_topic_open ? (
//                               "Resume Quest"
//                             ) : (
//                               <span className="quest-button-content">
//                                 Start Quest (Use {resourceData?.data[0]?.required_gem}
//                                 <Image
//                                   src={Gems}
//                                   alt="Gems"
//                                   width={15}
//                                   height={15}
//                                   style={{ verticalAlign: "middle", marginLeft: "4px" }}
//                                 />)
//                               </span>
//                             )}
//                           </button>
//                         );
//                       } else if (
//                         resourceData?.data[0]?.having_PAA &&
//                         resourceData?.data[0]?.topic_button_disable === false
//                       ) {
//                         return (
//                           <button
//                             className="btn-rgt"
//                             style={{ width: "70%" }}
//                             onClick={handleStartTest}
//                           >
//                             Start Booster
//                           </button>
//                         );
//                       }
//                     })()}
//                   </>
//                 ) : (
//                   showBoostButton && renderBoostButton()
//                 )}

//                 <button
//                   onClick={handleNext}
//                   disabled={currentCard === totalCards - 1 || isAnimating}
//                   className="enhanced-flashcard-nav-btn"
//                   style={{
//                     opacity: currentCard === totalCards - 1 || isAnimating ? 0.5 : 1,
//                     cursor: currentCard === totalCards - 1 || isAnimating ? "not-allowed" : "pointer",
//                   }}
//                 >
//                   <FiArrowRight />
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* Instructions section */}
//           <div className="enhanced-flashcard-instructions">
//             {/* Press ← or → to navigate, 'B' to bookmark, 'Esc' to close */}
//           </div>
//         </div>
//       </MathJaxContext>
//     </div>
//   );
// };

// export default SnapNotes;
