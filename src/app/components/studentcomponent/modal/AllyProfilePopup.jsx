import React,{useState, useRef, useEffect} from "react";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import {updateAllyIcon} from '../../studentcomponent/studentapi/studentapis';
// Import ally profile images (you'll need to add these to your public/images folder)
import Mascot1 from "../../../../../public/images/studentimg/Ally1.svg";
import Mascot2 from "../../../../../public/images/studentimg/Ally2.svg";
import Mascot3 from "../../../../../public/images/studentimg/Ally3.svg";
import Mascot4 from "../../../../../public/images/studentimg/Ally4.svg";
import Mascot5 from "../../../../../public/images/studentimg/Ally5.svg";
import Mascot6 from "../../../../../public/images/studentimg/Ally6.svg";
import Mascot7 from "../../../../../public/images/studentimg/Ally7.svg";
import Mascot8 from "../../../../../public/images/studentimg/Ally8.svg";
import Mascot9 from "../../../../../public/images/studentimg/Ally9.svg";
import Mascot10 from "../../../../../public/images/studentimg/Ally10.svg";
import Mascot11 from "../../../../../public/images/studentimg/Ally11.svg";
import Mascot12 from "../../../../../public/images/studentimg/Ally12.svg";
import Mascot13 from "../../../../../public/images/studentimg/Ally13.svg";
import Mascot14 from "../../../../../public/images/studentimg/Ally14.svg";
import Mascot15 from "../../../../../public/images/studentimg/Ally15.svg";
import Mascot16 from "../../../../../public/images/studentimg/Ally16.svg";

