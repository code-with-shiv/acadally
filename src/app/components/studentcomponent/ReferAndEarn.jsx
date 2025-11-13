"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import left from "../../../../public/images/studentimg/left.svg";
import { LuCopy } from "react-icons/lu";
import { FaCheck } from "react-icons/fa6";
import ReferAndEarnboy from "../../../../public/images/studentimg/referandearn.svg";
import Diamond from "../../../../public/images/studentimg/Gems.svg";
import Referandearnbigimg from "../../../../public/images/studentimg/referandearnbigimg.svg";
import Referandearnbigmobileimg from "../../../../public/images/studentimg/referandearnbigmobileimg.svg";
import FAQ from "../../../../public/images/studentimg/faqquestion.svg";
import Down from "../../../../public/images/studentimg/down.svg";
import { useRouter, useSearchParams } from "next/navigation";
import Loader from "../../components/studentcomponent/Loader";

const faqList = [
  {
    question: "Can I refer my friend who is on AcadAlly?",
    answer: `Only a user who has never subscribed to AcadAlly will be able to redeem the referral code and the associated discount. If they are on AcadAlly but have never purchased a plan before, they will be able to redeem the referral code`,
  },
  {
    question: "How many people can I refer?",
    answer: `There is no limit to the number of people you can refer someone`,
  },
  {
    question: "What’s the validity of my rewards?  ",
    answer: `Your rewards are valid for as long as you have an account on AcadAlly`,
  },
  {
    question: "What do I do with the Gems I earn?",
    answer: `You can use Gems to make purchases in the shop.`,
  },
];



