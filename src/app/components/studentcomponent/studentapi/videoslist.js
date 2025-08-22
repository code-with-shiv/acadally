import axiosInstance from "../../../auth";

// API call for reading URL
export const readUrl = async () => {
  try {
    const response = await axiosInstance.get('/studentapis/read_url');
    return response.data;
  } catch (error) {
    console.error('Error reading URL:', error);
    // throw error;
  }
};