import React from "react";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import UnlockVideo from "../../../../../public/images/studentimg/UnlockVideo.svg";
import { createPortal } from "react-dom";

const UnlockVideoPopup = ({ open, onClose, setAcadAllyProPopup }) => {
  if (!open) return null;

  return (
    createPortal(<div className="modal-overlay" style={{ zIndex: 10000 }}>
      <div className="resources-unlockVideo">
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
        <div className="notassignedpopupimg" style={{ marginTop: "70px" }}>
          <Image
            src={UnlockVideo}
            alt="PlantPopup"
            className="progress-popup-icon"
          />
        </div>
        <div className="popup-content">
          <h3
            style={{
              color: "#5E5E5E",
              marginBottom: "12px",
              fontSize: "24px",
            }}
          >
            Unlock Video!
          </h3>
          <p>Watch all videos with AcadAlly Pro.</p>
        </div>

        <div className="popup-footer">
          <button
            className="understood-btn"
            onClick={() => {
              onClose();
              setAcadAllyProPopup(true);
            }}
          >
            Upgrade
          </button>
        </div>
      </div>
    </div>, document.body)
  );
};

export default UnlockVideoPopup;
