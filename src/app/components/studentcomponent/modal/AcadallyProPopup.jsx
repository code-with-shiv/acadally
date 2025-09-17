import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { RxCross2 } from "react-icons/rx";
import Feature1 from "../../../../../public/images/studentimg/Feature1.svg";
import Feature2 from "../../../../../public/images/studentimg/Feature2.svg";
import Feature3 from "../../../../../public/images/studentimg/Feature3.svg";
import Feature4 from "../../../../../public/images/studentimg/Feature4.svg";
import lockVideoIcon from "../../../../../public/images/studentimg/lockVideoIcon.svg";
import UpgradeAcadally from "../../../../../public/images/studentimg/upgradeAcadally.svg";
import { readUrl } from "../../../components/studentcomponent/studentapi/videoslist";
const AcadallyProPopup = ({ open, onClose, setShowPlanPopup }) => {
  const [activeTooltip, setActiveTooltip] = useState(null);
  const [videoUrlData, setVideoUrlData] = useState(null);

  const tooltipRef = useRef(null);
  const iconRefs = useRef({});
  const handleTooltipClick = (id, e) => {
    e.stopPropagation();
    setActiveTooltip((prev) => (prev === id ? null : id));
  };
  // Close tooltip when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (tooltipRef.current && !tooltipRef.current.contains(event.target)) {
        setActiveTooltip(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (open) {
      const fetchVideoUrlData = async () => {
        try {
          const response = await readUrl();
          if (response && response.status.toLowerCase() == "success") {
            setVideoUrlData(response.data); // Store the data
          }
        } catch (error) {
          console.error("Error reading URL:", error);
        }
      };
      fetchVideoUrlData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;

  return (
    <div className="modal-overlay">
      <div className="b2c-subscription-action">
        <div className="popup-header">
          <h2></h2>
          <button
            className="close-btn"
            style={{ top: "0px" }}
            onClick={onClose}
          >
            <RxCross2 />
          </button>
        </div>
        <Image src={UpgradeAcadally} alt="PlantPopup" className="acdallyProUpgrade-img" />
        <h3 className="upgrade-description">
          Achieving mastery is about to become a lot{" "}
          <span style={{ color: "#FF8A00" }}>easier</span> with access to all
          premium content and features.
        </h3>
        <div className="features-container">
          <h3 className="features-title">With Pro, You Can:</h3>
          <div className="feature-item">
            <Image
              src={Feature1}
              alt="Video Icon"
              width={40}
              height={40}
              className="feature-icon"
            />
            <div className="feature-content">
              <h4 className="feature-title">Get Unlimited Video Access</h4>
              <p className="feature-description">
                <div
                  className="resourceDescriptionText"
                  style={{ display: "inline" }}
                >
                  <span
                    ref={(el) => (iconRefs.current["videos-tooltip-1"] = el)}
                    onClick={(e) => handleTooltipClick("videos-tooltip-1", e)}
                    style={{
                      cursor: "pointer",
                      textDecoration: "underline",
                      color: "#949494",
                      fontWeight: 700,
                      marginRight: "5px",
                    }}
                  >
                    {videoUrlData?.lu_name?.length} bite-sized Videos
                  </span>
                  {activeTooltip === "videos-tooltip-1" && (
                    <div className="locktooltip-container-click">
                      <div
                        className="locktooltip-click1"
                        ref={tooltipRef}
                        style={{
                          top: "15px",
                          left: "0px",
                          position: "absolute",
                          zIndex: 1000,
                        }}
                      >
                        <div className="locktooltip-content-video">
                          {videoUrlData?.lu_name?.map((luName, index) => (
                            <div className="locktooltip-row" key={index}>
                              <div className="locktooltip-icon">
                                <Image
                                  src={lockVideoIcon}
                                  alt="Video Icon"
                                  width={15}
                                  height={15}
                                />
                              </div>
                              <span className="locktooltip-text">
                                {luName && luName.length > 60
                                  ? `${luName.substring(0, 60)}...`
                                  : luName}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                and
                <div
                  className="resourceDescriptionText"
                  style={{ display: "inline" }}
                >
                  <span
                    ref={(el) => (iconRefs.current["videos-tooltip-2"] = el)}
                    onClick={(e) => handleTooltipClick("videos-tooltip-2", e)}
                    style={{
                      cursor: "pointer",
                      textDecoration: "underline",
                      color: "#949494",
                      fontWeight: 700,
                      marginLeft: "5px",
                    }}
                  >
                    {videoUrlData?.topic_list?.length} long-form Videos
                  </span>
                  {activeTooltip === "videos-tooltip-2" && (
                    <div className="locktooltip-container-click">
                      <div
                        className="locktooltip-click2"
                        ref={tooltipRef}
                        style={{
                          top: "15px",
                          right: "50px",
                          position: "absolute",
                          zIndex: 1000,
                        }}
                      >
                        <div className="locktooltip-content-video">
                          {videoUrlData?.topic_list?.map((topicName, index) => (
                            <div className="locktooltip-row" key={index}>
                              <div className="locktooltip-icon">
                                <Image
                                  src={lockVideoIcon}
                                  alt="Video Icon"
                                  width={15}
                                  height={15}
                                />
                              </div>
                              <span className="locktooltip-text">
                                {topicName && topicName.length > 60
                                  ? `${topicName.substring(0, 60)}...`
                                  : topicName}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </p>
            </div>
          </div>
          <div className="feature-item">
            <Image
              src={Feature2}
              alt="Clock Icon"
              width={40}
              height={40}
              className="feature-icon"
            />
            <div className="feature-content">
              <h4 className="feature-title">Rewatch Anytime</h4>
              <p className="feature-description">
                Learn at your pace, revisit when needed
              </p>
            </div>
          </div>
          <div className="feature-item">
            <Image
              src={Feature3}
              alt="Brain Icon"
              width={40}
              height={40}
              className="feature-icon"
            />
            <div className="feature-content">
              <h4 className="feature-title">
                Achieve Stronger Conceptual Clarity
              </h4>
              <p className="feature-description">
                Visual learning that stays with you
              </p>
            </div>
          </div>
          <div className="feature-item">
            <Image
              src={Feature4}
              alt="Calendar Icon"
              width={40}
              height={40}
              className="feature-icon"
            />
            <div className="feature-content">
              <h4 className="feature-title">1-Year Validity</h4>
              <p className="feature-description">
                Continuous access throughout the school year
              </p>
            </div>
          </div>
          <p className="terms-text">
            By proceeding, you agree to our{" "}
            <span className="terms-link">
              <Link
                style={{ color: "#ff8a00" }}
                href={"/login/term?id=1"}
                className="policy-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Terms and Conditions
              </Link>
            </span>
            .
          </p>
        </div>

        <div className="popup-footer">
          <button
            className="understood-btn"
            onClick={() => {
              onClose();
              setShowPlanPopup(true);
            }}
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default AcadallyProPopup;
