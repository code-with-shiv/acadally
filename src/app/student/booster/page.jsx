'use client';
import React, { useEffect, useState } from 'react';
import '../../../../public/style/student.css';
import BoosterRemedial from '../../components/studentcomponent/BoosterRemedial';
import { useSearchParams } from 'next/navigation';
import axiosInstance from '../../auth';

export default function Booster() {

  const searchParams = useSearchParams();
    const idparam = searchParams.get("home");
    const[homeId,setHomeId]= useState(1);
    const [resourceValue, setResourceValue] = useState(0);
    const [pageStatus, setPageStatus] = useState('');
    const[showStaticpopup,setShowStaticpopup] = useState(0);
    const showstaticpopupparam = searchParams.get("showstaticpopup");
    const pagestatusparam = searchParams.get("pagestatus");
      const resourceValueparam = searchParams.get("resourceValue");
  useEffect(() => {
    // Set state based on query parameters
    idparam ? setHomeId(idparam) : 0;
    resourceValueparam ? setResourceValue(resourceValueparam) : 0;
    pagestatusparam ? setPageStatus(pagestatusparam) : '';
    showstaticpopupparam ? setShowStaticpopup(showstaticpopupparam) : 0;
  }, [idparam,resourceValueparam,pagestatusparam],showstaticpopupparam);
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
      <BoosterRemedial homeId={homeId} resourceValue={resourceValue} pageStatus={pageStatus} showStaticpopup={showStaticpopup}/>
  </div>
  );
}
