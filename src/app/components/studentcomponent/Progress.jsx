"use client";
import Image from 'next/image';
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Loader from "../../components/studentcomponent/Loader";
import ProgressPlant from '../../../../public/images/studentimg/ProgressNewPlant.svg';
import ProgressHalfPlant from "../../../../public/images/studentimg/ProgressHalfPlant.svg";
import ProgressTree from '../../../../public/images/studentimg/ProgressNewTree.svg';
import ProgressFruitTree from "../../../../public/images/studentimg/ProgressFruitTree.svg";
import InfoTooltip from "../../../../public/images/studentimg/InfoTooltip.svg";
import NoIcon from "../../../../public/images/studentimg/NoIcon.svg";
import ProficientIcon from "../../../../public/images/studentimg/ProficientIcon.svg";
import BeginnerIcon from "../../../../public/images/studentimg/BeginnerIcon.svg";
import DevelopingIcon from "../../../../public/images/studentimg/DevelopingIcon.svg";
import MasterIcon from "../../../../public/images/studentimg/MasterIcon.svg";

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
          <div className="std_repo_tooltip-container">
              <Image src={InfoTooltip} alt="Issue" width={20} height={20} />
              
              <div className="std_repo_tooltip">
                <div className='tooltiphead'>
                  <h3>The chapter progress bar shows your performance across topics and how far you’ve progressed in each topic.</h3>
                </div>
                  

                  <div className="chart-Legend" style={{ display: 'flex', alignItems: 'flex-start', gap: '5px', flexDirection: 'column' }}>

                
                    <div className="dfa" style={{ gap: "10px" , borderBottom:'1px solid #D1D1D1' , width:'100%' , justifyContent:'flex-start' , padding:'5px 0px'}}>
                        <div className="progress-icon">
                            <Image
                              src={NoIcon}
                              alt="No Icon"
                            />
                        </div>
                        <div className='df tootltipContentText' >
                          <h5>Unattempted</h5>
                          <p>This topic hasn’t been attempted yet.</p> 
                        </div>
                    </div>

                    {/* ------------------------------------ */}

                    <div className="dfa" style={{ gap: "10px" , borderBottom:'1px solid #D1D1D1' , width:'100%' , justifyContent:'flex-start' , padding:'5px 0px'}}>
                        <div className="progress-icon">
                            <Image
                              src={BeginnerIcon}
                              alt="Beginner Icon"
                            />
                        </div>
                        <div className='df tootltipContentText'>
                          <h5>Sapling - Beginner</h5>
                          <p>You need more practice to understand the basics of this topic.</p> 
                        </div>
                    </div>

                    {/* ------------------------------ */}

                    <div className="dfa" style={{ gap: "10px" , borderBottom:'1px solid #D1D1D1' , width:'100%' , justifyContent:'flex-start' , padding:'5px 0px'}}>
                        <div className="progress-icon">
                            <Image
                              src={DevelopingIcon}
                              alt="Developing Icon"
                            />
                        </div>
                        <div className='df tootltipContentText'>
                          <h5>Plant - Developing</h5>
                          <p>You understand the basics and are making progress.</p> 
                        </div>
                    </div>

                  {/* ------------------------------- */}

                  <div className="dfa" style={{ gap: "10px" , borderBottom:'1px solid #D1D1D1' , width:'100%' , justifyContent:'flex-start' , padding:'5px 0px'}}>
                        <div className="progress-icon">
                            <Image
                              src={ProficientIcon}
                              alt="Progress Icon"
                            />
                        </div>
                        <div className='df tootltipContentText'>
                          <h5>Tree - Proficient</h5>
                          <p>You have a solid grasp and understanding of this topic.</p> 
                        </div>
                    </div>


                    <div className="dfa" style={{ gap: "10px" , width:'100%' , justifyContent:'flex-start' , padding:'5px 0px 15px'}}>
                        <div className="progress-icon">
                            <Image
                              src={MasterIcon}
                              alt="Progress Icon"
                            />
                        </div>
                        <div className='df tootltipContentText'>
                          <h5>Tree with fruits - Master</h5>
                          <p>You’ve mastered this topic and can tackle advanced questions.</p> 
                        </div>
                    </div>
                  
                  </div>
              </div>
          </div>
      </h2>
      <div className="chapterList">
        {progressData && progressData.data ? (
          progressData.data.map((chapter, index) => {

            console.log('chapter', chapter);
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
                <div className={chapter.status == 'upcoming' ? "progressCardupcoming" : "progressCard"}  >
                  <div style={{ width: '100%', padding: '10px 10px 5px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', width: '100%' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span className="chapterTitle">{chapter.chapter_name}</span>
                        {chapter.status !== 'upcoming' &&(
                        <div className= {chapter.status == 'completed' ? 'statusOngoingcompleted':'statusOngoing'}
                        >
                          {chapter.status == 'completed' ? 'Previous':'Ongoing'}
                          {/* {chapter.status} */}
                        </div>
                        )}
                      </div>
                    </div>
                    {chapter.status !== 'upcoming' && (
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