import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import { IoChevronForward } from "react-icons/io5";
import { IoReorderThree } from "react-icons/io5";
import { FaChevronLeft } from "react-icons/fa";
import { marked } from "marked";
import { MathJax, MathJaxContext } from "better-react-mathjax";
import Arrowcollapse from "../../../../../public/images/studentimg/Arrowcollapse.svg";
import Arrowexpand from "../../../../../public/images/studentimg/Arrowexpand.svg";

import {
  submitChatFeedback,
  getStudentCounter,
  getImageUri,
  getChatHistory,
  deleteChatById,
  renameChatById,
  getChatHistoryPdf,
  getLwaCloneQuestion,
  getAllyIcons
} from "../studentapi/studentapis";
// Import all your images
import Ally from "../../../../../public/images/studentimg/ally.svg";
import Sliders from "../../../../../public/images/studentimg/sliders.svg";
import Chatbotnewchat from "../../../../../public/images/studentimg/chatbotnewchat.svg";
import Chatbotchatedit from "../../../../../public/images/studentimg/chatbotchatedit.svg";
import Chatbotshare from "../../../../../public/images/studentimg/chatbotshare.svg";
import Chatbotdelete from "../../../../../public/images/studentimg/chatbotdelete.svg";
import Editallyicon from "../../../../../public/images/studentimg/editallyicon.svg";
import ChatbotStar from "../../../../../public/images/studentimg/aichatbotstar.svg";
// import ChatbotStar from "../../../../../public/images/studentimg/chatbot-star.svg";
import Mascot1 from "../../../../../public/images/studentimg/mascot1.svg";
import Mascot2 from "../../../../../public/images/studentimg/mascot2.svg";
import Mascot3 from "../../../../../public/images/studentimg/mascot3.svg";
import Solvedoubts from "../../../../../public/images/studentimg/solvedoubts-Icon.svg";
import Exploreknowledge from "../../../../../public/images/studentimg/exploreknowledge-Icon.svg";
import Chatbotcuriosity from "../../../../../public/images/studentimg/chatbotcuriosity.svg";
import ChatbotCopy from "../../../../../public/images/studentimg/chatbotorangecopy.svg";
import ChatbotEdit from "../../../../../public/images/studentimg/aichatbotedit.svg";
import ChatbotOrangeCopy from "../../../../../public/images/studentimg/chatbotorangecopy.svg";
import ChatbotThumbUp from "../../../../../public/images/studentimg/chatbotthumbup.svg";
import ChatbotThumbUpactive from "../../../../../public/images/studentimg/chatbotthumbupactive.svg";
import ChatbotThumbDown from "../../../../../public/images/studentimg/chatbotthumbdown.svg";
import ChatbotThumbDownactive from "../../../../../public/images/studentimg/chatbotthumbdownactive.svg";
import ChatbotAttachment from "../../../../../public/images/studentimg/chatbotattachment.svg";
import ChatbotImages from "../../../../../public/images/studentimg/chatbotImage.svg";
import DOMPurify from "dompurify";
import Chatbotlimitreached from "../../../../../public/images/studentimg/chatbotlimitreached.svg";
import AllyProfilePopup from "./AllyProfilePopup";
const ChatBotScreen = ({
  // Visibility control - only prop that controls showing/hiding the component
  isOpen = false,
  onToggle,

  // Customization props - no functions or state
  className = "",
  style = {},
  headerTitle = "Ally",
  headerIcon = Ally,
  greetingTitle = "Hi there! I am Ally, your personalised AI tutor.",
  greetingText = "I'm here to help you learn, practice, or just explore.",
  subscribeButtonText = "Subscribe for More",
  disclaimerText = "Ally can make mistakes. Check important information.",

  // Customizable content
  curiosityQuestions = [
    "How can i make a robot?",
    "How do airplanes stay in the sky?",
    "What causes earthquakes?",
    "How does Wi-fi work?",
    "What is photosynthesis?",
  ],
  // for review my attempt

  review_my_attempt = false,
  isReviewButtonAttemptText = false,
  currentQuestionId = null,
  currentQuestionText = null,
  isLatex = false,
  currentQuestionOptions = null, // Add this
  selectedOption = null, // Add this
  correctAnswer = null, // Add this
  userAnswer = null,
  setFirstReviewCall,
  firstReviewCall = false,
  chatIconUrl,
  onAllyIconUpdate,
  setAcadAllyProPopup =false,
  userData,
  setIsSubscriptionsPopup = false,
  setUpgradePlanPopup = false
}) => {
  console.log("ChatBotScreen props:", {
    review_my_attempt,
    isReviewButtonAttemptText,
    currentQuestionId,
    currentQuestionText,
    isLatex,
    currentQuestionOptions,
    selectedOption,
    correctAnswer,
    userAnswer,
  });

  const OnboardingApiUrl = process.env.NEXT_PUBLIC_LEAP_API_URL;

  const [chatId, setChatId] = useState(null);
  const [currentChatMode, setCurrentChatMode] = useState("direct");
  const [messageCounters, setMessageCounters] = useState([]);
  const [studentCounter, setStudentCounter] = useState({
    currentUsage: 0,
    maxUsage: 0,
  });
  const [chatIdToDelete, setChatIdToDelete] = useState(null);

  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const [showSharePopup, setShowSharePopup] = useState(false);
  const [shareInput, setShareInput] = useState("");

  const [imageUrl, setImageUrl] = useState("");
  const [messageImages, setMessageImages] = useState([]);
  const [reviewQuestionAsked, setReviewQuestionAsked] = useState(false);

  const [selectedImage, setSelectedImage] = useState(null);
  const [imageError, setImageError] = useState("");
  const [isImageLoading, setIsImageLoading] = useState(false);
  const fileInputRef = useRef(null);
  const [isLoader, setIsLoader] = useState(false);

  const [showFeedbackScreen, setShowFeedbackScreen] = useState(false);
  const [showAllyProfile, setShowAllyProfile] = useState(false);
  const [selectedAllyId, setSelectedAllyId] = useState("ally1");
  const [feedbackMessageIndex, setFeedbackMessageIndex] = useState(null);
  const [messageFeedback, setMessageFeedback] = useState({}); // Track feedback state per message
  const [isEditingChatName, setIsEditingChatName] = useState(null);
  const [editChatName, setEditChatName] = useState("");

  const [ExploreKnowledge, SetExploreKnowledge] = useState(false);
  const [isFromSolveDoubts, setIsFromSolveDoubts] = useState(false);
  const [lwaCloneData, setLwaCloneData] = useState(null);
  const [lwaOptionSelected, setLwaOptionSelected] = useState(false); // Add this new state

  const [chatMessage, setChatMessage] = useState([]);
  const [chatMessageInput, setChatMessageInput] = useState("");
  const [showAttachmentMenu, setShowAttachmentMenu] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [selectedFeedbackOptions, setSelectedFeedbackOptions] = useState([]);
  const [additionalFeedback, setAdditionalFeedback] = useState("");
  const [copyFeedback, setCopyFeedback] = useState({});
  const [shareCopyFeedback, setShareCopyFeedback] = useState(false);

  const [aiMessages, setAiMessages] = useState([]);
  const [aiStreaming, setAiStreaming] = useState(false);
  const [aiStreamContent, setAiStreamContent] = useState("");
  const [editingMessageIndex, setEditingMessageIndex] = useState(null);
  const [editedMessageText, setEditedMessageText] = useState("");
  const [messageOptions, setMessageOptions] = useState([]);

  const [isSubmittingFeedback, setIsSubmittingFeedback] = useState(false);
  const [allyIcons, setAllyIcons] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);
  const [currentPageType, setCurrentPageType] = useState(null);
  const [isLoadingChatHistory, setIsLoadingChatHistory] = useState(false);

  const [chatInputError, setChatInputError] = useState("");
  const MAX_CHARACTERS = 1700;

  const [aiSettingsOpen, setAiSettingsOpen] = useState(false);

  const eventSourceRef = useRef(null);

  const chatMessagesRef = useRef(null);
  const [showLimitReachedScreen, setShowLimitReachedScreen] = useState(false); // Add this new state
  const [hideActionButtons, setHideActionButtons] = useState({}); // Add this new state to track hidden buttons per message
  const [hideActionButtonsValue, setHideActionButtonsValue] = useState(false);
  const [showBackButton, setShowBackButton] = useState(false);
  const [dynamicCuriosityQuestions, setDynamicCuriosityQuestions] = useState([]);
  const [loadingMessageIndex, setLoadingMessageIndex] = useState(0);
  const [loadingMessages] = useState([
    "Thinking",
    "Analyzing",
    "Searching for data",
    "Generating response",
    "Formulating answer",
    "Retrieving information",
    "Compiling thoughts",
  ]);
// Add these states near your other state declarations around line 100:
const [showImageModal, setShowImageModal] = useState(false);
const [modalImageSrc, setModalImageSrc] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);
  const markedOptions = {
    breaks: true,
    gfm: true, // GitHub Flavored Markdown (enables tables)
    tables: true,
    sanitize: false,
    smartypants: false,
  };
  marked.setOptions(markedOptions);
  // Add this function at the top of your component, after the state declarations
  const getPageType = () => {
    // If we have a stored page type from loaded chat history, use it
    if (currentPageType) {
      console.log("Using stored page type from chat history:", currentPageType);
      return currentPageType;
    }

    let pageType = "explore_knowledge"; // default

    if (review_my_attempt && !isReviewButtonAttemptText) {
      pageType = "review_attempt";
    } else if (isReviewButtonAttemptText == true) {
      pageType = "similar_question";
    } else if (currentChatMode === "solve_doubt" || isFromSolveDoubts) {
      pageType = "solve_doubts";
    } else if (currentChatMode == "direct") {
      pageType = "explore_knowledge";
    }

    return pageType;
  };

  
const handleSeparateCrudOperations = async () => {
  try {
    const allIcons = await getAllyIcons();
    console.log("Fetched Ally icons:", allIcons);

    // Check if the API call was successful and extract the icons data
    if (allIcons?.status?.toLowerCase() === 'success' && allIcons?.data) {

      setAllyIcons(allIcons.data); // Store the array of icons
      console.log("Ally icons stored:", allIcons.data);

    } else {
      console.warn("No ally icons data received or API returned error");
      setAllyIcons([]);
    }
    
  } catch (error) {
    console.error("Operation failed:", error);
    setAllyIcons([]); // Set empty array on error
  }
};
useEffect(() => {
    if (isOpen) {
      handleSeparateCrudOperations();
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      fetchStudentCounter();
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      // Fetch student counter
      // fetchStudentCounter();

      // Clear all chat-related states when component opens
      setShowLimitReachedScreen(false);
      setHideActionButtons({});
      setIsExpanded(false);
      setChatMessage([]);
      setHideActionButtonsValue(false);
      setShowBackButton(false);
      setAiMessages([]);
      setCopyFeedback({}); // Add this line
      setShowImageModal(false);
    setModalImageSrc("");
      setShareCopyFeedback(false); // Add this line

      setAiStreamContent("");
      setAiStreaming(false);
      setChatMessageInput("");
      setShowAttachmentMenu(false);
      setShowFeedbackModal(false);
      setSelectedFeedbackOptions([]);
      setAdditionalFeedback("");
      setMessageImages([]);
      setMessageFeedback({});
      setMessageCounters([]);
      SetExploreKnowledge(false);
      setChatId(null);
      clearImageAfterSending();
      setMessageOptions([]);

      // Clear image-related states
      setImageError("");
      setSelectedImage(null);
      setImageUrl("");
      setIsImageLoading(false);

      // Clear feedback-related states
      setShowFeedbackScreen(false);
      setFeedbackMessageIndex(null);
      setIsSubmittingFeedback(false);

      // Clear editing states
      setEditingMessageIndex(null);
      setEditedMessageText("");

      // Clear UI states
      setAiSettingsOpen(false);
      setChatInputError("");
      setIsLoader(false);

      // Clear chat history and sharing states
      setChatHistory([]);
      setIsLoadingChatHistory(false);
      setShowDeletePopup(false);
      setShowSharePopup(false);
      setChatIdToDelete(null);
      setShareInput("");

      // Clear chat rename states
      setIsEditingChatName(null);
      setEditChatName("");

      // Clear review-specific states
      setReviewQuestionAsked(false);
      setLwaOptionSelected(false);
      // Clear loading message state
      setLoadingMessageIndex(0);

      // Clear file input if it exists
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      // Close any existing EventSource connections
      if (eventSourceRef.current) {
        eventSourceRef.current.close();
        eventSourceRef.current = null;
      }

      // Reset refs
      currentQuestionIdxRef.current = 0;
      // Handle review_my_attempt specific logic
      if (review_my_attempt) {
        setReviewQuestionAsked(true);
        console.log("Opening ChatBot in Review My Attempt mode");
        console.log("isReviewButtonAttemptText:", isReviewButtonAttemptText);

        // Skip first screen and go directly to chat interface
        SetExploreKnowledge(true);
        setCurrentChatMode("guided");
        setIsFromSolveDoubts(false);

        // Check if isReviewButtonAttemptText is true to call the LWA clone API
        if (isReviewButtonAttemptText && currentQuestionId) {
          console.log(
            "Calling LWA clone question API for question ID:",
            currentQuestionId
          );

          // Call the LWA clone question API
          fetchLwaCloneQuestion(currentQuestionId);

          setTimeout(() => {
          requestAnimationFrame(() => {
            setTimeout(() => scrollToBottom(), 200);
          });
        }, 500);

          // For LWA mode, don't auto-trigger any API call
          // Keep chat messages empty until user selects an option
        } else if (!isReviewButtonAttemptText && currentQuestionId) {
          // Normal review mode - auto-trigger the first API call
          const defaultMessage = "Help me solve this question.";
          setChatMessage([defaultMessage]);
          setMessageCounters([null]);
          setMessageImages([null]);

          setTimeout(() => {
            fetchAiStream(null, null, "guided");


            setTimeout(() => {
            requestAnimationFrame(() => {
              setTimeout(() => scrollToBottom(), 300);
            });
          }, 1000);

          }, 100);
        }
      } else {
        // Normal mode - start with first screen
        setCurrentChatMode("direct");
        setIsFromSolveDoubts(false);
        console.log("Normal mode - starting with first screen");
      }

      console.log("ChatBotScreen opened - all states cleared");
    }
  }, [
    isOpen,
    review_my_attempt,
    isReviewButtonAttemptText,
    currentQuestionId,
    currentQuestionText,
    isLatex,
  ]);


  const handleImageClick = (imageSrc) => {
  setModalImageSrc(imageSrc);
  setShowImageModal(true);
};

const handleCloseImageModal = () => {
  setShowImageModal(false);
  setModalImageSrc("");
};

  const loadAllChats = async () => {
    try {
      const response = await getChatHistory(null);
      console.log("All chat history:", response);

      if (response?.status?.toLowerCase() === "success" && response.data) {
        setChatHistory(response.data);
      } else {
        console.warn("No chat history found or API returned error");
        setChatHistory([]);
      }
    } catch (error) {
      console.error("Failed to load all chats:", error);
      setChatHistory([]);
    }
  };

  const handleEditChatClick = (chat) => {
    setIsEditingChatName(chat.chat_id);
    setEditChatName(chat.chat_name || "");
  };

  const handleSaveRename = async (chatId) => {
    if (editChatName.trim()) {
      await handleRenameChat(chatId, editChatName.trim());
      setIsEditingChatName(null);
      setEditChatName("");
    }
  };

  const handleCancelRename = () => {
    setIsEditingChatName(null);
    setEditChatName("");
  };

  // Function to handle PDF download
  const handleDownloadChatPdf = async (chatId) => {
    try {
      const pageType = getPageType();
      const response = await getChatHistoryPdf(chatId, pageType);

      if (response?.status?.toLowerCase() === "success" && response.data) {
        const pdfUrl = response.data;
        console.log("PDF URL:", pdfUrl);
        setShareInput(pdfUrl);
      }
    } catch (error) {
      console.error("Failed to download PDF:", error);
    }
  };

  // const loadSpecificChat = async (selectedChatId) => {
  //   try {
  //     setIsLoader(true); // Show loading indicator

  //     const response = await getChatHistory(selectedChatId);
  //     console.log("Specific chat history:", response);

  //     if (
  //       response?.status?.toLowerCase() === "success" &&
  //       response.data &&
  //       response.data.length > 0
  //     ) {
  //       const chatData = response.data[0];

  //       // Extract and store page_type from the chat data
  //       const chatPageType = chatData.page_type || "explore_knowledge";
  //       console.log("Chat page_type from history:", chatPageType);

  //       // Store the page_type for future API calls
  //       setCurrentPageType(chatPageType);

  //       if (chatData && chatData.responses && chatData.responses.length > 0) {
  //         setHideActionButtons({});
  //         // Set the current chat ID
  //         setChatId(selectedChatId);

  //         // Clear current chat state first
  //         setChatMessage([]);
  //         setHideActionButtonsValue(false);
  //         setShowBackButton(false);
  //         setAiMessages([]);
  //         setMessageCounters([]);
  //         setMessageImages([]);
  //         setMessageFeedback({});
  //         setAiStreamContent("");
  //         setMessageOptions([]);
  //         setEditingMessageIndex(null);
  //         setEditedMessageText("");

  //         // Extract data from responses
  //         const userMessages = [];
  //         const aiResponses = [];
  //         const counters = [];
  //         const images = [];
  //         const feedback = {};

  //         chatData.responses.forEach((response, index) => {
  //           // Extract user question - handle the new object format (not array)
  //           let userQuestion = "";
  //           let userImage = null;

  //           console.log("Processing response:", response);
  //           console.log("user_ques structure:", response.user_ques);

  //           // NEW FORMAT: user_ques is a single object (not array)
  //           if (
  //             response.user_ques &&
  //             typeof response.user_ques === "object" &&
  //             !Array.isArray(response.user_ques)
  //           ) {
  //             if (
  //               response.user_ques.content &&
  //               Array.isArray(response.user_ques.content)
  //             ) {
  //               // Extract text content
  //               const textContent = response.user_ques.content.find(
  //                 (item) => item.type === "text"
  //               );
  //               if (textContent) {
  //                 console.log("Extracted user text content:", textContent.text);
  //                 userQuestion = textContent.text.trim();
  //               }

  //               // Extract image content
  //               const imageContent = response.user_ques.content.find(
  //                 (item) => item.type === "image_url"
  //               );
  //               if (imageContent && imageContent.image_url) {
  //                 console.log("Found image:", imageContent.image_url);
  //                 userImage = imageContent.image_url;
  //               }
  //             }
  //           }
  //           // FALLBACK: Handle old array format if it exists
  //           else if (
  //             Array.isArray(response.user_ques) &&
  //             response.user_ques.length > 0
  //           ) {
  //             const userContent = response.user_ques[0];
  //             if (userContent.content && Array.isArray(userContent.content)) {
  //               // Extract text content
  //               const textContent = userContent.content.find(
  //                 (item) => item.type === "text"
  //               );
  //               if (textContent) {
  //                 userQuestion = textContent.text.trim();
  //               }

  //               // Extract image content
  //               const imageContent = userContent.content.find(
  //                 (item) => item.type === "image_url"
  //               );
  //               if (imageContent && imageContent.image_url) {
  //                 userImage = imageContent.image_url;
  //               }
  //             }
  //           }
  //           // FALLBACK: Handle old string format
  //           else if (typeof response.user_ques === "string") {
  //             userQuestion = response.user_ques.trim();
  //           }

  //           console.log("Final extracted question:", userQuestion);
  //           console.log("Final extracted image:", userImage);

  //           // Add user question
  //           userMessages.push(userQuestion);

  //           // Process AI response - clean it and extract options
  //           const rawBotResponse = response.bot_response;

  //           // Parse options from the raw response
  //           const options = parseOptionsFromMessage(rawBotResponse);

  //           // Clean the response text to remove options
  //           const cleanedBotResponse = cleanResponseText(rawBotResponse);

  //           // Add cleaned AI response
  //           aiResponses.push(cleanedBotResponse);

  //           // Add counter
  //           counters.push(
  //             response.counter !== undefined ? response.counter : null
  //           );

  //           // Add image (either from new format or null)
  //           images.push(userImage);

  //           // Set feedback state
  //           if (response.liked !== undefined && response.liked !== -1) {
  //             feedback[index] = response.liked;
  //           }

  //           // Store options separately if they exist
  //           if (options.length > 0) {
  //             setMessageOptions((prev) => {
  //               const updated = [...prev];
  //               updated[index] = options;
  //               return updated;
  //             });
  //           }
  //         });

  //         // Update all states with the cleaned data
  //         setChatMessage(userMessages);
  //         setAiMessages(aiResponses); // These now contain cleaned responses
  //         setMessageCounters(counters);
  //         setMessageImages(images);
  //         setMessageFeedback(feedback);

  //         // Check if the FIRST response came from solve_doubt mode
  //         if (chatData.responses[0].chat_mode == "solve_doubt") {
  //           setIsFromSolveDoubts(true);
  //         } else {
  //           setIsFromSolveDoubts(false);
  //         }

  //         // Set chat mode based on the LAST response (most recent)
  //         const lastResponseIndex = chatData.responses.length - 1;
  //         if (chatData.responses[lastResponseIndex].chat_mode) {
  //           setCurrentChatMode(chatData.responses[lastResponseIndex].chat_mode);
  //         }

  //         // Make sure we're in the explore knowledge screen
  //         SetExploreKnowledge(true);

  //         // Close the settings dropdown
  //         setAiSettingsOpen(false);

  //         console.log("Successfully loaded chat:", {
  //           chatId: selectedChatId,
  //           messageCount: userMessages.length,
  //           chatMode: chatData.responses[0].chat_mode,
  //           feedback: feedback,
  //           counters: counters,
  //           imagesFound: images.filter((img) => img !== null).length,
  //           userMessages: userMessages,
  //           aiResponses: aiResponses.map((msg) => msg.substring(0, 50) + "..."),
  //           optionsFound: chatData.responses.filter((r, i) => {
  //             const opts = parseOptionsFromMessage(r.bot_response);
  //             return opts.length > 0;
  //           }).length,
  //         });

  //         // Scroll to bottom after a short delay to ensure DOM is updated
  //         setTimeout(() => {
  //           requestAnimationFrame(() => {
  //             setTimeout(() => scrollToBottom(), 100);
  //           });
  //         }, 300);
  //       } else {
  //         console.warn("No responses found in chat data");
  //       }
  //     } else {
  //       console.warn("No chat data found or invalid response format");
  //     }
  //   } catch (error) {
  //     console.error("Failed to load specific chat:", error);
  //   } finally {
  //     setIsLoader(false);
  //   }
  // };


