// "use client";
// import React, { useState, useRef, useEffect } from "react";
// import { Chart } from "react-google-charts";
// import { API_URL, API_URL2, getAuthTokens } from "@/utils/auth";
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   Title,
//   Tooltip,
//   Legend,
// } from "chart.js";
// import Enrollment2 from "@/app/components/Enrollment2";
// import { getSchoolId } from "@/utils/auth";
// import {
//   ChartLoader,
//   TableRowsLoader,
//   TwoColsRowsLoader,
// } from "@/utils/Loaders";
// import Link from "next/link";
// import { FaAngleDown, FaAngleUp } from "react-icons/fa";
// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   Title,
//   Tooltip,
//   Legend
// );
// import { Line } from 'react-chartjs-2';


// const summaryCards = [
//   {
//     label: "No. of Questions",
//     value: "2456",
//     image: "/images/brain-question-mark (1) 2.svg",
//     color: "#E6F4EA",
//     textColor: "#1A7F5A",
//     name: "total_questions",
//   },
//   {
//     label: "Accuracy",
//     value: "24%",
//     image: "/images/brain-question-mark (1) 2 (1).svg",
//     color: "#EDEBFB",
//     textColor: "#7B61FF",
//     name: "accuracy_rate",
//   },
//   {
//     label: "No of Gaps Bridged",
//     value: "3000",
//     image: "/images/brain-question-mark (1) 2 (2).svg",
//     color: "#E6F0FA",
//     textColor: "#3B82F6",
//     name: "total_level_ups",
//   },
//   {
//     label: "Mastery Growth %",
//     value: "56%",
//     image: "/images/brain-question-mark (1) 2 (3).svg",
//     color: "#FFF6E6",
//     textColor: "#F59E42",
//     name: "growth_rate",
//   },
// ];

// const chartData = {
//   labels: ["June", "July", "August", "September", "October", "November"],
//   datasets: [
//     {
//       label: "# questions",
//       data: [200, 1000, 500, 1300, 800, 1600],
//       fill: true,
//       backgroundColor: "rgba(52, 199, 89, 0.1)",
//       borderColor: "#34C759",
//       pointBackgroundColor: "#34C759",
//       tension: 0.4,
//     },
//   ],
// };

// const chartOptions = {
//   responsive: true,
//   plugins: {
//     legend: { display: false },
//     title: { display: false },
//   },
//   scales: {
//     y: {
//       beginAtZero: true,
//       ticks: { color: "#1A7F5A", font: { size: 12, weight: "bold" } },
//       grid: { color: "#E5E7EB" },
//     },
//     x: {
//       ticks: { color: "#1A7F5A", font: { size: 12, weight: "bold" } },
//       grid: { display: false },
//     },
//   },
// };

// export default function Enrollment() {
//   const [selected, setSelected] = useState(0);
//   const cardRefs = useRef([]);

//   const [schoolPerformance, setSchoolPerformance] = useState(null);
//   const [schoolPerformanceLoading, setSchoolPerformanceLoading] =
//     useState(false);
//   const [schoolPerformanceError, setSchoolPerformanceError] = useState(null);
//   const [monthlyStats, setMonthlyStats] = useState(null);
//   const [monthlyStatsLoading, setMonthlyStatsLoading] = useState(false);
//   const [monthlyStatsError, setMonthlyStatsError] = useState(null);
//   const [subjectPerformance, setSubjectPerformance] = useState([]);
//   const [subjectPerformanceLoading, setSubjectPerformanceLoading] =
//     useState(false);
//   const [subjectPerformanceError, setSubjectPerformanceError] = useState(null);
//   const [studentPerformance, setStudentPerformance] = useState(null);
//   const [studentPerformanceLoading, setStudentPerformanceLoading] =
//     useState(false);
//   const [studentPerformanceError, setStudentPerformanceError] = useState(null);
//   const [teacherPerformance, setTeacherPerformance] = useState(null);
//   const [teacherPerformanceLoading, setTeacherPerformanceLoading] =
//     useState(false);
//   const [teacherPerformanceError, setTeacherPerformanceError] = useState(null);
//   const [sectionPerformace, setSectionPerformance] = useState(null);
//   const [sectionPerformanceLoading, setSectionPerformanceLoading] =
//     useState(false);
//   const [sectionPerformanceError, setSectionPerformanceError] = useState(null);

//   async function getSchoolPerformance1() {
//     try {
//       setSchoolPerformanceLoading(true);
//       setSchoolPerformanceError(null); // Reset error before fetching
//       // getSchoolId from localhost
//       const schoolId = getSchoolId();
//       const { access, refresh } = getAuthTokens();
//       if (!schoolId) {
//         throw Error("School ID not found");
//       }

