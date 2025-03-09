// "use client";

// import React, { useState } from "react";
// import { useRouter } from "next/navigation";
// import Image from "next/image";
// import Link from "next/link";
// import Loader from "../../components/studentcomponent/Loader";
// import ProgressTree from "../../../../public/images/studentimg/ProgressNewTree.svg";
// import ProgressPlant from "../../../../public/images/studentimg/ProgressNewPlant.svg";

// const Progress = ({
//   progressData,
//   courseId,
// }) => {
//   console.log("progressData", progressData);

//   const router = useRouter();
//   const [isLoader, setIsLoader] = useState(false);

//   const handleChapterClick = async (chapter) => {
//     setIsLoader(true);
//     router.push(
//       `/student/progresschapter?chapterid=${chapter.chapter_id}&courseid=${courseId}`
//     );
//   };

//   return (
//     <div className="progress-container">
//       <h2 className="progresstitle">
//         All Chapters ({progressData?.data?.length || 0})
//       </h2>

//       <div className="chapterList">
//         {progressData?.data ? (
//           progressData.data.map((chapter, index) => {
//             console.log("chapter", chapter);

//             // Avoid division by zero
//             const progressPercentage = chapter.total_activity
//               ? (chapter.total_activity_completion / chapter.total_activity) * 100
//               : 0;

//             const totalImages = 5;
//             const filledImages = Math.round((progressPercentage / 100) * totalImages);

//             return (
//               <Link 
//                 href={`/student/progresschapter?chapterid=${chapter.chapter_id}&courseid=${courseId}`}
//                 key={index} 
//                 style={{ textDecoration: "none" }}
//               >
//                 <div className="progressCard">
//                   <div style={{ width: "100%", padding: "10px 10px 5px" }}>
//                     <div style={{ display: "flex", flexDirection: "column", gap: "5px", width: "100%" }}>
//                       <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//                         <span className="chapterTitle">{chapter.chapter_name}</span>
//                         <div className={chapter.status === "Ongoing" ? "statusOngoing" : "statusPending"}>
//                           {chapter.status}
//                         </div>
//                       </div>
//                     </div>

//                     {chapter.status !== "Pending" && (
//                       <p className="quizInfo">{chapter.quizzes} Quizzes Attempted</p>
//                     )}
//                   </div>

//                   <div style={{
//                     display: "flex",
//                     width: "100%",
//                     justifyContent: "space-between",
//                     transition: "width 0.3s ease-in-out",
//                   }}>
//                     {[...Array(totalImages)].map((_, i) => (
//                       <Image
//                         key={i}
//                         src={i < filledImages ? ProgressTree : ProgressPlant}
//                         alt="plant"
//                         width={30}
//                         height={30}
//                       />
//                     ))}
//                   </div>

//                   <div className="progress-bar">
//                     <div className="progress-fill" style={{ width: `${progressPercentage}%` }}></div>
//                   </div>
//                 </div>
//               </Link>
//             );
//           })
//         ) : (
//           <Loader />
//         )}
//       </div>

//       {isLoader && <Loader />}
//     </div>
//   );
// };

// export default Progress;


"use client";
import Image from 'next/image';
import React, { useState } from "react";
import OngoingMaths from "../../../../public/images/studentimg/OngoingMaths.svg";
import PendingMaths from "../../../../public/images/studentimg/PendingMaths.svg";
import axiosInstance from "../../auth";
import { useRouter } from "next/navigation";
import Loader from "../../components/studentcomponent/Loader";
import ProgressPlant from '../../../../public/images/studentimg/ProgressNewPlant.svg';
import ProgressHalfPlant from "../../../../public/images/studentimg/ProgressHalfPlant.svg";
import ProgressTree from '../../../../public/images/studentimg/ProgressNewTree.svg';
import ProgressFruitTree from "../../../../public/images/studentimg/ProgressFruitTree.svg";

