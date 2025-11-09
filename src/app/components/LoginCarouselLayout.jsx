"use client";
import Image from "next/image";
import React, { useEffect } from "react";
import sliderimage from "../../../public/images/student-sliderimg1.svg";
import sliderimage2 from "../../../public/images/student-sliderimg2.svg";
import sliderimage3 from "../../../public/images/student-sliderimg3.svg";

// Import the necessary CSS files
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";

// Dynamic import of jQuery
const loadJQueryAndOwlCarousel = async () => {
    const $ = (await import("jquery")).default;
    await import("owl.carousel");

    // Make sure jQuery is available globally
    if (typeof window !== "undefined") {
        window.$ = window.jQuery = $;
    }
    return $;
};

function LoginCarouselLayout({ children }) {
    useEffect(() => {
        const initializeCarousel = async () => {
            const $ = await loadJQueryAndOwlCarousel();

            const slider1 = $("#slide-content");
            const slider2 = $("#slide-bg");

            let slider1FirstSlideIndex;
            let prevIndex = 0;

            slider1.owlCarousel({
                loop: true,
                autoplay: true,
                dots: false,
                smartSpeed: 800,
                items: 1,
                onInitialized: function (event) {
                    slider1FirstSlideIndex = event.item.index;
                },
                onTranslate: function (event) {
                    sliderSync(event);
                },
            });

            function sliderSync(event) {
                const index = event.item.index;
                const loop = event.relatedTarget.options.loop;
                const slider2CloneCount = slider2.find(".owl-item.cloned").length / 2;

                if (loop) {
                    if (index < slider1FirstSlideIndex) {
                        slider2.trigger("prev.owl.carousel");
                    } else {
                        if (
                            event.item.count === 2 &&
                            event.item.index === 2 &&
                            prevIndex === 3
                        ) {
                            slider2.trigger("next.owl.carousel");
                        } else {
                            slider2.trigger("to.owl.carousel", index - slider2CloneCount);
                        }
                    }
                    prevIndex = event.item.index;
                } else {
                    slider2.trigger("to.owl.carousel", index);
                }
            }

            slider2.owlCarousel({
                loop: true,
                nav: false,
                dots: false,
                touchDrag: false,
                mouseDrag: false,
                pullDrag: false,
                items: 1,
            });
        };

        if (typeof window !== "undefined") {
            initializeCarousel();
        }
    }, []);

    return (
        <>
            <div className="min-h-screen flex flex-col justify-center items-center p-4 relative overflow-hidden">
                <style jsx global>{`
                    /* Hide owl carousel dots across login layout */
                    .owl-dots { display: none !important; }
                `}</style>
                {/* Background Carousel */}
                <div className="owl-carousel owl-theme absolute left-0 top-0 w-full h-full z-[-1]" id="slide-bg" style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100vw',
                    height: '100vh',
                    zIndex: -1
                }}>
                    <div className="item slide" style={{
                        background: 'linear-gradient(160deg, #bfd34b 19.33%, rgba(255, 255, 255, 1) 98.06%)',
                        width: '100vw',
                        height: '100vh'
                    }}></div>
                    <div className="item slide" style={{
                        background: 'linear-gradient(160deg, #cc9f1f 19.33%, rgba(255, 255, 255, 1) 98.06%)',
                        width: '100vw',
                        height: '100vh'
                    }}></div>
                    <div className="item slide" style={{
                        background: 'linear-gradient(160deg, #ff725e 19.33%, rgba(255, 255, 255, 1) 98.06%)',
                        width: '100vw',
                        height: '100vh'
                    }}></div>
                </div>

                <div className="w-full flex flex-col sm:flex-row gap-4 relative z-10">
                    {/* Left side - 50% on small screens and up */}
                    <div className="w-full hidden sm:flex sm:w-1/2 lg:w-3/5 relative overflow-hidden">
                        {/* Content Carousel */}
                        <div className="owl-carousel owl-theme h-full flex items-start w-full relative z-10" id="slide-content">
                            <div className="item">
                                <div className="flex flex-col items-center p-4 sm:p-6 text-center max-w-xl mx-auto">
                                    <div className="mb-3">
                                        <h1 className="text-[#6c7606] text-xl md:text-2xl lg:text-3xl font-bold mb-2">Grow Smarter, Day by Day!</h1>
                                        <p className="text-white text-sm md:text-base opacity-90">
                                            See your progress unfold and feel proud of each milestone. Celebrate your journey to success!
                                        </p>
                                    </div>
                                    <div className="w-full max-w-xs sm:max-w-sm">
                                        <Image
                                            src={sliderimage}
                                            alt="Teacher and students illustration"
                                            className="w-full h-auto"
                                            priority
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="item">
                                <div className="flex flex-col items-center p-4 sm:p-6 text-center max-w-xl mx-auto">
                                    <div className="mb-3">
                                        <h1 className="text-[#866812] text-xl md:text-2xl lg:text-3xl font-bold mb-2">Find Your Academic Superpower!</h1>
                                        <p className="text-white text-sm md:text-base opacity-90">
                                            Uncover the best path for you and excel with personalized guidance. Discover the hero within your studies!
                                        </p>
                                    </div>
                                    <div className="w-full max-w-xs sm:max-w-sm">
                                        <Image
                                            src={sliderimage2}
                                            alt="Teacher and students illustration"
                                            className="w-full h-auto"
                                            priority
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="item">
                                <div className="flex flex-col items-center p-4 sm:p-6 text-center max-w-xl mx-auto">
                                    <div className="mb-3">
                                        <h1 className="text-[#b64333] text-xl md:text-2xl lg:text-3xl font-bold mb-2">Learn with Joy, Free from Judgement!</h1>
                                        <p className="text-white text-sm md:text-base opacity-90">
                                            Experience a fun and supportive environment where every mistake is a chance to grow and every effort is appreciated.
                                        </p>
                                    </div>
                                    <div className="w-full max-w-xs sm:max-w-sm">
                                        <Image
                                            src={sliderimage3}
                                            alt="Teacher and students illustration"
                                            className="w-full h-auto"
                                            priority
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right side - Content passed as children */}
                    {children}
                </div>
            </div>
        </>
    );
}

export default LoginCarouselLayout;

