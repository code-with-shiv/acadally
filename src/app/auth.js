// import axios from "axios";


// // lib/axios.js
// const API_BASE_URL = process.env.NEXT_PUBLIC_ONBOARDING_API_URL
// const TOKEN_REFRESH_URL = `${API_BASE_URL}onboarding/token/refresh/`;
// // Function to refresh the token
// export const refreshToken = async (refreshTokenValue) => {
//   console.log('nadeem11',refreshTokenValue);
//   try {
//     const response = await axios.post(
//       TOKEN_REFRESH_URL,
//       { refresh: refreshTokenValue },
//       {
//         headers: {
//           "Content-Type": "application/json",
//         },
//       }
//     );
//     return response.data; // Return new token data
//   } catch (error) {
//     console.error("Error refreshing token:", error);
//     throw error; // Rethrow error to handle it in the interceptor
//   }
// };

// const axiosInstance = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // Add a request interceptor to attach the access token
// axiosInstance.interceptors.request.use(
//   (config) => {
//     try {
//       const accessToken = localStorage.getItem("accessToken"); // Retrieve access token from storage
//       if (accessToken) {
//         config.headers.Authorization = `Bearer ${accessToken}`;
//       }
//     } catch (error) {
//       console.error("Error accessing localStorage:", error);
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// // Add a response interceptor to handle 401 errors
// axiosInstance.interceptors.response.use(
//   (response) => {
//     return response;
//   },
//   async (error) => {
//     const originalRequest = error.config;
//     console.log('nadeem',error);

//     if(error.response && error.response.status == 403){

//       localStorage.removeItem('accessToken');
//       localStorage.removeItem('refreshToken');
//       let roles = localStorage.getItem("role");
//         if (roles == "student") {
//           window.location.href = "/";
//         }else if (roles == "admin"){
//           window.location.href = "/";
//         }else if (roles == "teacher"){
//           window.location.href = "/";
//         }else{
//           window.location.href = "/";
//         }
//     }
//     // If the error is due to unauthorized access
//     if (error.response && error.response.status == 401 && !originalRequest._retry) {
//       originalRequest._retry = true; // Prevent infinite loops
//       try {
//         const refreshTokenValue = localStorage.getItem("refreshToken"); // Retrieve refresh token
//         const newTokenData = await refreshToken(refreshTokenValue); // Refresh the token

//         // Update localStorage and Axios default headers
//         // localStorage.setItem("accessToken", newTokenData.access);

//         if (newTokenData.access) {
//           localStorage.setItem("accessToken", newTokenData.access);
//         }
//         if (newTokenData.refresh) {
//           localStorage.setItem("refreshToken", newTokenData.refresh);
//         }
      
//         axios.defaults.headers.common["Authorization"] = `Bearer ${newTokenData.access}`;

//         return axiosInstance(originalRequest); // Retry the original request
//       } catch (refreshError) {
//         console.error("Failed to refresh token:", refreshError);
//         // Redirect to login or handle logout
//         let roles = localStorage.getItem("role");
//         if (roles == "student") {
//           window.location.href = "/";
//         }else if (roles == "admin"){
//           window.location.href = "/";
//         }else if (roles == "teacher"){
//           window.location.href = "/";
//         }else{
//           window.location.href = "/";
//         }

//          // Change this to your login route
//         return Promise.reject(refreshError);
//       }
//     }

//     return Promise.reject(error);
//   }
// );

// export default axiosInstance;


import axios from "axios";

// lib/axios.js
const API_BASE_URL = process.env.NEXT_PUBLIC_ONBOARDING_API_URL;
const TOKEN_REFRESH_URL = `${API_BASE_URL}onboarding/token/refresh/`;

// Function to refresh the token (no Authorization header used here)
export const refreshToken = async (refreshTokenValue) => {
  console.log('nadeem11', refreshTokenValue);
  try {
    const response = await axios.post(
      TOKEN_REFRESH_URL,
      { refresh: refreshTokenValue }
    );
    return response.data; // Return new token data
  } catch (error) {
    console.error("Error refreshing token:", error);
    throw error;
  }
};

// Create an Axios instance
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Attach access token on all requests (except refreshToken API)
axiosInstance.interceptors.request.use(
  (config) => {
    try {
      const accessToken = localStorage.getItem("accessToken");
      if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
      }
    } catch (error) {
      console.error("Error accessing localStorage:", error);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Response interceptor to handle token refresh
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    // console.log('nadeem', error);

    // Handle 403 - force logout
    if (error.response && error.response.status === 403) {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      const role = localStorage.getItem("role");
      window.location.href = "/";
    }

    // Handle 401 - try to refresh token once
    if (
      error.response &&
      error.response.status === 401 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;
      try {
        const refreshTokenValue = localStorage.getItem("refreshToken");
        const newTokenData = await refreshToken(refreshTokenValue);

        // ✅ Store new tokens
        if (newTokenData.access) {
          localStorage.setItem("accessToken", newTokenData.access);
        }
        if (newTokenData.refresh) {
          localStorage.setItem("refreshToken", newTokenData.refresh);
        }

        // ✅ Update retry request with new token
        originalRequest.headers.Authorization = `Bearer ${newTokenData.access}`;

        return axiosInstance(originalRequest);
      } catch (refreshError) {
        console.error("Failed to refresh token:", refreshError);
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        const role = localStorage.getItem("role");
        window.location.href = "/";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
