"use client";
import React, { useEffect, useRef, useState } from "react";
import SubscriptionPopup from "../../components/studentcomponent/modal/SubscriptionPopup";
import Image from "next/image";
import backArrowImg from "../../../../public/images/studentimg/left.svg";
import Loader from "./Loader";
import Oops from "../../../../public/images/studentimg/oops.svg";
import Gems from "../../../../public/images/studentimg/Gems.svg";
import ResourceVideo from "../../../../public/images/studentimg/resourceVideo.svg";
import noResources from "../../../../public/images/studentimg/noResources.svg";
import ResourceFlashcard from "../../../../public/images/studentimg/resourceFlashcard.svg";
import ResourceAudio from "../../../../public/images/studentimg/resourceAudio.svg";
import ResourceReview from "../../../../public/images/studentimg/resourceReview.svg";
import { useRouter } from "next/navigation";
import axiosInstance from "../../auth";
import { RxCross2 } from "react-icons/rx";
import SuccesPopup from '../../../../public/images/studentimg/purchaseComplete.svg';
import ReviewQuest from "../../../../public/images/studentimg/ReviewQuest.svg";
import ReviewBooster from "../../../../public/images/studentimg/ReviewBooster.svg";
import ReviewMilestone from "../../../../public/images/studentimg/ReviewMilestone.svg";
import defaultProfileImage from "../../../../public/images/studentimg/userprofiledefault.svg";
import VideoTime from "../../../../public/images/studentimg/videoTime.svg";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import SavedIcon from "../../../../public/images/studentimg/SavedIcon.svg";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";
import popupImg from "../../../../public/images/studentimg/CoinSparc.svg";
import Coin from "../../../../public/images/studentimg/Coin.svg";
import UnlockVideo from "../../../../public/images/studentimg/UnlockVideo.svg";
import FreetrialOFF from "../../../../public/images/studentimg/freetrialOFF.svg";
import SubscriptionEnded from "../../../../public/images/studentimg/subscriptionEnded.svg";
import SubscriptionSuccessPopup from "../../components/studentcomponent/modal/SubscriptionSuccessPopup";
import { useSubscriptionPayment } from "../../components/studentcomponent/studentapi/useSubscriptionPayment";
import ErrorPopup from "../../components/studentcomponent/modal/ErrorPopup";
import { reportIssueApi } from "../../components/studentcomponent/studentapi/reportIssueApi";
import UpgradeAcadally from "../../../../public/images/studentimg/upgradeAcadally.svg";
import Feature1 from "../../../../public/images/studentimg/Feature1.svg";
import Feature2 from "../../../../public/images/studentimg/Feature2.svg";
import Feature3 from "../../../../public/images/studentimg/Feature3.svg";
import Feature4 from "../../../../public/images/studentimg/Feature4.svg";
import Link from "next/link";
import Originalpriceline from "../../../../public/images/studentimg/originalpriceline.svg";

import BlueCloud from "../../../../public/images/studentimg/blueCloud.svg";
import { useVasSubscriptionPay } from "../../components/studentcomponent/studentapi/useVasSubscriptionPay";
import Resources from "./Resources";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa6";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { FaBookmark, FaRegBookmark } from "react-icons/fa";
import FlashcardLI from "../../../../public/images/studentimg/flashcardLI.svg";
import StdVideo from "../../../../public/images/studentimg/stdVideo.svg";
import { MathJax, MathJaxContext } from "better-react-mathjax";
import SnapNotes from "../../components/studentcomponent/modal/SnapNotes";
import lockVideoIcon from "../../../../public/images/studentimg/lockVideoIcon.svg";
import { readUrl } from '../../components/studentcomponent/studentapi/videoslist';
import moengage from "@moengage/web-sdk";
import UnlockVideoPopup from '../../components/studentcomponent/modal/UnlockVideoPopup';
import AcadallyProPopup from '../../components/studentcomponent/modal/AcadallyProPopup';
import ShowPlanPopupVas from '../../components/studentcomponent/modal/ShowPlanPopupVas';
const ResourceList = ({
  resourceData,
  topicName,
  chapterId,
  courseId,
  sectionId,
  home,
  topicId,
  chapterName,
  schoolId,
  subjectName,
  balanceData,
  setCallBuyHome,
  handleBuyGem,
  resourceValue,
  pageStatus,
  setReCall,
  studentId,
  setRecallResource,
  luId
}) => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_LEAP_API_URL;
  const router = useRouter();
  const [isLoader, setIsloader] = useState(false);
  const [showAttemptPopup, setShowAttemptPopup] = useState(false);
  const [showBoosterPopup, setShowBoosterPopup] = useState(false);
  const [showreviewPopup, setShowReviewPopup] = useState(false);
  const [showUpgardePopup, setShowUpgradePopup] = useState(false);
  const [reviewPopClaimShow, setReviewPopClaimShow] = useState(false);
  const [oopspopShow, setOopspopShow] = useState(false);
  const oopsPopupRef = useRef(null);
  const attemptPopupRef = useRef(null);
  const boosterPopupRef = useRef(null);
  const reviewPopupRef = useRef(null);
  const [showVideoPlayer, setShowVideoPlayer] = useState(false);
  const [showDownloadPopup, setShowDownloadPopup] = useState(false);
  const [currentDownloadIndex, setCurrentDownloadIndex] = useState(0);
  const [cardAnimation, setCardAnimation] = useState(""); // "slide-left" or "slide-right"
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isSubscriptionEndedPopUp, setIsSubscriptionEndedPopUp] =
    useState(false);
  const [freeTrialBtcNew1, setFreeTrialBtcNew1] = useState(false);
  const [reCallUserData, setReCallUserData] = useState(0);
  const [userData, setUserData] = useState(null);
  const [subscribeSuccessfulPopup, setSubscribeSuccessfulPopup] =
    useState(false);
  const [planData, setPlanData] = useState(null);
  const [isSubscriptionsPopup, setIsSubscriptionsPopup] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("yearly");
  const [isSubscriptionsData, setIsSubscriptionsData] = useState([]);

  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoaderApi, setIsLoaderApi] = useState(false);
  const [acadAllyProPopup, setAcadAllyProPopup] = useState(false);
  const [showPlanPopup, setShowPlanPopup] = useState(false);
  // const [amountGrade, setAmountGrade] = useState(null);
  const [resourceSuccessPopUp, setResourceSuccessPopUp] = useState(false);

  const [showFlashcard, setShowFlashcard] = useState(false);


    const resourcesuccessPopupRef = useRef(null);
  useEffect(() => {
      function handleClickOutside(event) {
        if (
          resourcesuccessPopupRef.current &&
          !resourcesuccessPopupRef.current.contains(event.target)
        ) {
          setResourceSuccessPopUp(false);
        }
      }
      if (resourceSuccessPopUp) {
        document.addEventListener("mousedown", handleClickOutside);
      }
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, [resourceSuccessPopUp]);
//   const [activeTooltip, setActiveTooltip] = useState(null);
//   const [videoUrlData, setVideoUrlData] = useState(null);

// const tooltipRef = useRef(null);
// const iconRefs = useRef({});
// const handleTooltipClick = (id, e) => {
//   e.stopPropagation();
//   setActiveTooltip((prev) => (prev === id ? null : id));
// };
// // Close tooltip when clicking outside
// useEffect(() => {
//   const handleClickOutside = (event) => {
//     if (tooltipRef.current && !tooltipRef.current.contains(event.target)) {
//       setActiveTooltip(null);
//     }
//   };
//   document.addEventListener('mousedown', handleClickOutside);
//   return () => {
//     document.removeEventListener('mousedown', handleClickOutside);
//   };
// }, []);






  const closeFlashcard = () => {
    setShowFlashcard(false);
  };
//   const FlashcardApp = ({ isOpen, onClose }) => {
//   const [currentCard, setCurrentCard] = useState(0);
//   const [isAnimating, setIsAnimating] = useState(false);
//   const [animationDirection, setAnimationDirection] = useState('');
//   const [bookmarkedCards, setBookmarkedCards] = useState(new Set());

//   // Sample flashcard data
//   // const flashcards = [
//   //   {
//   //     id: 1,
//   //     title: "Commutative Property of Addition of Integers (LU name)",
//   //     content: {
//   //       definition: "A constant polynomial is a polynomial containing only a constant term.",
//   //       formula: "Constant polynomials have the form p(x) = c, where c is a constant.",
//   //       examples: "Examples of constant polynomials are 2, -5, 7, etc. The degree of a non-zero constant polynomial is zero, as c can be written as cx^0.",
//   //       note: "The constant polynomial 0 is called the zero polynomial, while 5 is a constant polynomial, x is not a constant polynomial."
//   //     },
//   //     example: "Corem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis."
//   //   },
//   //   {
//   //     id: 2,
//   //     title: "Linear Polynomials",
//   //     content: {
//   //       definition: "A linear polynomial is a polynomial of degree 1.",
//   //       formula: "Linear polynomials have the form p(x) = ax + b, where a ≠ 0.",
//   //       examples: "Examples: 2x + 3, -x + 5, 7x - 2",
//   //       note: "The graph of a linear polynomial is always a straight line."
//   //     },
//   //     example: "Find the value of 3x + 2 when x = 4. Solution: 3(4) + 2 = 12 + 2 = 14"
//   //   },
//   //   {
//   //     id: 3,
//   //     title: "Quadratic Polynomials",
//   //     content: {
//   //       definition: "A quadratic polynomial is a polynomial of degree 2.",
//   //       formula: "Quadratic polynomials have the form p(x) = ax² + bx + c, where a ≠ 0.",
//   //       examples: "Examples: x² + 2x + 1, -2x² + 5x - 3, 3x²",
//   //       note: "The graph of a quadratic polynomial is a parabola."
//   //     },
//   //     example: "Factor x² + 5x + 6. Solution: (x + 2)(x + 3)"
//   //   },
//   //   {
//   //     id: 4,
//   //     title: "Polynomial Addition",
//   //     content: {
//   //       definition: "Polynomial addition involves combining like terms.",
//   //       formula: "Add coefficients of terms with the same degree.",
//   //       examples: "(2x² + 3x + 1) + (x² - 2x + 4) = 3x² + x + 5",
//   //       note: "Only like terms can be combined in polynomial addition."
//   //     },
//   //     example: "Add: (3x³ + 2x - 1) + (x³ - x² + 5) = 4x³ - x² + 2x + 4"
//   //   },
//   //   {
//   //     id: 5,
//   //     title: "Polynomial Multiplication",
//   //     content: {
//   //       definition: "Polynomial multiplication uses the distributive property.",
//   //       formula: "Multiply each term in the first polynomial by each term in the second.",
//   //       examples: "(x + 2)(x + 3) = x² + 3x + 2x + 6 = x² + 5x + 6",
//   //       note: "The degree of the product equals the sum of the degrees."
//   //     },
//   //     example: "Multiply: (2x + 1)(x - 3) = 2x² - 6x + x - 3 = 2x² - 5x - 3"
//   //   },
//   //   {
//   //     id: 6,
//   //     title: "Polynomial Division",
//   //     content: {
//   //       definition: "Polynomial division can be done using long division or synthetic division.",
//   //       formula: "Dividend = Divisor × Quotient + Remainder",
//   //       examples: "x² + 3x + 2 ÷ (x + 1) = x + 2",
//   //       note: "The remainder degree is always less than the divisor degree."
//   //     },
//   //     example: "Divide x³ - 8 by x - 2 using synthetic division."
//   //   }
//   // ];

//   const lus = resourceData?.data[0]?.lus || [];

// const flashcards = lus.map((lu, idx) => {
//   // Map core_concept (definition)
//   let definition = [];
//   if (
//     Array.isArray(lu.core_concept) &&
//     lu.core_concept[0] &&
//     Array.isArray(lu.core_concept[0])
//   ) {
//     definition = lu.core_concept[0].map(item => ({
//       type: item.type,
//       content: item.content,
//       isLatex: lu.is_latex
//     }));
//   }

//   // Map solved_problem (examples)
//   let examples = [];
//   if (
//     Array.isArray(lu.solved_problem) &&
//     lu.solved_problem[0] &&
//     Array.isArray(lu.solved_problem[0])
//   ) {
//     examples = lu.solved_problem[0].map(item => ({
//       type: item.type,
//       content: item.content,
//       isLatex: lu.is_latex
//     }));
//   }

//   return {
//     id: idx + 1,
//     title: lu.lu_name,
//     content: {
//       definition, // array of {type, content, isLatex}
//       formula: "", // map if you have formula
//       examples,    // array of {type, content, isLatex}
//       note: "",    // map if you have note
//     },
//     example: lu.example || "",
//     isLatex: lu.is_latex,
//   };
// });

//   const totalCards = flashcards.length;

//   useEffect(() => {
//     if (isOpen) {
//       setCurrentCard(0);
//       setIsAnimating(false);
//       setAnimationDirection('');
//     }
//   }, [isOpen]);

//   useEffect(() => {
//     const handleKeyPress = (e) => {
//       if (!isOpen) return;
      
//       if (e.key === 'ArrowLeft') {
//         e.preventDefault();
//         handlePrevious();
//       } else if (e.key === 'ArrowRight') {
//         e.preventDefault();
//         handleNext();
//       } else if (e.key === 'b' || e.key === 'B') {
//         e.preventDefault();
//         toggleBookmark();
//       } else if (e.key === 'Escape') {
//         e.preventDefault();
//         onClose();
//       }
//     };

//     window.addEventListener('keydown', handleKeyPress);
//     return () => window.removeEventListener('keydown', handleKeyPress);
//   }, [isOpen, currentCard, isAnimating]);

//   const handleNext = () => {
//     if (currentCard < totalCards - 1 && !isAnimating) {
//       setIsAnimating(true);
//       setAnimationDirection('next');
//       setTimeout(() => {
//         setCurrentCard(currentCard + 1);
//         setIsAnimating(false);
//         setAnimationDirection('');
//       }, 500);
//     }
//   };

//   const handlePrevious = () => {
//     if (currentCard > 0 && !isAnimating) {
//       setIsAnimating(true);
//       setAnimationDirection('prev');
//       setTimeout(() => {
//         setCurrentCard(currentCard - 1);
//         setIsAnimating(false);
//         setAnimationDirection('');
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

//   const progressPercentage = ((currentCard + 1) / totalCards) * 100;

//   if (!isOpen) return null;

//   return (
//     <div className="enhanced-flashcard-overlay">
//       <div className="enhanced-flashcard-container">
//         {/* Next Card (Background) */}
//         {currentCard < totalCards - 1 && (
//           <div className={`enhanced-flashcard-background next-card ${isAnimating && animationDirection === 'next' ? 'animating' : ''}`}>
//             {/* Card Header */}
//             <div className="enhanced-flashcard-header">
//               <h2 className="enhanced-flashcard-title">
//                 {flashcards[currentCard + 1].title}
//               </h2>
//               <button className="close-btn" style={{position:'relative'}}>
//                 <RxCross2 />
//               </button>
//             </div>

//             {/* Card Content */}
//             <div className="enhanced-flashcard-content">
//               <div className="enhanced-flashcard-progress-section">
//                 <div className="enhanced-flashcard-progress-info">
//                   <div className="enhanced-flashcard-counter">
//                     <span style={{color: "#8AB424"}}>{currentCard + 2}</span> of {totalCards}
//                   </div>
//                   <div className="enhanced-flashcard-progress-bar">
//                     <div 
//                       className="enhanced-flashcard-progress-fill"
//                       style={{ width: `${((currentCard + 2) / totalCards) * 100}%` }}
//                     ></div>
//                   </div>
//                 </div>
//                 <button className="enhanced-flashcard-bookmark-btn">
//                   <FaRegBookmark className="not-bookmarked" />
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Previous Card (Background) */}
//         {currentCard > 0 && (
//           <div className={`enhanced-flashcard-background prev-card ${isAnimating && animationDirection === 'prev' ? 'animating' : ''}`}>
//             {/* Card Header */}
//             <div className="enhanced-flashcard-header">
//               <h2 className="enhanced-flashcard-title">
//                 {flashcards[currentCard - 1].title}
//               </h2>
//               <button className="close-btn" style={{position:'relative'}}>
//                 <RxCross2 />
//               </button>
//             </div>

