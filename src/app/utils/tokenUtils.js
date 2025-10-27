/**
 * Validates a student access token by making a request to the student profile endpoint
 * @param {string} accessToken - The access token to validate
 * @param {string} apiBaseUrl - The base API URL
 * @returns {Promise<{isValid: boolean, userData?: object, error?: string}>}
 */
export const validateStudentAccessToken = async (accessToken, apiBaseUrl) => {
  try {
    const response = await axios.get(`${apiBaseUrl}studentapis/get_student_info`, {
      headers: {
        "Authorization": `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    });

    if (response.status === 200) {
      return {
        isValid: true,
        userData: response.data,
      };
    } else {
      return {
        isValid: false,
        error: "Invalid response from server",
      };
    }
  } catch (error) {
    if (error.response?.status === 401) {
      return {
        isValid: false,
        error: "Access token has expired or is invalid",
      };
    } else if (error.response?.status === 403) {
      return {
        isValid: false,
        error: "Access denied. Please contact support.",
      };
    } else if (error.response?.status === 404) {
      return {
        isValid: false,
        error: "Student details endpoint not found. Please contact support.",
      };
    } else {
      return {
        isValid: false,
        error: `Failed to validate access token. Server responded with ${error.response?.status || 'unknown error'}. Please try again.`,
      };
    }
  }
};
import axios from "axios";

/**
 * Validates an access token by making a request to the user profile endpoint
 * @param {string} accessToken - The access token to validate
 * @param {string} apiBaseUrl - The base API URL
 * @returns {Promise<{isValid: boolean, userData?: object, error?: string}>}
 */
export const validateAccessToken = async (accessToken, apiBaseUrl) => {
  try {
    const response = await axios.get(`${apiBaseUrl}teacherapis/teacher_details/`, {
      headers: {
        "Authorization": `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    });

    if (response.status === 200) {
      return {
        isValid: true,
        userData: response.data,
      };
    } else {
      return {
        isValid: false,
        error: "Invalid response from server",
      };
    }
  } catch (error) {
    if (error.response?.status === 401) {
      return {
        isValid: false,
        error: "Access token has expired or is invalid",
      };
    } else if (error.response?.status === 403) {
      return {
        isValid: false,
        error: "Access denied. Please contact support.",
      };
    } else if (error.response?.status === 404) {
      return {
        isValid: false,
        error: "Teacher details endpoint not found. Please contact support.",
      };
    } else {
      return {
        isValid: false,
        error: `Failed to validate access token. Server responded with ${error.response?.status || 'unknown error'}. Please try again.`,
      };
    }
  }
};

/**
 * Stores authentication tokens in localStorage
 * @param {string} accessToken - The access token
 * @param {string} role - The user role (teacher/student)
 * @param {string} refreshToken - Optional refresh token
 */
export const storeAuthTokens = (accessToken, role, refreshToken = null) => {
  localStorage.setItem("accessToken", accessToken);
  localStorage.setItem("role", role);
  
  if (refreshToken) {
    localStorage.setItem("refreshToken", refreshToken);
  }
};

/**
 * Clears all authentication tokens from localStorage
 */
export const clearAuthTokens = () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("role");
};