//       const data = await fetch(
//         `${API_URL2}/api/school-performance/?school_id=${schoolId}`,
//         {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${access}`,
//           },
//         }
//       );
//       const res = await data.json();
//       if (res.status_code === 200) {
//         setSchoolPerformance(res.data);
//       } else {
//         setSchoolPerformance(null);
//         setSchoolPerformanceError(
//           res.message || "Failed to fetch school performance"
//         );
//       }
//     } catch (error) {
//       setSchoolPerformanceError(
//         error.message || "Failed to fetch school performance"
//       );
//     } finally {
//       setSchoolPerformanceLoading(false);
//     }
//   }
//   async function getMonthlyQuesStats1() {
//     try {
//       setMonthlyStatsLoading(true);
//       setMonthlyStatsError(null);
//       const schoolId = getSchoolId();
//       const { access, refresh } = getAuthTokens();
//       if (!schoolId) {
//         throw Error("School ID not found");
//         return;
//       }
//       const data = await fetch(
//         `${API_URL2}/api/monthly-question-stats/?school_id=${schoolId}`,
//         {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${access}`,
//           },
//         }
//       );
//       console.log(data, "monthly stats data");
//       const res = await data.json();
//       setMonthlyStats(res.data);
//     } catch (error) {
//       setMonthlyStatsError(
//         error.message || "Failed to fetch monthly question stats"
//       );
//     } finally {
//       setMonthlyStatsLoading(false);
//     }
//   }
//   // async function getSubjectPerformance() {
//   //   try {
//   //     setSubjectPerformanceLoading(true);
//   //     setSubjectPerformanceError(null);
//   //     const data = await fetchSubjectPerformance({ school_id: 2 });
//   //     setSubjectPerformance(data);
//   //   } catch (error) {
//   //     setSubjectPerformanceError(error.message || "Failed to fetch subject performance");
//   //   } finally {
//   //     setSubjectPerformanceLoading(false);
//   //   }
//   // }
//   async function getSubjectPerformance1() {
//     try {
//       setSubjectPerformanceLoading(true);
//       setSubjectPerformanceError(null);
//       const schoolId = getSchoolId();
//       const { access, refresh } = getAuthTokens();
//       const data = await fetch(
//         `${API_URL2}/api/subject-performance/?school_id=${schoolId}`,
//         {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${access}`,
//           },
//         }
//       );
//       const res = await data.json();
//       if (res.status_code !== 200 || !res.data) {
//         setSubjectPerformance(null);
//         setSubjectPerformanceError(
//           res.message || "No subject performance data found for this school."
//         );
//       } else {
//         setSubjectPerformance(res.data);
//       }
//     } catch (error) {
//       setSubjectPerformanceError(
//         error.message || "Failed to fetch subject performance"
//       );
//     } finally {
//       setSubjectPerformanceLoading(false);
//     }
//   }
//   async function getStudentPerformance1() {
//     try {
//       setStudentPerformanceLoading(true);
//       setStudentPerformanceError(null);
//       const schoolId = getSchoolId();
//       const { access, refresh } = getAuthTokens();
//       const data = await fetch(
//         `${API_URL2}/api/student-performance/?school_id=${schoolId}&page=1&page_size=10`,
//         {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${access}`,
//           },
//         }
//       );
//       const res = await data.json();
//       if (res.status_code !== 200 || !res.data) {
//         setStudentPerformance(null);
//         setStudentPerformanceError(
//           res.message || "No student performance data found for this school."
//         );
//       } else {
//         setStudentPerformance(res.data);
//       }
//     } catch (error) {
//       setStudentPerformanceError(
//         error.message || "Failed to fetch student performance"
//       );
//     } finally {
//       setStudentPerformanceLoading(false);
//     }
//   }
//   async function getTeacherPerformance1() {
//     try {
//       setTeacherPerformanceLoading(true);
//       setTeacherPerformanceError(null);
//       const schoolId = getSchoolId();
//       const { access, refresh } = getAuthTokens();
//       const data = await fetch(
//         `${API_URL2}/api/teacher-performance/?school_id=${schoolId}&page=1&page_size=10`,
//         {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${access}`,
//           },
//         }
//       );
//       const res = await data.json();
//       if (res.status_code !== 200 || !res.data) {
//         setTeacherPerformance(null);
//         setTeacherPerformanceError(
//           res.message || "No teacher performance data found for this school."
//         );
//       } else {
//         setTeacherPerformance(res.data);
//       }
//     } catch (error) {
//       setTeacherPerformanceError(
//         error.message || "Failed to fetch teacher performance"
//       );
//     } finally {
//       setTeacherPerformanceLoading(false);
//     }
//   }
//   async function getSectionPerformance1() {
//     try {
//       setSectionPerformanceLoading(true);
//       setSectionPerformanceError(null);
//       const schoolId = getSchoolId();
//       const { access, refresh } = getAuthTokens();
//       const data = await fetch(
//         `${API_URL2}/api/section-performance/?school_id=${schoolId}&page=1&page_size=10`,
//         {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${access}`,
//           },
//         }
//       );
//       const res = await data.json();
//       if (res.status_code !== 200 || !res.data) {
//         setSectionPerformance(null);
//         setSectionPerformanceError(
//           res.message || "No section performance data found for this school."
//         );
//       } else {
//         setSectionPerformance(res.data);
//       }
//     } catch (error) {
//       setSectionPerformanceError(
//         error.message || "Failed to fetch section performance"
//       );
//     } finally {
//       setSectionPerformanceLoading(false);
//     }
//   }
//   // async function getStudentPerformance() {
//   //   try {
//   //     setStudentPerformanceLoading(true);
//   //     setStudentPerformanceError(null);
//   //     const data = await fetchStudentPerformance({ school_id: 2, page: 1, page_size: 10 });
//   //     setStudentPerformance(data);
//   //   } catch (error) {
//   //     setStudentPerformanceError(error.message || "Failed to fetch student performance");
//   //   } finally {
//   //     setStudentPerformanceLoading(false);
//   //   }
//   // }
//   // async function getMonthlyQuesStats() {
//   //   try {
//   //     setMonthlyStatsLoading(true);
//   //     setMonthlyStatsError(null);
//   //     const data = await fetchMonthlyQuestionStats({ school_id: 88 });
//   //     console.log(data, "monthly stats data");
//   //     setMonthlyStats(data);
//   //   } catch (error) {
//   //     setMonthlyStatsError(error.message || "Failed to fetch monthly question stats");
//   //   } finally {
//   //     setMonthlyStatsLoading(false);
//   //   }
//   // }
//   useEffect(() => {
//     getSchoolPerformance1();
//     getMonthlyQuesStats1();
//     getSubjectPerformance1();
//     getStudentPerformance1();
//     getTeacherPerformance1();
//     getSectionPerformance1();
//   }, []);

