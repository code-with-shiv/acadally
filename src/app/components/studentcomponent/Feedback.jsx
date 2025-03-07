'use client';
import React, { useState } from "react";
import Select from 'react-select';
import { FiChevronDown } from 'react-icons/fi';
import Image from "next/image";
import feedbackBook from "../../../../public/images/studentimg/feedbackBook.svg";
import feedbackCalendar from "../../../../public/images/studentimg/feedbackCalendar.svg";
import feedbackBrowse from "../../../../public/images/studentimg/feedbackBrowse.svg";
import Down from "../../../../public/images/studentimg/down.svg";
import FAQ from "../../../../public/images/studentimg/FeedbackFAQ.svg";
import studentTicket from "../../../../public/images/studentimg/studentTicket.svg";
import StudentFeadback from '../../../../public/images/studentimg/StudentFeadback.svg';

const customStyles = {
    control: (base) => ({
        ...base,
        border: '1px solid #FF8A00',
        borderRadius: '8px',
        padding: '5px',
        cursor: 'pointer',
        boxShadow: 'none',
        backgroundColor: 'white',
        '&:hover': {
            borderColor: '#FF8A00',
        },
        '&:focus': {
            borderColor: '#FF8A00',
        },
    }),
    valueContainer: (base) => ({ ...base, padding: '5px 15px' }),
    placeholder: (base) => ({
        ...base,
        color: '#949494',
        fontSize: '16px',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
    }),
    singleValue: (base) => ({ ...base, color: '#3B3B3B', fontSize: '16px' }),
    dropdownIndicator: (base) => ({ ...base, color: '#FF8A00' }),
    indicatorSeparator: () => ({ display: 'none' }),
    option: (styles, { isSelected, isFocused }) => ({
        ...styles,
        backgroundColor: isSelected ? '#FFF9F2' : isFocused ? 'rgba(246, 246, 246, 1)' : 'white',
        color: isSelected ? '#FF8A00' : '#000',
        cursor: 'pointer',
        ':hover': { backgroundColor: '#FFF9F2', color: '#FF8A00' },
    }),
    menu: (base) => ({
        ...base,
        boxShadow: 'none',
        border: '1px solid #FF8A00',
    }),
};

const subjectOptions = [
    { value: 'maths', label: 'Maths' },
    { value: 'science', label: 'Science' },
];

const issueTypeOptions = [
    { value: 'content', label: 'Content' },
    { value: 'technical', label: 'Technical' },
    { value: 'onboarding', label: 'Onboarding' },
    { value: 'other', label: 'Other' },
];

const chapterOptions = [
    { value: 'lines_angles', label: 'Lines and Angles' },
    { value: 'algebra', label: 'Algebra' },
];

const topicOptions = [
    { value: 'parallel_lines', label: 'Parallel Lines' },
    { value: 'quadratic_equations', label: 'Quadratic Equations' },
];

const ticketData = [
    {
        ticketNo: '12345',
        description: 'My Application is not working',
        issueType: 'Tech',
        date: '9 Sept 2024',
    },
    {
        ticketNo: '12345',
        description: 'My Application is not working',
        issueType: 'Tech',
        date: '9 Sept 2024',
    },
    {
        ticketNo: '12345',
        description: 'My Application is not working',
        issueType: 'Tech',
        date: '9 Sept 2024',
    },
    {
        ticketNo: '12345',
        description: 'My Application is not working',
        issueType: 'Tech',
        date: '9 Sept 2024',
    },
    {
        ticketNo: '12345',
        description: 'My Application is not working',
        issueType: 'Tech',
        date: '9 Sept 2024',
    },
    // Add more ticket data here as needed
];


const faqList = [
    {
        question: "How do I log in to the web application?",
        answer: "Open the student web using this link.\nEnter your provided username and click 'Sign in,' then enter your password.\nOr, enter your registered mobile number, click 'Sign in,' and enter the OTP received."
    },
    {
        question: "What types of quizzes are available?",
        answer: "The available quizzes are Readiness, Quests, and Milestone.\nReadiness - To assess your knowledge before starting a new chapter.\nQuest - To assess your understanding of a topic.\nMilestone - To assess your knowledge of a chapter."
    },
    {
        question: "How many discovery coins can I earn?",
        answer: "For ongoing chapters: Earn 100 coins each for readiness and quests, 200 for milestones, and 25 for review.\nFor previously assigned chapters: Earn 75 coins for readiness and quests, 150 for milestones, and 25 for review."
    },
    {
        question: "How many gems does it cost to attempt a quiz?",
        answer: "Each readiness, quest, or milestone attempt costs 1 gem.\nYou can buy gems using discovery coins and each gem costs 50 discovery coins."
    },
    {
        question: "What are the different badges I can collect?",
        answer: "Rockstar: For completing all the quizzes of a chapter\nReview Ninja: For reviewing all your quiz attempts of a chapter\nMaster Marvel: For achieving proficiency in a chapter\nGo Getter: For earning 1500 coins per month\nQuizard: For completing 50 quizzes"
    }

];

