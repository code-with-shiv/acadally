"use client";
import Link from "next/link";
import Image from "next/image";
import React, { useState } from "react";
import OngoingMaths from "../../../../public/images/studentimg/OngoingMaths.svg";
import PendingMaths from "../../../../public/images/studentimg/PendingMaths.svg";
import axiosInstance from "../../auth";
import { useRouter } from "next/navigation";
import Loader from "../../components/studentcomponent/Loader";

const Progress = ({
  progressData,
  setProgressChapterData,
  setProgressChapterDataTab,
  setProgressChapterRight,
  courseId,
}) => {
  const router = useRouter();
  const [isLoader, setIsLoader] = useState(false);
  const studentbaseUrl = process.env.NEXT_PUBLIC_STUDENT_API_URL;
  const fetchChapterDataTab1 = async (chapterId) => {
    try {
      const response = await axiosInstance.get(
        `studentapis/get_student_report_data?course_id=${courseId}&chapter_id=${chapterId}&tab=2`
      );
      // Access data from the Axios response
      const data = response.data;
      return response.data;
    } catch (error) {
      console.error("Error fetching chapter data:", error);
    }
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
          progressData.data.map((chapter, index) => (
            <button
              key={index}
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
              }}
            >
              <div className="chapterCard">
                <div className="chapterInfo">
                  {(chapter.status == "ongoing" ||
                    chapter.status == "completed") && (
                    <div className="progress-p-icon previous-icon">
                      <Image
                        src={OngoingMaths}
                        alt="Ongoing-Previous Icon"
                        className="avatar"
                      />
                    </div>
                  )}
                  {chapter.status == "upcoming" && (
                    <div className="progress-p-icon pending-icon">
                      <Image
                        src={PendingMaths}
                        alt="Pending Icon"
                        className="avatar"
                      />
                    </div>
                  )}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "5px",
                      textAlign: "left",
                    }}
                  >
                    <span className="chapterTitle">{chapter.chapter_name}</span>
                    {chapter.status !== "upcoming" && (
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
                        <p className="quizInfo">
                          {chapter.total_activity} Quizzes Attempted{" "}
                        </p>
                        <div
                          className={
                            chapter.status === "ongoing"
                              ? "statusOngoing"
                              : chapter.status === "completed"
                              ? "statusOngoing"
                              : "statusPending"
                          }
                        >
                          {chapter.status} Chapter
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                {/* Add ProgressTree image for ongoing chapters */}
                {chapter.status == "ongoing" && (
                  <Image
                    src={chapter.growth_image_url}
                    width={200}
                    height={60}
                    alt="Progress Tree"
                    className="progress-tree"
                  />
                )}
                {/* Add ProgressPlant image for previous chapters */}
                {chapter.status == "completed" && (
                  <Image
                    src={chapter.growth_image_url}
                    width={200}
                    height={60}
                    alt="Progress Plant"
                    className="progress-plant"
                  />
                )}
              </div>
            </button>
          ))
        ) : (
          <Loader />
        )}
      </div>
      {isLoader ? <Loader /> : ""}
    </div>
  );
};
export default Progress;
