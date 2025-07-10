"use client";
import "../../../../public/style/teacher.css";
import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { Modal } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { RxCross2 } from "react-icons/rx";
import Left from "../../../../public/images/teacher/left.svg";
import Ai_button from "../../../../public/images/teacher/Ai_Blue_Button.svg";
import Ai_circle from "../../../../public/images/teacher/Ai_circle_button.svg";
import UpRight from "../../../../public/images/teacher/up_right_Arrow.svg";
import DownloadPopup from "../../../../public/images/teacher/downloadPopupIcon.svg";
import ReportBlurMan from "../../../../public/images/teacher/ReportBlurMan.svg";
import ReportRedMan from "../../../../public/images/teacher/ReportRedMan.svg";
import ClassDropdown from "./ClassDropdown";
import { get_student_insights, get_student_insights_pdf } from "../../api/teacherAPI";
import { useSearchParams, useRouter } from "next/navigation";
import ProficiencyPopupModal from "./modals/ProficiencyPopupModal";
import Loader from "../../components/teacher/Loader";
import Typewriter from 'typewriter-effect';


const Insights = () => {
  // Existing state variables
  const router = useRouter();
  const searchParams = useSearchParams();
  const topic_id = searchParams.get("topic_id");
  const class_id = searchParams.get("class_id");
  const course_id = searchParams.get("course_id");
  const chapter_id = searchParams.get("chapter_id");
  const student_id = searchParams.get("student_id");
  const insight_type = searchParams.get("insight_type");

  const [insightsData, setInsightsData] = useState(null);
  const [isLoader, setIsLoader] = useState(false);
  const [chapterName, setChapterName] = useState("");
  console.log(insightsData, "insightsData000000000");

  const [activePopup, setActivePopup] = useState({
    show: false,
    type: null,
  });
  const [activeInsight, setActiveInsight] = useState(null);

  useEffect(() => {
    const fetchInsights = async () => {
      setIsLoader(true);
      try {
        const response = await get_student_insights(
          class_id,
          course_id,
          chapter_id,
          student_id,
          topic_id,
          insight_type
        );

        console.log("Insights API response:", response);

        if (response?.status === "success" && response.data) {
          setInsightsData(response.data);

          // Set chapter name based on insight type and available fields
          if (insight_type === "chapter_performance_level") {
            setChapterName(
              response.data.display_name || response.data.chapter_name || ""
            );
          } else if (insight_type === "student_overall_level") {
            setChapterName(
              response.data.student_name || response.data.display_name || ""
            );
          } else if (insight_type === "student_chapter_level") {
            const studentName = response.data.student_name || "";
            const chapterTitle =
              response.data.display_name || response.data.chapter_name || "";
            setChapterName(
              `${studentName}${
                studentName && chapterTitle ? " - " : ""
              }${chapterTitle}`
            );
          } else if (insight_type === "topic_level") {
            setChapterName(
              response.data.topic_name ||
                response.data.display_name ||
                response.data.chapter_name ||
                ""
            );
          }
        } else {
          console.error(
            "Error fetching insights data:",
            response?.message || "Unknown error"
          );
        }
      } catch (error) {
        console.error("Error fetching insights:", error);
      } finally {
        setIsLoader(false);
      }
    };

    fetchInsights();
  }, [class_id, course_id, chapter_id, student_id, topic_id, insight_type]);

  useEffect(() => {
    if (
      activePopup.show &&
      activePopup.type &&
      insightsData &&
      insightsData.insights
    ) {
      const clickedInsight = insightsData.insights.find(
        (insight) =>
          insight.label.toLowerCase() === activePopup.type.toLowerCase()
      );
      if (clickedInsight) {
        setActiveInsight(clickedInsight);
      }
    }
  }, [activePopup, insightsData]);

  const handleGoBack = () => {
     router.back();
  };

  const handleMetricCardClick = (type) => {
    setActivePopup({
      show: true,
      type: type.toLowerCase(),
    });
  };


  const [grade, setGrade] = useState(null);
  useEffect(() => {
    const gradeParam = searchParams.get("grade");
    if (gradeParam) {
      setGrade(parseInt(gradeParam, 10));
    }
  }, [searchParams]);

  const handleClassSelect = (newClassId, newCourseId, selectedOption) => {
    setIsLoader(true);
    router.push(
      `/teacher/insights?class_id=${newClassId}&course_id=${newCourseId}&chapter_id=${chapter_id}&insight_type=${insight_type}`
    );
  };

  const handleDownloadPDF = async () => {
    setIsLoader(true);
    try {
      // Get parameters from the URL
      const topic_id = searchParams.get("topic_id");
      const class_id = searchParams.get("class_id");
      const course_id = searchParams.get("course_id");
      const chapter_id = searchParams.get("chapter_id");
      const student_id = searchParams.get("student_id");
      const insight_type = searchParams.get("insight_type");
      
      console.log("Downloading PDF with parameters:", {
        class_id, course_id, chapter_id, student_id, topic_id ,insight_type
      });
      
      const response = await get_student_insights_pdf(
        class_id,
        course_id,
        chapter_id,
        student_id,
        topic_id,
        insight_type
      );

      console.log("PDF Download Response:", response);

      // Check both possible response formats (url or pdf_url)
      if (response?.status === "success") {
        const downloadUrl = response.data?.url || response.data?.pdf_url;
        
        if (downloadUrl) {
          const link = document.createElement("a");
          link.href = downloadUrl;
          link.target = "_blank";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } else {
          console.error("No URL found in the response:", response);
          alert("No download URL found in the response. Please try again.");
        }
      } else {
        console.error("Failed to download PDF:", response);
        alert("Failed to download PDF. Please try again.");
      }
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Error generating PDF. Please try again later.");
    } finally {
      setIsLoader(false);
    }
  };



  return (
    <div className="class-overview-container">
      {isLoader ? <Loader /> : ""}

      <div className="class-overview-header">
        <div className="classheading">
          <span onClick={handleGoBack} style={{ cursor: "pointer" }}>
            <Image src={Left} alt="Back Icon" width={20} height={20} />
          </span>
        </div>
        <div className="dfa" style={{ gap: "10px" }}>
          <button className="popupDownloadbtn" onClick={handleDownloadPDF}>
            <Image src={DownloadPopup} alt="download" width={30} height={30} />
          </button>

          {insight_type !== "student_overall_level" && (
            <div className="dropdown-container">
              {grade != null && course_id != null ? (
                <ClassDropdown
                  onClassChange={handleClassSelect}
                  grade={grade}
                  subject={course_id}
                />
              ) : (
                <ClassDropdown onClassChange={handleClassSelect} />
              )}
            </div>
          )}

        </div>
      </div>

      <div className="insights-content">
        <div className="title-section">
          <Image src={Ai_button} alt="AI" width={80} height={80} />
          <h1 className="insights-gradient-title">Insights</h1>
        </div>

        <h2 className="insights-topic">
          {chapterName ||
            (insightsData &&
              (insightsData.display_name || insightsData.chapter_name))}
        </h2>

        <div className="metrics-grid">
          {insightsData &&
            insightsData.insights &&
            insightsData.insights.map((insight, index) =>
              insight.items &&
              insight.items.length > 0 &&
              insight.items.some((item) => item.title) ? (
                <div
                  key={index}
                  className={`metric-card ${insight.label.toLowerCase()}`}
                >
                  <div
                    className="metric-header"
                    onClick={() => handleMetricCardClick(insight.label)}
                    style={{ cursor: "pointer" }}
                  >
                    <Image
                      src={Ai_circle}
                      alt="AI icon"
                      width={30}
                      height={30}
                    />
                    <span className="metric-title">{insight.label}</span>
                    {/* <span className="metric-percentage">
                      {insight.metrics
                      
                        ? `${Math.round(insight.metrics * 100)}%`
                        : ""}
                    </span> */}

                    <span className="metric-percentage">
                      {insight.metrics !== undefined && insight.metrics !== null
                        ? `${Math.round(insight.metrics * 100)}%`
                        : ""}
                    </span>
                    <Image src={UpRight} alt="Trend" width={25} height={25} />
                  </div>
                  {/* <div className="metric-content">
                    <ul>
                      {insight.items.map((item, idx) =>
                        item.title ? <li key={idx}>{item.title}</li> : null
                      )}
                    </ul>
                  </div> */}
                  <div className="metric-content">
                    <ul>
                      {insight.items.map((item, idx) =>
                        item.title ? (
                          <li key={idx}>
                            <Typewriter
                              onInit={(typewriter) => {
                                typewriter
                                  .typeString(item.title)
                                  .start();
                              }}
                              options={{
                                cursor: "",
                                delay: 10,
                                loop: false,
                                autoStart: false,
                              }}
                            />
                          </li>
                        ) : null
                      )}
                    </ul>
                  </div>
                </div>
              ) : null
            )}
        </div>
      </div>

      {/* ProficiencyPopupModal for Growth, Completion, Proficiency */}
      <ProficiencyPopupModal
        show={activePopup.show}
        onHide={() => setActivePopup({ show: false, type: null })}
        type={activePopup.type}
        insightsData={insightsData}
        activeInsight={activeInsight}
        insight_type={insight_type}
      />
    </div>
  );
};

export default Insights;
