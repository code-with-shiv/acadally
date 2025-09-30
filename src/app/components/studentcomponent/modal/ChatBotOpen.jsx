// import React from 'react';
// import Image from 'next/image';
// import Chatboticon from '../../../../../public/images/studentimg/chatbot_icon.svg'; // Adjust path as needed

// const ChatBotOpen = ({ 
//   aiOpen = false, 
//   onClick, 
//   disabled = false,
//   ariaLabel = "Open AI assistant",
//   title = "Ask AcadAlly AI",
//   icon = Chatboticon,
//   iconWidth = 40,
//   iconHeight = 40,
//   iconAlt = "Chatbot Icon",
//   className = "",
//   style = {}
// }) => {
//   return (

//     <div className={`ai-widget ${aiOpen ? "open" : ""} ${className}`} style={style}>
//       <button
//         className="ai-fab"
//         onClick={onClick}
//         disabled={disabled}
//         aria-label={ariaLabel}
//         title={title}
//       >
//         <Image 
//           src={icon} 
//           alt={iconAlt} 
//           width={iconWidth} 
//           height={iconHeight} 
//         />
//       </button>
//     </div>
//   );
// };

// export default ChatBotOpen;


// import React from 'react';
// import Image from 'next/image';
// import Chatboticon from '../../../../../public/images/studentimg/chatbot_icon.svg'; // Adjust path as needed

// const ChatBotOpen = ({ 
//   aiOpen = false, 
//   onClick, 
//   disabled = false,
//   ariaLabel = "Open AI assistant",
//   title = "Ask AcadAlly AI",
//   icon = Chatboticon,
//   iconWidth = 40,
//   iconHeight = 40,
//   iconAlt = "Chatbot Icon",
//   className = "",
//   style = {},
//   // New props for the buttons
//   showActionButtons = false,
//   onAttemptSimilar,
//   onLearnWithAlly,
//   attemptButtonText = "Attempt similar question",
//   learnButtonText = "Learn with Ally",
//   buttonsDisabled = false
// }) => {
//   return (
//     <>
      
//       {showActionButtons && (
//         <div className="chatbot-action-buttons" style={{
//           position: 'fixed',
//           bottom: '120px', // Position above the ChatBot widget
//           right: '20px',
//           display: 'flex',
//           flexDirection: 'column',
//           gap: '10px',
//           zIndex: 1000
//         }}>
//           <button
//             className="chatbot-action-btn attempt-btn"
//             onClick={onAttemptSimilar}
//             disabled={buttonsDisabled}
//             style={{
//               padding: '12px 16px',
//               backgroundColor: '#FF8A00',
//               color: 'white',
//               border: 'none',
//               borderRadius: '25px',
//               fontSize: '14px',
//               fontWeight: '500',
//               cursor: buttonsDisabled ? 'not-allowed' : 'pointer',
//               boxShadow: '0 4px 12px rgba(255, 138, 0, 0.3)',
//               transition: 'all 0.3s ease',
//               minWidth: '200px',
//               textAlign: 'center',
//               opacity: buttonsDisabled ? 0.6 : 1
//             }}
//             onMouseEnter={(e) => {
//               if (!buttonsDisabled) {
//                 e.target.style.backgroundColor = '#E07A00';
//                 e.target.style.transform = 'translateY(-2px)';
//               }
//             }}
//             onMouseLeave={(e) => {
//               if (!buttonsDisabled) {
//                 e.target.style.backgroundColor = '#FF8A00';
//                 e.target.style.transform = 'translateY(0px)';
//               }
//             }}
//           >
//             {attemptButtonText}
//           </button>
          
//           <button
//             className="chatbot-action-btn learn-btn"
//             onClick={onLearnWithAlly}
//             disabled={buttonsDisabled}
//             style={{
//               padding: '12px 16px',
//               backgroundColor: '#4CAF50',
//               color: 'white',
//               border: 'none',
//               borderRadius: '25px',
//               fontSize: '14px',
//               fontWeight: '500',
//               cursor: buttonsDisabled ? 'not-allowed' : 'pointer',
//               boxShadow: '0 4px 12px rgba(76, 175, 80, 0.3)',
//               transition: 'all 0.3s ease',
//               minWidth: '200px',
//               textAlign: 'center',
//               opacity: buttonsDisabled ? 0.6 : 1
//             }}
//             onMouseEnter={(e) => {
//               if (!buttonsDisabled) {
//                 e.target.style.backgroundColor = '#45a049';
//                 e.target.style.transform = 'translateY(-2px)';
//               }
//             }}
//             onMouseLeave={(e) => {
//               if (!buttonsDisabled) {
//                 e.target.style.backgroundColor = '#4CAF50';
//                 e.target.style.transform = 'translateY(0px)';
//               }
//             }}
//           >
//             {learnButtonText}
//           </button>
//         </div>
//       )}

      
//       <div className={`ai-widget ${aiOpen ? "open" : ""} ${className}`} style={style}>
//         <button
//           className="ai-fab"
//           onClick={onClick}
//           disabled={disabled}
//           aria-label={ariaLabel}
//           title={title}
//         >
//           <Image 
//             src={icon} 
//             alt={iconAlt} 
//             width={iconWidth} 
//             height={iconHeight} 
//           />
//         </button>
//       </div>
//     </>
//   );
// };

