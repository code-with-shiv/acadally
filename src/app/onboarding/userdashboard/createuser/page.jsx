'use client'
import React, { useState, useEffect } from 'react';
import Header from '../../../components/Header';
import Sidebar from '../../../components/Sidebar';
import '../../../../../public/style/onboarding.css';
import CreateUser from '../../../components/CreateUserOneByOne';
import { useRouter, useSearchParams } from 'next/navigation';
import axios from 'axios';
import axiosInstance from '../../../auth';

export default function CreateUserOneByOne() {
    const searchParams = useSearchParams();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);


  const [schoolName, setSchoolName] = useState("");
  const [schoolCode, setSchoolCode] = useState("");
  const [schoolId, setSchoolid] = useState(0); 
  
  const [userid, setUserId] = useState(0);
  const [userRole, setUserRole] = useState('');

  const [board, setBoard] = useState("");
  const [classOptions, setClassOptions] = useState([]);
  const [classvalue, setClassvalue] = useState([]); 
  const [sectionsCourses, setSectionsCourses] = useState([]); 
  
  const schoolNameParam = searchParams.get('schoolName');
  const schoolCodeParam = searchParams.get('schoolCode');
  const boardParam = searchParams.get('schoolBoard');
  const schoolidparam = searchParams.get('schoolEditId');
  const roleParam = searchParams.get('role');
  const userparam = searchParams.get('user');
  // const router = useRouter();
  
  useEffect(() => {
    // Set state based on query parameters
    (schoolNameParam)? setSchoolName(schoolNameParam):'';
    (schoolCodeParam)? setSchoolCode(schoolCodeParam):'';
    (boardParam) ? setBoard(boardParam):'';
    (schoolidparam) ? setSchoolid(schoolidparam):'';
    (userparam) ? setUserId(userparam):'';
    (roleParam) ? setUserRole(roleParam):'';

  }, [schoolNameParam, schoolCodeParam, boardParam,schoolidparam,userparam,roleParam]); // Depend on these parameters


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

  useEffect(() => {

    let apiUrl;
    const yourBearerToken =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzI5NjA4NzM1LCJpYXQiOjE3Mjk1NzI3MzUsImp0aSI6IjBjZDc5MDEzYzJkNDRmYWFhMGMzMzEzMTdkNzgxOGM1IiwidXNlcl9pZCI6MTR9.Q3Vjh6R1fO71P6mxEsHxOrCto8wZTPlI7nlC3jDuyw0";
      apiUrl =`https://leap2.acadally.com/onboarding/schools/${schoolId}/sections_courses/`;
      // apiUrl = '/api/onboarding/schools/';  // Use proxy path
      console.log('API URL:', apiUrl);
    const apiCall = async () => {
      try {
        const response = await axiosInstance.get(apiUrl, {
          headers: {
            "Content-Type": "application/json",
            // Authorization: `Bearer ${yourBearerToken}`,
          },
        });
        console.log('test',response.data);
        if (response.status == 200) {
          // && response.data.status_code
          console.log('check',response.data);
          // console.log(response.data.data);

        //   const totalTeachers = response.data.data.total_teachers;
        //  const totalStudents = response.data.data.total_students;
          //  setTotalUser(totalTeachers + totalStudents);
        //   setTotalTeacher(totalTeachers);
        //   setTotalStudent(totalStudents);
        //   setSchoolSectionData(
        //   response.data.data.sections.map(item => ({
        //       id: item.public_id,
        //       section_name: item.section_name,
        //     //   total_teachers: totalTeachers,  // Use total_teachers from the data level
        //     //   total_students: totalStudents,  // Use total_students from the data level
        //   }))
        //   );

        //   const classOptionsdata = response.data.data.sections.map(item => ({
        //     id: item.public_id,
        //     section_name: item.section_name,
        // }))

        const classOptionsdata = [

            ...response.data.data.map(item => ({
                value: item.class_code,
                label: item.section_name,
            }))
        ];
        
        setClassOptions(classOptionsdata);

        setSectionsCourses(response.data.data);

        console.log('classOptionsdata',classOptionsdata);
        console.log('response.data.data',response.data.data);
        // console.log("isClass",isClass);
//         if(isClass){
//         const selectedSectionResult = classOptionsdata.find(item => item.label == isClass);
//         setClasslabel(selectedSectionResult);
//         const valueOnly = selectedSectionResult ? selectedSectionResult.value : null;
//         setSectionId(valueOnly);
// console.log('classOptionsdata',selectedSectionResult); 
// console.log('classOptionsvalue',valueOnly); 
//         }
        //   console.log('schoolSectionData',schoolSectionData);

        }
      } catch (error) {
        console.error("Error:", error);
      } finally {
      }
    };
    if(schoolId > 0){
    apiCall();
    }
}, [schoolId]);
console.log("classclassOptionsoption", classOptions);
  return (
    <div className='container'>
      <Sidebar isCollapsed={isCollapsed} />
      <div className={`main-content ${isCollapsed ? 'expanded' : ''}`}>
        <Header toggleSidebar={toggleSidebar} />
        <main>
          <CreateUser sectionsCourses={sectionsCourses} classOptionData={classOptions} schoolId={schoolId} schoolName={schoolName} schoolCode={schoolCode} board={board} userid={userid} userRole={userRole}/>
        </main>
      </div>
    </div>
  );
}