const Progress = ({
  progressData,
  setProgressChapterData,
  setProgressChapterDataTab,
  setProgressChapterRight,
  courseId,
}) => {
  console.log("progressData", progressData);
  const router = useRouter();
  const [isLoader, setIsLoader] = useState(false);
  const studentbaseUrl = process.env.NEXT_PUBLIC_STUDENT_API_URL;

  // Mapping sequence values to images
  const imageMap = {
    0: ProgressPlant,
    1: ProgressHalfPlant,
    2: ProgressTree,
    3: ProgressFruitTree,
  };


  const handleChapterClick = async (chapter) => {
    setIsLoader(true);
    router.push(
      `/student/progresschapter?chapterid=${chapter.chapter_id}&courseid=${courseId}`
    );
  };
  return (
    <div className="progress-container">
      <h2 className="progresstitle">
        All Chapters ({progressData.data.length})
      </h2>
      <div className="chapterList">
        {progressData && progressData.data ? (
          progressData.data.map((chapter, index) => {

            console.log('chapter', chapter);
            // const progressPercentage = (chapter.total_activity_completion / chapter.total_activity) * 100;
            const totaltopiccount =
              chapter?.sequence.length;

            const noAttemptCount = chapter?.sequence?.filter(topic => topic == -1).length;
            console.log('noAttemptCount', noAttemptCount);
            console.log('totaltopiccount', totaltopiccount);
            const finalCount = totaltopiccount - noAttemptCount;

            const progressPercentage =
              totaltopiccount == 0
                ? 0
                : (finalCount / totaltopiccount) * 100;

            console.log('progressPercentage', progressPercentage);
            // const totaltopiccount =
            // chapter?.sequence.length ;
            //         console.log('totaltopiccount',totaltopiccount);
            //         // Count occurrences of "no_attempt"
            // const noAttemptCount = progressChapterDataTab?.data?.topic_bar?.filter(topic => topic === "no_attempt").length;

            // // Subtract "no_attempt" count
            // const finalCount = totaltopiccount - noAttemptCount;
            // console.log('finalCount', finalCount);

            // const progressPercentage = totaltopiccount == 0
            // ? 0
            // : (finalCount / totaltopiccount) * 100;

            // Number of images (Fixed 5)
            // const totalImages = 3;
            // const filledImages = Math.round((progressPercentage / 100) * totalImages);
            // Check if sequence contains any 1, 2, 3, or 4
            // Check if sequence contains any 1, 2, 3, or 4
            const validSequence = chapter.sequence.filter(num => [0, 1, 2, 3].includes(num));
            console.log('sequence', validSequence);

            return (
              <button key={index}
                style={{
                  textDecoration: "none",
                  border: "none",
                  background: "none",
                  cursor:
                    chapter.status === "ongoing" || chapter.status === "completed"
                      ? "pointer"
                      : "",
                }}
                onClick={() => {
                  if (
                    chapter.status === "ongoing" ||
                    chapter.status === "completed"
                  ) {
                    handleChapterClick(chapter);
                  }
                }}>
                <div className="progressCard"  >
                  <div style={{ width: '100%', padding: '10px 10px 5px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', width: '100%' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span className="chapterTitle">{chapter.chapter_name}</span>
                        <div className= 'statusOngoing'
                        >
                          {chapter.status}
                        </div>
                      </div>
                    </div>
                    {chapter.status !== 'Pending' && (
                      <>
                        <p className="quizInfo" style={{textAlign:'left', margin:'0px'}}>{chapter.total_activity_completion} / {chapter.total_activity}  Topics Attempted </p>
                      </>
                    )}
                  </div>


                <div className='progressChapterContent'>
                  {validSequence.length > 0 ? (
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      width: `${progressPercentage}%`,  // Set the width dynamically based on the progress
                      transition: "width 0.3s ease-in-out",
                      position: 'relative',
                      top: '20px',
                      zIndex: '10',
                      minHeight: '30px',
                    }}>
                      {validSequence.map((num, i) => (
                        <div key={i} style={{
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                          flex: 1
                        }}>
                          <Image
                            src={imageMap[num]}
                            alt="progress stage"
                            width={30}
                            height={30}
                          />
                        </div>
                      ))}
                    </div>
                  ) : <div style={{minHeight:"30px"}}></div>}


                  <div className="progress-flowerbar-background">
                    <div className="progress-flowerbar-fill" style={{ width: `${progressPercentage}%` }}></div>
                  </div>

                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${progressPercentage}%` }}></div>
                  </div>
                </div>

                </div>
              </button>
            )

          })
        ) : (
          <Loader />
        )}
      </div>
      {isLoader ? <Loader /> : ""}
    </div>
  );
};
export default Progress;

































//  <button
              // key={index}
              // style={{
              //   textDecoration: "none",
              //   border: "none",
              //   background: "none",
              //   cursor:
              //     chapter.status === "ongoing" || chapter.status === "completed"
              //       ? "pointer"
              //       : "",
              // }}
              // onClick={() => {
              //   if (
              //     chapter.status === "ongoing" ||
              //     chapter.status === "completed"
              //   ) {
              //     handleChapterClick(chapter);
              //   }
              // }}
//             >
            //   <div className="chapterCard">
            //     <div className="chapterInfo">
            //       {(chapter.status == "ongoing" ||
            //         chapter.status == "completed") && (
            //         <div className="progress-p-icon previous-icon">
            //           <Image
            //             src={OngoingMaths}
            //             alt="Ongoing-Previous Icon"
            //             className="avatar"
            //           />
            //         </div>
            //       )}
            //       {chapter.status == "upcoming" && (
            //         <div className="progress-p-icon pending-icon">
            //           <Image
            //             src={PendingMaths}
            //             alt="Pending Icon"
            //             className="avatar"
            //           />
            //         </div>
            //       )}
            //       <div
            //         style={{
            //           display: "flex",
            //           flexDirection: "column",
            //           gap: "5px",
            //           textAlign: "left",
            //         }}
            //       >
            //         <span className="chapterTitle">{chapter.chapter_name}</span>
            //         {chapter.status !== "upcoming" && (
            //           <div
            //             style={{
            //               display: "flex",
            //               alignItems: "center",
            //               gap: "10px",
            //             }}
            //           >
            //             <p className="quizInfo">
            //               {chapter.total_activity_completion +
            //                 "/" +
            //                 chapter.total_activity}{" "}
            //               Quizzes Attempted{" "}
            //             </p>
            //             <div
            //               className={
            //                 chapter.status === "ongoing"
            //                   ? "statusOngoing"
            //                   : chapter.status === "completed"
            //                   ? "statusOngoing"
            //                   : "statusPending"
            //               }
            //             >
            //               {chapter.status} Chapter
            //             </div>
            //           </div>
            //         )}
            //       </div>
            //     </div>
            //     {/* Add ProgressTree image for ongoing chapters */}
            //     {chapter.status == "ongoing" && (
            //       <Image
            //         src={chapter.growth_image_url}
            //         width={200}
            //         height={60}
            //         alt="Progress Tree"
            //         className="progress-tree"
            //       />
            //     )}
            //     {/* Add ProgressPlant image for previous chapters */}
            //     {chapter.status == "completed" && (
            //       <Image
            //         src={chapter.growth_image_url}
            //         width={200}
            //         height={60}
            //         alt="Progress Plant"
            //         className="progress-plant"
            //       />
            //     )}
            //   </div>
            // </button>


            
// 'use client';
// import Link from 'next/link';
// import Image from 'next/image';
// import React from 'react';
// import ProgressTree from '../../../../public/images/studentimg/ProgressNewTree.svg';
// import ProgressPlant from '../../../../public/images/studentimg/ProgressNewPlant.svg';
// import ProgressHalfPlant from "../../../../public/images/studentimg/ProgressHalfPlant.svg";
// import ProgressFruitTree from "../../../../public/images/studentimg/ProgressFruitTree.svg";

// const Progress = () => {

//   const chapters = [
//     { name: "Playing with Numbers", quizzes: "2/9", status: "Ongoing" },
//     { name: "Playing with Numbers", quizzes: "5/9", status: "Previous" },
//     { name: "Whole Numbers", quizzes: "3/3", status: "Previous" },
//     { name: "Knowing Our Numbers", quizzes: "2/9", status: "Previous" },
//     { name: "Integers", quizzes: "5/9", status: "Previous" },
//     { name: "Visualising Solid Shapes", quizzes: "7/9", status: "Ongoing" },
//   ];

//   return (
//     <div className="progress-container">
//       <h2 className="progresstitle">All Chapters (8)</h2>
//       <div className="chapterList">
//         {chapters.map((chapter, index) => {
//           const [attempted, total] = chapter.quizzes.split("/").map(Number);
//           const progressPercentage = (attempted / total) * 100;

//                     const totalImages = 5;
//           const filledImages = Math.round((progressPercentage / 100) * totalImages);

//           return (
            // <Link href={"progresschapter"} key={index} style={{ textDecoration: 'none' }}>
            //   <div className="progressCard"  >
            //     <div style={{ width: '100%', padding: '10px 10px 5px' }}>
            //       <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', width: '100%' }}>
            //         <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            //           <span className="chapterTitle">{chapter.name}</span>
            //           <div className={
            //             chapter.status === "Ongoing"
            //               ? "statusOngoing"
            //               : chapter.status === "Previous"
            //                 ? "statusOngoing"
            //                 : "statusPending"
            //           }>
            //             {chapter.status}
            //           </div>
            //         </div>
            //       </div>
            //       {chapter.status !== 'Pending' && (
            //         <>
            //           <p className="quizInfo">{chapter.quizzes} Quizzes Attempted </p>
            //         </>
            //       )}
            //     </div>

            //     {/* <div className="plant-container">
            //       <Image src={ProgressTree} alt="plant" width={30} height={30} />
            //       <Image src={ProgressTree} alt="plant" width={30} height={30} />
            //       <Image src={ProgressTree} alt="plant" width={30} height={30} />
            //     </div> */}
            //     <div style={{
            //       display: 'flex',
            //       width: `${progressPercentage}%`,
            //       justifyContent: 'space-between',
            //       transition: 'width 0.3s ease-in-out'
            //     }}>
            //       {[...Array(totalImages)].map((_, i) => (
            //         <Image
            //           key={i}
            //           src={i < filledImages ? ProgressTree : ProgressPlant}
            //           alt="plant"
            //           width={30}
            //           height={30}
            //         />
            //       ))}
            //     </div>

            //     <div className="progress-bar">
            //       <div className="progress-fill" style={{ width: `${progressPercentage}%` }}></div>
            //     </div>
            //   </div>

            // </Link>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default Progress;

// 'use client';
// import Link from 'next/link';
// import Image from 'next/image';
// import React from 'react';
// import ProgressTree from '../../../../public/images/studentimg/ProgressNewTree.svg';
// import ProgressPlant from '../../../../public/images/studentimg/ProgressNewPlant.svg';

// const Progress = () => {
//   const chapters = [
//     { name: "Playing with Numbers", quizzes: "2/9", status: "Ongoing" },
//     { name: "Playing with Numbers", quizzes: "5/9", status: "Previous" },
//     { name: "Whole Numbers", quizzes: "3/3", status: "Previous" },
//     { name: "Knowing Our Numbers", quizzes: "2/9", status: "Previous" },
//     { name: "Integers", quizzes: "5/9", status: "Previous" },
//     { name: "Visualising Solid Shapes", quizzes: "7/9", status: "Ongoing" },
//   ];

//   return (
//     <div style={{ padding: '20px' }}>
//       <h2 style={{ fontSize: '20px', marginBottom: '10px' }}>All Chapters (8)</h2>
//       <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
//         {chapters.map((chapter, index) => {
//           const [attempted, total] = chapter.quizzes.split("/").map(Number);
//           const progressPercentage = (attempted / total) * 100;

//           // Number of plants to display based on progress
//           const totalImages = 3;
//           const filledImages = Math.round((progressPercentage / 100) * totalImages);

//           return (
//             <Link href={"progresschapter"} key={index} style={{ textDecoration: 'none' }}>
//               <div style={{
//                 background: '#fff',
//                 padding: '15px',
//                 borderRadius: '10px',
//                 boxShadow: '0px 0px 10px rgba(0,0,0,0.1)',
//                 display: 'flex',
//                 flexDirection: 'column',
//                 gap: '10px'
//               }}>
//                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//                   <span style={{ fontWeight: 'bold', fontSize: '16px' }}>{chapter.name}</span>
//                   <div style={{
//                     padding: '5px 10px',
//                     borderRadius: '5px',
//                     background: chapter.status === "Ongoing" ? '#4caf50' : '#ff9800',
//                     color: '#fff',
//                     fontSize: '12px'
//                   }}>
//                     {chapter.status}
//                   </div>
//                 </div>

//                 {chapter.status !== 'Pending' && (
//                   <p style={{ fontSize: '14px', color: '#666' }}>{chapter.quizzes} Quizzes Attempted</p>
//                 )}

//                 {/* Plant images dynamically adjusted based on progress */}
//                 <div style={{
//                   display: 'flex',
//                   width: `${progressPercentage}%`,
//                   justifyContent: 'space-between',
//                   transition: 'width 0.3s ease-in-out'
//                 }}>
//                   {[...Array(totalImages)].map((_, i) => (
//                     <Image
//                       key={i}
//                       src={i < filledImages ? ProgressTree : ProgressPlant}
//                       alt="plant"
//                       width={30}
//                       height={30}
//                     />
//                   ))}
//                 </div>

//                 {/* Progress Bar */}
//                 <div style={{
//                   width: '100%',
//                   height: '8px',
//                   background: '#ddd',
//                   borderRadius: '4px',
//                   overflow: 'hidden'
//                 }}>
//                   <div style={{
//                     width: `${progressPercentage}%`,
//                     height: '100%',
//                     background: '#4caf50',
//                     transition: 'width 0.3s ease-in-out'
//                   }}></div>
//                 </div>
//               </div>
//             </Link>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default Progress;
