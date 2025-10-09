"use client";
import React, { useEffect, useState } from "react";
import "../../../../public/style/student.css";
import BoosterRemedial from "../../components/studentcomponent/BoosterRemedial";
import { useSearchParams } from "next/navigation";
import axiosInstance from "../../auth";
import ChatBotOpen from "../../components/studentcomponent/modal/ChatBotOpen";
import ChatBotScreen from "../../components/studentcomponent/modal/ChatBotScreen";

export default function Booster() {
  const searchParams = useSearchParams();
  const idparam = searchParams.get("home");
  const [homeId, setHomeId] = useState(1);
  const [resourceValue, setResourceValue] = useState(0);
  const [pageStatus, setPageStatus] = useState("");
  const [showStaticpopup, setShowStaticpopup] = useState(0);
  const [userData, setUserData] = useState([]);
  const showstaticpopupparam = searchParams.get("showstaticpopup");
  const pagestatusparam = searchParams.get("pagestatus");
  const resourceValueparam = searchParams.get("resourceValue");
  const lu_idparam = searchParams.get("lu_id");
  const [luId, setsetluId] = useState(0);
  
             const [aiOpen, setAiOpen] = useState(false);
             
  useEffect(
    () => {
      // Set state based on query parameters
      idparam ? setHomeId(idparam) : 0;
      resourceValueparam ? setResourceValue(resourceValueparam) : 0;
      pagestatusparam ? setPageStatus(pagestatusparam) : "";
      showstaticpopupparam ? setShowStaticpopup(showstaticpopupparam) : 0;
      lu_idparam ? setsetluId(lu_idparam) : "";
    },
    [luId, idparam, resourceValueparam, pagestatusparam],
    showstaticpopupparam
  );
  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        // If no cached data, make API call
        const response = await axiosInstance.get(
          "/studentapis/fetch_user_detail"
        );
        if (response?.data?.status?.toLowerCase() == "success") {
          localStorage.setItem("userData", JSON.stringify(response.data.data));
          setUserData(response.data.data);
        }
      } catch (err) {
        console.error("Error fetching user details:", err);
      }
    };

    fetchUserDetails();
  }, []);
  return (
    <>
    <div>
      <BoosterRemedial
        homeId={homeId}
        resourceValue={resourceValue}
        pageStatus={pageStatus}
        showStaticpopup={showStaticpopup}
        luId={luId}
      />
    </div>

{/* 
<ChatBotOpen
        aiOpen={aiOpen}
        onClick={() => setAiOpen(true)}
        // title="Chat with AI Assistant"
        ariaLabel="Toggle AI chat"
      />

      <ChatBotScreen isOpen={aiOpen} onToggle={() => setAiOpen(!aiOpen)} /> */}
</>
    
  );
}
