import React, { useState } from 'react';
import Image from "next/image";
import left from "../../../../public/images/teacher/left.svg";
const messages = [
    { time: "10:49 AM", sender: "A", text: "Hey Megalodon, last week me and my friend have watch your tips video 😊" },
    { time: "2:01 PM", sender: "B", text: "Hello Key, Thanks!" },
    { time: "2:21 PM", sender: "A", text: "I just get bored last time and I just turn on my camera 😂" },
    { time: "2:01 PM", sender: "B", text: "Aight! Bro I’ve to go." }
];

const ChatBoxSection = () => {
    return (
        // <div className={styles.chatContainer}>
        //   <div className={styles.messagesContainer}>
        //     {messages.map((message, index) => (
        //       <div key={index} className={`${styles.message} ${styles[message.sender]}`}>
        //         <span className={styles.time}>{message.time}</span>
        //         <span className={styles.text}>{message.text}</span>
        //       </div>
        //     ))}
        //   </div>
        //   <input type="text" className={styles.input} placeholder="Type Message..." />
        // </div>
        <div className="main-content">
            <div className="class-overview-header">
                <div className="classheading">
                    <span>
          <Image src={left} alt="Left Icon" width={20} height={20} />
        </span>
                    <h2>My Priority Tasks</h2>
                </div>
            </div>














        </div>




    );
};

export default ChatBoxSection;