//   console.log(selected, "selected idx   ");
//   return (
//     <>
//       <div
//         style={{ background: "#F7FAFC", minHeight: "100vh", padding: "32px" }}
//         className="bg-white"
//       >
//         <h2 className="font-bold text-2xl text-[#383838] mb-6">
//           School Performance Overview
//         </h2>
//         <div>
//           {/* Summary Cards */}
//           {schoolPerformanceError ? (
//             <div className="my-4 p-4 bg-red-100 text-red-700 border border-red-300 rounded-md">
//               <strong>Error:</strong> {schoolPerformanceError}
//             </div>
//           ) : (
//             <div className="bg-white flex gap-4 relative">
//               {summaryCards.map((card, idx) => (
//                 <div
//                   key={card.label}
//                   ref={(el) => (cardRefs.current[idx] = el)}
//                   onClick={() => setSelected(idx)}
//                   className="flex-1 min-w-0 hover:cursor-pointer flex justify-between items-center p-4 rounded-lg transition-all duration-200"
//                   style={{
//                     backgroundColor: card.color,
//                     border: `2px solid ${card.textColor}`,
//                     boxShadow:
//                       selected === idx
//                         ? "0 2px 8px rgba(0, 0, 0, 0.1)"
//                         : "none",
//                   }}
//                 >
//                   {/* Left: Text Column */}
//                   <div>
//                     <div className="text-gray-500 font-bold text-sm mb-1">
//                       {card.label}
//                     </div>
//                     <div
//                       className="font-bold text-2xl text-[#383838]"
//                     >
//                       {schoolPerformanceLoading ? (
//                         <div className="w-14 h-8 animate-pulse bg-gray-400 rounded-md"></div>
//                       ) : (
//                         <div>
//                           {Math.round(
//                             Number(schoolPerformance?.[card.name])
//                           ).toLocaleString()}
//                           {card.name === "accuracy_rate" ||
//                           card.name === "growth_rate"
//                             ? "%"
//                             : ""}
//                         </div>
//                       )}
//                     </div>
//                     {card.sub && (
//                       <div
//                         className="font-medium text-sm mt-1"
//                         style={{ color: card.textColor }}
//                       >
//                         {card.sub}
//                       </div>
//                     )}
//                   </div>
//                   {/* Right: Icon */}
//                   <div
//                     className="bg-white rounded-full p-2 w-12 h-12 flex items-center justify-center"
//                   >
//                     <img
//                       src={card.image}
//                       alt={card.label}
//                       className="w-8 h-8"
//                     />
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//           <div className="bg-white shadow-md rounded-3xl  mt-6">
//             {" "}
//             {/* Static Detail Div Centered Below Cards */}
//             <div className="relative flex items-center py-4">
//               <div className="font-bold text-4xl text-[#10B257] pl-4">
//                 {monthlyStats &&
//                 monthlyStats.monthly_stats &&
//                 monthlyStats.monthly_stats.length > 0
//                   ? `+${monthlyStats.monthly_stats[
//                       monthlyStats.monthly_stats.length - 1
//                     ].total_questions.toLocaleString()}`
//                   : "+0"}
//               </div>
//               <div
//                 className="text-xs text-[#636363] pl-4 pb-1"
//               >
//                 attempted in{" "}
//                 {monthlyStats &&
//                 monthlyStats.monthly_stats &&
//                 monthlyStats.monthly_stats.length > 0
//                   ? monthlyStats.monthly_stats[
//                       monthlyStats.monthly_stats.length - 1
//                     ].month
//                   : "current month"}
//               </div>
//             </div>
//             {/* Chart Section */}
//             <div
//               style={{ marginTop: 20, padding: 12, width: "100%" }}
//               className="bg-white"
//             >
//               <div style={{ width: "100%", height: "350px" }}>
//                 {monthlyStatsLoading ? (
//                   <ChartLoader />
//                 ) : monthlyStatsError ? (
//                   <div style={{ color: "red" }}>{monthlyStatsError}</div>
//                 ) : monthlyStats && monthlyStats.monthly_stats ? (
//                   monthlyStats.monthly_stats.length === 0 ? (
//                     <div
//                       style={{
//                         color: "#888",
//                         textAlign: "center",
//                         padding: "40px 0",
//                       }}
//                     >
//                       No monthly question statistics available for this school.
//                     </div>
//                   ) : (
//                     <Line
//                       data={{
//                         labels: monthlyStats.monthly_stats.map((item) => item.month),
//                         datasets: [
//                           {
//                             label: 'questions',
//                             data: monthlyStats.monthly_stats.map((item) => item.total_questions),
//                             borderColor: '#34C759',
//                             backgroundColor: 'rgba(52, 199, 89, 0.1)',
//                             fill: true,
//                             tension: 0.4,
//                             pointRadius: 8,
//                             pointHoverRadius: 10,
//                             pointBackgroundColor: '#34C759',
//                             pointBorderColor: '#34C759',
//                             pointBorderWidth: 3,
//                           },
//                         ],
//                       }}
//                       options={{
//                         responsive: true,
//                         maintainAspectRatio: false,
//                         plugins: {
//                           legend: { display: false },
//                         },
//                         scales: {
//                           x: {
//                             title: {
//                               display: true,
//                               text: 'Month',
//                               color: '#099C6D',
//                               font: { size: 16, weight: 'bold' },
//                             },
//                             ticks: {
//                               color: '#535353',
//                               font: { size: 12, weight: 'bold' },
//                             },
//                             grid: { display: false },
//                           },
//                           y: {
//                             title: {
//                               display: true,
//                               text: '# questions',
//                               color: '#099C6D',
//                               font: { size: 16, weight: 'bold' },
//                             },
//                             ticks: {
//                               color: '#B3B3B3',
//                               font: { size: 12, weight: 'bold' },
//                             },
//                             grid: { color: '#E5E7EB' },
//                             beginAtZero: true,
//                           },
//                         },
//                       }}
//                     />
//                   )
//                 ) : null}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       <Enrollment2
//         subjectPerformance={subjectPerformance}
//         loading={subjectPerformanceLoading}
//         error={subjectPerformanceError}
//       />
//       <StudentPerformance
//         data={studentPerformance}
//         loading={studentPerformanceLoading}
//         error={studentPerformanceError}
//       />
//       <TeachersPerformance
//         data={teacherPerformance}
//         loading={teacherPerformanceLoading}
//         error={teacherPerformanceError}
//       />
//       <SectionPerformance
//         data={sectionPerformace}
//         loading={sectionPerformanceLoading}
//         error={sectionPerformanceError}
//       />
//     </>
//   );
// }

// // const achievers = [
// //   { name: "Arsh Jijotiya", section: "7 B", badges: 16 },
// //   { name: "Arlene McCoy", section: "7 B", badges: 16 },
// //   { name: "Floyd Miles", section: "7 B", badges: 16 },
// //   { name: "Eleanor Pena", section: "7 B", badges: 16 },
// //   { name: "Eleanor Pena", section: "7 B", badges: 16 },
// //   { name: "Savannah Nguyen", section: "7 B", badges: 16 },
// //   { name: "Wade Warren", section: "7 B", badges: 16 },
// //   { name: "Theresa Webb", section: "7 B", badges: 16 },
// //   { name: "Theresa Webb", section: "7 B", badges: 16 },
// //   { name: "Theresa Webb", section: "7 B", badges: 16 },
// // ];