//             {/* Card Content */}
//             <div className="enhanced-flashcard-content">
//               <div className="enhanced-flashcard-progress-section">
//                 <div className="enhanced-flashcard-progress-info">
//                   <div className="enhanced-flashcard-counter">
//                     <span style={{color: "#8AB424"}}>{currentCard}</span> of {totalCards}
//                   </div>
//                   <div className="enhanced-flashcard-progress-bar">
//                     <div 
//                       className="enhanced-flashcard-progress-fill"
//                       style={{ width: `${(currentCard / totalCards) * 100}%` }}
//                     ></div>
//                   </div>
//                 </div>
//                 <button className="enhanced-flashcard-bookmark-btn">
//                   <FaRegBookmark className="not-bookmarked" />
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Main Current Card */}
//         <div className={`enhanced-flashcard-main ${isAnimating ? 'animating' : ''}`}>
//           {/* Card Header */}
//           <div className="enhanced-flashcard-header">
//             <h2 className="enhanced-flashcard-title">
//               {flashcards[currentCard].title}
//             </h2>
//             <button onClick={onClose} className="close-btn" style={{position:'relative'}}>
//               <RxCross2 />
//             </button>
//           </div>

//           {/* Card Content */}
//           <div className="enhanced-flashcard-content">
//             <div className="enhanced-flashcard-progress-section">
//               <div className="enhanced-flashcard-progress-info">
//                 <div className="enhanced-flashcard-counter">
//                   <span style={{color: "#8AB424"}}>{currentCard + 1}</span> of {totalCards}
//                 </div>
//                 <div className="enhanced-flashcard-progress-bar">
//                   <div 
//                     className="enhanced-flashcard-progress-fill"
//                     style={{ width: `${progressPercentage}%` }}
//                   ></div>
//                 </div>
//               </div>
//               <button onClick={toggleBookmark} className="enhanced-flashcard-bookmark-btn">
//                 {bookmarkedCards.has(currentCard) ? 
//                   <FaBookmark className="bookmarked" /> :
//                   <FaRegBookmark className="not-bookmarked" />
//                 }
//               </button>
//             </div>

//             <div className="enhanced-flashcard-points">
//               {[
//                 flashcards[currentCard].content.definition,
//                 flashcards[currentCard].content.formula,
//                 flashcards[currentCard].content.examples,
//                 flashcards[currentCard].content.note
//               ].map((content, index) => (
//                 <>
//                 <div key={index} className="enhanced-flashcard-point">
//                   <div className="enhanced-flashcard-point-icon">
//                     <Image 
//                       src={FlashcardLI}
//                       alt="flashcard icon" 
//                       width={15}
//                       height={15}
//                   />
//                   </div>
//                   <p className="enhanced-flashcard-point-text">
//                     {content}
//                   </p>
//                 </div>
//                  <Image 
//                       src={FlashcardLI}
//                       alt="flashcard icon" 
//                       width={150}
//                       height={150}
//                   />
//                 </>
//               ))}
//             </div>

//             {/* Example Box */}
//             <div className="enhanced-flashcard-example">
//               <div className="enhanced-flashcard-example-header">
//                 <h3 className="enhanced-flashcard-example-title">
//                   Example
//                 </h3>
//                 <button className="enhanced-flashcard-example-video-btn">
//                   <Image 
//                       src={StdVideo}
//                       alt="flashcard icon" 
//                       width={20}
//                       height={20}
//                   />
//                   Watch Video
//                 </button>
//               </div>
              
//               <p className="enhanced-flashcard-example-text">
//                 {flashcards[currentCard].example}
//               </p>
//             </div>
//           </div>

//           {/* Navigation */}
//           <div className="enhanced-flashcard-navigation">
//             <button 
//               onClick={handlePrevious}
//               disabled={currentCard === 0 || isAnimating}
//               className="enhanced-flashcard-nav-btn"
//             >
//               <FiArrowLeft />
//             </button>

//             <button className="btn-rgt" style={{width:'70%'}}>
//               Start Quest
//             </button>

//             <button 
//               onClick={handleNext}
//               disabled={currentCard === totalCards - 1 || isAnimating}
//               className="enhanced-flashcard-nav-btn"
//             >
//               <FiArrowRight />
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Bottom Instructions */}
//       <div className="enhanced-flashcard-instructions">
//         {/* Press ← or → to navigate, 'B' to bookmark, 'Esc' to close */}
//       </div>
//     </div>
//   );
// };
  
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
      typeset: true,
    },
  };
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
  }, [resourceData]);

// const FlashcardApp = ({ isOpen, onClose }) => {
//   const flashcardContentRef = useRef(null);
//   const [currentCard, setCurrentCard] = useState(0);
//   const [isAnimating, setIsAnimating] = useState(false);
//   const [animationDirection, setAnimationDirection] = useState('');
//   const [bookmarkedCards, setBookmarkedCards] = useState(new Set());

//   const lus = resourceData?.data[0]?.lus || [];

//   const flashcards = lus.map((lu, idx) => {
//     // Map core_concept (definition)
//     let definition = [];
//     if (
//       Array.isArray(lu.core_concept) &&
//       lu.core_concept[0] &&
//       Array.isArray(lu.core_concept[0])
//     ) {
//       definition = lu.core_concept[0].map(item => ({
//         type: item.type,
//         content: item.content,
//         isLatex: lu.is_latex
//       }));
//     }

//     // Map solved_problem (examples)
//  let examples = [];
// if (Array.isArray(lu.solved_problem)) {
//   if (Array.isArray(lu.solved_problem[0])) {
//     // 2D array
//     examples = lu.solved_problem.flat().map(item => ({
//       type: item.type,
//       content: item.content,
//       isLatex: lu.is_latex
//     }));
//   } else {
//     // 1D array
//     examples = lu.solved_problem.map(item => ({
//       type: item.type,
//       content: item.content,
//       isLatex: lu.is_latex
//     }));
//   }
// }

//     return {
//       id: idx + 1,
//       title: lu.lu_name,
//       content: {
//         definition, // array of {type, content, isLatex}
//         formula: "", // map if you have formula
//         examples,    // array of {type, content, isLatex}
//         note: "",    // map if you have note
//       },
//       example: lu.example || "",
//       isLatex: lu.is_latex,
//     };
//   });

