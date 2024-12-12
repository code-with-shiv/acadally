import axios from "axios";


// lib/axios.js
const API_BASE_URL = process.env.NEXT_PUBLIC_ONBOARDING_API_URL
console.log("api_base_url", API_BASE_URL);
// const API_BASE_URL = "https://leap2.acadally.com/onboarding";
const TOKEN_REFRESH_URL = `${API_BASE_URL}onboarding/token/refresh/`;
console.log('TOKEN_REFRESH_URL',TOKEN_REFRESH_URL);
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
        console.log(roles);

        if (roles === "student") {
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

// // src/api/authApi.js
// import axios from 'axios';

// // Function to refresh token
// export const refreshTokenApi = async (refreshToken) => {
//   try {
//     const response = await axios.post('https://leap2.acadally.com/api/login/', {
//       refresh: refreshToken,
//     }, {
//       headers: {
//         "Content-Type": "application/json",
//       },
//     });
//     if (response.status === 200) {
//       return response.data.access; // Assuming the access token is in 'response.data.access'
//     }
//   } catch (error) {
//     console.error("Error refreshing token:", error);
//     throw error; // Rethrow the error to handle it in the calling function
//   }
// };



// 'use client';
// import React, { useState, useEffect } from 'react';
// import Header from '../../components/Header';
// import Sidebar from '../../components/Sidebar';
// import '../../../../public/style/onboarding.css';
// import TotalUser from '../../components/TotalUser';
// import { useSearchParams } from 'next/navigation';
// import axios from 'axios';
// import { refreshTokenApi } from '../../api/authApi'; // Import the refresh token API

// export default function CreateUser() {
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [isSmallScreen, setIsSmallScreen] = useState(false);
//   const [schoolName, setSchoolName] = useState("");
//   const [schoolCode, setSchoolCode] = useState("");
//   const [schoolId, setSchoolid] = useState(0);
//   const [schoolSectionData, setSchoolSectionData] = useState([]); 
//   const [board, setBoard] = useState("");
//   const [totalTeacher, setTotalTeacher] = useState(0);
//   const [totalStudent, setTotalStudent] = useState(0);
  
//   const [refreshToken, setRefreshToken] = useState("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzIxMzI0Nzc3LCJpYXQiOjE3MjEzMjQ0NzcsImp0aSI6ImJkOGU1YTc2ZGI2ZjQxZWY5YjU0ODEzMDRjODQyZTk4IiwidXNlcl9pZCI6Ik5vbmUifQ.-Xr2pL5LFUN0KLfbiUgzu1gX7dXCwyFxHb0Iiu6439c");
//   const [bearerToken, setBearerToken] = useState("");
  
//   const searchParams = useSearchParams();
//   const schoolNameParam = searchParams.get('schoolName');
//   const schoolCodeParam = searchParams.get('schoolCode');
//   const boardParam = searchParams.get('schoolBoard');
//   const schoolidparam = searchParams.get('schoolEditId');

//   useEffect(() => {
//     if (schoolNameParam) setSchoolName(schoolNameParam);
//     if (schoolCodeParam) setSchoolCode(schoolCodeParam);
//     if (boardParam) setBoard(boardParam);
//     if (schoolidparam) setSchoolid(schoolidparam);
//   }, [schoolNameParam, schoolCodeParam, boardParam]);

//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth < 925) {
//         setIsSmallScreen(true);
//         setIsCollapsed(true);
//       } else {
//         setIsSmallScreen(false);
//         setIsCollapsed(false);
//       }
//     };

//     window.addEventListener('resize', handleResize);
//     handleResize();

//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   const toggleSidebar = () => {
//     if (!isSmallScreen) {
//       setIsCollapsed(!isCollapsed);
//     }
//   };

//   const OnboardingApiUrl = process.env.NEXT_PUBLIC_ONBOARDING_API_URL;

//   useEffect(() => {
//     const apiCall = async () => {
//       try {
//         const response = await axios.get(`${OnboardingApiUrl}schools/${schoolId}/sections/`, {
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${bearerToken}`,
//           },
//         });

//         if (response.status === 200) {
//           const totalTeachers = response.data.data.total_teachers;
//           const totalStudents = response.data.data.total_students;
//           setTotalTeacher(totalTeachers);
//           setTotalStudent(totalStudents);
//           setSchoolSectionData(
//             response.data.data.sections.map(item => ({
//               id: item.public_id,
//               section_name: item.section_name,
//               total_teachers: totalTeachers,
//               total_students: totalStudents,
//             }))
//           );
//         }
//       } catch (error) {
//         console.error("Error:", error);
//         if (error.response && error.response.status === 401) {
//           try {
//             const newToken = await refreshTokenApi(refreshToken); // Call the refresh token API
//             setBearerToken(newToken); // Update the bearer token
//             await apiCall(); // Retry the API call with the new token
//           } catch (refreshError) {
//             console.error("Failed to refresh token:", refreshError);
//           }
//         }
//       }
//     };

//     if (schoolId) {
//       apiCall();
//     }
//   }, [schoolId, bearerToken]);

//   return (
//     <div className='container'>
//       <Sidebar isCollapsed={isCollapsed} />
//       <div className={`main-content ${isCollapsed ? 'expanded' : ''}`}>
//         <Header toggleSidebar={toggleSidebar} />
//         <main>
//           <TotalUser totalStudent={totalStudent} totalTeacher={totalTeacher} schoolSectionData={schoolSectionData} schoolId={schoolId} schoolName={schoolName} schoolCode={schoolCode} board={board} />
//         </main>
//       </div>
//     </div>
//   );
// }
