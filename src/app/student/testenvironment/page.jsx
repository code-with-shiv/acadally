'use client';
import '../../../../public/style/student.css';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { RxCross1 } from "react-icons/rx";
import { FiFlag } from "react-icons/fi";
import QuizIcon from '../../../../public/images/studentimg/Quiz.svg';

import QuizCoin from '../../../../public/images/studentimg/quizcoin.svg';
import Coin from '../../../../public/images/studentimg/Coin.svg';
import Accuracy from '../../../../public/images/studentimg/Accuracy.svg';
import Time from '../../../../public/images/studentimg/Time.svg';
import Correct from '../../../../public/images/studentimg/Correct.svg';

import { useRouter, useSearchParams } from 'next/navigation';
import axiosInstance from '../../auth';
import Loader from '../../components/studentcomponent/Loader';
// Component for rendering the question and handling quiz logic

const Quiz = () => {
    const searchParams = useSearchParams();
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
    const [showSubmitPopup, setShowSubmitPopup] = useState(false);
    const [showSavePopup, setSavePopup] = useState(false);
    const [showResultPopup, setShowResultPopup] = useState(false);
    const [responses, setResponses] = useState([]);
    const[questions, setQuestion] = useState([]);
    const [chapterId, setChapterId] = useState(0);
    const [courseId, setCourseId] = useState(0);
    const [sectionId, setSectionId] = useState(0);
    const [topicId, setTopicId] = useState(0);
    const [schoolId, setSchoolId] = useState(0);
    const [popupType, setPopupType] = useState('');

    const [popupCoin, setPopupCoin] = useState('');

    const [popupAccuracy, setPopupAccuracy] = useState(0);
    const [popupTotal, setPopupTotal] = useState(0);
    const [popupCorrect, setPopupCorrect] = useState(0);

    // total_time
    const [popupTime, setPopupTime] = useState(0);
    const [quizKey, setQuizKey] = useState(0);
    const [questionStartTime, setQuestionStartTime] = useState(Date.now());
    console.log('questionStartTimequestionStartTime',questionStartTime);
    const [testData, setTestData] = useState(null);
    const [error, setError] = useState(null);

    const [coinValue, setCoinValue] = useState(0);
    const [targetCoins, setTargetCoins] = useState(0);
    const [responsesCheck, setResponsesCheck] = useState(false);
    const [isLoader, setIsLoader] = useState(false);
    const [popupTitle, setTitle] = useState('');
    const [quizTitle, setQuizTitle] = useState('');

    const studentbaseUrl = process.env.NEXT_PUBLIC_STUDENT_API_URL;
    const chapterIdparam = searchParams.get('chapterId');
    const courseIdparam = searchParams.get('courseId');
    const sectionIdparam = searchParams.get('sectionId');
    const topicIdparam = searchParams.get('topicId');
    const popupTypeparam = searchParams.get('popupType');
    const schoolIdparam = searchParams.get('schoolId');
    const router = useRouter();
    // console.log(schoolNameParam);
    // localStorage.removeItem("quizResponses");
      useEffect(() => {
        // Set state based on query parameters
        (schoolIdparam)? setSchoolId(schoolIdparam):0;
        (chapterIdparam)? setChapterId(chapterIdparam):0;
        (courseIdparam)? setCourseId(courseIdparam):0;
        (sectionIdparam)? setSectionId(sectionIdparam):0;
        (topicIdparam)? setTopicId(topicIdparam):0;
        (popupTypeparam)? setPopupType(popupTypeparam):'';
      }, [chapterIdparam,courseIdparam,sectionIdparam,topicIdparam,popupTypeparam,schoolIdparam]); // Depend on these parameters
      
    //   console.log('sectionIdparam',schoolIdparam);
    //   console.log('sectionIdparam',topicIdparam);
    //   console.log('sectionIdparam',sectionIdparam);
      useEffect(() => {
        let userid = localStorage.getItem('user_id');
        if(topicId > 0){
        let key = `${userid}_${schoolId}_${chapterId}_${topicId}_${popupType}`;
        setQuizKey(key);
        }else{
        let key = `${userid}_${schoolId}_${chapterId}_${topicId}_${popupType}`;
        setQuizKey(key);
        }
      },[schoolId,topicId,chapterId])
    if (typeof window !== "undefined") {
        const point = localStorage.getItem('reward_awarded');
        console.log('point',point);
    }

    // localStorage.removeItem(`quizResponses_${quizKey}`);
      useEffect(() => {
        console.log('responseresponse');
        const fetchData = async () => {
            const apiParams = {
                test_type: popupType == "Quest" ? "PE" : popupType == "Milestone" ? "CLT" : popupType == "Readiness" ? "CRQ" : '',
                chapter_id: parseInt(chapterId,10),
                section_id: parseInt(sectionId,10),
                course_id: parseInt(courseId,10),
                school_id: parseInt(schoolId,10),
                topic_id: parseInt(topicId,10),
              };

          console.log('apiParams', apiParams);

          try {
            const response = await axiosInstance.get(
              `studentapis/gen_or_get_save_data`,
              { params: apiParams } // Pass the variable here
            );

            console.log('get_student_report_data', response.data.data);
            console.log('get_student_report_data1', response.data.data.record);
            // if(testData){
                setQuizTitle(response.data.data.name);
                const convertQuestions = (data) => {

                    return data.data.record.map(question => {
                        const { question_id, qdata,option,time_taken } = question;
                        const { question: questionText, options } = qdata;
                        // Extract the options from the object and clean the HTML tags
                        const optionsArray = Object.values(options).map(option => option.replace(/<[^>]+>/g, '').trim());
                        return {
                            questionId: question_id.toString(),
                            selectedOption: option,
                            timeTaken: time_taken,
                            question: questionText.replace(/<[^>]+>/g, '').trim(),
                            options: optionsArray,
                            answer: optionsArray[0] // Assume the first option is the correct answer, modify based on your logic
                        };
                    });

                };

                const questionsdata = convertQuestions(response.data);

                const extractedData = questionsdata.map(({ questionId, selectedOption, timeTaken }) => ({
                    questionId,
                    selectedOption,
                    timeTaken,
                  }));

                  const storedResponses = localStorage.getItem(`quizResponses_${quizKey}`);
                  if(!storedResponses || storedResponses.length < 1) {
                  localStorage.setItem(`quizResponses_${quizKey}`, JSON.stringify(extractedData));

                  console.log('extractedDataextractedData',extractedData);
                  }
                console.log('questionsdata1', questionsdata);
            // }
            setQuestion(questionsdata);
            setTestData(response.data); // Update the state with the fetched data
          } catch (err) {
            console.error("Error fetching test data:", err);
            setError(err.message); // Capture error message
          }
        };
        if(schoolId > 0 && courseId > 0) {
        fetchData();
        }
      }, [schoolId,chapterId,sectionId,courseId,schoolId,topicId,popupType,quizKey]); // Empty dependency array ensures the effect runs only once

    // Handle next question
    const handleNextQuestion = () => {
        
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
            setSelectedOptionIndex(null);
        } else {
//             const hasNegativeSelection = data.some(item => item.selectedOption < 0);

// console.log(hasNegativeSelection);  



const finalData = JSON.parse(localStorage.getItem(`quizResponses_${quizKey}`));
console.log('finalData', finalData);

// Ensure finalData is an array before calling .some()
if (Array.isArray(finalData)) {
    const hasNegativeSelection = finalData.some(item => item.selectedOption < 0);
    console.log('hasNegativeSelection',hasNegativeSelection);
    setResponsesCheck(hasNegativeSelection);
} else {
    console.error('finalData is not an array');
}

//    const finalData = localStorage.getItem(`quizResponses_${quizKey}`);
//     console.log('finalData',finalData);
//     const hasNegativeSelection = finalData.some(item => item.selectedOption < 0);

//     console.log(hasNegativeSelection);  
    
//         setResponsesCheck(hasNegativeSelection);

            setShowSubmitPopup(true);
        }
    };

    // Handle previous question
    const handlePreviousQuestion = () => {
        console.log('currentQuestionIndex',currentQuestionIndex);
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(currentQuestionIndex - 1);
            setSelectedOptionIndex(null);
        }
    };

    // Handle submit confirmation
    const handleContinue = () => {
        setIsLoader(true);
        setShowSubmitPopup(false);
        setShowResultPopup(false);

        // school_id=80&section_id={sectionId}&course_id=59&test_type=PE&chapter_id=319&topic_id=1106
         router.push(`/student/feedback?school_id=${schoolId}&section_id=${sectionId}&course_id=${courseId}&test_type=${popupType}&chapter_id=${chapterId}&topic_id=${topicId}`);
    };

    // setShowResultPopup handleContinue

    const handleSaveQuiz = async (value) => {
        setIsLoader(true);
        let quiz_type = popupType == "Quest" ? "PE" : popupType == "Milestone" ? "CLT" : popupType == "Readiness" ? "CRQ" : '';
             let chapter_id = parseInt(chapterId,10);
             let section_id = parseInt(sectionId,10);
             let course_id = parseInt(courseId,10);
             let school_id =parseInt(schoolId,10);
             let topic_id =parseInt(topicId,10);

             let quizpoint = 0;
             if (typeof window !== "undefined") {
                quizpoint = localStorage.getItem('reward_awarded');
                console.log('point',quizpoint);
            }

            console.log(chapter_id);
            console.log(section_id);
            console.log(course_id);
            console.log(school_id);
            console.log(topic_id);
            console.log(quiz_type);
            console.log(quizKey);
            const storedResponsessubmit = localStorage.getItem(`quizResponses_${quizKey}`);
            let submitparsedResponses= [];
            let submitquizres= [];
            if (storedResponsessubmit) {
                 submitparsedResponses = JSON.parse(storedResponsessubmit);
                console.log('submitparsedResponses', JSON.stringify(submitparsedResponses));
                 submitquizres = submitparsedResponses.map(({ questionId, selectedOption, timeTaken }) => ({
                    question_id: Number(questionId),
                    option: selectedOption,
                    time_taken: timeTaken,
                  }));
            }

            const payload = {
                school_id: school_id,
                section_id: section_id,
                course_id: course_id,
                chapter_id: chapter_id,
                topic_id: topic_id,
                reward_point: Number(quizpoint),
                sequence: "",
                submit_flag: value,
                test: {
                  quiz_type: quiz_type,
                  responses: submitquizres,
                },
              };

            console.log('payload',payload);

            try {
                const response = await axiosInstance.post(
                    'studentapis/submit_test',
                    payload,
                    {
                        headers: {
                            'Content-Type': 'application/json',
                        },
                    }
                );
                console.log('API Response:', response.data);

                if(value){

                    // if(response.status == 'Success'){

                    // localStorage.setItem('quizfeedback',response);
                    localStorage.setItem('quizfeedback', JSON.stringify(response.data));


                    console.log('test11');
                    setTitle(response.data.data.title);
                    setPopupCoin(response.data.data.coins);

                    let accuracy_num = (response.data.data.accuracy * 100)
                    // parseFloat(number.toFixed(2));

                    let accuracy_nums = parseFloat(accuracy_num.toFixed(2));
                    console.log('accuracy_nums',accuracy_nums);
                    setPopupAccuracy(accuracy_nums);
                    setPopupTotal(response.data.data.total);
                    setPopupCorrect(response.data.data.correct);
                    setPopupTime(response.data.data.total_time);
                    setShowResultPopup(true);
                    setIsLoader(false);
                    setCoinValue(response.data.data.balance.total_coins);
                    setTargetCoins(response.data.data.balance.total_coins + response.data.data.coins);

                    console.log(response.data.data.title);
                    console.log(response.data.data.coins);
                    console.log(response.data.data.accuracy * 100);
                    console.log(response.data.data.total);
                    console.log(response.data.data.correct);
                    console.log(response.data.data.total_time);
                // }
                }else{
                    setShowResultPopup(false);
                    // rewardAwarded
                    setIsLoader(true);
                    // router.back();

                    router.push(`/student?courseId=${course_id}&chapterId=${chapter_id}`);

                }

            } catch (error) {
                // console.error('Error submitting quiz:', error);
                if (error.response && error.response.status === 409) {
                    console.log('Handled 409 error as successful response');
                    // Treat 409 as 200, proceed with the success logic
                    if (value) {
                        setShowResultPopup(true);
                    } else {
                        setShowResultPopup(false);
                    }
                } else {
                    // Handle other errors (network issues, server errors, etc.)
                    console.error('Error submitting quiz:', error);
                }
            }
            // setShowSubmitPopup(false);
            // setShowResultPopup(true);
    };

        useEffect(() => {
            // Get responses from localStorage
            // localStorage.removeItem('quizResponses');
            const storedResponses = localStorage.getItem(`quizResponses_${quizKey}`);
            if (storedResponses) {
                const parsedResponses = JSON.parse(storedResponses);
                setResponses(parsedResponses);
                console.log('parsedResponses', JSON.stringify(parsedResponses));
                console.log('questions', questions);

                for (let i = questions.length - 1; i >= 0; i--) {
                    const { questionId } = questions[i]; // Current question's questionId

                    // Find the corresponding response in parsedResponses
                    const matchingResponse = parsedResponses.find((response) => response.questionId == questionId);
                    if (matchingResponse && matchingResponse.timeTaken > 0) {
                        // selectedOption
                    const questionIndex = questions.findIndex((question) => question.questionId === questionId);

                    if (matchingResponse) {
                      console.log(`Found matching questionId: ${questionId}`);
                      console.log('Question Details:', questions[i]);
                      console.log('Question questionIndex:', questionIndex); 
                      console.log('Matching Response:', matchingResponse);
                      setCurrentQuestionIndex(questionIndex);
                      break; // Stop after finding the first match (from the end)
                    }
            
                }
                  }
            }
        }, [quizKey,questions]);

        const handleCheckBox = (index, clickRes = '') => {

            console.log('Check');
            const endTime = Date.now(); // Record the time when leaving the current question

            // const timeTaken = Math.floor((endTime - questionStartTime) / 1000,1);

            const timeTaken = Math.max(Math.floor((endTime - questionStartTime) / 1000), 1);

            console.log('questionStartTime',questionStartTime);
            console.log('endTime',endTime);
            console.log('timeTakentimeTaken',timeTaken);

            const questionId = questions[currentQuestionIndex].questionId;
            setQuestionStartTime(Date.now());
            setResponses((prevResponses) => {
                const updatedResponses = [...prevResponses];
                console.log(`Responses: `,updatedResponses);
                const existingResponseIndex = updatedResponses.findIndex(
                    (response) => response.questionId === questionId
                );

                console.log('ResponsesexistingResponseIndex',existingResponseIndex);
                console.log('indexindexindex',index);

                if (existingResponseIndex >= 0) {
                    // Update the existing response
                    // if (!(updatedResponses[existingResponseIndex].selectedOption > -1 && clickRes === 'skip')) {

                    if (! (clickRes == 'skip')) {
                        console.log('check1',index);
                        console.log('check1',updatedResponses[existingResponseIndex].selectedOption);
                        // if(updatedResponses[existingResponseIndex].selectedOption == index && index > -1){
                        //     index = -1;
                        // }
                        updatedResponses[existingResponseIndex].selectedOption = index;
                    // }else{
                    //     // if ()
                    //     console.log('check2',index);
                    //     // updatedResponses[existingResponseIndex].selectedOption = index;
                    }
                    console.log('newtime',updatedResponses[existingResponseIndex].timeTaken);
                    console.log('newtime1',timeTaken);
                    updatedResponses[existingResponseIndex].timeTaken = (updatedResponses[existingResponseIndex].timeTaken || 0) + timeTaken;
                } else {
                    // Add a new response
                    updatedResponses.push({ questionId, selectedOption: index,timeTaken });
                }

                // Persist updated responses to localStorage
                console.log('Persisted Responses:', JSON.stringify(updatedResponses));
                localStorage.setItem(`quizResponses_${quizKey}`, JSON.stringify(updatedResponses));
                setQuestionStartTime(Date.now());
                return updatedResponses;
            });
        };

    console.log('response');
    console.log('key',quizKey);

    // localStorage.removeItem(`quizResponses`);

