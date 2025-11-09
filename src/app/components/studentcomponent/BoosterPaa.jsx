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
    const url = `/student/boosterreview?booster_key=${paaData?.data?.booster_key
      }&chapterid=${paaData?.data?.chapter_id}&sectionid=${paaData?.data?.section_id
      }&courseid=${paaData?.data?.course_id}&topicid=${paaData?.data?.topic_id
      }&version=${paaData?.data?.version
      }&home=${homeId}&start=${startpaaValue}&resourceValue=${resourceValue}&pagestatus=${pageStatus}${luId ? `&lu_id=${luId}` : ""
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
    <div
      className={
        path == 3
          ? "w-full h-full min-h-screen rounded-[10px] p-[60px] bg-[url('/images/studentimg/masterScreenBg.png')] bg-cover bg-no-repeat bg-center shadow-[0_4px_10px_rgba(0,0,0,0.1)]"
          : "w-full h-full min-h-screen rounded-[10px] bg-[rgba(62,168,255,0.1)] p-[60px] bg-[url('/images/studentimg/BoosterpageBGimg.svg')] bg-cover bg-no-repeat bg-center shadow-[0_4px_10px_rgba(0,0,0,0.1)]"
      }
    >
      {path == 1 && (
        <>
          <div className="bg-gradient-to-b from-[#dff0fe] to-[#a2d4fd] border border-[#3EA8FF] text-center p-10 md:p-10 p-4 rounded-[10px] mb-10 max-w-[420px] lg:max-w-[600px] xl:max-w-[700px] mx-auto">
            <div className="text-[21px] font-extrabold text-[#3EA8FF] w-full md:w-[65%] mx-auto my-5">
              Yay!{' '}
              <span className="block text-[#535353]">
                {`You have become proficient in the topic "${paaData?.data?.topic_name}". Time to achieve mastery!`}
              </span>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-center my-8 gap-5 relative mb-8" style={{ position: 'relative', marginBottom: '32px' }}>
              <div className="flex flex-row items-center justify-center relative w-full md:w-auto">
                <div className="flex flex-col items-center w-[90px] md:w-[150px]">
                  <Image src={BostPlant} alt="Development" className="w-[48px] h-[48px] md:w-[80px] md:h-[80px] mb-2.5" />
                  <p className="text-[16px] md:text-[18px] font-bold text-[#535353]">Developing</p>
                </div>
                <div className="relative -top-[10px] md:-top-[15px] mx-2 md:mx-0">
                  <Image src={BostArrow} alt="Arrow" className="w-auto md:w-auto md:h-auto" />
                </div>
                <div className="flex flex-col items-center w-[90px] md:w-[150px]">
                  <Image src={BostTree} alt="Proficient" className="w-[48px] h-[48px] md:w-[80px] md:h-[80px] mb-2.5" />
                  <p className="text-[16px] md:text-[18px] font-bold text-[#535353]">Proficient</p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-[6px] w-full md:w-auto md:absolute md:left-0 md:right-0 md:top-[120px] text-center" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                <span className="font-bold pt-2 text-[16px] md:text-[18px] text-[#3EA8FF]">You’ve Earned</span>
                <span className="flex items-center justify-center font-bold text-[14px] md:text-[16px] text-[#535353]">
                  <Image src={coin} alt="Coin" style={{ marginRight: '6px' }} className="w-5 h-5 md:w-auto md:h-auto" /> {coins} Coins
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between mt-8 mb-5 gap-3 md:gap-0 max-w-[420px] lg:max-w-[600px] xl:max-w-[700px] mx-auto">
            <button
              className="w-full md:w-[205px] px-5 py-2.5 rounded-[5px] font-bold text-[16px] border border-[#0A8FFC] border-b-[3px] transition-opacity bg-white text-[#3EA8FF]"
              onClick={PaaReview}
            >
              Review my attempt
            </button>
            <button
              className="w-full md:w-[205px] px-5 py-2.5 rounded-[5px] font-bold text-[16px] border border-[#0A8FFC] border-b-[3px] transition-opacity bg-[#3EA8FF] text-white"
              onClick={startPaaTest}
            >
              Next
            </button>
          </div>
        </>
      )}
      {path == 2 && (
        <>
          <div className="bg-gradient-to-b from-[#dff0fe] to-[#a2d4fd] border border-[#3EA8FF] text-center p-10 md:p-10 p-4 rounded-[10px] mb-10 max-w-[420px] lg:max-w-[600px] xl:max-w-[700px] mx-auto">
            <div className="text-[21px] font-extrabold text-[#3EA8FF] w-full md:w-[65%] mx-auto my-5">
              Yay!
              <span className="block text-[#535353]">
                {`You are proficient in the topic “${paaData?.data?.topic_name}”.\n                  Time to achieve mastery!`}
              </span>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center my-8 gap-5 relative" style={{ position: 'relative', margin: '0px' }}>
              <div
                className="flex flex-col items-center gap-[6px] w-full md:w-auto md:absolute md:left-0 md:right-0 md:top-[200px] text-center"
                style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}
              >
                <span className="font-bold pt-2 text-[16px] md:text-[18px] text-[#3EA8FF]">You’ve Earned</span>
                <span className="flex items-center justify-center font-bold text-[14px] md:text-[16px] text-[#535353]">
                  <Image src={coin} alt="Coin" style={{ marginRight: '6px' }} className="w-5 h-5 md:w-auto md:h-auto" /> {coins} Coins
                </span>
              </div>
              <div>
                <Image src={BoosterTree} alt="Development" width={120} height={120} className="md:w-[250px] md:h-[250px] w-[120px] h-[120px]" />
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between mt-8 mb-5 gap-3 md:gap-0 max-w-[420px] lg:max-w-[600px] xl:max-w-[700px] mx-auto">
            <button className="w-full md:w-[205px] px-5 py-2.5 rounded-[5px] font-bold text-[16px] border border-[#0A8FFC] border-b-[3px] transition-opacity bg-white text-[#3EA8FF]" onClick={PaaReview}>
              Review my attempt
            </button>
            <button className="w-full md:w-[205px] px-5 py-2.5 rounded-[5px] font-bold text-[16px] border border-[#0A8FFC] border-b-[3px] transition-opacity bg-[#3EA8FF] text-white" onClick={startPaaTest}>
              Next
            </button>
          </div>
        </>
      )}
      {path == 3 && (
        <>
          <div className="bg-white text-center p-4 md:p-4 rounded-[10px] mb-10 max-w-[420px] lg:max-w-[600px] xl:max-w-[700px] mx-auto">
            <div className="text-[21px] font-extrabold" style={{ color: '#24AD60' }}>
              Awesome!
              <span className="block text-[#535353]">
                {`You have mastered the topic "${paaData?.data?.topic_name}" like a\n              pro!`}
              </span>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center my-8 gap-5 relative" style={{ position: 'relative', margin: '0px' }}>
              <div
                className="flex flex-col items-center gap-[6px] w-full md:w-auto md:absolute md:left-0 md:right-0 md:top-[200px] text-center"
                style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}
              >
                <span className="font-bold pt-2 text-[16px] md:text-[18px]" style={{ color: '#24AD60' }}>You’ve Earned</span>
                <span className="flex items-center justify-center font-bold text-[14px] md:text-[16px] text-[#535353]">
                  <Image src={coin} alt="Coin" style={{ marginRight: '6px' }} className="w-5 h-5 md:w-auto md:h-auto" /> {coins} Coins
                </span>
              </div>
              <div>
                <Image src={BoosterTreeApple} alt="Development" width={120} height={120} className="md:w-[250px] md:h-[250px] w-[120px] h-[120px]" />
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between mt-8 mb-5 gap-3 md:gap-0 max-w-[420px] lg:max-w-[600px] xl:max-w-[700px] mx-auto">
            <button className="w-full md:w-[205px] px-5 py-2.5 rounded-[5px] font-bold text-[16px] border border-[#07803C] border-b-[3px] transition-opacity bg-white text-[#24AD60]" onClick={startPaaTest}>
              Go to Journey
            </button>
            <button className="w-full md:w-[205px] px-5 py-2.5 rounded-[5px] font-bold text-[16px] border border-[#07803C] border-b-[3px] transition-opacity bg-[#24AD60] text-white" onClick={PaaReview}>
              Review my attempt
            </button>
          </div>
        </>
      )}
      {isLoader ? <LoaderPaa /> : ""}
    </div>
  );
};
export default BoosterPaa;