// const growth = Array(10).fill({
//   name: "Bessie Cooper",
//   section: "7 B",
//   levelUps: 48,
// });

// // const tableHeaderStyle = {
// //   background: "#f5f8ff",
// //   color: "#2d6cdf",
// //   fontWeight: 600,
// // };

// // const cardStyle = {
// //   background: "#fff",
// //   borderRadius: 10,
// //   boxShadow: "0 2px 8px rgba(44, 62, 80, 0.07)",
// //   padding: 20,
// //   marginBottom: 20,
// // };

// const StudentPerformance = ({ data, loading, error }) => {
//   // Removed sorting state and handlers

//   // Sorted data for Top Achievers (now just as received)
//   const sortedAchievers = React.useMemo(() => {
//     if (!Array.isArray(data?.top_achievers?.students)) return [];
//     return data.top_achievers.students;
//   }, [data?.top_achievers?.students]);

//   // Sorted data for Top Growth (now just as received)
//   const sortedGrowth = React.useMemo(() => {
//     if (!Array.isArray(data?.top_growth?.students)) return [];
//     return data.top_growth.students;
//   }, [data?.top_growth?.students]);

//   return (
//     <div className="bg-[#f5f8ff] p-8 rounded-lg">
//       <div className="flex justify-between items-center mb-2.5">
//         <h2 className="flex-1 text-2xl font-bold text-[#383838]">
//           Student Performance
//         </h2>
//         <Link href={"/admin/student"}>
//           <button
//             className="bg-[#1C4CC3] text-white border-none rounded px-6 py-2 font-semibold cursor-pointer"
//           >
//             View Details
//           </button>
//         </Link>
//       </div>
//       <div className="flex gap-5">
//         {/* Top Achievers */}
//         <div className="flex-1 bg-white rounded-lg shadow-md py-5 mb-5">
//           <div className="flex items-center mb-4 px-5">
//             <span className="text-2xl mr-2">
//               <img
//                 src={"/images/Badge.svg"}
//                 className="align-middle inline-block"
//               />
//             </span>
//             <span className="font-bold text-lg text-[#383838]">Top Achievers</span>
//           </div>
//           <table className="w-full border-collapse">
//             <thead>
//               <tr

//                 style={{
//                   background: "#f5f8ff",
//                   color: "#2d6cdf",
//                   fontWeight: 600,
//                 }}
//               >
//                 <th
//                   style={{
//                     textAlign: "center",
//                     verticalAlign: "middle",
//                     padding: 8,
//                   }}
//                 >
//                   <div
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       gap: 4,
//                     }}
//                   >
//                     Student
//                   </div>
//                 </th>
//                 <th
//                   style={{
//                     textAlign: "center",
//                     verticalAlign: "middle",
//                     padding: 8,
//                   }}
//                 >
//                   <div
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       gap: 4,
//                     }}
//                   >
//                     Section
//                   </div>
//                 </th>
//                 <th
//                   style={{
//                     textAlign: "center",
//                     verticalAlign: "middle",
//                     padding: 8,
//                   }}
//                 >
//                   <div
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       gap: 4,
//                     }}
//                   >
//                     # Badges
//                   </div>
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <TableRowsLoader />
//               ) : error ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     style={{ textAlign: "center", padding: 10, color: "red" }}
//                   >
//                     {error}
//                   </td>
//                 </tr>
//               ) : sortedAchievers?.length > 0 ? (
//                 sortedAchievers.map((a, i) => (
//                   <tr key={i} style={{ borderBottom: "1px solid #f0f0f0" }}>
//                     <td
//                       style={{
//                         padding: 8,
//                         textAlign: "center",
//                         verticalAlign: "middle",
//                       }}
//                     >
//                       {a?.student_name}
//                     </td>
//                     <td
//                       style={{
//                         padding: 8,
//                         textAlign: "center",
//                         verticalAlign: "middle",
//                       }}
//                     >
//                       {a?.section_name}
//                     </td>
//                     <td
//                       style={{
//                         padding: 8,
//                         textAlign: "center",
//                         verticalAlign: "middle",
//                       }}
//                     >
//                       <div
//                         style={{
//                           display: "flex",
//                           alignItems: "center",
//                           justifyContent: "center",
//                           height: "100%",
//                         }}
//                       >
//                         <Badges
//                           backgroundColor="#eaf4ff"
//                           borderColor="#2d6cdf"
//                           data={a?.badges}
//                           svg="/images/award 1.svg"
//                           percent={false}
//                         />
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="text-red-500"
//                     style={{ textAlign: "center", padding: 10 }}
//                   >
//                     No student performance data available.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//         {/* Top Growth */}
//         <div
//           style={{
//             flex: 1,
//             background: "#fff",
//             borderRadius: 10,
//             boxShadow: "0 2px 8px rgba(44, 62, 80, 0.07)",
//             padding: "20px 0px",
//             marginBottom: 20,
//           }}
//         >
//           <div
//             style={{
//               display: "flex",
//               alignItems: "center",
//               marginBottom: 10,
//               margin: "0px 20px 10px 20px",
//             }}
//           >
//             <span style={{ fontSize: 22, marginRight: 8 }}>
//               <img
//                 src={"/images/growth.svg"}
//                 style={{ verticalAlign: "middle", display: "inline-block" }}
//               />
//             </span>
//             <span className="font-bold text-lg text-[#383838]">Top Growth</span>
//           </div>
//           <table className="w-full border-collapse">
//             <thead>
//               <tr
//                 className="bg-[#f5f8ff] text-[#2d6cdf] font-semibold"
//               >
//                 <th
//                   className="text-center align-middle p-2"
//                 >
//                   <div
//                     className="flex items-center justify-center"
//                   >
//                     <span className="text-sm">Student</span>
//                   </div>
//                 </th>
//                 <th
//                   style={{
//                     textAlign: "center",
//                     verticalAlign: "middle",
//                     padding: 8,
//                   }}
//                 >
//                   <div
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       gap: 4,
//                     }}
//                   >
//                     Section
//                   </div>
//                 </th>
//                 <th
//                   style={{
//                     textAlign: "center",
//                     verticalAlign: "middle",
//                     padding: 8,
//                   }}
//                 >
//                   <div
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       gap: 4,
//                     }}
//                   >
//                     No. of level ups
//                   </div>
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <TableRowsLoader />
//               ) : error ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     style={{ textAlign: "center", padding: 10, color: "red" }}
//                   >
//                     {error}
//                   </td>
//                 </tr>
//               ) : sortedGrowth?.length > 0 ? (
//                 sortedGrowth.map((g, i) => (
//                   <tr key={i} style={{ borderBottom: "1px solid #f0f0f0" }}>
//                     <td
//                       style={{
//                         padding: 8,
//                         textAlign: "center",
//                         verticalAlign: "middle",
//                       }}
//                     >
//                       {g?.student_name}
//                     </td>
//                     <td
//                       style={{
//                         padding: 8,
//                         textAlign: "center",
//                         verticalAlign: "middle",
//                       }}
//                     >
//                       {g?.section_name}
//                     </td>
//                     <td
//                       style={{
//                         padding: 8,
//                         textAlign: "center",
//                         verticalAlign: "middle",
//                       }}
//                     >
//                       <div
//                         style={{
//                           display: "flex",
//                           alignItems: "center",
//                           justifyContent: "center",
//                           height: "100%",
//                         }}
//                       >
//                         <Badges
//                           backgroundColor="#fff6ea"
//                           borderColor="#ff9800"
//                           data={g?.level_ups}
//                           svg="/images/double up.svg"
//                           percent={false}
//                         />
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="text-red-500"
//                     style={{ textAlign: "center", padding: 10 }}
//                   >
//                     No student performance data available.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// const TeachersPerformance = ({ data, loading, error }) => {
//   // Removed sorting state and handlers