useEffect(() => {
    let interval;

    // Increment coins one by one until targetCoins
    if (coinValue < targetCoins) {
        interval = setInterval(() => {
            setCoinValue((prevValue) => {
                if (prevValue < targetCoins) {
                    return prevValue + 1; // Increment by 1
                } else {
                    clearInterval(interval); // Stop the interval when the target is reached
                    return prevValue;
                }
            });
        }, 50); // Adjust speed by changing the interval duration
    }

    return () => clearInterval(interval); // Clean up the interval
}, [coinValue, targetCoins]); // Dependency ensures it reacts to changes in `coinValue` or `targetCoins`

if (questions < 1) {
  return <Loader />;
}

// localStorage.removeItem("quizResponses");

console.log("hhhhhresponsesCheck",responsesCheck);

    return (
        console.log('response2222',responses),
        <div className="quiz-container">

            <div className="progress-head">
                <div className='progress-head-icon'>
                    <Image src={QuizIcon} alt="Readiness" className="progress-show" />
                </div>
                <div className="progress-details" style={{ alignItems: 'center' }}>
                    <div className="progress-info">
                        <span>{popupType}</span>
                        <p>{quizTitle}</p>
                    </div>
                    <div className="chapter-info">
                    <button
                    onClick={() => setSavePopup(true)} // Pass a function to set the state
                    className="quit-btn"
                    >
                    <RxCross1 /> Quit
                    </button>

                    </div>
                </div>
            </div>

            <div className="question-section">

                <div className="question-section-header">

                    <div className="question-navigation">
                        {questions.map((_, index) => (
                            <button
                                key={index}
                                className={`${index == currentQuestionIndex ? 'active' : ''} ${
                                    // console.log('responses11',responses.some(item => item.questionId == questions[index].questionId)),
                                    // console.log('responses22',questions[index].questionId),
                                    // console.log(),
                                    responses.some(item => item.questionId == questions[index].questionId  && item.timeTaken > 0)
                                        ? ` ${responses.some(item => item.questionId == questions[index].questionId && item.selectedOption > -1) ? 'orange' : 'light-orange'}`
                                        : 'nav-btn' }`}

                                // className={`nav-btn ${index === currentQuestionIndex ? 'active' : ''} ${responses.some(item => item.questionId === questions[index].questionId && item.selectedOption > -1) ? 'orange' : 'light-orange'}`}

                                // onClick={() => setCurrentQuestionIndex(index)}
                                onClick={() => {setCurrentQuestionIndex(index);
                                    handleCheckBox(-1,'skip');
                                }}
                                disabled={`${responses.some(item => item.questionId == questions[index].questionId && item.timeTaken < 1) ? true : ''}`}
                            >
                                {index + 1}
                            </button>
                        ))}
                    </div>

                    {/* // disabled={!responses.some(item => item.questionId === questions[index].questionId)} */}

                    <div className="question-section-report">
                        {/* <span><FiFlag /> Report</span> */}
                    </div>

                </div>

                <div className="question-box">
                    <p className="question">{questions[currentQuestionIndex].question}</p>
                    <div className="options">
                        {questions[currentQuestionIndex].options.map((option, index) => (
                            <div key={index}
                                // className={`option-card ${selectedOptionIndex == index ? 'selected' : ''}`}
                                // onClick={() => setSelectedOptionIndex(index)}
                                className={`option-card ${responses.find(response => response.questionId === questions[currentQuestionIndex].questionId)?.selectedOption === index ? 'selected' : ''}`}
                                
                                onClick={() => {
                                    setSelectedOptionIndex((prevIndex) => {
                                      // Log the previous index for debugging
                                      console.log("Previous Index:", prevIndex);
                                      console.log("index Index:", index);
                                        let value = -1;
                                      // Perform any logic with the previous value before updating
                                      console.log('prevIndex',prevIndex);
                                      console.log('index',index);
                                      console.log('value111111');

                                     
                                    
                                    // if (currentResponse) {
                                    //     console.log('Selected Option:', currentResponse.selectedOption);
                                    // } else {
                                    //     console.log('No matching response found for questionId:', questions[currentQuestionIndex].questionId);
                                    // }
                                    
                                    const currentResponse = responses.find(
                                        (response) => response.questionId === questions[currentQuestionIndex].questionId
                                    );

                                    if (prevIndex == null || prevIndex == undefined) {
                                        
                                        // const currentResponse = responses.find(
                                        //     (response) => response.questionId === questions[currentQuestionIndex].questionId
                                        // );

                                        if (currentResponse) {
                                            console.log('Selected Option:', currentResponse.selectedOption);
                                            if(currentResponse.selectedOption == index && currentResponse.selectedOption > -1){
                                                value = -1;
                                            }else{
                                                value = index;
                                            }
                                        } else {
                                            console.log('No matching response found for questionId:', questions[currentQuestionIndex].questionId);
                                        }
                                        console.log("This is the first time setting the index");
                                        // value = index; // Set the first value
                                    } else if (currentResponse.selectedOption !== index ) {
                                        console.log('prevIndexaaaa',prevIndex);
                                        console.log('indexaaaa',index);
                                        value = index;
                                        console.log(`Index changed from ${prevIndex} to ${index}`);
                                      }else{
                                        console.log('Same index selected again');
                                        
                                      }

                                      

                                      console.log(`Value: ${value}`);
                                      // Return the new index
                                      handleCheckBox(value);
                                      return value;
                                    });
                                    // handleCheckBox(index);
                                  }}
                            >
                                    <span className="option-label-box">{String.fromCharCode(65 + index)}</span>
                                <span className="option-text">{option}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="button-section">
                    <button
                        className="prev-btn"
                        onClick={() => {handlePreviousQuestion();
                            handleCheckBox(-1,'skip');
                        }}
                        disabled={currentQuestionIndex === 0}
                    >
                        Previous Question
                    </button>
                    <button className={`${responses.find(response => response.questionId == questions[currentQuestionIndex].questionId)?.selectedOption > -1 ? 'selected-btn' : 'next-btn'}`}
                    onClick={() => {
                        handleCheckBox(-1,'skip');
                        handleNextQuestion();
                        
                    }}
                >
                        {currentQuestionIndex === questions.length - 1 ? 'Submit Quiz' : 'Next Question'}
                    </button>
                </div>
                {isLoader ? <Loader /> : ''}
            </div>

            {/* Submit Confirmation Popup */}
            {showSubmitPopup && (
                <div className="popup-overlay">

                    <div className="quiz-popup-box">
                        <h3>Submit Quiz?</h3>
                        <p>Are you sure you want to submit this quiz?</p>

                        {responsesCheck && (
                        <div className="quiz-popup-red">
                            <p style={{ margin: '0px' }}>Attention!</p>
                            <p style={{ margin: '0px' }}>Any unanswered questions will be scored as zero.</p>
                        </div>
                        )}
                        <div className="quiz-popup-btn">
                            <button onClick={() => setShowSubmitPopup(false)} className="cancel-btn">Cancel</button>
                            <button onClick={ () => handleSaveQuiz(true)} className="yes-btn">Save&Exit</button>
                        </div>
                        
                    </div>
                </div>
            )}


{showSavePopup && (
                <div className="popup-overlay">

                    <div className="quiz-popup-box">
                        <h3>Submit Quiz?</h3>
                        <p>Are you sure you want to save & quit this quiz?</p>
                        <div className="quiz-popup-btn">
                            <button onClick={() => setSavePopup(false)} className="cancel-btn" >Cancel</button>
                            <button onClick={ () => handleSaveQuiz(false)} className="yes-btn">Yes</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Result Popup */}
            {showResultPopup && (
                <div className="popup-overlay">
                    <div className="quiz-popup-box" style={{ height: '97vh',width:'600px' }}  >
                        <div style={{display:'flex', justifyContent:'right'}}>
                            <div className='cod-1' style={{ width:'20%' }} >
                                <Image src={Coin} alt="Coin Icon" />
                                {/* <span>1000</span> */}
                                <span>{coinValue}</span>

                            </div>
                        </div>

                        <h3 style={{ color: '#FF8A00' }}  >{popupType} Completed!</h3>
                        <p style={{ fontSize: '15px', fontWeight: '700' }}>{popupTitle}</p>
                        <Image src={QuizCoin} alt="Quiz Coin" style={{ position: 'relative', top: '-40px' }} />

                        <div className="popup-middle">
                            <p >You’ve earned</p>
                            <p style={{ color: '#FF8A00' }} ><span ><Image src={Coin} alt="Readiness" className="progress-show" width={25} height={25} />
                                +{popupCoin}</span> discovery coins.</p>
                        </div >

                        <div className="quest-multibox" style={{ position: 'relative', top: '-40px' }} >

                            <div className="quest-multibox1">
                                <Image src={Accuracy} alt="Accuracy" />
                                <span>{popupAccuracy}%</span>
                                <p>Accuracy</p>
                            </div>

                            {/* setPopupTotal(response.data.data.total);
                            setPopupCorrect(response.data.data.correct);
                             */}

                            <div className="quest-multibox2">
                                <Image src={Correct} alt="Correct" />
                                <span>{popupCorrect}/{popupTotal}</span>
                                <p>Correct</p>
                            </div>

                            <div className="quest-multibox3">
                                <Image src={Time} alt="Time" />
                                <span>{popupTime}</span>
                                <p>Time spent</p>
                            </div>
                        </div>
                        <button onClick={handleContinue} className="continue-btn" style={{ width: '100%', position: 'relative', top: '-10px' }} >Continue</button>
                    </div>
                </div>
            )}
        </div>
    );
};
// setShowResultPopup handleContinue
export default Quiz;
