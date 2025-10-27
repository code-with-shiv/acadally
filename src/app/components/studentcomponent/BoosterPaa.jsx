"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import BostPlant from "../../../../public/images/studentimg/BostPlant.svg";
import BostTree from "../../../../public/images/studentimg/BostTree.svg";
import BostArrow from "../../../../public/images/studentimg/BostArrow.svg";
import BoosterTree from "../../../../public/images/studentimg/BoosterTree.png";
import BoosterTreeApple from "../../../../public/images/studentimg/BoosterTreeApple.png";
import axiosInstance from "../../auth";
import { useRouter } from "next/navigation";
import LoaderPaa from "../../components/studentcomponent/LoaderPaa";
import coin from "../../../../public/images/studentimg/Coin.svg";
const BoosterPaa = ({
  pathId,
  homeId,
  startpaaValue,
  resourceValue,
  pageStatus,
  luId,
}) => {
  const [isLoader, setIsloader] = useState(false);
  const [path, setPath] = useState(2);
  const [paaData, setPaaData] = useState([]);
  const [coins, setCoins] = useState(0); // Animated coins
  const router = useRouter();
  useEffect(() => {
    setPath(pathId);
  }, [pathId]);
  useEffect(() => {
    const storedPaa = localStorage.getItem("paa");
    if (storedPaa) {
      try {
        const parsedPaa = JSON.parse(storedPaa);
        if (parsedPaa?.status?.toLowerCase() == "success") {
          setPaaData(parsedPaa);
        }
      } catch (error) {
        console.error("Error parsing paa:", error);
      }
    }
  }, []);

  // Animate coins based on path
  useEffect(() => {
    let target = 50;
    if (path == 2) target = 80;
    if (path == 3) target = 150;

    setCoins(1);
    if (target > 1) {
      const interval = setInterval(() => {
        setCoins((prev) => {
          if (prev < target) return prev + 1;
          clearInterval(interval);
          return target;
        });
      }, 15); // Speed of animation
      return () => clearInterval(interval);
    }
  }, [path]);

  const PaaReview = () => {
    setIsloader(true);
    const url = `/student/boosterreview?booster_key=${
      paaData?.data?.booster_key
    }&chapterid=${paaData?.data?.chapter_id}&sectionid=${
      paaData?.data?.section_id
    }&courseid=${paaData?.data?.course_id}&topicid=${
      paaData?.data?.topic_id
    }&version=${
      paaData?.data?.version
    }&home=${homeId}&start=${startpaaValue}&resourceValue=${resourceValue}&pagestatus=${pageStatus}${
      luId ? `&lu_id=${luId}` : ""
    }`;
    router.push(url);
  };
  const startPaaTest = async () => {
    setIsloader(true);
    try {
      const response = await axiosInstance.post("/test_generator/start_paa", {
        section_id: paaData.data.section_id,
        course_id: paaData.data.course_id,
        chapter_id: paaData.data.chapter_id,
        topic_id: paaData.data.topic_id,
        lu_ids: paaData.data.lu_list,
        subject_name: paaData.data.subject_name,
        chapter_name: paaData.data.chapter_name,
        topic_name: paaData.data.topic_name,
      });
      if (response?.data?.status?.toLowerCase() == "success") {
        localStorage.removeItem("paa");
        localStorage.setItem("paa", JSON.stringify(response.data));
        router.push(
          `/student/booster?&home=${homeId}&resourceValue=${resourceValue}&pagestatus=${pageStatus}`
        );
        setIsloader(false);
      }
    } catch (error) {
      setIsloader(false);
      console.error("Error starting PAA test:", error);
    }
  };
  return (
    <div className={path == 3 ? "v2-booster-container" : "booster-container"}>
      {path == 1 && (
        <>
          <div className="booster-card-cont-main">
            <div className="proficiency-status">
              Yay!{" "}
              <span style={{ display: "block" }}>
                {`You have become proficient in the topic "${paaData?.data?.topic_name}". Time to achieve mastery!`}
              </span>
            </div>
            {/* <div className="booster-progress-container">
              <div className="booster-progress-stage">
                <Image src={BostPlant} alt="Development" />
                <p>Developing</p>
              </div>
              <div className="booster-progress-arrow">
                <Image src={BostArrow} alt="Arrow" />
              </div>
              <div className="booster-progress-stage">
                <Image src={BostTree} alt="Proficient" />
                <p>Proficient</p>
              </div>
            </div> */}

            <div
              className="booster-progress-container"
              style={{ position: "relative", marginBottom: "32px" }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                }}
              >
                <div className="booster-progress-stage">
                  <Image src={BostPlant} alt="Development" />
                  <p>Developing</p>
                </div>
                <div className="booster-progress-arrow">
                  <Image src={BostArrow} alt="Arrow" />
                </div>
                <div className="booster-progress-stage">
                  <Image src={BostTree} alt="Proficient" />
                  <p>Proficient</p>
                </div>
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 120,
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <span
                  style={{
                    fontWeight: "bold",
                    fontSize: "18px",
                    color: "#3EA8FF",
                  }}
                >
                  You’ve Earned
                </span>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "bold",
                    fontSize: "16px",
                    color: "#535353",
                  }}
                >
                  <Image src={coin} alt="Coin" style={{ marginRight: "6px" }} />{" "}
                  {coins} Coins
                </span>
              </div>
            </div>
            <div> 
              


            </div>
          </div>
          <div className="btn-container">
            <button className="btn-lft" onClick={PaaReview}>
              Review my attempt
            </button>
            <button className="btn-rgt" onClick={startPaaTest}>
              Next
            </button>
          </div>
        </>
      )}
      {path == 2 && (
        <>
          <div className="booster-card-cont-main">
            <div className="proficiency-status">
              Yay!
              <span style={{ display: "block" }}>
                {`You are proficient in the topic “${paaData?.data?.topic_name}”.
                  Time to achieve mastery!`}
              </span>
            </div>
            {/* <div
              className="booster-progress-container"
              style={{ margin: "0px" }}
            >
              <div>
                <Image
                  src={BoosterTree}
                  alt="Development"
                  width={250}
                  height={250}
                />
              </div>
            </div> */}

            <div className="booster-progress-container" style={{ position: "relative", margin: "0px" }}>
  {/* Top "You've Earned" and coin */}
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      top: 200,
      textAlign: "center",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "6px",
      zIndex: 2,
    }}
  >
    <span
      style={{
        fontWeight: "bold",
        fontSize: "18px",
        color: "#3EA8FF",
      }}
    >
      You’ve Earned
    </span>
    <span
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: "bold",
        fontSize: "16px",
        color: "#535353",
      }}
    >
      <Image src={coin} alt="Coin" style={{ marginRight: "6px" }} /> {coins} Coins
    </span>
  </div>
  <div>
    <Image
      src={BoosterTree}
      alt="Development"
      width={250}
      height={250}
    />
  </div>
