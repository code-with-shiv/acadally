'use client';
import React, { useEffect, useState } from 'react';
import '../../../../public/style/student.css';
import BoosterPaa from '../../components/studentcomponent/BoosterPaa';
import { useSearchParams } from 'next/navigation';
import axiosInstance from "../../auth";

export default function Paa() {

    const searchParams = useSearchParams();
    const idparam = searchParams.get("id");
    const homeparam = searchParams.get("home");
    const startpaaparam = searchParams.get("start");
    const[pathId,setPathId] = useState(0);
     const [startpaaValue,setstartpaavalue] = useState(0);
    const[homeId,setHomeId] = useState(0);
 const resourceValueparam = searchParams.get("resourceValue");
     const [pageStatus, setPageStatus] = useState('');
        const pagestatusparam = searchParams.get("pagestatus");
  
    const [resourceValue, setResourceValue] = useState(0);

    useEffect(() => {
        // Set state based on query parameters
        idparam ? setPathId(idparam) : 0;
        homeparam? setHomeId(homeparam) : 0;
        startpaaparam ? setstartpaavalue(startpaaparam) : 0;
        resourceValueparam ? setResourceValue(resourceValueparam) : 0;
  pagestatusparam ? setPageStatus(pagestatusparam) : '';
      }, [idparam,startpaaparam,resourceValueparam,pagestatusparam]);
 useEffect(() => {
  const fetchUserDetails = async () => {
    try {
      // Check localStorage first
      // const cachedUserData = localStorage.getItem('userData');
      // if (cachedUserData) {
      //   setUserData(JSON.parse(cachedUserData));
      //   return;
      // }

      // If no cached data, make API call
      const response = await axiosInstance.get('/studentapis/fetch_user_detail');
      if (response.data.status == "SUCCESS") {
        // Store in localStorage
        // console.log("User data fetched and stored in localStorage:", response.data.data);
        localStorage.setItem('userData', JSON.stringify(response.data.data));
        setUserData(response.data.data);
        
      } else {
        // setError(response.data.message || "Failed to fetch user details");
      }
    } catch (err) {
      // setError(err.response?.data?.message || "Error fetching user details");
      console.error("Error fetching user details:", err);
    }
  };

  fetchUserDetails();
}, []);
      return (
    <div >
      <BoosterPaa pathId={pathId} homeId={homeId} startpaaValue={startpaaValue} resourceValue={resourceValue} pageStatus={pageStatus}/>
  </div>
  );
}
