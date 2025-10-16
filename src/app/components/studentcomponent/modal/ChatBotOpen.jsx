import React, { useState } from "react";
import Image from "next/image";
import Chatboticon from "../../../../../public/images/studentimg/chatbot_icon.svg";
import Aireviewedit from "../../../../../public/images/studentimg/aireviewedit.svg";
import Aireviewquestion from "../../../../../public/images/studentimg/aireviewquestion.svg";


const ChatBotOpen = ({
  aiOpen = false,
  onClick,
  disabled = false,
  ariaLabel = "Open AI assistant",
  title = "Ask AcadAlly AI",
  icon = Chatboticon,
  iconWidth = 50,
  iconHeight = 50,
  iconAlt = "Chatbot Icon",
  className = "",
  style = {},
  // New props for the buttons
  showActionButtons = false,
  onAttemptSimilar,
  onLearnWithAlly,
  attemptButtonText = "Attempt similar question",
  learnButtonText = "Learn with Ally",
  buttonsDisabled = false,
  chatIconUrl
}) => {
  const [showButtons, setShowButtons] = useState(false);


  
  // Add debug logging to see when and why component re-renders
  console.log("ChatBotOpen render - chatIconUrl:", chatIconUrl);
  console.log("ChatBotOpen render - aiOpen:", aiOpen);
  console.log("ChatBotOpen render - timestamp:", Date.now());


  
  const handleFabClick = () => {
    if (showActionButtons) {
      // If showActionButtons is true, toggle the action buttons
      setShowButtons(!showButtons);
    } else {
      // If showActionButtons is false, work like original FAB
      onClick && onClick();
    }
  };

  const handleAttemptSimilar = () => {
    onAttemptSimilar && onAttemptSimilar();
    setShowButtons(false); // Hide buttons after selection
  };

  const handleLearnWithAlly = () => {
    onLearnWithAlly && onLearnWithAlly();
    setShowButtons(false); // Hide buttons after selection
  };
console.log("ChatBotOpen render - chatIconUrl:", chatIconUrl);
  return (
    <>
      {/* Action Buttons - Only show when showActionButtons=true AND showButtons=true */}
      {showActionButtons && showButtons && (
        <div
          className="review-chatbot-action-buttons"
        >
          <button
            className="review-chatbot-action-btn"
            onClick={()=>{handleAttemptSimilar()}}
            disabled={buttonsDisabled}
          >
            <Image
              src={Aireviewquestion}
              alt={Aireviewquestion}
              width={16}
              height={16}
            />
            {attemptButtonText}
          </button>
          <button
            className="review-chatbot-action-btn"
            onClick={()=>{handleLearnWithAlly()}}
            disabled={buttonsDisabled}
          >
            <Image
              src={Aireviewedit}
              alt={Aireviewedit}
              width={16}
              height={16}
            />
            {learnButtonText}
          </button>
        </div>
      )}

      {!showActionButtons && (
        <div className="ally-tutor-banner">
          <button
            className="ally-tutor-btn animated-pulse"
          >
            <span className="typing-text">Ally, your AI tutor</span>
          </button>
        </div>
      )}



      {/* Main FAB Widget */}
      <div
        className={`ai-widget ${aiOpen ? "open" : ""} ${className}`}
        // style={{bottom:'95px'}}
      >
        <button
          className="ai-fab"
          onClick={()=>{handleFabClick()}}
          disabled={disabled}
          aria-label={ariaLabel}
          title={title}
          style={{
            transform:
              showActionButtons && showButtons
                ? "rotate(45deg)"
                : "rotate(0deg)",
            transition: "transform 0.3s ease",
          }}
        >
          <Image
            // src={chatIconUrl?.icon_url || Chatboticon}
            src={chatIconUrl?.icon_url ? chatIconUrl.icon_url : icon}
            alt={iconAlt}
            width={iconWidth}
              height={iconHeight}
          />
        </button>
      </div>

      {/* Overlay to close buttons when clicking outside - Only when buttons are shown */}
      {showActionButtons && showButtons && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 995,
            backgroundColor: "transparent",
          }}
          onClick={() => {setShowButtons(false)}}
        />
      )}
    </>
  );
};

export default ChatBotOpen;
