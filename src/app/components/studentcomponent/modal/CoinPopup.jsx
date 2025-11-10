"use client";
import React, { useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Coin from "../../../../../public/images/studentimg/Coin.svg";
import { FaChevronRight } from "react-icons/fa6";

const CoinPopup = ({ infoCoin, setInfoCoin }) => {
  const modalRef = useRef(null);

  const handleOverlayClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      setInfoCoin(false);
    }
  };
 
  if (!infoCoin) return null;

  return createPortal(
    <div
      className="fixed top-0 left-0 w-full h-full bg-black/50 backdrop-blur-sm flex justify-center items-center z-[10000] text-center"
      onClick={handleOverlayClick}
    >
  <div ref={modalRef} 
    className="absolute sm:relative bottom-0 sm:bottom-auto bg-white bg-[url('/images/studentimg/coin-bg.png')] bg-no-repeat bg-cover bg-center p-2 rounded-lg  sm:max-w-[500px] w-full max-h-[90vh] overflow-y-auto shadow-[0_4px_8px_rgba(0,0,0,0.2)]"
    
    >
        <div className="flex justify-center items-center mb-5 relative">
          <h2 className="text-2xl font-bold text-[#CE9000] m-0">Discovery Coins</h2>
        </div>
        <div className="flex justify-center items-center my-5 w-[70%] min-h-[150px] mx-auto bg-[url('/images/studentimg/bgspark.png')] bg-no-repeat bg-contain bg-center gap-[15px]">
          <div className="my-auto p-2 border border-[#CE9000] rounded-lg flex flex-col items-center font-bold max-h-[120px] overflow-hidden bg-[#FFF5DD]">
            <Image
              src={Coin}
              alt="Coins Icon"
              width={70}
              height={70}
              className="max-h-[100px] max-w-[100px]"
            />
          </div>
        </div>
        <div className="mt-8">
          <p className="text-sm font-bold text-[#535353] m-0">
            You can earn these by completing quizzes, levelling up your
            concepts, and reviewing your attempts.
          </p>
          <p className="text-sm font-bold text-[#CE9000] mt-2">
            The more you explore, the more coins you collect!
          </p>
        </div>
        <div className="mt-5 flex flex-col items-center">
          <button
            className="bg-gradient-to-br from-[#FFA500] to-[#FF8A00] border-none rounded-full w-[50px] h-[50px] flex justify-center items-center cursor-pointer shadow-[0_4px_12px_rgba(255,138,0,0.3)] transition-all duration-300 hover:scale-110 hover:shadow-[0_6px_16px_rgba(255,138,0,0.4)] active:scale-95"
            onClick={() => setInfoCoin(false)}
          >
            <FaChevronRight className="text-lg text-[#FFF]"/> 
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default CoinPopup;
