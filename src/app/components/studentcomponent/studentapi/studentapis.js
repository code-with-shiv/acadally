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
export const submitChatFeedback = async (liked, feedback = "", counterNum = null, chatId = null,pageType = 'explore_knowledge') => {
  try {
    const requestBody = {
      liked: liked, // 0 for dislike, 1 for like
      feedback: feedback, // text feedback
      counter_num: counterNum, // counter number
      chat_id: chatId, // chat ID
      page_type: pageType
    };

    const response = await axiosInstance.post("/allyapi/chat_feedback", requestBody);
    return response.data;
  } catch (error) {
    console.error("Error submitting chat feedback:", error);
    throw error;
  }
};

// API to get student counter
export const getStudentCounter = async (pageType = 'explore_knowledge') => {
  try {
    const response = await axiosInstance.get(`/allyapi/get_student_counter?page_type=${pageType}`);
    return response.data;
  } catch (error) {
    console.error("Error getting student counter:", error);
    throw error;
  }
};


// API to upload image and get URI
export const getImageUri = async (imageBase64,pageType = 'explore_knowledge') => {
  try {
    const requestBody = {
      imageBase64: imageBase64,
      page_type: pageType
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
export const deleteChatById = async (chatId,pageType = 'explore_knowledge') => {
  try {
    const response = await axiosInstance.delete(`/allyapi/delete_chat_id?chat_id=${chatId}&page_type=${pageType}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting chat:", error);
    throw error;
  }
};

// API to rename chat
export const renameChatById = async (chatId, newName,pageType = 'explore_knowledge') => {
  try {
    const requestBody = {
      chat_id: chatId,
      new_name: newName
    };

    const response = await axiosInstance.patch(`/allyapi/rename_chat_name?page_type=${pageType}`, requestBody);
    return response.data;
  } catch (error) {
    console.error("Error renaming chat:", error);
    throw error;
  }
};

// API to get chat history PDF
export const getChatHistoryPdf = async (chatId,pageType = 'explore_knowledge') => {
  try {
    const response = await axiosInstance.get(`/allyapi/get_chat_history_pdf?chat_id=${chatId}&page_type=${pageType}`);
    return response.data;
  } catch (error) {
    console.error("Error getting chat history PDF:", error);
    throw error;
  }
};


export const getLwaCloneQuestion = async (reviewQuestionId, pageType = 'similar_question') => {
  try {
    const response = await axiosInstance.get(`/allyapi/get_lwa_clone_ques?review_question_id=${reviewQuestionId}&page_type=${pageType}`);

    
    return response.data;;
  } catch (error) {
    console.error('Error fetching LWA clone question:', error);
    throw error;
  }
};



// API to get student ally icon
export const getStudentAllyIcon = async () => {
  try {
    const response = await axiosInstance.get("/allyapi/student_ally_icon");
    return response.data;
  } catch (error) {
    console.error("Error getting student ally icon:", error);
    throw error;
  }
};

// API to create/update ally icon with new URL
export const updateAllyIcon = async (icon_id) => {
  try {
    const requestBody = {
      new_icon_id: icon_id
    };

    const response = await axiosInstance.post("/allyapi/student_ally_icon", requestBody);
    return response.data;
  } catch (error) {
    console.error("Error updating ally icon:", error);
    throw error;
  }
};

// Alternative: Separate functions for each CRUD operation
export const getAllyIcons = async () => {
  try {
    const response = await axiosInstance.get("/allyapi/crud_ally_icons");
    return response.data;
  } catch (error) {
    console.error("Error getting ally icons:", error);
    throw error;
  }
};

export const createAllyIcon = async (iconData) => {
  try {
    const response = await axiosInstance.post("/allyapi/crud_ally_icons", iconData);
    return response.data;
  } catch (error) {
    console.error("Error creating ally icon:", error);
    throw error;
  }
};

export const deleteAllyIcon = async (iconData) => {
  try {
    const response = await axiosInstance.delete("/allyapi/crud_ally_icons", { icon_id: iconData });
    return response.data;
  } catch (error) {
    console.error("Error deleting ally icon:", error);
    throw error;
  }
};


// API to get board grade student plans
export const getStudentPlans = async () => {
  try {
    const response = await axiosInstance.get("/studentapis/get_board_grade_student_plans");
    return response.data;
  } catch (error) {
    console.error("Error getting student ally icon:", error);
    console.error("Error getting student plans:", error);
    throw error;
  }
};
