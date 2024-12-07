'use client'
import React, { useState, useEffect } from 'react';
import Header from '../../../components/Header';
import Sidebar from '../../../components/Sidebar';
import '../../../../../public/style/onboarding.css';
import StudentEdit from '../../../components/TeacherStudentList';
import { useSearchParams } from 'next/navigation';
import axios from 'axios';
import axiosInstance from '../../../auth';

export default function StudentEditPage() {

  const searchParams = useSearchParams();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const [isLoader, setIsLoader] = useState(false);
  const [schoolName, setSchoolName] = useState("");
  const [schoolCode, setSchoolCode] = useState("");
  const [schoolId, setSchoolid] = useState(0);   
  const [rolevalue, setRolevalue] = useState(0);    
  const [board, setBoard] = useState("");
  const [sectionId, setSectionId] = useState(0);
  const [callApi, setCallApi] = useState(0);
  const [allData, setAllData] = useState([]);
  const [onboardingStatusApplied, setOnboardingStatusApplied] = useState({
    sent: false,
    notSent: false,
  });
  const [sidebarActive, setSidebarActive] = useState("Schools");
  const [appliedFilters, setAppliedFilters] = useState([]); 
  const schoolNameParam = searchParams.get('schoolName');
  const schoolCodeParam = searchParams.get('schoolCode');
  const boardParam = searchParams.get('schoolBoard');
  const schoolidparam = searchParams.get('schoolEditId');
  const sectionidparam = searchParams.get('sectionId');
  const rolevalueparam = searchParams.get('rolevalue');
  // sectionId

  console.log('onboardingStatusonboardingStatussent', onboardingStatusApplied.sent);
console.log('onboardingStatusonboardingStatusnotSent', onboardingStatusApplied.notSent);


  // console.log('onboardingStatusonboardingStatussent',onboardingStatus.sent);
  // console.log('onboardingStatusonboardingStatussentnot',onboardingStatus.notsent);
  useEffect(() => {
    // Set state based on query parameters
    (schoolNameParam)? setSchoolName(schoolNameParam):'';
    (schoolCodeParam)? setSchoolCode(schoolCodeParam):'';
    (boardParam) ? setBoard(boardParam):'';
    (schoolidparam) ? setSchoolid(schoolidparam):'';
    (sectionidparam) ? setSectionId(sectionidparam):0;
    (rolevalueparam) ? setRolevalue(rolevalueparam):1;

  }, [schoolNameParam, schoolCodeParam, boardParam,schoolidparam,sectionidparam,rolevalueparam]);

  // Handle screen width change
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 925) {
        setIsSmallScreen(true); // Automatically collapse sidebar for small screens
        setIsCollapsed(true); // Collapse sidebar
      } else {
        setIsSmallScreen(false); // Enable normal functionality above 925px
        setIsCollapsed(false); // Default to expanded sidebar for large screens
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Trigger once on mount to set the initial state

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Toggle sidebar on button click (but only if not on small screen)
  const toggleSidebar = () => {
    if (!isSmallScreen) {
      setIsCollapsed(!isCollapsed);
    }
  };

  console.log('Togglingsidebar',appliedFilters);



  useEffect(() => {

    const fetchTeachersStudents = async () => {
        //     const apiUrl = sectionId > 0 
  // ? `onboarding/teachers_students/list/?school_id=${schoolId}&class_id=${sectionId}` 
  // : `onboarding/teachers_students/list/?school_id=${schoolId}`;
      // let class_id = appliedFilters.length > 0 ? appliedFilters.join(",") : '';


      // let apiUrl;
      // if(sectionId> 0){
      //   apiUrl=`onboarding/teachers_students/list/?school_id=${schoolId}&class_id=${sectionId}`
      // }else{
      //   apiUrl = `onboarding/teachers_students/list/?school_id=${schoolId}`
      // }

      // if(class_id){
      //    apiUrl=`onboarding/teachers_students/list/?school_id=${schoolId}&class_id=${class_id}`
      // }

        // onboardingStatus.sent
  // onboardingStatus.notSent
  // let status;
  // let onboarding_state;
  // if(!onboardingStatus.sent && !onboardingStatus.notSent){
  //   status = false;
  // }else if(onboardingStatus.notSent){
  //   status = true;
  //   onboarding_state = onboardingStatus.sent
  // }else if(onboardingStatus.notSent){
  //   status = true;
  //   onboarding_state = onboardingStatus.notSent
  // }

  // let status = onboardingStatusApplied.sent || onboardingStatusApplied.notSent;
  // let onboarding_state = onboardingStatusApplied.sent 
  // ? onboardingStatusApplied.sent 
  // : onboardingStatusApplied.notSent;

  let status =
  onboardingStatusApplied.sent && onboardingStatusApplied.notSent
    ? false
    : onboardingStatusApplied.sent || onboardingStatusApplied.notSent;

// let onboarding_state = onboardingStatusApplied.sent
//   ? onboardingStatusApplied.sent
//   : onboardingStatusApplied.notSent;
let onboarding_state = onboardingStatusApplied.sent 
  ? true 
  : onboardingStatusApplied.notSent 
  ? false 
  : null; 


      let class_id = appliedFilters.length > 0 ? appliedFilters.join(",") : '';

      let apiUrl = `onboarding/teachers_students/list/?school_id=${schoolId}`;

      if (sectionId > 0 && class_id) {
        apiUrl += `&class_id=${class_id}`;
      } else if (sectionId > 0) {
        apiUrl += `&class_id=${sectionId}`;
      } else if (class_id) {
        apiUrl += `&class_id=${class_id}`;
      }

      if (status) {
        apiUrl += `&onboarding_state=${onboarding_state}`;
      }
      
      setIsLoader(true);
      console.log('schoolIdschoolId',schoolId);
      console.log('apiUrlapiUrlapiUrl',apiUrl);
      try {
        // onboarding/teachers_students/list/?class_id=[32]&course_id=8&school_id=7&onboarding_state=False
        const response = await axiosInstance.get(apiUrl, {
          headers: {
            // 'Authorization': `Bearer ${token}`,  // Add Bearer token here
          },
        });

        console.log('response.testnew',response.data.data);
        console.log('schoolIdschoolId',schoolId);
        if (response.status == 200) {
          // const result = await response.json();
          console.log('response.data',response.data.data);
          setAllData(response.data.data);
          setIsLoader(false);
          // setData(result); // Store the API response data in state
        } else {
          console.error('Failed to fetch data');
          setIsLoader(false);
        }
      } catch (error) {
        console.error('Error:', error);
        setIsLoader(false);
      }
    };
if(schoolId > 0){
    fetchTeachersStudents();
}
  }, [schoolId,callApi,sectionId,appliedFilters]);
console.log('callApicallApicallApi',callApi);


  return (
    <div className='container'>
      <Sidebar isCollapsed={isCollapsed} sidebarActive={sidebarActive}/>
      <div className={`main-content ${isCollapsed ? 'expanded' : ''}`}>
        <Header toggleSidebar={toggleSidebar} />
        <main>
         <StudentEdit setCallApi={setCallApi} allData={allData} schoolId={schoolId} schoolName={schoolName} schoolCode={schoolCode} board={board} setIsLoader={setIsLoader} isLoader={isLoader} setAppliedFilters={setAppliedFilters}
            appliedFilters={appliedFilters} sectionId={sectionId} onboardingStatusApplied={onboardingStatusApplied} setOnboardingStatusApplied={setOnboardingStatusApplied} rolevalue={rolevalue}/>
        </main>
      </div>
    </div>
  );
}
