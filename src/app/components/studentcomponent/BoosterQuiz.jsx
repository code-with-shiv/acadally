
'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiArrowLeft } from 'react-icons/fi';
import { RxCross1 } from "react-icons/rx";
import VideoCamera from '../../../../public/images/studentimg/BoosterVideo.svg';
import HexagonCheck from '../../../../public/images/studentimg/HexagonCheck.svg';
import BoosterFlag from '../../../../public/images/studentimg/BoosterFlag.svg';
import BostPlant from '../../../../public/images/studentimg/BostPlant.svg';
import BostTree from '../../../../public/images/studentimg/BostTree.svg';
import BostArrow from '../../../../public/images/studentimg/BostArrow.svg';
import BoosterTree from '../../../../public/images/studentimg/BoosterTree.png';
import BoosterTreeApple from '../../../../public/images/studentimg/BoosterTreeApple.png';
import axiosInstance from '../../auth';
import { MathJax, MathJaxContext } from "better-react-mathjax";
import DOMPurify from "dompurify";
import ProgressTree from "../../../../public/images/studentimg/ProgressNewTree.svg";
import BoosterRaiseTicketIcon from "../../../../public/images/studentimg/BoosterRaiseTicketIcon.svg";
import opacitytree1 from "../../../../public/images/studentimg/opacitytree1.svg";
import opacitytree2 from "../../../../public/images/studentimg/opacitytree2.svg";
import opacitytree3 from "../../../../public/images/studentimg/opacitytree3.svg";
import { useRouter } from 'next/navigation';
import Paapopup from "../../../../public/images/studentimg/Paapopup.png";
import ProgressNewPlant from "../../../../public/images/studentimg/ProgressNewPlant.svg";
import ProgressFruitTree from "../../../../public/images/studentimg/ProgressFruitTree.svg";
import ProgressHalfPlant from "../../../../public/images/studentimg/ProgressHalfPlant.svg";
import LoaderPaa from "../../components/studentcomponent/LoaderPaa";
const BoosterQuiz = ({ homeId }) => {
  const router = useRouter();
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [showSubmitPopup, setShowSubmitPopup] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [testResponse, setTestResponse] = useState({}); // Store questionid: answer pair
  const [isLoader, setIsloader] = useState(false);
  const [paaData, setPaaData] = useState([]);
  const [progressPercentage, setProgressPercentage] = useState(0);
  const [progressLevel, setProgressLevel] = useState(0);
  const [showReportPopup, setShowReportPopup] = useState(false);
  const [isPopupOpenFeedback, setIsPopupOpenFeedback] = useState(false);
  const [showNextQuestion, setShowNextQuestion] = useState(false);
  useEffect(() => {
    const storedPaa = localStorage.getItem("paa");
    if (storedPaa) {
      try {
        const parsedPaa = JSON.parse(storedPaa);
        if (parsedPaa?.status == "Success") {

          setPaaData(parsedPaa);
          const progress = (parsedPaa?.data?.topic_bar?.topic_percentage / 100) * 100;

          setProgressPercentage(progress);
          setProgressLevel(parsedPaa?.data?.topic_bar?.label);
        }
      } catch (error) {
        console.error("Error parsing paa:", error);
      }
    }
  }, []); // ✅ Empty dependency array prevents continuous re-renders

  console.log("paaData", paaData);

  const questions = paaData?.data?.booster_module?.map(item => ({
    questionid: item.question_id, // Keep question_id as questionid
    question: item.question, // Retain HTML tags
    options: Object.values(item.options), // Convert options object to array
    is_latex:item.is_latex,
  }));

  console.log('questions', questions);


  // const questions = [
  //     {
  //         questionid: 1,
  //         question: "Which of the following groups of nutrients are called 'energy giving nutrients'?",
  //         options: ['Carbohydrates and proteins', 'Fats and proteins', 'Carbohydrates and fats', 'Proteins and vitamins']

  //     },
  //     {
  //         questionid: 2,
  //         question: "What is the capital of France?",
  //         options: ['London', 'Berlin', 'Paris', 'Madrid']

  //     }
  // ];

  const handleOptionSelect = (index) => {
    setSelectedOptionIndex(index);
    setTestResponse((prev) => ({
      ...prev,
      [questions[currentQuestionIndex]?.questionid]: index, // Storing 1-based index
    }));
  };
  const handleNextQuestion = () => {
    setSelectedOptionIndex(null);
    setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
  };

  const handleSubmitQuiz = async () => {
    console.log("Test Response:", testResponse);

    const finalData = {
      section_id: paaData?.data?.section_id,
      course_id: paaData?.data?.course_id,
      chapter_id: paaData?.data?.chapter_id,
      topic_id: paaData?.data?.topic_id,
      booster_key: paaData?.data?.booster_key,
      global_key: paaData?.data?.global_key,
      test_response: testResponse,
      lu_ids: paaData?.data?.lu_list,
      version: paaData?.data?.version
    };


    try {
      const response = await axiosInstance.post("/test_generator/submit_booster", finalData);
      console.log("Response: Submission", response.data);
      // alert("Submission successful!");
      if (response.data.status == 'Success') {

        // alert("Submission successful!");
        if (response.data.data.topic_before == 0 && response.data.data.topic_after == 1) {
          setShowSubmitPopup(false);
          if (response.data.data.submit == true) {

            setShowNextQuestion(true);
          } else {
            setShowNextQuestion(false);
          }
          setIsPopupOpenFeedback(true);

        } else if (response.data.data.topic_before == 1 && response.data.data.topic_after == 2) {
          router.push(`/student/advancepaa?id=1&home=${homeId}`);
        } else if (response.data.data.topic_before == 0 && response.data.data.topic_after == 2) {
          router.push(`/student/advancepaa?id=2&home=${homeId}`);
        } else if ((response.data.data.topic_before == 2 && response.data.data.topic_after == 3) || response.data.data.topic_after == 3) {
          router.push(`/student/advancepaa?id=3&home=${homeId}`);
        } else if (response.data.data.submit == true) {
          router.push(`/student/boosterreview?booster_key=${paaData?.data?.booster_key}&chapterid=${paaData?.data?.chapter_id}&sectionid=${paaData?.data?.section_id}&courseid=${paaData?.data?.course_id}&topicid=${paaData?.data?.topic_id}&version=${paaData?.data?.version}&home=${homeId}&only_topic=1`);
        } else if (response.data.data.submit == false) {
          setShowSubmitPopup(false);
          setCurrentQuestionIndex(0);
          setSelectedOptionIndex(null);
          setTestResponse({});

          // Reset the questions from booster_module
          if (paaData?.data?.booster_module) {
            setPaaData(prev => ({
              ...prev,
              data: {
                ...prev.data,
                booster_module: response.data.data.booster_module, // Keep the booster questions
              }
            }));
          }

          // Update local storage to refresh the quiz state
          localStorage.setItem("paa", JSON.stringify(paaData));
        }


      }
    } catch (error) {
      console.error("Error submitting:", error.response?.data || error.message);
      // alert("Failed to submit booster.");
    } finally {
      // setLoading(false);
    }

    console.log('finalData', finalData);
    // alert('Quiz submitted! Check console for responses.');
  };

  // useEffect(() => {
  //   if (window.MathJax) {
  //     window.MathJax.typesetPromise().catch((err) =>
  //       console.error("MathJax typesetting failed:", err)
  //     );
  //   }
  // }, [currentQuestionIndex]);

  useEffect(() => {
    // When using better-react-mathjax, typesetting is handled by the MathJaxContext
    // We only need to manually trigger typesetting in special cases
    const timer = setTimeout(() => {
      if (window.MathJax && typeof window.MathJax.typesetPromise === 'function') {
        window.MathJax.typesetPromise()
          .catch((err) => console.error("MathJax typesetting failed:", err));
      }
    }, 100); // Small delay to ensure content is rendered
    return () => clearTimeout(timer);
  }, [currentQuestionIndex]);
  
  const handleContinue = () => {
    setIsPopupOpenFeedback(false);
    if (showNextQuestion == true) {
      router.push(`/student/boosterreview?booster_key=${paaData?.data?.booster_key}&chapterid=${paaData?.data?.chapter_id}&sectionid=${paaData?.data?.section_id}&courseid=${paaData?.data?.course_id}&topicid=${paaData?.data?.topic_id}&version=${paaData?.data?.version}&home=${homeId}`
      );
    } else {

      setCurrentQuestionIndex(0);
      setSelectedOptionIndex(null);
      setTestResponse({});

      // Reset the questions from booster_module
      if (paaData?.data?.booster_module) {
        setPaaData(prev => ({
          ...prev,
          data: {
            ...prev.data,
            booster_module: response.data.data.booster_module, // Keep the booster questions
          }
        }));
      }
      // Update local storage to refresh the quiz state
      localStorage.setItem("paa", JSON.stringify(paaData));
    }

  }

  const handleQuitReview = () => {
    setIsloader(true);
    // console.log('params',params);
    if (homeId == 1) {
      router.push(`/student?chapterId=${paaData?.data?.topic_id}0&courseId=${paaData?.data?.course_id}&home=${homeId}`);
    } else if (homeId == 2) {
      router.push(`/student/progresschapter?chapterid=${paaData?.data?.chapter_id}&courseid=${paaData?.data?.course_id}&home=${homeId}`);
    } else {
      router.push(`/student?home=${homeId}`);
    }
    setIsloader(false);
  }
  console.log('home', homeId);

 
  
  // Hook for MathJax re-rendering
      // useEffect(() => {
      //   if (window.MathJax) {
      //     window.MathJax.typesetPromise().catch((err) =>
      //       console.error("MathJax typesetting failed:", err)
      //     );
      //   }
      // }, [currentQuestionIndex]);
  
  
      // const processMathJaxContent = (inputString) => {
      //   if (!inputString) return [];
      //   const cleanedInput = inputString
      //     .replace("\\begin{aligned}", "")
      //     .replace("\\end{aligned}", "")
      //     .replaceAll("&", "")
      //     .trim();
      //   return cleanedInput.split("\\\\").map((line) => `\\(${line.trim()}\\)`);
      // };
    
      // const processMathJaxContent = (inputString) => {
      //   if (!inputString) return [];
      
      //   const cleanedInput = inputString
      //     .replace("\\begin{aligned}", "")
      //     .replace("\\end{aligned}", "")
      //     .replaceAll("&", "")
      //     .trim();
      
      //   return [`\\(${cleanedInput}\\)`]; // Returning an array with a single formatted string
      // };
      // const mathJaxConfig = {
      //   tex: {
      //     inlineMath: [["$", "$"], ["\\(", "\\)"]],
      //   },
      //   startup: {
      //     typeset: true,
      //   },
      // };

      const mathJaxConfig = {
        tex: {
          inlineMath: [["$", "$"], ["\\(", "\\)"]],
          displayMath: [["$$", "$$"], ["\\[", "\\]"]],
          processEscapes: true
        },
        startup: {
          typeset: true
        },
        options: {
          enableMenu: false,  // Disable the right-click menu
          renderActions: {
            addMenu: [], // Disable the menu
          }
        }
      };

  // const processMathJaxContent = (inputStrings) => {
  //   if (!inputStrings) return [];
  
  //   const cleanedInput = inputStrings
  //     .replace("\\begin{aligned}", "")
  //     .replace("\\end{aligned}", "")
  //     .replaceAll("&", "")
  //     .trim(); // Remove spaces;
  
  //   // Split by line breaks (\\)
  //   return cleanedInput.split("\\\\").map((line) => `\\(${line}\\)`);
  // };


  return (
    <MathJaxContext config={mathJaxConfig}>
    <div className="booster-container">

      <div className="dfjs">
        <div className="progressheader">

          <span onClick={() => setShowSubmitPopup(true)} style={{ display: 'flex' }}>
            <FiArrowLeft className="booster-backicon" />
          </span>

          <h2>Booster</h2>
        </div>

        {/* <span className='boosterReport' onClick={() => setShowReportPopup(true)}>
                    <Image src={BoosterFlag} alt="Booster Flag" width={20} height={20} />
                    Report
                </span> */}
      </div>



      <div className="progressCard">
        <div style={{ width: "100%", padding: "10px 10px 5px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "5px",
              width: "100%",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span className="chapterTitle" style={{ color: "#8AB424" }}>
                {paaData?.data?.topic_name}
              </span>
              {/* <span>
                <Image
                  src={BoosterRaiseTicketIcon}
                  alt="plant"
                  width={25}
                  height={25}
                />
              </span> */}
            </div>
          </div>
        </div>
        <div style={{ position: "relative", top: "-4px" }}>
          <div
            className="plant-container"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flex: 1,
              top: "20px",
            }}
          >

            <Image src={ProgressNewPlant} alt="plant" width={35} height={35} />
            {/* opacitytree1 */}
            <Image src={progressLevel >= 1 ? ProgressHalfPlant : opacitytree1} alt="plant" width={35} height={35} />
            <Image src={progressLevel >= 2 ? ProgressTree : opacitytree3} alt="plant" width={35} height={35} />
            <Image src={progressLevel >= 3 ? ProgressFruitTree : opacitytree2} alt="plant" width={35} height={35} />
          </div>
          <div className="progress-flowerbar-background">
            <div
              className="progress-flowerbar-fill"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>
      </div>


      {questions && (
        <div className="question-section">

          <div className="question-box">


          <>
{questions[currentQuestionIndex]?.question.map((qItem, index) => (
  // <div key={index}>
  <React.Fragment key={index}>
    {qItem.type == "text" ? (
      questions[currentQuestionIndex].is_latex ? (

        <div 
            style={{
              maxWidth: "100%",
              overflow: "hidden",
              whiteSpace: "normal",
              wordBreak: "break-word",
              display: "block",
              lineHeight: "1.5",
              padding: "5px",
              textAlign: "left",
            }}
          >
   {/* {processMathJaxContent(qItem.content).map((formattedLine, index) => ( */}
    <div className="boosterQuestion" key={index} style={{ marginBottom: "5px" }}>
      <MathJax dangerouslySetInnerHTML={{ __html: qItem.content }}></MathJax>
    </div>
  {/* ))} */}
        </div>
      ) : (
        <p className="boosterQuestion"
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(qItem.content),
          }}
        ></p>
      )
    ) : qItem.type == "image" && qItem.content ? (
      <Image
        src={qItem.content}
        width={200}
        height={200}
        alt="Question Image"
      />
    ) : null}
    </React.Fragment>
  /* </div> */
))}
</>

            {/* <p className="boosterQuestion" dangerouslySetInnerHTML={{ __html: questions[currentQuestionIndex]?.question }}></p> */}

            <div className="options">
              {questions[currentQuestionIndex]?.options?.map((option, index) => (
                <div
                  key={index}
                  className={`option-card ${selectedOptionIndex === index ? 'selected' : ''}`}
                  onClick={() => handleOptionSelect(index)}
                >
                  <span className="option-label-box">{String.fromCharCode(65 + index)}</span>

                <>
                              
                              
                                                  {option.map((optionchild, optIndex) => (
                                      <div key={optIndex} className="option-text">
                                        {/* {optionchild.type === "text" ? (
                                          processMathJaxContent(optionchild.content).map((formattedLine, lineIndex) => (
                                            <div key={lineIndex} style={{ marginBottom: "5px" }}>
                                              <MathJax>{formattedLine}</MathJax>
                                            </div>
                                          ))
                                        ) : optionchild.type === "image" && optionchild.content ? (
                                          <Image
                                            src={optionchild.content}
                                            width={200}
                                            height={200}
                                            alt="Option Image"
                                          />
                                        ) : null} */}
                                        {optionchild.type === "text" ? (
                                                questions[currentQuestionIndex].is_latex ? (
                                                  // processMathJaxContent(optionchild.content).map(
                                                  //   (formattedLine, lineIndex) => (
                                                      <div key={optIndex} style={{ marginBottom: "5px" }}>
                                                        {/* <MathJax>{formattedLine}</MathJax> */}
                                                        <MathJax dangerouslySetInnerHTML={{ __html: optionchild.content }}></MathJax>
                                                      </div>
                                                  //   )
                                                  // )
                                                ) : (
                                                  <span className="option-text"
                                                    dangerouslySetInnerHTML={{
                                                      __html: DOMPurify.sanitize(optionchild.content),
                                                    }}
                                                  ></span>
                                                )
                                              ) : optionchild.type === "image" && optionchild.content ? (
                                                <Image
                                                  src={optionchild.content}
                                                  width={200}
                                                  height={200}
                                                  alt="Option Image"
                                                />
                                              ) : null}
                                      </div>
                                    ))}
                              </>
                  {/* <span className="option-text" dangerouslySetInnerHTML={{ __html: option }}></span> */}


                </div>
              ))}
            </div>
          </div>

          <div className="button-section" style={{ marginTop: "40px" }}>
            {/* {currentQuestionIndex < questions?.length - 1 ? ( */}
            <div>

            </div>
            <button
              className="btn-rgt"
              onClick={() =>
                currentQuestionIndex < questions?.length - 1
                  ? handleNextQuestion()
                  : handleSubmitQuiz()
              }
              disabled={selectedOptionIndex === null}
              style={{ opacity: selectedOptionIndex === null ? '40%' : '100%' }}
            >
              Next
            </button>

            {/* ) : (
                        <button className="btn-rgt" onClick={() => setShowSubmitPopup(true)} disabled={Object.keys(testResponse).length !== questions?.length}
                        style={{ opacity: selectedOptionIndex === null ? '40%' : '100%' }}>
                            Submit
                        </button>
                    )} */}
          </div>
        </div>
      )}
      {showSubmitPopup && (
        <div className="popup-overlay">
          <div className="quiz-popup-box">
            <h3>Quit Quiz?</h3>
            <p>Are you sure you want to quit?</p>
            <p>Your quiz progress won’t be saved.</p>
            <div className="quiz-popup-btn" style={{ gap: '15px' }}>
              <button className="btn-lft" style={{ width: '170px' }} onClick={() => setShowSubmitPopup(false)}
              >Cancel</button>
              <button className="btn-rgt" style={{ width: '170px' }} onClick={handleQuitReview}>Yes</button>
            </div>
          </div>
        </div>
      )}

      {showReportPopup && (
        <div className="popup-overlay">
          <div className="quiz-popup-box" style={{ minWidth: '500px' }}>
            <h3 style={{ width: '60%', margin: '0 auto' }}>What is the issue in this question?</h3>
            <p style={{ fontSize: '18', fontWeight: '700', textAlign: 'left', marginTop: '20px' }} >Select Issue Type</p>
            <div className="report-issue-options boosterCheckbox">
              <label ><input type="checkbox" /> This question seems incorrect</label>
              <label><input type="checkbox" /> This question is unclear</label>
              <label><input type="checkbox" /> There is no correct option</label>
              <label><input type="checkbox" /> I can not see the image</label>
              <label><input type="checkbox" /> There is a mistake in the image</label>
              <label><input type="checkbox" /> There is some tech issue</label>
            </div>
            <div style={{ marginTop: '10px', textAlign: 'left' }}>
              <p>Describe the issue:</p>
              <textarea placeholder="Type here" rows="4" className="booster-report-textarea"></textarea>
            </div>
            <div className="quiz-popup-btn" style={{ gap: '15px' }}>
              <button onClick={() => setShowReportPopup(false)} className="btn-lft" style={{ width: '100%' }}>Cancel</button>
              <button onClick={() => setShowReportPopup(false)} className="btn-rgt" style={{ width: '100%' }}>Submit Issue</button>
            </div>
          </div>
        </div>
      )}


      {isPopupOpenFeedback && (
        <div className="popup-overlay">
          <div className="quiz-popup-box">
            <h3 style={{ color: '#3EA8FF' }}>Yay!</h3>
            <p>You have become developing in this topic.</p>
            <div className="button-icon" style={{ marginTop: '30px' }}>
              <Image
                src={Paapopup}
                alt="Boost Icon"
                width={200}
                height={80}
              />
            </div>
            <div className="quiz-popup-btn">
              <button className="btn-rgt" style={{ width: '100%' }} onClick={handleContinue}>Continue</button>
            </div>
          </div>
        </div>
      )}



      {/* {showSubmitPopup && (
                <div className="popup-overlay">
                    <div className="quiz-popup-box">
                        <h3>Quit Quiz??</h3>
                        <p>Are you sure you want to quit?
                        Your quiz progress won’t be saved.</p>
                        <div className="quiz-popup-btn" style={{ gap: '15px' }}>
                            <button  className="btn-lft" style={{ width: '170px' }} onClick={() => setShowSubmitPopup(false)}
                            >Cancel</button>
                            <button  className="btn-rgt" style={{ width: '170px' }} onClick={handleQuitReview}>Yes</button>
                        </div>
                    </div>
                </div>
            )} */}

      {isLoader ? <LoaderPaa /> : ""}
    </div>
    </MathJaxContext>
  );
};

export default BoosterQuiz;
