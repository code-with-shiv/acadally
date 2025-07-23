import React, { useState } from "react";
import Image from "next/image";
import Prepare1 from "../../../../public/images/studentimg/prepare1.svg";
import Prepare2 from "../../../../public/images/studentimg/prepare2.svg";
import FlashcardLI from "../../../../public/images/studentimg/flashcardLI.svg";
import StdVideo from "../../../../public/images/studentimg/stdVideo.svg";


import { useRouter } from "next/navigation";
import axiosInstance from "../../auth";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa6";

import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { FaBookmark, FaRegBookmark } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";

const Prepare = () =>  {
  const router = useRouter();
  const [showFlashcard, setShowFlashcard] = useState(false);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [bookmarkedCards, setBookmarkedCards] = useState(new Set());
  const [viewedCards, setViewedCards] = useState(new Set());
  const [animationClass, setAnimationClass] = useState('');

  // Sample flashcard data
  const flashcards = [
    {
      id: 1,
      title: "Commutative Property of Addition of Integers (LU name)",
      points: [
        "Constant polynomials have the form p(x) = c, where c is a constant.",
        "Examples of constant polynomials are 2, - 5, 7, etc. The degree of a non-zero constant polynomial is zero, as c can be written as c×∧0.",
        "The constant polynomial 0 is called the zero polynomial, while 5 is a constant polynomial, x is not a constant polynomial."
      ],
      example: {
        title: "Example",
        text: "Corem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis."
      }
    },
    {
      id: 2,
      title: "Linear Polynomials",
      points: [
        "Linear polynomials have the form p(x) = ax + b, where a ≠ 0.",
        "The graph of a linear polynomial is always a straight line.",
        "Examples include 2x + 3, -5x + 1, etc."
      ],
      example: {
        title: "Example",
        text: "The polynomial 3x + 7 is a linear polynomial with degree 1."
      }
    },
    {
      id: 3,
      title: "Quadratic Polynomials",
      points: [
        "Quadratic polynomials have the form p(x) = ax² + bx + c, where a ≠ 0.",
        "The graph of a quadratic polynomial is always a parabola.",
        "Examples include x² + 2x + 1, -3x² + 5x - 2, etc.",
        "The discriminant b² - 4ac determines the nature of roots.",
        "The graph of a quadratic polynomial is always a parabola.",
        "Examples include x² + 2x + 1, -3x² + 5x - 2, etc.",
        "The discriminant b² - 4ac determines the nature of roots."
      ],
      example: {
        title: "Example",
        text: "The polynomial x² - 4x + 4 is a quadratic polynomial that can be factored as (x-2)²."
      }
    }
  ];

  const openFlashcard = (cardType) => {
    setShowFlashcard(true);
    setCurrentCardIndex(0);
    setViewedCards(new Set([0])); // Mark first card as viewed
  };

  const closeFlashcard = () => {
    setShowFlashcard(false);
    setCurrentCardIndex(0);
  };


const nextCard = () => {
  if (currentCardIndex < flashcards.length - 1) {
    setAnimationClass('slide-left');
    setTimeout(() => {
      const newIndex = currentCardIndex + 1;
      setCurrentCardIndex(newIndex);
      setViewedCards(prev => new Set([...prev, newIndex]));
      setAnimationClass('slide-in-right');
      setTimeout(() => setAnimationClass(''), 400);
    }, 200);
  }
};

const prevCard = () => {
  if (currentCardIndex > 0) {
    setAnimationClass('slide-right');
    setTimeout(() => {
      setCurrentCardIndex(currentCardIndex - 1);
      setAnimationClass('slide-in-left');
      setTimeout(() => setAnimationClass(''), 400);
    }, 200);
  }
};


  const toggleBookmark = (cardId) => {
    setBookmarkedCards(prev => {
      const newBookmarks = new Set(prev);
      if (newBookmarks.has(cardId)) {
        newBookmarks.delete(cardId);
      } else {
        newBookmarks.add(cardId);
      }
      return newBookmarks;
    });
  };

    const currentCard = flashcards[currentCardIndex];
    // Change this line to base progress on current position instead of viewed cards
    const progressPercentage = ((currentCardIndex + 1) / flashcards.length) * 100;

  return (
    <div className="raiseAticket">
      <h2 className="progresstitle">Prepare</h2>
      
        
        <div className="prepare-cards-container">
            <div className="prepare-card" onClick={() => openFlashcard('revision')}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <Image 
                    src={Prepare1}
                    alt="Revision Zone" 
                    width={100} 
                    height={100}
                    />
                    <div className="prepare-card-content">
                        <h3 className="prepare-card-title">Revision Zone</h3>
                        <p className="prepare-card-description">
                        Revise and test yourself on multiple chapters together.
                        </p>
                    </div>
                </div>
                <FaChevronRight style={{ color: '#3EA8FF'}} />
            </div>

            <div className="prepare-card" onClick={() => openFlashcard('olympiad')}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <Image 
                    src={Prepare2} 
                    alt="Olympiad Zone" 
                    width={100} 
                    height={100}
                    />
                
                    <div className="prepare-card-content">
                        <h3 className="prepare-card-title">Olympiad Zone</h3>
                        <p className="prepare-card-description">
                        Prepare for Olympiads with focused, expert-level practice.
                        </p>
                    </div>
                </div>
                <FaChevronRight style={{ color: '#FF8A00'}} />
            </div>
          </div>

          {/* Flashcard Modal */}
          {showFlashcard && (
            <div className="flashcard-overlay">
              <div className="flashcard-stack">
                {/* Background cards for stacking effect */}
                <div className="flashcard-background-2"></div>
                <div className="flashcard-background-1"></div>
                
                {/* Main flashcard */}
                <div className={`flashcard-container ${animationClass}`}>
                    <div className="popup-header" style={{justifyContent: "space-between", alignItems: "center"}}>
                        <h2>{currentCard.title}</h2>
                        <button
                            className="close-btn"
                            onClick={closeFlashcard}
                            style={{position:"relative"}}
                        >
                        <RxCross2 />
                        </button>
                    </div>





                    <div className="flashcard-counter-bookmark">
                        <div className="flashcard-counter">
                            <span style={{ color: '#8AB424' }}>{currentCardIndex + 1} </span> of {flashcards.length}
                        </div>
                        <div className="flashcard-progress-bar">
                            <div 
                            className="flashcard-progress-fill" 
                            style={{ width: `${progressPercentage}%` }}
                            ></div>
                        </div>
                        <button 
                            className="flashcard-bookmark"
                            onClick={() => toggleBookmark(currentCard.id)}
                        >
                            {bookmarkedCards.has(currentCard.id) ? 
                                <FaBookmark className="bookmarked" /> : 
                                <FaRegBookmark />
                            }
                        </button>
                    </div>

                  {/* Content */}
                  <div className="flashcard-content">
                    <ul className="flashcard-points">
                      {currentCard.points.map((point, index) => (
                        <li key={index} className="flashcard-point">
                            <Image 
                                src={FlashcardLI} 
                                alt="Olympiad Zone" 
                                width={15} 
                                height={15}
                            />
                          <span className="flashcard-point-text">{point}</span>
                        </li>
                      ))}
                    </ul>

                    {currentCard.example && (
                      <div className="flashcard-example">
                        <div className="flashcard-example-title">
                            <span>{currentCard.example.title}</span>

                            <button className="flashcard-example-video-btn">
                                <Image
                                    src={StdVideo}
                                    alt="Watch Video"
                                    width={25}
                                    height={25}
                                />
                                Watch Video
                            </button>
                            </div>
                        <div className="flashcard-example-text">{currentCard.example.text}</div>
                      </div>
                    )}
                  </div>





                  {/* Controls */}
                  <div className="flashcard-controls">
                    <button 
                      className="flashcard-nav-btn prev" 
                      onClick={prevCard}
                      disabled={currentCardIndex === 0}
                    >
                      <FiArrowLeft />
                    </button>


                    {/* <button  className="btn-rgt" style={{ width: "75%" }}>
                      Start Quest
                    </button> */}

                    <button className="claim-btn" style={{ width: "75%" }}>
                      Claim Reward
                    </button>

                    <button 
                      className="flashcard-nav-btn next" 
                      onClick={nextCard}
                      disabled={currentCardIndex === flashcards.length - 1}
                    >
                      <FiArrowRight />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}



    </div>
  );
};

export default Prepare;