</div>
          </div>
          <div className="btn-container">
            <button className="btn-lft" onClick={PaaReview}>
              Review my attempt
            </button>
            <button className="btn-rgt" onClick={startPaaTest}>
              Next
            </button>
          </div>
        </>
      )}
      {path == 3 && (
        <>
          <div className="v2-booster-card-cont-main">
            <div className="proficiency-status" style={{ color: "#24AD60" }}>
              Awesome!
              <span style={{ display: "block" }}>
                {`You have mastered the topic "${paaData?.data?.topic_name}" like a
              pro!`}
              </span>
            </div>
            {/* <div
              className="booster-progress-container"
              style={{ margin: "0px" }}
            >
              <div>
                <Image
                  src={BoosterTreeApple}
                  alt="Development"
                  width={250}
                  height={250}
                />
              </div>
            </div> */}
            <div className="booster-progress-container" style={{ position: "relative", margin: "0px" }}>
  {/* Top "You've Earned" and coin */}
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      top: 200,
      textAlign: "center",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "6px",
      zIndex: 2,
    }}
  >
    <span
      style={{
        fontWeight: "bold",
        fontSize: "18px",
        color: "#24AD60",
      }}
    >
      You’ve Earned
    </span>
    <span
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: "bold",
        fontSize: "16px",
        color: "#535353",
      }}
    >
      <Image src={coin} alt="Coin" style={{ marginRight: "6px" }} /> {coins} Coins
    </span>
  </div>
  <div>
    <Image
      src={BoosterTreeApple}
      alt="Development"
      width={250}
      height={250}
    />
  </div>
</div>

            <div className="btn-container">
              <button className="v2-btn-lft" onClick={startPaaTest}>
                Go to Journey
              </button>
              <button className="v2-btn-rgt" onClick={PaaReview}>
                Review my attempt
              </button>
            </div>
          </div>
        </>
      )}
      {/* {isLoader ? <LoaderPaa /> : ""} */}
      {isLoader ? <LoaderPaa /> : ""}
    </div>
  );
};
export default BoosterPaa;
