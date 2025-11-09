import React, { useEffect, useRef } from "react";
import Image from "next/image";
import SuccesPopup from "../../../../../public/images/studentimg/purchaseComplete.svg";
import { createPortal } from "react-dom";

const ResourceSuccessPopupVas = ({
  isOpen,
  onClose,
  title = "Thank you for your Purchase!",
  message = "The Payment receipt has been sent to your Email Id and Mobile Number.",
  width = "450px",
  autoClose = false,
  autoCloseDelay = 3000
}) => {
  const popupRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        onClose();
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);

      // Auto close if enabled
      if (autoClose) {
        const timer = setTimeout(() => {
          onClose();
        }, autoCloseDelay);

        return () => {
          clearTimeout(timer);
          document.removeEventListener("mousedown", handleClickOutside);
        };
      }
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose, autoClose, autoCloseDelay]);

  if (!isOpen) return null;

  return (
    createPortal(<div style={{ zIndex: 10000 }} className="success-popup-overlay">
      <div
        className="success-popup"
        ref={popupRef}
        style={{ width }}
      >
        <div className="success-popup-content">
          <Image
            src={SuccesPopup}
            alt="Success Icon"
            width={300}
            height={120}
          />
          <h3>{title}</h3>
          <p>{message}</p>
        </div>
      </div>
    </div>, document.body)
  );
};

export default ResourceSuccessPopupVas;