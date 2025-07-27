import React, { useState, useEffect } from "react";
import Image from "next/image";
import Prepare1 from "../../../../public/images/studentimg/prepare1.svg";
import Prepare2 from "../../../../public/images/studentimg/prepare2.svg";
import { FaChevronRight} from "react-icons/fa6";
import axiosInstance from "../../auth";
import { useRouter, useSearchParams } from "next/navigation";
import Loader from "../../components/studentcomponent/Loader";

const Prepare = () =>  {
  const router = useRouter();
  const [isLoader, setIsLoader] = useState(false);


  const handleRevision = () => {
    setIsLoader(true);
    router.push(`/student/revisionzone`);
  };

  return (
    <div className="raiseAticket">
      <h2 className="progresstitle">Prepare</h2>
        <div className="prepare-cards-container">
            <div className="prepare-card" onClick={() => handleRevision()}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <Image 
                    src={Prepare1}
                    alt="Revision Zone" 
                    width={100} 
                    height={100}
                    />
                    <div className="prepare-card-content">
                        <h3 className="prepare-card-title">Revision Zone</h3>
                        <p className="prepare-card-description">
                        Revise and test yourself on multiple chapters together.
                        </p>
                    </div>
                </div>
                <FaChevronRight style={{ color: '#3EA8FF'}} />
            </div>

            {/* <div className="prepare-card" onClick={() => openFlashcard('olympiad')}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <Image 
                    src={Prepare2} 
                    alt="Olympiad Zone" 
                    width={100} 
                    height={100}
                    />
                
                    <div className="prepare-card-content">
                        <h3 className="prepare-card-title">Olympiad Zone</h3>
                        <p className="prepare-card-description">
                        Prepare for Olympiads with focused, expert-level practice.
                        </p>
                    </div>
                </div>
                <FaChevronRight style={{ color: '#FF8A00'}} />
            </div> */}
          </div>


















{/* 
 <div className="popup-overlay">
      <div className="b2c-subscription-action">
        <div className="popup-header" style={{ justifyContent: "flex-start" }}>
          <h2>Confirm Your Subscription</h2>
          <button className="close-btn" >
            <RxCross2 />
          </button>
        </div>
        <div className="subscription-content">
            <div className="subscription-card b2byear-card">
                <div className="card-right">
                    <div className="pricing-box" style={{textAlign: "center"}}>
                        <div className="original-price-container">
                            <span className="original-price">₹2,000</span>
                            <Image
                            src={Originalpriceline}
                            alt="strikethrough"
                            width={60}
                            height={8}
                            className="price-strikethrough-img"
                            />
                        </div>
                        <div className="price-current-container" style={{justifyContent: "center"}}>
                            <div className="current-price">₹999</div>
                        </div>
                    </div>
                </div>
                <div className="subscription-card-left">
                    <div className="discount-cloud-container">
                         <div className="cloud-background-with-image">
                            <Image 
                                src={BlueCloud}
                                alt="Cloud Background" 
                                width={60}
                                height={30}
                                className="cloud-background-img"
                            />
                            <div className="discount-content">
                                <div className="discount-percentage">50%</div>
                                <div className="discount-text">Discount</div>
                            </div>
                        </div>
                        <div className="countdown-timer">
                        <div className="timer-box">
                            <div className="timer-number">00</div>
                        </div>
                        <div className="timer-separator">:</div>
                        <div className="timer-box">
                            <div className="timer-number">23</div>
                        </div>
                        <div className="timer-separator">:</div>
                        <div className="timer-box">
                            <div className="timer-number">59</div>
                        </div>
                        <div className="timer-separator">:</div>
                        <div className="timer-box">
                            <div className="timer-number">59</div>
                        </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="order-summary-container">
                <h4 className="order-summary-header">Order Summary</h4>
                <div className="order-summary-content">
                <div className="order-summary-item">
                    <span className="order-item-label">Acadally Pro</span>
                    <span className="order-item-price">Rs. 2,000</span>
                </div>
                <div className="order-summary-item">
                    <span className="order-item-label">Limited Time Discount</span>
                    <span className="order-item-price order-item-discount">-Rs. 1,001</span>
                </div>
                <div className="order-summary-item">
                    <span className="order-total-label">Total</span>
                    <span className="order-total-price">Rs. 999</span>
                </div>
                </div>
            </div>

        </div>
        <div className="popup-footer">
          <button className="understood-btn" >Pay Now</button>
        </div>
      </div>
    </div>
 */}




{isLoader && <Loader />}
    </div>
  );
};

export default Prepare;