// export default ChatBotOpen;



import React, { useState } from 'react';
import Image from 'next/image';
import Chatboticon from '../../../../../public/images/studentimg/chatbot_icon.svg';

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
  style = {},
  // New props for the buttons
  showActionButtons = false,
  onAttemptSimilar,
  onLearnWithAlly,
  attemptButtonText = "Attempt similar question",
  learnButtonText = "Learn with Ally",
  buttonsDisabled = false
}) => {
  const [showButtons, setShowButtons] = useState(false);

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

  return (
    <>
      {/* Action Buttons - Only show when showActionButtons=true AND showButtons=true */}
      {showActionButtons && showButtons && (
        <div className="chatbot-action-buttons" style={{
          position: 'fixed',
          bottom: '120px',
          right: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          zIndex: 1000,
          animation: 'slideUp 0.3s ease-out'
        }}>
          <button
            className="chatbot-action-btn attempt-btn"
            onClick={handleAttemptSimilar}
            disabled={buttonsDisabled}
            style={{
              padding: '12px 16px',
              backgroundColor: '#FF8A00',
              color: 'white',
              border: 'none',
              borderRadius: '25px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: buttonsDisabled ? 'not-allowed' : 'pointer',
              boxShadow: '0 4px 12px rgba(255, 138, 0, 0.3)',
              transition: 'all 0.3s ease',
              minWidth: '200px',
              textAlign: 'center',
              opacity: buttonsDisabled ? 0.6 : 1
            }}
            onMouseEnter={(e) => {
              if (!buttonsDisabled) {
                e.target.style.backgroundColor = '#E07A00';
                e.target.style.transform = 'translateY(-2px)';
              }
            }}
            onMouseLeave={(e) => {
              if (!buttonsDisabled) {
                e.target.style.backgroundColor = '#FF8A00';
                e.target.style.transform = 'translateY(0px)';
              }
            }}
          >
            {attemptButtonText}
          </button>
          
          <button
            className="chatbot-action-btn learn-btn"
            onClick={handleLearnWithAlly}
            disabled={buttonsDisabled}
            style={{
              padding: '12px 16px',
              backgroundColor: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '25px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: buttonsDisabled ? 'not-allowed' : 'pointer',
              boxShadow: '0 4px 12px rgba(76, 175, 80, 0.3)',
              transition: 'all 0.3s ease',
              minWidth: '200px',
              textAlign: 'center',
              opacity: buttonsDisabled ? 0.6 : 1
            }}
            onMouseEnter={(e) => {
              if (!buttonsDisabled) {
                e.target.style.backgroundColor = '#45a049';
                e.target.style.transform = 'translateY(-2px)';
              }
            }}
            onMouseLeave={(e) => {
              if (!buttonsDisabled) {
                e.target.style.backgroundColor = '#4CAF50';
                e.target.style.transform = 'translateY(0px)';
              }
            }}
          >
            {learnButtonText}
          </button>
        </div>
      )}

      {/* Main FAB Widget */}
      <div className={`ai-widget ${aiOpen ? "open" : ""} ${className}`} style={style}>
        <button
          className="ai-fab"
          onClick={handleFabClick}
          disabled={disabled}
          aria-label={ariaLabel}
          title={title}
          style={{
            transform: showActionButtons && showButtons ? 'rotate(45deg)' : 'rotate(0deg)',
            transition: 'transform 0.3s ease'
          }}
        >
          <Image 
            src={icon} 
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
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 995,
            backgroundColor: 'transparent'
          }}
          onClick={() => setShowButtons(false)}
        />
      )}
    </>
  );
};

export default ChatBotOpen;