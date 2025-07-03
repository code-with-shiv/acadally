'use client';
import '../../../../public/style/teacher.css';
import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import Left from '../../../../public/images/teacher/left.svg';
import Ai_button from '../../../../public/images/teacher/Ai_Blue_Button.svg';
import Ai_circle from '../../../../public/images/teacher/Ai_circle_button.svg';
import UpRight from '../../../../public/images/teacher/up_right_Arrow.svg';
import DownloadPopup from "../../../../public/images/teacher/downloadPopupIcon.svg";
import ClassDropdown from "./ClassDropdown";
import { get_student_insights} from '../../api/teacherAPI';

import { useSearchParams, useRouter } from "next/navigation";


const Insights = () => {
 const router = useRouter();
  const [insightsData, setInsightsData] = useState(null);
  const [isLoader, setIsLoader] = useState(false);

  useEffect(() => {
    const fetchInsights = async () => {
      setIsLoader(true);
      try {
        const response = await get_student_insights();
        setInsightsData(response.data);
      } catch (error) {
        console.error("Error fetching insights:", error);
      } finally {
        setIsLoader(false);
      }
    };

    fetchInsights();
  }, []);


  


     const handleGoBack = () => {
        setIsLoader(true);
        router.push(`/teacher/insights?class_id=${class_id}&course_id=${course_id}&chapter_id=${chapter_id}`);
    };



  return (
    <div className="class-overview-container">


      <div className="class-overview-header">
          <div className="classheading">
              <span onClick={handleGoBack} style={{ cursor: 'pointer' }}>
                  <Image src={Left} alt="Back Icon" width={20} height={20} />
              </span>
              <h2>Reports</h2>
          </div>
          <div className='dfa' style={{ gap: '10px' }}>
              <button className='popupDownloadbtn'>
              <Image src={DownloadPopup} alt="download" width={30} height={30} />
            </button>

              <div className="dropdown-container">
                  {/* <ClassDropdown onClassChange={handleClassSelect} /> */}
              </div>
          </div>
      </div>





      <div className="insights-content">

          <div className="title-section">
            <Image src={Ai_button} alt="Flag" width={80} height={80} />
           <h1 className="insights-gradient-title">Insights</h1>
          </div>

          <h2 className="insights-topic">{insightsData?.topic}</h2>

          <div className="metrics-grid">

            <div className="metric-card growth">
              
              <div className="metric-header">
                <Image src={Ai_circle} alt="Flag" width={30} height={30} />
                <span className="metric-title">Growth</span>
                <span className="metric-percentage">35%</span>
                <Image src={UpRight} alt="Flag" width={25} height={25} />
              </div>
              <div className="metric-content">
                <ul>
                  <li> 12 students didn`&apos;t attempt Booster at all</li>
                  <li> 21% improvement in proficiency level has been achieved</li>
                  <li> 4 prerequisite concepts currently have learning gaps impacting the student`&apos;s ability to grasp the main concept</li>
                </ul>
              </div>
            </div>

            <div className="metric-card completion">
              <div className="metric-header">
                <Image src={Ai_circle} alt="Flag" width={30} height={30} />
                <span className="metric-title">Completion</span>
                <span className="metric-percentage">35%</span>
                <Image src={UpRight} alt="Flag" width={25} height={25} />
              </div>
              <div className="metric-content">
                <ul>
                  <li> 4 students completed all quizzes</li>
                  <li> 19 students have completed less than 50% of the assigned quizzes</li>
                  <li> 23 students haven`&apos;t attempted any topic quiz</li>
                </ul>
              </div>
            </div>

            <div className="metric-card proficiency">
              <div className="metric-header">
                <Image src={Ai_circle} alt="Flag" width={30} height={30} />
                <span className="metric-title">Proficiency</span>
                <span className="metric-percentage">35%</span>
                <Image src={UpRight} alt="Flag" width={25} height={25} />
              </div>
              <div className="metric-content">
                <ul>
                  <li> 3 students need improvement</li>
                  <li> 2 students are performing well</li>
                </ul>
              </div>
            </div>

            <div className="metric-card accuracy">
              <div className="metric-header">
                <Image src={Ai_circle} alt="Flag" width={30} height={30} />
                <span className="metric-title">Accuracy</span>
                <span className="metric-percentage">35%</span>
                <Image src={UpRight} alt="Flag" width={25} height={25} />
              </div>
              <div className="metric-content">
                <ul>
                  <li> Students are clear in foundational concepts but need remediation in HOTS</li>
                </ul>
              </div>
            </div>





        </div>



      </div>
    </div>
  );
};

export default Insights;