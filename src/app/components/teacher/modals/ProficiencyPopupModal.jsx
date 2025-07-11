"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import Modal from 'react-bootstrap/Modal';
import { RxCross2 } from "react-icons/rx";
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import ProgressBar from 'react-bootstrap/ProgressBar';
import { FiChevronDown } from 'react-icons/fi';
import DownloadPopup from "../../../../../public/images/teacher/downloadPopupIcon.svg";
import ComplitionPopupBook from "../../../../../public/images/teacher/complitionPopupBook.svg";
import ArrowTrend from "../../../../../public/images/teacher/arrow-trend-up.svg";
import ReportBlurMan from '../../../../../public/images/teacher/ReportBlurMan.svg';
import ReportRedMan from '../../../../../public/images/teacher/ReportRedMan.svg';
import RightArrow from "../../../../../public/images/teacher/rightArrow.svg";
import { get_student_insights_pdf } from '../../../api/teacherAPI';
import Loader from "../Loader";

const ProficiencyPopupModal = ({
  show,
  onHide,
  type,
  insightsData,
  activeInsight,
  insight_type, 
}) => {

   const [isDownloading, setIsDownloading] = useState(false);

  // ============================================================
  // ------------------- Download Handler -----------------------
  // ============================================================

  const handleDownloadPDF = async () => {
    try {
      setIsDownloading(true);
      const searchParams = new URLSearchParams(window.location.search);
      const class_id = parseInt(searchParams.get('class_id'));
      const course_id = parseInt(searchParams.get('course_id'));
      const chapter_id = parseInt(searchParams.get('chapter_id'));
      const student_id = parseInt(searchParams.get('student_id'));
      let topic_id = null;
      let final_chapter_id = chapter_id;
      if (insight_type === 'student_chapter_level' && insightsData?.chapter_id) {
        final_chapter_id = parseInt(insightsData.chapter_id);
        console.log("Using chapter_id from insights data:", final_chapter_id);
      }
      
      // if (insight_type === 'topic_level' && insightsData?.topic_id) {
      //   topic_id = insightsData.topic_id;
      // }
      if (insight_type === 'topic_level') {
        topic_id = insightsData?.topic_id || parseInt(searchParams.get('topic_id')) || null;
        console.log("Topic ID for topic_level:", topic_id);
      }
    

      // Log parameters for debugging
      console.log('PDF Download Parameters:', {
        class_id,
        course_id,
        chapter_id: final_chapter_id,
        student_id,
        topic_id,
        insight_type
      });
      const response = await get_student_insights_pdf(class_id, course_id, final_chapter_id, student_id, topic_id, insight_type);
      
      console.log('PDF Download Response:', response);
      
      if (response?.status === 'success' && response.data?.url) {
        const link = document.createElement('a');
        link.href = response.data.url;
        link.download = '';
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        console.error('PDF download failed:', response);
        alert(`Failed to download PDF. ${response?.message || 'Please try again.'}`);
      }
    } catch (error) {
      console.error('Error downloading PDF:', error);
      alert(`Error downloading PDF: ${error.message}`);
    } finally {
      setIsDownloading(false);
    }
  };

  const [expandedState, setExpandedState] = useState({
    outerItem: {
      type: null,
      id: null
    },
    innerItems: {}
  });


  // Function to toggle outer items (boxes, lists, panels)
  const toggleOuterItem = (type, id) => {
    setExpandedState(prev => {
      if (prev.outerItem.type === type && prev.outerItem.id === id) {
        return {
          outerItem: { type: null, id: null },
          innerItems: {}
        };
      }
      return {
        outerItem: { type, id },
        innerItems: {}
      };
    });
  };

  const toggleInnerItem = (outerType, outerId, innerType, innerId, e) => {
    if (e) e.stopPropagation();
    
    const itemKey = `${outerType}-${outerId}-${innerType}-${innerId}`;
    
    setExpandedState(prev => {
      if (prev.outerItem.type !== outerType || prev.outerItem.id !== outerId) {
        return prev;
      }
      
      const newInnerItems = {...prev.innerItems};
      Object.keys(newInnerItems).forEach(key => {
        if (key.startsWith(`${outerType}-${outerId}-${innerType}-`) && key !== itemKey) {
          delete newInnerItems[key];
        }
      });
      newInnerItems[itemKey] = !newInnerItems[itemKey];
      return {
        outerItem: prev.outerItem,
        innerItems: newInnerItems
      };
    });
  };

  const isOuterItemExpanded = (type, id) => {
    return expandedState.outerItem.type === type && expandedState.outerItem.id === id;
  };

  const isInnerItemExpanded = (outerType, outerId, innerType, innerId) => {
    const itemKey = `${outerType}-${outerId}-${innerType}-${innerId}`;
    return expandedState.innerItems[itemKey] === true;
  };

  // ============================================================
  // ----------------- Helper Functions -------------------------
  // ============================================================
  
  // Hex to RGBA Conversion
  const hexToRgba = (hex, alpha = 0.3) => {
    let c = hex.replace('#', '');
    if (c.length === 3) c = c.split('').map(x => x + x).join('');
    const num = parseInt(c, 16);
    return `rgba(${(num >> 16) & 255},${(num >> 8) & 255},${num & 255},${alpha})`;
  };
  
  // Table Rows Generator
  const getTableRows = (names) => {
    const rows = [];
    for (let i = 0; i < names.length; i += 2) {
      rows.push([
        names[i],
        names[i + 1] || ""
      ]);
    }
    return rows;
  };

  // Reset expanded states when modal closes
  React.useEffect(() => {
    if (!show) {
      setExpandedState({
        outerItem: { type: null, id: null },
        innerItems: {}
      });
    }
  }, [show]);


  const getLevelClassName = (level) => {
    if (!level) return 'criticalbtnStyle';
    
    switch (level.toLowerCase()) {
      case 'critical':
        return 'criticalbtnStyle';
      case 'developing':
        return 'developingbtnStyle';
      case 'proficient':
        return 'proficientbtnStyle';
      case 'master':
        return 'masterybtnStyle';
      default:
        return 'criticalbtnStyle';
    }
  };





  return (
    <Modal show={show} onHide={onHide} centered>
      <div className="tch-modal-content">
        <div className="dfjs">
          <h3 className=""> 
            {type ? type.charAt(0).toUpperCase() + type.slice(1) : ''}
          </h3>

          <div style={{display:'flex', gap:'20px'}}>
            {type !== "accuracy" && (
              <button 
                className='popupDownloadbtn' 
                onClick={handleDownloadPDF}
              >
                {isDownloading ? (
                  <Loader size="sm" />
                ) : (
                  <Image src={DownloadPopup} alt="download" width={30} height={30} />
                )}
              </button>
            )}
            <button
              className="close-button"
              onClick={onHide}        
            >
              <RxCross2 />
            </button>
          </div>
        </div>

        {activeInsight && (
          <>
            {(!activeInsight.items || activeInsight.items.length === 0) ? (
              <div className="no-insights-message" style={{
                padding: '30px 20px',
                textAlign: 'center',
                color: '#666',
                fontSize: '16px',
                backgroundColor: '#f8f9fa',
                borderRadius: '8px',
                margin: '20px 0',
                border: '1px dashed #ccc'
              }}>
                <p style={{ margin: 0 , fontSize: '21px'}}>No relevant insights available. Please check back later for updates.</p>
              </div>
            ) : (
          <>
            {type === 'completion' && activeInsight && (
              <div className="progress-list" style={{ marginTop: '20px', marginBottom: '30px' }}>
                <div className="progress-item">
                  <div className="progress-info">
                    <div>
                      <Image src={ComplitionPopupBook} alt="book" width={40} height={40} />
                    </div>
                    <p className="ReportPopupTitle" style={{ textAlign: 'left' }}>
                      Total Questions Attempted: <span style={{ fontWeight: '800', color: '#6166AE' }}>
                        {activeInsight.question_count || 0}
                      </span>
                    </p>
                  </div>
                  <div>
                    <div style={{ width: 40 }}>
                      <CircularProgressbar
                        strokeWidth={14}
                        value={isNaN(activeInsight.metrics) ? 0 : activeInsight.metrics * 100}
                        text={`${isNaN(activeInsight.metrics) ? '0%' : Math.round(activeInsight.metrics * 100) + '%'}`}
                        styles={buildStyles({
                          textSize: '24px',
                          pathColor: '#6166AE',
                          textColor: '#6166AE',
                          trailColor: '#E0E0E0',
                        })}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}


            {/* =========================================================== */}
            {/* --------------------- Growth Summary ----------------------*/}
            {/* =========================================================== */}
            {activeInsight && activeInsight.items && activeInsight.items
              .filter(item => item.type === "growth_summary")
              .map((growthItem, boxIndex) => (
                <div key={boxIndex} className="growth-summary">
                  <div
                    className="popup-summary-box"
                    style={{
                      border: `1px solid ${growthItem.children.hexcode}`,
                      backgroundColor: `${growthItem.children.hexcode}10`,
                    }}
                  >
                    <div
                      className="popup-summary-header"
                      onClick={() => toggleOuterItem('box', boxIndex)}
                    >
                      <h4>{growthItem.title}</h4>
                      <FiChevronDown
                        style={{
                          transform: isOuterItemExpanded('box', boxIndex)
                            ? 'rotate(180deg)' 
                            : 'rotate(0deg)',
                          transition: 'transform 0.3s ease'
                        }}
                      />
                    </div>

                    {isOuterItemExpanded('box', boxIndex) && (
                      <div className="popup-student-list">
                        {growthItem.children.profiles.map((student, studentIndex) => (
                          <div key={studentIndex} className="popup-student-item">
                            <div
                              className="popup-student-header"
                              onClick={(e) => toggleInnerItem('box', boxIndex, 'student', studentIndex, e)}
                            >
                              <div className="popup-student-info" style={{width: '55%'}}>
                                <div 
                                  className="popup-vertical-line" 
                                  style={{ backgroundColor: growthItem.children.hexcode }}
                                ></div>
                                <span style={{ fontWeight: '600', color: '#4B4B4B' , textAlign:'left' }}>{student.name}</span>
                              </div>

                              {student.progression && student.progression.length > 0 ? (
                                <div className="popup-student-info" style={{width: '45%' , justifyContent:'flex-end'}}>
                                  {student.current_levelups && student.available_levelups && (
                                    <span style={{ color: '#666' }}>
                                      {student.current_levelups}/{student.available_levelups} level ups
                                    </span>
                                  )}
                                  <span className="percentage-badge">
                                    {Math.round(student.growth * 100)}%
                                    <Image src={ArrowTrend} alt="Issue" width={20} height={20} />
                                  </span>
                                  <FiChevronDown
                                    style={{
                                      transform: isInnerItemExpanded('box', boxIndex, 'student', studentIndex)
                                        ? 'rotate(180deg)' 
                                        : 'rotate(0deg)',
                                      transition: 'transform 0.3s ease'
                                    }}
                                  />
                                </div>
                              ) : (
                                <div className="popup-student-info" style={{gap:'5px',width:'45%'}}>
                                  <span className={getLevelClassName(student.base_level)}>
                                     {student.base_level?.charAt(0).toUpperCase() + student.base_level?.slice(1)}
                                  </span>
                                  <span style={{ display:'flex', alignItems:'center', fontSize:'11px', fontWeight:'600',color:'#949494'}}>{Math.round(student.growth * 100)}% <Image src={RightArrow} alt="Arrow" width={15} height={15} /></span>
                                  <span className={getLevelClassName(student.current_level)}>
                                    {student.current_level?.charAt(0).toUpperCase() + student.current_level?.slice(1)}
                                  </span>
                                </div>
                              )}


                            </div>

                            {isInnerItemExpanded('box', boxIndex, 'student', studentIndex) && student.progression && (
                              <div className="topic-list">
                                {student.progression.map((progressItem, idx) => (
                                  <div 
                                    key={idx} 
                                    className="topic-list-progress-item"
                                    style={{
                                      padding: '8px',
                                      borderBottom: idx !== student.progression.length - 1 ? '1px solid #eee' : 'none',
                                      fontSize: '12px',
                                      color: '#666',
                                      textAlign:'left'
                                    }}
                                  >
                                    <span style={{width:'55%'}}>{progressItem.name}</span>
                                    <div className="popup-student-info" style={{gap:'5px',width:'45%'}}>
                                      <span className={getLevelClassName(progressItem.base_status)}>
                                        {progressItem.base_status?.charAt(0).toUpperCase() + progressItem.base_status?.slice(1)}
                                      </span>
                                      <span><Image src={RightArrow} alt="Arrow" width={15} height={15} /></span>
                                      <span className={getLevelClassName(progressItem.current_status)}>
                                        {progressItem.current_status?.charAt(0).toUpperCase() + progressItem.current_status?.slice(1)}
                                      </span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}


                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

            {/* =========================================================== */}
            {/* --------------------- Concept List ------------------------*/}
            {/* =========================================================== */}
            {activeInsight && activeInsight.items && activeInsight.items
              .filter(item => item.type === "concept_list")
              .map((conceptItem, conceptIndex) => (
                <div key={conceptIndex} className="concept-list-container">
                  <div
                    className="popup-summary-box"
                    style={{
                      border: `1px solid ${conceptItem.children.hexcode}`,
                      backgroundColor: `${conceptItem.children.hexcode}10`,
                    }}
                  >
                    <div
                      className="popup-summary-header"
                      onClick={() => toggleOuterItem('topic-list', conceptIndex)}
                    >
                      <h4>{conceptItem.title}</h4>
                      <FiChevronDown
                        style={{
                          transform: isOuterItemExpanded('topic-list', conceptIndex)
                            ? 'rotate(180deg)' 
                            : 'rotate(0deg)',
                          transition: 'transform 0.3s ease'
                        }}
                      />
                    </div>

                    {isOuterItemExpanded('topic-list', conceptIndex) && (
                      <div className="popup-student-list">
                        {conceptItem.children.concepts.map((concept, index) => (
                          <div
                            key={index}
                            className="popup-student-item"
                          >
                            <div
                              className="popup-student-header"
                              onClick={(e) => toggleInnerItem('topic-list', conceptIndex, 'topic', index, e)}
                            >
                              <div className="popup-student-info">
                                <div 
                                  className="popup-vertical-line" 
                                  style={{ backgroundColor: conceptItem.children.hexcode }}
                                ></div>
                                <span style={{ fontWeight: '600', color: '#4B4B4B' , textAlign:'left' }}>
                                  {concept.concept_title}
                                </span>
                              </div>
                              {concept.sub_concepts && concept.sub_concepts.length > 0 && (
                                <FiChevronDown
                                  style={{
                                    transform: isInnerItemExpanded('topic-list', conceptIndex, 'topic', index)
                                      ? 'rotate(180deg)' 
                                      : 'rotate(0deg)',
                                    transition: 'transform 0.3s ease'
                                  }}
                                />
                              )}
                            </div>

                            {isInnerItemExpanded('topic-list', conceptIndex, 'topic', index) && 
                             concept.sub_concepts && concept.sub_concepts.length > 0 && (
                              <div className="topic-list">
                                {concept.sub_concepts.map((subConcept, idx) => (
                                  <div
                                    key={idx}
                                    className="topic-list-progress-item"
                                    style={{
                                      padding: '8px',
                                      borderBottom: idx !== concept.sub_concepts.length - 1 ? '1px solid #eee' : 'none',
                                      fontSize: '12px',
                                      color: '#666',
                                      textAlign:'left'
                                    }}
                                  >
                                    {subConcept}
                                    {/* {String(subConcept)} */}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
  

            {/* =========================================================== */}
            {/* --------------------- Student List ------------------------*/}  
            {/* =========================================================== */}
            {activeInsight && activeInsight.items && activeInsight.items
              .filter(item => item.type === "student_list")
              .map((studentListItem, panelIdx) => (
                <div 
                  key={panelIdx}
                  className="multi-panel-container"
                >
                  <div
                    style={{
                      border: `1px solid ${studentListItem.children.hexcode}`,
                      borderRadius: '8px',
                      padding: '10px',
                      margin: '15px 0',
                      backgroundColor: hexToRgba(studentListItem.children.hexcode, 0.1),
                      cursor: 'pointer',
                      userSelect: 'none',
                    }}
                    onClick={() => toggleOuterItem('panel', panelIdx)}
                  >
                    <div style={{ fontWeight: '700', fontSize: '14px', color: '#4B4B4B', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ width: '80%', textAlign: 'left' }}>{studentListItem.title}</span>
                      <FiChevronDown style={{ 
                        transform: isOuterItemExpanded('panel', panelIdx) 
                          ? 'rotate(180deg)' 
                          : 'rotate(0deg)', 
                        transition: 'transform 0.3s ease' 
                      }} />
                    </div>

                    {isOuterItemExpanded('panel', panelIdx) && (
                      <div>
                        <table style={{ width: '100%', marginTop: '10px', borderCollapse: 'collapse' }}>
                          <tbody>
                            {getTableRows(studentListItem.children.student_names).map(([left, right], i) => (
                              <tr key={i} style={{ backgroundColor: i % 2 ? hexToRgba(studentListItem.children.hexcode, 0.2) : '#FFFFFF' }}>
                                <td 
                                  style={{ 
                                    border: `1px solid ${studentListItem.children.hexcode}`, 
                                    padding: '5px', 
                                    textAlign: 'center', 
                                    color: '#535353', 
                                    fontSize: '14px',
                                    width: right ? '50%' : '100%'
                                  }}
                                  colSpan={right ? 1 : 2}
                                >
                                  {left}
                                </td>
                                {right && (
                                  <td style={{ 
                                    border: `1px solid ${studentListItem.children.hexcode}`, 
                                    padding: '5px', 
                                    textAlign: 'center', 
                                    color: '#535353', 
                                    fontSize: '14px',
                                    width: '50%' 
                                  }}>
                                    {right}
                                  </td>
                                )}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              ))}


              {/* =========================================================== */}
              {/* --------------------- Accuracy List ------------------------*/}  
              {/* =========================================================== */}
              {activeInsight && activeInsight.items && activeInsight.items
                .filter(item => item.type === "accuracy_summary")
                .map((accuracyItem, idx) => (
                  <div key={idx} className="accuracy-item">
                    <div className="summary">
                      <p>
                        Total Question Attempted{" "}
                        <span className="highlight">
                          {accuracyItem.children?.total_questions_attempted || 0}
                        </span>
                      </p>
                      <p>
                        Overall Accuracy{" "}
                        <span className="highlight">
                          {accuracyItem.children?.overall_accuracy 
                            ? Math.floor(accuracyItem.children.overall_accuracy * 100) 
                            : 0}%
                        </span>
                      </p>
                    </div>

                    <div className="accuracy-container">
                      <div className="accuracy-box-blue">
                        <div className="accuracy-text">
                          <Image src={ReportBlurMan} alt='book' width={50} height={50} />
                          <span className="accuracy-text-span">
                            {Math.floor(accuracyItem.children.level_1_accuracy * 100)}%
                          </span>
                        </div>
                        <p className="accuracy-text-p">Remember & Understand (Basic)</p>
                      </div>
                      <div className="accuracy-box-orange">
                        <div className="accuracy-text">
                          <Image src={ReportRedMan} alt='book' width={50} height={50} />
                          <span className="accuracy-text-span">
                            {Math.floor(accuracyItem.children.level_2_accuracy * 100)}%
                          </span>
                        </div>
                        <p className="accuracy-text-p">Apply & Analyze (Advanced)</p>
                      </div>
                    </div>
                  </div>
                ))}
          </>
        )}
      </>
      )}


      </div>
    </Modal>
  );
};

export default ProficiencyPopupModal;