import axios from "axios";


// lib/axios.js
const API_BASE_URL = process.env.NEXT_PUBLIC_ONBOARDING_API_URL
const TOKEN_REFRESH_URL = `${API_BASE_URL}onboarding/token/refresh/`;
// Function to refresh the token
export const refreshToken = async (refreshTokenValue) => {
  try {
    const response = await axios.post(
      TOKEN_REFRESH_URL,
      { refresh: refreshTokenValue },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data; // Return new token data
  } catch (error) {
    console.error("Error refreshing token:", error);
    throw error; // Rethrow error to handle it in the interceptor
  }
};

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add a request interceptor to attach the access token
axiosInstance.interceptors.request.use(
  (config) => {
    try {
      const accessToken = localStorage.getItem("accessToken"); // Retrieve access token from storage
      if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
      }
    } catch (error) {
      console.error("Error accessing localStorage:", error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add a response interceptor to handle 401 errors
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    console.log('nadeem',error);

    if(error.response && error.response.status == 403){

      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      let roles = localStorage.getItem("role");
        if (roles == "student") {
          window.location.href = "/";
        }else if (roles == "admin"){
          window.location.href = "/";
        }else if (roles == "teacher"){
          window.location.href = "/";
        }else{
          window.location.href = "/adminlogin";
        }
    }
    // If the error is due to unauthorized access
    if (error.response && error.response.status == 401 && !originalRequest._retry) {
      originalRequest._retry = true; // Prevent infinite loops
      try {
        const refreshTokenValue = localStorage.getItem("refreshToken"); // Retrieve refresh token
        const newTokenData = await refreshToken(refreshTokenValue); // Refresh the token

        // Update localStorage and Axios default headers
        localStorage.setItem("accessToken", newTokenData.access);
        axios.defaults.headers.common["Authorization"] = `Bearer ${newTokenData.access}`;

        return axiosInstance(originalRequest); // Retry the original request
      } catch (refreshError) {
        console.error("Failed to refresh token:", refreshError);
        // Redirect to login or handle logout
        let roles = localStorage.getItem("role");
        if (roles == "student") {
          window.location.href = "/";
        }else if (roles == "admin"){
          window.location.href = "/";
        }else if (roles == "teacher"){
          window.location.href = "/";
        }else{
          window.location.href = "/adminlogin";
        }

         // Change this to your login route
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
