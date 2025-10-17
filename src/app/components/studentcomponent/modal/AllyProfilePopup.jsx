import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import { updateAllyIcon } from "../../studentcomponent/studentapi/studentapis";

const AllyProfilePopup = ({
  isOpen,
  onClose,
  onSelectAlly,
  selectedAllyId = "ally1",
  availableIcons = [],
  onAllyIconUpdate,
  chatIconUrl,
}) => {
  // Define ally profiles with their data

  const [currentSelectedIcon, setCurrentSelectedIcon] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false); // Add loading state

  // Reset currentSelectedIcon when popup closes
  const handleClose = () => {
    setCurrentSelectedIcon(null); // Clear the selected icon
    onClose();
  };

  // Also reset when popup opens/closes via isOpen prop
  useEffect(() => {
    if (!isOpen) {
      setCurrentSelectedIcon(null);
    }
  }, [isOpen]);

  const handleAllySelect = (icon) => {
    setCurrentSelectedIcon(icon);
    // Pass the selected icon data to parent
    onSelectAlly({
      id: icon.icon_id,
      url: icon.icon_url,
      name: `Ally ${icon.icon_id}`,
    });
  };

  const handleAllySelectUpload = async () => {
    try {
      // Check if an icon is selected
      if (!currentSelectedIcon) {
        // toast.error("Please select an icon first!");
        return;
      }

      setIsUpdating(true);

      // Call the API to update the ally icon
      const response = await updateAllyIcon(currentSelectedIcon.icon_id);
      if (response?.status?.toLowerCase() == "success") {
        // if (onAllyIconUpdate) {
        onAllyIconUpdate();
        setCurrentSelectedIcon(null);
        onClose(); // Close popup on success
      }
    } catch (error) {
      console.error("Error selecting ally icon:", error);
      // Handle error case - maybe show error message to user
      // You could show a toast notification here
    } finally {
      setIsUpdating(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="ally-popup-overlay">
      <div
        className="ally-popup-container"
        style={{
          background:
            currentSelectedIcon?.icon_bg || chatIconUrl?.icon_bg || "#FF8A00",
          transition: "background 0.3s ease-in-out",
        }}
      >
        {/* Header */}
        <div className="ally-popup-header">
          <h2 className="ally-popup-title">Pick your Ally</h2>
          <button className="ally-popup-close" onClick={handleClose}>
            <RxCross2 size={24} />
          </button>
        </div>

        {/* Main Ally Display */}
        <div className="ally-popup-main">
          <Image
            width={120}
            height={120}
            src={currentSelectedIcon?.icon_url || chatIconUrl?.icon_url}
            // alt="Selected Ally"
            className="ally-popup-main-icon"
            style={{
              transition: "opacity 0.3s ease-in-out",
              opacity: 1,
            }}
          />
        </div>

        <div className="ally-popup-content">
          <div className="ally-popup-grid">
            {availableIcons.map((icon) => (
              <div
                key={icon.icon_id}
                className={`ally-popup-option ${
                  currentSelectedIcon?.icon_id === icon.icon_id ||
                  (!currentSelectedIcon &&
                    chatIconUrl?.icon_url === icon.icon_url)
                    ? "selected"
                    : ""
                }`}
                style={{
                  borderColor:
                    currentSelectedIcon?.icon_id === icon.icon_id ||
                    (!currentSelectedIcon &&
                      chatIconUrl?.icon_url === icon.icon_url)
                      ? icon.icon_bg
                      : "#fff",
                }}
                onClick={() => handleAllySelect(icon)}
              >
                <Image
                  src={icon.icon_url}
                  alt={`Ally ${icon.icon_id}`}
                  width={50}
                  height={50}
                />
              </div>
            ))}
          </div>

          <div className="ally-popup-footer">
            <button
              className="understood-btn"
              onClick={() => {
                handleAllySelectUpload();
              }}
              disabled={!currentSelectedIcon || isUpdating}
              style={{
                opacity: !currentSelectedIcon || isUpdating ? 0.5 : 1,
                cursor:
                  !currentSelectedIcon || isUpdating
                    ? "not-allowed"
                    : "pointer",
                transition: "all 0.2s ease",
              }}
            >
              {isUpdating ? (
                <>
                  <span>Updating...</span>
                </>
              ) : (
                "Update"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllyProfilePopup;
