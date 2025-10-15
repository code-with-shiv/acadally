"use client";
import React, { useEffect, useState } from "react";
import "../../../../public/style/student.css";
import BoosterPaa from "../../components/studentcomponent/BoosterPaa";
import { useSearchParams } from "next/navigation";
import axiosInstance from "../../auth";
import ChatBotOpen from "../../components/studentcomponent/modal/ChatBotOpen";
import ChatBotScreen from "../../components/studentcomponent/modal/ChatBotScreen";
import { getStudentAllyIcon } from '../../components/studentcomponent/studentapi/studentapis';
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
             
             const [allyIconUpdateTrigger, setAllyIconUpdateTrigger] = useState(0);
                 const [chatIconUrl, setChatIconUrl] = useState(null);
               const fetchAllyIcon = async () => {
                 try {
                   const iconData = await getStudentAllyIcon();
                   console.log("Current ally icon:", iconData);
                    
                   if (iconData?.status?.toLowerCase() === 'success' && iconData?.data) {
                     setChatIconUrl(iconData.data); // Set the URL from the data field
                   }
               
                   
                 } catch (error) {
                   console.error("Failed to fetch ally icon:", error);
                 }
               };
               
               
               useEffect(() => {
                   fetchAllyIcon();
               }, [allyIconUpdateTrigger]); // Runs when userData changes
               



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

    
{/* <ChatBotOpen
        aiOpen={aiOpen}
        onClick={() => setAiOpen(true)}
        // title="Chat with AI Assistant"
        ariaLabel="Toggle AI chat"
        chatIconUrl={chatIconUrl}
      />

      <ChatBotScreen isOpen={aiOpen} onToggle={() => setAiOpen(!aiOpen)} chatIconUrl={chatIconUrl} onAllyIconUpdate={() => setAllyIconUpdateTrigger(prev => prev + 1)}/> */}
        </>
  );
}