const ReferAndEarn = () => {
  const router = useRouter();
  const [isLoader, setIsLoader] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);
  const referralCode = "PuXTyZ";

  const handleCopyCode = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="p-2 md:p-4 grow overflow-y-auto h-screen transition-all">
        <div className="flex gap-4 items-center mb-6">
            <button 
            aria-label="Back" 
            onClick={() => router.back()}
            className="cursor-pointer w-9 h-9 flex items-center justify-center rounded-md border-0 bg-[#FF8A00] transition-colors"
            >
            <Image src={left} alt="Back Icon" className="w-5 h-5" />
            </button>
            <h1 className="text-base md:text-xl text-[#5E5E5E] font-bold m-0">Refer and Earn</h1>
        </div>

      
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 items-stretch">
          {/* Left Card - Rewards Info */}
            <div className="flex flex-col md:flex-row gap-2 w-full lg:w-3/4 justify-around p-4 md:p-4 bg-gradient-to-b from-[#C15DFF] to-[#60B7FF] rounded-2xl shadow-lg overflow-hidden">
                <div className="text-center mx-auto md:mx-0 md:hidden">
                    <div><Image src={ReferAndEarnboy} alt="Refer and Earn Illustration"/></div>
                </div>
                <div>
                    <h2 className="text-white text-base md:text-lg text-center font-bold mb-2 md:mb-4">
                        Win Rewards for Referring your Friends.
                    </h2>
                    {/* Gem and friend refer  */}
                    <div className="bg-white rounded-xl py-2 px-6 hidden md:block">
                        <div className="flex flex-row gap-2 justify-around">
                        <div className="text-center">
                            <p className="text-[#FF8A00] font-semibold mb-2 text-sm md:text-base">
                                You get
                            </p>
                            <div className="inline-flex items-center gap-2 bg-green-100 px-4 py-1 rounded-full">
                                <span className="font-bold text-[#383838] text-xs md:text-sm">
                                    500 Gems
                                </span>
                                <span><Image src={Diamond} alt="Diamond Icon" className="w-4 h-4" /></span>
                            </div>
                        </div>
                        <div className="hidden sm:block w-px bg-[#FFB54D]"></div>
                            <div className="text-center">
                                <p className="text-orange-500 font-semibold mb-2 text-sm md:text-base">
                                    Your friend gets
                                </p>
                                <div className="inline-block">
                                <div className="bg-[#FFDFB3] px-4 py-1 rounded-full">
                                    <p className="font-bold text-[#383838] text-xs md:text-sm m-0">
                                        20% discount
                                    </p>
                                </div>
                                <p className="text-gray-600 text-xs mt-2">
                                    on Subscriptions
                                </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Card - Referral Code */}
            <div className="w-full lg:w-1/4 hidden md:block">
                <div className="bg-[#FFEACC] rounded-2xl shadow-lg px-4 py-8 border border-[#FF8A00] h-full flex flex-col justify-center">
                    <h3 className="text-[#FF8A00] text-base md:text-lg font-bold text-center mb-4">
                    Your Referral <br /> Code
                    </h3>
                    <div className="bg-white rounded-3xl px-4 py-2 shadow-sm border-2 border-orange-200">
                    <div className="flex items-center justify-between gap-3">
                        <span className="text-base md:text-lg font-bold text-gray-800 tracking-wide">
                        {referralCode}
                        </span>
                        <button
                        onClick={handleCopyCode}
                        aria-label="Copy referral code"
                        className="flex-shrink-0 p-1 rounded-lg transition-colors cursor-pointer"
                        >
                        {copied ? (
                            <FaCheck className="text-green-600 text-lg" />
                        ) : (
                            <LuCopy className="text-[#FF8A00] text-lg"/>
                        )}
                        </button>
                    </div>
                    {copied && (
                        <p className="text-green-600 text-sm mt-2 text-center">
                        Copied to clipboard!
                        </p>
                    )}
                    </div>
                </div>
            </div>
        </div>


        {/* Mobile Only Card - Rewards and Referral Code */}
        <div className="md:hidden mt-4 relative">
            <div className="bg-[#FFF5E6] rounded-3xl shadow-md border-2 border-[#FF8A00] px-5 pt-5 pb-14 relative">
                {/* Rewards Section */}
                <div className="flex justify-between items-start gap-3">
                    {/* You get */}
                    <div className="flex-1">
                        <p className="text-[#FF8A00] font-semibold text-sm mb-3">You get</p>
                        <div className="inline-flex items-center gap-2 bg-[#C8F4DD] px-4 py-2 rounded-full">
                            <Image src={Diamond} alt="Diamond Icon" className="w-5 h-5" />
                            <span className="font-bold text-[#2D2D2D] text-base">50 Gems</span>
                        </div>
                    </div>
                    
                    {/* Vertical divider */}
                    <div className="w-px bg-[#FF8A00] self-stretch my-1"></div>
                    
                    {/* Your friend gets */}
                    <div className="flex-1">
                        <p className="text-[#FF8A00] font-semibold text-sm mb-3">Your friend gets</p>
                        <div className="bg-[#FFDDB3] px-4 py-2 rounded-full inline-block">
                            <p className="font-bold text-[#2D2D2D] text-base m-0">15% discount</p>
                        </div>
                        <p className="text-[#666] text-xs mt-2">on Subscriptions</p>
                    </div>
                </div>
            </div>
            
            {/* Referral Code Button - Overlapping */}
            <div className="absolute left-1/2 -translate-x-1/2 -bottom-6 w-[60%]">
                <div className="bg-[#FF8A00] rounded-full px-6 py-2 shadow-lg">
                    <div className="flex items-center justify-between">
                        <div className="flex-1 text-center">
                            <p className="text-white text-sm font-medium m-0">Your Referral Code</p>
                            <p className="text-white text-lg font-bold tracking-wider">{referralCode}</p>
                        </div>
                        <button
                            onClick={handleCopyCode}
                            aria-label="Copy referral code"
                            className="flex-shrink-0 p-2 bg-white/20 rounded-lg transition-colors cursor-pointer"
                        >
                            {copied ? (
                                <FaCheck className="text-white text-xl" />
                            ) : (
                                <LuCopy className="text-white text-xl"/>
                            )}
                        </button>
                    </div>
                    {copied && (
                        <p className="text-white text-xs mt-2 text-center font-medium">
                            Copied to clipboard!
                        </p>
                    )}
                </div>
            </div>
        </div>


        <div className="w-full my-4 mt-10 sm:mt-4 flex justify-center">
            <Image src={Referandearnbigimg} alt="Refer and Earn Big Illustration" className="hidden sm:block"/>
            <Image src={Referandearnbigmobileimg} alt="Refer and Earn Big Mobile Illustration" className="w-full sm:hidden" />
        </div>


        {/* FAQ Section */}
        <div className="mt-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-[#5E5E5E] m-0">Frequently Asked Questions</h2>
          </div>

          <div>
            {faqList.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-md shadow-[0_0_5px_rgba(0,0,0,0.1)] mb-3 p-2 transition-transform duration-300 ease-out"
              >
                <div 
                  className="flex justify-between items-center cursor-pointer" 
                  onClick={() => toggleFAQ(index)}
                >
                  <div className="flex items-center">
                    <Image src={FAQ} alt="FAQ Icon" className="w-13" />
                    <span className="text-base font-bold ml-2 text-[#5E5E5E]">{faq.question}</span>
                  </div>
                  <Image
                    src={Down}
                    alt="Toggle"
                    className="w-5 h-5"
                    style={{
                      transform: activeIndex === index ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.3s ease",
                    }}
                  />
                </div>
                {activeIndex === index && (
                  <div className="mt-2 p-3 bg-[#fff9f2] rounded-md text-[#5E5E5E] transition-all duration-300 ease-in-out">
                    <p className="text-[#5E5E5E] text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: faq.answer }} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>


      




      {isLoader && <Loader />}

    </div>
  );
};
export default ReferAndEarn;
