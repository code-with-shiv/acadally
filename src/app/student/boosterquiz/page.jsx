"use client";
import React, { useEffect, useState } from "react";
import "../../../../public/style/student.css";
import BoosterQuiz from "../../components/studentcomponent/BoosterQuiz";
import { useSearchParams } from "next/navigation";

export default function BoosterQuizData() {
  const searchParams = useSearchParams();
  const startpaaparam = searchParams.get("start");
  const idparam = searchParams.get("home");

  const [startpaaValue, setstartpaavalue] = useState(0);

  const [homeId, setHomeId] = useState(1);
  const resourceValueparam = searchParams.get("resourceValue");
  const [pageStatus, setPageStatus] = useState("");
  const pagestatusparam = searchParams.get("pagestatus");

  const [resourceValue, setResourceValue] = useState(0);
  const lu_idparam = searchParams.get("lu_id");
          const [luId, setsetluId] = useState(0);

  useEffect(() => {
    // Set state based on query parameters
    idparam ? setHomeId(idparam) : 0;
    startpaaparam ? setstartpaavalue(startpaaparam) : 0;
    resourceValueparam ? setResourceValue(resourceValueparam) : 0;
    pagestatusparam ? setPageStatus(pagestatusparam) : "";
    lu_idparam ? setsetluId(lu_idparam) : '';
  }, [lu_idparam,idparam, startpaaparam, pagestatusparam, resourceValueparam]);

  useEffect(() => {
    const handleContextMenu = (e) => {
      e.preventDefault();
    };
    document.addEventListener("contextmenu", handleContextMenu);
    // Cleanup listener on component unmount
    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
    };
  }, []);

  return (
    <div>
      <BoosterQuiz
        homeId={homeId}
        startpaaValue={startpaaValue}
        resourceValue={resourceValue}
        pageStatus={pageStatus}
        luId={luId}
      />
    </div>
  );
}
