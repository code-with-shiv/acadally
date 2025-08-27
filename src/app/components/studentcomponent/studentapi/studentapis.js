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