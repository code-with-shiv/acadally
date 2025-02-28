"use client"
import { useState, useEffect, useCallback } from "react";
import axiosInstance from "../auth.js";
const API_SESSION_ID = process.env.NEXT_PUBLIC_ONBOARDING_SESSION_ID;
export const useFetchSchoolData = (appliedFilters,startAppliedFilters,endAppliedFilters,reqValue) => {

  const [schoolDatas, setSchoolData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchSchoolData = useCallback(async () => {
    setLoading(true);

    // `"${date}"`;
    let school_id = appliedFilters.length > 0 ? appliedFilters.join(",") : '';

    let apiUrl = `onboarding/schools/?session_id=${API_SESSION_ID}`; 
    if (school_id) {
      apiUrl += `&schoolids=${school_id}`;
    }
     if (startAppliedFilters) {
      const formattedDate1= startAppliedFilters.replace(/\//g, "-");

      apiUrl += `&start_date=${formattedDate1}`;
    } 
    if (endAppliedFilters) {
      const formattedDate2= endAppliedFilters.replace(/\//g, "-");
      apiUrl += `&end_date=${formattedDate2}`;
    }

   console.log('apiUrl',apiUrl);
    try {
      const response = await axiosInstance.get(`${apiUrl}`);
      
  
      // console.log("response11",response);
      // console.log('axiosInstance',response.config.url);
      if (response.status == 200) {
        setSchoolData(response);
      }
    } catch (err) {
      console.error("Error fetching school data:", err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [reqValue]);  // Add reqValue to dependencies

  useEffect(() => {
    fetchSchoolData();
  }, [fetchSchoolData]);

  return { schoolDatas, loading, error};
};
