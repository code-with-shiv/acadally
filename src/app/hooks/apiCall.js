"use client"
import { useState, useEffect, useCallback } from "react";
import axiosInstance from "../auth.js";

export const useFetchSchoolData = (appliedFilters,startAppliedFilters,endAppliedFilters,reqValue) => {


  // if (appliedFilters) {
  //   apiUrl += `&class_id=${appliedFilters}`;
  // }
  //  if (startAppliedFilters) {
  //   apiUrl += `&class_id=${sectionId}`;
  // } 
  // if (endAppliedFilters) {
  //   apiUrl += `&class_id=${endAppliedFilters}`;
  // }

  const [schoolDatas, setSchoolData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchSchoolData = useCallback(async () => {
    setLoading(true);
    // console.log('axiosInstance',axiosInstance);
    const requestBody = {
      "schoolids":[2],
      "start_date": "24-10-2024",
      "end_date": "6-12-2024",
      "school_name": "Delhi"
    }; 
    try {
      const response = await axiosInstance.get("onboarding/schools/");

      // const response = await axiosInstance.post(`onboarding/schools/`, requestBody, {
      //   headers: {
      //     'Content-Type': 'application/json',
      //     // You can add other headers like Authorization if needed
      //     // 'Authorization': 'Bearer YOUR_TOKEN'
      //   }
      // });
  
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