//   // Sorted data for Top Proficiency (now just as received)
//   const sortedProficiency = React.useMemo(() => {
//     if (!Array.isArray(data?.top_proficiency?.teachers)) return [];
//     return data.top_proficiency.teachers;
//   }, [data?.top_proficiency?.teachers]);

//   // Sorted data for Top Growth (now just as received)
//   const sortedGrowth = React.useMemo(() => {
//     if (!Array.isArray(data?.top_growth?.teachers)) return [];
//     return data.top_growth.teachers;
//   }, [data?.top_growth?.teachers]);

//   return (
//     <div style={{ padding: "32px" }} className="bg-[#f5f8ff]  rounded-lg">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-3">
//         <h2 className="flex-1 text-2xl font-bold text-gray-800">
//           Teacher Performance
//         </h2>
//         <Link href={"/admin/teacher"}>
//           <button className="bg-[#2d6cdf] text-white font-semibold rounded px-6 py-2 cursor-pointer">
//             View Details
//           </button>
//         </Link>
//       </div>

//       {/* Two Tables Side-by-Side */}
//       <div className="flex flex-col lg:flex-row gap-5">
//         {/* Top Proficiency */}
//         <div className="flex-1 bg-white rounded-lg shadow-md">
//           <div className="flex items-center mb-3 px-5 pt-5">
//             <img src="/images/Badge.svg" alt="" className="w-6 h-6 mr-2" />
//             <span className="font-bold text-base">Top Proficiency</span>
//           </div>

//           <table className="w-full border-collapse">
//             <thead>
//               <tr className="bg-[#f5f8ff] text-[#2d6cdf] font-semibold">
//                 <th className="text-center align-middle px-2 py-2">
//                   <div
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       gap: 4,
//                     }}
//                   >
//                     Teachers
//                   </div>
//                 </th>
//                 <th className="text-center align-middle px-2 py-2">
//                   <div
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       gap: 4,
//                     }}
//                   >
//                     Engagement Score
//                   </div>
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <TwoColsRowsLoader />
//               ) : error ? (
//                 <tr>
//                   <td colSpan={2} className="text-center py-4 text-red-500">
//                     {error}
//                   </td>
//                 </tr>
//               ) : sortedProficiency?.length > 0 ? (
//                 sortedProficiency.map((a, i) => (
//                   <tr key={i} className="border-b border-gray-200">
//                     <td className="px-2 py-2 text-center align-middle">
//                       {a?.teacher_name}
//                     </td>
//                     <td className="px-2 py-2 text-center align-middle">
//                       <div className="flex items-center justify-center h-full w-full">
//                         <Badges
//                           backgroundColor="#DCDBFF"
//                           borderColor="#5856D6"
//                           data={(a?.questions_per_student * 100).toFixed(2)}
//                           svg="/images/RightWrong.svg"
//                           percent={false}
//                         />
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={2} className="text-center py-4 text-red-500">
//                     No teacher performance data available.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Top Growth */}
//         <div className="flex-1 bg-white rounded-lg shadow-md ">
//           <div className="flex items-center mb-3 px-5 pt-5">
//             <img src="/images/growth.svg" alt="" className="w-6 h-6 mr-2" />
//             <span className="font-bold text-base">Top Growth</span>
//           </div>

//           <table className="w-full border-collapse">
//             <thead>
//               <tr className="bg-[#f5f8ff] text-[#2d6cdf] font-semibold">
//                 <th className="text-center align-middle px-2 py-2">
//                   <div
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       gap: 4,
//                     }}
//                   >
//                     Teachers
//                   </div>
//                 </th>
//                 <th className="text-center align-middle px-2 py-2">
//                   <div
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       gap: 4,
//                     }}
//                   >
//                     Growth
//                   </div>
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <TwoColsRowsLoader />
//               ) : error ? (
//                 <tr>
//                   <td colSpan={2} className="text-center py-4 text-red-500">
//                     {error}
//                   </td>
//                 </tr>
//               ) : sortedGrowth?.length > 0 ? (
//                 sortedGrowth.map((g, i) => (
//                   <tr key={i} className="border-b border-gray-200">
//                     <td className="px-2 py-2 text-center align-middle">
//                       {g?.teacher_name}
//                     </td>
//                     <td className="px-2 py-2 text-center align-middle">
//                       <div className="flex items-center justify-center h-full w-full">
//                         <Badges
//                           backgroundColor="#8AB4244D"
//                           borderColor="#8AB424"
//                           data={g?.growth_rate}
//                           svg="/images/Rise.svg"
//                         />
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={2} className="text-center py-4 text-red-500">
//                     No teacher performance data available.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// const SectionPerformance = ({ data, loading, error }) => {
//   // Removed sorting state and handlers

