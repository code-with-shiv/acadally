"use client";
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import backArrowImg from "../../../../public/images/studentimg/left.svg";
import popupImg from "../../../../public/images/studentimg/popup-img.svg";
import { useRouter } from "next/navigation";
import ProgressBar from "@ramonak/react-progress-bar";
import GreenCheck from "../../../../public/images/studentimg/GreenCheck.svg";
import Loader from "../../components/studentcomponent/Loader";
const AchievementsPage = ({ subjectData, typeBadge }) => {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);
  const [medalLength, setMedalLength] = useState(0);
  const [isLoader, setIsloader] = useState(false);
  const [isModalAnimating, setIsModalAnimating] = useState(false);
  const handleShowModal = () => {
    setShowModal(true);
  };
  const handleCloseModal = () => {
    setShowModal(false);
    setIsModalAnimating(false);
  };
  const handleback = () => {
    router.push(`/student/profile`);
  };

  useEffect(() => {
    if (subjectData) {
      setMedalLength(subjectData.data.medals.length);
    }
  }, [subjectData]);

  useEffect(() => {
    if (showModal) {
      // trigger enter animation on next tick
      const id = setTimeout(() => setIsModalAnimating(true), 0);
      return () => clearTimeout(id);
    }
  }, [showModal]);

  const handleChapter = (course_id, chapter_id) => {
    setIsloader(true);
    router.push(
      `/student/progresschapter?chapterid=${chapter_id}&courseid=${course_id}&typeBadge=${typeBadge}&redirectstatus=1`
    );
  };

  return (
    <div
      className="p-5 sm:px-4 sm:py-2.5 sm:mt-0 h-full overflow-y-auto scrollbar-none"
      style={{ backgroundColor: "#FFF9F2" }}
    >
      {/* Back Arrow and Title */}
      <div className="flex gap-5 sm:gap-2.5 items-center mb-5">
        <span
          className="w-10 h-10  flex items-center justify-center cursor-pointer rounded-sm"
          onClick={handleback}
          style={{ backgroundColor: "#FF8A00" }}
        >
          <Image
            src={backArrowImg}
            alt="Back"
            className="w-8 h-8 sm:w-6 sm:h-6"
            style={{ filter: "brightness(0) invert(1)" }}
          />
        </span>
        <h4 className="text-[#535353] font-bold text-2xl sm:text-xl m-0">
          You&apos;ve collected this badge in:
        </h4>
      </div>

      {/* Main Content */}
      <div className="flex gap-4 flex-col lg:flex-row">
        {/* Achievement Image - First on mobile/tablet, Right on desktop */}
        <div className="w-full lg:w-[35%] flex flex-col gap-5 text-center lg:order-2">
          {subjectData &&
            subjectData?.data &&
            subjectData?.data?.head?.length > 0 && (
              <>
                <div
                  className="bg-[url('/images/studentimg/1bg.png')] bg-contain bg-no-repeat bg-center rounded-lg w-full h-[300px] flex justify-center items-center"
                  onClick={handleShowModal}
                >
                  <div className="bg-[url('/images/studentimg/2bg.png')] bg-contain bg-no-repeat bg-center p-2.5 rounded-lg w-[70%] h-[200px] flex justify-center items-center cursor-pointer">
                    <Image
                      src={subjectData?.data?.head[0]?.icon}
                      width={80}
                      height={80}
                      alt="Achievement Image"
                      className="w-[100px] h-auto rounded"
                    />
                  </div>
                </div>
                <div className="text-center relative -top-20">
                  <p
                    className="text-5xl font-black text-white m-0"
                    style={{
                      textShadow: `
                        3px 0 orange,
                        -3px 0 orange,
                        0 3px orange,
                        0 -3px orange,
                        2px 2px orange,
                        -2px -2px orange,
                        2px -2px orange,
                        -2px 2px orange
                      `,
                    }}
                  >
                    {medalLength}
                  </p>
                  <h3 className="text-xl text-[#FF8A00] font-bold">
                    {subjectData?.data?.head[0]?.name}
                  </h3>
                  <p className="text-[#5E5E5E] font-bold">
                    {subjectData?.data?.head[0]?.info}
                  </p>
                </div>
              </>
            )}
        </div>

        {/* Badge List Container - Second on mobile/tablet, Left on desktop */}
        <div className="flex flex-col flex-wrap gap-2.5 lg:gap-4 w-full lg:w-[65%] lg:order-1">
          {/* Medals */}
          {subjectData &&
            subjectData.data &&
            subjectData?.data?.medals?.map((badge, index) => (
              <div
                key={index}
                className="flex flex-row gap-4 items-center justify-between bg-white p-2.5 rounded-lg border border-gray-200"
                style={{
                  cursor:
                    typeBadge == "rockstar" ||
                      // typeBadge == "ninja" ||
                      typeBadge == "marvel"
                      ? "pointer"
                      : "default",
                }}
                onClick={
                  typeBadge == "rockstar" ||
                    // typeBadge == "ninja" ||
                    typeBadge == "marvel"
                    ? () => handleChapter(badge.course_id, badge.chapter_id)
                    : undefined
                }
              >
                <div className="flex flex-row gap-2 lg:gap-4">
                  <div className="w-10 h-10 mr-2.5 flex items-center p-1.5 bg-[rgba(255,138,0,0.14)] rounded">
                    <Image
                      src={badge.icon}
                      alt={badge.chapter_name}
                      width={30}
                      height={30}
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h5 className="font-bold text-[#FF8A00] m-0 text-base">
                      {typeBadge == "go"
                        ? badge.z
                        : typeBadge == "book"
                          ? `${badge.count} Quizzes`
                          : badge.chapter_name}
                    </h5>
                    <p className="font-bold text-[#666666] text-[13px] m-0">
                      {badge.time}
                    </p>
                  </div>
                </div>
                <div>
                  <Image src={GreenCheck} alt="green check" />
                </div>
              </div>
            ))}

          {/* Progress Bars */}
          {subjectData &&
            subjectData.data &&
            subjectData?.data?.bar?.map((badge, index) => (
              <div
                key={index}
                className="flex flex-row gap-4 items-center justify-between bg-white p-2.5 rounded-lg border border-gray-200"
                style={{
                  cursor:
                    typeBadge == "rockstar" ||
                      // typeBadge == "ninja" ||
                      typeBadge == "marvel"
                      ? "pointer"
                      : "default",
                }}
                onClick={
                  typeBadge == "rockstar" ||
                    // typeBadge == "ninja" ||
                    typeBadge == "marvel"
                    ? () => handleChapter(badge.course_id, badge.chapter_id)
                    : undefined
                }
              >
                <div className="flex flex-row gap-2 lg:gap-4">
                  <div className="w-10 h-10 mr-2.5 flex items-center p-1.5 bg-[rgba(255,138,0,0.14)] rounded">
                    <Image
                      src={badge.icon}
                      alt={badge.chapter_name}
                      width={30}
                      height={30}
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h5 className="font-bold text-[#FF8A00] m-0 text-base">
                      {typeBadge == "go"
                        ? badge.z
                        : typeBadge == "book"
                          ? `${badge.y} Quizzes`
                          : badge.chapter_name}
                    </h5>
                    <div className="flex items-center gap-2.5">
                      <ProgressBar
                        completed={(badge.x / badge.y) * 100}
                        bgColor="#9DCA45"
                        baseBgColor="#D1D1D1"
                        height="10px"
                        borderRadius="20px"
                        isLabelVisible={false}
                        className="w-[200px] sm:w-[150px] lg:w-[300px]"
                      />
                      <div className="text-sm font-bold">
                        <span className="text-[#FF8A00]">
                          {badge.x}/{badge.y}{" "}
                        </span>
                        <span className="text-[#666666]">
                          {" "}
                          {typeBadge == "go" ? "Coins" : "Quizzes"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Modal Popup */}
      {showModal && (
        createPortal(<div style={{ body: 'overflow-hidden' }} className="backdrop-blur-sm fixed top-0 left-0 w-full h-full bg-black/20 flex justify-center items-center z-9999 text-center p-2 sm:p-4">
          <div className="bg-white p-5 rounded-[15px] max-w-[500px] max-h-[95vh] sm:max-h-[64vh] md:max-h-[70vh] overflow-y-auto">
            <div className="text-center">
              <h2 className="font-bold text-[#FF8A00]">Congratulations!</h2>
              <p className="font-bold text-[#949494]">
                You have earned a new badge!
              </p>
              <Image
                src={popupImg}
                alt="Badge Popup"
                className="w-[330px] my-5 mx-auto"
              />
              <h3 className="text-xl text-[#FF8A00] font-bold">
                {subjectData?.data?.head[0]?.name}
              </h3>
              <p className="text-[#535353] font-bold mb-5">
                Yay! You have completed all the quizzes of{" "}
                {subjectData?.data?.medals[0]?.chapter_name} .
              </p>
              <button
                className="bg-[#FF8A00] text-white border-none py-3 px-0 rounded-lg font-bold w-[90%] border border-[#CC7700] border-b-4 border-b-[#CC7700] cursor-pointer hover:bg-[#E68600]"
                onClick={handleCloseModal}
              >
                Claim
              </button>
            </div>
          </div>
        </div>, document.body)
      )}
      {isLoader ? <Loader /> : ""}
    </div>
  );
};

export default AchievementsPage;
