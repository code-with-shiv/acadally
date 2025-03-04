// "use client";
// import Image from "next/image";
// import React, { useState } from "react";
// import OngoingMaths from "../../../../public/images/studentimg/OngoingMaths.svg";
// import PendingMaths from "../../../../public/images/studentimg/PendingMaths.svg";
// import axiosInstance from "../../auth";
// import { useRouter } from "next/navigation";
// import Loader from "../../components/studentcomponent/Loader";

// const Progress = ({
//   progressData,
//   setProgressChapterData,
//   setProgressChapterDataTab,
//   setProgressChapterRight,
//   courseId,
// }) => {
//   console.log('progressData',progressData);
//   const router = useRouter();
//   const [isLoader, setIsLoader] = useState(false);
//   const studentbaseUrl = process.env.NEXT_PUBLIC_STUDENT_API_URL;


//   const handleChapterClick = async (chapter) => {
//     setIsLoader(true);
//     router.push(
//       `/student/progresschapter?chapterid=${chapter.chapter_id}&courseid=${courseId}`
//     );
//   };
//   return (
//     <div className="progress-container">
//       <h2 className="progresstitle">
//         All Chapters ({progressData.data.length})
//       </h2>
//       <div className="chapterList">
//         {progressData && progressData.data ? (
//           progressData.data.map((chapter, index) => (
//             <button
//               key={index}
//               style={{
//                 textDecoration: "none",
//                 border: "none",
//                 background: "none",
//                 cursor:
//                   chapter.status === "ongoing" || chapter.status === "completed"
//                     ? "pointer"
//                     : "",
//               }}
//               onClick={() => {
//                 if (
//                   chapter.status === "ongoing" ||
//                   chapter.status === "completed"
//                 ) {
//                   handleChapterClick(chapter);
//                 }
//               }}
//             >
//               <div className="chapterCard">
//                 <div className="chapterInfo">
//                   {(chapter.status == "ongoing" ||
//                     chapter.status == "completed") && (
//                     <div className="progress-p-icon previous-icon">
//                       <Image
//                         src={OngoingMaths}
//                         alt="Ongoing-Previous Icon"
//                         className="avatar"
//                       />
//                     </div>
//                   )}
//                   {chapter.status == "upcoming" && (
//                     <div className="progress-p-icon pending-icon">
//                       <Image
//                         src={PendingMaths}
//                         alt="Pending Icon"
//                         className="avatar"
//                       />
//                     </div>
//                   )}
//                   <div
//                     style={{
//                       display: "flex",
//                       flexDirection: "column",
//                       gap: "5px",
//                       textAlign: "left",
//                     }}
//                   >
//                     <span className="chapterTitle">{chapter.chapter_name}</span>
//                     {chapter.status !== "upcoming" && (
//                       <div
//                         style={{
//                           display: "flex",
//                           alignItems: "center",
//                           gap: "10px",
//                         }}
//                       >
//                         <p className="quizInfo">
//                           {chapter.total_activity_completion +'/' +chapter.total_activity} Quizzes Attempted{" "}
//                         </p>
//                         <div
//                           className={
//                             chapter.status === "ongoing"
//                               ? "statusOngoing"
//                               : chapter.status === "completed"
//                               ? "statusOngoing"
//                               : "statusPending"
//                           }
//                         >
//                           {chapter.status} Chapter
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//                 {/* Add ProgressTree image for ongoing chapters */}
//                 {chapter.status == "ongoing" && (
//                   <Image
//                     src={chapter.growth_image_url}
//                     width={200}
//                     height={60}
//                     alt="Progress Tree"
//                     className="progress-tree"
//                   />
//                 )}
//                 {/* Add ProgressPlant image for previous chapters */}
//                 {chapter.status == "completed" && (
//                   <Image
//                     src={chapter.growth_image_url}
//                     width={200}
//                     height={60}
//                     alt="Progress Plant"
//                     className="progress-plant"
//                   />
//                 )}
//               </div>
//             </button>
//           ))
//         ) : (
//           <Loader />
//         )}
//       </div>
//       {isLoader ? <Loader /> : ""}
//     </div>
//   );
// };
// export default Progress;













'use client';
import Link from 'next/link';
import Image from 'next/image';
import React from 'react';
import ProgressTree from '../../../../public/images/studentimg/ProgressNewTree.svg';
import ProgressPlant from '../../../../public/images/studentimg/ProgressNewPlant.svg';
import ProgressHalfPlant from "../../../../public/images/studentimg/ProgressHalfPlant.svg";
import ProgressFruitTree from "../../../../public/images/studentimg/ProgressFruitTree.svg";

const Progress = () => {

  const chapters = [
    { name: "Playing with Numbers", quizzes: "2/9", status: "Ongoing" },
    { name: "Playing with Numbers", quizzes: "5/9", status: "Previous" },
    { name: "Whole Numbers", quizzes: "3/3", status: "Previous" },
    { name: "Knowing Our Numbers", quizzes: "2/9", status: "Previous" },
    { name: "Integers", quizzes: "5/9", status: "Previous" },
    { name: "Visualising Solid Shapes", quizzes: "7/9", status: "Ongoing" },
  ];

  return (
    <div className="progress-container">
      <h2 className="progresstitle">All Chapters (8)</h2>
      <div className="chapterList">
        {chapters.map((chapter, index) => {
          const [attempted, total] = chapter.quizzes.split("/").map(Number);
          const progressPercentage = (attempted / total) * 100;

          return (
            <Link href={"progresschapter"} key={index} style={{ textDecoration: 'none' }}>
              <div className="progressCard"  >
                <div style={{ width: '100%', padding: '10px 10px 5px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', width: '100%' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span className="chapterTitle">{chapter.name}</span>
                      <div className={
                        chapter.status === "Ongoing"
                          ? "statusOngoing"
                          : chapter.status === "Previous"
                            ? "statusOngoing"
                            : "statusPending"
                      }>
                        {chapter.status}
                      </div>
                    </div>
                  </div>
                  {chapter.status !== 'Pending' && (
                    <>
                      <p className="quizInfo">{chapter.quizzes} Quizzes Attempted </p>
                    </>
                  )}
                </div>


                <div className="plant-container">
                  <Image src={ProgressTree} alt="plant" width={30} height={30} />
                </div>

                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${progressPercentage}%` }}></div>
                </div>
              </div>

            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Progress;