//   const loadSpecificChat = async (selectedChatId) => {
//   try {
//     setIsLoader(true); // Show loading indicator

//     const response = await getChatHistory(selectedChatId);
//     console.log("Specific chat history:", response);

//     if (
//       response?.status?.toLowerCase() === "success" &&
//       response.data &&
//       response.data.length > 0
//     ) {
//       const chatData = response.data[0];

//       // Extract and store page_type from the chat data
//       const chatPageType = chatData.page_type || "explore_knowledge";
//       console.log("Chat page_type from history:", chatPageType);

//       // Store the page_type for future API calls
//       setCurrentPageType(chatPageType);

//       if (chatData && chatData.responses && chatData.responses.length > 0) {
//         setHideActionButtons({});
//         // Set the current chat ID
//         setChatId(selectedChatId);

//         // Clear current chat state first
//         setChatMessage([]);
//         setHideActionButtonsValue(false);
//         setShowBackButton(false);
//         setAiMessages([]);
//         setMessageCounters([]);
//         setMessageImages([]);
//         setMessageFeedback({});
//         setAiStreamContent("");
//         setMessageOptions([]);
//         setEditingMessageIndex(null);
//         setEditedMessageText("");

//         // Extract data from responses
//         const userMessages = [];
//         const aiResponses = [];
//         const counters = [];
//         const images = [];
//         const feedback = {};

//         chatData.responses.forEach((response, index) => {
//           // Extract user question - handle the new object format (not array)
//           let userQuestion = "";
//           let userImage = null;

//           console.log("Processing response:", response);
//           console.log("user_ques structure:", response.user_ques);

//           // NEW FORMAT: user_ques is a single object (not array)
//           if (
//             response.user_ques &&
//             typeof response.user_ques === "object" &&
//             !Array.isArray(response.user_ques)
//           ) {
//             if (
//               response.user_ques.content &&
//               Array.isArray(response.user_ques.content)
//             ) {
//               // Extract text content
//               const textContent = response.user_ques.content.find(
//                 (item) => item.type === "text"
//               );
//               if (textContent) {
//                 console.log("Extracted user text content:", textContent.text);
//                 userQuestion = textContent.text.trim();
//               }

//               // Extract image content
//               const imageContent = response.user_ques.content.find(
//                 (item) => item.type === "image_url"
//               );
//               if (imageContent && imageContent.image_url) {
//                 console.log("Found image:", imageContent.image_url);
//                 userImage = imageContent.image_url;
//               }
//             }
//           }
//           // FALLBACK: Handle old array format if it exists
//           else if (
//             Array.isArray(response.user_ques) &&
//             response.user_ques.length > 0
//           ) {
//             const userContent = response.user_ques[0];
//             if (userContent.content && Array.isArray(userContent.content)) {
//               // Extract text content
//               const textContent = userContent.content.find(
//                 (item) => item.type === "text"
//               );
//               if (textContent) {
//                 userQuestion = textContent.text.trim();
//               }

//               // Extract image content
//               const imageContent = userContent.content.find(
//                 (item) => item.type === "image_url"
//               );
//               if (imageContent && imageContent.image_url) {
//                 userImage = imageContent.image_url;
//               }
//             }
//           }
//           // FALLBACK: Handle old string format
//           else if (typeof response.user_ques === "string") {
//             userQuestion = response.user_ques.trim();
//           }

//           console.log("Final extracted question:", userQuestion);
//           console.log("Final extracted image:", userImage);

//           // Add user question
//           userMessages.push(userQuestion);

//           // Process AI response - clean it and extract options
//           const rawBotResponse = response.bot_response;

//           // IMPORTANT: Check for tables in the bot response
//           const hasTable = rawBotResponse.includes("|") && 
//                            (rawBotResponse.includes(":---") || 
//                             rawBotResponse.includes("---") ||
//                             rawBotResponse.includes("<table>"));

//           // Parse options from the raw response
//           const options = parseOptionsFromMessage(rawBotResponse);

//           // Clean the response text based on whether it has tables
//           let cleanedBotResponse;
          
//           if (hasTable) {
//             console.log("Bot response contains tables, preserving table structure");
//             // For content with tables, only remove options and HTML comments
//             cleanedBotResponse = rawBotResponse
//               .replace(
//                 /(?:\n)?(?:- \*\*[A-Z]\.\*\* .+?(?=\n- \*\*[A-Z]\.\*\*|\n---|$))+/gs,
//                 ""
//               )
//               .replace(
//                 /<!--[\s\S]*?-->/g, // Remove HTML comments but preserve chat_name comments for processing
//                 ""
//               )
//               .trim();
//           } else {
//             // For content without tables, use normal cleaning
//             cleanedBotResponse = cleanResponseText(rawBotResponse);
//           }

//           // Add cleaned AI response
//           aiResponses.push(cleanedBotResponse);

//           // Add counter
//           counters.push(
//             response.counter !== undefined ? response.counter : null
//           );

//           // Add image (either from new format or null)
//           images.push(userImage);

//           // Set feedback state
//           if (response.liked !== undefined && response.liked !== -1) {
//             feedback[index] = response.liked;
//           }

//           // Store options separately if they exist
//           if (options.length > 0) {
//             setMessageOptions((prev) => {
//               const updated = [...prev];
//               updated[index] = options;
//               return updated;
//             });
//           }
//         });

//         // Update all states with the cleaned data
//         setChatMessage(userMessages);
//         setAiMessages(aiResponses); // These now contain cleaned responses with preserved tables
//         setMessageCounters(counters);
//         setMessageImages(images);
//         setMessageFeedback(feedback);

//         // Check if the FIRST response came from solve_doubt mode
//         if (chatData.responses[0].chat_mode == "solve_doubt") {
//           setIsFromSolveDoubts(true);
//         } else {
//           setIsFromSolveDoubts(false);
//         }

//         // Set chat mode based on the LAST response (most recent)
//         const lastResponseIndex = chatData.responses.length - 1;
//         if (chatData.responses[lastResponseIndex].chat_mode) {
//           setCurrentChatMode(chatData.responses[lastResponseIndex].chat_mode);
//         }

//         // Make sure we're in the explore knowledge screen
//         SetExploreKnowledge(true);

//         // Close the settings dropdown
//         setAiSettingsOpen(false);

//         console.log("Successfully loaded chat:", {
//           chatId: selectedChatId,
//           messageCount: userMessages.length,
//           chatMode: chatData.responses[0].chat_mode,
//           feedback: feedback,
//           counters: counters,
//           imagesFound: images.filter((img) => img !== null).length,
//           userMessages: userMessages,
//           aiResponses: aiResponses.map((msg) => msg.substring(0, 50) + "..."),
//           optionsFound: chatData.responses.filter((r, i) => {
//             const opts = parseOptionsFromMessage(r.bot_response);
//             return opts.length > 0;
//           }).length,
//           tablesFound: chatData.responses.filter(r => 
//             r.bot_response.includes("|") && 
//             (r.bot_response.includes(":---") || r.bot_response.includes("---"))
//           ).length,
//         });

//         // Scroll to bottom after a short delay to ensure DOM is updated
//         setTimeout(() => {
//           requestAnimationFrame(() => {
//             setTimeout(() => scrollToBottom(), 100);
//           });
//         }, 300);
//       } else {
//         console.warn("No responses found in chat data");
//       }
//     } else {
//       console.warn("No chat data found or invalid response format");
//     }
//   } catch (error) {
//     console.error("Failed to load specific chat:", error);
//   } finally {
//     setIsLoader(false);
//   }
// };



