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
import axiosInstance from "../../auth";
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

const FlashcardApp = ({
  isOpen,
  onClose,
  rFeedbackData,
  revId = null,
  sectionId = null,
  setIsLoader,
  review_name = null,
  subject_name = null,
  hideStartTest = false,
  userData,
  setFreeTrialBtcNew1,
  setIsSubscriptionEndedPopUp,
  setShowUpgradePopup,
  testText = "Start Test",
  activeTab = "teacher", // Default to "teacher" tab
}) => {
  const router = useRouter();
  const flashcardContentRef = useRef(null);
  const [currentCard, setCurrentCard] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationDirection, setAnimationDirection] = useState("");
  const [bookmarkedCards, setBookmarkedCards] = useState(new Set());
  const [selectedMedia, setSelectedMedia] = useState(null);
  // const handleVideoClick = () => {
  //   setSelectedMedia({
  //     topicName: flashcards[currentCard]?.title || "Learning Unit",
  //     metadata: "Educational Video",
  //     url: "https://video.gumlet.io/6427d70e5d9d91ad3622f92b/661cd5fe7599e81ff1cbd2ee/main.mp4"
  //   });
  // };

  const handleVideoClick = (video_url) => {
    // Add subscription logic similar to SnapNotes
    if (userData?.is_b2c == true && userData?.is_valid_plan == false) {
      // Check if video_urls is empty
      // const videoUrls =
      //   resourceData?.data[0]?.video_urls;
      // if (
      //   Array.isArray(videoUrls) &&
      //   videoUrls.length === 0
      // ) {
      if (userData?.subscription_id == null) {
        setFreeTrialBtcNew1(true); // Show free trial expired popup
      } else {
        setIsSubscriptionEndedPopUp(true); // Show subscription ended popup
      }
      return;
      // }
    }
    // Default logic
    if (userData?.is_valid_plan) {
      setSelectedMedia({
        topicName: flashcards[currentCard]?.title || "Learning Unit",
        metadata: "Educational Video",
        url: video_url,
      });
    } else {
      setShowUpgradePopup(true);
    }
  };

  const handleStartTest = () => {
    if (setIsLoader) {
      setIsLoader(true); // Show loader from parent component
    }
    router.push(
      `/student/revisiontest?tabvalue=${activeTab}&revid=${revId}&section_id=${sectionId}&review_name=${review_name}&subject_name=${subject_name}`
    );
  };

  console.log("Flashcard data:", rFeedbackData);
  const lus = rFeedbackData || [];
  console.log("Learning Units:", lus);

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
      title: lu.name, // Use 'name' instead of 'lu_name'
      bookmark: lu.book_card, // Use 'bookmark' field from API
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
  }, [currentCard, isOpen, flashcards, selectedMedia]);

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
                  className="enhanced-flashcard-content"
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
                    <button className="enhanced-flashcard-bookmark-btn">
                      <FaRegBookmark className="not-bookmarked" />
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
                          style={{
                            width: `${(currentCard / totalCards) * 100}%`,
                          }}
                        ></div>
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
    // Check if both previous and next buttons are not available AND no start test button
    // (currentCard === 0 && currentCard === totalCards - 1) || 
    (currentCard === 0 && currentCard === totalCards - 1 && hideStartTest)
      ? "enhanced-flashcard-content-nobutton" 
      : "enhanced-flashcard-content"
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
                                        alt="Example Image"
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
                    {!hideStartTest && flashcards[currentCard]?.videocount > 0 && (
                      <button
                        className="enhanced-flashcard-example-video-btn"
                        // onClick={handleVideoClick(flashcards[currentCard]?.videoUrl)}
                        onClick={() =>
                          handleVideoClick(flashcards[currentCard]?.videoUrl)
                        }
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
                            {item.type == "text" ? (item.isLatex ? (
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
                                  width={0}
                                  height={0}
                                  style={{ 
                                    width: "auto", // Auto width
                                    height: "auto", // Auto height
                                    maxWidth: "100%",
                                    marginTop: "20px" }}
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

              {/* Navigation */}
              <div className="enhanced-flashcard-navigation">

                {!(currentCard === 0 || isAnimating) ? (
                <button
                  onClick={handlePrevious}
                  disabled={currentCard === 0 || isAnimating}
                  className="enhanced-flashcard-nav-btn"
                >
                  <FiArrowLeft />
                </button>
                ):<div></div>}

                {(!hideStartTest && testText !== "review") && (
                  <button
                    className="understood-btn"
                    style={{ width: "35%" }}
                    onClick={handleStartTest}
                  >
                    {testText}
                  </button>
                )}

{!(currentCard === totalCards - 1 || isAnimating) ? (
                <button
                  onClick={handleNext}
                  disabled={currentCard === totalCards - 1 || isAnimating}
                  className="enhanced-flashcard-nav-btn"
                >
                  <FiArrowRight />
                </button>
):<div></div>}
              </div>
            </div>
          </div>
          <div className="enhanced-flashcard-instructions">
            {/* Press ← or → to navigate, 'B' to bookmark, 'Esc' to close */}
          </div>
        </div>

        {/* Video Modal */}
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

export default FlashcardApp;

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
// import axiosInstance from "../../auth";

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

// // FAST TypewriterText Component - Same as SnapNotes
// const TypewriterText = ({
//   text,
//   speed = 5, // Fast default speed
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
//       // ALL content gets typewriter animation (including LaTeX)
//       console.log("⌨️ STARTING FAST TYPEWRITER ANIMATION");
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

// // Faster typewriter styles with quicker cursor blink
// const typewriterStyles = `
//   .typewriter-cursor {
//     animation: blink 0.8s infinite;
//     color: #8AB424;
//     font-weight: bold;
//   }

//   @keyframes blink {
//     0%, 60% { opacity: 1; }
//     61%, 100% { opacity: 0; }
//   }
// `;

// const FlashcardApp = ({
//   isOpen,
//   onClose,
//   rFeedbackData,
//   revId = null,
//   sectionId = null,
//   setIsLoader,
//   review_name = null,
//   subject_name = null,
//   hideStartTest = false,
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
//       setIsLoader(true); // Show loader from parent component
//     }
//     router.push(
//       `/student/revisiontest?revid=${revId}&section_id=${sectionId}&review_name=${review_name}&subject_name=${subject_name}`
//     );
//   };

//   console.log("Flashcard data:", rFeedbackData);
//   const lus = rFeedbackData || [];
//   console.log("Learning Units:", lus);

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
//         const itemLatex = Boolean(item.is_latex);
//         const luLatex = Boolean(lu.is_latex);
//         const finalLatex = itemLatex || luLatex;

//         return {
//           type: item.type,
//           content: item.content,
//           isLatex: finalLatex,
//         };
//       });
//     }

//     // Map solved_problem (examples) - also simplify this
//     let examples = [];
//     if (Array.isArray(lu.solved_problem) && lu.solved_problem.length > 0) {
//       examples = lu.solved_problem.map((item) => {
//         const itemLatex = Boolean(item.is_latex);
//         const luLatex = Boolean(lu.is_latex);
//         const finalLatex = itemLatex || luLatex;

//         return {
//           type: item.type,
//           content: item.content,
//           isLatex: finalLatex,
//         };
//       });
//     }

//     return {
//       id: idx + 1,
//       title: lu.name, // Use 'name' instead of 'lu_name'
//       bookmark: lu.book_card,// Use 'bookmark' field from API
//       content: {
//         definition, // array of {type, content, isLatex}
//         formula: "", // map if you have formula
//         examples, // array of {type, content, isLatex}
//         note: "", // map if you have note
//       },
//       example: lu.example || "",
//       isLatex: Boolean(lu.is_latex),
//     };
//   });
//   const totalCards = flashcards.length;

//    // Initialize bookmarked cards based on API data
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

//   const removeBookmark = async (luId) => {
//     try {
//       console.log('Making DELETE request to remove bookmark for:', luId);
//       const response = await axiosInstance.delete('/studentapis/remove_bookmark', {
//         data: {
//           lu_id: luId
//         }
//       });
//       console.log('Remove bookmark response:', response.data);
//       return true;
//     } catch (error) {
//       console.error('Error removing bookmark:', error.response?.data || error.message);
//       if (error.response) {
//         console.error('Response status:', error.response.status);
//         console.error('Response headers:', error.response.headers);
//       }
//       return false;
//     }
//   };

//   const addBookmark = async (luId) => {
//     try {
//       console.log('Making POST request to add bookmark for:', luId);
//       const response = await axiosInstance.post('/studentapis/add_bookmark', {
//         lu_id: luId
//       });
//       console.log('Add bookmark response:', response.data);
//       return true;
//     } catch (error) {
//       console.error('Error adding bookmark:', error.response?.data || error.message);
//       if (error.response) {
//         console.error('Response status:', error.response.status);
//         console.error('Response headers:', error.response.headers);
//       }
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
//         setCardChangeKey(prev => prev + 1);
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
//     console.log('Current LU data:', currentLu);
//     console.log('Current card index:', currentCard);

//     if (!currentLu || !currentLu.lu_id) {
//       console.error('No LU ID available for bookmark operation');
//       console.error('Available fields:', Object.keys(currentLu || {}));
//       return;
//     }

//     const isCurrentlyBookmarked = bookmarkedCards.has(currentCard);
//     console.log('Is currently bookmarked:', isCurrentlyBookmarked);

//     // Store the original state before optimistic update
//     const originalBookmarkedState = new Set(bookmarkedCards);

//     // Optimistically update UI
//     const newBookmarked = new Set(bookmarkedCards);
//     if (isCurrentlyBookmarked) {
//       newBookmarked.delete(currentCard);
//       console.log('Removing bookmark - UI updated optimistically');
//     } else {
//       newBookmarked.add(currentCard);
//       console.log('Adding bookmark - UI updated optimistically');
//     }

//     // Update the state immediately
//     setBookmarkedCards(newBookmarked);
//     console.log('Updated bookmarked cards:', newBookmarked);

//     // Make API call
//     let apiSuccess;
//     if (isCurrentlyBookmarked) {
//       console.log('Removing bookmark for LU ID:', currentLu.lu_id);
//       apiSuccess = await removeBookmark(currentLu.lu_id);
//     } else {
//       console.log('Adding bookmark for LU ID:', currentLu.lu_id);
//       apiSuccess = await addBookmark(currentLu.lu_id);
//     }

//     console.log('API success:', apiSuccess);

//     // If API call failed, revert the UI change
//     if (!apiSuccess) {
//       console.error('API call failed, reverting bookmark state');
//       setBookmarkedCards(originalBookmarkedState);
//     } else {
//       console.log('Bookmark operation successful');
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
//                     speed={10}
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
//                     speed={10}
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
//                   text={flashcards[currentCard]?.title}
//                   speed={12}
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
//                    <button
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
//                               console.log("Flashcard Item:", fItem);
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
//                                         alignItems: "center",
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
//                                           speed={8}
//                                           delay={index * 200 + subIdx * 100}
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
//                                         width={0} // Set to 0 for auto sizing
//           height={0} // Set to 0 for auto sizing
//           sizes="100vw" // Tell Next.js about responsive behavior
//           style={{
//             width: "100%", // Auto width
//             height: "auto", // Auto height
//             // maxWidth: "400px", // Maximum width constraint
//             // maxHeight: "300px", // Maximum height constraint
//             // borderRadius: "8px",
//             // boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
//           }}

//           unoptimized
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
//                       speed={10}
//                       delay={500}
//                       className="enhanced-flashcard-example-title"
//                       isLatex={false}
//                     />
//                     {!hideStartTest && (
//                       <button className="enhanced-flashcard-example-video-btn">
//                         <Image
//                           src={StdVideo}
//                           alt="flashcard icon"
//                           width={20}
//                           height={20}
//                         />
//                         Watch Video
//                       </button>
//                     )}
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
//                                 speed={6}
//                                 delay={800 + idx * 150}
//                                 isLatex={item.isLatex}
//                               />
//                             ) : item.type === "image" && item.content ? (
//                               <Image
//                                 src={item.content}
//                                 // width={200}
//                                 // height={200}
//                                 // style={{ marginTop: "20px" }}
//                                  width={0} // Set to 0 for auto sizing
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
//                         speed={10}
//                         delay={800}
//                         isLatex={false}
//                       />
//                     )}
//                   </div>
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
//                     cursor: currentCard === 0 || isAnimating ? "not-allowed" : "pointer",
//                   }}
//                 >
//                   <FiArrowLeft />
//                 </button>

//                 {!hideStartTest && (
//                   <button
//                     className="understood-btn"
//                     style={{ width: "35%" }}
//                     onClick={handleStartTest}
//                   >
//                     Start Test
//                   </button>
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
//           <div className="enhanced-flashcard-instructions">
//             {/* Press ← or → to navigate, 'B' to bookmark, 'Esc' to close */}
//           </div>
//         </div>
//       </MathJaxContext>
//     </div>
//   );
// };

// export default FlashcardApp;
