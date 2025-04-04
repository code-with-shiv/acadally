import React from "react";
import Image from "next/image";
import OngoingMaths from "../../../../public/images/studentimg/OngoingMaths.svg";
import PendingMaths from "../../../../public/images/studentimg/PendingMaths.svg";

import studentlamp from "../../../../public/images/studentimg/studentlamp.svg";
import studentlampgrey from "../../../../public/images/studentimg/studentlampgrey.svg";
import studentmaths from "../../../../public/images/studentimg/studentmaths.svg";
import studentmathsgrey from "../../../../public/images/studentimg/studentmathsgrey.svg";
import studentscience from "../../../../public/images/studentimg/studentscience.svg";
import studentsciencegrey from "../../../../public/images/studentimg/studentsciencegrey.svg";
import { useRouter } from "next/navigation";
import axiosInstance from "../../auth";
const Notification = ({ notifications, setIsloader }) => {
  console.log("notificationsnotifications", notifications);
  const router = useRouter();
  const handleDisableNotification = async (notification, enable) => {
    setIsloader(true);
    console.log("notificationnotificationnotification", notification);
    console.log("enable", enable);

    const { section_id, chapter_id, course_id, topic_id, version, tag_type } =
      notification;
    console.log("chapter_id", chapter_id);
    if (enable == 1) {
      try {
        const {
          section_id,
          chapter_id,
          course_id,
          topic_id,
          version,
          tag_type,
        } = notification;

        const url = `/studentapis/disable_notification?section_id=${section_id}&chapter_id=${chapter_id}&course_id=${course_id}&topic_id=${topic_id}&version=${version}&tag_type=${tag_type}`;

        const response = await axiosInstance.get(url);

        router.push(
          `/student/progresschapter?chapterid=${chapter_id}&courseid=${course_id}`
        );
        // setIsloader(false);
        console.log("Notification disabled:", response.data);
      } catch (error) {
        setIsloader(false);
        console.error("Error disabling notification:", error);
      }
    } else {
      router.push(
        `/student/progresschapter?chapterid=${chapter_id}&courseid=${course_id}`
      );
      setIsloader(false);
    }
  };

  return (
    <div className="raiseAticket">
      <h2 className="progresstitle">Notifications</h2>
      <div className="notifications-list">
        {notifications?.data?.length > 0 && (
          <>
            {/* Enabled Notifications (enable === 1) */}
            {notifications?.data
              .filter((notification) => notification.enable === 1)
              .map((notification, index) => (
                <div
                  key={`enabled-${index}`}
                  className="notification-item"
                  onClick={() => handleDisableNotification(notification, 1)}
                  style={{ cursor: "pointer" }}
                >
                  <div className="notification-icon cardimg">
                    <Image
                      src={
                        notification.tag_icon?.toLowerCase() === "math_icon"
                          ? studentmaths
                          : notification.tag_icon?.toLowerCase() ===
                            "science_icon"
                          ? studentscience
                          : notification.tag_icon?.toLowerCase() ===
                            "booster_icon"
                          ? studentlamp
                          : ""
                      }
                      alt="notification-icon"
                      className="avatar"
                      width={25}
                      height={25}
                    />
                  </div>
                  <div className="notification-details">
                    <span className="notification-course-name">
                      {notification.chapter_name}
                    </span>
                    <span className="notification-message">
                      {notification.body}
                    </span>
                  </div>
                  <div className="notification-time">
                    {notification.time} ago
                  </div>
                </div>
              ))}
            {/* Disabled Notifications (enable === 0) */}
            {notifications?.data
              .filter((notification) => notification.enable === 0)
              .map((notification, index) => (
                <div
                  key={`disabled-${index}`}
                  className="notification-item"
                  onClick={() => handleDisableNotification(notification, 0)}
                  style={{ cursor: "pointer" }} // Dimmed effect for disabled
                >
                  <div className="notification-icon gray_cardimg">
                    <Image
                      src={
                        notification.tag_icon?.toLowerCase() === "math_icon"
                          ? studentmathsgrey
                          : notification.tag_icon?.toLowerCase() ===
                            "science_icon"
                          ? studentsciencegrey
                          : notification.tag_icon?.toLowerCase() ===
                            "booster_icon"
                          ? studentlampgrey
                          : ""
                      }
                      alt="notification-icon"
                      className="avatar"
                      width={25}
                      height={25}
                    />
                  </div>
                  <div className="notification-details">
                    <span className="notification-course-name">
                      {notification.chapter_name}
                    </span>
                    <span className="notification-message">
                      {notification.body}
                    </span>
                  </div>
                  <div
                    className="notification-time"
                    style={{ color: "#949494" }}
                  >
                    {notification.time} ago
                  </div>
                </div>
              ))}
          </>
        )}
      </div>
    </div>
  );
};

export default Notification;
