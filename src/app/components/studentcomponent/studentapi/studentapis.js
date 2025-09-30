import axiosInstance from "../../../auth";

// API to get amount by grade
export const getAmountByGrade = async () => {
  try {
    const response = await axiosInstance.post("/studentapis/get_amount_by_grade");
    return response.data;
  } catch (error) {
    console.error("Error getting amount by grade:", error);
    throw error;
  }
};

// API to submit chat feedback
export const submitChatFeedback = async (liked, feedback = "", counterNum = null, chatId = null) => {
  try {
    const requestBody = {
      liked: liked, // 0 for dislike, 1 for like
      feedback: feedback, // text feedback
      counter_num: counterNum, // counter number
      chat_id: chatId // chat ID
    };

    const response = await axiosInstance.post("/allyapi/chat_feedback", requestBody);
    return response.data;
  } catch (error) {
    console.error("Error submitting chat feedback:", error);
    throw error;
  }
};

// API to get student counter
export const getStudentCounter = async () => {
  try {
    const response = await axiosInstance.get("/allyapi/get_student_counter");
    return response.data;
  } catch (error) {
    console.error("Error getting student counter:", error);
    throw error;
  }
};


// API to upload image and get URI
export const getImageUri = async (imageBase64) => {
  try {
    const requestBody = {
      imageBase64: imageBase64
    };

    const response = await axiosInstance.post("/allyapi/get_image_uri", requestBody);
    return response.data;
  } catch (error) {
    console.error("Error uploading image:", error);
    throw error;
  }
};


// API to get chat history
export const getChatHistory = async (chatId = null) => {
  try {
    const url = chatId ? `/allyapi/get_chat_history?chat_id=${chatId}` : `/allyapi/get_chat_history`;
    const response = await axiosInstance.get(url);
    return response.data;
  } catch (error) {
    console.error("Error getting chat history:", error);
    throw error;
  }
};

// API to delete chat by ID
export const deleteChatById = async (chatId) => {
  try {
    const response = await axiosInstance.delete(`/allyapi/delete_chat_id?chat_id=${chatId}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting chat:", error);
    throw error;
  }
};

// API to rename chat
export const renameChatById = async (chatId, newName) => {
  try {
    const requestBody = {
      chat_id: chatId,
      new_name: newName
    };

    const response = await axiosInstance.patch(`/allyapi/rename_chat_name`, requestBody);
    return response.data;
  } catch (error) {
    console.error("Error renaming chat:", error);
    throw error;
  }
};

// API to get chat history PDF
export const getChatHistoryPdf = async (chatId) => {
  try {
    const response = await axiosInstance.get(`/allyapi/get_chat_history_pdf?chat_id=${chatId}`);
    return response.data;
  } catch (error) {
    console.error("Error getting chat history PDF:", error);
    throw error;
  }
};