//   const totalCards = flashcards.length;

//   useEffect(() => {
//     if (isOpen) {
//       setCurrentCard(0);
//       setIsAnimating(false);
//       setAnimationDirection('');
//     }
//   }, [isOpen]);

//   useEffect(() => {
//     const handleKeyPress = (e) => {
//       if (!isOpen) return;
//       if (e.key === 'ArrowLeft') {
//         e.preventDefault();
//         handlePrevious();
//       } else if (e.key === 'ArrowRight') {
//         e.preventDefault();
//         handleNext();
//       } else if (e.key === 'b' || e.key === 'B') {
//         e.preventDefault();
//         toggleBookmark();
//       } else if (e.key === 'Escape') {
//         e.preventDefault();
//         onClose();
//       }
//     };

//     window.addEventListener('keydown', handleKeyPress);
//     return () => window.removeEventListener('keydown', handleKeyPress);
//   }, [isOpen, currentCard, isAnimating]);

//   const handleNext = () => {
//     if (currentCard < totalCards - 1 && !isAnimating) {
//       setIsAnimating(true);
//       setAnimationDirection('next');
//       setTimeout(() => {
//         setCurrentCard(currentCard + 1);
//         setIsAnimating(false);
//         setAnimationDirection('');
//         if (flashcardContentRef.current) {
//   flashcardContentRef.current.scrollTop = 0;
// }
//         // if (flashcardTopRef.current) {
//         //   flashcardTopRef.current.scrollIntoView({ behavior: "auto" });
//         // } else {
//         //   window.scrollTo(0, 0);
//         // }
//         // window.scrollTo({ top: 0, behavior: "auto" });
//       }, 500);
//     }
//   };

//   const handlePrevious = () => {
//     if (currentCard > 0 && !isAnimating) {
//       setIsAnimating(true);
//       setAnimationDirection('prev');
//       setTimeout(() => {
//         setCurrentCard(currentCard - 1);
//         setIsAnimating(false);
//         setAnimationDirection('');
//         if (flashcardContentRef.current) {
//   flashcardContentRef.current.scrollTop = 0;
// }
//         // if (flashcardTopRef.current) {
//         //   flashcardTopRef.current.scrollIntoView({ behavior: "auto" });
//         // } else {
//         //   window.scrollTo(0, 0);
//         // }
//         // window.scrollTo({ top: 0, behavior: "auto" });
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

//   const progressPercentage = ((currentCard + 1) / totalCards) * 100;

//   if (!isOpen) return null;

//   // Helper to render array of {type, content}
//   const renderContentArray = (arr) =>
//     Array.isArray(arr) && arr.length > 0
//       ? arr.map((item, idx) =>
//           item.type === "text" ? (
//             <span key={idx}>{item.content}</span>
//           ) : item.type === "image" ? (
//             // If image is a relative path, adjust as needed
//             <img key={idx} src={item.content} alt="" style={{ maxWidth: 200, maxHeight: 200, display: "block", margin: "8px 0" }} />
//           ) : null
//         )
//       : null;

//   return (
//     <div id="mathjax-options-wrapper">
//       <MathJaxContext config={mathJaxConfig}>
//     <div className="enhanced-flashcard-overlay">
//       <div className="enhanced-flashcard-container">
//         {/* Next Card (Background) */}
//         {currentCard < totalCards - 1 && (
//           <div className={`enhanced-flashcard-background next-card ${isAnimating && animationDirection === 'next' ? 'animating' : ''}`}>
//             <div className="enhanced-flashcard-header">
//               <h2 className="enhanced-flashcard-title">
//                 {flashcards[currentCard + 1].title}
//               </h2>
//               <button className="close-btn" style={{ position: 'relative' }}>
//                 <RxCross2 />
//               </button>
//             </div>
//             <div className="enhanced-flashcard-content" ref={flashcardContentRef}>
//               <div className="enhanced-flashcard-progress-section">
//                 <div className="enhanced-flashcard-progress-info">
//                   <div className="enhanced-flashcard-counter">
//                     <span style={{ color: "#8AB424" }}>{currentCard + 2}</span> of {totalCards}
//                   </div>
//                   <div className="enhanced-flashcard-progress-bar">
//                     <div
//                       className="enhanced-flashcard-progress-fill"
//                       style={{ width: `${((currentCard + 2) / totalCards) * 100}%` }}
//                     ></div>
//                   </div>
//                 </div>
//                 <button className="enhanced-flashcard-bookmark-btn">
//                   <FaRegBookmark className="not-bookmarked" />
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Previous Card (Background) */}
//         {currentCard > 0 && (
//           <div className={`enhanced-flashcard-background prev-card ${isAnimating && animationDirection === 'prev' ? 'animating' : ''}`}>
//             <div className="enhanced-flashcard-header">
//               <h2 className="enhanced-flashcard-title">
//                 {flashcards[currentCard - 1].title}
//               </h2>
//               <button className="close-btn" style={{ position: 'relative' }}>
//                 <RxCross2 />
//               </button>
//             </div>
//             <div className="enhanced-flashcard-content">
//               <div className="enhanced-flashcard-progress-section">
//                 <div className="enhanced-flashcard-progress-info">
//                   <div className="enhanced-flashcard-counter">
//                     <span style={{ color: "#8AB424" }}>{currentCard}</span> of {totalCards}
//                   </div>
//                   <div className="enhanced-flashcard-progress-bar">
//                     <div
//                       className="enhanced-flashcard-progress-fill"
//                       style={{ width: `${(currentCard / totalCards) * 100}%` }}
//                     ></div>
//                   </div>
//                 </div>
//                 <button className="enhanced-flashcard-bookmark-btn">
//                   <FaRegBookmark className="not-bookmarked" />
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Main Current Card */}
//         <div className={`enhanced-flashcard-main ${isAnimating ? 'animating' : ''}`}>
//           <div className="enhanced-flashcard-header">
//             <h2 className="enhanced-flashcard-title">
//               {flashcards[currentCard].title}
//             </h2>
//             <button onClick={onClose} className="close-btn" style={{ position: 'relative' }}>
//               <RxCross2 />
//             </button>
//           </div>

//           <div className="enhanced-flashcard-content">
//             <div className="enhanced-flashcard-progress-section">
//               <div className="enhanced-flashcard-progress-info">
//                 <div className="enhanced-flashcard-counter">
//                   <span style={{ color: "#8AB424" }}>{currentCard + 1}</span> of {totalCards}
//                 </div>
//                 <div className="enhanced-flashcard-progress-bar">
//                   <div
//                     className="enhanced-flashcard-progress-fill"
//                     style={{ width: `${progressPercentage}%` }}
//                   ></div>
//                 </div>
//               </div>
//               <button onClick={toggleBookmark} className="enhanced-flashcard-bookmark-btn">
//                 {bookmarkedCards.has(currentCard) ?
//                   <FaBookmark className="bookmarked" /> :
//                   <FaRegBookmark className="not-bookmarked" />
//                 }
//               </button>
//             </div>

//             <div className="enhanced-flashcard-points">
// {Array.isArray(flashcards[currentCard].content.definition) && flashcards[currentCard].content.definition.length > 0 && (
//   <div className="enhanced-flashcard-point">
//     <div className="enhanced-flashcard-point-text">
//       {flashcards[currentCard].content.definition.map((fItem, index) => {
//         if (fItem.type === "text") {
//           // Split by <BP> if present, otherwise treat as one concept
//           const parts = fItem.content.includes("<BP>")
//             ? fItem.content.split("<BP>").filter(Boolean)
//             : [fItem.content];
//           return parts.map((part, subIdx) => (
//             <React.Fragment key={`${index}-${subIdx}`}>
//               <div
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   gap: 12,
//                   marginBottom: 16,
//                   justifyContent: "center",
//                 }}
//               >
//                 <Image src={FlashcardLI} alt="flashcard icon" width={15} height={15} />
//                 {fItem.isLatex ? (
//                   <MathJax dangerouslySetInnerHTML={{ __html: part.trim() }} />
//                 ) : (
//                   <p
//                     style={{ margin: 0, textAlign: "center" }}
//                     dangerouslySetInnerHTML={{
//                       __html: DOMPurify.sanitize(part.trim()),
//                     }}
//                   ></p>
//                 )}
//               </div>
//               <hr style={{ width: "100%", margin: "12px auto", border: "0", borderTop: "1px solid #e0e0e0" }} />
//             </React.Fragment>
//           ));
//         } else if (fItem.type === "image" && fItem.content) {
//           return (
//             <React.Fragment key={index}>
//               <div
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   gap: 12,
//                   marginBottom: 16,
//                   justifyContent: "center",
//                 }}
//               >
//                 <Image
//                   src={fItem.content}
//                   width={200}
//                   height={200}
//                   style={{ marginTop: "20px" }}
//                   alt="Formula Image"
//                 />
//               </div>
//               <hr style={{ width: "60%", margin: "12px auto", border: "0", borderTop: "1px solid #e0e0e0" }} />
//             </React.Fragment>
//           );
//         } else {
//           return null;
//         }
//       })}
//     </div>
//   </div>
// )}

//             </div>

//             {/* Example Box */}
//             <div className="enhanced-flashcard-example">
//               <div className="enhanced-flashcard-example-header">
//                 <h3 className="enhanced-flashcard-example-title">
//                   Example
//                 </h3>
//                 <button className="enhanced-flashcard-example-video-btn">
//                   <Image
//                     src={StdVideo}
//                     alt="flashcard icon"
//                     width={20}
//                     height={20}
//                   />
//                   Watch Video
//                 </button>
//               </div>
//               <p className="enhanced-flashcard-example-text">

//     {flashcards[currentCard].content.examples && flashcards[currentCard].content.examples.length > 0 ? (
//   flashcards[currentCard].content.examples.map((item, idx) => (
//     <React.Fragment key={idx}>
//       {item.type === "text" ? (
//         item.isLatex ? (
//           <MathJax
//             dangerouslySetInnerHTML={{
//               __html: item.content,
//             }}
//           />
//         ) : (
//           <p
//             dangerouslySetInnerHTML={{
//               __html: DOMPurify.sanitize(item.content),
//             }}
//           />
//         )
//       ) : item.type === "image" && item.content ? (
//         <></>
//         // <Image
//         //   src={item.content}
//         //   width={200}
//         //   height={200}
//         //   style={{ marginTop: "20px" }}
//         //   alt="Example Image"
//         // />
//       ) : null}
//     </React.Fragment>
//   ))
// ) : (
//   <span>No examples available.</span>
// )}
//               </p>
//             </div>
//           </div>

//           {/* Navigation */}
//           <div className="enhanced-flashcard-navigation">
//             <button
//               onClick={handlePrevious}
//               disabled={currentCard === 0 || isAnimating}
//               className="enhanced-flashcard-nav-btn"
//             >
//               <FiArrowLeft />
//             </button>

//             <button className="btn-rgt" style={{ width: '70%' }}>
//               Start Quest
//             </button>

