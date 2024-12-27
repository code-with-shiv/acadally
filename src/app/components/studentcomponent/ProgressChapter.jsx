`use client`;
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { FiArrowLeft } from 'react-icons/fi';
import Link from 'next/link';
import ProficientIcon from '../../../../public/images/studentimg/ProficientIcon.svg';
import BeginnerIcon from '../../../../public/images/studentimg/BeginnerIcon.svg';
import DevelopingIcon from '../../../../public/images/studentimg/DevelopingIcon.svg';
import { IoChevronDownOutline, IoChevronUpOutline } from "react-icons/io5";
import { useRouter, useSearchParams } from 'next/navigation';
import axiosInstance from '../../auth';
import { RxCross2 } from "react-icons/rx";
import Coin from "../../../../public/images/studentimg/Coin.svg";
import Gems from "../../../../public/images/studentimg/Gems.svg";
import ReadinessPink from "../../../../public/images/studentimg/ReadinessPink.svg";
import AnalyzeCuate from '../../../../public/images/studentimg/AnalyzeCuate.png';

const ProgressChapter = ({progressChapterData,progressChapterDataTab,setProgressChapterRight,testType,chapterId,courseId,balanceData}) => {
    
    // console.log('courseId',courseId);
    // State to manage the active tab (readiness or performance)
    console.log('testTypetestType',testType);
    const [activeTab, setActiveTab] = useState('readiness');
    const [questPopShow, setQuestPopShow] = useState(false);
    // questPopShow
    // performance
    const [expandedIndexes, setExpandedIndexes] = useState([]);
    const [topicName,setTopicName] = useState('');
    const [heading, setHeading] = useState('');
    const [subHeading, setSubHeading] = useState('');
    const [gems, setGems] = useState('');
    const [testUrl, setTestUrl] = useState('');
    // setHeading setSubHeading
    const router = useRouter();
    // Dependency array ensures the effect runs when chapterId or courseId changes
    
    useEffect(() => {
        console.log('Active Tab:', testType);
       let typetab =  testType == "PE" || testType == "CLT" ? 'performance' : 'readiness'
        setActiveTab(typetab);
      }, [testType]);
    
    // Dummy data for Chapter Readiness and Chapter Performance

    console.log('==========111',progressChapterData);
    console.log('==========222',progressChapterDataTab);
    const readinessData = progressChapterData;
    // console.log('progressChapterDataTab',progressChapterDataTab);

    // console.log('readinessData',readinessData.data.tab_flag);
    // console.log('progressChapterDataTab',progressChapterDataTab);

    const performanceData = [
        {
            title: "Classification of triangles (based on sides)",
            details: [
                "Definition of an equilateral triangle",
                "Definition of an isosceles triangle"
            ],
            buttons: []
        },
        {
            title: "Measuring line segments",
            details: [
                "Definition of an equilateral triangle",
                "Definition of an isosceles triangle"
            ],
            buttons: ["Attempt Quest"]
        },
        {
            title: "Classification of triangles (based on sides)",
            details: [
                "Definition of an equilateral triangle",
                "Definition of an isosceles triangle"
            ],
            buttons: ["Attempt Booster", "Review Questions"]
        },
        {
            title: "Classification of triangles (isosceles and scalene) based on angles",
            details: [
                "Definition of an equilateral triangle",
                "Definition of an isosceles triangle"
            ],
            buttons: ["Practice", "Review Questions"]
        }
    ];

    // Function to toggle the expand/collapse state for items
    const toggleExpand = (index) => {
        if (expandedIndexes.includes(index)) {
            setExpandedIndexes(expandedIndexes.filter((i) => i !== index));
        } else {
            setExpandedIndexes([...expandedIndexes, index]);
        }
    };

    const handleGoBack = () => {

        // console.log('router',router);
        // setProgressChapterData([]);
        router.back();
      };

      const handleQuestQuiz = (topicId,required_gem,rewardAwarded,topicName,schoolId,sectionId,is_topic_submit) => {
        localStorage.setItem('reward_awarded',rewardAwarded);
        setTopicName(topicName);
        setHeading("Discover the Explorer Within You!");
        setSubHeading("Start your quiz if you’ve studied this topic in class.");
        console.log('Quest test');
        console.log('---111',`${topicId} == ${required_gem} ==${rewardAwarded} == ${topicName} ==${schoolId} == ${sectionId}`);
        console.log('---',`${chapterId} == ${courseId}`);
        
       console.log('balanceData22',balanceData.data.cur_gems);
       const totalGems = balanceData.data.cur_gems;
        console.log('totalGems22', totalGems);
    //    balanceData.data.cur_gems
    setGems(required_gem);

      let redirectUrl = `/student/testenvironment?schoolId=${schoolId}&&chapterId=${chapterId}&courseId=${courseId}&sectionId=${sectionId}&topicId=${topicId}&popupType=Quest`;
        setTestUrl(redirectUrl);
    console.log();
    // setQuestPopShow(true);
        if (is_topic_submit == false) {
            if (required_gem == -1) {
            } else {
              if (totalGems >= required_gem) {
                setQuestPopShow(true);
                // If there are enough gems, show the intended popup
                // setShowPopup({ ...showPopup, [popupType]: true });
              } else {
                // Otherwise, show the "OopsPopUp" (not enough gems)
                // setShowPopup({ ...showPopup, ["OopsPopUp"]: true });
              }
            }
          }
      
      }

      const handleReviewQuestQuiz = (topic_id,topic_name,school_id,section_id,lu_ids_on_that_topic)  => {
    //    console.log(`${topic_id}==${topic_name}==${school_id}===${section_id}===${lu_ids_on_that_topic}`);
    //    /student/testenvironment?schoolId=${schoolId}&&chapterId=${chapterId}&courseId=${courseId}&sectionId=${sectionId}&topicId=${topicId}&popupType=Quest
    router.push(`/student/reviewquestion?schoolId=${school_id}&&chapterId=${chapterId}&courseId=${courseId}&sectionId=${section_id}&topicId=${topic_id}&lu_ids=${lu_ids_on_that_topic}`);
       
      }
    //   section_id: "140",
    //         course_id: "59",
    //         chapter_id: "320",
    //         topic_id: "1113",
    //         lu_ids: ["LU000180", "LU000181","LU000182"],
    return (
        <div className="progress-chapter-container">
            {/* Header Section */}
            <div className="progressheader">
                <button  onClick={handleGoBack} style={{ display: 'flex' , border:'none' , backgroundColor:'transparent' }}>
                    <FiArrowLeft className="back-icon" />
                </button>
                <h2>
  {activeTab === 'readiness' &&
    (readinessData.data && readinessData.data.tab_flag
      ? readinessData.data.tab.chapter_name
      : '')} 
      {activeTab === 'performance' &&
    (progressChapterDataTab.data && progressChapterDataTab.data.tab_flag
      ? progressChapterDataTab.data.tab.chapter_name
      : '')}
</h2>

            </div>

            {/* Tabs for Chapter Readiness and Performance */}
            <div className="tabs">
                <div className='swift-tab'>
                    <button
                        className={`tab ${activeTab === 'readiness' ? 'active' : ''}`}
                        onClick={() => {
                            setActiveTab('readiness');
                            setProgressChapterRight(true)
                        }}
                    >
                        Chapter Readiness
                    </button>
                    <button
                        className={`tab ${activeTab === 'performance' ? 'active' : ''}`}
                        onClick={() => {setActiveTab('performance');
                            setProgressChapterRight(false);
                        }}
                    >
                        Chapter Performance
                    </button>
                </div>
            </div>

            {/* Content Section */}
            <div className="content">
                {activeTab === 'readiness' && (
                    <div className="readiness-content">
                        {readinessData.data && readinessData.data.tab_flag ?( readinessData.data.tab.lu_list.map((item, index) => (
                            <div key={index} className="chapter-item">
                                <div className="chapter-icon">
                                    <Image src={ProficientIcon} alt="Chapter Icon" width={25} height={25} />
                                    {/* <Image src={BeginnerIcon} alt="Chapter Icon" width={25} height={25} /> */}
                                    {/* <Image src={DevelopingIcon} alt="Chapter Icon" width={25} height={25} /> */}
                                </div>
                                <span className="chapter-text">{item.lu_name}</span>
                            </div>
                        )) 
                          ) : (<div className='quiz-unavailable'>
                            <Image src={AnalyzeCuate} alt="Chapter Icon" width={300} height={300} />
                            <h3>Quiz Unavailable</h3>
                            <p>The chapter readiness quiz is not available for this chapter.</p>
                        </div>)}

                        
                    </div>
                )}

                {activeTab === 'performance' && (
                    <div className="performance-content">
                        {progressChapterDataTab.data && progressChapterDataTab.data.tab_flag ?( progressChapterDataTab.data.tab.topics.map((item, index) => (
                             console.log('item',item),
                           console.log('item',item.having_PE),
                            <div key={index} className={`chapter-item ${expandedIndexes.includes(index) ? 'expanded' : ''}`} style={{ flexDirection: 'column', alignItems: 'start' }}>
                                <div className="chapter-header" onClick={() => toggleExpand(index)}>
                                    <div className="updown-icon">
                                        {expandedIndexes.includes(index) ? <IoChevronUpOutline size={25} /> : <IoChevronDownOutline size={25} />}
                                    </div>
                                    <span className="chapter-text">{item.topic_name}</span>
                                </div>
                                {expandedIndexes.includes(index) && (
                                    <div style={{width:'100%'}} >
                                        {item.lu_list.length > 0 && (
                                            <div className="chapter-details">
                                                {item.lu_list.map((detail, idx) => (
                                                    <div key={idx} className="detail-item">
                                                        <div className="chapter-icon">
                                                            <Image src={BeginnerIcon} alt="Chapter Icon" width={25} height={25} />
                                                        </div>
                                                        <span className="detail-text">{detail.lu_name}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}
                                    
                                    
                                {(item.having_PE || item.having_PAA || item.having_practice 
                                || item.review_test) &&(
                                    
                                   
                                    <div className="chapter-actions">
                                     {item.having_PE &&( 
                                    <button className="action-btn attempt-booster" onClick={() => handleQuestQuiz(item.topic_id, item.required_gem,item.reward_awarded,item.topic_name,progressChapterDataTab.data.school_id,progressChapterDataTab.data.section_id,item.is_topic_submit)}> Attempt Quest</button>
                                     )}

                                     {item.having_PAA &&( 
                                    <button className='action-btn  review-questions '>  Review Questions</button>
                                     )}

                                     {item.having_practice &&( 
                                    <button className='action-btn  practice '>  Attempt Quest</button>
                                     )}

                                     {item.review_test &&( 
                                    <button className='action-btn  practice ' onClick={() => handleReviewQuestQuiz(item.topic_id,item.topic_name,progressChapterDataTab.data.school_id,progressChapterDataTab.data.section_id,item.lu_ids_on_that_topic)}> Review</button>
                                     )}
                                    </div>
                                    )  
                                    }


                                {/* <button key={btnIdx} className={`action-btn ${buttonText.toLowerCase().replace(/\s/g, '-')}`}>{buttonText}</button> */}
                                {/* {item.buttons.length > 0 && (
                                    <div className="chapter-actions">
                                        {item.buttons.map((buttonText, btnIdx) => (
                                            <button key={btnIdx} className={`action-btn ${buttonText.toLowerCase().replace(/\s/g, '-')}`}>{buttonText}</button>
                                        ))}
                                    </div>
                                )} */}
                            </div>
                        ))  ):(<div className='quiz-unavailable'>
                            <Image src={AnalyzeCuate} alt="Chapter Icon" width={300} height={300} />
                            <h3>Quiz Unavailable</h3>
                            <p>The chapter readiness quiz is not available for this chapter.</p>
                        </div>)}
                    </div>
                )}
                
            {/* <div className='quiz-unavailable'>
                <Image src={AnalyzeCuate} alt="Chapter Icon" width={300} height={300} />
                <h3>Quiz Unavailable</h3>
                <p>The chapter readiness quiz is not available for this chapter.</p>
            </div> */}
           






            </div>
            {questPopShow && (
            <div className="popup-overlay">
    <div className="popup-box">
      <div className="popup-header" style={{ justifyContent: "left" }}>
        <div className="popup-header-left">
          <h2>Quest</h2>
          <span>{topicName}</span>
        </div>
        <button
          className="close-btn"
          onClick={() => handleClosePopup("Readiness")}
        >
          {" "}
          <RxCross2 />{" "}
        </button>
      </div>
      <div className="popup-center">
        <span>
          <Image src={Coin} alt="Discovery Coins" width={25} height={25} />+
          {/* {rewardawarded} */}
        </span>
        <Image
          src={ReadinessPink}
          alt="Readiness Pink"
          className="progress-popup-icon"
        />
      </div>
      <div className="popup-content" style={{ marginTop: "0px" }}>
        <h3>{heading}</h3>
        <p>{subHeading}</p>
      </div>
      <div className="popup-footer">
        <Link
        href={testUrl}
        // href={testUrl}
          // onClick={() => handleClosePopup("Readiness")}
          className="understood-btn gem-btn"
        >
          {/* Start (Use {requiredgem}{" "} */}
          Start (Use {gems}{" "}
          <Image src={Gems} alt="Discovery Coins" width={20} height={20} /> ){" "}
        </Link>
        <div className="three-dots">
          <span style={{ color: "#FD6845", fontWeight: "700", fontSize: "14" }}>
            {" "}
            P.S. You can submit this quiz only once.
          </span>
        </div>
      </div>
    </div>
  </div>
            )}
        </div>
    );
};

export default ProgressChapter;