//   // Sorted data for Top Proficiency (now just as received)
//   const sortedProficiency = React.useMemo(() => {
//     if (!Array.isArray(data?.top_proficiency?.sections)) return [];
//     return data.top_proficiency.sections;
//   }, [data?.top_proficiency?.sections]);

//   // Sorted data for Top Growth (now just as received)
//   const sortedGrowth = React.useMemo(() => {
//     if (!Array.isArray(data?.top_growth?.sections)) return [];
//     return data.top_growth.sections;
//   }, [data?.top_growth?.sections]);

//   return (
//     <div style={{ background: "#f5f8ff", padding: 32, borderRadius: 10 }}>
//       <div
//         style={{
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           marginBottom: 10,
//         }}
//       >
//         <h2 className="flex-1 text-2xl font-bold text-gray-800">
//           Section Performance
//         </h2>{" "}
//         <Link href={"/admin/sections"}>
//           <button
//             style={{
//               background: "#2d6cdf",
//               color: "#fff",
//               border: "none",
//               borderRadius: 4,
//               padding: "8px 24px",
//               fontWeight: 600,
//               cursor: "pointer",
//             }}
//           >
//             View Details
//           </button>
//         </Link>
//       </div>
//       <div style={{ display: "flex", gap: 20 }}>
//         {/* Top Proficiency */}
//         <div
//           style={{
//             flex: 1,
//             background: "#fff",
//             borderRadius: 10,
//             boxShadow: "0 2px 8px rgba(44, 62, 80, 0.07)",
//             padding: "20px 0px",
//             marginBottom: 20,
//           }}
//         >
//           <div
//             style={{
//               display: "flex",
//               alignItems: "center",
//               margin: "0px 20px 10px 20px",
//             }}
//           >
//             <span style={{ fontSize: 22, marginRight: 8 }}>
//               <img
//                 src={"/images/Badge.svg"}
//                 style={{ verticalAlign: "middle", display: "inline-block" }}
//               />
//             </span>
//             <span style={{ fontWeight: 700, fontSize: 16 }}>
//               Top Proficiency
//             </span>
//           </div>
//           <table style={{ width: "100%", borderCollapse: "collapse" }}>
//             <thead>
//               <tr
//                 style={{
//                   background: "#f5f8ff",
//                   color: "#2d6cdf",
//                   fontWeight: 600,
//                 }}
//               >
//                 <th
//                   style={{
//                     textAlign: "center",
//                     verticalAlign: "middle",
//                     padding: 8,
//                   }}
//                 >
//                   <div
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       gap: 4,
//                     }}
//                   >
//                     Section
//                   </div>
//                 </th>
//                 <th
//                   style={{
//                     textAlign: "center",
//                     verticalAlign: "middle",
//                     padding: 8,
//                   }}
//                 >
//                   <div
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       gap: 4,
//                     }}
//                   >
//                     Teacher
//                   </div>
//                 </th>
//                 <th
//                   style={{
//                     textAlign: "center",
//                     verticalAlign: "middle",
//                     padding: 8,
//                   }}
//                 >
//                   <div
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       gap: 4,
//                     }}
//                   >
//                     Engagement Score
//                   </div>
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <TableRowsLoader />
//               ) : error ? (
//                 <tr>
//                   <td
//                     colSpan={2}
//                     style={{ textAlign: "center", padding: 10, color: "red" }}
//                   >
//                     {error}
//                   </td>
//                 </tr>
//               ) : sortedProficiency?.length > 0 ? (
//                 sortedProficiency.map((a, i) => (
//                   <tr key={i} style={{ borderBottom: "1px solid #f0f0f0" }}>
//                     <td
//                       style={{
//                         padding: 8,
//                         textAlign: "center",
//                         verticalAlign: "middle",
//                       }}
//                     >
//                       {a?.section_name}
//                     </td>
//                     <td
//                       style={{
//                         padding: 8,
//                         textAlign: "center",
//                         verticalAlign: "middle",
//                       }}
//                     >
//                       {a?.teacher_name}
//                     </td>
//                     <td
//                       style={{
//                         padding: 8,
//                         textAlign: "center",
//                         verticalAlign: "middle",
//                       }}
//                     >
//                       <div
//                         style={{
//                           display: "flex",
//                           alignItems: "center",
//                           justifyContent: "center",
//                           height: "100%",
//                         }}
//                       >
//                         <Badges
//                           backgroundColor="#DCDBFF"
//                           borderColor="#5856D6"
//                           data={a?.questions_per_student * 100}
//                           svg="/images/RightWrong.svg"
//                           percent={false}
//                         />
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td
//                     colSpan={2}
//                     style={{ textAlign: "center", padding: 10, color: "red" }}
//                   >
//                     No section performance data available.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//         {/* Top Growth */}
//         <div
//           style={{
//             flex: 1,
//             background: "#fff",
//             borderRadius: 10,
//             boxShadow: "0 2px 8px rgba(44, 62, 80, 0.07)",
//             padding: "20px 0px",
//             marginBottom: 20,
//           }}
//         >
//           <div
//             style={{
//               display: "flex",
//               alignItems: "center",
//               marginBottom: 10,
//               margin: "0px 20px 10px 20px",
//             }}
//           >
//             <span style={{ fontSize: 22, marginRight: 8 }}>
//               <img
//                 src={"/images/growth.svg"}
//                 style={{ verticalAlign: "middle", display: "inline-block" }}
//               />
//             </span>
//             <span style={{ fontWeight: 700, fontSize: 16 }}>Top Growth</span>
//           </div>
//           <table style={{ width: "100%", borderCollapse: "collapse" }}>
//             <thead>
//               <tr
//                 style={{
//                   background: "#f5f8ff",
//                   color: "#2d6cdf",
//                   fontWeight: 600,
//                 }}
//               >
//                 <th
//                   style={{
//                     textAlign: "center",
//                     verticalAlign: "middle",
//                     padding: 8,
//                   }}
//                 >
//                   <div
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       gap: 4,
//                     }}
//                   >
//                     Section
//                   </div>
//                 </th>
//                 <th
//                   style={{
//                     textAlign: "center",
//                     verticalAlign: "middle",
//                     padding: 8,
//                   }}
//                 >
//                   <div
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       gap: 4,
//                     }}
//                   >
//                     Teacher
//                   </div>
//                 </th>
//                 <th
//                   style={{
//                     textAlign: "center",
//                     verticalAlign: "middle",
//                     padding: 8,
//                   }}
//                 >
//                   <div
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       gap: 4,
//                     }}
//                   >
//                     Growth
//                   </div>
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <TableRowsLoader />
//               ) : error ? (
//                 <tr>
//                   <td
//                     colSpan={2}
//                     style={{ textAlign: "center", padding: 10, color: "red" }}
//                   >
//                     {error}
//                   </td>
//                 </tr>
//               ) : sortedGrowth?.length > 0 ? (
//                 sortedGrowth.map((g, i) => (
//                   <tr key={i} style={{ borderBottom: "1px solid #f0f0f0" }}>
//                     <td
//                       style={{
//                         padding: 8,
//                         textAlign: "center",
//                         verticalAlign: "middle",
//                       }}
//                     >
//                       {g?.section_name}
//                     </td>
//                     <td
//                       style={{
//                         padding: 8,
//                         textAlign: "center",
//                         verticalAlign: "middle",
//                       }}
//                     >
//                       {g?.teacher_name}
//                     </td>
//                     <td
//                       style={{
//                         padding: 8,
//                         textAlign: "center",
//                         verticalAlign: "middle",
//                       }}
//                     >
//                       <div
//                         style={{
//                           display: "flex",
//                           alignItems: "center",
//                           justifyContent: "center",
//                           height: "100%",
//                         }}
//                       >
//                         <Badges
//                           backgroundColor="#8AB4244D"
//                           borderColor="#8AB424"
//                           data={g?.growth_rate}
//                           svg="/images/Rise.svg"
//                         />
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td
//                     colSpan={2}
//                     style={{ textAlign: "center", padding: 10, color: "red" }}
//                   >
//                     No section performance data available.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// function Badges({ backgroundColor, borderColor, data, svg, percent = true }) {
//   return (
//     <div
//       className={"inline-flex items-center justify-center rounded-md gap-2"}
//       style={{
//         backgroundColor: backgroundColor,
//         border: `1px solid ${borderColor}`,
//         color: borderColor,
//         width: 80,
//         height: 36,
//         boxSizing: "border-box",
//         fontSize: 15,
//         fontWeight: 600,
//         padding: 0,
//         display: "inline-flex",
//         alignItems: "center",
//         justifyContent: "center",
//       }}
//     >
//       <span style={{ fontSize: 15, fontWeight: 600 }}>
//         {percent ? String(data).slice(0, 2) : String(data).slice(0, 3)}
//         {percent ? "%" : ""}
//       </span>
//       <div
//         style={{
//           width: 20,
//           height: 20,
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//         }}
//       >
//         <img
//           src={svg}
//           style={{
//             width: 18,
//             height: 18,
//             verticalAlign: "middle",
//             display: "inline-block",
//           }}
//         />
//       </div>
//     </div>
//   );
// }



































