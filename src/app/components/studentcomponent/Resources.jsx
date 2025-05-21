"use client";
import React, { useState} from "react";
import Image from "next/image";
import backArrowImg from "../../../../public/images/studentimg/left.svg";
import Loader from "../../components/studentcomponent/Loader";
import { FiChevronRight } from "react-icons/fi";
import resourceIcon from "../../../../public/images/studentimg/resourceTreasure.svg";
import noResources from "../../../../public/images/studentimg/noResources.svg";


const Resources = ({resourceData,chapterName}) => {
  const [isLoader, setIsloader] = useState(false);

  // Example resource data (replace with API data if needed)
  // const resources = [
  //   {
  //     id: 1,
  //     title: "Classification of triangles (based on sides)",
  //     count: 1,
  //   },
  //   {
  //     id: 2,
  //     title: "Classification of triangles (based on sides)",
  //     count: 4,
  //   },
  //   {
  //     id: 3,
  //     title: "Classification of triangles (based on sides)",
  //     count: 3,
  //   },
  //   {
  //     id: 4,
  //     title: "Classification of triangles (based on sides)",
  //     count: 4,
  //   },
  //   ,
  //   {
  //     id: 5,
  //     title: "Classification of triangles (based on sides)",
  //     count: 4,
  //   },
  //   {
  //     id: 6,
  //     title: "Classification of triangles (based on sides)",
  //     count: 3,
  //   },
  //   {
  //     id: 7,
  //     title: "Classification of triangles (based on sides)",
  //     count: 4,
  //   },
  // ];

  const handleGoBack = () => {
    setIsloader(true);
    if (redirectValue == 1) {
      router.push(`/student/achievements?type_of_badge=${typeBadgeValue}`);
    } else {
      router.push(`/student/progress?courseid=${courseId}`);
    }
  };

  const getTotalResources = (resource) => {
    if (!resource) return 0;
    return (
      (resource.active_lu_count || 0) +
      (resource.review_card?.length || 0) +
      (resource.video_urls?.length || 0)
    );
  };


  const handleTopicRedirect = (chapterid,sectionid,courseid,chaptername) => {
    router.push(`/student/resources?chapterid=${chapterid}&sectionid=${sectionid}&courseid=${courseid}&chaptername=${chaptername}&home=1`);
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
{resourceData?.data?.length > 0 ? (
      <div>
        <div className="resourcesHeader">Topic’s Resources</div>
        <div>
          {resourceData?.data?.map((resource,index) => (
            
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

                <button className="viewResourceButton" onClick={() => handleTopicRedirect(resource.chapter_id,resource.section_id,resource.course_id,resource.topic_name)}>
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
) : (<div className="noResourceContainer">
  <div className="popup-center">
    <Image
      src={noResources}
      alt="Readiness Pink"
      className="progress-popup-icon"
      width={250}
      height={250}
    />
  </div>

  <div className="progress-chapter-static-content" width="40%">
    <h3>Hey Explorer!</h3>
    <p>
      We&apos;re still gathering resources for this topic. Check back soon
      - we&apos;re on it!
    </p>
  </div>
</div>)}
      

      





      {isLoader ? <Loader /> : ""}
    </div>
  );
};

export default Resources;
