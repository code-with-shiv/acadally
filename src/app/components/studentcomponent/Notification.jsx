import React from 'react';
import Image from 'next/image';
import OngoingMaths from '../../../../public/images/studentimg/OngoingMaths.svg';
import PendingMaths from '../../../../public/images/studentimg/PendingMaths.svg';

const Notification = () => {
    const notifications = [
        { chapter_name: "Lines and Angels", message: "New chapter assigned: CRQ available now!", time: "5 min ago", type: "chapter" },
        { chapter_name: "Lines and Angels", message: "New topic has been assigned.", time: "5 min ago", type: "topic" },
        { chapter_name: "Lines and Angels", message: "New topics have been assigned.", time: "5 min ago", type: "topic" },
        { chapter_name: "Lines and Angels", message: "Chapter level test has been assigned.", time: "5 min ago", type: "test" },
        { chapter_name: "Lines and Angels", message: "Dive into booster quiz now.", time: "5 min ago", type: "quiz" },
        { chapter_name: "Lines and Angels", message: "New booster quiz has been assigned.", time: "5 min ago", type: "quiz" },
        { chapter_name: "Heat", message: "New topic has been assigned.", time: "5 min ago", type: "topic" },
        { chapter_name: "Heat", message: "New topic has been assigned.", time: "5 min ago", type: "topic" },
        { chapter_name: "Heat", message: "New topic has been assigned.", time: "5 min ago", type: "topic" },
    ];

    return (
        <div className="raiseAticket">
            <h2 className="progresstitle">
            Notifications
            </h2>
            <div className="notifications-list">
                {notifications.map((notification, index) => (
                    <div key={index} className="notification-item">
                        <div className="notification-icon cardimg">
                            <Image
                                src={notification.type === 'chapter' ? OngoingMaths : PendingMaths}
                                alt={notification.type === 'chapter' ? "Ongoing Icon" : "Pending Icon"}
                                className="avatar"
                                width={25}
                                height={25}
                            />
                        </div>
                        <div className="notification-details">
                            <span className="notification-course-name">{notification.chapter_name}</span>
                            <span className="notification-message">{notification.message}</span>
                        </div>
                        <div className="notification-time">{notification.time}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Notification;