const Feedback = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedSubject, setSelectedSubject] = useState(null);
    const [selectedIssueType, setSelectedIssueType] = useState(null);
    const [selectedChapter, setSelectedChapter] = useState(null);
    const [selectedTopic, setSelectedTopic] = useState(null);
    const [uploadedFiles, setUploadedFiles] = useState([]);

    const [activeIndex, setActiveIndex] = useState(null);
    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };
    const [showAll, setShowAll] = useState(false);
    const handleViewAllClick = () => {
        setShowAll(!showAll);
    };

    const handleFileUpload = (event) => {
        const files = Array.from(event.target.files);
        setUploadedFiles([...uploadedFiles, ...files]);
    };

    const removeFile = (index) => {
        setUploadedFiles(uploadedFiles.filter((_, i) => i !== index));
    };

    return (
        <div className="raiseAticket">

            <div className="profile-back-arrow">
                <h4>Feedback</h4>
            </div>

            <div className="my-classes-section" style={{ marginBottom: '20px' }}>
                <div className="RaiseTicket-top-card">
                    <div className="feedback-content">
                        <Image src={StudentFeadback} alt="Teacher Feedback" width={90} height={90} />
                        <div className="feedback-text">
                            <h3>Send Feedback</h3>
                            <p>Found an issue? Report it here!</p>
                        </div>
                    </div>
                    <div>
                        <button className="yes-btn" onClick={() => setIsModalOpen(true)} style={{ width: '200px', marginTop: '30px' }}>
                            Raise a Ticket
                        </button>
                    </div>
                </div>

                <div className="feedbackHeading" >
                    <h3 className="feadbackinnerhead">Active and Previous Ticket</h3>
                    {/* <button className="viewAll">View All</button> */}
                    <button className="viewAll" onClick={handleViewAllClick}>
                        {showAll ? 'View Less' : 'View All'}
                    </button>
                </div>

                <div className="feedback-cards">
                    {ticketData.slice(0, showAll ? ticketData.length : 3).map((ticket, index) => (
                        // {ticketData.map((ticket, index) => (
                        <div key={index} className="feedback-card">
                            <div className="ticket-header" style={{ display: 'flex', gap: '5px', width: '100%' }}>
                                <div className="icon-container">
                                    <Image src={studentTicket} alt={"ffff"} width={25} height={25} />
                                </div>
                                <div style={{ width: '85%' }}>
                                    <div className="dfjs">
                                        <h4 className="chapter-name">Feedback</h4>
                                        <button className="ticket-button">Ticket No. {ticket.ticketNo}</button>
                                    </div>
                                    <div >
                                        <p className="class-students" style={{ display: 'flex', flexDirection: 'row' }}> Description <span class="truncate-text" style={{ fontWeight: '700' }}> -  {ticket.description}</span></p>
                                    </div>
                                </div>
                            </div>
                            <div className="chapter-details">
                                <div className="dfa" style={{ gap: '20px', justifyContent: 'flex-start' }}>
                                    <div className="class-chapters">
                                        <Image src={feedbackBook} alt='Book' width={20} height={20} />
                                        <p> Issue Type : <span style={{ color: '#FF8A00' }}> {ticket.issueType}</span></p>
                                    </div>
                                    <div className="class-chapters">
                                        <Image src={feedbackCalendar} alt='Calender' width={20} height={20} />
                                        {new Date(ticket.date).toLocaleDateString('en-GB')}
                                    </div>
                                </div>
                                <div className="progress-wrapper">
                                    <div className="step step-1">1</div>
                                    <div className="connector connector-1"></div>
                                    <div className="step step-2">2</div>
                                    <div className="connector connector-2 dashed"></div>
                                    <div className="step step-3">3</div>
                                </div>
                                <div className="labels">
                                    <span className="status-label">Open</span>
                                    <span className="status-label" style={{ marginLeft: '10px' }}>Under Resolution</span>
                                    <span className="status-label">Resolved</span>
                                </div>
                                <div>
                                    <button className="view-report-button" onClick={() => setShowChatBox(true)} >
                                        View Report
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="feedbackHeading ">
                    <h3 className="feadbackinnerhead">Quick solution</h3>
                    {/* <button className="viewAll">View All</button> */}
                </div>

                <div className="faq-container">
                    {faqList.map((faq, index) => (
                        <div key={index} className="faq-item">
                            <div className="faq-header dfjs" onClick={() => toggleFAQ(index)}>
                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                    <Image src={FAQ} alt="FAQ Icon" />
                                    <span className="faq-title">{faq.question}</span>
                                </div>
                                <Image
                                    src={Down}
                                    alt="Toggle"
                                    width={20}
                                    height={20}
                                    style={{
                                        transform: activeIndex === index ? 'rotate(180deg)' : 'rotate(0deg)',
                                        transition: 'transform 0.3s ease',
                                    }}
                                />
                            </div>
                            {activeIndex === index && (
                                <div className="faq-content">
                                    {faq.answer}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {isModalOpen && (
                    <div className='modal-overlay'>
                        <div className='Feedback-modal-content'>
                            <h3 className="Feedback-modal-head">Feedback</h3>
                           
                            <div className='dropdown-container' style={{ width: '100%', textAlign: 'left', marginTop: '10px' }}>
                                <label>Issue Type</label>
                                <Select
                                    instanceId='issue-select'
                                    value={selectedIssueType}
                                    onChange={setSelectedIssueType}
                                    options={issueTypeOptions}
                                    placeholder='Select Issue Type'
                                    styles={customStyles}
                                    isSearchable={false}
                                    components={{ DropdownIndicator: () => <FiChevronDown /> }}
                                />
                            </div>

                            {/* Conditionally render Chapter & Topic dropdowns if Issue Type is "Content" */}
                            {selectedIssueType?.value === "content" && (
                                <>
                                    <div className='dropdown-container' style={{ width: '100%', textAlign: 'left', marginTop: '10px' }}>
                                        <label>Subject</label>
                                        <Select
                                            instanceId='subject-select'
                                            value={selectedSubject}
                                            onChange={setSelectedSubject}
                                            options={subjectOptions}
                                            placeholder='Select Subject'
                                            styles={customStyles}
                                            isSearchable={false}
                                            components={{ DropdownIndicator: () => <FiChevronDown /> }}
                                        />
                                    </div>

                                    <div className='dropdown-container' style={{ width: '100%', textAlign: 'left', marginTop: '10px' }}>
                                        <label>Chapter</label>
                                        <Select
                                            instanceId='chapter-select'
                                            value={selectedChapter}
                                            onChange={setSelectedChapter}
                                            options={chapterOptions}
                                            placeholder='Select Chapter'
                                            styles={customStyles}
                                            isSearchable={false}
                                            components={{ DropdownIndicator: () => <FiChevronDown /> }}
                                        />
                                    </div>

                                    <div className='dropdown-container' style={{ width: '100%', textAlign: 'left', marginTop: '10px' }}>
                                        <label>Topic</label>
                                        <Select
                                            instanceId='topic-select'
                                            value={selectedTopic}
                                            onChange={setSelectedTopic}
                                            options={topicOptions}
                                            placeholder='Select Topic'
                                            styles={customStyles}
                                            isSearchable={false}
                                            components={{ DropdownIndicator: () => <FiChevronDown /> }}
                                        />
                                    </div>
                                </>
                            )}

                            <div className='dropdown-container' style={{ width: '100%', textAlign: 'left', marginTop: '10px' }}>
                                <label>Describe the issue</label>
                                <textarea className='issue-description' placeholder='Enter the issue details...'></textarea>
                            </div>

                            <div className='file-upload-container'>
                                <label>Attachments</label>
                                <div className='dfjs' style={{ gap: '5px' }}>
                                    <div className='file-upload-container'>
                                        <label className='file-upload-box' style={{ minWidth: '35%' }}>
                                            <input
                                                type='file'
                                                className='file-upload-input'
                                                multiple
                                                accept='image/*, .pdf'
                                                onChange={handleFileUpload}
                                            />
                                            <span className='file-upload-text'>
                                                <Image src={feedbackBrowse} alt='book' width={25} height={25} />
                                                Browse Images
                                            </span>
                                        </label>
                                    </div>
                                    <div className='uploaded-files'>
                                        {uploadedFiles.map((file, index) => (
                                            <div key={index} className='uploaded-file'>
                                                <span>{file.name}</span>
                                                <button onClick={() => removeFile(index)}>X</button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="feedbackDisclaimer">
                                <p>Disclaimer : Derogatory comments will be reported to your teacher</p>
                            </div>

                            <div className="quiz-popup-btn" >
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="cancel-btn"
                                >
                                    Cancel
                                </button>
                                <button className="yes-btn">
                                    Submit
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Feedback;
