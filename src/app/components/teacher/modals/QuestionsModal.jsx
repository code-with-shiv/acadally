"use client";
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { RxCross2 } from "react-icons/rx";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { MathJax, MathJaxContext } from 'better-react-mathjax';

const QuestionsModal = ({ 
    isOpen, 
    onClose, 
    testData, 
    testType, 
    topicName, 
    chapterName,
    forceStudentTab = false
}) => {
    const [view, setView] = useState("student");
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [showAnswer, setShowAnswer] = useState(false);

    // Extract questions from testData
    const questions = testData?.questions || [];

    const handleNextQuestion = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
            setShowAnswer(false);
        }
    };

    const handlePrevQuestion = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(currentQuestionIndex - 1);
            setShowAnswer(false);
        }
    };

    const toggleShowAnswer = () => {
        setShowAnswer(!showAnswer);
    };

    useEffect(() => {
        setCurrentQuestionIndex(0);
        setShowAnswer(false);
    }, [testData]);

    // Reset to student view when modal opens and forceStudentTab is true
    useEffect(() => {
        if (isOpen && forceStudentTab) {
            setView("student");
        }
    }, [isOpen, forceStudentTab]);

    const mathJaxConfig = {
        tex: {
            inlineMath: [["$", "$"], ["\\(", "\\)"]],
        },
        startup: {
            typeset: true,
        },
        options: {
            enableMenu: false,
            renderActions: {
                addMenu: [],
            }
        }
    };

    if (!isOpen || !testData || questions.length === 0) {
        return null;
    }

    return (
        <MathJaxContext config={mathJaxConfig}>
            <div className="tch-modal-overlay">
                <div className="quize-tch-modal-content">
                    <div className="dfjs">
                        <h3>{testType || 'Questions'}</h3>
                        <button className="close-button" onClick={onClose}>
                            <RxCross2 />
                        </button>
                    </div>
                    
                    <p className="modalDetail">
                        {topicName || chapterName} - <span>{questions.length} Questions</span>
                    </p>
                    
                    <div className="view-toggle">
                        <button
                            className={view === "teacher" ? "active" : ""}
                            onClick={() => setView("teacher")}
                        >
                            Teacher View
                        </button>
                        <button
                            className={view === "student" ? "active" : ""}
                            onClick={() => setView("student")}
                        >
                            Student View
                        </button>
                    </div>

                    {/* Teacher View - Show all questions */}
                    {view === "teacher" && (
                        <div className="teacherView">
                            {questions.map((q, index) => (
                                <div
                                    className="quiz-container"
                                    key={index}
                                    style={{
                                        display: "flex",
                                        gap: '20px',
                                        flexDirection: "column",
                                    }}
                                >
                                    <div className="question">
                                        {q.questiontext.map((item, idx) =>
                                            item.type === "text" ? (
                                                q.is_latex ? (
                                                    <MathJax key={idx} dangerouslySetInnerHTML={{ __html: item.content }} />
                                                ) : (
                                                    <span key={idx} dangerouslySetInnerHTML={{ __html: item.content }} />
                                                )
                                            ) : (item.type === "image" && item.content !== null) ? (
                                                <React.Fragment key={idx}>
                                                    <br />
                                                    <Image src={item.content} alt="question" width={100} height={100} />
                                                </React.Fragment>
                                            ) : null
                                        )}
                                    </div>
                                    <div>
                                        {q.options.map((option, idx) => (
                                            <div key={idx} className="option" style={{marginBottom: '10px'}}>
                                                <span
                                                    className={`option-label ${String.fromCharCode(65 + idx) === q.correctoption ? "highlight-answer" : ""}`}
                                                >
                                                    {String.fromCharCode(65 + idx)}
                                                </span>
                                                <div className="questionOption">
                                                    {option.map((item, i) =>
                                                        item.type === "text" ? (
                                                            q.is_latex ? (
                                                                <MathJax key={i} dangerouslySetInnerHTML={{ __html: item.content }} />
                                                            ) : (
                                                                <span key={i} dangerouslySetInnerHTML={{ __html: item.content }} />
                                                            )
                                                        ) : (item.type === "image" && item.content !== null) ? (
                                                            <Image key={i} src={item.content} alt="option" width={100} height={100} />
                                                        ) : null
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Student View - Show one question at a time */}
                    {view === "student" && questions[currentQuestionIndex] && (
                        <div>
                            <div className="studentView">
                                <div
                                    className="quiz-container"
                                    style={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        flexDirection: "column",
                                        width: "100%",
                                    }}
                                >
                                    <div className="studentquestion">
                                        {questions[currentQuestionIndex].questiontext.map((item, idx) =>
                                            item.type === "text" ? (
                                                questions[currentQuestionIndex].is_latex ? (
                                                    <MathJax key={idx} dangerouslySetInnerHTML={{ __html: item.content }} />
                                                ) : (
                                                    <span key={idx} dangerouslySetInnerHTML={{ __html: item.content }} />
                                                )
                                            ) : (item.type === "image" && item.content !== null) ? (
                                                <React.Fragment key={idx}>
                                                    <br />
                                                    <Image src={item.content} alt="question" width={100} height={100} />
                                                </React.Fragment>
                                            ) : null
                                        )}
                                    </div>

                                    <div>
                                        {questions[currentQuestionIndex].options.map((option, idx) => (
                                            <label key={idx} className="option" style={{marginBottom: '10px'}}>
                                                <input type="radio" name="answer" />
                                                <span className="option-label">{String.fromCharCode(65 + idx)}</span>
                                                <div className="questionOption">
                                                    {option.map((item, i) =>
                                                        item.type === "text" ? (
                                                            questions[currentQuestionIndex].is_latex ? (
                                                                <MathJax key={i} dangerouslySetInnerHTML={{ __html: item.content }} />
                                                            ) : (
                                                                <span key={i} dangerouslySetInnerHTML={{ __html: item.content }} />
                                                            )
                                                        ) : (item.type === "image" && item.content !== null) ? (
                                                            <Image key={i} src={item.content} alt="option" width={100} height={100} />
                                                        ) : null
                                                    )}
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {showAnswer && (
                                    <div className="answer-box">
                                        <p className="correct-answer">
                                            Correct answer is
                                            <span className="answer-circle">
                                                {questions[currentQuestionIndex].correctoption}
                                            </span>
                                        </p>
                                        <h4>Solution</h4>
                                        <div className="solution-content">
                                            {questions[currentQuestionIndex].correct_solution.map((item, idx) =>
                                                item.type === "text" ? (
                                                    questions[currentQuestionIndex].is_latex ? (
                                                        <MathJax key={idx} dangerouslySetInnerHTML={{ __html: item.content }} />
                                                    ) : (
                                                        <span key={idx} dangerouslySetInnerHTML={{ __html: item.content }} />
                                                    )
                                                ) : (item.type === "image" && item.content !== null) ? (
                                                    <React.Fragment key={idx}>
                                                        <br />
                                                        <Image src={item.content} alt="solution" width={100} height={100} />
                                                    </React.Fragment>
                                                ) : null
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="popup-footer">
                                <span
                                    className="prev-button"
                                    onClick={handlePrevQuestion}
                                    style={{
                                        cursor: currentQuestionIndex === 0 ? "not-allowed" : "pointer",
                                        opacity: currentQuestionIndex === 0 ? 0.5 : 1,
                                    }}
                                >
                                    <FaChevronLeft />
                                </span>
                                <span className="show-answer-button" onClick={toggleShowAnswer}>
                                    {showAnswer ? "Hide Answer" : "Show Answer"}
                                </span>
                                <span
                                    className="next-button"
                                    onClick={handleNextQuestion}
                                    style={{
                                        cursor: currentQuestionIndex === questions.length - 1 ? "not-allowed" : "pointer",
                                        opacity: currentQuestionIndex === questions.length - 1 ? 0.5 : 1,
                                    }}
                                >
                                    <FaChevronRight />
                                </span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </MathJaxContext>
    );
};

export default QuestionsModal;