//             <button
//               onClick={handleNext}
//               disabled={currentCard === totalCards - 1 || isAnimating}
//               className="enhanced-flashcard-nav-btn"
//             >
//               <FiArrowRight />
//             </button>
//           </div>
//         </div>
//       </div>
//       <div className="enhanced-flashcard-instructions">
//         {/* Press ← or → to navigate, 'B' to bookmark, 'Esc' to close */}
//       </div>
//     </div>
//     </MathJaxContext>
//     </div>
//   );
// };


// const handleReadUrlCall = async () => {
//   try {
//     setIsloader(true);
//     const response = await readUrl();
    
//     if (response) {
//       console.log('URL read successfully:', response);
//       // Handle the response data as needed
//       // You can add any success logic here
//     }
//   } catch (error) {
//     console.error('Error reading URL:', error);
//     showApiError('/studentapis/read_url', error);
//   } finally {
//     setIsloader(false);
//   }
// };

// const handleReadUrlCall = async () => {
//   try {
//     setIsloader(true);
//     const response = await readUrl();
    
//     if (response && response.status.toLowerCase() == 'success') {
//       console.log('URL read successfully:', response);
//       setVideoUrlData(response.data); // Store the data
//     }
//   } catch (error) {
//     console.error('Error reading URL:', error);
//   } finally {
//     setIsloader(false);
//   }
// };

const { handlePayNow, isApiLoader } = useSubscriptionPayment({
    onSuccess: (plan) => {
      moengage.track_event("subscription_successful", {
        user_id: userData?.student_id || "",
        platform: "Web",
      });

      setReCallUserData((prev) => (prev === 1 ? 0 : 1));
      setShowFlashcard(false)
      setPlanData(plan);
      setSubscribeSuccessfulPopup(true);
      setIsSubscriptionsPopup(false);
    },
    onError: (msg, endpoint, param = null) => {
      // showApiError(endpoint, msg, param);
      console.error(endpoint, msg);
    },
    onUserUpdate: (user) => {
      setReCallUserData((prev) => (prev === 1 ? 0 : 1));
    },
    getPlans: () => isSubscriptionsData?.data?.available_plans || [],
  });

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
  };


  const { handlePayNow: handleVasPayNow, isApiLoader: isVasApiLoader } = useVasSubscriptionPay({
  onSuccess: () => {
    // Handle success (e.g., show a success popup, refresh user data, etc.)
  setReCallUserData((prev) => (prev === 1 ? 0 : 1));
    // setSubscribeSuccessfulPopup(true);
    setShowFlashcard(false)
    setResourceSuccessPopUp(true);
    setShowPlanPopup(false);
    //  setRecallResource((prev) => (prev === 1 ? 0 : 1));
    setTimeout(() => {
  setRecallResource((prev) => (prev === 1 ? 0 : 1));
  setResourceSuccessPopUp(false);
}, 1000);
  },
  onError: (msg, endpoint, param) => {
    // showApiError(endpoint, msg, param);
  }
});

