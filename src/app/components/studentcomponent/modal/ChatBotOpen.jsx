import React from 'react';
import Image from 'next/image';
import Chatboticon from '../../../../../public/images/studentimg/chatbot_icon.svg'; // Adjust path as needed

const ChatBotOpen = ({ 
  aiOpen = false, 
  onClick, 
  disabled = false,
  ariaLabel = "Open AI assistant",
  title = "Ask AcadAlly AI",
  icon = Chatboticon,
  iconWidth = 40,
  iconHeight = 40,
  iconAlt = "Chatbot Icon",
  className = "",
  style = {}
}) => {
  return (
    <div className={`ai-widget ${aiOpen ? "open" : ""} ${className}`} style={style}>
      <button
        className="ai-fab"
        onClick={onClick}
        disabled={disabled}
        aria-label={ariaLabel}
        title={title}
      >
        <Image 
          src={icon} 
          alt={iconAlt} 
          width={iconWidth} 
          height={iconHeight} 
        />
      </button>
    </div>
  );
};

export default ChatBotOpen;