import { useState } from "react";
import Select, { components } from "react-select";
import { FaAngleDown } from "react-icons/fa6";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell } from 'recharts';



const DropdownIndicator = (props) => (
  <components.DropdownIndicator {...props}>
    <FaAngleDown color="#1C4CC3" />
  </components.DropdownIndicator>
);

const customSelectStyles = {
  control: (base) => ({
    ...base,
    width: "100%",
    padding: "3px",
    borderColor: "#1C4CC3",
    boxShadow: "none",
    borderRadius: "5px",
    fontSize: "14px",
    fontWeight: "500",
    display: "flex",
    alignItems: "center",
    cursor: "pointer",
    "&:hover": {
      borderColor: "#1C4CC3",
    },
  }),
  placeholder: (base) => ({
    ...base,
    color: "rgba(179, 179, 179, 1)",
    fontWeight: "700",
    fontSize: "14px",
    overflow: "hidden",
    whiteSpace: "nowrap",
    textOverflow: "ellipsis",
  }),
  singleValue: (base) => ({
    ...base,
    color: "rgba(28, 76, 195, 1)",
    fontWeight: "700",
    fontSize: "14px",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  }),
  indicatorSeparator: () => ({ display: "none" }),
  dropdownIndicator: (base) => ({
    ...base,
    color: "#1C4CC3",
    padding: "0 5px",
  }),
  option: (styles, { isSelected }) => ({
    ...styles,
    backgroundColor: isSelected ? "rgba(28, 76, 195, 0.1)" : "#fff",
    color: isSelected ? "#1C4CC3" : "#000",
    ":hover": {
      backgroundColor: "rgba(28, 76, 195, 0.1)",
      color: "#1C4CC3",
    },
  }),
};