//   const handleGetAmountByGrade = async () => {
//   try {
//     setIsloader(true);
//     const response = await axiosInstance.post("/studentapis/get_amount_by_grade");
//     // Handle the response as needed
//     console.log("Amount by grade:", response.data);
//     setAmountGrade(response.data);
//     // You can set state here if you want to show the amount in the UI
//   } catch (error) {
//     // showApiError(`/studentapis/get_amount_by_grade`, error);
//   } finally {
//     setIsloader(false);
//   }
// };
  useEffect(() => {
    // Only add if not already present
    if (!document.getElementById("razorpay-sdk")) {
      const script = document.createElement("script");
      script.id = "razorpay-sdk";
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const showApiError = (apiUrl, error, requestData = null) => {
    
    let msg = `API Error: ${apiUrl}`;
    if (error?.response?.data?.message) {
      msg += `\nMessage: ${error.response.data.message}`;
    } else if (error?.message) {
      msg += `\nMessage: ${error.message}`;
    } else if (error) {
      msg += `\nResponse: ${error}`;
    }
    if (requestData) {
      msg += `\nRequest Data: ${JSON.stringify(requestData)}`;
    }
    setErrorMessage(msg);
    setShowErrorPopup(true);
  };

  const handleReportIssue = async (errorMessage) => {
    setIsLoaderApi(true);
    try {
      await reportIssueApi({
        studentData: studentId,
        reportedQuestionId: "001",
        popupType: "001",
        reviewChapterName: chapterName,
        reviewTopicName: topicName,
        reviewSubjectName: subjectName,
        description: errorMessage,
      });

      setShowErrorPopup(false);
      router.push("/student");
    } catch (error) {
      console.error("Error submitting the issue:", error);
    } finally {
      setIsLoaderApi(false);
    }
  };

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const response = await axiosInstance.get("/studentapis/get_plans");
        // Handle your response here
        
        setIsSubscriptionsData(response.data);
      } catch (error) {
        showApiError(`/studentapis/get_plans`, error);
        console.error("Error fetching plans:", error);
      }
    };

    fetchPlans();
  }, [reCallUserData]);

  useEffect(() => {
    const getUserData = () => {
      setIsloader(true);
      try {
        const storedData = localStorage.getItem("userData");
        // if (storedData) {
        //   const parsedData = JSON.parse(storedData);

        // --- STATIC TESTING BLOCK START ---
        // Simulate trial started 0 days ago (shows 14 Days Left)
        // parsedData.start_on = Math.floor(Date.now() / 1000);

        // Simulate trial started 13 days ago (shows 1 Day Left)
        // parsedData.start_on = Math.floor(Date.now() / 1000) - (13 * 24 * 60 * 60);

        // Simulate trial started 13 days and 23 hours ago (shows countdown)
        // parsedData.start_on = Math.floor(Date.now() / 1000) - (13 * 24 * 60 * 60) - (23 * 60 * 60);

        // Simulate trial expired (shows Trial Expired)
        // parsedData.start_on = Math.floor(Date.now() / 1000) - (14 * 24 * 60 * 60) - 1;
        // --- STATIC TESTING BLOCK END ---
        if (storedData) {
          const parsedData = JSON.parse(storedData);
          setUserData(parsedData);
        } else {
          setUserData([]); // fallback to empty object
        }

        // setUserData(parsedData);
        // }
      } catch (error) {
        setUserData([]);
        console.error("Error loading user data:", error);
      } finally {
        setIsloader(false);
      }
    };

    getUserData();
  }, [reCallUserData]);

  const reviewClaimPopupRef = useRef(null);

  useEffect(() => {
    const storedReview = localStorage.getItem("review");
    if (storedReview) {
      setReviewPopClaimShow(true);
    }
  }, []);

  const handleCloseClaimShow = () => {
    const storedReviewClaim = localStorage.getItem("review");

    if (storedReviewClaim) {
      localStorage.setItem("storedReviewclaim", storedReviewClaim);
      setReCall((prevState) => (prevState === 0 ? 1 : 0));
    }
    localStorage.removeItem("review");
    setReviewPopClaimShow(false);
  };

  const handleGoBack = () => {
    const resourceInfo = resourceData?.data[0];

    if (!resourceInfo) {
      handleResourceNavigation();
      return;
    }
    handleResourceNavigation();
  };

  const handleVideos = () => {
    const resourceInfo = resourceData?.data[0];
    if (resourceInfo.having_PE) {
      setShowAttemptPopup(true);
    } else if (
      resourceInfo.having_PAA &&
      resourceInfo.topic_state !== "master"
    ) {
      setShowBoosterPopup(true);
    } else {
      setShowVideoPlayer(false);
    }
  };
  // Add this helper function to handle navigation
  const handleResourceNavigation = () => {
    if (pageStatus == "booster") {
      handleBoosterRedirect();
    } else if (pageStatus == "progress") {
      setIsloader(true);
      const queryParams = new URLSearchParams({
        chapterid: chapterId,
        courseid: courseId,
      });
      // pageStatus
      router.push(`/student/progresschapter?${queryParams.toString()}`);
    } else if (pageStatus == "homequest") {
      setIsloader(true);
      router.push(`/student?courseId=${courseId}&chapterId=${topicId}1`);
    } else {
      setIsloader(true);
      const queryParams = new URLSearchParams({
        chapterid: chapterId,
        sectionid: sectionId,
        courseid: courseId,
        chaptername: chapterName,
        home: resourceValue,
        schoolid: schoolId,
        subjectname: subjectName,
      });
      // pageStatus
      router.push(`/student/resources?${queryParams.toString()}`);
    }
  };
  const handleQuestQuiz = async (
    topicId,
    required_gem,
    rewardAwarded,
    topicName,
    schoolId,
    sectionId,
    is_topic_submit,
    is_topic_saved,
    chapterName,
    subjectName
  ) => {
    setIsloader(true);
    const userid = localStorage.getItem("user_id");
    const key = `${userid}_${schoolId}_${chapterId}_${topicId}_Quest`;
    localStorage.removeItem(`quizResponses_${key}`);
    localStorage.setItem("reward_awarded", rewardAwarded);
    const totalGems = balanceData?.data?.cur_gems;

    let redirectUrl = `/student/testenvironment?schoolId=${schoolId}&&chapterId=${chapterId}&courseId=${courseId}&sectionId=${sectionId}&startGems=${required_gem}&topicId=${topicId}&popupType=Quest&home=3&resourceValue=${resourceValue}&chapterName=${chapterName}&topic=${topicName}&pagestatus=${pageStatus}&subject=${subjectName}`;
    
    try {
      const response = await axiosInstance.get(
        "/studentapis/fetch_user_detail"
      );
      if (response?.data?.status?.toLowerCase() == "success") {
        const user = response.data.data;
        // Store in localStorage if needed
        localStorage.setItem("userData", JSON.stringify(user));
        setUserData(user);

        if (
          user?.is_b2c === false ||
          (user?.is_valid_plan === true && user?.is_b2c === true)
        ) {
          if (is_topic_submit == false && totalGems < required_gem) {
            setIsloader(false);
            setOopspopShow(true);
          } else if (is_topic_submit == false) {
            router.push(redirectUrl);
          }
        } else {
          if (is_topic_submit == false) {
            if (user?.subscription_id == null) {
              setFreeTrialBtcNew1(true);
            } else {
              setIsSubscriptionEndedPopUp(true);
            }
          }
        }
      }
    } catch (err) {
      showApiError(`/studentapis/fetch_user_detail`, err);
      console.error("Error fetching user details:", err);
    }
  };
  useEffect(() => {
    function handleClickOutside(event) {
      if (isLoader) {
        return;
      }
      // For oops popup
      if (
        oopspopShow &&
        oopsPopupRef.current &&
        !oopsPopupRef.current.contains(event.target)
      ) {
        setOopspopShow(false);
      }
      // For attempt popup
      if (
        showAttemptPopup &&
        attemptPopupRef.current &&
        !attemptPopupRef.current.contains(event.target)
      ) {
        setShowAttemptPopup(false);
      }
      // For booster popup
      if (
        showBoosterPopup &&
        boosterPopupRef.current &&
        !boosterPopupRef.current.contains(event.target)
      ) {
        setShowBoosterPopup(false);
      }
      if (
        showreviewPopup &&
        reviewPopupRef.current &&
        !reviewPopupRef.current.contains(event.target)
      ) {
        setShowReviewPopup(false);
      }

      if (
        reviewPopClaimShow &&
        reviewClaimPopupRef.current &&
        !reviewClaimPopupRef.current.contains(event.target)
      ) {
        handleCloseClaimShow();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [
    oopspopShow,
    showAttemptPopup,
    showBoosterPopup,
    isLoader,
    reviewPopClaimShow,
  ]);

  const handleBoosterRedirect = async () => {
    setIsloader(true);
    // const isBoosterlu_ids =
    //   resourceData?.data[0]?.topic_lus?.map((lu) => lu.lu_id) || [];
    // Handle both formats: array of strings or array of objects with lu_id
  const isBoosterlu_ids = (() => {
    const topicLus = resourceData?.data[0]?.topic_lus;
    if (!Array.isArray(topicLus)) return [];
    
    // Check if first element is a string or object
    if (typeof topicLus[0] === 'string') {
      // Array of strings: ['LU005313']
      return topicLus;
    } else if (topicLus[0]?.lu_id) {
      // Array of objects: [{lu_id: 'LU005313'}]
      return topicLus.map((lu) => lu.lu_id);
    }
    
    return [];
  })();
    try {
      const response = await axiosInstance.post("/test_generator/start_paa", {
        section_id: sectionId,
        course_id: courseId,
        chapter_id: chapterId,
        topic_id: topicId,
        lu_ids: isBoosterlu_ids,
        subject_name: subjectName,
        chapter_name: chapterName,
        topic_name: topicName,
      });

      if (response?.data?.status?.toLowerCase() == "success") {
        localStorage.setItem("paa", JSON.stringify(response.data));
        const url = `/student/booster?home=3&resourceValue=${resourceValue}&pagestatus=${pageStatus}&showstaticpopup=1${luId ? `&lu_id=${luId}` : ""}`;
router.push(url);
      //   if(luId) {
      //     router.push(
      //       `/student/booster?home=3&resourceValue=${resourceValue}&pagestatus=${pageStatus}&showstaticpopup=1&lu_id=${luId}`
      //     );
      //   }else{
      //   router.push(
      //     `/student/booster?home=3&resourceValue=${resourceValue}&pagestatus=${pageStatus}&showstaticpopup=1`
      //   );
      // }
      }
    } catch (error) {
      setIsloader(false);
      showApiError(`/test_generator/start_paa`, error, {
        section_id: sectionId,
        course_id: courseId,
        chapter_id: chapterId,
        topic_id: topicId,
        lu_ids: isBoosterlu_ids,
        subject_name: subjectName,
        chapter_name: chapterName,
        topic_name: topicName,
      });
      console.error("Error starting PAA test:", error);
    }
  };

  const reviewCardIcons = {
    PE: ReviewQuest,
    PAA: ReviewBooster,
    CLT: ReviewMilestone,
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleDateString("en-GB");
  };

  const handleReviewClick = (testType) => {
    
    setIsloader(true);
    if (testType == "PE") {
      router.push(
        `/student/reviewmyattempt?school_id=${schoolId}&section_id=${sectionId}&course_id=${courseId}&test_type=${testType}&chapter_id=${chapterId}&topic_id=${topicId}&home=3&resourceValue=${resourceValue}&chapterName=${chapterName}&topic=${topicName}&pagestatus=${pageStatus}&subject=${subjectName}`
      );
    } else if (testType == "CLT") {
  //     const lu_ids_on_that_topic = 
  // Array.isArray(resourceData?.data[0]?.topic_lus) 
  //   ? resourceData?.data[0]?.topic_lus.join(",") 
  //   : "";
  // Handle both formats: array of strings or array of objects with lu_id
  const lu_ids_on_that_topic = (() => {
    const topicLus = resourceData?.data[0]?.topic_lus;
    if (!Array.isArray(topicLus)) return "";
    
    // Check if first element is a string or object
    if (typeof topicLus[0] === 'string') {
      // Array of strings: ['LU005313']
      return topicLus.join(",");
    } else if (topicLus[0]?.lu_id) {
      // Array of objects: [{lu_id: 'LU005313'}]
      return topicLus.map((lu) => lu.lu_id).join(",");
    }
    
    return "";
  })();
      router.push(
        `/student/reviewquestion?schoolId=${schoolId}&&chapterId=${chapterId}&courseId=${courseId}&sectionId=${sectionId}&home=3&resourceValue=${resourceValue}&topicId=${topicId}&lu_ids=${lu_ids_on_that_topic}&topicname=${topicName}&chapterName=${chapterName}&pagestatus=${pageStatus}&subject=${subjectName}`
      );
    } else if (testType == "PAA") {

      const url = `/student/boosterreview?&chapterid=${chapterId}&sectionid=${sectionId}&courseid=${courseId}&topicid=${topicId}&home=3&resourceValue=${resourceValue}&pagestatus=${pageStatus}&chapterName=${chapterName}&topic=${topicName}&subject=${subjectName}${luId ? `&lu_id=${luId}` : ""}`;
      router.push(url);
    //   if (luId) {
    //     router.push(
    //       `/student/boosterreview?&chapterid=${chapterId}&sectionid=${sectionId}&courseid=${courseId}&topicid=${topicId}&home=3&resourceValue=${resourceValue}&pagestatus=${pageStatus}&chapterName=${chapterName}&topic=${topicName}&subject=${subjectName}&lu_id=${luId}`
    //     );
    //   }else{
    //   router.push(
    //     `/student/boosterreview?&chapterid=${chapterId}&sectionid=${sectionId}&courseid=${courseId}&topicid=${topicId}&home=3&resourceValue=${resourceValue}&pagestatus=${pageStatus}&chapterName=${chapterName}&topic=${topicName}&subject=${subjectName}`
    //   );
    // }
    }
    // Add your review navigation/action logic here
  };

  // for video
  const videoList =
    resourceData?.data[0]?.video_urls.map((url, index) => ({
      title: `${resourceData.data[0].topic_name} - Part ${index + 1}`,
      videoUrl: url,
    })) || [];

  const [current, setCurrent] = useState(0);
  const [thumbnails, setThumbnails] = useState(
    Array(videoList.length).fill("")
  );
  const [durations, setDurations] = useState(Array(videoList.length).fill(""));
  const hiddenVideoRef = useRef(null);

  useEffect(() => {
    videoList.forEach((video, idx) => {
      const vid = document.createElement("video");
      vid.src = video.videoUrl;
      vid.crossOrigin = "anonymous";
      vid.onloadedmetadata = () => {
        // Duration
        const d = vid.duration;
        const min = Math.floor(d / 60);
        const sec = Math.floor(d % 60)
          .toString()
          .padStart(2, "0");
        setDurations((durations) => {
          const copy = [...durations];
          copy[idx] = `${min}:${sec}`;
          return copy;
        });
        // Thumbnail
        vid.currentTime = 3;
      };
      vid.onseeked = () => {
        const canvas = document.createElement("canvas");
        canvas.width = vid.videoWidth;
        canvas.height = vid.videoHeight;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(vid, 0, 0, canvas.width, canvas.height);
        const thumb = canvas.toDataURL("image/png");
        setThumbnails((thumbnails) => {
          const copy = [...thumbnails];
          copy[idx] = thumb;
          return copy;
        });
      };
    });
  }, []);

  // Dummy download cards data (replace with your real data)
  const downloadCards = [
    {
      title: "Commutative Property of Addition of Integers (LU ame)",
      description:
        "A number ‘s’ is called irrational, if it can not be written in the form p/q. Where, p and q are integers and q (is not equal to) 0.",
      image: defaultProfileImage,
    },
    {
      title: "Another Download Card",
      description:
        "Description for another download cardnumber ‘s’ is called irrational, if it can not be written in the form p/q. Where, p and q .",
      image: defaultProfileImage,
    },
    {
      title: "Commutative Property of Addition of Integers (LU ame)",
      description:
        "A number ‘s’ is called irrational, if it can not be written in the form p/q. Where, p and q are integers and q (is not equal to) 0.",
      image: defaultProfileImage,
    },
    {
      title: "Another Download Card",
      description:
        "Description for another download cardnumber ‘s’ is called irrational, if it can not be written in the form p/q. Where, p and q .",
      image: defaultProfileImage,
    },

    // Add more cards as needed
  ];


  // const [timer, setTimer] = useState({
  //   hours: "00",
  //   minutes: "00",
  //   seconds: "00",
  // });

  // useEffect(() => {
  //   if (!showPlanPopup) return;
  //   const updateTimer = () => {
  //     const now = new Date();
  //     const tomorrow = new Date();
  //     tomorrow.setHours(24, 0, 0, 0); // next midnight
  //     const diff = tomorrow - now;

  //     const hours = String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, "0");
  //     const minutes = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, "0");
  //     const seconds = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");

  //     setTimer({ hours, minutes, seconds });
  //   };

  //   updateTimer();
  //   const interval = setInterval(updateTimer, 1000);
  //   return () => clearInterval(interval);
  // }, [showPlanPopup]);

  const handlePrevDownload = () => {
    setCardAnimation("slide-right");
    setTimeout(() => {
      setCurrentDownloadIndex((prev) =>
        prev === 0 ? downloadCards.length - 1 : prev - 1
      );
      setCardAnimation("active");
    }, 350);
  };

  const handleNextDownload = () => {
    setCardAnimation("slide-left");
    setTimeout(() => {
      setCurrentDownloadIndex((prev) =>
        prev === downloadCards.length - 1 ? 0 : prev + 1
      );
      setCardAnimation("active");
    }, 350);
  };

  // On popup open, always set to active
  useEffect(() => {
    if (showDownloadPopup) setCardAnimation("active");
  }, [showDownloadPopup]);

  return resourceData?.data[0]?.video_count == 0 &&
    resourceData?.data[0]?.review_card?.length == 0 && resourceData?.data[0]?.topic_lus?.length == 0 ? (
    <div className="profile-container">
      <div className="profile-back-arrow">
        <span onClick={handleGoBack} style={{ cursor: "pointer" }}>
          <Image src={backArrowImg} alt="Back" />
        </span>
        <h2 className="progresstitle" style={{ margin: "0px" }}>
          {topicName}
        </h2>
      </div>
      <div className="popup-center">
        <Image
          src={noResources}
          alt="Readiness Pink"
          className="progress-popup-icon"
          width={250}
          height={250}
        />
      </div>

      <div className="progress-chapter-static-content" width="40%">
        <h3>Hey Explorer!</h3>
        <p>
          Once you attempt quizzes on this topic, you&apos;ll be able to review
          your attempts here.
        </p>
      </div>
    </div>
  ) : (
    <>
      <div className="profile-container">
        {showVideoPlayer ? (
          <>
            <div
              className="profile-back-arrow"
              style={{
                position: "relative",
                zIndex: "1",
                margin: "0px",
                top: "20px",
                left: "20px",
              }}
            >
              <span
                style={{ cursor: "pointer" }}
                onClick={() => handleVideos()}
              >
                <Image src={backArrowImg} alt="Back" />
              </span>
            </div>
            <div className="resourceVideoContainer">
              <video
                width="100%"
                height="400"
                src={videoList[current].videoUrl}
                controls
                controlsList="nodownload"
                style={{
                  display: "block",
                  width: "100%",
                  background: "#222",
                  border: "none",
                }}
                title={videoList[current].title}
              ></video>
            </div>

            {/* Video Title */}
            <h2 className="videoTitle">{videoList[current].title}</h2>

            {/* Hidden video for extracting metadata and thumbnail */}
            <video
              ref={hiddenVideoRef}
              src={videoList[current].videoUrl}
              style={{ display: "none" }}
              crossOrigin="anonymous"
            />

            {/* Remaining Videos List */}
            {videoList
              .map((video, idx) => ({ ...video, idx }))
              .filter((video) => video.idx !== current)
              .map((video) => (
                <div
                  key={video.idx}
                  className="videoBoxCard"
                  style={{
                    border:
                      video.idx === current ? "2px solid #2196f3" : "none",
                  }}
                  onClick={() => setCurrent(video.idx)}
                >
                  <Image
                    src={
                      thumbnails[video.idx] ||
                      "/images/studentimg/default-thumb.png"
                    }
                    alt="thumbnail"
                    className="videoBoxImage"
                  />

                  <div className="videoBoxCardcontent" style={{ flex: 1 }}>
                    <p>{video.title}</p>

                    <div
                      className="videoTime"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        marginTop: 4,
                        gap: "5px",
                      }}
                    >
                      <Image
                        src={VideoTime}
                        alt="Time"
                        width={20}
                        height={20}
                      />
                      <span style={{ fontSize: 14, color: "#888" }}>
                        {durations[video.idx] || "--:--"}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
          </>
        ) : (
          <>
            <div className="profile-back-arrow">
              <span onClick={handleGoBack} style={{ cursor: "pointer" }}>
                <Image src={backArrowImg} alt="Back" />
              </span>
              <h2 className="progresstitle" style={{ margin: "0px" }}>
                {topicName}
              </h2>
            </div>

            {/* {resourceData?.data[0]?.is_valid_plan == true && ( */}
            {/* {resourceData?.data[0]?.video_count > 0 &&
              resourceData?.data[0]?.is_valid_plan && ( */}

              {resourceData?.data[0]?.video_count > 0 && (
                <div className="resourcesContainerTopic">
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <Image
                      src={ResourceVideo}
                      alt="icon"
                      width={120}
                      height={100}
                      style={{ marginRight: 5 }}
                    />
                    <div style={{ width: "100%", padding: "20px" }}>
                      <div className="resourceTitle">Videos</div>

                      <div className="resourceDescription">
                        <div className="resourceDescriptionText">
                          <p> Video: {resourceData?.data[0]?.video_count}</p>
                        </div>
                        {/* resourceData?.data[0]?.is_valid_plan  */}
                        {resourceData?.data[0]?.video_count > 0 && (
                          <button
                            className="viewResourceButton"
                            onClick={() => {
                              if (
                                userData?.is_b2c == true &&
                                userData?.is_valid_plan == false
                              ) {
                                // Check if video_urls is empty
                                const videoUrls =
                                  resourceData?.data[0]?.video_urls;
                                if (
                                  Array.isArray(videoUrls) &&
                                  videoUrls.length === 0
                                ) {
                                  if (userData?.subscription_id == null) {
                                    setFreeTrialBtcNew1(true); // Show free trial expired popup
                                  } else {
                                    setIsSubscriptionEndedPopUp(true); // Show subscription ended popup
                                  }
                                  return;
                                }
                              }
                              // Default logic
                              resourceData?.data[0]?.is_valid_plan
                                ? setShowVideoPlayer(true)
                                : setShowUpgradePopup(true);
                            }}
                          >
                            <span>
                              Watch Videos
                              <FiChevronRight
                                style={{ color: "#FF8A00", fontSize: 18 }}
                              />
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {/* )} */}



 {resourceData?.data[0]?.lus?.length > 0 && (
              <div className="resourcesContainerTopic">
                <div style={{ display: "flex", alignItems: "center" }}>
                  <Image
                    src={ResourceFlashcard}
                    alt="icon"
                    width={120}
                    height={100}
                    style={{ marginRight: 5 }}
                  />
                  <div style={{ width: "100%", padding: "20px" }}>
                    <div className="resourceTitle">SnapNotes</div>

                    <div className="resourceDescription">
                      <div className="resourceDescriptionText">
                        <p>
                          {resourceData?.data[0]?.lus?.length} SnapNotes
                        </p>
                      </div>
                      {resourceData?.data[0]?.lus?.length > 0 && (
                        <button
                          className="viewResourceButton"
                          onClick={() => setShowFlashcard(true)}
                        >
                          <span>
                            View Snap Notes
                            <FiChevronRight
                              style={{ color: "#FF8A00", fontSize: 18 }}
                            />
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}




            {resourceData?.data[0]?.review_card?.length > 0 && (
              <div className="resourcesContainerTopic">
                <div style={{ display: "flex", alignItems: "center" }}>
                  <Image
                    src={ResourceReview}
                    alt="icon"
                    width={120}
                    height={100}
                    style={{ marginRight: 5 }}
                  />
                  <div style={{ width: "100%", padding: "20px" }}>
                    <div className="resourceTitle">Review Attempts</div>

                    <div className="resourceDescription">
                      <div className="resourceDescriptionText">
                        <p>
                          Activity: {resourceData?.data[0]?.review_card?.length}
                        </p>
                      </div>
                      {resourceData?.data[0]?.review_card?.length > 0 && (
                        <button
                          className="viewResourceButton"
                          onClick={() => setShowReviewPopup(true)}
                        >
                          <span>
                            Review Attempts
                            <FiChevronRight
                              style={{ color: "#FF8A00", fontSize: 18 }}
                            />
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "50px",
          }}
        >
          <div></div>

          {(resourceData?.data[0]?.having_PE ||
            resourceData?.data[0]?.having_PAA) && (
            <>
              {(() => {
                if (resourceData?.data[0]?.having_PE) {
                  return (
                    <button
                      className="understood-btn"
                      style={{ width: "250px" }}
                      onClick={() =>
                        handleQuestQuiz(
                          topicId,
                          resourceData.data[0].required_gem,
                          resourceData.data[0].reward_awarded,
                          resourceData.data[0].topic_name,
                          schoolId,
                          sectionId,
                          resourceData.data[0].is_topic_submit,
                          resourceData.data[0].is_topic_open,
                          chapterName,
                          subjectName
                        )
                      }
                    >
                      {resourceData?.data[0]?.is_topic_open ? (
                        "Resume Quest"
                      ) : (
                        <span className="quest-button-content">
                          Start Quest (Use {resourceData?.data[0]?.required_gem}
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
    // Demo environment: only check having_PAA
    API_BASE_URL && API_BASE_URL.includes("demo") 
      ? resourceData?.data[0]?.having_PAA
      : // Production environment: check both having_PAA and topic_button_disable
        resourceData?.data[0]?.having_PAA &&
        resourceData?.data[0]?.topic_button_disable == false
  ){
                  return (
                    <button
                      className="btn-rgt"
                      style={{ width: "200px" }}
                      onClick={() => handleBoosterRedirect()}
                    >
                      {/* Boost */}
                      Start Booster
                    </button>
                  );
                }
              })()}
            </>
          )}
        </div>


{/* <SnapNotes
        isOpen={showFlashcard}
        onClose={() => setShowFlashcard(false)}
        rFeedbackData={resourceData?.data[0]?.lus || []}
        setIsloader={setIsloader}
      /> */}

      <SnapNotes
  isOpen={showFlashcard}
  onClose={() => setShowFlashcard(false)}
  rFeedbackData={resourceData?.data[0]?.lus || []}
  // Add these new props:
  revId={topicId}
  sectionId={sectionId}
  setIsLoader={setIsloader}
  review_name={topicName}
  subject_name={subjectName}
  // Props for quest/booster functionality:
  resourceData={resourceData}
  handleQuestQuiz={handleQuestQuiz}
  handleBoosterRedirect={handleBoosterRedirect}
  balanceData={balanceData}
  chapterId={chapterId}
  courseId={courseId}
  schoolId={schoolId}
  chapterName={chapterName}
  userData={userData}
  setFreeTrialBtcNew1={setFreeTrialBtcNew1}
  setIsSubscriptionEndedPopUp={setIsSubscriptionEndedPopUp}

  setShowVideoPlayer={setShowVideoPlayer}
  setShowUpgradePopup={setShowUpgradePopup}
/>

<UnlockVideoPopup
  open={showUpgardePopup}
  onClose={() => setShowUpgradePopup(false)}
  setAcadAllyProPopup={setAcadAllyProPopup}
/>

<AcadallyProPopup
  open={acadAllyProPopup}
  onClose={() => setAcadAllyProPopup(false)}
  setShowPlanPopup={setShowPlanPopup}
/>

<ShowPlanPopupVas
  open={showPlanPopup}
  onClose={() => setShowPlanPopup(false)}
  handleVasPayNow={handleVasPayNow}
  isVasApiLoader={isVasApiLoader}
/>
        {/* First Popup */}
        {/* {showUpgardePopup && (
          <div className="modal-overlay">
            <div className="resources-unlockVideo">
              <div className="popup-header">
                <h2></h2>
                <button
                  className="close-btn"
                  style={{ top: "0px" }}
                  onClick={() => setShowUpgradePopup(false)}
                >
                  <RxCross2 />
                </button>
              </div>

              <div
                className="notassignedpopupimg"
                style={{ marginTop: "70px" }}
              >
                <Image
                  src={UnlockVideo}
                  alt="PlantPopup"
                  className="progress-popup-icon"
                />
              </div>

              <div className="popup-content">
                <h3
                  style={{
                    color: "#5E5E5E",
                    marginBottom: "12px",
                    fontSize: "24px",
                  }}
                >
                  Unlock Video!
                </h3>
                <p>Watch all videos with AcadAlly Pro.</p>
              </div>

              <div className="popup-footer">
                <button className="understood-btn" onClick={()=>{handleReadUrlCall();handleGetAmountByGrade();setShowUpgradePopup(false);setAcadAllyProPopup(true);}}>Upgrade</button>
              </div>
            </div>
          </div>
        )} */}


{/* {acadAllyProPopup && (
        <div className="modal-overlay">
          <div className="b2c-subscription-action">
            <div className="popup-header">
              <h2></h2>
              <button
                className="close-btn"
                style={{ top: "0px" }}
                onClick={() => {setAcadAllyProPopup(false)}}
              >
                <RxCross2 />
              </button>
            </div>
            <Image
              src={UpgradeAcadally}
              alt="PlantPopup"
            />
            <h3 className="upgrade-description">
              Achieving mastery is about to become a lot <span style={{color: "#FF8A00"}}>easier</span> with access to all premium content and features.
            </h3>
            <div className="features-container">
              <h3 className="features-title">With Pro, You Can:</h3>
              <div className="feature-item">
                <Image src={Feature1} alt="Video Icon" width={40} height={40} className="feature-icon" />
                <div className="feature-content">
                  <h4 className="feature-title">Get Unlimited Video Access</h4>
                  <p className="feature-description">


                    <div className="resourceDescriptionText" style={{display:'inline'}}>
  <span
    ref={(el) => (iconRefs.current['videos-tooltip-1'] = el)}
    onClick={(e) => handleTooltipClick('videos-tooltip-1', e)}
    style={{
      cursor: "pointer",
      textDecoration: "underline",
      color: "#949494",
      fontWeight: 700,
      marginRight: "5px",
    }}
  >
    {videoUrlData?.lu_name?.length} bite-sized Videos
  </span>
  
  {activeTooltip === 'videos-tooltip-1' && (
    <div className="locktooltip-container-click">
      <div
        className="locktooltip-click1"
        ref={tooltipRef}
        style={{ top: "15px", left: "0px", position: "absolute", zIndex: 1000 }}
      >
        
         <div className="locktooltip-content-video" >

          {videoUrlData?.lu_name?.map((luName, index) => (
            <div className="locktooltip-row" key={index}>
              <div className="locktooltip-icon">
                <Image src={lockVideoIcon} alt="Video Icon" width={15} height={15} />
              </div>
              <span className="locktooltip-text">
               {luName && luName.length > 60
    ? `${luName.substring(0, 60)}...` 
    : luName}
              </span>
            </div>
          ))}
    
                            </div>
      </div>
    </div>
  )}
</div>
and

<div className="resourceDescriptionText" style={{display:'inline'}}>
  <span
    ref={(el) => (iconRefs.current['videos-tooltip-2'] = el)}
    onClick={(e) => handleTooltipClick('videos-tooltip-2', e)}
    style={{
      cursor: "pointer",
      textDecoration: "underline",
      color: "#949494",
      fontWeight: 700,
      marginLeft: "5px",
    }}
  >
    {videoUrlData?.topic_list?.length} long-form Videos
  </span>
  
  {activeTooltip === 'videos-tooltip-2' && (
    <div className="locktooltip-container-click">
      <div
        className="locktooltip-click2"
        ref={tooltipRef}
        style={{ top: "15px", right: "50px", position: "absolute", zIndex: 1000 }}
      >
        <div className="locktooltip-content-video" >


          {videoUrlData?.topic_list?.map((topicName, index) => (
            <div className="locktooltip-row" key={index}>
              <div className="locktooltip-icon">
                <Image src={lockVideoIcon} alt="Video Icon" width={15} height={15} />
              </div>
              <span className="locktooltip-text">
              {topicName && topicName.length > 60
    ? `${topicName.substring(0, 60)}...` 
    : topicName}
              </span>
            </div>
          )) }
                          
                            </div>
      </div>
    </div>
  )}
</div>

                   

 </p>
                </div>
              </div>
              <div className="feature-item">
                <Image src={Feature2} alt="Clock Icon" width={40} height={40} className="feature-icon" />
                <div className="feature-content">
                  <h4 className="feature-title">Rewatch Anytime</h4>
                  <p className="feature-description">Learn at your pace, revisit when needed</p>
                </div>
              </div>
              <div className="feature-item">
                <Image src={Feature3} alt="Brain Icon" width={40} height={40} className="feature-icon" />
                <div className="feature-content">
                  <h4 className="feature-title">Achieve Stronger Conceptual Clarity</h4>
                  <p className="feature-description">Visual learning that stays with you</p>
                </div>
              </div>
              <div className="feature-item">
                <Image src={Feature4} alt="Calendar Icon" width={40} height={40} className="feature-icon" />
                <div className="feature-content">
                  <h4 className="feature-title">1-Year Validity</h4>
                  <p className="feature-description">Continuous access throughout the school year</p>
                </div>
              </div>
              <p className="terms-text">
                By proceeding, you agree to our <span className="terms-link">
                  <Link style={{ color: "#ff8a00" }}
                                  href={"/login/term?id=1"}
                                  className="policy-link"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  Terms and Conditions
                                </Link>
                  </span>.
              </p>
            </div>

            <div className="popup-footer">
              <button className="understood-btn" onClick={() => {setAcadAllyProPopup(false);setShowPlanPopup(true);}}>
                Buy Now
              </button>
            </div>
          </div>
        </div>
)} */}

{resourceSuccessPopUp && (
        <div className="success-popup-overlay">
          <div className="success-popup" ref={resourcesuccessPopupRef}
           style={{ width: "450px" }}>
            <div className="success-popup-content">
              <Image src={SuccesPopup} alt="Success Icon" width={300} height={120} />
                <h3>Thank you for your Purchase!</h3>
                <p>The Payment receipt has been sent to your Email Id and Mobile Number. </p>
            </div>
          </div>
        </div>
)}
{/* {showPlanPopup && (
<div className="popup-overlay">
      <div className="b2c-subscription-action">
        <div className="popup-header" style={{ justifyContent: "flex-start" }}>
          <h2>Confirm Your Subscription</h2>
          <button className="close-btn" onClick={()=>{setShowPlanPopup(false)}} >
            <RxCross2 />
          </button>
        </div>
        <div className="subscription-content">
            <div className="subscription-card b2byear-card">
                <div className="card-right">
                    <div className="pricing-box" style={{textAlign: "center"}}>
                        <div className="original-price-container">
                            <span className="original-price">₹2,000</span>
                            <Image
                            src={Originalpriceline}
                            alt="strikethrough"
                            width={60}
                            height={8}
                            className="price-strikethrough-img"
                            />
                        </div>
                        <div className="price-current-container" style={{justifyContent: "center"}}>
                            <div className="current-price">₹999</div>
                        </div>
                    </div>
                </div>
                <div className="subscription-card-left">
                    <div className="discount-cloud-container">
                         <div className="cloud-background-with-image">
                            <Image 
                                src={BlueCloud}
                                alt="Cloud Background" 
                                width={60}
                                height={30}
                                className="cloud-background-img"
                            />
                            <div className="discount-content">
                                <div className="discount-percentage">50%</div>
                                <div className="discount-text">Discount</div>
                            </div>
                        </div>
                        <div className="countdown-timer">
                        <div className="timer-box">
                            <div className="timer-number">00</div>
                        </div>
                        <div className="timer-separator">:</div>
                        <div className="timer-box">
                            <div className="timer-number">23</div>
                        </div>
                        <div className="timer-separator">:</div>
                        <div className="timer-box">
                            <div className="timer-number">59</div>
                        </div>
                        <div className="timer-separator">:</div>
                        <div className="timer-box">
                            <div className="timer-number">59</div>
                        </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="order-summary-container">
                <h4 className="order-summary-header">Order Summary</h4>
                <div className="order-summary-content">
                <div className="order-summary-item">
                    <span className="order-item-label">Acadally Pro</span>
                    <span className="order-item-price">Rs. 2,000</span>
                </div>
                <div className="order-summary-item">
                    <span className="order-item-label">Limited Time Discount</span>
                    <span className="order-item-price order-item-discount">-Rs. 1,001</span>
                </div>
                <div className="order-summary-item">
                    <span className="order-total-label">Total</span>
                    <span className="order-total-price">Rs. 999</span>
                </div>
                </div>
            </div>

        </div>
        <div className="popup-footer">
          <button className="understood-btn" >Pay Now</button>
        </div>
      </div>
    </div>

)} */}

{/* {showPlanPopup && (
  <div className="popup-overlay">
    <div className="b2c-subscription-action">
      <div className="popup-header" style={{ justifyContent: "flex-start" }}>
        <h2>Confirm Your Subscription</h2>
        <button className="close-btn" onClick={() => setShowPlanPopup(false)}>
          <RxCross2 />
        </button>
      </div>
      <div className="subscription-content">
        <div className="subscription-card b2byear-card">
           <div>
            <p className="cardyear" style={{ 
  fontWeight: 800, 
  marginBottom: '10px', 
  fontSize: '16px' 
}}>1 Year Plan</p>
          
          <div className="card-right">
            <div className="pricing-box" style={{ textAlign: "center" }}>
              <div className="original-price-container">
                <span className="original-price">
                  ₹{amountGrade?.data?.total_amount ?? 2000}
                </span>
                <Image
                  src={Originalpriceline}
                  alt="strikethrough"
                  width={60}
                  height={8}
                  className="price-strikethrough-img"
                />
              </div>
              <div className="price-current-container" style={{ justifyContent: "center" }}>
                <div className="current-price">
                  ₹{amountGrade?.data?.final_amount ?? 999}
                </div>
              </div>
            </div>
          </div>
          </div>
          <div className="subscription-card-left">
            <div className="discount-cloud-container">
              <div className="cloud-background-with-image">
                <Image
                  src={BlueCloud}
                  alt="Cloud Background"
                  width={60}
                  height={30}
                  className="cloud-background-img"
                />
                <div className="discount-content">
                  <div className="discount-percentage">
                    {amountGrade?.data?.discount_percent ?? 50}%
                  </div>
                  <div className="discount-text">Discount</div>
                </div>
              </div>
              <div className="countdown-timer">
                  <div className="timer-box">
                    <div className="timer-number">{timer.hours}</div>
                  </div>
                  <div className="timer-separator">:</div>
                  <div className="timer-box">
                    <div className="timer-number">{timer.minutes}</div>
                  </div>
                  <div className="timer-separator">:</div>
                  <div className="timer-box">
                    <div className="timer-number">{timer.seconds}</div>
                  </div>
                </div>
            </div>
          </div>
        </div>

        <div className="order-summary-container">
          <h4 className="order-summary-header">Order Summary</h4>
          <div className="order-summary-content">
            <div className="order-summary-item">
              <span className="order-item-label">Acadally Pro</span>
              <span className="order-item-price">
                Rs. {amountGrade?.data?.total_amount ?? 2000}
              </span>
            </div>
            <div className="order-summary-item">
              <span className="order-item-label">Limited Time Discount</span>
              <span className="order-item-price order-item-discount">
                -Rs. {amountGrade?.data?.discount_amount ?? 1001}
              </span>
            </div>
            <div className="order-summary-item">
              <span className="order-total-label">Total</span>
              <span className="order-total-price">
                Rs. {amountGrade?.data?.final_amount ?? 999}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="popup-footer">
        <button className="understood-btn" onClick={handleVasPayNow}
    disabled={isVasApiLoader}>Pay Now</button>
      </div>
    </div>
  </div>
)} */}

        {showAttemptPopup && (
          <div className="popup-overlay">
            <div
              className="quiz-popup-box"
              style={{ maxWidth: "350px" }}
              ref={attemptPopupRef}
            >
              <h3>Hey Explorer!</h3>
              <p>
                Now that you’ve prepared this topic, do you want to attempt its
                quest?
              </p>

              <div className="quiz-popup-btn">
                <button
                  onClick={() => {
                    setShowVideoPlayer(false);
                    setShowAttemptPopup(false);
                  }}
                  className="cancel-btn"
                >
                  Later
                </button>
                <button
                  onClick={() =>
                    handleQuestQuiz(
                      topicId,
                      resourceData.data[0].required_gem,
                      resourceData.data[0].reward_awarded,
                      resourceData.data[0].topic_name,
                      schoolId,
                      sectionId,
                      resourceData.data[0].is_topic_submit,
                      resourceData.data[0].is_topic_open,
                      chapterName,
                      subjectName
                    )
                  }
                  className="yes-btn"
                >
                  Attempt
                </button>
              </div>
            </div>
          </div>
        )}

        {oopspopShow && (
          <div className="popup-overlay">
            <div className="popup-box oops-popup" ref={oopsPopupRef}>
              <div className="dfa">
                <Image
                  src={Oops}
                  alt="Icon"
                  className="background-icon"
                  style={{ marginLeft: "10%" }}
                />
              </div>
              <div className="popup-content">
                <h3 style={{ color: "#5E5E5E", marginBottom: "12px" }}>
                  You need 1 gems to attempt this quiz. Buy them using discovery
                  coins.
                </h3>
              </div>
              <div className="popup-footer">
                <button
                  onClick={() => {
                    handleBuyGem();
                    setOopspopShow(false);
                    setCallBuyHome(true);
                  }}
                  className="understood-btn"
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Second Popup */}
        {showBoosterPopup && (
          <div className="popup-overlay">
            <div
              className="quiz-popup-box"
              style={{ maxWidth: "350px" }}
              ref={boosterPopupRef}
            >
              <h3>Hey Explorer!</h3>
              <p>
                Now that you’ve prepared this topic, do you want to attempt its
                booster?
              </p>
              {/* handleResourceNavigation() */}
              <div className="quiz-popup-btn">
                <button
                  onClick={() => {
                    setShowVideoPlayer(false);
                    setShowBoosterPopup(false);
                  }}
                  className="btn-lft"
                >
                  Later
                </button>
                <button
                  onClick={() => handleBoosterRedirect()}
                  className="btn-rgt"
                >
                  Boost
                </button>
              </div>
            </div>
          </div>
        )}

        {showreviewPopup && (
          <div className="popup-overlay">
            <div className="popup-box" style={{ maxWidth: "450px" }}>
              <div
                className="popup-header"
                style={{ justifyContent: "space-between" }}
                ref={reviewPopupRef}
              >
                <h2>{topicName}</h2>
                <button
                  className="close-btn"
                  style={{ position: "relative" }}
                  onClick={() => setShowReviewPopup(false)}
                >
                  <RxCross2 />
                </button>
              </div>
              <div>
                {resourceData?.data[0]?.review_card?.map((review, index) => (
                  <div
                    className="reviewPopupQuizList"
                    key={`${review.test_type}-${index}`}
                  >
                    <div className="reviewPopupQuizListContent-box">
                      <div className="cardimg">
                        <Image
                          src={reviewCardIcons[review.test_type]}
                          alt={`${review.test_type} Icon`}
                          width={30}
                          height={30}
                          className="responsive-img1"
                        />
                      </div>
                      <div className="reviewPopupQuizListContent">
                        <p>
                          {review.test_type == "PE"
                            ? "Quest"
                            : review.test_type == "PAA"
                            ? "Booster"
                            : review.test_type == "CLT"
                            ? "Milestone"
                            : ""}
                        </p>
                        <span>{formatTimestamp(review.timestamp)}</span>
                      </div>
                    </div>
                    <button
                      className="next-btn"
                      style={{ padding: "7px", width: "100px" }}
                      onClick={() =>
                        handleReviewClick(review.test_type, review.timestamp)
                      }
                    >
                      Review
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {reviewPopClaimShow && (
          <div className="modal-overlay">
            <div className="std-modal-content">
              <div className="modal-body">
                <h2>Congratulations!</h2>
                <Image src={popupImg} alt="Badge Popup" className="popup-img" />
                <h3 className="modal-badge-title">
                  <span>
                    <Image
                      src={Coin}
                      alt="Discovery Coins"
                      width={25}
                      height={25}
                    />
                    +{localStorage.getItem("review")}
                  </span>
                </h3>
                <p className="modal-badge-description">
                  You have earned {localStorage.getItem("review")} discovery
                  coins for reviewing your attempt.
                </p>
                <button className="claim-btn" onClick={handleCloseClaimShow}>
                  Claim
                </button>
              </div>
            </div>
          </div>
        )}

        {isSubscriptionsPopup && (
          <SubscriptionPopup
            open={isSubscriptionsPopup}
            onClose={() => setIsSubscriptionsPopup(false)}
            plansData={isSubscriptionsData.data}
            selectedPlan={selectedPlan}
            onSelectPlan={handlePlanSelect}
            // onPayNow={handlePayNow}
            // onPayNow={() => handlePayNow(selectedPlan, userData)}
            onPayNow={(appliedCoupon) => handlePayNow(selectedPlan, userData, appliedCoupon)}
          />
        )}
        {freeTrialBtcNew1 && (
          <div className="modal-overlay">
            <div className="b2c-modalPopup">
              <div className="popup-header">
                <h2></h2>
                <button
                  className="close-btn"
                  style={{ top: "0px" }}
                  onClick={() => {setFreeTrialBtcNew1(false);setIsloader(false);}}
                >
                  <RxCross2 />
                </button>
              </div>
              <Image
                src={FreetrialOFF}
                alt="PlantPopup"
                style={{ marginTop: "30px" }}
              />
              <div className="popup-content">
                <h3
                  style={{
                    color: "#5E5E5E",
                    marginBottom: "12px",
                    fontSize: "21px",
                    width: "95%",
                    margin: "0 auto",
                  }}
                >
                  Your free trial has expired!
                </h3>
                <p style={{ margin: "10px 0px" }}>
                  Subscribe to continue using AcadAlly.
                </p>
              </div>
              <div className="popup-footer">
                <button
                  className="understood-btn"
                  onClick={() => {
                    // Find highest plan (assume yearly > half_yearly > quarterly)
                    const plans =
                      isSubscriptionsData?.data?.available_plans || [];
                    let highestPlan = "yearly";
                    if (plans.length) {
                      const order = { yearly: 3, half_yearly: 2, quarterly: 1 };
                      highestPlan =
                        plans
                          .slice()
                          .sort(
                            (a, b) =>
                              (order[b.name] || 0) - (order[a.name] || 0)
                          )[0]?.name || "yearly";
                    }
                    setSelectedPlan(highestPlan);
                    setIsSubscriptionsPopup(true);
                    setFreeTrialBtcNew1(false);
                    setIsloader(false);
                  }}
                  
                >
                  Subscribe Now
                </button>
              </div>
            </div>
          </div>
        )}

        {subscribeSuccessfulPopup && planData && (
          <SubscriptionSuccessPopup
            open={subscribeSuccessfulPopup}
            onClose={() => setSubscribeSuccessfulPopup(false)}
            plan={planData} // pass the plan object for the bought plan
            type="buy"
          />
        )}

        {isSubscriptionEndedPopUp && (
          <div className="modal-overlay">
            <div className="b2c-modalPopup">
              <div className="popup-header">
                <h2></h2>
                <button
                  className="close-btn"
                  style={{ top: "0px" }}
                  onClick={() => {
                    setIsSubscriptionEndedPopUp(false);
                  }}
                >
                  <RxCross2 />
                </button>
              </div>
              <Image
                src={SubscriptionEnded}
                alt="PlantPopup"
                style={{ marginTop: "30px" }}
              />
              <div className="popup-content">
                <h3
                  style={{
                    color: "#5E5E5E",
                    marginBottom: "12px",
                    fontSize: "21px",
                    width: "95%",
                    margin: "0 auto",
                  }}
                >
                  Your subscription has ended!
                </h3>
                <p style={{ margin: "10px 0px" }}>
                  Subscribe to continue using AcadAlly.
                </p>
              </div>
              <div className="popup-footer">
                <button
                  className="understood-btn"
                  onClick={() => {
                    // Find highest plan (assume yearly > half_yearly > quarterly)
                    const plans =
                      isSubscriptionsData?.data?.available_plans || [];
                    let highestPlan = "yearly";
                    if (plans.length) {
                      const order = { yearly: 3, half_yearly: 2, quarterly: 1 };
                      highestPlan =
                        plans
                          .slice()
                          .sort(
                            (a, b) =>
                              (order[b.name] || 0) - (order[a.name] || 0)
                          )[0]?.name || "yearly";
                    }
                    setSelectedPlan(highestPlan);
                    setIsSubscriptionsPopup(true);
                    setIsSubscriptionEndedPopUp(false);
                  }}
                >
                  Subscribe Now
                </button>
              </div>
            </div>
          </div>
        )}

        {showErrorPopup && (
          <ErrorPopup
            message={errorMessage}
            onClose={() => setShowErrorPopup(false)}
            onReportIssue={handleReportIssue}
            loading={isLoaderApi}
          />
        )}

        {showDownloadPopup && (
          <div className="popup-overlay">
            {/* Left Arrow */}
            <button onClick={handlePrevDownload} className="flashCardLeftBtn">
              <FiChevronLeft />
            </button>

            <div
              className={`flashcard-popup-box  flashcard-animate ${
                cardAnimation || "active"
              }`}
            >
              <div
                className="popup-header"
                style={{ justifyContent: "space-between" }}
              >
                <div className="popup-header-left">
                  <h3
                    style={{
                      color: "#FF8A00",
                      textAlign: "center",
                      marginBottom: 12,
                    }}
                  >
                    {downloadCards[currentDownloadIndex].title}
                  </h3>
                </div>

                <button
                  className="close-btn"
                  onClick={() => setShowDownloadPopup(false)}
                  style={{ position: "relative" }}
                >
                  <RxCross2 />
                </button>
              </div>

              <div style={{ flex: 1, width: "100%" }}>
                <p style={{ textAlign: "center", marginBottom: 24 }}>
                  {downloadCards[currentDownloadIndex].description}
                </p>
                {/* Place your image or other content here if needed */}
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <Image
                    src={downloadCards[currentDownloadIndex].image}
                    alt="Download"
                    width={180}
                    height={180}
                    style={{ objectFit: "contain", borderRadius: 12 }}
                  />
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  width: "100%",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginTop: "auto", // This pushes it to the bottom
                  paddingBottom: 10,
                }}
              >
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    gap: "10px",
                  }}
                >
                  <div>
                    {downloadCards.map((_, idx) => (
                      <span
                        key={idx}
                        style={{
                          display: "inline-block",
                          width: idx === currentDownloadIndex ? 20 : 8,
                          height: 8,
                          borderRadius: 8,
                          background:
                            idx === currentDownloadIndex ? "#FF8A00" : "#ccc",
                          margin: "0 3px 0px 0",
                          transition: "width 0.2s",
                        }}
                      />
                    ))}
                  </div>

                  <span
                    className={`bookmark-icon ${isBookmarked ? "active" : ""}`}
                    onClick={() => setIsBookmarked((prev) => !prev)}
                  >
                    {isBookmarked ? (
                      <BsBookmarkFill color="#FF8A00" />
                    ) : (
                      <BsBookmark color="#FF8A00" />
                    )}
                  </span>
                </div>
                <div
                  style={{
                    flex: 2,
                    display: "flex",
                    justifyContent: "flex-end",
                    alignItems: "center",
                  }}
                >
                  <button className="btn-lft" style={{ width: "160px" }}>
                    Attempt Quest
                  </button>
                </div>
              </div>
            </div>

            <button onClick={handleNextDownload} className="flashCardRightBtn">
              <FiChevronRight />
            </button>
          </div>
        )}
        {isLoader || isApiLoader || isVasApiLoader ? <Loader /> : ""}
      </div>
    </>
  );
};

export default ResourceList;