const AllyProfilePopup = ({
  isOpen,
  onClose,
  onSelectAlly,
  selectedAllyId = "ally1",
  availableIcons = [],
  onAllyIconUpdate,
  chatIconUrl
}) => {
  // Define ally profiles with their data

  const [currentSelectedIcon, setCurrentSelectedIcon] = useState(null);
 const [isUpdating, setIsUpdating] = useState(false); // Add loading state


  const allyProfiles = [
    {
      id: "ally1",
      name: "Default Ally",
      image: Mascot1,
      backgroundColor: "#FF8A00",
      borderColor: "#FF6B35",
    },
    {
      id: "ally2",
      name: "Smart Ally",
      image: Mascot2,
      backgroundColor: "#FF8B04",
      borderColor: "#FF6B35",
    },
    {
      id: "ally3",
      name: "Cool Ally",
      image: Mascot3,
      backgroundColor: "#8FA6FF",
      borderColor: "#6366F1",
    },
    {
      id: "ally4",
      name: "Ninja Ally",
      image: Mascot4,
      backgroundColor: "#3B525E",
      borderColor: "#1F2937",
    },
    {
      id: "ally5",
      name: "Fire Ally",
      image: Mascot5,
      backgroundColor: "#FF2F00",
      borderColor: "#EF4444",
    },
    {
      id: "ally6",
      name: "Pink Ally",
      image: Mascot6,
      backgroundColor: "#FFA0E0",
      borderColor: "#EC4899",
    },
    {
      id: "ally7",
      name: "Dark Ally",
      image: Mascot7,
      backgroundColor: "#3B3A3A",
      borderColor: "#1F2937",
    },
    {
      id: "ally8",
      name: "Hero Ally",
      image: Mascot8,
      backgroundColor: "#F48080",
      borderColor: "#DC2626",
    },
    {
      id: "ally9",
      name: "Sky Ally",
      image: Mascot9,
      backgroundColor: "#74E1E6",
      borderColor: "#06B6D4",
    },
    {
      id: "ally10",
      name: "Dragon Ally",
      image: Mascot10,
      backgroundColor: "#FF7DAA",
      borderColor: "#fd518dff",
    },
    {
      id: "ally11",
      name: "Ocean Ally",
      image: Mascot11,
      backgroundColor: "#32A7FB",
      borderColor: "#3B82F6",
    },
    {
      id: "ally12",
      name: "Builder Ally",
      image: Mascot12,
      backgroundColor: "#199149",
      borderColor: "#10B981",
    },
    {
      id: "ally13",
      name: "Moon Ally",
      image: Mascot13,
      backgroundColor: "#071896",
      borderColor: "#1E1B4B",
    },
    {
      id: "ally14",
      name: "Shadow Ally",
      image: Mascot14,
      backgroundColor: "#7700ffff",
      borderColor: "#6004caff",
    },
    {
      id: "ally15",
      name: "Battle Ally",
      image: Mascot15,
      backgroundColor: "#8E0018",
      borderColor: "#7C2D12",
    },
    {
      id: "ally16",
      name: "Rainbow Ally",
      image: Mascot16,
      backgroundColor: "#F3B539",
      borderColor: "#F59E0B",
    },
  ];

  // const handleAllySelect = (ally) => {
  //   onSelectAlly(ally);
  // };

    const handleAllySelect = (icon) => {

      setCurrentSelectedIcon(icon);

    // Pass the selected icon data to parent
    onSelectAlly({
      id: icon.icon_id,
      url: icon.icon_url,
      name: `Ally ${icon.icon_id}`
    });

  };



  const handleAllySelectUpload = async () => {
  try {
  
    // Check if an icon is selected
      if (!currentSelectedIcon) {
        toast.error("Please select an icon first!");
        return;
      }

      setIsUpdating(true);

    // Call the API to update the ally icon
    const response = await updateAllyIcon(currentSelectedIcon.icon_url);
    console.log("Ally icon updated successfully:", response);
     if (response?.status?.toLowerCase() == 'success') {

      // if (onAllyIconUpdate) {
        onAllyIconUpdate();
      // }

        onClose(); // Close popup on success
      } 
      
  } catch (error) {
    console.error("Error selecting ally icon:", error);
    // Handle error case - maybe show error message to user
    // You could show a toast notification here
  }finally {
      setIsUpdating(false);
    }
};

  // Get currently selected icon for display
  const selectedIcon = availableIcons.find(icon => icon.icon_id === selectedAllyId) || availableIcons[0];


  if (!isOpen) return null;

  return (
    <div className="ally-popup-overlay">
      <div
        className="ally-popup-container"
        style={{
          background:"#FF8A00",
        }}
      >
        {/* Header */}
        <div className="ally-popup-header">
          <h2 className="ally-popup-title">Pick your Ally</h2>
          <button className="ally-popup-close" onClick={onClose}>
            <RxCross2 size={24} />
          </button>
        </div>

        {/* Main Ally Display */}
        <div className="ally-popup-main">
          <div>
            <Image
            width={120}
            height={120}
            src={currentSelectedIcon?.icon_url || chatIconUrl}
              // alt="Selected Ally"
              className="ally-popup-main-icon"
            />
          </div>
        </div>

        <div className="ally-popup-content">
          {/* Ally Selection Grid */}
          <div className="ally-popup-grid">
            {availableIcons.map((icon) => (
              <div
                key={icon.icon_id}
                className={`ally-popup-option ${
                  selectedAllyId == icon.icon_id ? "selected" : ""
                }`}
                style={{
                  borderColor:"#FF8A00",
                }}
                onClick={() => handleAllySelect(icon)}
              >
                <Image
                  src={icon.icon_url}
                  alt={`Ally ${icon.icon_id}`}
                  // className="ally-popup-option-image"
                  width={50}
                  height={50}
                />
              </div>
            ))}
          </div>


          <div className="ally-popup-footer">
            <button className="understood-btn" onClick={()=>{handleAllySelectUpload()}}
              disabled={!currentSelectedIcon || isUpdating} style={{
      opacity: (!currentSelectedIcon || isUpdating) ? 0.5 : 1,
      cursor: (!currentSelectedIcon || isUpdating) ? "not-allowed" : "pointer",
      transition: "all 0.2s ease"
    }} >
             {isUpdating ? (
                <>
                  <span>Updating...</span>
                </>
              ) : "Update"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllyProfilePopup;
