"use client";
import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import SchoolTable from "../components/SchoolTable";
import Sidebar from "../components/Sidebar";
import { useFetchSchoolData } from "../hooks/apiCall.js";
import { parse } from "date-fns";
import axiosInstance from "../auth";

function Onboarding() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const [reqValue, setReqValue] = useState(0);
  const [isLoader,setIsLoader] = useState(false);
  const [sidebarActive, setSidebarActive] = useState("Schools");
  const [appliedFilters, setAppliedFilters] = useState([]); 

  const [startAppliedFilters, setStartAppliedFilters] = useState(null); 
  const [endAppliedFilters, setEndAppliedFilters] = useState(null); 

  const [classSection, setClassSection] = useState([]); 
  let formattedData = [];
  // let classSection = [];
  console.log();
console.log("appliedFilters",appliedFilters);
console.log("startAppliedFilters",startAppliedFilters ? parse(startAppliedFilters, "dd/MM/yyyy", new Date()):'check');

// const parseManualDate = (dateString) => {
//   if (!dateString) return null; // Handle null or undefined gracefully
//   const [day, month, year] = dateString.split("-").map(Number); // Split and convert to numbers
//   return new Date(year, month - 1, day); // Month is zero-based
// };

// const parsedStartDate = parseManualDate(appliedFilters?.startDate);
// console.log("Parsed Start Date (Manual):", parsedStartDate);

// console.log("endAppliedFilters",endAppliedFilters);
  const { schoolDatas, loading, error } = useFetchSchoolData(appliedFilters,startAppliedFilters,endAppliedFilters,reqValue);
  console.log('loading',loading);
  // setIsLoader(loading);
  useEffect(() => {
    setIsLoader(loading);
  }, [loading]);

  if (schoolDatas.status == 200 && schoolDatas.data.status_code == 200) {
    console.log('schoolDatas',schoolDatas);
    const formatDate = (dateString) => {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      });
    };

    if(schoolDatas.data.data.length > 0) {
    formattedData = schoolDatas.data.data.slice(0, 10).map((item) => ({
      id: item.public_id,
      name: item.school_name,
      school_shortcode: item.school_shortcode,
      school_board: item.school_board,
      classroom: item.sections
        .map((section) => section.section_name)
        .join(", "),
      students: item.total_students,
      teachers: item.total_teachers,
      date: item.school_created_on,
    }));
  }

//     const convertToValueLabel = (data) => {
//       // Check if the input is an array
//       if (!Array.isArray(data)) {
//         console.error("Input is not an array.");
//         return [];
//       }
    
//       // Convert the data
//       const formattedDataschool = data.map((item) => ({
//         value: item.public_id,
//         label: item.school_name,
//       }));
    
//       // Check if the array is empty
//       if (formattedDataschool.length === 0) {
//         console.warn("No data found.");
//         return [];
//       }
    
//       return formattedDataschool;
//     };
//     // if(classSection.length < 1){
//     classSection = convertToValueLabel(schoolDatas.data.data);
//   // }
//     // setClassSection(result);
//  console.log('classSectionclassSection',classSection);

  }
  // Handle screen width change
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 925) {
        setIsSmallScreen(true);
        setIsCollapsed(true);
      } else {
        setIsSmallScreen(false);
        setIsCollapsed(false);
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => {
    if (!isSmallScreen) {
      setIsCollapsed(!isCollapsed);
    }
  };

  console.log('checking',classSection);

  useEffect(() => {
    console.log('test')
    // setIsLoader(true);
    // let apiUrl;
    // apiUrl = `${OnboardingApiUrl}schools/${schoolId}/sections/`;
    const apiCall = async () => {
      try {
        const response = await axiosInstance.get(`onboarding/schools/filter`, {
          headers: {
            "Content-Type": "application/json",
            // Authorization: `Bearer ${yourBearerToken}`,
          },
        });

        console.log("response2",response);
        if (response.status == 200) {

          console.log('responsesection', response.data.data);

          const convertToValueLabel = (data) => {
            // Check if the input is an array
            if (!Array.isArray(data)) {
              console.error("Input is not an array.");
              return [];
            }

            // Convert the data
            const formattedData1 = data.map((item) => ({
              value: item.public_id,
              label: item.school_name,
            }));

            // Check if the array is empty
            if (formattedData1.length === 0) {
              console.warn("No data found.");
              return [];
            }

            return formattedData1;
          };
          const result1 = convertToValueLabel(response.data.data);
          setClassSection(result1);
          console.log('result1', result1);
          // setIsLoader(false);
        }
        // setIsLoader(false);
      } catch (error) {
        // setIsLoader(false);
        console.error("Error:", error);
      } finally {
      }
    };

    // if (schoolId > 0) {
      apiCall();
    // }
  }, []);

  return (
    <div className="container" sidebarActive={sidebarActive}>
      <Sidebar isCollapsed={isCollapsed} sidebarActive={sidebarActive}/>
      <div className={`main-content ${isCollapsed ? "expanded" : ""}`}>
        <Header toggleSidebar={toggleSidebar} />
        <main>
          <SchoolTable schools={formattedData} setReqValue={setReqValue} isLoader={isLoader} setIsLoader={setIsLoader} setAppliedFilters={setAppliedFilters}
            appliedFilters={appliedFilters} classSection={classSection}  startAppliedFilters={startAppliedFilters} setStartAppliedFilters={setStartAppliedFilters}endAppliedFilters={endAppliedFilters} setEndAppliedFilters={setEndAppliedFilters}/>
        </main>
      </div>
    </div>
  );
}

export default Onboarding;
