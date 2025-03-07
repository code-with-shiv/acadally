'use client';

import Image from "next/image";
import left from "../../../../public/images/studentimg/left.svg";
import StudentIssue from "../../../../public/images/studentimg/StudentIssue.svg";
import feedbackCalendar from "../../../../public/images/studentimg/feedbackCalendar.svg";
import studentTicket from "../../../../public/images/studentimg/studentTicket.svg";
import React, { useState, useEffect, useRef } from 'react';
// import { Send, Paperclip } from 'lucide-react';
import FeedbackDummy3 from "../../../../public/images/studentimg/FeedbackDummy3.png";
import AcadallyChatLogo from "../../../../public/images/studentimg/AcadallyChatLogo.svg";
import RaiseMath from "../../../../public/images/studentimg/RaiseMath.svg";
import RaiseBook from "../../../../public/images/studentimg/RaiseBook.svg";
import ticketGreenButton from "../../../../public/images/studentimg/ticketGreenButton.svg";




const FeedbackChat = () => {

    const [messages, setMessages] = useState([
        { text: "Hey Megalodon, last week me and my friend have watched your tips video 😊", time: "1:45 PM", sender: "other", image: AcadallyChatLogo },
        { text: "Wow, I really don’t believe it,", time: "1:45 PM", sender: "other", image: AcadallyChatLogo },
        // { text: "Hello Key, Thanks!", time: "2:01 PM", sender: "me" },
        // { text: "I just got bored last time and I just turn on my camera 😂", time: "2:21 PM", sender: "me" },
        // { text: "Aight! Bro I’ve to go.", time: "2:01 PM", sender: "me" },
        { text: "Hey Megalodon, last week me and my friend have watched your tips video 😊", time: "1:45 PM", sender: "other", image: AcadallyChatLogo },
        { text: "Wow, I really don’t believe it,", time: "1:45 PM", sender: "other", image: AcadallyChatLogo },
    ]);

    const [input, setInput] = useState("");
    const [file, setFile] = useState(null);
    const chatRef = useRef(null);

    useEffect(() => {
        chatRef.current?.scrollTo(0, chatRef.current.scrollHeight);
    }, [messages]);

    const sendMessage = () => {
        if (input.trim() !== "") {
            setMessages([...messages, { text: input, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), sender: "me" }]);
            setInput("");
        }
    };

    const handleFileChange = (event) => {
        const uploadedFile = event.target.files[0];
        if (uploadedFile) {
            const isPDF = uploadedFile.type === "application/pdf";
            setMessages([
                ...messages,
                {
                    text: isPDF ? "Attachment" : uploadedFile.name,
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    sender: "me",
                    file: URL.createObjectURL(uploadedFile),
                    fileType: isPDF ? "pdf" : "image"
                }
            ]);
        }
    };

    return (
        <div className="raiseAticket">
            <div className="profile-back-arrow">
                <span style={{ cursor: "pointer" }}>
                    <Image
                        src={left}
                        alt="Back Icon" />
                </span>
                <h4>Feedback</h4>
            </div>


            <div className="Feedback-Card-Boxes">

                <div className="FeedChat-chapter-card">
                    <div className="ticket-header" style={{ display: 'flex', gap: '5px', width: '100%' }}>
                        <div className="icon-container">
                            <Image src={studentTicket} alt={"Ticket"} width={20} height={20} />
                        </div>
                        <div style={{ width: '90%' }}>
                            <div className="dfjs">
                                <h4 className="chapter-name" style={{ fontSize: '16px' }}>Ticket No.45692</h4>
                                <button className="ticket-button" style={{ fontSize: '13px', padding: '5px 10px' }}>Class 6A - Maths</button>
                            </div>
                            <div className="class-chapters">
                                <p style={{ margin: '0px', fontSize: '13px', fontWeight: '600' }}> Issue Type : <span style={{ color: '#FF8A00' }}>tech</span></p>
                            </div>
                        </div>
                    </div>

                    <div className="chapter-details">
                        <div className="class-chapters">
                            <Image src={RaiseMath} alt='Issue' width={20} height={20} />
                            <p style={{ margin: '0px', fontSize: '13px', fontWeight: '600' }}> Chapter :<span style={{ color: '#FF8A00' }}> Lines and Angles</span></p>
                        </div>
                        <div className="class-chapters" style={{ marginTop: '5px' }}>
                            <Image src={RaiseBook} alt='Issue' width={20} height={20} />
                            <p style={{ margin: '0px', fontSize: '13px', fontWeight: '600' }}>Topic : <span style={{ color: '#FF8A00' }}>Lorem ipsum dolor sit amet</span></p>
                        </div>
                    </div>
                    <div className='feedbackDescription'>
                        <h4>
                            Description
                        </h4>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        </p>
                    </div>

                    <div className='feedbackAttachment'>

                        <h4>
                            Attachments
                        </h4>

                        <div className='uploaded-files'>
                            <div className='uploaded-file'>
                                <Image src={FeedbackDummy3} alt='book' />
                            </div>
                            <div className='uploaded-file'>
                                <Image src={FeedbackDummy3} alt='book' />
                            </div>
                            <div className='uploaded-file'>
                                <Image src={FeedbackDummy3} alt='book' />
                            </div>
                            <div className='uploaded-file'>
                                <Image src={FeedbackDummy3} alt='book' />
                            </div>
                        </div>
                    </div>

                    <div className="class-chapters" style={{ marginTop: '15px' }}>
                        <Image src={feedbackCalendar} alt='Calander' width={20} height={20} />
                        <p style={{ margin: '0px', fontSize: '13px', fontWeight: '600' }}> Created on  : <span style={{ color: '#FF8A00' }}>9 Sept 2024 </span></p>
                    </div>
                </div>


                <div className="chat-container">
                    {/* Chat Header */}
                    <div className="chat-header">
                        <span> 10:49 AM</span>
                    </div>
                    <div ref={chatRef} className="chat-messages">
                        {messages.map((msg, index) => (
                            <div key={index} className={`message-wrapper ${msg.sender === "me" ? "sent" : "received"}`}>
                                {msg.sender === "other" && (
                                    <Image src={msg.image} alt="Profile" className="profile-pic" width={30} height={30} />
                                )}

                                <div className="message-box">
                                    {msg.fileType === "pdf" ? (
                                        <div className="attachment-message">
                                            📄 <a href={msg.file} target="_blank" rel="noopener noreferrer">Attachment</a>
                                        </div>
                                    ) : msg.fileType === "image" ? (
                                        <img src={msg.file} alt="Attachment" className="attached-file" />
                                    ) : (
                                        <p className="message-text">{msg.text}</p>
                                    )}
                                    <span className="message-time">{msg.time}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div class="ticket-container">
                        <div className="dfa" style={{gap:'10px'}}>
                            <Image src={ticketGreenButton} alt='Calander' width={40} height={40} />
                            <div class="ticket-info">
                                <p class="status">Ticket Closed</p>
                                <p class="resolved-date"><span style={{fontWeight:'700'}}>Resolved Date:</span> 10 Sept 2024</p>
                            </div>
                        </div>
                        <button class="raise-ticket-btn">Raise a new ticket</button>
                    </div>


                    {/* <div className="chat-input-container">
                        <div className="input-wrapper">
                            <input
                                type="text"
                                className="chat-input"
                                placeholder="Type Message..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                            />
                            <label htmlFor="file-upload" className="file-attach-button">
                                <Paperclip size={20} />
                            </label>
                            <input id="file-upload" type="file" className="file-input" onChange={handleFileChange} />
                        </div>
                        <button className="send-button" onClick={sendMessage}>
                            <Send size={20} />
                        </button>
                    </div> */}


                </div>
            </div>
        </div>
    );
};

export default FeedbackChat;
