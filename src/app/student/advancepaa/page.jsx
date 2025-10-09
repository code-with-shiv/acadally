"use client";
import React, { useEffect, useState } from "react";
import "../../../../public/style/student.css";
import BoosterPaa from "../../components/studentcomponent/BoosterPaa";
import { useSearchParams } from "next/navigation";
import axiosInstance from "../../auth";
import ChatBotOpen from "../../components/studentcomponent/modal/ChatBotOpen";
import ChatBotScreen from "../../components/studentcomponent/modal/ChatBotScreen";

export default function Paa() {
  const searchParams = useSearchParams();
  const idparam = searchParams.get("id");
  const homeparam = searchParams.get("home");
  const startpaaparam = searchParams.get("start");
  const [pathId, setPathId] = useState(0);
  const [startpaaValue, setstartpaavalue] = useState(0);
  const [homeId, setHomeId] = useState(0);
  const resourceValueparam = searchParams.get("resourceValue");
  const [pageStatus, setPageStatus] = useState("");
  const pagestatusparam = searchParams.get("pagestatus");
  const lu_idparam = searchParams.get("lu_id");
  const [luId, setsetluId] = useState(0);
  const [resourceValue, setResourceValue] = useState(0);
  const [userData, setUserData] = useState([]);

  
             const [aiOpen, setAiOpen] = useState(false);
             

  useEffect(() => {
    // Set state based on query parameters
    idparam ? setPathId(idparam) : 0;
    homeparam ? setHomeId(homeparam) : 0;
    startpaaparam ? setstartpaavalue(startpaaparam) : 0;
    resourceValueparam ? setResourceValue(resourceValueparam) : 0;
    pagestatusparam ? setPageStatus(pagestatusparam) : "";
  }, [idparam, startpaaparam, resourceValueparam, pagestatusparam]);
  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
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
      <BoosterPaa
        pathId={pathId}
        homeId={homeId}
        startpaaValue={startpaaValue}
        resourceValue={resourceValue}
        pageStatus={pageStatus}
        luId={luId}
      />
    </div>

    
<ChatBotOpen
        aiOpen={aiOpen}
        onClick={() => setAiOpen(true)}
        // title="Chat with AI Assistant"
        ariaLabel="Toggle AI chat"
      />

      <ChatBotScreen isOpen={aiOpen} onToggle={() => setAiOpen(!aiOpen)} />
        </>
  );
}
