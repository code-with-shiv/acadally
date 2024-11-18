"use client"
import { useState, useEffect, useCallback } from "react";
import axiosInstance from "../auth.js";

export const useFetchSchoolData = (reqValue) => {
  const [schoolDatas, setSchoolData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchSchoolData = useCallback(async () => {
    setLoading(true);
    // console.log('axiosInstance',axiosInstance);
    try {
      const response = await axiosInstance.get("onboarding/schools/");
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
