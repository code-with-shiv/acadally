"use client";
import React, { useState } from "react";
import Image from "next/image";
import backArrowImg from "../../../../public/images/studentimg/left.svg";
import Loader from "../../components/studentcomponent/Loader";
import { FiChevronRight } from "react-icons/fi";
import resourceIcon from "../../../../public/images/studentimg/resourceTreasure.svg";
import { useRouter } from "next/navigation";

const Resources = ({
  resourceData,
  chapterName,
  chapterId,
  courseId,
  sectionId,
  home,
  subjectName,
  schoolId,
}) => {
  const router = useRouter();
  const [isLoader, setIsloader] = useState(false);

  const handleGoBack = () => {
    setIsloader(true);
    // Redirect logic based on home value
    const redirectValue = `${chapterId}1`;
    if (home == 1) {
      router.push(`/student?courseId=${courseId}&chapterId=${redirectValue}`);
    } else if (home == 2) {
      router.push(
        `/student/progresschapter?courseid=${courseId}&chapterid=${chapterId}`
      );
    } else {
      router.push(`/student?courseId=${courseId}&chapterId=${redirectValue}`);
    }
  };
  // Function to calculate total resources
  const getTotalResources = (resource) => {
    if (!resource) return 0;
    return (
      (resource.active_lu_count || 0) +
      (resource.review_card?.length || 0) +
      (resource.video_count || 0)
    );
  };

  // Function to handle topic redirection
  const handleTopicRedirect = (topicid, topicname) => {
    setIsloader(true);
    let resourceValue = home == 1 ? 1 : 2;
    router.push(
      `/student/resourcelist?chapterid=${chapterId}&sectionid=${sectionId}&courseid=${courseId}&topicid=${topicid}&topicname=${topicname}&home=${home}&resourceValue=${resourceValue}&chaptername=${chapterName}&subjectname=${subjectName}&schoolid=${schoolId}`
    );
  };

  return (
    <div className="profile-container">
      <div className="profile-back-arrow">
        <span onClick={handleGoBack} style={{ cursor: "pointer" }}>
          <Image src={backArrowImg} alt="Back" />
        </span>
        <h2 className="progresstitle" style={{ margin: "0px" }}>
          {chapterName}
        </h2>
      </div>
      {resourceData?.data?.length > 0 && (
        <div>
          <div className="resourcesHeader">Topic’s Resources</div>
          <div>
            {resourceData?.data?.map((resource, index) => (
              <div className="resourceCard" key={resource.index}>
                <div className="resourceTitle">{resource.topic_name}</div>
                <div className="resourceDescription">
                  <div className="resourceDescriptionText">
                    <Image
                      src={resourceIcon}
                      alt="icon"
                      width={20}
                      height={20}
                      style={{ marginRight: 5 }}
                    />
                    <p> Resources - {getTotalResources(resource)}</p>
                  </div>

                  <button
                    className="viewResourceButton"
                    onClick={() =>
                      handleTopicRedirect(
                        resource.topic_id,
                        resource.topic_name
                      )
                    }
                  >
                    <span>
                      View Resources
                      <FiChevronRight
                        style={{ color: "#FF8A00", fontSize: 18 }}
                      />
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {isLoader ? <Loader /> : ""}
    </div>
  );
};

export default Resources;
