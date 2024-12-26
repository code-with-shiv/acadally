'use client';
import Link from 'next/link';
import Image from 'next/image';
import React, { useState } from 'react';

import OngoingMaths from '../../../../public/images/studentimg/OngoingMaths.svg';
import PendingMaths from '../../../../public/images/studentimg/PendingMaths.svg';
import ProgressTree from '../../../../public/images/studentimg/ProgressTree.svg';
import ProgressPlant from '../../../../public/images/studentimg/ProgressPlant.svg';
import useApi from '../../hooks/studentApiCall';
import axios from 'axios';
import axiosInstance from "../../auth";
import { useRouter } from 'next/navigation';
// const studentbaseUrl = process.env.NEXT_PUBLIC_STUDENT_API_URL;
//     const fullUrl = `${studentbaseUrl}${url}`;

const Progress = ({progressData,setProgressChapterData,setProgressChapterDataTab,setProgressChapterRight,courseId}) => {

    const router = useRouter();
    console.log('newprogressData',progressData);
    console.log('courseIdcourseIdcourseIdcourseIdcourseIdcourseIdcourseIdcourseId',courseId);
    const studentbaseUrl = process.env.NEXT_PUBLIC_STUDENT_API_URL;
    // const { data, loading, error, refetch } = useApi(
    //     {
    //       url: `/get_student_report_data?student_id=35&course_id=43&chapter_id=147&tab=2`,
    //       // url: `/get_home_data?student_id=2&course_id=${courseId}`,
    //     },
    //     [] // Re-run the API call when courseId changes
    //   );
    //   console.log('get_student_report_data',data);
    
    // const fullUrl = `${studentbaseUrl}${url}`;
    const fetchChapterDataTab1 = async (chapterId) => {
        try {
            console.log('courseIdcourseId',courseId);
          const response = await axiosInstance.get(
            `studentapis/get_student_report_data?course_id=${courseId}&chapter_id=${chapterId}&tab=2`
          );
          // Access data from the Axios response
          const data = response.data;
          // Simulate setting chapter data
          // setProgressChapterData(data);
          console.log('get_student_report_data', data);
          return response.data;

        } catch (error) {
          console.error('Error fetching chapter data:', error);
        }
      };

      const fetchChapterDataTab2 = async (chapterId) => {
        try {
          const response = await axiosInstance.get(
            `studentapis/get_student_report_data?course_id=${courseId}&chapter_id=${chapterId}&tab=1`
          );
          // Access data from the Axios response
          const data = response.data;
          // Simulate setting chapter data
          // setProgressChapterData(data);
          console.log('get_student_report_data', data);
          return response.data;

        } catch (error) {
          console.error('Error fetching chapter data:', error);
        }
      };

    const handleChapterClick = async (chapter) => {
        console.log(`Chapter clicked:`, chapter);
        // /student/testenvironment?schoolId=${schoolId}&&chapterId=${chapterId}&courseId=${courseId}&sectionId=${sectionId}&topicId=${topicId}&popupType=${popupType}
        router.push(`/student/progresschapter?chapterid=${chapter.chapter_id}&courseid=${courseId}`);
        // setProgressChapterRight(true);

        // try {
        //     // Fetch data from API and wait for the response
        //     const apiData = await fetchChapterDataTab1(chapter.id || chapter.chapter_id);
        //     const apiData2 = await fetchChapterDataTab2(chapter.id || chapter.chapter_id);
        //     // If API data is successfully fetched, set it in the state
        //     if(apiData2){
        //         setProgressChapterData(apiData2);
        //         console.log('apiData2',apiData2);
        //     }
        //     if (apiData) {
        //     //   setProgressChapterData(apiData);
        //       console.log('API Data set in state:', apiData);
        //       setProgressChapterDataTab(apiData);
        //     }
        //   } catch (error) {
        //     console.error('Error in handleChapterClick:', error);
        //   }
      };

    return (
        <div className="progress-container">
            <h2 className="progresstitle">All Chapters (8)</h2>
            <div className="chapterList">
                {progressData && progressData.data && progressData.data.map((chapter, index) => (
                    <button key={index} style={{ textDecoration: 'none',border: 'none',
                        background: 'none', 
                        cursor: chapter.status === 'ongoing' || chapter.status === 'completed' ? 'pointer' : '',

                    }} onClick={() => {
                            if (chapter.status === 'ongoing' || chapter.status === 'completed') {
                              handleChapterClick(chapter);
                            }
                          }}
                        >
                        <div className="chapterCard">
                            <div className="chapterInfo">
                                {/* Use PreviousMaths icon for both Ongoing and Previous statuses */}
                                {(chapter.status == 'ongoing' || chapter.status == 'completed') && (
                                    <div className="progress-p-icon previous-icon">
                                        <Image src={OngoingMaths} alt="Ongoing-Previous Icon" className="avatar" />
                                    </div>
                                )}

                                {chapter.status == 'upcoming' && (
                                    <div className="progress-p-icon pending-icon">
                                        <Image src={PendingMaths} alt="Pending Icon" className="avatar" />
                                    </div>
                                )}

                                <div style={{display:'flex', flexDirection:'column', gap:'5px' ,textAlign:'left'}}>
                                    <span className="chapterTitle">{chapter.chapter_name}</span>
                                    {chapter.status !== 'upcoming' && (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <p className="quizInfo">{chapter.total_activity} Quizzes Attempted </p>

                                            <div className={
                                                chapter.status === "ongoing"
                                                    ? "statusOngoing"
                                                    : chapter.status === "completed"
                                                        ? "statusOngoing"
                                                        : "statusPending"
                                            }>
                                                {chapter.status} Chapter
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                            {/* Add ProgressTree image for ongoing chapters */}
                            {chapter.status == 'ongoing' && (
                                <Image src={chapter.growth_image_url} width={200} height={60} alt="Progress Tree" className="progress-tree" />
                            )}
                            {/* Add ProgressPlant image for previous chapters */}
                            {chapter.status == 'completed' && (
                                <Image src={chapter.growth_image_url} width={200} height={60} alt="Progress Plant" className="progress-plant" />
                            )}
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};

const chapters = [
    { name: "Playing with Numbers", quizzes: "5/9", status: "Ongoing" },
    { name: "Playing with Numbers", quizzes: "5/9", status: "Previous" },
    { name: "Whole Numbers", quizzes: "3/3", status: "Previous" },
    { name: "Knowing Our Numbers", quizzes: "5/9", status: "Previous" },
    { name: "Integers", quizzes: "5/9", status: "Previous" },
    { name: "Visualising Solid Shapes", quizzes: "5/9", status: "Ongoing" },
    { name: "Understanding Elementary Shapes", quizzes: "0/0", status: "Pending" },
    { name: "Fractions and Decimals", quizzes: "0/0", status: "Pending" },
    { name: "Basic Geometrical Shapes", quizzes: "0/0", status: "Pending" },
];

export default Progress;