const loadSpecificChat = async (selectedChatId) => {
  try {
    setIsLoader(true); // Show loading indicator

    const response = await getChatHistory(selectedChatId);
    console.log("Specific chat history:", response);

    if (
      response?.status?.toLowerCase() === "success" &&
      response.data &&
      response.data.length > 0
    ) {
      const chatData = response.data[0];

      // Extract and store page_type from the chat data
      const chatPageType = chatData.page_type || "explore_knowledge";
      console.log("Chat page_type from history:", chatPageType);

      // Store the page_type for future API calls
      setCurrentPageType(chatPageType);

      if (chatData && chatData.responses && chatData.responses.length > 0) {
        setHideActionButtons({});
        // Set the current chat ID
        setChatId(selectedChatId);

        // Clear current chat state first
        setChatMessage([]);
        setHideActionButtonsValue(false);
        setShowBackButton(false);
        setAiMessages([]);
        setMessageCounters([]);
        setMessageImages([]);
        setMessageFeedback({});
        setAiStreamContent("");
        setMessageOptions([]);
        setEditingMessageIndex(null);
        setEditedMessageText("");

        // Extract data from responses
        const userMessages = [];
        const aiResponses = [];
        const counters = [];
        const images = [];
        const feedback = {};

        chatData.responses.forEach((response, index) => {
          // Extract user question - handle the new object format (not array)
          let userQuestion = "";
          let userImage = null;

          console.log("Processing response:", response);
          console.log("user_ques structure:", response.user_ques);

          // NEW FORMAT: user_ques is a single object (not array)
          if (
            response.user_ques &&
            typeof response.user_ques === "object" &&
            !Array.isArray(response.user_ques)
          ) {
            if (
              response.user_ques.content &&
              Array.isArray(response.user_ques.content)
            ) {
              // Extract text content
              const textContent = response.user_ques.content.find(
                (item) => item.type === "text"
              );
              if (textContent) {
                console.log("Extracted user text content:", textContent.text);
                userQuestion = textContent.text.trim();
              }

              // Extract image content
              const imageContent = response.user_ques.content.find(
                (item) => item.type === "image_url"
              );
              if (imageContent && imageContent.image_url) {
                console.log("Found image:", imageContent.image_url);
                userImage = imageContent.image_url;
              }
            }
          }
          // FALLBACK: Handle old array format if it exists
          else if (
            Array.isArray(response.user_ques) &&
            response.user_ques.length > 0
          ) {
            const userContent = response.user_ques[0];
            if (userContent.content && Array.isArray(userContent.content)) {
              // Extract text content
              const textContent = userContent.content.find(
                (item) => item.type === "text"
              );
              if (textContent) {
                userQuestion = textContent.text.trim();
              }

              // Extract image content
              const imageContent = userContent.content.find(
                (item) => item.type === "image_url"
              );
              if (imageContent && imageContent.image_url) {
                userImage = imageContent.image_url;
              }
            }
          }
          // FALLBACK: Handle old string format
          else if (typeof response.user_ques === "string") {
            userQuestion = response.user_ques.trim();
          }

          console.log("Final extracted question:", userQuestion);
          console.log("Final extracted image:", userImage);

          // Add user question
          userMessages.push(userQuestion);

          // Process AI response - clean it and extract options
          const rawBotResponse = response.bot_response;

          // **CRITICAL: Check for HTML comment flags in historical data**
          const showHelpOptsMatch = rawBotResponse.match(
            /<!--\s*show_help_opts:\s*(true|false)\s*-->/
          );
          const shouldHideActionButtons = showHelpOptsMatch && showHelpOptsMatch[1] === "true";

          const sessionEndMatch = rawBotResponse.match(
            /<!--\s*session_end:\s*(true|false)\s*-->/
          );
          const isSessionEnd = sessionEndMatch && sessionEndMatch[1] === "true";

          console.log("Processing historical response flags:", {
            index,
            shouldHideActionButtons,
            isSessionEnd,
            chat_mode: response.chat_mode,
            showHelpOptsMatch,
            sessionEndMatch
          });

          // IMPORTANT: Check for tables in the bot response
          const hasTable = rawBotResponse.includes("|") && 
                           (rawBotResponse.includes(":---") || 
                            rawBotResponse.includes("---") ||
                            rawBotResponse.includes("<table>"));

          // Parse options from the raw response
          const options = parseOptionsFromMessage(rawBotResponse);

          // Clean the response text based on whether it has tables
          let cleanedBotResponse;
          
          if (hasTable) {
            console.log("Bot response contains tables, preserving table structure");
            // For content with tables, only remove options and HTML comments
            cleanedBotResponse = rawBotResponse
              .replace(
                /(?:\n)?(?:- \*\*[A-Z]\.\*\* .+?(?=\n- \*\*[A-Z]\.\*\*|\n---|$))+/gs,
                ""
              )
              .replace(
                /<!--[\s\S]*?-->/g, // Remove HTML comments but preserve chat_name comments for processing
                ""
              )
              .trim();
          } else {
            // For content without tables, use normal cleaning
            cleanedBotResponse = cleanResponseText(rawBotResponse);
          }

          // Add cleaned AI response
          aiResponses.push(cleanedBotResponse);

          // Add counter
          counters.push(
            response.counter !== undefined ? response.counter : null
          );

          // Add image (either from new format or null)
          images.push(userImage);

          // Set feedback state
          if (response.liked !== undefined && response.liked !== -1) {
            feedback[index] = response.liked;
          }

          // Store options separately if they exist
          if (options.length > 0) {
            setMessageOptions((prev) => {
              const updated = [...prev];
              updated[index] = options;
              return updated;
            });
          }

          // **SET BUTTON STATES FOR THE LAST MESSAGE ONLY**
          if (index === chatData.responses.length - 1) {
            console.log("Setting button states for last message:", {
              shouldHideActionButtons,
              isSessionEnd,
              chat_mode: response.chat_mode
            });
            
            // Set action buttons state based on show_help_opts flag
            if (shouldHideActionButtons) {
              console.log("Historical data: Setting hideActionButtonsValue to true");
              setHideActionButtonsValue(true);
            } else {
              console.log("Historical data: Setting hideActionButtonsValue to false");
              setHideActionButtonsValue(false);
            }

            // Set back button state based on session_end flag
            if (isSessionEnd) {
              console.log("Historical data: Setting showBackButton to true");
              setShowBackButton(true);
            } else {
              setShowBackButton(false);
            }
          }
        });

        // Update all states with the cleaned data
        setChatMessage(userMessages);
        setAiMessages(aiResponses); // These now contain cleaned responses with preserved tables
        setMessageCounters(counters);
        setMessageImages(images);
        setMessageFeedback(feedback);

        // Check if the FIRST response came from solve_doubt mode
        if (chatData.responses[0].chat_mode == "solve_doubt") {
          console.log("Historical data: Setting isFromSolveDoubts to true");
          setIsFromSolveDoubts(true);
        } else {
          console.log("Historical data: Setting isFromSolveDoubts to false");
          setIsFromSolveDoubts(false);
        }

        // Set chat mode based on the LAST response (most recent)
        const lastResponseIndex = chatData.responses.length - 1;
        if (chatData.responses[lastResponseIndex].chat_mode) {
          console.log("Setting chat mode from last response:", chatData.responses[lastResponseIndex].chat_mode);
          setCurrentChatMode(chatData.responses[lastResponseIndex].chat_mode);
        }

        // Make sure we're in the explore knowledge screen
        SetExploreKnowledge(true);

        // Close the settings dropdown
        setAiSettingsOpen(false);

        console.log("Successfully loaded chat:", {
          chatId: selectedChatId,
          messageCount: userMessages.length,
          chatMode: chatData.responses[0].chat_mode,
          lastChatMode: chatData.responses[lastResponseIndex].chat_mode,
          hideActionButtonsValue: chatData.responses[lastResponseIndex].bot_response.includes('show_help_opts: true'),
          showBackButton: chatData.responses[lastResponseIndex].bot_response.includes('session_end: true'),
          feedback: feedback,
          counters: counters,
          imagesFound: images.filter((img) => img !== null).length,
          userMessages: userMessages,
          aiResponses: aiResponses.map((msg) => msg.substring(0, 50) + "..."),
          optionsFound: chatData.responses.filter((r, i) => {
            const opts = parseOptionsFromMessage(r.bot_response);
            return opts.length > 0;
          }).length,
          tablesFound: chatData.responses.filter(r => 
            r.bot_response.includes("|") && 
            (r.bot_response.includes(":---") || r.bot_response.includes("---"))
          ).length,
          buttonStatesProcessed: chatData.responses.filter(r => 
            r.bot_response.includes('show_help_opts:') || r.bot_response.includes('session_end:')
          ).length,
        });

        // Scroll to bottom after a short delay to ensure DOM is updated
        setTimeout(() => {
          requestAnimationFrame(() => {
            setTimeout(() => scrollToBottom(), 100);
          });
        }, 300);
      } else {
        console.warn("No responses found in chat data");
      }
    } else {
      console.warn("No chat data found or invalid response format");
    }
  } catch (error) {
    console.error("Failed to load specific chat:", error);
  } finally {
    setIsLoader(false);
  }
};


  const handleImageChange = async (e) => {
    const file = e.target.files[0];

    console.log("Selected file:", file);

    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        // 5MB
        setImageError("Image size should be less than 5MB");
        setSelectedImage(null);
      } else {
        setIsImageLoading(true);
        setImageError("");
        const reader = new FileReader();
        reader.onloadend = async () => {
          try {
            console.log("Image loaded:", reader.result);
            setSelectedImage(reader.result);

            // Add page_type parameter
            const pageType = getPageType();
            // Call the API to get image URI
            const response = await getImageUri(reader.result, pageType);
            console.log("Image URI response:", response);

            // Store the image URL from the response
            if (
              response?.status?.toLowerCase() === "success" &&
              response.data.imageUrl
            ) {
              setImageUrl(response.data.imageUrl);
              console.log("Image URL saved:", response.data.imageUrl);
            }

            setIsImageLoading(false);
          } catch (error) {
            console.error("Error uploading image:", error);
            setImageError("Error uploading image. Please try again.");
            setIsImageLoading(false);
          }
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const fetchStudentCounter = async () => {
    try {
      const pageType = getPageType();
      const counterData = await getStudentCounter(pageType);
      console.log("Student counter data:", counterData);

      if (
        counterData?.status?.toLowerCase() === "success" &&
        counterData.data
      ) {
        const currentUsage = counterData.data.current_usage;
        const maxUsage = counterData.data.max_usage;

        setStudentCounter({
          currentUsage: currentUsage,
          maxUsage: maxUsage,
        });

        if (
          counterData.data.explore_random_questions &&
          Array.isArray(counterData.data.explore_random_questions)
        ) {
          setDynamicCuriosityQuestions(
            counterData.data.explore_random_questions
          );
          console.log(
            "Dynamic curiosity questions loaded:",
            counterData.data.explore_random_questions
          );
        } else {
          // Fallback to default questions if API doesn't provide them
          setDynamicCuriosityQuestions(curiosityQuestions);
          console.log("Using fallback curiosity questions");
        }

        // Check if user has reached their daily limit
        if (currentUsage >= maxUsage) {
          console.log("Daily limit reached!");
          setShowLimitReachedScreen(true);
        }

        // Return the counter data for immediate checking
        return {
          currentUsage: currentUsage,
          maxUsage: maxUsage,
          limitReached: currentUsage >= maxUsage,
        };
      }

      // Return default values if API fails
      return {
        currentUsage: 0,
        maxUsage: 0,
        limitReached: false,
      };
    } catch (error) {
      setDynamicCuriosityQuestions(curiosityQuestions);
      console.error("Error fetching student counter:", error);
      // Return default values on error
      return {
        currentUsage: 0,
        maxUsage: 0,
        limitReached: false,
      };
    }
  };

  // Delete confirmation handlers
  const handleDeleteClick = (chatId) => {
    setChatIdToDelete(chatId);
    setShowDeletePopup(true);
  };

  const handleRenameChat = async (chatId, newName) => {
    try {
      const pageType = getPageType();

      const response = await renameChatById(chatId, newName, pageType);
      console.log("Chat renamed successfully:", response);

      // Update the chat history list with the new name
      setChatHistory((prev) =>
        prev.map((chat) =>
          chat.chat_id === chatId ? { ...chat, chat_name: newName } : chat
        )
      );

      // Optional: Show success message
      // showSuccessMessage("Chat renamed successfully");
    } catch (error) {
      console.error("Failed to rename chat:", error);
      // Optional: Show error message
      // showErrorMessage("Failed to rename chat. Please try again.");
    }
  };
  // In your delete handler
  const handleDeleteConfirm = async () => {
    try {
      const pageType = getPageType();
      const response = await deleteChatById(chatIdToDelete, pageType);
      console.log("Chat deleted successfully:", response);

      // Check if the deleted chat is the currently open chat
      const isCurrentChatDeleted = chatId === chatIdToDelete;

      // Remove from chat history list
      setChatHistory((prev) =>
        prev.filter((chat) => chat.chat_id !== chatIdToDelete)
      );

      // If the currently open chat was deleted, reset to first screen
      if (isCurrentChatDeleted) {
        console.log(
          "Currently open chat was deleted, resetting to first screen"
        );

        // Clear all chat-related states
        setChatMessage([]);
        setAiMessages([]);
        setAiStreamContent("");
        setAiStreaming(false);
        setHideActionButtonsValue(false);
        setShowBackButton(false);
        setChatMessageInput("");
        setMessageCounters([]);
        setMessageImages([]);
        setMessageFeedback({});
        setMessageOptions([]);

        // Clear image states
        setSelectedImage(null);
        setImageUrl("");
        setImageError("");

        // Clear feedback states
        setShowFeedbackScreen(false);
        setFeedbackMessageIndex(null);
        setSelectedFeedbackOptions([]);
        setAdditionalFeedback("");

        // Clear editing states
        setEditingMessageIndex(null);
        setEditedMessageText("");

        // Reset chat ID to null
        setChatId(null);

        // Reset to direct chat mode (default)
        setCurrentChatMode("direct");

        // Reset to show the first screen (go back to mascot screen)
        SetExploreKnowledge(false);

        // Clear file input
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }

        // Clear attachment menu
        setShowAttachmentMenu(false);
      }

      // Close popup and reset delete state
      setShowDeletePopup(false);
      setChatIdToDelete(null);

      // Close settings dropdown
      setAiSettingsOpen(false);

      // Optional: Show success message
      console.log("Chat deleted and UI updated successfully");
    } catch (error) {
      console.error("Failed to delete chat:", error);
      // Optional: Show error message
      // showErrorMessage("Failed to delete chat. Please try again.");
    }
  };

  const handleDeleteCancel = () => {
    setShowDeletePopup(false);
    setChatIdToDelete(null);
  };

  // Share handlers
  const handleShareClick = async (chatId) => {
    try {
      // Call the PDF download function with the specific chat ID
      await handleDownloadChatPdf(chatId);

      // Then show the share popup
      setShowSharePopup(true);
    } catch (error) {
      console.error("Error in handleShareClick:", error);
    }
  };
  const handleShareClose = () => {
    setShowSharePopup(false);
  };

  // Ally Profile handlers
  const handleAllyProfileOpen = () => {
    setShowAllyProfile(true);
  };

  const handleAllyProfileClose = () => {
    setShowAllyProfile(false);
  };

  const handleAllySelect = (ally) => {
    setSelectedAllyId(ally.id);
    // You can add additional logic here like saving to localStorage or API call
    console.log("Selected ally:", ally);
  };
  // const handleCopyShare = async () => {
  //   try {
  //     await navigator.clipboard.writeText(shareInput);
  //     // alert("Link copied to clipboard!");
  //   } catch (err) {
  //     console.error("Failed to copy: ", err);
  //     // Fallback for older browsers
  //     const textArea = document.createElement("textarea");
  //     textArea.value = shareInput;
  //     document.body.appendChild(textArea);
  //     textArea.select();
  //     document.execCommand("copy");
  //     document.body.removeChild(textArea);
  //     // alert("Link copied to clipboard!");
  //   }
  // };


  const handleCopyShare = async () => {
    try {
      await navigator.clipboard.writeText(shareInput);
      setShareCopyFeedback(true);
      setTimeout(() => {
        setShareCopyFeedback(false);
      }, 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = shareInput;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setShareCopyFeedback(true);
      setTimeout(() => {
        setShareCopyFeedback(false);
      }, 2000);
    }
  };

  const handleChatFeedback = async (
    liked,
    messageIndex,
    feedback = "",
    chatId = null
  ) => {
    try {
      // Update the UI immediately to show the state
      if (liked === -1) {
        // Reset to neutral state when removing feedback
        setMessageFeedback((prev) => ({
          ...prev,
          [messageIndex]: null,
        }));
      } else {
        // Set the feedback state (1 for like, 0 for dislike)
        setMessageFeedback((prev) => ({
          ...prev,
          [messageIndex]: liked,
        }));
      }

      const counterNum = messageCounters[messageIndex];

      // Check if counter is null/undefined
      if (counterNum === null || counterNum === undefined) {
        console.warn("Counter is null for message index:", messageIndex);
        // You can either skip the API call or handle it differently
        // For now, let's still try to submit with null counter
      }

      // Add page_type parameter
      const pageType = getPageType();

      const result = await submitChatFeedback(
        liked,
        feedback,
        counterNum,
        chatId,
        pageType
      );
      console.log("Feedback submitted successfully:", result);
      return result;
    } catch (error) {
      console.log("Error submitting feedback:", error);
      // Reset feedback state on error - revert to previous state
      if (liked === -1) {
        setMessageFeedback((prev) => ({
          ...prev,
          [messageIndex]: prev[messageIndex],
        }));
      } else {
        // Reset to neutral on error
        setMessageFeedback((prev) => ({
          ...prev,
          [messageIndex]: null,
        }));
      }
    }
  };

  // Add useEffect to cycle through loading messages
  useEffect(() => {
    let interval;
    if (aiStreaming) {
      interval = setInterval(() => {
        setLoadingMessageIndex((prev) => (prev + 1) % loadingMessages.length);
      }, 1500); // Change message every 1.5 seconds
    } else {
      setLoadingMessageIndex(0); // Reset when streaming stops
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [aiStreaming, loadingMessages.length]);

  const scrollToBottom = () => {
    if (chatMessagesRef.current) {
      // Use requestAnimationFrame to ensure DOM is updated
      requestAnimationFrame(() => {
        // chatMessagesRef.current.scrollTop =
        //   chatMessagesRef.current.scrollHeight;
         if (chatMessagesRef.current) {
        try {
          chatMessagesRef.current.scrollTop = chatMessagesRef.current.scrollHeight;
        } catch (error) {
          console.warn("Error scrolling to bottom:", error);
        }
      }
      });
    }
  };

  // Update useEffect with longer delay
  useEffect(() => {
    // Increased timeout to ensure content is rendered
    const scrollTimer = setTimeout(() => {
      scrollToBottom();
    }, 100);

    return () => clearTimeout(scrollTimer);
  }, [chatMessage, aiMessages]);

  // Also scroll during streaming with better timing
  useEffect(() => {
    if (aiStreaming && aiStreamContent) {
      // Use requestAnimationFrame for smooth scrolling during streaming
      requestAnimationFrame(() => {
        scrollToBottom();
      });
    }
  }, [aiStreamContent]);

  const cleanResponseText = (text) => {
    // Check if text contains HTML tables (already processed)
    if (text.includes("<table>")) {
      console.log("Text contains HTML tables, preserving structure");
      // Only remove options section and HTML comments, preserve everything else including tables
      return text
        .replace(
          /(?:\n)?(?:- \*\*[A-Z]\.\*\* .+?(?=\n- \*\*[A-Z]\.\*\*|\n---|$))+/gs,
          ""
        )
        .replace(
          /(?:\n)?(?:Choose the correct option:|Select the right answer:|Options:|Choose one:)(?:\n)?/gi,
          ""
        )
        .replace(
          /<!--[\s\S]*?-->/g, // Remove HTML comments
          ""
        )
        .trim();
    }

    // Original cleaning logic for non-table content
    const cleanedText = text.replace(
      /(?:\n)?(?:- \*\*[A-Z]\.\*\* .+?(?=\n- \*\*[A-Z]\.\*\*|\n---|$))+/gs,
      ""
    );

    return cleanedText
      .replace(
        /(?:\n)?(?:Choose the correct option:|Select the right answer:|Options:|Choose one:)(?:\n)?/gi,
        ""
      )
      .replace(/(?:\n)?(?:---+)(?:\n)?/g, "")
      .replace(/<!--[\s\S]*?-->/g, "") // Remove HTML comments
      .trim();
  };

  // Add function to parse options from AI response
  // const parseOptionsFromMessage = (message) => {
  //   console.log("Parsing options from message:", message);
  //   const options = [];
  //   // Look for patterns like "- **A.**", "- **B.**", etc.
  //   const optionRegex =
  //     /- \*\*([A-Z])\.\*\* (.+?)(?=\n- \*\*[A-Z]\.\*\*|\n---|$)/gs;
  //   let match;

  //   while ((match = optionRegex.exec(message)) !== null) {
  //     options.push({
  //       letter: match[1],
  //       text: match[2].trim(),
  //       rawText: match[2].trim(), // Keep original text with LaTeX
  //     });
  //   }

  //   return options;
  // };


  const parseOptionsFromMessage = (message) => {
  console.log("Parsing options from message:", message);
  const options = [];
  
  // Format 1: Original format with markdown - **A.** text
  const markdownOptionRegex = /- \*\*([A-Z])\.\*\* (.+?)(?=\n- \*\*[A-Z]\.\*\*|\n---|$)/gs;
  let match;
  
  while ((match = markdownOptionRegex.exec(message)) !== null) {
    options.push({
      letter: match[1],
      text: match[2].trim(),
      rawText: match[2].trim(),
    });
  }
  
  // Format 2: Options after <!-- Options --> comment
  if (options.length === 0) {
    console.log("No markdown options found, checking for <!-- Options --> format");
    
    // Find the <!-- Options --> marker
    const optionsMarker = message.indexOf('<!-- Options -->');
    
    if (optionsMarker !== -1) {
      // Extract content after the <!-- Options --> marker
      const contentAfterOptions = message.substring(optionsMarker + '<!-- Options -->'.length);
      console.log("Content after <!-- Options -->:", contentAfterOptions);
      
      // Split into lines and process
      const lines = contentAfterOptions.split('\n');
      let currentOption = null;
      
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        
        // Skip empty lines
        if (!line) continue;
        
        // Stop if we hit another HTML comment or end marker
        if (line.startsWith('<!--') && !line.includes('Options')) {
          if (currentOption) {
            options.push(currentOption);
            currentOption = null;
          }
          break;
        }
        
        // Check for option pattern: A. text, - A. text, etc.
        const optionMatch = line.match(/^-?\s*([A-z])\.?\s*(.+)/);
        
        if (optionMatch) {
          // Save previous option if exists
          if (currentOption) {
            options.push(currentOption);
          }
          
          // Start new option
          currentOption = {
            letter: optionMatch[1],
            text: optionMatch[2].trim(),
            rawText: optionMatch[2].trim(),
          };
        } else if (currentOption && line && !line.startsWith('<!--')) {
          // Continue previous option (multi-line)
          currentOption.text += ' ' + line;
          currentOption.rawText += ' ' + line;
        }
      }
      
      // Don't forget the last option
      if (currentOption) {
        options.push(currentOption);
      }
    }
  }
  
  // Format 3: Simple format without markers (fallback)
  // if (options.length === 0) {
  //   console.log("No options found with markers, trying simple format");
    
  //   const lines = message.split('\n');
  //   let currentOption = null;
    
  //   for (let i = 0; i < lines.length; i++) {
  //     const line = lines[i].trim();
      
  //     // Skip empty lines
  //     if (!line) continue;
      
  //     // Stop at HTML comments
  //     if (line.startsWith('<!--')) {
  //       if (currentOption) {
  //         options.push(currentOption);
  //         currentOption = null;
  //       }
  //       continue;
  //     }
      
  //     // Check for option patterns: A. text, - A. text, etc.
  //     const optionMatch = line.match(/^-?\s*([A-z])\.?\s*(.+)/);
      
  //     if (optionMatch) {
  //       // Save previous option if exists
  //       if (currentOption) {
  //         options.push(currentOption);
  //       }
        
  //       // Start new option
  //       currentOption = {
  //         letter: optionMatch[1],
  //         text: optionMatch[2].trim(),
  //         rawText: optionMatch[2].trim(),
  //       };
  //     } else if (currentOption && line && !line.startsWith('<!--')) {
  //       // Continue previous option (multi-line)
  //       currentOption.text += ' ' + line;
  //       currentOption.rawText += ' ' + line;
  //     }
  //   }
    
  //   // Don't forget the last option
  //   if (currentOption) {
  //     options.push(currentOption);
  //   }
  // }
  
  console.log("Final parsed options:", options);
  return options;
};

  function OptionButton({ option, onClick }) {
    const buttonRef = useRef(null);

    useEffect(() => {
      // Process MathJax for this specific button
      const timer = setTimeout(() => {
        if (buttonRef.current && window.MathJax) {
          try {
            window.MathJax.typesetPromise([buttonRef.current]).catch((err) => {
              console.warn("MathJax typesetting failed for option:", err);
            });
          } catch (error) {
            console.warn("MathJax error in option:", error);
          }
        }
      }, 100);

      return () => clearTimeout(timer);
    }, [option.text]);

    // Convert markdown to HTML for the option text
    // const optionHtml = marked.parse(`${option.letter}. ${option.text}`);

    const optionHtml = marked.parse(`${option.text}`);

    return (
      <button
        ref={buttonRef}
        className="chatbot-option-button"
        onClick={onClick}
        dangerouslySetInnerHTML={{ __html: optionHtml }}
      />
    );
  }

  const handleEditMessage = async (messageIndex) => {
    try {
      const cleanedEditedMessage = cleanUserInput(editedMessageText.trim()); // Clean edited message
    if (!cleanedEditedMessage) return;

      console.log("Editing message at index:", messageIndex);
      console.log(
        "Current counter at that index:",
        messageCounters[messageIndex]
      );

      // Update the user message in the array
      setChatMessage((prev) => {
        const updated = [...prev];
        updated[messageIndex] = cleanedEditedMessage;
        // Clear all messages after the edited message
        return updated.slice(0, messageIndex + 1);
      });

      // Clear all AI messages after the edited message index
      setAiMessages((prev) => {
        const updated = [...prev];
        return updated.slice(0, messageIndex);
      });

      // Keep counters up to the current message
      setMessageCounters((prev) => {
        return prev.slice(0, messageIndex + 1);
      });

      // Keep images up to the current message
      setMessageImages((prev) => {
        return prev.slice(0, messageIndex + 1);
      });

      // Clear feedback for current message and all messages below it
      setMessageFeedback((prev) => {
        const updated = { ...prev };

        // Remove feedback for all messages from current index onwards
        Object.keys(updated).forEach((key) => {
          const feedbackIndex = parseInt(key);
          if (feedbackIndex >= messageIndex) {
            delete updated[feedbackIndex];
          }
        });

        return updated;
      });

      // Clear message options for current message and below
      setMessageOptions((prev) => {
        return prev.slice(0, messageIndex);
      });

      // Get the counter for this message - it might be null
      const counterNum = messageCounters[messageIndex];

      if (counterNum === null || counterNum === undefined) {
        console.warn("Counter is null for edited message index:", messageIndex);
      }

      // Determine the chat mode for editing
      let editChatMode = currentChatMode;

      // If editing the first message (index 0) and current mode is solve_doubt, preserve it
      if (messageIndex === 0 && isFromSolveDoubts) {
        editChatMode = "solve_doubt";
        setCurrentChatMode("solve_doubt");
      }

      // Call API to re-generate response with edited message
      await fetchAiStreamForEdit(
        cleanedEditedMessage,
        chatId,
        editChatMode,
        true,
        counterNum,
        messageIndex
      );

      // Reset editing state
      setEditingMessageIndex(null);
      setEditedMessageText("");
    } catch (error) {
      console.error("Error editing message:", error);
    }
  };

  const fetchAiStreamForEdit = async (
    question,
    incomingChatId = null,
    chatMode = "direct",
    edited = true,
    counterNum = null,
    messageIndex = null
  ) => {
    // Always fetch student counter first and get the response directly
    const counterResponse = await fetchStudentCounter();

    // Check if user has reached daily limit using the direct response
    if (counterResponse.limitReached) {
      console.log(
        "Cannot edit message - daily limit reached",
        counterResponse.currentUsage,
        counterResponse.maxUsage
      );
      setShowLimitReachedScreen(true);
      return;
    }
    setAiStreaming(true);
    setAiStreamContent("");

    if (eventSourceRef.current) {
      eventSourceRef.current.close();
    }

    let url = `${OnboardingApiUrl}allyapi/get_stream_data?question=${encodeURIComponent(
      question
    )}&chat_mode=${chatMode}&edited=${edited}`;

    const pageType = getPageType();

    url += `&page_type=${pageType}`;

    if (incomingChatId) {
      url += `&chat_id=${encodeURIComponent(incomingChatId)}`;
    }

    if (counterNum !== null && counterNum !== undefined) {
      url += `&counter_num=${counterNum}`;
    } else {
      console.warn(
        "Editing message with null counter, skipping counter_num parameter"
      );
    }

    // Add question_id parameter when isReviewButtonAttemptText is true
//     if (review_my_attempt && isReviewButtonAttemptText && currentQuestionId) {
//       url += `&review_question_id
// =${encodeURIComponent(currentQuestionId)}`;
//       console.log("Added question_id to edit API call:", currentQuestionId);
//     }

    // Add auth token
    const auth_token = localStorage.getItem("accessToken");
    if (auth_token) {
      url += `&auth_token=${encodeURIComponent(auth_token)}`;
    }

    console.log("Final Edit API URL:", url);

    const es = new window.EventSource(url);
    eventSourceRef.current = es;
    es.addEventListener("done", (event) => {
      try {
        const dataObj = JSON.parse(event.data);
        if (dataObj.chat_id) {
          setChatId(dataObj.chat_id);
        }
        if (dataObj.event_status == "inTransit" && dataObj.message) {
          // Clean HTML comments from streaming content during edit
          const cleanedMessage = dataObj.message;
          setAiStreamContent((prev) => prev + cleanedMessage);
        }
        if (dataObj.event_status == "StreamCompleted") {
          const oldCounter = dataObj.msg_counter;
          const newCounter = dataObj.new_counter;
          const currentModeEdit = dataObj?.chat_mode || "guided";
          setCurrentChatMode(currentModeEdit);
          setStudentCounter((prev) => ({
            ...prev,
            currentUsage: newCounter,
          }));

          setMessageCounters((prev) => {
            const updated = [...prev];
            updated[messageIndex] = oldCounter ?? null;
            return updated;
          });
          es.close();
          setAiStreaming(false);

          setAiStreamContent((latestContent) => {
            const showHelpOptsMatch = latestContent.match(
              /<!--\s*show_help_opts:\s*(true|false)\s*-->/
            );
            const shouldHideActionButtons =
              showHelpOptsMatch && showHelpOptsMatch[1] === "true";

            const sessionEndMatch = latestContent.match(
              /<!--\s*session_end:\s*(true|false)\s*-->/
            );
            const isSessionEnd =
              sessionEndMatch && sessionEndMatch[1] === "true";

            if (shouldHideActionButtons) {
              console.log("Hiding action buttons");
              console.log("Match found:", showHelpOptsMatch);
              console.log("Raw content:", latestContent);
            } else {
              console.log("Not hiding action buttons");
              console.log("Match result:", showHelpOptsMatch);
            }

            // If session_end is true, show back button
            if (isSessionEnd) {
              setShowBackButton(true);
              setAiStreaming(true);
            }

            // If show_help_opts is true, hide the action buttons for this message
            if (shouldHideActionButtons) {
              setHideActionButtonsValue(true);
            } else {
              setHideActionButtonsValue(false);
            }

            // Check if content contains tables before processing
            const hasTable =
              latestContent.includes("<table>") ||
              (latestContent.includes("|") &&
                (latestContent.includes(":---") ||
                  latestContent.includes("---")));

            let finalContent = latestContent;
            let options = [];

            if (hasTable) {
              console.log(
                "Edit content has tables, preserving table structure"
              );
              options = parseOptionsFromMessage(latestContent);
              finalContent = latestContent
                .replace(
                  /(?:\n)?(?:- \*\*[A-Z]\.\*\* .+?(?=\n- \*\*[A-Z]\.\*\*|\n---|$))+/gs,
                  ""
                )
                .replace(
                  /<!--[\s\S]*?-->/g, // Remove HTML comments
                  ""
                )
                .trim();
            } else {
              options = parseOptionsFromMessage(latestContent);
              finalContent = cleanResponseText(latestContent);
            }

            setAiMessages((prev) => {
              const updated = [...prev];
              updated[messageIndex] = finalContent; // Use preserved content
              return updated;
            });

            if (options.length > 0) {
              setMessageOptions((prev) => {
                const updated = [...prev];
                updated[messageIndex] = options;
                return updated;
              });
            }

            return "";
          });
        }
      } catch (err) {
        // Also clean HTML comments from raw event data during edit
        const cleanedEventData = event.data.replace(/<!--[\s\S]*?-->/g, "");
        setAiStreamContent((prev) => prev + cleanedEventData);
      }
    });
    es.onerror = (error) => {
      console.error("Edit SSE Error:", error);
      es.close();
      setAiStreaming(false);
      setAiStreamContent("");

      setMessageCounters((prev) => {
        const updated = [...prev];
        updated[messageIndex] = null;
        return updated;
      });
    };

    es.onopen = () => {};
  };

  console.log("AI aiMessagesaiMessages:", aiMessages);

  const toggleAiSettings = (e) => {
    if (e) {
      e.stopPropagation();
    }
    setAiSettingsOpen((v) => !v);
  };
  // Close AI settings dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (aiSettingsOpen && !event.target.closest(".ai-settings-container")) {
        setAiSettingsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [aiSettingsOpen]);

  const handleNewChat = () => {
    // Clear all chat-related states to start fresh
    console.log("Clearing all ChatBot states");

    setCurrentPageType(null);
    setHideActionButtons({});
    setIsExpanded(false);
    // Clear all chat-related states
    setShowLimitReachedScreen(false);
    setCopyFeedback({}); // Add this line
    setShareCopyFeedback(false); // Add this line

    setShowImageModal(false);
    setModalImageSrc("");

    setChatMessage([]);
    setAiMessages([]);
    setHideActionButtonsValue(false);
    setShowBackButton(false);
    setAiStreamContent("");
    setAiStreaming(false);
    setChatMessageInput("");
    setShowAttachmentMenu(false);
    setShowFeedbackModal(false);
    setSelectedFeedbackOptions([]);
    setAdditionalFeedback("");
    setMessageImages([]);
    setMessageFeedback({});
    setMessageCounters([]);
    SetExploreKnowledge(false);
    setChatId(null);
    clearImageAfterSending();
    setMessageOptions([]);

    // Clear image-related states
    setImageError("");
    setSelectedImage(null);
    setImageUrl("");
    setIsImageLoading(false);

    // Clear feedback-related states
    setShowFeedbackScreen(false);
    setFeedbackMessageIndex(null);
    setIsSubmittingFeedback(false);

    // Clear editing states
    setEditingMessageIndex(null);
    setEditedMessageText("");

    // Clear UI states
    setAiSettingsOpen(false);
    setChatInputError("");
    setIsLoader(false);

    // Clear chat history and sharing states
    setChatHistory([]);
    setIsLoadingChatHistory(false);
    setShowDeletePopup(false);
    setShowSharePopup(false);
    setChatIdToDelete(null);
    setShareInput("");

    // Clear chat rename states
    setIsEditingChatName(null);
    setEditChatName("");

    // Clear review-specific states
    setReviewQuestionAsked(false);

    // Clear loading message state
    setLoadingMessageIndex(0);

    // Clear file input if it exists
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    // Close any existing EventSource connections
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
      eventSourceRef.current = null;
    }

    // Reset refs
    currentQuestionIdxRef.current = 0;

    console.log("New chat started - back to first screen");
  };

  useEffect(() => {
  if (review_my_attempt && isOpen) {
    // Scroll to bottom when review mode is active and component is open
    const scrollTimer = setTimeout(() => {
      requestAnimationFrame(() => {
        setTimeout(() => scrollToBottom(), 100);
      });
    }, 200);

    return () => clearTimeout(scrollTimer);
  }
}, [review_my_attempt, isOpen, currentQuestionText, lwaCloneData]);

  const currentQuestionIdxRef = useRef(chatMessage.length);

  const fetchLwaCloneQuestion = async (questionId) => {
    try {
      console.log("Fetching LWA clone question for ID:", questionId);

      const response = await getLwaCloneQuestion(
        questionId,
        "similar_question"
      );
      console.log("LWA clone question response:", response);

      if (response?.status?.toLowerCase() === "success" && response.data) {
        // Store the LWA clone question data
        setLwaCloneData(response.data);
        console.log("LWA clone question data stored:", response.data);
      } else {
        console.warn("No LWA clone question data found or API returned error");
        setLwaCloneData(null);
      }

      setTimeout(() => {
        requestAnimationFrame(() => {
          setTimeout(() => scrollToBottom(), 150);
        });
      }, 300);

    } catch (error) {
      console.error("Failed to fetch LWA clone question:", error);
      setLwaCloneData(null);
    }
  };

  const handleLwaOptionSelect = (optionIndex, optionText) => {
    // Prevent selection if already selected or AI is streaming
    if (lwaOptionSelected || aiStreaming) {
      return;
    }

    console.log("LWA option selected:", { optionIndex, optionText });

    // Mark that an option has been selected
    setLwaOptionSelected(true);

    // Create the question message from the selected option
    const selectedText = `${optionText}`;
// Create dynamic message with option letter only
  const optionLetter = String.fromCharCode(65 + optionIndex); // A, B, C, D...
  const dynamicMessage = `I've selected option ${optionLetter}`;

    // Add the selected option as a chat message
    setChatMessage([dynamicMessage]);
    setMessageCounters([null]);
    setMessageImages([null]);

    // Call the specific API for LWA option selection with the required parameters
    fetchAiStreamWithLwaOption(optionIndex);
  };


  const cleanUserInput = (input) => {
  return input
    .replace(/<!--[\s\S]*?-->/g, '') // Remove HTML comments
    .trim(); // Remove extra whitespace
};

  const fetchAiStreamWithLwaOption = async (selectedOptionIndex) => {
    // Always fetch student counter first and get the response directly
    const counterResponse = await fetchStudentCounter();

    // Check if user has reached daily limit using the direct response
    if (counterResponse.limitReached) {
      console.log(
        "Cannot make LWA API call - daily limit reached",
        counterResponse.currentUsage,
        counterResponse.maxUsage
      );
      setShowLimitReachedScreen(true);
      return;
    }
    setAiStreaming(true);
    setAiStreamContent("");
    currentQuestionIdxRef.current = chatMessage.length;
    console.log("Current question index:", currentQuestionIdxRef.current);

    if (eventSourceRef.current) {
      eventSourceRef.current.close();
    }

    // Build URL with the specific parameters for LWA option selection
    let url = `${OnboardingApiUrl}allyapi/get_stream_data?review_question_id=${encodeURIComponent(
      lwaCloneData?.question_id
    )}&chat_mode=guided&page_type=similar_question&option_selected=${selectedOptionIndex}`;

    // Add chat_id if available
    if (chatId) {
      url += `&chat_id=${encodeURIComponent(chatId)}`;
    }

    // Add image URL to the request if available
    if (imageUrl) {
      url += `&image_url=${encodeURIComponent(imageUrl)}`;
    }

    // Add auth token
    const auth_token = localStorage.getItem("accessToken");
    if (auth_token) {
      url += `&auth_token=${encodeURIComponent(auth_token)}`;
    }

    console.log("LWA Option Selection API URL:", url);

    const es = new window.EventSource(url);
    eventSourceRef.current = es;
    es.addEventListener("done", (event) => {
    try {
      const dataObj = JSON.parse(event.data);
      if (dataObj.chat_id) {
        setChatId(dataObj.chat_id);
      }
      if (dataObj.event_status == "inTransit" && dataObj.message) {
        setAiStreamContent((prev) => {
          // Clean HTML comments from streaming content
          const cleanedMessage = dataObj.message;
          const newContent = prev + cleanedMessage;
          requestAnimationFrame(() => {
            setTimeout(() => scrollToBottom(), 150);
          });
          return newContent;
        });
      }
      if (dataObj.event_status == "StreamCompleted") {
        const oldCounter = dataObj.msg_counter;
        const newCounter = dataObj.new_counter;

        setStudentCounter((prev) => ({
          ...prev,
          currentUsage: newCounter,
        }));

        setMessageCounters((prev) => {
          const updated = [...prev];
          const targetIndex = currentQuestionIdxRef.current;
          console.log(
            "Updating counter at index:",
            targetIndex,
            "with value:",
            oldCounter
          );
          updated[targetIndex] = oldCounter ?? null;
          return updated;
        });

        es.close();
        setAiStreaming(false);

        setAiStreamContent((latestContent) => {
          // IMPORTANT: Process HTML comments BEFORE cleaning for LWA responses
          const showHelpOptsMatch = latestContent.match(
            /<!--\s*show_help_opts:\s*(true|false)\s*-->/
          );
          const shouldHideActionButtons =
            showHelpOptsMatch && showHelpOptsMatch[1] === "true";

          const sessionEndMatch = latestContent.match(
            /<!--\s*session_end:\s*(true|false)\s*-->/
          );
          const isSessionEnd =
            sessionEndMatch && sessionEndMatch[1] === "true";

          console.log("LWA Response - Processing flags:", {
            showHelpOptsMatch,
            shouldHideActionButtons,
            sessionEndMatch,
            isSessionEnd,
            rawContent: latestContent
          });

          // If session_end is true, show back button
          if (isSessionEnd) {
            setShowBackButton(true);
            setAiStreaming(true);
          }

          // If show_help_opts is true, show the action buttons for this message
          if (shouldHideActionButtons) {
            console.log("LWA: Setting hideActionButtonsValue to true");
            setHideActionButtonsValue(true);
          } else {
            console.log("LWA: Setting hideActionButtonsValue to false");
            setHideActionButtonsValue(false);
          }

          // Process options and clean content
          const options = parseOptionsFromMessage(latestContent);
          const cleanedContent = cleanResponseText(latestContent);

          setAiMessages((prev) => {
            const updated = [...prev];
            updated[currentQuestionIdxRef.current] = cleanedContent;
            return updated;
          });

          if (options.length > 0) {
            setMessageOptions((prev) => {
              const updated = [...prev];
              updated[currentQuestionIdxRef.current] = options;
              return updated;
            });
          }

          requestAnimationFrame(() => {
            setTimeout(() => scrollToBottom(), 150);
          });
          return "";
        });

        clearImageAfterSending();
      }
    } catch (err) {
      setAiStreamContent((prev) => prev + event.data);
    }
  });

    es.onerror = (error) => {
      console.error("LWA Option SSE Error:", error);
      es.close();
      setAiStreaming(false);

      // Reset LWA option selection on error
      setLwaOptionSelected(false);

      setMessageCounters((prev) => {
        const updated = [...prev];
        updated[currentQuestionIdxRef.current] = null;
        return updated;
      });
      setAiMessages((prev) => {
        const updated = [...prev];
        updated[currentQuestionIdxRef.current] = "";
        return updated;
      });
      setAiStreamContent("");

      console.log("Error occurred while fetching LWA option AI response");
    };

    es.onopen = () => {};
  };
  const fetchAiStream = async (
    question = null,
    incomingChatId = null,
    chatMode = "direct"
  ) => {
    // Always fetch student counter first and get the response directly
    const counterResponse = await fetchStudentCounter();

    // Check if user has reached daily limit using the direct response
    if (counterResponse.limitReached) {
      console.log(
        "Cannot make API call - daily limit reached",
        counterResponse.currentUsage,
        counterResponse.maxUsage
      );
      setShowLimitReachedScreen(true);
      return;
    }

    setAiStreaming(true);
    setAiStreamContent("");
    currentQuestionIdxRef.current = chatMessage.length;
    console.log("Current question index:", currentQuestionIdxRef.current);
    console.log("Message counters length before:", messageCounters.length);

    if (eventSourceRef.current) {
      eventSourceRef.current.close();
    }

    let url = "";

    // Use props directly instead of state to avoid timing issues
    const isInitialReviewCall =
      review_my_attempt &&
      currentQuestionId &&
      !question &&
      chatMessage.length < 1;

    console.log("Review check:", {
      review_my_attempt,
      currentQuestionId,
      question,
      chatMessageLength: chatMessage.length,
      isInitialReviewCall,
      reviewQuestionAsked,
    });

    // Check if coming from review mode (but not LWA option selection)
    if (isInitialReviewCall && !isReviewButtonAttemptText) {
      // Use question_id for review mode with guided chat mode
      console.log("In review mode, using question_id:", currentQuestionId);
      url = `${OnboardingApiUrl}allyapi/get_stream_data?review_question_id=${encodeURIComponent(
        currentQuestionId
      )}&chat_mode=guided&page_type=review_attempt`;
      console.log("Review mode URL:", url);
    } else {
      console.log("In normal/follow-up mode, using question text:", question);
      // Normal mode or follow-up questions - use question text
      url = `${OnboardingApiUrl}allyapi/get_stream_data?question=${encodeURIComponent(
        question
      )}&chat_mode=${chatMode}`;

      // For LWA mode follow-up questions, add review_question_id
      if (
        isInitialReviewCall &&
        isReviewButtonAttemptText &&
        currentQuestionId
      ) {
        url += `&review_question_id=${encodeURIComponent(currentQuestionId)}`;
      }

      console.log("Normal/Follow-up mode URL:", url);
    }

    if (incomingChatId) {
      url += `&chat_id=${encodeURIComponent(incomingChatId)}`;
    }

    // Add image URL to the request if available
    if (imageUrl) {
      url += `&image_url=${encodeURIComponent(imageUrl)}`;
    }

    // Add additional review mode parameters for initial call
    if (isInitialReviewCall && !isReviewButtonAttemptText) {
      if (selectedOption !== null && selectedOption !== undefined) {
        url += `&option_selected=${selectedOption}`;
      }
    }

    // Add page_type based on the current mode/screen
    const pageType = getPageType();

    url += `&page_type=${pageType}`;

    // Add auth token
    const auth_token = localStorage.getItem("accessToken");
    if (auth_token) {
      url += `&auth_token=${encodeURIComponent(auth_token)}`;
    }

    console.log("Final API URL:", url);

    const es = new window.EventSource(url);
    eventSourceRef.current = es;

    es.addEventListener("done", (event) => {
      try {
        const dataObj = JSON.parse(event.data);
        if (dataObj.chat_id) {
          setChatId(dataObj.chat_id);
        }
        if (dataObj.event_status == "inTransit" && dataObj.message) {
          setAiStreamContent((prev) => {
            // Clean the incoming message chunk of HTML comments
            // const cleanedMessage = dataObj.message.replace(/<!--[\s\S]*?-->/g, "");
            const cleanedMessage = dataObj.message;
            const newContent = prev + cleanedMessage;
            requestAnimationFrame(() => {
              setTimeout(() => scrollToBottom(), 150);
            });
            return newContent;
          });
        }
        if (dataObj.event_status == "StreamCompleted") {
          setReviewQuestionAsked(false); // Reset after completion
          const oldCounter = dataObj.msg_counter;
          const newCounter = dataObj.new_counter;

          setStudentCounter((prev) => ({
            ...prev,
            currentUsage: newCounter,
          }));

          setMessageCounters((prev) => {
            const updated = [...prev];
            const targetIndex = currentQuestionIdxRef.current;
            console.log(
              "Updating counter at index:",
              targetIndex,
              "with value:",
              oldCounter
            );
            updated[targetIndex] = oldCounter ?? null;
            return updated;
          });

          es.close();
          setAiStreaming(false);
          setAiStreamContent((latestContent) => {
            // IMPORTANT: Check for flags in the RAW content BEFORE any cleaning
            const showHelpOptsMatch = latestContent.match(
              /<!--\s*show_help_opts:\s*(true|false)\s*-->/
            );
            const shouldHideActionButtons =
              showHelpOptsMatch && showHelpOptsMatch[1] === "true";

            const sessionEndMatch = latestContent.match(
              /<!--\s*session_end:\s*(true|false)\s*-->/
            );
            const isSessionEnd =
              sessionEndMatch && sessionEndMatch[1] === "true";

            if (shouldHideActionButtons) {
              console.log("Hiding action buttons");
              console.log("Match found:", showHelpOptsMatch);
              console.log("Raw content:", latestContent);
            } else {
              console.log("Not hiding action buttons");
              console.log("Match result:", showHelpOptsMatch);
            }

            // If session_end is true, show back button
            if (isSessionEnd) {
              setShowBackButton(true);
              setAiStreaming(true);
            }

            // If show_help_opts is true, show the action buttons for this message
            if (shouldHideActionButtons) {
              setHideActionButtonsValue(true);
            } else {
              setHideActionButtonsValue(false);
            }

            // Check if content contains tables before processing
            const hasTable =
              latestContent.includes("<table>") ||
              (latestContent.includes("|") &&
                (latestContent.includes(":---") ||
                  latestContent.includes("---")));

            let finalContent = latestContent;
            let options = [];

            if (hasTable) {
              console.log("Content has tables, preserving table structure");
              // For content with tables, only parse options but don't clean the response
              options = parseOptionsFromMessage(latestContent);

              // Only remove options section, but preserve tables
              finalContent = latestContent
                .replace(
                  /(?:\n)?(?:- \*\*[A-Z]\.\*\* .+?(?=\n- \*\*[A-Z]\.\*\*|\n---|$))+/gs,
                  ""
                )
                .trim();
            } else {
              // For content without tables, use normal processing
              options = parseOptionsFromMessage(latestContent);
              finalContent = cleanResponseText(latestContent);
            }

            setAiMessages((prev) => {
              const updated = [...prev];
              updated[currentQuestionIdxRef.current] = finalContent;
              return updated;
            });

            if (options.length > 0) {
              setMessageOptions((prev) => {
                const updated = [...prev];
                updated[currentQuestionIdxRef.current] = options;
                return updated;
              });
            }

            requestAnimationFrame(() => {
              setTimeout(() => scrollToBottom(), 150);
            });
            clearImageAfterSending();
            return "";
          });

          clearImageAfterSending();
        }
      } catch (err) {
        setAiStreamContent((prev) => prev + event.data);
      }
    });

    es.onerror = (error) => {
      console.error("SSE Error:", error);
      es.close();
      setAiStreaming(false);

      setMessageCounters((prev) => {
        const updated = [...prev];
        updated[currentQuestionIdxRef.current] = null;
        return updated;
      });
      setAiMessages((prev) => {
        const updated = [...prev];
        updated[currentQuestionIdxRef.current] = "";
        return updated;
      });
      setAiStreamContent("");

      console.log("Error occurred while fetching AI response");
    };

    es.onopen = () => {};
  };

  useEffect(() => {
    console.log("Array lengths:", {
      chatMessage: chatMessage.length,
      messageCounters: messageCounters.length,
      messageImages: messageImages.length,
      aiMessages: aiMessages.length,
    });
    console.log("MessageCounters:", messageCounters);
  }, [chatMessage, messageCounters, messageImages, aiMessages]);

  // Add function to handle option selection
  const handleOptionSelect = (option, messageIndex) => {
    // const selectedText = `${option.letter}. ${option.text}`;
    // const selectedText = option.text;
const selectedText = cleanUserInput(option.text);
    setChatMessage((prev) => [...prev, selectedText]);

    setMessageCounters((prev) => [...prev, null]);
    setMessageImages((prev) => [...prev, null]); // This should be null for option selections

    // Clear image state when selecting an option since it's text-only
    clearImageAfterSending();

    fetchAiStream(selectedText, chatId, currentChatMode);
  };

  const clearImageAfterSending = () => {
    setSelectedImage(null);
    setImageUrl("");
    setImageError("");
    setIsImageLoading(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleFeedbackOptionSelect = (optionKey) => {
    setSelectedFeedbackOptions((prev) => {
      // If option is already selected, remove it (toggle off)
      if (prev.includes(optionKey)) {
        return prev.filter((key) => key !== optionKey);
      } else {
        // If option is not selected, add it (toggle on)
        return [...prev, optionKey];
      }
    });
  };
  const handleDislikeClick = (messageIndex) => {
    // If already disliked, send -1 to remove the dislike
    if (messageFeedback[messageIndex] === 0) {
      handleChatFeedback(-1, messageIndex, "feedback_removed", chatId);
      return;
    }

    // If not disliked or previously liked, go to feedback screen
    setFeedbackMessageIndex(messageIndex);
    setShowFeedbackScreen(true);
    setSelectedFeedbackOptions([]);
    setAdditionalFeedback("");
  };

  const handleLikeClick = (messageIndex) => {
    // If already liked, send -1 to remove the like
    if (messageFeedback[messageIndex] === 1) {
      handleChatFeedback(-1, messageIndex, "feedback_removed", chatId);
      return;
    }

    // If not liked or previously disliked, set like
    handleChatFeedback(1, messageIndex, "", chatId);
  };

  const handleSubmitFeedback = async () => {
    setIsSubmittingFeedback(true);
    try {
      // Map keys to actual feedback text for API
      const feedbackTextMap = {
        "didnt-understand": "Didn't understand the explanation",
        "dont-like-style": "Don't like the style",
        "answer-incorrect": "Answer is incorrect",
        "language-confusing": "Language is confusing",
        "not-related": "Not related to my question",
      };

      // Convert selected keys to actual text
      const feedbackTexts = selectedFeedbackOptions.map(
        (key) => feedbackTextMap[key]
      );
      const feedbackText =
        feedbackTexts.join(", ") +
        (additionalFeedback ? ` - ${additionalFeedback}` : "");

      // Call the feedback API with dislike (0) and feedback text
      await handleChatFeedback(0, feedbackMessageIndex, feedbackText, chatId);

      console.log("Feedback submitted successfully");
    } catch (error) {
      console.error("Error submitting feedback:", error);
    } finally {
      setIsSubmittingFeedback(false);
      // Close feedback screen and reset states
      setShowFeedbackScreen(false);

      // Scroll to the specific message after submission
      setTimeout(() => {
        const messageElements = document.querySelectorAll(
          ".chatbot-message.ai-message"
        );
        const targetMessage = messageElements[feedbackMessageIndex];

        if (targetMessage && chatMessagesRef.current) {
          // Scroll the target message into view
          targetMessage.scrollIntoView({
            behavior: "smooth",
            block: "end",
          });
        } else {
          // Fallback: scroll to bottom if message not found
          scrollToBottom();
        }
      }, 100);

      // Reset states after scrolling
      setTimeout(() => {
        setFeedbackMessageIndex(null);
        setSelectedFeedbackOptions([]);
        setAdditionalFeedback("");
      }, 500);
    }
  };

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
      processEnvironments: true,
    },
    options: {
      skipHtmlTags: ["script", "noscript", "style", "textarea", "pre"],
    },
  };

  function MarkdownWithMath({ content }) {
    const containerRef = useRef(null);
    useEffect(() => {
      if (containerRef.current) {
        const ulElements = containerRef.current.querySelectorAll("ul");
        ulElements.forEach((ul) => {
          ul.style.marginLeft = "22px";
          ul.style.paddingLeft = "0";
        });
        const olElements = containerRef.current.querySelectorAll("ol");
        olElements.forEach((ol) => {
          ol.style.marginLeft = "22px";
          ol.style.paddingLeft = "0";
        });
        // Style table wrapper divs for better control
        const tableWrappers =
          containerRef.current.querySelectorAll(".table-wrapper");
        tableWrappers.forEach((wrapper) => {
          wrapper.style.overflowX = "auto";
          wrapper.style.margin = "15px 0";
          wrapper.style.borderRadius = "8px";
          wrapper.style.border = "1px solid #E0E0E0";
          wrapper.style.backgroundColor = "#fff";
        });
        // Add minimal table styling for borders only
        const tableElements = containerRef.current.querySelectorAll("table");
        tableElements.forEach((table) => {
          table.style.borderCollapse = "collapse";
          table.style.border = "none"; // Remove border since wrapper has it
          table.style.margin = "0";
          table.style.width = "100%";
          table.style.minWidth = "400px"; // Ensure minimum width for readability
        });
        const thElements = containerRef.current.querySelectorAll("th");
        thElements.forEach((th) => {
          th.style.border = "1px solid #ddd";
          th.style.padding = "12px 8px";
          th.style.textAlign = "left";
          th.style.backgroundColor = "#F8F9FA";
          th.style.fontWeight = "bold";
          th.style.fontSize = "14px";
          th.style.color = "#495057";
        });
        const tdElements = containerRef.current.querySelectorAll("td");
        tdElements.forEach((td) => {
          td.style.border = "1px solid #ddd";
          td.style.padding = "10px 8px";
          td.style.textAlign = "left";
          td.style.fontSize = "14px";
          td.style.color = "#333";
        });
        // Add hover effect for table rows
        const trElements = containerRef.current.querySelectorAll("tbody tr");
        trElements.forEach((tr) => {
          tr.addEventListener("mouseenter", () => {
            tr.style.backgroundColor = "#F5F5F5";
          });
          tr.addEventListener("mouseleave", () => {
            tr.style.backgroundColor = "transparent";
          });
        });
      }
      const timer = setTimeout(() => {
        if (containerRef.current && window.MathJax) {
          try {
            window.MathJax.typesetPromise([containerRef.current]).catch((err) =>
              console.warn("MathJax typesetting failed:", err)
            );
          } catch (error) {
            console.warn("MathJax error:", error);
          }
        }
      }, 100);
      return () => clearTimeout(timer);
    }, [content]);

    // Function to process content and handle tables
    const processContent = (text) => {
      // Check if content has table-like structure
      const hasTable =
        text.includes("|") && (text.includes(":---") || text.includes("---"));
      if (hasTable) {
        console.log("Processing table content:", text);
        // Try marked first
        let processed = marked.parse(text);
        // If marked didn't create table tags, try manual processing
        if (!processed.includes("<table>")) {
          console.log("Marked didn't create table, trying manual conversion");
          // Simple table regex for the specific format in your response
          const tableRegex =
            /(\|[^|\n]*\|[\s]*\n)(\|[\s]*:?-+:?[\s]*\|[\s]*:?-+:?[\s]*\|[\s]*:?-+:?[\s]*\|[\s]*\n)((\|[^|\n]*\|[\s]*\n)*)/g;
          processed = text.replace(
            tableRegex,
            (match, header, separator, rows) => {
              console.log("Converting table:", { header, separator, rows });
              // Parse header
              const headerCells = header
                .trim()
                .replace(/^\||\|$/g, "") // Remove leading/trailing |
                .split("|")
                .map((cell) => cell.trim());
              // Parse rows
              const rowsData = rows
                .trim()
                .split("\n")
                .filter((row) => row.trim())
                .map((row) =>
                  row
                    .trim()
                    .replace(/^\||\|$/g, "") // Remove leading/trailing |
                    .split("|")
                    .map((cell) => cell.trim())
                );
              // Generate HTML table wrapped in a div
              let tableHtml =
                '<div class="table-wrapper">\n<table>\n<thead>\n<tr>\n';
              headerCells.forEach((cell) => {
                tableHtml += `<th>${cell}</th>\n`;
              });
              tableHtml += "</tr>\n</thead>\n<tbody>\n";
              rowsData.forEach((row) => {
                tableHtml += "<tr>\n";
                row.forEach((cell) => {
                  tableHtml += `<td>${cell}</td>\n`;
                });
                tableHtml += "</tr>\n";
              });
              tableHtml += "</tbody>\n</table>\n</div>\n";
              console.log("Generated wrapped table HTML:", tableHtml);
              return tableHtml;
            }
          );
          // Parse the rest with marked
          processed = marked.parse(processed);
        } else {
          // If marked created tables, wrap them in divs
          processed = processed.replace(
            /<table>/g,
            '<div class="table-wrapper"><table>'
          );
          processed = processed.replace(/<\/table>/g, "</table></div>");
        }
        return processed;
      }
      // For non-table content, use marked normally
      return marked.parse(text);
    };

    const html = processContent(content);

    return (
      <MathJaxContext config={mathJaxConfig}>
        <div
          ref={containerRef}
          className="message-content"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </MathJaxContext>
    );
  }
  const cleanTextForCopy = (text) => {
    return text
      .replace(/[#*_`]/g, "") // Remove markdown formatting
      .replace(/\$\$([^$]*?)\$\$/g, "$1") // Remove display math delimiters $$...$$
      .replace(/\$([^$]*?)\$/g, "$1") // Remove inline math delimiters $...$
      .replace(/\\?\[([^\]]*?)\\\]/g, "$1") // Remove \[...\] delimiters
      .replace(/\\?\(([^\)]*?)\\\)/g, "$1") // Remove \(...\) delimiters
      .replace(/\$/g, "") // Remove any remaining $ symbols
      .replace(/\\\(/g, "") // Remove any remaining \(
      .replace(/\\\)/g, "") // Remove any remaining \)
      .replace(/\\\[/g, "") // Remove any remaining \[
      .replace(/\\\]/g, "") // Remove any remaining \]
      .trim(); // Remove extra whitespace
  };
  // Close attachment menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        showAttachmentMenu &&
        !event.target.closest(".attachment-container")
      ) {
        setShowAttachmentMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showAttachmentMenu]);

  const handleCuriosityClick = (question) => {
    if (aiStreaming) return;
     const cleanedQuestion = cleanUserInput(question);
  
    setChatMessage((prev) => [...prev, cleanedQuestion]);
    setMessageCounters((prev) => [...prev, null]);
    setMessageImages((prev) => [...prev, null]);
    fetchAiStream(question, chatId, currentChatMode);
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="popup-overlay"
        // onClick={() => {
        //   onToggle();
        //   handleNewChat();
        // }}
      >
        <div
          className={`ai-chat-card ${className} ${isExpanded ? 'expanded' : ''}`}
          style={{ ...style, width: isExpanded ? '100%' : '50%' }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="ai-panel-header">


            <div>

              <button
                className="ai-collapse-button"
                onClick={() => setIsExpanded(false)}
                style={{ display: isExpanded ? 'block' : 'none' }}
              >
                <Image
                  src={Arrowcollapse}
                  alt="Screen collapse"
                  width={20}
                  height={20}
                />
              </button>

              <button
                className="ai-expand-button"
                onClick={() => setIsExpanded(true)}
                style={{ display: isExpanded ? 'none' : 'block' }}
              >
                <Image
                  src={Arrowexpand}
                  alt="Screen expand"
                  width={20}
                  height={20}
                />
              </button>

            </div>
            <div className="ai-header-content">
              <div 
                className="ai-header-icon" 
                onClick={!ExploreKnowledge && !review_my_attempt ? handleAllyProfileOpen : undefined}
                style={{ 
                  cursor: !ExploreKnowledge && !review_my_attempt ? 'pointer' : 'default'
                }}
              >
                <Image
                  src={chatIconUrl?.icon_url || headerIcon}
                  alt="Header Icon"
                  width={35}
                  height={35}
                />
              </div>
              <span>{headerTitle}</span>
              {/* !ExploreKnowledge && !review_my_attempt ?  */}
              <div 
                className="ai-header-icon" 
                onClick={ !aiStreaming ? handleAllyProfileOpen : undefined}
                style={{ 
                  cursor: !aiStreaming ? 'pointer' : 'default' 
                }}
              >
                <Image
                  src={Editallyicon}
                  alt="Header Icon"
                  width={20}
                  height={20}
                />
              </div>
            </div>
            <div className="ai-header-btns">
              {!review_my_attempt && !showLimitReachedScreen &&(
                <div className="ai-settings-container">
                  <button
                    className="ai-settings"
                    disabled={aiStreaming}
                    style={{
                      cursor: aiStreaming ? "not-allowed" : "pointer",
                    }}
                    onClick={() => {
                      if (aiStreaming) return;
                      toggleAiSettings();
                      loadAllChats();
                    }}
                    aria-label="Open AI settings"
                  >
                    <IoReorderThree />
                  </button>

                  {aiSettingsOpen && (
                    <div className="ai-settings-dropdown">
                      <div>
                        <button
                          className="ai-newchat-option"
                          disabled={aiStreaming}
                          style={{
                            cursor: aiStreaming ? "not-allowed" : "pointer",
                          }}
                          onClick={() => {
                            if (aiStreaming) return;
                            handleNewChat();
                          }}
                        >
                          <Image
                            src={Chatbotnewchat}
                            alt="New Chat Icon"
                            width={20}
                            height={20}
                          />
                          New Chat
                        </button>
                      </div>
                      <div className="ai-settings-section">
                        <h3>Chats</h3>
                        {chatHistory.length > 0 && (
                          <div className="chat-history-list">
                            {chatHistory.map((chat, index) => (
                              <button
                                key={chat.chat_id}
                                className="ai-settings-option chat-history-item"
                                disabled={aiStreaming}
                                style={{
                                  cursor: aiStreaming
                                    ? "not-allowed"
                                    : "pointer",
                                }}
                              >
                                {isEditingChatName === chat.chat_id ? (
                                  <div
                                    className="chat-rename-container"
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                      gap: "8px",
                                      width: "100%",
                                    }}
                                  >
                                    <input
                                      type="text"
                                      value={editChatName}
                                      onChange={(e) =>
                                        setEditChatName(e.target.value)
                                      }
                                      className="chat-rename-input"
                                      disabled={aiStreaming}
                                      style={{
                                        flex: 1,
                                        padding: "4px 8px",
                                        border: "1px solid #ddd",
                                        borderRadius: "4px",
                                        fontSize: "12px",
                                        outline: "none",
                                      }}
                                      autoFocus
                                      onKeyDown={(e) => {
                                        if (aiStreaming) return;
                                        if (e.key === "Enter") {
                                          handleSaveRename(chat.chat_id);
                                        } else if (e.key === "Escape") {
                                          handleCancelRename();
                                        }
                                      }}
                                    />
                                    <button
                                      onClick={() => {
                                        if (aiStreaming) return;
                                        handleSaveRename(chat.chat_id);
                                      }}
                                      disabled={aiStreaming}
                                      style={{
                                        padding: "4px",
                                        background: "#4CAF50",
                                        color: "white",
                                        border: "none",
                                        borderRadius: "3px",
                                        fontSize: "10px",
                                        cursor: "pointer",
                                      }}
                                    >
                                      ✓
                                    </button>
                                    <button
                                      onClick={() => {
                                        if (aiStreaming) return;
                                        handleCancelRename();
                                      }}
                                      disabled={aiStreaming}
                                      style={{
                                        padding: "4px",
                                        background: "#f44336",
                                        color: "white",
                                        border: "none",
                                        borderRadius: "3px",
                                        fontSize: "10px",
                                        cursor: "pointer",
                                      }}
                                    >
                                      ✕
                                    </button>
                                  </div>
                                ) : (
                                  <>
                                    <span
                                      className="chat-name"
                                      onClick={() => {
                                        if (aiStreaming) return;
                                        loadSpecificChat(chat.chat_id);
                                      }}
                                    >
                                      {chat.chat_name || `Chat ${index + 1}`}
                                    </span>

                                    <div className="ai-chatedit">
                                      <button
                                        onClick={() => {
                                          if (aiStreaming) return;
                                          handleEditChatClick(chat);
                                        }}
                                        disabled={aiStreaming}
                                      >
                                        <Image
                                          src={Chatbotchatedit}
                                          alt="Chatbot Edit"
                                          width={15}
                                          height={15}
                                        />
                                      </button>

                                      <button
                                        onClick={() => {
                                          if (aiStreaming) return;
                                          handleShareClick(chat.chat_id);
                                        }}
                                        disabled={aiStreaming}
                                      >
                                        <Image
                                          src={Chatbotshare}
                                          alt="Chatbot Share"
                                          width={15}
                                          height={15}
                                        />
                                      </button>

                                      <button
                                        onClick={() => {
                                          if (aiStreaming) return;
                                          handleDeleteClick(chat.chat_id);
                                        }}
                                        disabled={aiStreaming}
                                      >
                                        <Image
                                          src={Chatbotdelete}
                                          alt="Chatbot Delete"
                                          width={15}
                                          height={15}
                                        />
                                      </button>
                                    </div>
                                  </>
                                )}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
              <button
                className="ai-close"
                onClick={() => {
                  onToggle();
                  handleNewChat();
                }}
                aria-label="Close AI panel"
              >
                <RxCross2 />
              </button>
            </div>
          </div>

          {/* Middle Section */}
          <div className="ai-panel-middle">
            <div className="ai-queries-section">
              <div className="ai-queries-content">
                <div className="ai-star-icon">
                  <Image
                    src={ChatbotStar}
                    alt="Star Icon"
                    width={20}
                    height={20}
                  />
                </div>
                <span className="ai-queries-text">
                  {studentCounter.currentUsage}/{studentCounter.maxUsage}{" "}
                  queries used today
                </span>
              </div>
              {!userData?.plan_access?.chat_bot_access && (
              <button className="ai-subscribe-btn" 
              disabled={aiStreaming}
              style={{cursor: aiStreaming ? "not-allowed" : "pointer"}}
              onClick={()=>{
                  // Close the chatbot
                    onToggle();
                    handleNewChat();

                if(userData?.is_valid_plan && userData?.plan_access?.chat_bot_access){ 

                    console.log("Upgrade button clicked");
                    }else{
                      if(userData?.is_b2c){
                       
                         if(userData?.subscription_id != null && userData?.plan_access?.unlimited_revision_access == false){
                            setUpgradePlanPopup(true);
                          }else{
                          setIsSubscriptionsPopup(true);
                        }

                      }else{

                        setAcadAllyProPopup(true);
                      }
                    }

              }}>
                {subscribeButtonText}
              </button>
              )}
            </div>
          </div>

          {/* Body Section */}
          <div className="ai-panel-body">
            {/* First Screen - Welcome */}
            {!ExploreKnowledge &&
              !showLimitReachedScreen &&
              !showFeedbackScreen &&
              !review_my_attempt && (
                <div className="chatbot-first-screen">
                  <div className="ai-greeting">
                    <h2>{greetingTitle}</h2>
                    <p>{greetingText}</p>
                  </div>

                  <div className="ai-mascot-section">
                    <div className="ai-mascot-images">
                      <div className="ai-mascot-item mascot-1">
                        <Image
                          src={Mascot1}
                          alt="Mascot 1"
                          width={90}
                          height={80}
                        />
                      </div>
                      <div className="ai-mascot-item mascot-2">
                        <Image
                          src={Mascot2}
                          alt="Mascot 2"
                          width={150}
                          height={130}
                        />
                      </div>
                      <div className="ai-mascot-item mascot-3">
                        <Image
                          src={Mascot3}
                          alt="Mascot 3"
                          width={90}
                          height={80}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="ai-actions">
                    <button
                      className="ai-action-btn solve-doubts"
                      onClick={() => {
                        SetExploreKnowledge(true);
                        setCurrentChatMode("solve_doubt");
                        setIsFromSolveDoubts(true);
                      }}
                    >
                      <div className="action-content">
                        <div className="action-icon-box">
                          <span className="action-icon">
                            <Image
                              src={Solvedoubts}
                              alt="Solve Doubts Icon"
                              width={30}
                              height={30}
                            />
                          </span>
                        </div>
                        <span className="action-text">
                          Solve <br /> Doubts
                        </span>
                      </div>
                      <IoChevronForward className="action-arrow" />
                    </button>

                    <button
                      className="ai-action-btn explore-knowledge"
                      onClick={() => {
                        SetExploreKnowledge(true);
                        setCurrentChatMode("direct");
                        setIsFromSolveDoubts(false);
                      }}
                    >
                      <div className="action-content">
                        <div className="action-icon-box">
                          <span className="action-icon">
                            <Image
                              src={Exploreknowledge}
                              alt="Explore Knowledge Icon"
                              width={30}
                              height={30}
                            />
                          </span>
                        </div>
                        <span className="action-text">
                          Explore <br /> Knowledge
                        </span>
                      </div>
                      <IoChevronForward className="action-arrow" />
                    </button>
                  </div>
                </div>
              )}

            {/* Second Screen - Chat Interface */}
            {(ExploreKnowledge || review_my_attempt) &&
              !showFeedbackScreen &&
              !showLimitReachedScreen && (
                <div className="chatbot-second-screen">
                  <div className="chatbot-chat-messages" ref={chatMessagesRef}>
                    {/* Show LWA Clone Question when isReviewButtonAttemptText is true */}
                      
                      {getPageType() == "solve_doubts" && chatMessage.length < 1 && (
                        <h3 className="chatbot-curiosity-title">
                          Your quick problem-solver!
                        </h3>
                      )}

                    {isReviewButtonAttemptText && lwaCloneData && (
                      <div
                        className="lwa-clone-question-context"
                        style={{
                          marginBottom: "20px",
                          padding: "10px",
                          backgroundColor: "#FFF3E6",
                          borderRadius: "8px",
                          border: "1px solid #ff8a00",
                        }}
                      >
                        <h4
                          style={{
                            color: "#FF8A00",
                            marginBottom: "12px",
                            fontSize: "16px",
                            fontWeight: "600",
                          }}
                        >
                          Similar Question:
                        </h4>

                        {/* Question Content */}
                        <div className="question-display">
                          {lwaCloneData.question &&
                            Array.isArray(lwaCloneData.question) &&
                            lwaCloneData.question.map((item, index) => (
                              <div key={index} style={{ marginBottom: "10px" }}>
                                {item.type === "text" ? (
                                  lwaCloneData.is_latex ? (
                                    <div
                                      style={{
                                        maxWidth: "100%",
                                        overflow: "hidden",
                                        whiteSpace: "normal",
                                        wordBreak: "break-word",
                                        display: "block",
                                        lineHeight: "1.5",
                                        padding: "5px",
                                        textAlign: "left",
                                      }}
                                    >
                                      <MathJax
                                        dangerouslySetInnerHTML={{
                                          __html: item.content,
                                        }}
                                      />
                                    </div>
                                  ) : (
                                    <MarkdownWithMath content={item.content} />
                                  )
                                ) : item.type === "image" &&
                                  item.content !== null ? (
                                  <div style={{ margin: "10px 0" }}>
                                    <Image
                                      src={item.content}
                                      alt="Question Image"
                                      width={300}
                                      height={200}
                                      style={{
                                        maxWidth: "100%",
                                        height: "auto",
                                        borderRadius: "8px",
                                        border: "1px solid #ddd",
                                      }}
                                      unoptimized
                                    />
                                  </div>
                                ) : null}
                              </div>
                            ))}
                        </div>

                        {/* Clickable Options Display */}
                        {/* {lwaCloneData.options && Array.isArray(lwaCloneData.options) && (
            <div
              className="lwa-options-display"
              style={{ marginTop: "15px" }}
            >
              <h5
                style={{
                  color: "#666",
                  marginBottom: "10px",
                  fontSize: "14px",
                  fontWeight: "600",
                }}
              >
                Click on an option to ask about it:
              </h5>
              {lwaCloneData.options.map((option, index) => {
                // Extract text content from option
                let optionText = "";
                if (Array.isArray(option)) {
                  const textItem = option.find(item => item.type === "text");
                  if (textItem) {
                    optionText = textItem.content;
                  }
                }

                const isCorrectAnswer = index === lwaCloneData.correct_answer;

                let optionStyle = {
                  display: "flex",
                  alignItems: "center",
                  padding: "12px 15px",
                  marginBottom: "8px",
                  borderRadius: "8px",
                  border: "2px solid #e0e0e0",
                  backgroundColor: "#fff",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  width: "100%",
                  textAlign: "left",
                };

                return (
                  <button
                    key={index}
                    style={optionStyle}
                    onClick={() => handleLwaOptionSelect(index, optionText)}
                    onMouseEnter={(e) => {
                      e.target.style.borderColor = "#FF8A00";
                      e.target.style.backgroundColor = "#fff8f0";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.borderColor = "#e0e0e0";
                      e.target.style.backgroundColor = "#fff";
                    }}
                    disabled={aiStreaming}
                  >
                    <span
                      style={{
                        display: "inline-block",
                        width: "28px",
                        height: "28px",
                        borderRadius: "50%",
                        backgroundColor: "#FF8A00",
                        color: "white",
                        textAlign: "center",
                        lineHeight: "28px",
                        fontSize: "14px",
                        fontWeight: "bold",
                        marginRight: "12px",
                        flexShrink: 0,
                      }}
                    >
                      {String.fromCharCode(65 + index)}
                    </span>
                    <div style={{ flex: 1 }}>
                      {Array.isArray(option) &&
                        option.map((optionChild, optIndex) => (
                          <div key={optIndex}>
                            {optionChild.type === "text" ? (
                              lwaCloneData.is_latex ? (
                                <MathJax
                                  dangerouslySetInnerHTML={{
                                    __html: optionChild.content,
                                  }}
                                />
                              ) : (
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: DOMPurify.sanitize(
                                      optionChild.content
                                    ),
                                  }}
                                />
                              )
                            ) : optionChild.type === "image" &&
                              optionChild.content ? (
                              <Image
                                src={optionChild.content}
                                alt="Option Image"
                                width={150}
                                height={100}
                                style={{
                                  maxWidth: "100%",
                                  height: "auto",
                                  borderRadius: "4px",
                                  marginTop: "5px",
                                }}
                                unoptimized
                              />
                            ) : null}
                          </div>
                        ))}
                    </div>
                  </button>
                );
              })}
            </div>
          )} */}

                        {lwaCloneData.options &&
                          Array.isArray(lwaCloneData.options) && (
                            <div
                              className="lwa-options-display"
                              style={{ marginTop: "10px" }}
                            >
                              <h5
                                style={{
                                  color: "#666",
                                  marginBottom: "10px",
                                  fontSize: "12px",
                                  fontWeight: "600",
                                }}
                              >
                                {lwaOptionSelected || aiStreaming
                                  ? "Option selected, please wait for response..."
                                  : " "}
                              </h5>
                              {lwaCloneData.options.map((option, index) => {
                                // Extract text content from option
                                let optionText = "";
                                if (Array.isArray(option)) {
                                  const textItem = option.find(
                                    (item) => item.type === "text"
                                  );
                                  if (textItem) {
                                    optionText = textItem.content;
                                  }
                                }

                                const isCorrectAnswer =
                                  index === lwaCloneData.correct_answer;
                                const isDisabled =
                                  lwaOptionSelected || aiStreaming;

                                let optionStyle = {
                                  display: "flex",
                                  alignItems: "center",
                                  padding: "10px",
                                  marginBottom: "5px",
                                  borderRadius: "8px",
                                  border: "1px solid #e0e0e0",
                                  backgroundColor: "#fff",
                                  cursor: isDisabled
                                    ? "not-allowed"
                                    : "pointer",
                                  transition: "all 0.2s ease",
                                  width: "100%",
                                  textAlign: "left",
                                  opacity: 1,
                                };

                                return (
                                  <button
                                    key={index}
                                    style={optionStyle}
                                    onClick={() => {
                                      if (!isDisabled) {
                                        handleLwaOptionSelect(
                                          index,
                                          optionText
                                        );
                                      }
                                    }}
                                    onMouseEnter={(e) => {
                                      if (!isDisabled) {
                                        e.target.style.borderColor = "#FF8A00";
                                        e.target.style.backgroundColor =
                                          "#fff8f0";
                                      }
                                    }}
                                    onMouseLeave={(e) => {
                                      if (!isDisabled) {
                                        e.target.style.borderColor = "#e0e0e0";
                                        e.target.style.backgroundColor = "#fff";
                                      }
                                    }}
                                    disabled={isDisabled}
                                  >
                                    <span
                                      style={{
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        width: "25px",
                                        height: "25px",
                                        borderRadius: "50%",
                                        backgroundColor: isDisabled
                                          ? "#ccc"
                                          : "#FF8A00",
                                        color: "white",
                                        textAlign: "center",
                                        fontSize: "12px",
                                        fontWeight: "bold",
                                        marginRight: "10px",
                                        flexShrink: 0,
                                      }}
                                    >
                                      {String.fromCharCode(65 + index)}
                                    </span>
                                    <div style={{ flex: 1 }}>
                                      {Array.isArray(option) &&
                                        option.map((optionChild, optIndex) => (
                                          <div key={optIndex}>
                                            {optionChild.type === "text" ? (
                                              lwaCloneData.is_latex ? (
                                                <MathJax
                                                  dangerouslySetInnerHTML={{
                                                    __html: optionChild.content,
                                                  }}
                                                />
                                              ) : (
                                                <span
                                                  dangerouslySetInnerHTML={{
                                                    __html: DOMPurify.sanitize(
                                                      optionChild.content
                                                    ),
                                                  }}
                                                />
                                              )
                                            ) : optionChild.type === "image" &&
                                              optionChild.content ? (
                                              <Image
                                                src={optionChild.content}
                                                alt="Option Image"
                                                width={150}
                                                height={100}
                                                style={{
                                                  maxWidth: "100%",
                                                  height: "auto",
                                                  borderRadius: "4px",
                                                  marginTop: "5px",
                                                }}
                                                unoptimized
                                              />
                                            ) : null}
                                          </div>
                                        ))}
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          )}

                        {/* <hr
                          style={{ margin: "15px 0", borderColor: "#b3d9ff" }}
                        /> */}
                      </div>
                    )}

                    {review_my_attempt &&
                      !isReviewButtonAttemptText &&
                      currentQuestionText &&
                      Array.isArray(currentQuestionText) && (
                        <div
                          className="current-question-context"
                          style={{
                            marginBottom: "20px",
                            padding: "15px",
                            backgroundColor: "#FFF3E6",
                            borderRadius: "8px",
                            border: "1px solid #ff8a00",
                            pointerEvents: "none",
                            userSelect: "none",
                            opacity: "0.8",
                          }}
                        >
                          <h4
                            style={{
                              color: "#FF8A00",
                              marginBottom: "12px",
                              fontSize: "16px",
                              fontWeight: "600",
                            }}
                          >
                            Current Question:
                          </h4>

                          {/* Question Content */}
                          <div className="question-display">
                            {currentQuestionText.map((item, index) => (
                              <div key={index} style={{ marginBottom: "10px" }}>
                                {item.type === "text" ? (
                                  isLatex ? (
                                    <div
                                      style={{
                                        maxWidth: "100%",
                                        overflow: "hidden",
                                        whiteSpace: "normal",
                                        wordBreak: "break-word",
                                        display: "block",
                                        lineHeight: "1.5",
                                        padding: "5px",
                                        textAlign: "left",
                                      }}
                                    >
                                      <MathJax
                                        dangerouslySetInnerHTML={{
                                          __html: item.content,
                                        }}
                                      />
                                    </div>
                                  ) : (
                                    <MarkdownWithMath content={item.content} />
                                  )
                                ) : item.type === "image" &&
                                  item.content !== null ? (
                                  <div style={{ margin: "10px 0" }}>
                                    <Image
                                      src={item.content}
                                      alt="Question Image"
                                      width={300}
                                      height={200}
                                      style={{
                                        maxWidth: "100%",
                                        height: "auto",
                                        borderRadius: "8px",
                                        border: "1px solid #ddd",
                                      }}
                                      unoptimized
                                    />
                                  </div>
                                ) : null}
                              </div>
                            ))}
                          </div>

                          {/* Options Display */}
                          {currentQuestionOptions &&
                            Object.values(currentQuestionOptions).length >
                              0 && (
                              <div
                                className="options-display"
                                style={{ marginTop: "15px" }}
                              >
                                <h5
                                  style={{
                                    color: "#666",
                                    marginBottom: "10px",
                                    fontSize: "14px",
                                    fontWeight: "600",
                                  }}
                                >
                                  Options:
                                </h5>
                                {Object.values(currentQuestionOptions).map(
                                  (option, index) => {
                                    const isCorrectAnswer =
                                      index === correctAnswer;
                                    const isUserSelected =
                                      selectedOption === index;

                                    let optionStyle = {
                                      display: "flex",
                                      alignItems: "center",
                                      padding: "7px 10px",
                                      marginBottom: "6px",
                                      borderRadius: "6px",
                                      border: "1px solid #B3B3B3",
                                      backgroundColor: "#fff",
                                    };

                                    // Style for correct answer
                                    if (isCorrectAnswer) {
                                      optionStyle.backgroundColor = "#C5ECD5";
                                      optionStyle.borderColor = "#6FCF97";
                                      // optionStyle.color = "#6FCF97";
                                    }

                                    // Style for user's wrong selection
                                    if (
                                      isUserSelected &&
                                      userAnswer === "wrong"
                                    ) {
                                      optionStyle.backgroundColor = "#FFB8AA";
                                      optionStyle.borderColor = "#FD6845";
                                      // optionStyle.color = "#FD6845";
                                    }

                                    // Style for user's correct selection
                                    if (
                                      isUserSelected &&
                                      userAnswer === "correct"
                                    ) {
                                      optionStyle.backgroundColor = "#C5ECD5";
                                      optionStyle.borderColor = "#6FCF97";
                                      // optionStyle.color = "#6FCF97";
                                    }

                                    return (
                                      <div key={index} style={optionStyle}>
                                        <span
                                          style={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            width: "25px",
                                            height: "25px",
                                            borderRadius: "50%",
                                            backgroundColor: isCorrectAnswer
                                              ? "#6FCF97"
                                              : isUserSelected &&
                                                userAnswer === "wrong"
                                              ? "#FD6845"
                                              : "#6c757d",
                                            color: "white",
                                            textAlign: "center",
                                            fontSize: "12px",
                                            fontWeight: "bold",
                                            marginRight: "10px",
                                            flexShrink: 0,
                                          }}
                                        >
                                          {String.fromCharCode(65 + index)}
                                        </span>
                                        <div style={{ flex: 1 }}>
                                          {Array.isArray(option) &&
                                            option.map(
                                              (optionChild, optIndex) => (
                                                <div key={optIndex}>
                                                  {optionChild.type ===
                                                  "text" ? (
                                                    isLatex ? (
                                                      <MathJax
                                                        dangerouslySetInnerHTML={{
                                                          __html:
                                                            optionChild.content,
                                                        }}
                                                      />
                                                    ) : (
                                                      <span
                                                        dangerouslySetInnerHTML={{
                                                          __html:
                                                            DOMPurify.sanitize(
                                                              optionChild.content
                                                            ),
                                                        }}
                                                      />
                                                    )
                                                  ) : optionChild.type ===
                                                      "image" &&
                                                    optionChild.content ? (
                                                    <Image
                                                      src={optionChild.content}
                                                      alt="Option Image"
                                                      width={150}
                                                      height={100}
                                                      style={{
                                                        maxWidth: "100%",
                                                        height: "auto",
                                                        borderRadius: "4px",
                                                        marginTop: "5px",
                                                      }}
                                                      unoptimized
                                                    />
                                                  ) : null}
                                                </div>
                                              )
                                            )}
                                        </div>
                                      </div>
                                    );
                                  }
                                )}
                              </div>
                            )}

                          {/* <hr
                            style={{ margin: "15px 0", borderColor: "#dee2e6" }}
                          /> */}
                        </div>
                      )}

                    {/* Curiosity Questions */}
                    {chatMessage.length === 0 &&
                      currentChatMode === "direct" &&
                      !review_my_attempt &&
                      !isReviewButtonAttemptText && (
                        <>
                          <h3 className="chatbot-curiosity-title">
                            Curiosity Sparks here!
                          </h3>
                          {/* <Image
                            src={Chatbotcuriosity}
                            alt="Curiosity"
                            className="chatbot-curiosity-image"
                          /> */}
                          <div className="chatbot-curiosity-buttons">
                            {/* {curiosityQuestions.map((question, index) => (
                              <button
                                key={index}
                                className="chatbot-curiosity-button"
                                disabled={aiStreaming}
                                style={{
    cursor: aiStreaming ? "not-allowed" : "pointer"
  }}
                                onClick={() => handleCuriosityClick(question)}
                              >
                                {question}
                              </button>
                            ))} */}

                            {(dynamicCuriosityQuestions.length > 0
                              ? dynamicCuriosityQuestions
                              : curiosityQuestions
                            ).map((question, index) => (
                              <button
                                key={index}
                                className="chatbot-curiosity-button"
                                disabled={aiStreaming}
                                style={{
                                  cursor: aiStreaming
                                    ? "not-allowed"
                                    : "pointer",
                                }}
                                onClick={() => handleCuriosityClick(question)}
                              >
                                {question}
                              </button>
                            ))}
                          </div>
                        </>
                      )}

                    {isReviewButtonAttemptText &&
                      lwaCloneData &&
                      chatMessage.length === 0 && (
                        <div
                          className="lwa-waiting-message"
                          style={{
                            textAlign: "center",
                            padding: "40px 20px",
                            color: "#666",
                            fontSize: "16px",
                          }}
                        >
                          <p>👆 Choose an option from above to continue.</p>
                        </div>
                      )}

                    {/* Chat Messages */}
                    {chatMessage.map((msg, idx) => (
                      <React.Fragment key={idx}>
                        <div className="chatbot-message user-message">
                          <div className="message-content">
                            {messageImages[idx] && (
                              <div className="message-image">
                                <Image
                                  src={messageImages[idx]}
                                  alt="User uploaded image"
                                  width={200}
                                  height={150}
                                  style={{
        maxWidth: "100%",
        height: "auto",
        borderRadius: "8px",
        marginBottom: "10px",
        cursor: "pointer", // Add cursor pointer
        transition: "transform 0.2s ease", // Add hover effect
      }}
      onClick={() => handleImageClick(messageImages[idx])} // Add click handler
      onMouseEnter={(e) => {
        e.target.style.transform = "scale(1.02)"; // Slight zoom on hover
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = "scale(1)"; // Reset zoom
      }}
                                />
                              </div>
                            )}

                            {/* Check if it's editing mode AND not the first message in review mode */}
                            {/* {editingMessageIndex === idx &&
                            !(review_my_attempt && idx === 0) ? (
                              <div className="edit-message-container">
                                <input
                                  type="text"
                                  value={editedMessageText}
                                  onChange={(e) =>
                                    setEditedMessageText(e.target.value)
                                  }
                                  className="edit-message-input"
                                  disabled={aiStreaming}
                                  style={{
                                          cursor: aiStreaming ? "not-allowed" : "text"
                                        }}
                                  autoFocus
                                  onKeyDown={(e) => {
                                    if (aiStreaming) return;
                                    if (e.key === "Enter") {
                                      handleEditMessage(idx);
                                    } else if (e.key === "Escape") {
                                      setEditingMessageIndex(null);
                                      setEditedMessageText("");
                                    }
                                  }}
                                />
                                <div className="edit-message-buttons">
                                  <button
                                    className="edit-save-btn"
                                    disabled={aiStreaming}
                                    style={{
    cursor: aiStreaming ? "not-allowed" : "pointer"
  }}
                                    onClick={() => {
                                      if (aiStreaming) return;
                                      handleEditMessage(idx);
                                    }}
                                  >
                                    Save
                                  </button>
                                  <button
                                    className="edit-cancel-btn"
                                    disabled={aiStreaming}
                                    style={{
    cursor: aiStreaming ? "not-allowed" : "pointer"
  }}
                                    onClick={() => {
                                      if (aiStreaming) return;
                                      setEditingMessageIndex(null);
                                      setEditedMessageText("");
                                    }}
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <MarkdownWithMath content={msg} />
                            )} */}

                            {editingMessageIndex === idx &&
                            !(review_my_attempt && idx === 0) ? (
                              <div className="edit-message-container">
                                <textarea
                                  value={editedMessageText}
                                  onChange={(e) =>
                                    setEditedMessageText(e.target.value)
                                  }
                                  className="edit-message-input"
                                  disabled={aiStreaming}
                                  style={{
                                    cursor: aiStreaming
                                      ? "not-allowed"
                                      : "text",
                                    minHeight: "80px", // Set minimum height
                                    resize: "vertical", // Allow vertical resizing
                                    fontFamily: "inherit", // Use same font as other inputs
                                    padding: "8px 12px", // Add proper padding
                                    border: "1px solid #ddd",
                                    borderRadius: "8px",
                                    width: "100%",
                                    fontSize: "14px",
                                    lineHeight: "1.4",
                                  }}
                                  rows="4" // Default to 3 rows
                                  autoFocus
                                  ref={(el) => {
        // if (el) {
        //   // Move cursor to end
        //   const length = el.value.length;
        //   el.setSelectionRange(length, length);
        //   el.focus();
        // }
      }}
                                  onKeyDown={(e) => {
                                    if (aiStreaming) return;
                                    // Use Ctrl+Enter or Cmd+Enter to save instead of just Enter
                                    if (
                                      (e.ctrlKey || e.metaKey) &&
                                      e.key === "Enter"
                                    ) {
                                      handleEditMessage(idx);
                                    } else if (e.key === "Escape") {
                                      setEditingMessageIndex(null);
                                      setEditedMessageText("");
                                    }
                                  }}
                                  // placeholder="Edit your message... (Ctrl+Enter to save, Escape to cancel)"
                                />
                                <div className="edit-message-buttons">
                                  <button
                                    className="edit-save-btn"
                                    disabled={aiStreaming}
                                    style={{
                                      cursor: aiStreaming
                                        ? "not-allowed"
                                        : "pointer",
                                    }}
                                    onClick={() => {
                                      if (aiStreaming) return;
                                      handleEditMessage(idx);
                                    }}
                                  >
                                    Save
                                  </button>
                                  <button
                                    className="edit-cancel-btn"
                                    disabled={aiStreaming}
                                    style={{
                                      cursor: aiStreaming
                                        ? "not-allowed"
                                        : "pointer",
                                    }}
                                    onClick={() => {
                                      if (aiStreaming) return;
                                      setEditingMessageIndex(null);
                                      setEditedMessageText("");
                                    }}
                                  >
                                    Cancel
                                  </button>
                                </div>
                                <div
                                  className="edit-message-help-text"
                                  style={{
                                    fontSize: "12px",
                                    color: "#666",
                                    marginTop: "5px",
                                    fontStyle: "italic",
                                  }}
                                ></div>
                              </div>
                            ) : (
                              <MarkdownWithMath content={msg} />
                            )}
                          </div>

                          <div className="message-actions">
                            {/* <button
                              className="message-action-btn"
                              disabled={aiStreaming}
                              style={{
    cursor: aiStreaming ? "not-allowed" : "pointer"
  }}
                              onClick={() => {
                                if (aiStreaming) return;
                                navigator.clipboard
                                  .writeText(msg)
                                  .then(() => {
                                    console.log("Message copied to clipboard");
                                  })
                                  .catch((err) => {
                                    console.error("Failed to copy: ", err);
                                  });
                              }}
                            >
                              <Image
                                src={ChatbotCopy}
                                alt="Copy Message Icon"
                                width={15}
                                height={15}
                              />
                            </button> */}

                            <button
                              className="message-action-btn"
                              disabled={aiStreaming && !showBackButton}
                              style={{
                                cursor: aiStreaming && !showBackButton ? "not-allowed" : "pointer",
                              }}
                              onClick={() => {
                                if (aiStreaming  && !showBackButton) return;
                                navigator.clipboard
                                  .writeText(msg)
                                  .then(() => {
                                    console.log("Message copied to clipboard");
                                    // Show copy feedback
                                    setCopyFeedback((prev) => ({
                                      ...prev,
                                      [`user-${idx}`]: true,
                                    }));
                                    // Hide feedback after 2 seconds
                                    setTimeout(() => {
                                      setCopyFeedback((prev) => ({
                                        ...prev,
                                        [`user-${idx}`]: false,
                                      }));
                                    }, 2000);
                                  })
                                  .catch((err) => {
                                    console.error("Failed to copy: ", err);
                                  });
                              }}
                            >
                              {copyFeedback[`user-${idx}`] ? (
                                <span
                                  style={{
                                    fontSize: "12px",
                                    color: "#FF8A00",
                                    fontWeight: "bold",
                                  }}
                                >
                                  Copied!
                                </span>
                              ) : (
                                <Image
                                  src={ChatbotCopy}
                                  alt="Copy Message Icon"
                                  width={15}
                                  height={15}
                                />
                              )}
                            </button>

                            {/* Only show edit button if it's not an image message AND not the first message in review mode */}
                            {!messageImages[idx] &&
                              !(review_my_attempt && idx === 0) && (
                                <button
                                  className="message-action-btn"
                                  disabled={aiStreaming}
                                  style={{
                                    cursor: aiStreaming
                                      ? "not-allowed"
                                      : "pointer",
                                  }}
                                  onClick={() => {
                                    if (aiStreaming) return;
                                    setEditingMessageIndex(idx);
                                    setEditedMessageText(msg);
                                  }}
                                >
                                  <Image
                                    src={ChatbotEdit}
                                    alt="Edit Message Icon"
                                    width={15}
                                    height={15}
                                  />
                                </button>
                              )}
                          </div>
                        </div>

                        {/* AI Message */}
                        {aiMessages[idx] && (
                          <>
                            <div className="chatbot-message ai-message">
                              <MarkdownWithMath content={aiMessages[idx]} />
                              <div className="message-actions">
                                {/* <button
                                  className="message-action-btn"
                                  disabled={aiStreaming}
                                  onClick={() => {
                                    if (aiStreaming) return;
                                    const textContent = cleanTextForCopy(
                                      aiMessages[idx]
                                    );
                                    navigator.clipboard
                                      .writeText(textContent)
                                      .then(() => {
                                        console.log(
                                          "AI message copied to clipboard"
                                        );
                                      })
                                      .catch((err) => {
                                        console.error(
                                          "Failed to copy AI message: ",
                                          err
                                        );
                                      });
                                  }}
                                >
                                  <Image
                                    src={ChatbotOrangeCopy}
                                    alt="Copy Message Icon"
                                    width={15}
                                    height={15}
                                  />
                                </button> */}

                                <button
                                  className="message-action-btn"
                                  disabled={aiStreaming  && !showBackButton}
                                  style={
                                    aiStreaming && !showBackButton
                                      ? { cursor: "not-allowed" }
                                      : { cursor: "pointer" }
                                  }
                                  onClick={() => {
                                    if (aiStreaming && !showBackButton) return;
                                    const textContent = cleanTextForCopy(
                                      aiMessages[idx]
                                    );
                                    navigator.clipboard
                                      .writeText(textContent)
                                      .then(() => {
                                        console.log(
                                          "AI message copied to clipboard"
                                        );
                                        // Show copy feedback
                                        setCopyFeedback((prev) => ({
                                          ...prev,
                                          [`ai-${idx}`]: true,
                                        }));
                                        // Hide feedback after 2 seconds
                                        setTimeout(() => {
                                          setCopyFeedback((prev) => ({
                                            ...prev,
                                            [`ai-${idx}`]: false,
                                          }));
                                        }, 2000);
                                      })
                                      .catch((err) => {
                                        console.error(
                                          "Failed to copy AI message: ",
                                          err
                                        );
                                      });
                                  }}
                                >
                                  {copyFeedback[`ai-${idx}`] ? (
                                    <span
                                      style={{
                                        fontSize: "12px",
                                        color: "orange",
                                        fontWeight: "bold",
                                      }}
                                    >
                                      Copied!
                                    </span>
                                  ) : (
                                    <Image
                                      src={ChatbotOrangeCopy}
                                      alt="Copy Message Icon"
                                      width={15}
                                      height={15}
                                    />
                                  )}
                                </button>

                                <button
                                  className="message-action-btn"
                                  disabled={aiStreaming && !showBackButton}
                                  style={
                                    aiStreaming && !showBackButton
                                      ? { cursor: "not-allowed" }
                                      : { cursor: "pointer" }
                                  }
                                  onClick={() => {
                                    if (aiStreaming && !showBackButton) return;
                                    handleLikeClick(idx);
                                  }}
                                >
                                  <Image
                                    src={
                                      messageFeedback[idx] === 1
                                        ? ChatbotThumbUpactive
                                        : ChatbotThumbUp
                                    }
                                    alt="Thumbs Up Icon"
                                    width={15}
                                    height={15}
                                  />
                                </button>

                                <button
                                  className="message-action-btn"
                                  disabled={aiStreaming && !showBackButton}
                                  style={
                                    aiStreaming && !showBackButton
                                      ? { cursor: "not-allowed" }
                                      : { cursor: "pointer" }
                                  }
                                  onClick={() => {
                                    if (aiStreaming && !showBackButton) return;
                                    handleDislikeClick(idx);
                                  }}
                                >
                                  <Image
                                    src={
                                      messageFeedback[idx] === 0
                                        ? ChatbotThumbDownactive
                                        : ChatbotThumbDown
                                    }
                                    alt="Thumbs Down Icon"
                                    width={15}
                                    height={15}
                                  />
                                </button>
                              </div>
                            </div>

                            {/* Action Buttons for guided/solve_doubt modes */}
                            {(currentChatMode === "guided" ||
                              currentChatMode === "solve_doubt") &&
                              idx === aiMessages.length - 1 &&
                              !hideActionButtons[idx] && (
                                <>
                                  {currentChatMode === "guided" &&
                                    messageOptions[idx] &&
                                    messageOptions[idx].length > 0 && (
                                      <div className="chatbot-button-row">
                                        {messageOptions[idx].map(
                                          (option, optionIdx) => (
                                            <MathJaxContext
                                              key={optionIdx}
                                              config={mathJaxConfig}
                                            >
                                              <OptionButton
                                                option={option}
                                                onClick={() => {
                                                  if (aiStreaming) return;
                                                  handleOptionSelect(
                                                    option,
                                                    idx
                                                  );
                                                }}
                                              />
                                            </MathJaxContext>
                                          )
                                        )}
                                      </div>
                                    )}

                                  {/* Show action buttons when show_help_opts is true */}

                                  {hideActionButtonsValue == true && (
                                    <div className="chatbot-button-container">
                                      <div className="chatbot-button-row">
                                        <button
                                          className="chatbot-action-button"
                                          disabled={aiStreaming}
                                          style={{
                                            cursor: aiStreaming
                                              ? "not-allowed"
                                              : "pointer",
                                          }}
                                          onClick={() => {
                                            if (aiStreaming) return;
                                            // Hide buttons immediately after click
                                            setHideActionButtons((prev) => ({
                                              ...prev,
                                              [idx]: true,
                                            }));
                                            const helpPrompt =
                                              currentChatMode === "solve_doubt"
                                                ? "Help me solve it."
                                                : "I don't know";

                                            if (
                                              currentChatMode === "solve_doubt"
                                            ) {
                                              setCurrentChatMode("guided");
                                              setChatMessage((prev) => [
                                                ...prev,
                                                helpPrompt,
                                              ]);
                                              setMessageCounters((prev) => [
                                                ...prev,
                                                null,
                                              ]);
                                              setMessageImages((prev) => [
                                                ...prev,
                                                null,
                                              ]);
                                              fetchAiStream(
                                                helpPrompt,
                                                chatId,
                                                "guided"
                                              );
                                            } else {
                                              setChatMessage((prev) => [
                                                ...prev,
                                                helpPrompt,
                                              ]);
                                              setMessageCounters((prev) => [
                                                ...prev,
                                                null,
                                              ]);
                                              setMessageImages((prev) => [
                                                ...prev,
                                                null,
                                              ]);
                                              fetchAiStream(
                                                helpPrompt,
                                                chatId,
                                                currentChatMode
                                              );
                                            }
                                          }}
                                        >
                                          {currentChatMode === "solve_doubt"
                                            ? "Help me solve it"
                                            : "I don't know"}
                                        </button>

                                        <button
                                          className="chatbot-action-button"
                                          disabled={aiStreaming}
                                          style={{
                                            cursor: aiStreaming
                                              ? "not-allowed"
                                              : "pointer",
                                          }}
                                          onClick={() => {
                                            if (aiStreaming) return;
                                            // Hide buttons immediately after click
                                            setHideActionButtons((prev) => ({
                                              ...prev,
                                              [idx]: true,
                                            }));
                                            const solutionPrompt =
                                              currentChatMode === "solve_doubt"
                                                ? "Give me the solution."
                                                : "Need hint";

                                            if (
                                              currentChatMode === "solve_doubt"
                                            ) {
                                              setCurrentChatMode("direct");
                                              setChatMessage((prev) => [
                                                ...prev,
                                                solutionPrompt,
                                              ]);
                                              setMessageCounters((prev) => [
                                                ...prev,
                                                null,
                                              ]);
                                              setMessageImages((prev) => [
                                                ...prev,
                                                null,
                                              ]);
                                              fetchAiStream(
                                                solutionPrompt,
                                                chatId,
                                                "direct"
                                              );
                                            } else {
                                              setChatMessage((prev) => [
                                                ...prev,
                                                solutionPrompt,
                                              ]);
                                              setMessageCounters((prev) => [
                                                ...prev,
                                                null,
                                              ]);
                                              setMessageImages((prev) => [
                                                ...prev,
                                                null,
                                              ]);
                                              fetchAiStream(
                                                solutionPrompt,
                                                chatId,
                                                currentChatMode
                                              );
                                            }
                                          }}
                                        >
                                          {currentChatMode === "solve_doubt"
                                            ? "Give me the solution"
                                            : "Need hint"}
                                        </button>
                                      </div>
                                    </div>
                                  )}
                                </>
                              )}

                            {showBackButton && idx === aiMessages.length - 1 && (
                              <button
                                className="chatbot-action-button go-home-btn"
                                style={{
                                  cursor: "pointer",
                                  backgroundColor: "#ff8a00",
                                  color: "white",
                                  width: "40%",
                                  margin:'0 auto',
                                }}
                                onClick={() => {
                                  onToggle();
                                  handleNewChat();
                                }}
                              >
                                Go to journey
                              </button>
                            )}
                          </>
                        )}

                        {/* Loading/Streaming States */}
                        {aiStreaming &&
                          idx === chatMessage.length - 1 &&
                          !aiStreamContent &&
                          !aiMessages[idx] && (
                            <div className="chatbot-message ai-message">
                              <div className="message-content">
                                <div className="thinking-indicator">
                                  <span className="thinking-text">
                                    {loadingMessages[loadingMessageIndex]}...
                                  </span>
                                </div>
                              </div>
                            </div>
                          )}

                        {aiStreaming &&
                          idx === chatMessage.length - 1 &&
                          aiStreamContent && (
                            <div className="chatbot-message ai-message">
                              <MarkdownWithMath
                                content={aiStreamContent.replace(
                                  /<!--[\s\S]*?-->/g,
                                  ""
                                )}
                              />
                            </div>
                          )}

                        {aiMessages[idx] === "" &&
                          messageCounters[idx] === null && (
                            <div className="chatbot-message ai-message error-message">
                              <div className="message-content">
                                <p
                                  style={{
                                    color: "#ff6b6b",
                                    fontStyle: "italic",
                                  }}
                                >
                                  ⚠️ Failed to generate response. Please try
                                  asking your question again.
                                </p>
                              </div>
                            </div>
                          )}
                      </React.Fragment>
                    ))}
                  </div>

                  <div className="chat-input-section">
                    {imageError && (
                      <div
                        className="image-error"
                        style={{ color: "red", marginBottom: "10px" }}
                      >
                        {imageError}
                      </div>
                    )}
                    {chatInputError && (
                      <div
                        className="chat-input-error"
                        style={{
                          color: "red",
                          marginBottom: "10px",
                          fontSize: "14px",
                        }}
                      >
                        {chatInputError}
                      </div>
                    )}

                    {selectedImage && !isImageLoading && (
                      <div className="chatbot-image-container">
                        <Image
                          src={selectedImage}
                          alt="Selected"
                          className="selected-image-preview"
                          width={80}
                          height={80}
                        />
                        <button
                          className="chatbotremove-image-btn"
                          disabled={
                            aiStreaming ||
                            (isReviewButtonAttemptText && lwaOptionSelected)
                          }
                          style={{
                            cursor:
                              aiStreaming ||
                              (isReviewButtonAttemptText && lwaOptionSelected)
                                ? "not-allowed"
                                : "pointer",
                          }}
                          onClick={() => {
                            if (
                              aiStreaming ||
                              (isReviewButtonAttemptText && lwaOptionSelected)
                            )
                              return;
                            clearImageAfterSending();
                          }}
                        >
                          <RxCross2 />
                        </button>
                      </div>
                    )}
                    <div className="chat-input-container">
                      <div className="attachment-container">
                        <button
                          className="chat-send-btn"
                          disabled={
                            aiStreaming ||
                            (isReviewButtonAttemptText &&
                              chatMessage.length === 0) ||
                            (isReviewButtonAttemptText &&
                              lwaOptionSelected &&
                              aiStreaming)
                          }
                          style={{
                            cursor:
                              aiStreaming ||
                              (isReviewButtonAttemptText &&
                                chatMessage.length === 0) ||
                              (isReviewButtonAttemptText &&
                                lwaOptionSelected &&
                                aiStreaming)
                                ? "not-allowed"
                                : "pointer",
                          }}
                          onClick={() => {
                            if (
                              aiStreaming ||
                              (isReviewButtonAttemptText &&
                                chatMessage.length === 0) ||
                              (isReviewButtonAttemptText &&
                                lwaOptionSelected &&
                                aiStreaming)
                            )
                              return;
                            setShowAttachmentMenu(!showAttachmentMenu);
                          }}
                        >
                          <Image
                            src={ChatbotAttachment}
                            alt="Attachment Icon"
                            width={20}
                            height={20}
                          />
                        </button>
                        {showAttachmentMenu && (
                          <div className="attachment-menu">
                            <button
                              className="attachment-option"
                              disabled={
                                aiStreaming ||
                                (isReviewButtonAttemptText &&
                                  chatMessage.length === 0) ||
                                (isReviewButtonAttemptText &&
                                  lwaOptionSelected &&
                                  aiStreaming)
                              }
                              style={{
                                cursor:
                                  aiStreaming ||
                                  (isReviewButtonAttemptText &&
                                    chatMessage.length === 0) ||
                                  (isReviewButtonAttemptText &&
                                    lwaOptionSelected &&
                                    aiStreaming)
                                    ? "not-allowed"
                                    : "pointer",
                              }}
                              onClick={() => {
                                if (
                                  aiStreaming ||
                                  (isReviewButtonAttemptText &&
                                    chatMessage.length === 0) ||
                                  (isReviewButtonAttemptText &&
                                    lwaOptionSelected &&
                                    aiStreaming)
                                )
                                  return;
                                fileInputRef.current?.click();
                                setShowAttachmentMenu(false);
                              }}
                            >
                              <Image
                                src={ChatbotImages}
                                alt="Add Image Icon"
                                width={20}
                                height={20}
                              />
                              <span className="attachment-option-text">
                                Add Image
                              </span>
                            </button>
                          </div>
                        )}
                        <input
                          ref={fileInputRef}
                          type="file"
                          id="file-input"
                          style={{ display: "none" }}
                          onChange={handleImageChange}
                          accept="image/jpg, image/jpeg, image/png"
                          disabled={
                            aiStreaming ||
                            (isReviewButtonAttemptText &&
                              chatMessage.length === 0) ||
                            (isReviewButtonAttemptText &&
                              lwaOptionSelected &&
                              aiStreaming)
                          }
                        />
                      </div>

                      <div className="chat-input-wrapper">
                        <input
                          type="text"
                          placeholder={
                            isReviewButtonAttemptText &&
                            chatMessage.length === 0
                              ? "Please select an option first."
                              : "What's on your mind?"
                          }
                          className={`chat-input ${
                            chatInputError ? "chat-input-error" : ""
                          }`}
                          value={chatMessageInput}
                          disabled={
                            aiStreaming ||
                            (isReviewButtonAttemptText &&
                              chatMessage.length === 0) ||
                            (isReviewButtonAttemptText &&
                              lwaOptionSelected &&
                              aiStreaming)
                          }
                          style={{
                            cursor:
                              aiStreaming ||
                              (isReviewButtonAttemptText &&
                                chatMessage.length === 0) ||
                              (isReviewButtonAttemptText &&
                                lwaOptionSelected &&
                                aiStreaming)
                                ? "not-allowed"
                                : "text",
                          }}
                          onChange={(e) => {
                            if (
                              aiStreaming ||
                              (isReviewButtonAttemptText &&
                                chatMessage.length === 0) ||
                              (isReviewButtonAttemptText &&
                                lwaOptionSelected &&
                                aiStreaming)
                            )
                              return;
                            const value = e.target.value;
                            setChatMessageInput(value);
                            if (
                              chatInputError &&
                              value.length <= MAX_CHARACTERS
                            ) {
                              setChatInputError("");
                            }
                            if (value.length > MAX_CHARACTERS) {
                              setChatInputError(
                                `Message too long! Maximum ${MAX_CHARACTERS} characters allowed. Current: ${value.length}`
                              );
                            }
                          }}
                          onKeyDown={(e) => {
                            if (
                              aiStreaming ||
                              (isReviewButtonAttemptText &&
                                chatMessage.length === 0) ||
                              (isReviewButtonAttemptText &&
                                lwaOptionSelected &&
                                aiStreaming)
                            )
                              return;
                            if (
                              e.key === "Enter" &&
                              (chatMessageInput.trim() || selectedImage)
                            ) {
                              if (chatMessageInput.length > MAX_CHARACTERS) {
                                setChatInputError(
                                  `Cannot send message! Maximum ${MAX_CHARACTERS} characters allowed. Please shorten your message.`
                                );
                                return;
                              }
                              setChatInputError("");
                              const cleanedInput = cleanUserInput(chatMessageInput);
                              setChatMessage((prev) => [
                                ...prev,
                                cleanedInput, // Use placeholder text for image-only messages
                              ]);
                              setMessageCounters((prev) => [...prev, null]);
                              setMessageImages((prev) => [
                                ...prev,
                                selectedImage || null,
                              ]);
                              fetchAiStream(
                                cleanedInput, // Send a default prompt for image-only
                                chatId,
                                currentChatMode
                              );
                              setChatMessageInput("");
                              clearImageAfterSending();
                            }
                          }}
                        />
                      </div>

                      {/* Send Button - Now handles both text and image-only messages */}
                      <button
                        className="chat-send-arrow-btn"
                        disabled={
                          aiStreaming ||
                          (!chatMessageInput.trim() && !selectedImage) || // Enable if either text or image exists
                          chatMessageInput.length > MAX_CHARACTERS ||
                          (isReviewButtonAttemptText &&
                            chatMessage.length === 0) ||
                          (isReviewButtonAttemptText &&
                            lwaOptionSelected &&
                            aiStreaming)
                        }
                        style={{
                          cursor:
                            aiStreaming ||
                            (!chatMessageInput.trim() && !selectedImage) ||
                            chatMessageInput.length > MAX_CHARACTERS ||
                            (isReviewButtonAttemptText &&
                              chatMessage.length === 0) ||
                            (isReviewButtonAttemptText &&
                              lwaOptionSelected &&
                              aiStreaming)
                              ? "not-allowed"
                              : "pointer",
                        }}
                        onClick={() => {
                          if (
                            aiStreaming ||
                            (!chatMessageInput.trim() && !selectedImage) ||
                            chatMessageInput.length > MAX_CHARACTERS ||
                            (isReviewButtonAttemptText &&
                              chatMessage.length === 0) ||
                            (isReviewButtonAttemptText &&
                              lwaOptionSelected &&
                              aiStreaming)
                          )
                            return;

                          setChatInputError("");
                          const cleanedInput = cleanUserInput(chatMessageInput);
  
                          setChatMessage((prev) => [
                            ...prev,
                            cleanedInput, // Use placeholder text for image-only messages
                          ]);
                          setMessageCounters((prev) => [...prev, null]);
                          setMessageImages((prev) => [
                            ...prev,
                            selectedImage || null,
                          ]);
                          fetchAiStream(
                            cleanedInput, // Send a default prompt for image-only
                            chatId,
                            currentChatMode
                          );
                          setChatMessageInput("");
                          clearImageAfterSending();
                        }}
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M2 21L23 12L2 3V10L17 12L2 14V21Z"
                            fill="currentColor"
                          />
                        </svg>
                      </button>
                    </div>
                    <div className="chat-disclaimer">{disclaimerText}</div>
                  </div>
                </div>
              )}

            {/* Third Screen - Feedback */}
            {showFeedbackScreen && !showLimitReachedScreen && (
              <div className="chatbot-third-screen">
                <div className="chatbot-feedback-header">
                  <button
                    className="chatbot-feedback-back-btn"
                    onClick={() => {
                      setShowFeedbackScreen(false);
                      setSelectedFeedbackOptions([]);
                      setAdditionalFeedback("");

                      setTimeout(() => {
                        const messageElements = document.querySelectorAll(
                          ".chatbot-message.ai-message"
                        );
                        const targetMessage =
                          messageElements[feedbackMessageIndex];

                        if (targetMessage && chatMessagesRef.current) {
                          targetMessage.scrollIntoView({
                            behavior: "smooth",
                            block: "end",
                          });
                        } else {
                          scrollToBottom();
                        }
                      }, 100);

                      setTimeout(() => {
                        setFeedbackMessageIndex(null);
                      }, 500);
                    }}
                  >
                    <FaChevronLeft style={{ color: "#ff8a00" }} />
                  </button>
                  <span className="chatbot-feedback-title">
                    Share Your Feedback
                  </span>
                </div>

                <div className="chatbot-feedback-content">
                  <div className="chatbot-feedback-options">
                    {[
                      {
                        key: "didnt-understand",
                        emoji: "🤔",
                        text: "Didn't understand the explanation",
                      },
                      {
                        key: "dont-like-style",
                        emoji: "😕",
                        text: "Don't like the style",
                      },
                      {
                        key: "answer-incorrect",
                        emoji: "⚠️",
                        text: "Answer is incorrect",
                      },
                      {
                        key: "language-confusing",
                        emoji: "🤷",
                        text: "Language is confusing",
                      },
                      {
                        key: "not-related",
                        emoji: "❌",
                        text: "Not related to my question",
                      },
                    ].map((option) => (
                      <button
                        key={option.key}
                        className={`chatbot-feedback-option ${
                          selectedFeedbackOptions.includes(option.key)
                            ? "chatbot-selected"
                            : ""
                        }`}
                        onClick={() => handleFeedbackOptionSelect(option.key)}
                      >
                        <span className="chatbot-feedback-emoji">
                          {option.emoji}
                        </span>
                        <span className="chatbot-feedback-text">
                          {option.text}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="chatbot-feedback-textarea-section">
                    <textarea
                      className="chatbot-feedback-textarea"
                      placeholder="(Optional) Provide additional feedback to help us improve."
                      value={additionalFeedback}
                      onChange={(e) => setAdditionalFeedback(e.target.value)}
                      rows="4"
                    />
                  </div>
                </div>

                <div className="chatbot-feedback-submit-section">
                  <button
                    className="chatbot-feedback-submit-btn"
                    onClick={handleSubmitFeedback}
                  >
                    {isSubmittingFeedback ? (
                      <span className="loading-dots">
                        Submitting<span className="dots">...</span>
                      </span>
                    ) : (
                      "Submit"
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Fourth Screen - Limit Reached */}
            {showLimitReachedScreen && (
              <div className="chatbot-fourth-screen">
                <Image
                  src={Chatbotlimitreached}
                  alt="Limit Reached"
                  width={200}
                  height={200}
                />
                <h2 className="limit-reached-title">Daily Limit Reached!</h2>
                <p className="limit-reached-text">
                  {userData?.is_valid_plan && userData?.plan_access?.chat_bot_access ? (
                    <>
                      New queries unlock at <strong>12:00 AM</strong> - Ally will be waiting with fresh answers!
                    </>
                  ) : (
                    "Subscribe to unlock the full experience."
                  )}
                </p>
                <button
                  className="selected-btn"
                  onClick={() => {

                     // Close the chatbot
                    onToggle();
                    handleNewChat();
                    // Handle upgrade button click - you can add your upgrade logic here
                    if(userData?.is_valid_plan && userData?.plan_access?.chat_bot_access){ 
                    console.log("Upgrade button clicked");
                    }else{
                      if(userData?.is_b2c){
                      // setIsSubscriptionsPopup(true);

                      if(userData?.subscription_id != null && userData?.plan_access?.unlimited_revision_access == false){
        setUpgradePlanPopup(true);
      }else{
      setIsSubscriptionsPopup(true);
    }
                      }else{
                        setAcadAllyProPopup(true);
                      }
                    }
                    
                    // For example, redirect to subscription page or open upgrade modal
                  }}
                >
                 {userData?.is_valid_plan && userData?.plan_access?.chat_bot_access ? 'Go to journey' : "Upgrade"} 
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Delete Confirmation Popup */}
      {showDeletePopup && (
        <div className="popup-overlay" onClick={handleDeleteCancel}>
          <div className="quiz-popup-box" onClick={(e) => e.stopPropagation()}>
            <h3>Confirm Delete</h3>
            <p>Are you sure you want to delete this chat?</p>
            <div className="quiz-popup-btn">
              <button onClick={handleDeleteCancel} className="cancel-btn">
                Cancel
              </button>
              <button onClick={handleDeleteConfirm} className="yes-btn">
                Yes
              </button>
            </div>
          </div>
        </div>
      )}

{showImageModal && (
  <div 
    className="image-modal-overlay"
    onClick={handleCloseImageModal}
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "rgba(0, 0, 0, 0.8)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 10000,
      padding: "20px",
    }}
  >
    <div 
      className="image-modal-content"
      onClick={(e) => e.stopPropagation()}
      style={{
        position: "relative",
        maxWidth: "90vw",
        maxHeight: "90vh",
        backgroundColor: "white",
        borderRadius: "12px",
        padding: "20px",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
      }}
    >
      {/* Close button */}
      <button
        onClick={handleCloseImageModal}
        style={{
          position: "absolute",
          top: "10px",
          right: "10px",
          background: "rgba(0, 0, 0, 0.7)",
          color: "white",
          border: "none",
          borderRadius: "50%",
          width: "35px",
          height: "35px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          fontSize: "18px",
          fontWeight: "bold",
          zIndex: 1,
        }}
        aria-label="Close image"
      >
        <RxCross2 />
      </button>
      
      {/* Enlarged image */}
      <Image
        src={modalImageSrc}
        alt="Enlarged user image"
        width={800}
        height={600}
        style={{
          maxWidth: "100%",
          maxHeight: "80vh",
          height: "auto",
          width: "auto",
          borderRadius: "8px",
          objectFit: "contain",
        }}
        unoptimized
      />
    </div>
  </div>
)}

      {/* Share Popup */}
      {showSharePopup && (
        <div className="popup-overlay" onClick={handleShareClose}>
          <div className="popup-box" onClick={(e) => e.stopPropagation()}>
            <div className="popup-header">
              <h2>Share Chat</h2>
              <button
                className="close-btn"
                onClick={handleShareClose}
              >
                <RxCross2 />
              </button>
            </div>
            
            <div className="popup-content" style={{ marginTop: "20px" }}>
              <p
                style={{
                  fontSize: "14px",
                  fontWeight: "500",
                  color: "#5E5E5E",
                  marginBottom: "15px",
                }}
              >
                Share this chat with others using the link below:
              </p>
              <div
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <input
                  type="text"
                  value={shareInput}
                  readOnly
                  style={{
                    flex: 1,
                    padding: "10px",
                    border: "1px solid #ddd",
                    borderRadius: "5px",
                    fontSize: "14px",
                    backgroundColor: "#F5F5F5",
                    cursor: "default",
                  }}
                  placeholder="Enter share link"
                />
                <button
                  onClick={handleCopyShare}
                  style={{
                    padding: "10px 15px",
                    backgroundColor: shareCopyFeedback ? "#4CAF50" : "#535353",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: "500",
                    minWidth: "70px",
                    transition: "background-color 0.2s ease",
                  }}
                >
                  {shareCopyFeedback ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>
            {/* <div className="popup-footer">
              <button className="understood-btn" onClick={handleShareClose}>
                Close
              </button>
            </div> */}
          </div>
        </div>
      )}

      {/* Ally Profile Popup */}
      <AllyProfilePopup
        isOpen={showAllyProfile}
        onClose={handleAllyProfileClose}
        onSelectAlly={handleAllySelect}
        selectedAllyId={selectedAllyId}
        availableIcons={allyIcons}
        onAllyIconUpdate={onAllyIconUpdate} 
        chatIconUrl={chatIconUrl}
      />
    </>
  );
};

export default ChatBotScreen;