export default function TeacherPerformancePopup({ setTeacherPopup, teacherName , teacherData }) {
  const [gradeTab, setGradeTab] = useState("Grade 9");
  const [section, setSection] = useState("All");
  const [subject, setSubject] = useState({ value: "biology", label: "Biology" });
  
  const subjectOptions = [
    { value: "biology", label: "Biology" },
    { value: "maths", label: "Maths" },
    { value: "physics", label: "Physics" }
  ];
  
  const proficiency = [32, 32, 32, 32];
  const proficiencyColors = [
    "bg-[#24AD60]", // green
    "bg-[#9DCA45]", // light green
    "bg-[#FFCA28]", // yellow
    "bg-[#FD6845]", // red
  ];
  const proficiencyLabels = ["Master", "Proficient", "Developing", "Critical"];

  // Chart data
  const chartData = [
    { name: "Chapter 1", proficiency: 70 },
    { name: "Chapter 2", proficiency: 40 },
    { name: "Chapter 3", proficiency: 30 },
    { name: "Chapter 4", proficiency: 20 },
    { name: "Chapter 5", proficiency: 0 },
    { name: "Chapter 6", proficiency: 0 },
    { name: "Chapter 7", proficiency: 0 },
  ];

  const barColors = ["#24AD60", "#9DCA45", "#24AD60", "#9DCA45", "#24AD60", "#9DCA45", "#24AD60"];

  return (
    <div
      className="fixed inset-0 z-1000 flex items-center justify-center"
      style={{
        background: "rgba(0,0,0,0.25)",
        minHeight: "100vh",
        minWidth: "100vw",
      }}
    >
      <div className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white rounded-xl shadow-2xl p-6 flex flex-col">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <div className="font-semibold text-lg text-[#383838]">{teacherName}</div>
          <button
            className="text-white flex items-center justify-center w-8 h-8 rounded-md bg-[#1c4cc3] text-2xl"
            onClick={() => setTeacherPopup(false)}
            aria-label="Close"
          >
            ×
          </button>
        </div>
        {/* Top Stats Row */}
        <div className="flex gap-[15px] mb-6 items-center">
          {/* Chapter Proficiency Level */}
          <div className="w-[50%] shadow-md rounded-lg p-3 bg-white">
            <div className="text-sm font-semibold mb-5 text-[#5E5E5E]">
              Chapter Proficiency Level
            </div>
            <div className="flex rounded overflow-hidden h-6 text-xs font-bold">
              {proficiency.map((val, idx) => (
                <div
                  key={idx}
                  className={`${proficiencyColors[idx]} flex items-center justify-center text-white`}
                  style={{ width: `${val}%` }}
                >
                  {val}%
                </div>
              ))}
            </div>
          </div>

          {/* Completion */}
          <div className="flex flex-col w-[calc(25%-7.5px)] shadow-md rounded-lg p-3 bg-white">
            <div className="flex items-center gap-1 text-sm font-semibold mb-1  text-[#5E5E5E]">
              Completion
              <span className="ml-1 text-blue-500 cursor-pointer" title="Info">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="#60A5FA"
                    strokeWidth="2"
                    fill="#EFF6FF"
                  />
                  <text
                    x="12"
                    y="17"
                    textAnchor="middle"
                    fontSize="14"
                    fill="#60A5FA"
                    fontFamily="Arial"
                    fontWeight="bold"
                  >
                    i
                  </text>
                </svg>
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 w-full">
              <span className="text-blue-600 font-bold text-[20px]">18%</span>
              <div className="relative w-10 h-10">
                <img src="/images/pie.svg" className="w-10 h-10" />
              </div>
            </div>
          </div>

          {/* Accuracy */}
          <div className="flex flex-col w-[calc(25%-7.5px)] shadow-md rounded-lg p-3 bg-white">
            <div className="flex items-center gap-1 text-sm font-semibold mb-1 text-[#5E5E5E]">
              Accuracy
              <span className="ml-1 text-blue-500 cursor-pointer" title="Info">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="#60A5FA"
                    strokeWidth="2"
                    fill="#EFF6FF"
                  />
                  <text
                    x="12"
                    y="17"
                    textAnchor="middle"
                    fontSize="14"
                    fill="#60A5FA"
                    fontFamily="Arial"
                    fontWeight="bold"
                  >
                    i
                  </text>
                </svg>
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 w-full">
              <span className="text-green-600 font-bold text-[20px]">66%</span>
              <div className="relative w-10 h-10">
                <img src={"/images/target2.svg"} />
              </div>
            </div>
          </div>

        </div>

        <div className="flex items-center justify-between mb-4">
          {/* Subject Overview */}
          <div className="mb-2 text-base font-semibold text-[#5E5E5E]">Subject Overview</div>
          {/* Subject Dropdown */}
          <div className="min-w-[120px]">
            <Select
              instanceId="subject-select"
              value={subject}
              onChange={(selectedOption) => setSubject(selectedOption)}
              options={subjectOptions}
              placeholder="Select Subject"
              styles={customSelectStyles}
              components={{ DropdownIndicator }}
              menuPosition="fixed"
            />
          </div>
        </div>
        {/* Grade Tabs */}
        <div className="flex w-full justify-between mb-4 border-b border-gray-300 shadow-even rounded-4xl">
          {["Grade 9", "Grade 10"].map((grade) => (
            <button
              key={grade}
              onClick={() => setGradeTab(grade)}
              className={`flex-1 text-sm font-semibold py-3 transition-colors relative text-center
        ${
          gradeTab === grade
            ? "text-[#1c4cc3]"
            : "text-gray-500 hover:text-[#1c4cc3]"
        }`}
            >
              {grade}
              {gradeTab === grade && (
                <span className="absolute bottom-0 left-0 w-[100%] rounded-4xl h-[3px] bg-[#1c4cc3]"></span>
              )}
            </button>
          ))}
        </div>

        {/* Section Filter and Bar Chart Card */}
        <div className="bg-white rounded-xl shadow p-6 w-full mt-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-[20px] font-bold text-[#1c4cc3]">Grade 9</div>
            <div className="flex gap-2 bg-[#f7fafd] rounded-full px-2 py-1 shadow">
              {["All", "9-A", "10-D"].map((sec) => (
                <button
                  key={sec}
                  onClick={() => setSection(sec)}
                  className={`px-4 py-1 rounded-full font-semibold text-sm transition-colors ${
                    section === sec
                      ? "bg-[#1c4cc3] text-white"
                      : "bg-transparent text-[#1c4cc3]"
                  }`}
                >
                  {sec}
                </button>
              ))}
            </div>
          </div>
          
          {/* Chart container */}
          <div className="relative w-full h-[320px] mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{
                  top: 20,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" horizontal={true} vertical={false} />
                <XAxis 
                  dataKey="name" 
                  axisLine={{ stroke: '#e0e0e0', strokeWidth: 1 }}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#666' }}
                />
                <YAxis 
                  axisLine={{ stroke: '#e0e0e0', strokeWidth: 1 }}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#1c4cc3', fontWeight: 'bold' }}
                  label={{ 
                    value: 'Proficiency', 
                    angle: -90, 
                    position: 'insideLeft',
                    style: { textAnchor: 'middle', fill: '#1c4cc3', fontWeight: 'bold', fontSize: '12px' }
                  }}
                />
                <Bar dataKey="proficiency" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={barColors[index]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>


        </div>
      </div>
    </div>
  );
}
