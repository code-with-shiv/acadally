"use client";
import React, { useState, useMemo, useEffect } from "react";
import { useTable, useSortBy, useRowSelect } from "react-table";
import { FiFilter } from "react-icons/fi";
import { IoSearchOutline } from "react-icons/io5";
import { FaArrowLeft, FaCaretDown, FaCaretUp, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { IoAddSharp } from "react-icons/io5";
import { MdOutlineFileDownload } from "react-icons/md";
import { PiShuffleBold } from "react-icons/pi";
import { FiTrendingUp } from "react-icons/fi";
import { FiEdit3 } from "react-icons/fi";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FiCopy } from "react-icons/fi";
import Image from "next/image";
import redDelete from "../../../public/images/redDelet.svg";
import { TbCaretUpDownFilled } from "react-icons/tb";
import { useRouter } from "next/navigation";
import axiosInstance from "../auth";
import Loader from "../components/Loader";
import { saveAs } from "file-saver";
import { parse } from "json2csv";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../../../public/style/pagination.css";

const API_SESSION_ID = process.env.NEXT_PUBLIC_ONBOARDING_SESSION_ID;

export default function TeacherStudentList({
  setCallApi,
  allData,
  schoolId,
  schoolName,
  schoolCode,
  board,
  setIsLoader,
  isLoader,
  setAppliedFilters,
  appliedFilters,
  sectionId,
  onboardingStatusApplied,
  setOnboardingStatusApplied,
  emailOnboardingStatusApplied,
  setemailOnboardingStatusApplied,
  rolevalue,
  setSectionId,
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize
}) {
  const teacherCount = allData.total_teacher_count;
  const studentCount = allData.total_students_count;
  const [allStudentData, setAllStudentData] = useState([]);
  const [allTeacherData, setAllTeacherData] = useState([]);
  const [totalTeacher, setTotalTeacher] = useState(0);
  const [totalStudent, setTotalStudent] = useState(0);
  const [searchQuery, setSearchQuery] = useState(""); // Search query state
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [confirmTextAll, setConfirmTextAll] = useState("");
  const [typeDeleteAll, setTypeDeleteAll] = useState("");
  const [errorConfirmAll, setErrorConfirmAll] = useState(0);
  // Add these state variables at the top of your component
const [messageOptions, setMessageOptions] = useState({
  sms: true,
  email: true
});
  const teacherDatas = allData.teachers;
  const studentDatas = allData.students;

  const router = useRouter();
  const [classSection, setClassSection] = useState([]);
  
  // New state for storing all records
  const [allRecords, setAllRecords] = useState({
    teachers: [],
    students: []
  });
  
  // State to track if we've fetched all records for each view
  const [fetchedRecords, setFetchedRecords] = useState({
    teachers: false,
    students: false
  });

  useEffect(() => {
    setIsLoader(true);
    const apiCall = async () => {
      try {
        const response = await axiosInstance.get(
          `onboarding/schools/${schoolId}/sections_names/?session_id=${API_SESSION_ID}`,
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response.status == 200) {
          const convertToValueLabel = (data) => {
            // Check if the input is an array
            if (!Array.isArray(data)) {
              console.error("Input is not an array.");
              return [];
            }

            // Convert the data
            const formattedData = data.map((item) => ({
              value: item.public_id,
              label: item.section_name,
            }));
            // Check if the array is empty
            if (formattedData.length === 0) {
              console.warn("No data found.");
              return [];
            }
            return formattedData;
          };
          const result = convertToValueLabel(response.data.data);
          setClassSection(result);
        }
      } catch (error) {
        console.error("Error:", error);
      } finally {
      }
    };

    if (schoolId > 0) {
      apiCall();
    }
  }, [schoolId]);

  useEffect(() => {
    setTotalTeacher(teacherCount);
    setTotalStudent(studentCount);
  }, [teacherCount, studentCount]);
  useEffect(() => {
    if (teacherDatas && Array.isArray(teacherDatas)) {
      const transformedDataTeacher = teacherDatas.map((teacher) => ({
        username: teacher.user_id.username,
        userid: teacher.user_id.user_id.toString(),
        firstname: teacher.user_id.first_name,
        lastname: teacher.user_id.last_name,
        classsection:
          teacher.class_course_association.length > 0
            ? teacher.class_course_association
              .map((item) => item.class_name)
              .join(",")
            : "",
        mobilenumber: teacher.user_id.phone_number, // Assuming Indian phone numbers
        email: teacher.user_id.email,
        // onboardingstatus: teacher.onboarding_state ? "Sent" : "Not Sent",
        smsstatus : teacher.sms_state ? "Sent" : "Not Sent",
        emailstatus : teacher.email_state ? "Sent" : "Not Sent",
        roles: teacher.user_id.roles,
      }));
      setAllTeacherData(transformedDataTeacher);
    }

    if (studentDatas && Array.isArray(studentDatas)) {
      const transformedDataStudent = studentDatas.map((student) => ({
        username: student.user_id.username,
        userid: student.user_id.user_id,
        firstname: student.user_id.first_name,
        lastname: student.user_id.last_name,
        classsection: student.class_name,
        mobilenumber: student.user_id.phone_number,
        email: student.user_id.email,
        admissionid: student.admission_number,
        // onboardingstatus: student.onboarding_state ? "Sent" : "Not Sent",
        smsstatus : student.sms_state ? "Sent" : "Not Sent",
        emailstatus : student.email_state ? "Sent" : "Not Sent",
        roles: student.user_id.roles,
      }));

      setAllStudentData(transformedDataStudent);
    }
  }, [teacherDatas, studentDatas]);
  const [isTeacherView, setIsTeacherView] = useState(false); // Toggle between student and teacher view
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const toggleFilter = () => setIsFilterOpen(!isFilterOpen);

  useEffect(() => {
    setIsTeacherView(rolevalue == 2 ? true : false);
  }, [rolevalue]);

  // Filter the data based on search query - now searches across ALL records
  const filteredData = useMemo(() => {
    // Use allRecords if available, otherwise fall back to the original allData
    const dataToFilter = isTeacherView 
      ? (allRecords.teachers.length > 0 ? allRecords.teachers : allTeacherData)
      : (allRecords.students.length > 0 ? allRecords.students : allStudentData);
    
    if (!dataToFilter || dataToFilter.length === 0) return [];
    
    // Debug log
    console.log('Filtering data:', {
      isTeacherView,
      allRecordsTeachers: allRecords.teachers.length,
      allRecordsStudents: allRecords.students.length,
      allTeacherData: allTeacherData.length,
      allStudentData: allStudentData.length,
      dataToFilter: dataToFilter.length,
      searchQuery
    });
    
    // If no search query, return all data
    if (!searchQuery.trim()) return dataToFilter;
    
    const searchLower = searchQuery.toLowerCase().trim();
    return dataToFilter.filter((item) => {
      return (
        item.firstname?.toLowerCase().includes(searchLower) ||
        item.lastname?.toLowerCase().includes(searchLower) ||
        item.username?.toLowerCase().includes(searchLower) ||
        item.email?.toLowerCase().includes(searchLower) ||
        item.userid?.toString().toLowerCase().includes(searchLower)
      );
    });
  }, [searchQuery, allRecords.teachers, allRecords.students, allTeacherData, allStudentData, isTeacherView]);

  // Calculate pagination based on filtered data
  const totalFilteredItems = filteredData.length;
  const totalPages = Math.ceil(totalFilteredItems / pageSize);
  
  // Get current page data from filtered results
  const currentPageData = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return filteredData.slice(startIndex, endIndex);
  }, [filteredData, currentPage, pageSize]);

    // Fetch all records when component mounts or filters change
  const fetchAllRecords = async () => {
    const currentView = isTeacherView ? 'teachers' : 'students';
    
    // Don't fetch again if already fetched for this view
    if (fetchedRecords[currentView]) return;
    
    // Check if we already have enough data from the original allData
    const existingData = isTeacherView ? allTeacherData : allStudentData;
    if (existingData && existingData.length > 0) {
      // If we have existing data, use it and mark as fetched
      setAllRecords(prev => ({
        ...prev,
        [currentView]: existingData
      }));
      setFetchedRecords(prev => ({
        ...prev,
        [currentView]: true
      }));
      return;
    }
    
    setIsLoader(true);
    try {
      let status = onboardingStatusApplied.sent && onboardingStatusApplied.notSent
        ? false
        : onboardingStatusApplied.sent || onboardingStatusApplied.notSent;
      let onboarding_state = onboardingStatusApplied.sent
        ? true
        : onboardingStatusApplied.notSent
          ? false
          : null;
      let email_status = emailOnboardingStatusApplied.sent && emailOnboardingStatusApplied.notSent
        ? false
        : emailOnboardingStatusApplied.sent || emailOnboardingStatusApplied.notSent;
      let email_onboarding_state = emailOnboardingStatusApplied.sent
        ? true
        : emailOnboardingStatusApplied.notSent
        ? false
        : null;
      let class_id = appliedFilters.length > 0 ? appliedFilters.join(",") : "";
      
      // Build API URL for fetching all records using the correct endpoint
      let apiUrl = `/onboarding/teachers_students/list/?session_id=${API_SESSION_ID}&school_id=${schoolId}&page=1&page_size=100000`; // Large page size to get all records
      
      if (class_id) {
        apiUrl += `&class_id=${class_id}`;
      }
      if (status) {
        apiUrl += `&onboarding_state=${onboarding_state}`;
      }
      if (email_status) {
        apiUrl += `&email_onboarding_state=${email_onboarding_state}`;
      }

      const response = await axiosInstance.get(apiUrl);
      
      if (response.status === 200 && response.data) {
        // Extract data based on the current view
        let allUserData = [];
        if (isTeacherView && response.data.teachers) {
          allUserData = response.data.teachers;
        } else if (!isTeacherView && response.data.students) {
          allUserData = response.data.students;
        }
        
        // Transform the data to match your existing structure
        const transformedData = allUserData.map((user) => {
          if (isTeacherView) {
            return {
              username: user.user_id?.username || user.username,
              userid: user.user_id?.user_id?.toString() || user.user_id?.toString(),
              firstname: user.user_id?.first_name || user.first_name,
              lastname: user.user_id?.last_name || user.last_name,
              classsection: user.class_course_association?.length > 0
                ? user.class_course_association.map((item) => item.class_name).join(",")
                : user.class_name || "",
              mobilenumber: user.user_id?.phone_number || user.phone_number,
              email: user.user_id?.email || user.email,
              smsstatus: user.sms_state ? "Sent" : "Not Sent",
              emailstatus: user.email_state ? "Sent" : "Not Sent",
              roles: user.user_id?.roles || user.roles,
            };
          } else {
            return {
              username: user.user_id?.username || user.username,
              userid: user.user_id?.user_id || user.user_id,
              firstname: user.user_id?.first_name || user.first_name,
              lastname: user.user_id?.last_name || user.last_name,
              classsection: user.class_name || "",
              mobilenumber: user.user_id?.phone_number || user.phone_number,
              email: user.user_id?.email || user.email,
              admissionid: user.admission_number || "",
              smsstatus: user.sms_state ? "Sent" : "Not Sent",
              emailstatus: user.email_state ? "Sent" : "Not Sent",
              roles: user.user_id?.roles || user.roles,
            };
            }
          });

        // Update the allRecords state
        setAllRecords(prev => ({
          ...prev,
          [currentView]: transformedData
        }));
        
        // Mark this view as fetched
        setFetchedRecords(prev => ({
          ...prev,
          [currentView]: true
        }));
      }
    } catch (error) {
      console.error("Error fetching all records:", error);
      // Fallback to existing data if API fails
      setAllRecords(prev => ({
        ...prev,
        [currentView]: isTeacherView ? allTeacherData : allStudentData
      }));
    } finally {
      setIsLoader(false);
    }
  };

  // We no longer need to fetch all records since we use the existing allData prop
  // This useEffect has been removed to prevent duplicate API calls

  // Initialize allRecords with existing data when allData changes
  useEffect(() => {
    console.log('allData changed:', allData);
    if (allData && allData.teachers && allData.students) {
      console.log('Processing allData:', {
        teachersCount: allData.teachers.length,
        studentsCount: allData.students.length
      });
      
      // Transform and store the existing data
      const transformedTeachers = allData.teachers.map((teacher) => ({
        username: teacher.user_id?.username || teacher.username,
        userid: teacher.user_id?.user_id?.toString() || teacher.user_id?.toString(),
        firstname: teacher.user_id?.first_name || teacher.first_name,
        lastname: teacher.user_id?.last_name || teacher.last_name,
        classsection: teacher.class_course_association?.length > 0
          ? teacher.class_course_association.map((item) => item.class_name).join(",")
          : teacher.class_name || "",
        mobilenumber: teacher.user_id?.phone_number || teacher.phone_number,
        email: teacher.user_id?.email || teacher.email,
        smsstatus: teacher.sms_state ? "Sent" : "Not Sent",
        emailstatus: teacher.email_state ? "Sent" : "Not Sent",
        roles: teacher.user_id?.roles || teacher.roles,
      }));

      const transformedStudents = allData.students.map((student) => ({
        username: student.user_id?.username || student.username,
        userid: student.user_id?.user_id || student.user_id,
        firstname: student.user_id?.first_name || student.first_name,
        lastname: student.user_id?.last_name || student.last_name,
        classsection: student.class_name || "",
        mobilenumber: student.user_id?.phone_number || student.phone_number,
        email: student.user_id?.email || student.email,
        admissionid: student.admission_number || "",
        smsstatus: student.sms_state ? "Sent" : "Not Sent",
        emailstatus: student.email_state ? "Sent" : "Not Sent",
        roles: student.user_id?.roles || student.roles,
      }));

      console.log('Setting allRecords:', {
        teachers: transformedTeachers.length,
        teachersSample: transformedTeachers.slice(0, 2), // Show first 2 items
        students: transformedStudents.length,
        studentsSample: transformedStudents.slice(0, 2) // Show first 2 items
      });

      setAllRecords({
        teachers: transformedTeachers,
        students: transformedStudents
      });

      // Mark both views as fetched since we have the data
      setFetchedRecords({
        teachers: true,
        students: true
      });
    } else {
      console.log('allData is missing required properties:', {
        hasAllData: !!allData,
        hasTeachers: !!(allData && allData.teachers),
        hasStudents: !!(allData && allData.students),
        allDataKeys: allData ? Object.keys(allData) : []
      });
    }
  }, [allData]);

  // Reset pagination when search query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  // Clear search and reset pagination when switching between teacher and student views
  useEffect(() => {
    setSearchQuery("");
    setCurrentPage(1);
  }, [isTeacherView]);

  // Function to refresh all records when filters change
  const refreshAllRecords = () => {
    // Since we're using the existing allData prop, we just need to trigger a re-render
    // The parent component will handle fetching new data with updated filters
    setCallApi((prev) => (prev === 0 ? 1 : 0));
  };

  // Add loading state for search
  const [isSearching, setIsSearching] = useState(false);

  // Helper function to check if current view has fetched records
  const hasCurrentViewRecords = () => {
    return fetchedRecords[isTeacherView ? 'teachers' : 'students'];
  };

  // Debounced search function
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchQuery) {
        setIsSearching(true);
        // Simulate search delay for better UX
        setTimeout(() => setIsSearching(false), 300);
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const columns = useMemo(() => {
    return isTeacherView
      ? teacherColumns(
        setCallApi,
        schoolId,
        schoolName,
        schoolCode,
        board,
        setIsLoader
      )
      : studentColumns(
        setCallApi,
        schoolId,
        schoolName,
        schoolCode,
        board,
        setIsLoader
      );
  }, [isTeacherView, schoolName]);

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
    selectedFlatRows,
    state: { selectedRowIds },
  } = useTable(
    {
      columns,
      data: currentPageData, // Use currentPageData instead of filteredData
    },
    useSortBy, // Sorting hook
    useRowSelect,
    (hooks) => {
      hooks.visibleColumns.push((columns) => [
        {
          id: "selection",
          Header: ({ getToggleAllRowsSelectedProps }) => (
            <input
              type="checkbox"
              {...getToggleAllRowsSelectedProps()}
              style={{ marginLeft: "10px", marginTop: "5px" }}
            />
          ),
          Cell: ({ row }) => (
            <input
              type="checkbox"
              {...row.getToggleRowSelectedProps()}
              style={{ marginLeft: "10px", marginTop: "5px" }}
            />
          ),
        },
        ...columns,
      ]);
    }
  );

  const selectedUserIds = selectedFlatRows.map((row) => row.original.userid);
  const handleGoBack = () => {
    setIsLoader(true);
    router.back();
  };

  const handleModalClose = () => {
    setShowDeleteModal(false);
    setShowModal(false);
  };

  const handleUserActionAll = async (action) => {
    setConfirmTextAll("");
    setErrorConfirmAll(0);
    setTypeDeleteAll(action);
    setShowDeleteModal(false);
    setShowModal(true);
  };

  const handleDeleteAll = async () => {
    setIsLoader(true);
    let matchStringAll = `${typeDeleteAll} ${schoolName}`;
    if (matchStringAll == confirmTextAll) {
      try {
        let data = {
          user_ids: selectedUserIds,
          action: typeDeleteAll.toUpperCase(),
        };
        // Make the API call with axios
        const response = await axiosInstance.post(
          "onboarding/user/delete/",
          data, // data payload goes here as the second argument
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        if (response.status == 200) {
          setCallApi((prev) => (prev == 0 ? 1 : 0));
        } else {
          console.error(`Failed to ${typeDeleteAll} user`);
        }
        setIsLoader(false);
      } catch (error) {
        setIsLoader(false);
        console.error("An error occurred:", error);
      }
      setIsLoader(false);
      setShowModal(false);
    } else {
      setIsLoader(false);
      setErrorConfirmAll(1);
    }
  };
  const handleCreateUserOne = () => {
    setIsLoader(true);
    router.push(
      `/onboarding/userdashboard/createuser?schoolEditId=${schoolId}&schoolName=${schoolName}&schoolCode=${schoolCode}&schoolBoard=${board}`
    );
  };

  const handlereshuffle = () => {
    setIsLoader(true);
    router.push(
      `/onboarding/userdashboard/reshufflestudent?schoolEditId=${schoolId}&schoolName=${schoolName}&schoolCode=${schoolCode}&schoolBoard=${board}&sectionid=${sectionId}`
    );
  };

  const handlepromotion = () => {
    setIsLoader(true);
    router.push(
      `/onboarding/userdashboard/promotion?schoolEditId=${schoolId}&schoolName=${schoolName}&schoolCode=${schoolCode}&schoolBoard=${board}`
    );
  };

// Modify the messageOptions state handler
const handleMessageOptionChange = (type) => {
  setMessageOptions(prev => {
    const newState = { ...prev, [type]: !prev[type] };
    // Prevent both being unchecked
    if (!newState.sms && !newState.email) {
      return prev; // Keep previous state if attempting to uncheck both
    }
    return newState;
  });
};
  const handleExport = async () => {
    setIsLoader(true);
    let user_role = isTeacherView ? "teacher" : "student";
    
    // If we have filtered data (from search), export that instead of making a new API call
    if (searchQuery && filteredData.length > 0) {
      try {
        // Export the filtered data directly
        const csvData = parse(filteredData);
        const blob = new Blob([csvData], { type: "text/csv;charset=utf-8;" });
        saveAs(blob, `${user_role}_filtered_data.csv`);
        setIsLoader(false);
        toast.success("Data exported successfully", {
          position: "bottom-center",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
        });
        return;
      } catch (error) {
        console.error("Error exporting filtered data:", error);
        setIsLoader(false);
        toast.error("Error exporting filtered data", {
          position: "bottom-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
        });
        return;
      }
    }

    // Build parameters for the new export API
    let status =
      onboardingStatusApplied.sent && onboardingStatusApplied.notSent
        ? false
        : onboardingStatusApplied.sent || onboardingStatusApplied.notSent;

    let sms_onboarding_state = onboardingStatusApplied.sent
      ? true
      : onboardingStatusApplied.notSent
        ? false
        : false;

    let email_status =
      emailOnboardingStatusApplied.sent && emailOnboardingStatusApplied.notSent
        ? false
        : emailOnboardingStatusApplied.sent || emailOnboardingStatusApplied.notSent;

    let email_onboarding_state = emailOnboardingStatusApplied.sent
      ? true
      : emailOnboardingStatusApplied.notSent
        ? false
        : false;

    let class_id = appliedFilters.length > 0 ? appliedFilters.join(",") : "";
    
    // Use the new export API endpoint
    let apiUrl = `/onboarding/export/users/?session_id=${API_SESSION_ID}&school_id=${schoolId}&user_role=${user_role}&dumy_users=false`;
    
    if (class_id) {
      apiUrl += `&class_id=${class_id}`;
    }

    if (status) {
      apiUrl += `&sms_onboarding_state=${sms_onboarding_state}`;
    } else {
      apiUrl += `&sms_onboarding_state=false`;
    }

    if (email_status) {
      apiUrl += `&email_onboarding_state=${email_onboarding_state}`;
    } else {
      apiUrl += `&email_onboarding_state=false`;
    }
    
    try {
      // Make API call to get JSON data
      const response = await axiosInstance.get(apiUrl, {
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });
      
      // Check if response is successful
      if (response.status == 200 && response.data.status === "success") {
        // Extract the data array from the response
        const userData = response.data.data || [];
        
        if (userData.length > 0) {
          // Convert JSON data to CSV
          const csvData = parse(userData);
          // Create a Blob object and trigger download
          const blob = new Blob([csvData], { type: "text/csv;charset=utf-8;" });
          saveAs(blob, `${user_role}_data.csv`);
          setIsLoader(false);
          toast.success("Data exported successfully", {
            position: "bottom-center",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
          });
        } else {
          setIsLoader(false);
          toast.info("No data available to export", {
            position: "bottom-center",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
          });
        }
      } else {
        setIsLoader(false);
        console.error("Error fetching data:", response.status);
        toast.error("Failed to export data", {
          position: "bottom-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
        });
      }
    } catch (error) {
      setIsLoader(false);
      console.error("Error during API call:", error);
      toast.error("Error exporting data", {
        position: "bottom-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
    }
  };

  const handleOnboardingMessage = async () => {
    setIsLoader(true);
    let user_role = isTeacherView ? "teacher" : "student";
    // let users_id = selectedUserIds.length > 0 ? selectedUserIds.join(",") : "";
// Convert selectedUserIds to array if it isn't already
let user_ids = Array.isArray(selectedUserIds) ? selectedUserIds : selectedUserIds.map(id => Number(id));
    try {
      // Make API call to get user data in JSON format
      // const response = await axiosInstance.post(
      //   `onboarding/send-onboarding-message/?user_ids=${users_id}&user_role=${user_role}`
      // );
      const response = await axiosInstance.post(
        'onboarding/send-onboarding-message/',
        {
          user_ids: user_ids,
          user_role: user_role,
          sms: messageOptions.sms,
          email: messageOptions.email
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      // Check if response is successful
      if (response.status == 200) {
        // Convert JSON data to CSV
        console.log("Response data:", response?.data?.data?.cache_id);
        let cache_id = response?.data?.data?.cache_id;

        
        setIsLoader(false);
        toast.success(response.data.message, {
          position: "bottom-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
          onClose: () => { },
        });

  //       if(cache_id) {
  //         const interval = setInterval(() => {
  //           axiosInstance
  //             .get(`/onboarding/onboarding-message-status/?cache_task_id=${cache_id}`)
  //             .then((response) => {
  //               console.log('API Response:', response.data);


  //               if (response.data?.data) {
  //                 const { sms, mail,is_api_polling } = response.data.data;
  //                   console.log('SMS:', sms);
  //                   console.log('Mail:', mail);
  //                   console.log('is_api_polling:', is_api_polling);

  //                   if (isTeacherView) {
  //         setAllTeacherData(prevData => 
  //           prevData.map(user => {
  //             const userId = Number(user.userid);
  //             return {
  //               ...user,
  //               smsstatus: sms.sent.includes(userId) ? "Sent" : 
  //                         sms.not_sent.includes(userId) ? "Not Sent" : "Not Sent",
  //               emailstatus: mail.sent.includes(userId) ? "Sent" : 
  //                           mail.not_sent.includes(userId) ? "Not Sent" : "Not Sent"
  //             };
  //           })
  //         );
  //       } else {
  //   // Update student data
  //   setAllStudentData(prevData => 
  //     prevData.map(user => {
  //       const userId = Number(user.userid);
  //       return {
  //         ...user,
  //         smsstatus: sms.sent.includes(userId) ? "Sent" : 
  //                    sms.not_sent.includes(userId) ? "Not Sent" : "Not Sent",
  //         emailstatus: mail.sent.includes(userId) ? "Sent" : 
  //                     mail.not_sent.includes(userId) ? "Not Sent" : "Not Sent"
  //       };
  //     })
  //   );
  // }

  //                 // Stop polling when is_api_polling is false
  //         if (!is_api_polling) {
  //           clearInterval(interval);
  //           setIsLoader(false);
  //           // setCallApi(prev => prev === 0 ? 1 : 0);
  //         }
  //               }
  //             })
  //             .catch((error) => {
  //               console.error('API Error:', error.message);
  //               clearInterval(interval);
  //               setIsLoader(false);
  //             });
  //         }, 3000); // Call every 3 seconds

  //         // setTimeout(() => {
  //         //   clearInterval(interval);
  //         //   // setIsLoader(false);
  //         //   // setCallApi(prev => prev === 0 ? 1 : 0);
  //         // }, 10000);
  //         return () => clearInterval(interval); // Cleanup on unmount

  //       }
  // Inside your polling function, update the response handling:
if(cache_id) {
  let toastCount = 0;
  const interval = setInterval(() => {
    axiosInstance
      .get(`/onboarding/onboarding-message-status/?cache_task_id=${cache_id}`)
      .then((response) => {
        console.log('API Response:', response.data);

        if (response.data?.data) {
          const { sms, mail, is_api_polling } = response.data.data;
  //         toastCount++;

  //         // Log SMS counts
  // console.log('SMS Status:', {
  //   sent: sms?.sent?.length || 0,
  //   notSent: sms?.not_sent?.length || 0,
  //   total: selectedUserIds.length
  // });

  // // Log Email counts  
  // console.log('Email Status:', {
  //   sent: mail?.sent?.length || 0,
  //   notSent: mail?.not_sent?.length || 0,
  //   total: selectedUserIds.length
  // });
          const currentTime = new Date().getTime();

           // Show SMS progress
          //  const total = selectedUserIds.length;
          //  const smsSent = sms?.sent?.length || 0;
          // //  const smsNotSent = sms?.not_sent?.length || 0;
           
          // //  const emailTotal = selectedUserIds.length;
          //  const emailSent = mail?.sent?.length || 0;
          //  const emailNotSent = mail?.not_sent?.length || 0;

            // Show combined progress in single toast
          // toast.info( `Progress: \nSMS: ${smsSent} out of ${total} sent \nEmail: ${emailSent} out of ${total} sent`,
          //   {
          //     position: "bottom-center",
          //     autoClose: 2000,
          //     toastId: `progress-${currentTime}`,
          //     className: 'full-width-toast',
          //     style: {
          //       width: '100%',           // Make toast full width
          //       maxWidth: '100%',        // Remove max width restriction
          //       minWidth: '100%',        // Set minimum width to 100%
          //       maxHeight: '200px',      // Keep max height
          //       overflowY: 'auto',       // Keep scrolling
          //       margin: '0',             // Remove margins
          //       borderRadius: '0',       // Remove border radius for full width
          //       whiteSpace: 'pre-wrap',  // Preserve line breaks
          //       wordBreak: 'break-word', // Handle long words
          //       padding: '16px 24px',    // Add some padding
          //     },
          //   }
          // );

           // Create progress message based on selected options
           const total = selectedUserIds.length;
  let progressMessage = 'Progress:\n';
  if (messageOptions.sms) {
    const smsSent = sms?.sent?.length || 0;
    progressMessage += `SMS: ${smsSent} out of ${total} sent`;
  }
  if (messageOptions.email) {
    if (messageOptions.sms) progressMessage += '\n'; // Add line break if both options selected
    const emailSent = mail?.sent?.length || 0;
    progressMessage += `Email: ${emailSent} out of ${total} sent`;
  }

  // Show progress toast
  toast.info(progressMessage, {
    position: "bottom-center",
    autoClose: 2000,
    toastId: `progress-${currentTime}`,
    className: 'full-width-toast',
    style: {
            width: '100%',           // Make toast full width
            maxWidth: '100%',        // Remove max width restriction
            minWidth: '100%',        // Set minimum width to 100%
            maxHeight: '200px',      // Keep max height
            overflowY: 'auto',       // Keep scrolling
            margin: '0',             // Remove margins
            borderRadius: '0',       // Remove border radius for full width
            whiteSpace: 'pre-wrap',  // Preserve line breaks
            wordBreak: 'break-word', // Handle long words
            padding: '16px 24px',    // Add some padding
          },
  });

          //  toast.info(`SMS Progress: ${smsSent} out of ${smsTotal} sent`, {
          //    position: "bottom-center",
          //    autoClose: 2000,
          //    toastId: `sms-progress-${currentTime}`,
          //    className: 'full-width-toast',
          //    style: {
          //     width: '100%',           // Make toast full width
          //     maxWidth: '100%',        // Remove max width restriction
          //     minWidth: '100%',        // Set minimum width to 100%
          //     maxHeight: '200px',      // Keep max height
          //     overflowY: 'auto',       // Keep scrolling
          //     margin: '0',             // Remove margins
          //     borderRadius: '0',       // Remove border radius for full width
          //     whiteSpace: 'pre-wrap',  // Preserve line breaks
          //     wordBreak: 'break-word', // Handle long words
          //     padding: '16px 24px',    // Add some padding
          //   },
          //  });
 
           // Show Email progress
           
 
          //  toast.info(`Email Progress: ${emailSent} out of ${emailTotal} sent`, {
          //    position: "bottom-center",
          //    autoClose: 2000,
          //    toastId: `email-progress-${currentTime}`,
          //    className: 'full-width-toast',
          //    style: {
          //     width: '100%',           // Make toast full width
          //     maxWidth: '100%',        // Remove max width restriction
          //     minWidth: '100%',        // Set minimum width to 100%
          //     maxHeight: '200px',      // Keep max height
          //     overflowY: 'auto',       // Keep scrolling
          //     margin: '0',             // Remove margins
          //     borderRadius: '0',       // Remove border radius for full width
          //     whiteSpace: 'pre-wrap',  // Preserve line breaks
          //     wordBreak: 'break-word', // Handle long words
          //     padding: '16px 24px',    // Add some padding
          //   },
          //  });
          // Process SMS notifications
  //         if (sms?.sent?.length > 0) {
  //           const successUsers = isTeacherView ? 
  //             allTeacherData.filter(user => sms.sent.includes(Number(user.userid))).map(u => u.username) :
  //             allStudentData.filter(user => sms.sent.includes(Number(user.userid))).map(u => u.username);

  //           if (successUsers.length > 0) {
  //             toast.dismiss(`sms-success-${cache_id}`);
  //             toast.success(`SMS sent successfully to: ${successUsers.join(", ")}`, {
  //               position: "bottom-left",
  //               autoClose: 2000,
  //               toastId: `sms-success-${cache_id}-${currentTime}`,
  //               className: 'full-width-toast', // Add custom class
  // style: {
  //   width: '100vw',              // Use viewport width
  //   maxWidth: '100vw',           // Force full width
  //   minWidth: '100vw',           // Force full width
  //   maxHeight: '200px',
  //   margin: '0',
  //   padding: '16px 24px',
  //   borderRadius: '0',
  //   whiteSpace: 'pre-wrap',
  //   wordBreak: 'break-word',
  //   left: '0',                   // Align to left edge
  //   right: '0',                  // Align to right edge
  //   transform: 'none',           // Prevent centering transform
  // }
  //             });
  //           }
  //         }

  //         if (sms?.not_sent?.length > 0) {
  //           const failedUsers = isTeacherView ?
  //             allTeacherData.filter(user => sms.not_sent.includes(Number(user.userid))).map(u => u.username) :
  //             allStudentData.filter(user => sms.not_sent.includes(Number(user.userid))).map(u => u.username);

  //           if (failedUsers.length > 0) {
  //             toast.dismiss(`sms-error-${cache_id}`);
  //             toast.info(`Processing to send SMS to: ${failedUsers.join(", ")}`, {
  //               position: "bottom-left",
  //               autoClose: 2000,
  //               toastId: `sms-error-${cache_id}-${currentTime}`,  // Added missing comma
  //               className: 'full-width-toast', // Add custom class
  // style: {
  //   width: '100vw',              // Use viewport width
  //   maxWidth: '100vw',           // Force full width
  //   minWidth: '100vw',           // Force full width
  //   maxHeight: '200px',
  //   margin: '0',
  //   padding: '16px 24px',
  //   borderRadius: '0',
  //   whiteSpace: 'pre-wrap',
  //   wordBreak: 'break-word',
  //   left: '0',                   // Align to left edge
  //   right: '0',                  // Align to right edge
  //   transform: 'none',           // Prevent centering transform
  // }
  //             });
  //           }
  //         }

  //         // Process Email notifications
  //         if (mail?.sent?.length > 0) {
  //           const successUsers = isTeacherView ?
  //             allTeacherData.filter(user => mail.sent.includes(Number(user.userid))).map(u => u.username) :
  //             allStudentData.filter(user => mail.sent.includes(Number(user.userid))).map(u => u.username);

  //           if (successUsers.length > 0) {
  //             toast.dismiss(`email-success-${cache_id}`);
  //             toast.success(`Email sent successfully to: ${successUsers.join(", ")}`, {
  //               position: "bottom-left",
  //               autoClose: 2000,
  //               toastId: `email-success-${cache_id}-${currentTime}`,
  //               className: 'full-width-toast', // Add custom class
  // style: {
  //   width: '100vw',              // Use viewport width
  //   maxWidth: '100vw',           // Force full width
  //   minWidth: '100vw',           // Force full width
  //   maxHeight: '200px',
  //   margin: '0',
  //   padding: '16px 24px',
  //   borderRadius: '0',
  //   whiteSpace: 'pre-wrap',
  //   wordBreak: 'break-word',
  //   left: '0',                   // Align to left edge
  //   right: '0',                  // Align to right edge
  //   transform: 'none',           // Prevent centering transform
  // }
  //             });
  //           }
  //         }

  //         if (mail?.not_sent?.length > 0) {
  //           const failedUsers = isTeacherView ?
  //             allTeacherData.filter(user => mail.not_sent.includes(Number(user.userid))).map(u => u.username) :
  //             allStudentData.filter(user => mail.not_sent.includes(Number(user.userid))).map(u => u.username);

  //           if (failedUsers.length > 0) {
  //             toast.dismiss(`email-error-${cache_id}`);
  //             toast.info(`Processing to send Email to: ${failedUsers.join(", ")}`, {
  //               position: "bottom-left",
  //               autoClose: 2000,
  //               toastId: `email-error-${cache_id}-${currentTime}`,
  //               className: 'full-width-toast', // Add custom class
  // style: {
  //   width: '100vw',              // Use viewport width
  //   maxWidth: '100vw',           // Force full width
  //   minWidth: '100vw',           // Force full width
  //   maxHeight: '200px',
  //   margin: '0',
  //   padding: '16px 24px',
  //   borderRadius: '0',
  //   whiteSpace: 'pre-wrap',
  //   wordBreak: 'break-word',
  //   left: '0',                   // Align to left edge
  //   right: '0',                  // Align to right edge
  //   transform: 'none',           // Prevent centering transform
  // }
  //             });
  //           }
  //         }

           // Combine SMS and Email results
          //  const successMessages = [];
          //  const failedMessages = [];
 
          //  // Process SMS results
          //  if (sms?.sent?.length > 0) {
          //    const successSMSUsers = isTeacherView ? 
          //      allTeacherData.filter(user => sms.sent.includes(Number(user.userid))).map(u => u.username) :
          //      allStudentData.filter(user => sms.sent.includes(Number(user.userid))).map(u => u.username);
          //    if (successSMSUsers.length > 0) {
          //      successMessages.push(`SMS sent to: ${successSMSUsers.join(", ")}`);
          //    }
          //  }
 
          //  if (sms?.not_sent?.length > 0) {
          //    const failedSMSUsers = isTeacherView ?
          //      allTeacherData.filter(user => sms.not_sent.includes(Number(user.userid))).map(u => u.username) :
          //      allStudentData.filter(user => sms.not_sent.includes(Number(user.userid))).map(u => u.username);
          //    if (failedSMSUsers.length > 0) {
          //      failedMessages.push(`SMS failed for: ${failedSMSUsers.join(", ")}`);
          //    }
          //  }
 
          //  // Process Email results
          //  if (mail?.sent?.length > 0) {
          //    const successEmailUsers = isTeacherView ?
          //      allTeacherData.filter(user => mail.sent.includes(Number(user.userid))).map(u => u.username) :
          //      allStudentData.filter(user => mail.sent.includes(Number(user.userid))).map(u => u.username);
          //    if (successEmailUsers.length > 0) {
          //      successMessages.push(`Email sent to: ${successEmailUsers.join(", ")}`);
          //    }
          //  }
 
          //  if (mail?.not_sent?.length > 0) {
          //    const failedEmailUsers = isTeacherView ?
          //      allTeacherData.filter(user => mail.not_sent.includes(Number(user.userid))).map(u => u.username) :
          //      allStudentData.filter(user => mail.not_sent.includes(Number(user.userid))).map(u => u.username);
          //    if (failedEmailUsers.length > 0) {
          //      failedMessages.push(`Email failed for: ${failedEmailUsers.join(", ")}`);
          //    }
          //  }
 
          //  // Show combined success message
          //  if (successMessages.length > 0) {
          //    toast.dismiss(`success-${cache_id}`);
          //    toast.success(successMessages.join("\n"), {
          //      position: "top-rigth",
          //      autoClose: 2000,
          //      toastId: `success-${cache_id}-${currentTime}`
          //    });
          //  }
 
          //  // Show combined error message
          //  if (failedMessages.length > 0) {
          //    toast.dismiss(`error-${cache_id}`);
          //    toast.error(failedMessages.join("\n"), {
          //      position: "bottom-center", 
          //      autoClose: 2000,
          //      toastId: `error-${cache_id}-${currentTime}`
          //    });
          //  }
          // console.log("abcd", successSMS);
          // Update table data
          if (isTeacherView) {
            // setAllTeacherData(prevData => 
            //   prevData.map(user => {
            //     const userId = Number(user.userid);
            //     return {
            //       ...user,
            //       smsstatus: sms.sent.includes(userId) ? "Sent" : 
            //                 sms.not_sent.includes(userId) ? "Not Sent" : "Not Sent",
            //       emailstatus: mail.sent.includes(userId) ? "Sent" : 
            //                   mail.not_sent.includes(userId) ? "Not Sent" : "Not Sent"
            //     };
            //   })
            // );
            setAllRecords(prevData => ({
              ...prevData,
              teachers: prevData.teachers.map(user => {
                const userId = Number(user.userid);
                return {
                  ...user,
                  // Only update to "Not Sent" if user wasn't previously "Sent"
                  smsstatus: sms.sent?.includes(userId) ? "Sent" : 
                            user.smsstatus === "Sent" ? "Sent" :
                            sms.not_sent?.includes(userId) ? "Not Sent" : user.smsstatus,
                  emailstatus: mail.sent?.includes(userId) ? "Sent" : 
                              user.emailstatus === "Sent" ? "Sent" :
                              mail.not_sent?.includes(userId) ? "Not Sent" : user.emailstatus
                };
              })
            }));
          } else {
            // setAllStudentData(prevData => 
            //   prevData.map(user => {
            //     const userId = Number(user.userid);
            //     return {
            //       ...user,
            //       smsstatus: sms.sent.includes(userId) ? "Sent" : 
            //                 sms.not_sent.includes(userId) ? "Not Sent" : "Not Sent",
            //       emailstatus: mail.sent.includes(userId) ? "Sent" : 
            //                   mail.not_sent.includes(userId) ? "Not Sent" : "Not Sent"
            //     };
            //   })
            // );
            setAllRecords(prevData => ({
              ...prevData,
              students: prevData.students.map(user => {
                const userId = Number(user.userid);
                return {
                  ...user,
                  // Only update to "Not Sent" if user wasn't previously "Sent"
                  smsstatus: sms.sent?.includes(userId) ? "Sent" : 
                            user.smsstatus === "Sent" ? "Sent" :
                            sms.not_sent?.includes(userId) ? "Not Sent" : user.smsstatus,
                  emailstatus: mail.sent?.includes(userId) ? "Sent" : 
                              user.emailstatus === "Sent" ? "Sent" :
                              mail.not_sent?.includes(userId) ? "Not Sent" : user.emailstatus
                };
              })
            }));
          }

          if (!is_api_polling) {
            clearInterval(interval);
            setIsLoader(false);

    //         // Calculate total success/failure counts
    // const totalSMSSent = sms?.sent?.length || 0;
    // const totalEmailSent = mail?.sent?.length || 0;
    // const totalSelected = selectedUserIds.length;

    // Calculate total success/failure counts
  const totalSMSSent = messageOptions.sms ? (sms?.sent?.length || 0) : 0;
  const totalEmailSent = messageOptions.email ? (mail?.sent?.length || 0) : 0;
  const totalSelected = selectedUserIds.length;

  // Create success message based on selected options
  let successMessage = 'Completed!\n';
  if (messageOptions.sms) {
    successMessage += `SMS: ${totalSMSSent} out of ${totalSelected} sent successfully\n`;
  }
  if (messageOptions.email) {
    successMessage += `Email: ${totalEmailSent} out of ${totalSelected} sent successfully`;
  }

    // Show final status message
    toast.success(successMessage, 
      {
        position: "bottom-center",
        autoClose: 2000,
        toastId: `completion-${currentTime}`,
        className: 'full-width-toast',
        style: {
          width: '100%',           // Make toast full width
          maxWidth: '100%',        // Remove max width restriction
          minWidth: '100%',        // Set minimum width to 100%
          maxHeight: '200px',      // Keep max height
          overflowY: 'auto',       // Keep scrolling
          margin: '0',             // Remove margins
          borderRadius: '0',       // Remove border radius for full width
          whiteSpace: 'pre-wrap',  // Preserve line breaks
          wordBreak: 'break-word', // Handle long words
          padding: '16px 24px',    // Add some padding
        },
      }
    );
          }
        }
      })
      .catch((error) => {
        console.error('API Error:', error.message);
        toast.error(`API Error: ${error.message}`, {
          position: "bottom-center",
          autoClose: 5000
        });
        clearInterval(interval);
        setIsLoader(false);
      });
  }, 3000);

  return () => clearInterval(interval);
}
      } else {
        console.error("Error fetching data:", response.status);
      }
    } catch (error) {
      setIsLoader(false);
      let err_msg = 'Internal Server Error'
      if(error){
         err_msg =error.message;
      }
      toast.error(err_msg, {
        position: "bottom-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        onClose: () => { },
      });
      console.error("Error during API call:", error);
    }
    // setTimeout(() => {
    //   setCallApi((prev) => (prev === 0 ? 1 : 0));
    // }, 4000); // 4000 milliseconds = 4 seconds
  };

  // Update pagination logic to work with filtered data
  const totalItems = totalFilteredItems;

  // Handle page change
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  // Handle page size change
  const handlePageSizeChange = (e) => {
    let newSize;
    if (e && e.target && e.target.value) {
      newSize = parseInt(e.target.value);
    } else if (typeof e === 'number') {
      newSize = e;
    } else {
      newSize = 10;
    }
    
    setPageSize(newSize);
    setCurrentPage(1); // Reset to first page when changing page size
  };

  // Render the pagination UI
  const renderPagination = () => {
    console.log('Pagination debug:', {
      totalPages,
      totalItems,
      pageSize,
      currentPageDataLength: currentPageData.length,
      shouldShow: totalPages > 1 || totalItems > pageSize
    });
    
    if (totalPages <= 1 && totalItems <= pageSize) {
      console.log('Pagination hidden: totalPages <= 1 and totalItems <= pageSize');
      return null;
    }
    
    let pages = [];
    const maxPagesToShow = 5;
    
    if (totalPages <= maxPagesToShow) {
      pages = Array.from({ length: totalPages }, (_, i) => i + 1);
    } else {
      pages.push(1);
      
      if (currentPage > 2) {
        pages.push(currentPage - 1);
      }
      
      if (currentPage !== 1 && currentPage !== totalPages) {
        pages.push(currentPage);
      }
      
      if (currentPage < totalPages - 1) {
        pages.push(currentPage + 1);
      }
      
      pages.push(totalPages);
      
      // Remove duplicates and sort
      pages = Array.from(new Set(pages)).sort((a, b) => a - b);
      
      // Add ellipses where there are gaps 
      const pagesWithEllipses = [];
      for (let i = 0; i < pages.length; i++) {
        pagesWithEllipses.push(pages[i]);
        
        if (i < pages.length - 1 && pages[i + 1] - pages[i] > 1) {
          pagesWithEllipses.push('...');
        }
      }
      
      pages = pagesWithEllipses;
    }
    
    return (
      <div className="pagination-container">
        <div className="pagination-controls">
          <button 
            className="pagination-button"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <FaChevronLeft />
          </button>
          
          {pages.map((page, index) => 
            page === '...' ? (
              <span key={`ellipsis-${index}`} className="pagination-ellipsis">...</span>
            ) : (
              <button
                key={`page-${page}`}
                className={`pagination-number ${currentPage === page ? 'active' : ''}`}
                onClick={() => handlePageChange(page)}
              >
                {page}
              </button>
            )
          )}
          
          <button 
            className="pagination-button"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            <FaChevronRight />
          </button>
        </div>
        
        <div className="pagination-info">
          <span>
            Showing {currentPageData.length} of {totalItems} {isTeacherView ? 'teachers' : 'students'}
            {searchQuery && ` (filtered from ${isTeacherView ? allRecords.teachers.length : allRecords.students.length} total)`}
          </span>
          <select 
            value={pageSize}
            onChange={handlePageSizeChange}
            className="pagination-size-selector"
          >
            {[5, 10, 20, 50, 100, 500, 1000, 2000, 3000].map(size => (
              <option key={`size-${size}`} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>
      </div>
    );
  };

  return (
    <div className="right_content">
      {/* Header for switching between Student and Teacher View */}
      <div className="sch-creation-container">
        <div className="left-section">
          <button
            onClick={handleGoBack}
            className="link-button"
            style={{ border: "none", backgroundColor: "transparent" }}
          >
            <FaArrowLeft />
          </button>
          <span>Edit User</span>
        </div>

        <div className="right-section" style={{ width: "auto" }}>
          <button
            onClick={handleCreateUserOne}
            className="download-template-btn"
            style={{ padding: "5px 15px" }}
          >
            <IoAddSharp />
            Add User
          </button>
        </div>
      </div>
      {isFilterOpen && (
        <div className="overlay active" onClick={toggleFilter}></div>
      )}
      {isFilterOpen && (
        <FilterBox
          toggleFilter={toggleFilter}
          appliedFilters={appliedFilters}
          setAppliedFilters={setAppliedFilters}
          classOptions={classSection}
          setCallApi={setCallApi}
          sectionId={sectionId}
          onboardingStatusApplied={onboardingStatusApplied}
          setOnboardingStatusApplied={setOnboardingStatusApplied}
          emailOnboardingStatusApplied={emailOnboardingStatusApplied}
          setemailOnboardingStatusApplied={setemailOnboardingStatusApplied}
          setSectionId={setSectionId}
          setCurrentPage={setCurrentPage}
          refreshAllRecords={refreshAllRecords}
        />
      )}

      {/* Create Table Header */}
      <div className="creation-wreaper">
        <div className="create-classSection" style={{ margin: "10px 0" }}>
          <div className="class-form">
            <div
              className="school-info"
              style={{ border: "none", marginBottom: "0", paddingBottom: "0" }}
            >
              <div className="info-item">
                <span className="info-item-up">School Name</span>
                <span className="info-item-down">{schoolName}</span>
              </div>
              <div className="info-item">
                <span className="info-item-up">School Code</span>
                <span className="info-item-down">{schoolCode}</span>
              </div>
              <div className="info-item">
                <span className="info-item-up">Board</span>
                <span className="info-item-down">{board}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Toggle between Students and Teachers */}

        <div
          className="create-classSection"
          style={{ margin: "10px 0", padding: "10px 10px 0" }}
        >
          <div className="toggle-header">
            <span
              className={!isTeacherView ? "active-toggle" : ""}
              onClick={() => setIsTeacherView(false)}
              style={{ marginRight: "20px" }}
            >
              Student - {totalStudent}
            </span>

            <span
              className={isTeacherView ? "active-toggle" : ""}
              onClick={() => setIsTeacherView(true)}
              style={{ cursor: "pointer" }}
            >
              Teacher - {totalTeacher}
            </span>
          </div>
        </div>
        {/* Filter and search inputs */}
        <div className="table_head" style={{ paddingTop: "0" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
            <p>
              {isTeacherView
                ? `Total Teachers (${totalTeacher})`
                : `Total Students (${totalStudent})`}
            </p>
          </div>

          <div className="table_head_right" style={{ justifyContent: "right" }}>
            <div className="input-wrapper" style={{ top: "0", width: "28%" }}>
              <IoSearchOutline className="icon" />
              <input
                type="text"
                className="custom-input"
                placeholder="Search across all records..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                disabled={false} // Always enabled since we use existing data
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  style={{
                    position: "absolute",
                    right: "10px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "16px",
                    color: "#999"
                  }}
                  title="Clear search"
                >
                  ×
                </button>
              )}
              {isSearching && !searchQuery && (
                <div style={{ 
                  position: "absolute", 
                  right: "10px", 
                  top: "50%", 
                  transform: "translateY(-50%)",
                  fontSize: "12px",
                  color: "#666"
                }}>
                  Searching...
                </div>
              )}
            </div>

            <button
              onClick={toggleFilter}
              style={{ width: "100px", padding: "5px 10px" }}
            >
              <FiFilter style={{ fontSize: "20px" }} /> Filter
            </button>
            {isTeacherView ? null : (
              <>
                {/* handlereshuffle */}
                <button
                  onClick={handlereshuffle}
                  style={{
                    width: "125px",
                    padding: "5px 10px",
                    backgroundColor: "#FF8A00",
                    color: "#fff",
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                    textDecoration: "none",
                    borderRadius: "5px",
                  }}
                >
                  <PiShuffleBold style={{ fontSize: "20px" }} /> Reshuffle
                </button>

                <button
                  onClick={handlepromotion}
                  style={{
                    width: "125px",
                    padding: "5px 10px",
                    backgroundColor: "#FF8A00",
                    color: "#fff",
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                    textDecoration: "none",
                    borderRadius: "5px",
                  }}
                >
                  <FiTrendingUp style={{ fontSize: "20px" }} /> Promotion
                </button>
              </>
            )}
            <button
              style={{
                width: "110px",
                padding: "5px 10px",
                backgroundColor: "#FF8A00",
                color: "#fff",
              }}
              onClick={handleExport}
            >
              <MdOutlineFileDownload style={{ fontSize: "20px" }} /> Export
            </button>
          </div>
        </div>

        {/* Search Results Summary */}
        {searchQuery && hasCurrentViewRecords() && (
          <div style={{ 
            padding: "10px", 
            backgroundColor: "#f5f5f5", 
            borderRadius: "5px", 
            marginBottom: "10px",
            fontSize: "14px",
            color: "#666"
          }}>
            Search results for {searchQuery}: {totalFilteredItems} {isTeacherView ? 'teachers' : 'students'} found
            {totalFilteredItems !== (isTeacherView ? allRecords.teachers.length : allRecords.students.length) && (
              <span style={{ marginLeft: "10px", color: "#999" }}>
                (from {isTeacherView ? allRecords.teachers.length : allRecords.students.length} total)
              </span>
            )}
          </div>
        )}
        
        {/* Loading State for Records */}
        {!hasCurrentViewRecords() && (
          <div style={{ 
            padding: "15px", 
            backgroundColor: "#fff3cd", 
            borderRadius: "5px", 
            marginBottom: "10px",
            fontSize: "14px",
            color: "#856404",
            border: "1px solid #ffeaa7",
            textAlign: "center"
          }}>
            🔄 Loading {isTeacherView ? 'teachers' : 'students'}... Please wait.
          </div>
        )}

        {/* Table Content */}
        <div
          className="table-wrapper"
          style={{ maxHeight: "calc(100vh - 200px)" }}
        >
          {hasCurrentViewRecords() && (
            <table {...getTableProps()} className="table">
            <thead>
              {headerGroups.map((headerGroup, headerGroupIndex) => (
                <tr
                  {...headerGroup.getHeaderGroupProps()}
                  key={headerGroupIndex}
                >
                  {headerGroup.headers.map((column, columnIndex) => (
                    <th
                      {...column.getHeaderProps(column.getSortByToggleProps())}
                      key={columnIndex}
                    >
                      <div className="th-content">
                        {column.render("Header")}
                        {/* Only show sorting icons for specific columns */}
                        {[
                          "firstname",
                          "lastname",
                          "classsection",
                          "email",
                        ].includes(column.id) && (
                            <>
                              {column.isSorted ? (
                                column.isSortedDesc ? (
                                  <FaCaretDown />
                                ) : (
                                  <FaCaretUp />
                                )
                              ) : (
                                <TbCaretUpDownFilled />
                              )}
                            </>
                          )}
                      </div>
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody {...getTableBodyProps()} className="tbody_scroll">
              {rows.map((row, rowIndex) => {
                prepareRow(row);
                return (
                  <tr {...row.getRowProps()} key={rowIndex}>
                    {row.cells.map((cell, cellIndex) => (
                      <td {...cell.getCellProps()} key={cellIndex}>
                        {cell.render("Cell")}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
          )}
        </div>

        {/* Add Pagination Controls here */}
        {renderPagination()}

        <ToastContainer
              position="bottom-center"
              autoClose={5000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="colored"
            />
            
        {Object.keys(selectedRowIds).length > 0 && (
          <div
            style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}
          >
            <button 
              onClick={() => setShowDeleteModal(true)}
              className="saveButton"
              style={{ 
                display: "flex",
                gap: "10px",
                marginLeft: "10px",
                alignItems: "center",
                color: "#E95436",
                fontSize: "13px",
              }}
            >
              <Image
                src={redDelete}
                alt="Delete"
                width={20}
                height={20}
                style={{ cursor: "pointer", marginLeft: "10px" }}
              />
              Delete Selected
            </button>
            
            <label style={{ display: "flex", alignItems: "center", gap: "5px" }}>
    <input
      type="checkbox"
      checked={messageOptions.sms}
      onChange={() => handleMessageOptionChange('sms')}
      disabled={!messageOptions.email} // Disable if it's the only one checked
    />
    Send SMS
  </label>
  <label style={{ display: "flex", alignItems: "center", gap: "5px" }}>
    <input
      type="checkbox"
      checked={messageOptions.email}
      onChange={() => handleMessageOptionChange('email')}
      disabled={!messageOptions.sms} // Disable if it's the only one checked
    />
    Send Email
  </label>

            <button 
              onClick={() => handleOnboardingMessage()}
              className="nextButton"
              style={{ width: "250px" }}
            >
              Send Onboarding Message
            </button>
            {/* <ToastContainer
              position="bottom-center"
              autoClose={5000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="colored"
            /> */}
            {showDeleteModal && (
              <div className="modal-overlay" onClick={handleModalClose}>
                <div
                  className="delete-modal"
                  style={{ width: "400px" }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <h2
              style={{ 
                      width: "300px",
                      margin: "30px auto",
                      textAlign: "center",
                      marginBottom: "50px",
                    }}
                  >
                    What action would you like to take with the user?
                  </h2>
                  <div
                    className="modal-actions"
                    style={{ justifyContent: "center" }}
                  >
                    <button
                      className="confirm-btn"
                      style={{ borderRadius: "5px", margin: "5px" }}
                      onClick={() => {
                        handleUserActionAll("Delete");
                      }}
                    >
                      {" "}
                      Delete{" "}
            </button>
            <button 
                      className="confirm-btn"
                      style={{ borderRadius: "5px", margin: "5px" }}
                      onClick={() => {
                        handleUserActionAll("Suspend");
                      }}
                    >
                      {" "}
                      Suspend{" "}
                    </button>
                    <button
                      className="confirm-btn"
                      style={{ borderRadius: "5px", margin: "5px" }}
                      onClick={() => {
                        handleUserActionAll("Reactivate");
                      }}
                    >
                      {" "}
                      Reactivate{" "}
                    </button>
                  </div>
                </div>
              </div>
            )}
            {showModal && (
              <>
                <div className="modal-overlay" onClick={handleModalClose}>
                  <div
                    className="delete-modal"
                    style={{ width: "400px" }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <h2>{`${typeDeleteAll} Users ? `}</h2>
                    {/* <p>
                      Your Users will be permanently deleted with no chance of
                      recovery. this cannot be undone.
                    </p> */}

{typeDeleteAll == 'Suspend' ? (
  <p>
   {`Your Users will be removed from all the classes they are currently assigned to.`}
  </p>
) : typeDeleteAll == 'Reactivate' ? (
  <p>
    {`To reactivate this User, you must assign them to at least one class.`}
  </p>
) : (
  <p>
    {`Your Users will be permanently deleted with no chance of recovery. This cannot be undone.`}
  </p>
)}
                    <p>
                      Type <strong>{`${typeDeleteAll} ${schoolName}`}</strong>{" "}
                      to confirm:
                    </p>

                    <input
                      type="text"
                      value={confirmTextAll}
                      onChange={(e) => setConfirmTextAll(e.target.value)}
                      placeholder="Type above message"
                      className="confirm-input"
              style={{ 
                        margin: "0px",
                        borderColor: errorConfirmAll == 1 ? "red" : "",
                      }}
                    />

                    {errorConfirmAll == 1 && (
                      <div style={{ textAlign: "right", color: "red" }}>
                        Schoolname does not match
                      </div>
                    )}

                    <div
                      className="modal-actions"
                      style={{ marginTop: "10px" }}
                    >
                      <button onClick={handleModalClose} className="cancel-btn">
                        Cancel
            </button>
                      <button onClick={handleDeleteAll} className="confirm-btn">

                      {typeDeleteAll == 'Suspend' ? 'Suspend' : typeDeleteAll == 'Reactivate' ? 'Reactivate' : 'Delete'}
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
      {isLoader ? <Loader /> : ""}
    </div>
  );
}

// Columns for Student and Teacher tables
const studentColumns = (
  setCallApi,
  schoolId,
  schoolName,
  schoolCode,
  board,
  setIsLoader
) => [
    {
      Header: "User Name",
      accessor: "username",
    },
    {
      Header: "User ID",
      accessor: "userid",
    },
    {
      Header: "First Name",
      accessor: "firstname",
    },
    {
      Header: "Last Name",
      accessor: "lastname",
    },
    {
      Header: "Class - Section",
      accessor: "classsection",
    },
    {
      Header: "Mobile Number",
      accessor: "mobilenumber",
    },
    {
      Header: "Email ID",
      accessor: "email",
    },
    {
      Header: "Admission ID",
      accessor: "admissionid",
    },
    // {
    //   Header: "Onboarding Status",
    //   accessor: "onboardingstatus",

    //   Cell: ({ row }) => {
    //     // Access the 'created' value from the row's original data
    //     const isCreated = row.original.onboardingstatus == "Sent" ? true : false;
    //     // Return the JSX based on the condition
    //     return (
    //       <div>
    //         {isCreated ? (
    //           <div>
    //             <span
    //               className="status-dot"
    //               style={{ backgroundColor: "#6FCF97", marginRight: "10px" }}
    //             ></span>
    //             Sent
    //           </div>
    //         ) : (
    //           <div>
    //             <span
    //               className="status-dot"
    //               style={{ backgroundColor: "#DC1500", marginRight: "10px" }}
    //             ></span>
    //             Not Sent
    //           </div>
    //         )}
    //       </div>
    //     );
    //   },
    // },
    {
      Header: "Sms Status",
      accessor: "smsstatus",

      Cell: ({ row }) => {
        // Access the 'created' value from the row's original data
        const isCreated = row.original.smsstatus == "Sent" ? true : false;
        // Return the JSX based on the condition
        return (
          <div>
            {isCreated ? (
              <div>
                <span
                  className="status-dot"
                  style={{ backgroundColor: "#6FCF97", marginRight: "10px" }}
                ></span>
                Sent
              </div>
            ) : (
              <div>
                <span
                  className="status-dot"
                  style={{ backgroundColor: "#DC1500", marginRight: "10px" }}
                ></span>
                Not Sent
              </div>
            )}
          </div>
        );
      },
    },
    {
      Header: "Email Status",
      accessor: "emailstatus",

      Cell: ({ row }) => {
        // Access the 'created' value from the row's original data
        const isCreated = row.original.emailstatus == "Sent" ? true : false;;
        // Return the JSX based on the condition
        return (
          <div>
            {isCreated ? (
              <div>
                <span
                  className="status-dot"
                  style={{ backgroundColor: "#6FCF97", marginRight: "10px" }}
                ></span>
                Sent
              </div>
            ) : (
              <div>
                <span
                  className="status-dot"
                  style={{ backgroundColor: "#DC1500", marginRight: "10px" }}
                ></span>
                Not Sent
              </div>
            )}
          </div>
        );
      },
    },
    {
      Header: "Action",
      accessor: "action",
      Cell: ({ row }) => (
        <ActionMenu
          row={row}
          setCallApi={setCallApi}
          schoolId={schoolId}
          schoolName={schoolName}
          schoolCode={schoolCode}
          board={board}
          setIsLoader={setIsLoader}
        />
      ), // Pass props
    },
  ];
const teacherColumns = (
  setCallApi,
  schoolId,
  schoolName,
  schoolCode,
  board,
  setIsLoader
) => [
    {
      Header: "User Name",
      accessor: "username",
    },
    {
      Header: "User ID",
      accessor: "userid",
    },
    {
      Header: "First Name",
      accessor: "firstname",
    },
    {
      Header: "Last Name",
      accessor: "lastname",
    },
    {
      Header: "Class - Section",
      accessor: "classsection",
    },
    {
      Header: "Mobile Number",
      accessor: "mobilenumber",
    },
    {
      Header: "Email ID",
      accessor: "email",
    },
    // {
    //   Header: "Onboarding Status",
    //   accessor: "onboardingstatus",

    //   Cell: ({ row }) => {
    //     const isCreated = row.original.onboardingstatus == "Sent" ? true : false;
    //     // Return the JSX based on the condition
    //     return (
    //       <div>
    //         {isCreated ? (
    //           <div>
    //             <span
    //               className="status-dot"
    //               style={{ backgroundColor: "#6FCF97", marginRight: "10px" }}
    //             ></span>
    //             Sent
    //           </div>
    //         ) : (
    //           <div>
    //             <span
    //               className="status-dot"
    //               style={{ backgroundColor: "#DC1500", marginRight: "10px" }}
    //             ></span>
    //             Not Sent
    //           </div>
    //         )}
    //       </div>
    //     );
    //   },
    // },

    {
      Header: "Sms Status",
      accessor: "smsstatus",

      Cell: ({ row }) => {
        // Access the 'created' value from the row's original data
        const isCreated = row.original.smsstatus == "Sent" ? true : false;
        // Return the JSX based on the condition
        return (
          <div>
            {isCreated ? (
              <div>
                <span
                  className="status-dot"
                  style={{ backgroundColor: "#6FCF97", marginRight: "10px" }}
                ></span>
                Sent
              </div>
            ) : (
              <div>
                <span
                  className="status-dot"
                  style={{ backgroundColor: "#DC1500", marginRight: "10px" }}
                ></span>
                Not Sent
              </div>
            )}
          </div>
        );
      },
    },
    {
      Header: "Email Status",
      accessor: "emailstatus",

      Cell: ({ row }) => {
        // Access the 'created' value from the row's original data
        const isCreated = row.original.emailstatus == "Sent" ? true : false;;
        // Return the JSX based on the condition
        return (
          <div>
            {isCreated ? (
              <div>
                <span
                  className="status-dot"
                  style={{ backgroundColor: "#6FCF97", marginRight: "10px" }}
                ></span>
                Sent
              </div>
            ) : (
              <div>
                <span
                  className="status-dot"
                  style={{ backgroundColor: "#DC1500", marginRight: "10px" }}
                ></span>
                Not Sent
              </div>
            )}
          </div>
        );
      },
    },
    {
      Header: "Action",
      accessor: "action",
      Cell: ({ row }) => (
        <ActionMenu
          row={row}
          setCallApi={setCallApi}
          schoolId={schoolId}
          schoolName={schoolName}
          schoolCode={schoolCode}
          board={board}
          setIsLoader={setIsLoader}
        />
      ), // Pass props
    },
  ];

const FilterBox = ({
  toggleFilter,
  appliedFilters,
  setAppliedFilters,
  classOptions,
  setCallApi,
  sectionId,
  onboardingStatusApplied,
  setOnboardingStatusApplied,
  emailOnboardingStatusApplied,
  setemailOnboardingStatusApplied,
  setSectionId,
  setCurrentPage,
  refreshAllRecords
}) => {


  // State for managing "Sent" and "Not Sent" checkboxes
  const [onboardingStatus, setOnboardingStatus] = useState({
    sent: onboardingStatusApplied?.sent || false,
    notSent: onboardingStatusApplied?.notSent || false,
  });

  const [emailOnboardingStatus, setEmailOnboardingStatus] = useState({
    sent: emailOnboardingStatusApplied?.sent || false,
    notSent: emailOnboardingStatusApplied?.notSent || false,
  });
  
  const [searchTerm, setSearchTerm] = useState("");
  let sectionDefault = sectionId ? [parseInt(sectionId)] : [];
  // Initialize the selectedClasses with appliedFilters or default to [31]
  const [selectedClasses, setSelectedClasses] = useState(
    appliedFilters.length > 0 ? appliedFilters : []
  ); // Default to 31 (Class 6B)
  const [showMoreClasses, setShowMoreClasses] = useState(false);

  // Filter classes based on search term
  const filteredClasses = classOptions.filter((classOption) =>
    classOption.label.toLowerCase().includes(searchTerm.toLowerCase())
  );
  // Handle checkbox selection
  const handleCheckboxChange = (value) => {
    setSelectedClasses((prevSelected) =>
      prevSelected.includes(value)
        ? prevSelected.filter((item) => item !== value)
        : [...prevSelected, value]
    );
  };


  // Handle onboarding status change
  const handleStatusChange = (status) => {
    setOnboardingStatus((prevStatus) => ({
      ...prevStatus,
      [status]: !prevStatus[status],
    }));
  };
  const handleEmailStatusChange = (status) => {
    setEmailOnboardingStatus((prevStatus) => ({
      ...prevStatus,
      [status]: !prevStatus[status],
    }));
  };
  // setEmailOnboardingStatus
  // Handle Apply
  const handleApply = () => {
    if ([...selectedClasses].length > 0) {
      setCallApi((prev) => (prev === 0 ? 1 : 0));
    }
    setSectionId(0);
    setAppliedFilters([...selectedClasses]); // Persist the selection
    setOnboardingStatusApplied(onboardingStatus);
    setemailOnboardingStatusApplied(emailOnboardingStatus); // Persist email onboarding status
    setCurrentPage(1); // Reset to first page when applying filters
    refreshAllRecords(); // Refresh all records with new filters
    toggleFilter(); // Close the modal
  };

  // Handle Reset
  const handleReset = () => {
    setSearchTerm("");
    setCallApi((prev) => (prev === 0 ? 1 : 0));
    setAppliedFilters([]);
    setSelectedClasses([]); // Reset to default selection (Class 6B)
    setOnboardingStatusApplied({ sent: false, notSent: false }); // Reset onboarding status
    setemailOnboardingStatusApplied({ sent: false, notSent: false }); // Reset email onboarding status
    setOnboardingStatus({ sent: false, notSent: false });
    setEmailOnboardingStatus({ sent: false, notSent: false }); // Reset email onboarding status
    setSectionId(0);
    setCurrentPage(1); // Reset to first page when resetting filters
    refreshAllRecords(); // Refresh all records after resetting filters
  };

  return (
    <div className="filter-box">
      <div className="filter-header">
        <span>Filter</span>
        <button onClick={toggleFilter} className="filter-cross">
          &#10006;
        </button>
      </div>

      <div className="filter-body-1">
        <label>Sms Onboarding Status </label>
        <div className="filter-options">
          <label>
            <input
              type="checkbox"
              checked={onboardingStatus.sent}
              onChange={() => handleStatusChange("sent")}
            />
            Sent
          </label>
          <label>
            <input
              type="checkbox"
              checked={onboardingStatus.notSent}
              onChange={() => handleStatusChange("notSent")}
            />
            Not Sent
          </label>
        </div>
      </div>

      <div className="filter-body-1">
        <label>Email Onboarding Status </label>
        <div className="filter-options">
          <label>
            <input
              type="checkbox"
              checked={emailOnboardingStatus.sent}
              onChange={() => handleEmailStatusChange("sent")}
            />
            Sent
          </label>
          <label>
            <input
              type="checkbox"
              checked={emailOnboardingStatus.notSent}
              onChange={() => handleEmailStatusChange("notSent")}
            />
            Not Sent
          </label>
        </div>
      </div>

      <div className="filter-body" style={{ marginTop: "0px" , marginBottom:'50px' }}>
        <label>Class</label>
        <div className="input-wrapper">
          <IoSearchOutline className="icon" />
          <input
            type="text"
            className="custom-input"
            placeholder="Search class"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-options">
          {filteredClasses
            .slice(0, showMoreClasses ? filteredClasses.length : 5) // Show more functionality
            .map((classOption, index) => (
              <label key={index}>
                <input
                  type="checkbox"
                  value={classOption.value}
                  checked={selectedClasses.includes(classOption.value)} // Retain checkbox state
                  onChange={() => handleCheckboxChange(classOption.value)}
                />
                {classOption.label}
              </label>
            ))}
          {filteredClasses.length > 5 && ( // Only show the button if there are more than 5 items
            <div className="show-more-container">
            <button 
                className="show-more-btn"
                onClick={() => setShowMoreClasses(!showMoreClasses)}
              >
                {showMoreClasses ? "Show Less" : "Show More"}
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="filter-footer">
        <button onClick={handleReset}>Reset</button>
        <button onClick={handleApply}>Apply</button>
      </div>
    </div>
  );
};

// ActionMenu Component
const ActionMenu = ({
  row,
  setCallApi,
  schoolId,
  schoolName,
  schoolCode,
  board,
  setIsLoader,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [typeDelete, setTypeDelete] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [errorconfirm, setErrorConfirm] = useState(0);
  const [showActionMenu, setShowActionMenu] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [generatedPassword, setGeneratedPassword] = useState("");
  const [isGeneratingPassword, setIsGeneratingPassword] = useState(false);
  
  const sectionName = row.original.classsection;
  // Use section for the delete confirmation
  const userid = row.original.userid;
  const role = row.original.roles;
  const username = row.original.username;
  
  // Generate password function
  const handleGeneratePassword = async () => {
    setIsGeneratingPassword(true);
    setShowActionMenu(false);
    
          try {
        const response = await axiosInstance.post(
          'onboarding/generate_master_credential/',
          {
            user_id: parseInt(userid)
          },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        
        // Debug: Log the response to see the structure
        console.log('Password generation response:', response.data);
      
              if (response.status === 200) {
          // Handle different possible response structures
          const password = response.data?.data || 
                          response.data?.password || 
                          response.data?.temp_password ||
                          "Password generated successfully";
          
          // Debug: Log what password we extracted
          console.log('Extracted password:', password);
          console.log('Password type:', typeof password);
          
          // Check if we actually got a password and it's not the fallback text
          if (password && password !== "Password generated successfully") {
            setGeneratedPassword(password);
            setShowPasswordModal(true);
          } else {
            // If no password found, show error
            toast.error("No password received from server", {
              position: "bottom-center",
              autoClose: 5000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
              theme: "colored",
            });
          }
        } else {
        toast.error("Failed to generate password", {
          position: "bottom-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
        });
      }
    } catch (error) {
      console.error("Error generating password:", error);
      toast.error(error.response?.data?.message || "Failed to generate password", {
        position: "bottom-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
    } finally {
      setIsGeneratingPassword(false);
    }
  };

  // Copy password to clipboard
  const handleCopyPassword = async () => {
    try {
      await navigator.clipboard.writeText(generatedPassword);
      toast.success("Password copied to clipboard!", {
        position: "bottom-center",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
    } catch (error) {
      console.error("Failed to copy password:", error);
      toast.error("Failed to copy password", {
        position: "bottom-center",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
    }
  };

  // setCallApi(6);
  const handleDelete = async () => {
    setIsLoader(true);
    setShowDeleteModal(false);

    let matchString = `${typeDelete} ${username}`;
    if (matchString == confirmText) {
      try {
        let data = {
          user_ids: [parseInt(userid)],
          action: typeDelete.toUpperCase(),
        };
        // Make the API call with axios
        const response = await axiosInstance.post(
          "onboarding/user/delete/",
          data, // data payload goes here as the second argument
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        if (response.status == 200) {
          setIsLoader(false);
          toast.success(response.data.message, {
            position: "bottom-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
            onClose: () => { },
          });
          setTimeout(() => {
            setCallApi((prev) => (prev === 0 ? 1 : 0));
          }, 4000);
        } else {
          setIsLoader(false);
          console.error(`Failed to ${typeDelete} user`);
        }
      } catch (error) {
        setIsLoader(false);
        toast.error(error.message, {
          position: "bottom-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
          onClose: () => { },
        });
        console.error("An error occurred:", error);
      }
      setIsLoader(false);
      setShowModal(false);
    } else {
      setIsLoader(false);
      setErrorConfirm(1);
    }
  };

  const handleModalClose = () => {
    setShowDeleteModal(false);
    setShowModal(false);
    setShowPasswordModal(false);
  };

  const handleUserAction = async (action) => {
    setConfirmText("");
    setErrorConfirm(0);
    setTypeDelete(action);
    setShowDeleteModal(false);
    setShowModal(true);
  };

  // setIsLoader

  const router = useRouter();
  const handleUserEdit = () => {
    setIsLoader(true);
    setShowActionMenu(false);
    router.push(
      `/onboarding/userdashboard/createuser?schoolEditId=${schoolId}&schoolName=${schoolName}&schoolCode=${schoolCode}&schoolBoard=${board}&user=${userid}&role=${role}`
    );
  };

  const handleDeleteClick = () => {
    setShowActionMenu(false);
    setShowDeleteModal(true);
  };

  // Close action menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showActionMenu && !event.target.closest('.action-menu-container')) {
        setShowActionMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showActionMenu]);

  return (
    <div className="action-menu-container" style={{ position: "relative" }}>
      <button 
        className="simple-button" 
        onClick={() => setShowActionMenu(!showActionMenu)}
        style={{ 
          background: "none", 
          border: "1px solid transparent", 
          cursor: "pointer",
          padding: "8px",
          borderRadius: "4px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "all 0.2s ease",
          minWidth: "32px",
          minHeight: "32px"
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = "#f8f9fa";
          e.target.style.borderColor = "#e9ecef";
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = "transparent";
          e.target.style.borderColor = "transparent";
        }}
      >
        <BsThreeDotsVertical style={{ fontSize: "18px", color: "#666" }} />
      </button>

      {/* Action Menu Dropdown */}
      {showActionMenu && (
        <div 
          className="action-menu-dropdown"
          style={{
            position: "absolute",
            top: "100%",
            right: "0",
            backgroundColor: "white",
            border: "1px solid #e9ecef",
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            zIndex: 1000,
            minWidth: "150px",
            padding: "8px 0",
            marginTop: "5px",
            animation: "fadeIn 0.2s ease-in-out",
            backdropFilter: "blur(10px)",
            overflow: "hidden"
          }}
        >
          <button
            onClick={handleUserEdit}
            style={{
              width: "100%",
              padding: "8px 16px",
              border: "none",
              background: "none",
              textAlign: "left",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "14px",
              transition: "all 0.2s ease",
              color: "#333",
              borderBottom: "1px solid #f8f9fa"
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = "#f8f9fa"}
            onMouseLeave={(e) => e.target.style.backgroundColor = "transparent"}
          >
            <FiEdit3 style={{ fontSize: "16px", color: "#3B3E98" }} />
            Edit
          </button>
          
          <button
            onClick={handleDeleteClick}
            style={{
              width: "100%",
              padding: "8px 16px",
              border: "none",
              background: "none",
              textAlign: "left",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "14px",
              transition: "all 0.2s ease",
              color: "#333",
              borderBottom: "1px solid #f8f9fa"
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = "#f8f9fa"}
            onMouseLeave={(e) => e.target.style.backgroundColor = "transparent"}
          >
            <Image
              src={redDelete}
              alt="Delete"
              width={16}
              height={16}
              style={{ cursor: "pointer" }}
            />
            Delete
          </button>
          
          <button
            onClick={handleGeneratePassword}
            disabled={isGeneratingPassword}
            style={{
              width: "100%",
              padding: "8px 16px",
              border: "none",
              background: "none",
              textAlign: "left",
              cursor: isGeneratingPassword ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "14px",
              opacity: isGeneratingPassword ? 0.6 : 1,
              transition: "all 0.2s ease",
              color: "#333"
            }}
            onMouseEnter={(e) => !isGeneratingPassword && (e.target.style.backgroundColor = "#f8f9fa")}
            onMouseLeave={(e) => !isGeneratingPassword && (e.target.style.backgroundColor = "transparent")}
          >
            <FiCopy style={{ fontSize: "16px", color: "#FF8A00" }} />
            {isGeneratingPassword ? "Generating..." : "Generate Password"}
          </button>
        </div>
      )}

      {/* Password Modal */}
      {showPasswordModal && (
        <div className="modal-overlay" onClick={handleModalClose}>
                      <div
              className="delete-modal"
              style={{ 
                width: "400px",
                textAlign: "center",
                border: "1px solid #e9ecef",
                boxShadow: "0 8px 32px rgba(0,0,0,0.1)"
              }}
              onClick={(e) => e.stopPropagation()}
            >
            <h2 style={{ marginBottom: "20px" }}>
              Your temporary password is
            </h2>
            
            <div style={{ 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center",
              gap: "10px",
              marginBottom: "15px"
            }}>
              <div style={{
                padding: "12px 16px",
                backgroundColor: "#f8f9fa",
                border: "2px solid #007bff",
                borderRadius: "6px",
                fontFamily: "monospace",
                fontSize: "18px",
                fontWeight: "bold",
                letterSpacing: "2px",
                minWidth: "120px",
                textAlign: "center",
                boxShadow: "inset 0 1px 3px rgba(0,0,0,0.1)",
                color: "#007bff",
                position: "relative"
              }}>
                {generatedPassword}
              </div>
              <button
                onClick={handleCopyPassword}
                style={{
                  padding: "8px",
                  border: "1px solid #007bff",
                  backgroundColor: "#007bff",
                  color: "white",
                  borderRadius: "4px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.2s ease",
                  boxShadow: "0 2px 4px rgba(0,123,255,0.2)"
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "#0056b3";
                  e.target.style.borderColor = "#0056b3";
                  e.target.style.boxShadow = "0 4px 8px rgba(0,123,255,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "#007bff";
                  e.target.style.borderColor = "#007bff";
                  e.target.style.boxShadow = "0 2px 4px rgba(0,123,255,0.2)";
                }}
                title="Copy to clipboard"
              >
                <FiCopy style={{ fontSize: "16px" }} />
              </button>
            </div>
            
            <p style={{ 
              color: "#6c757d", 
              fontSize: "14px",
              marginBottom: "20px"
            }}>
              Valid for 1 hour
            </p>
            
            <div className="modal-actions">
              <button 
                onClick={handleModalClose} 
                className="confirm-btn"
                style={{
                  backgroundColor: "#6c757d",
                  border: "1px solid #6c757d",
                  transition: "all 0.2s ease",
                  boxShadow: "0 2px 4px rgba(108,117,125,0.2)"
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "#5a6268";
                  e.target.style.borderColor = "#5a6268";
                  e.target.style.boxShadow = "0 4px 8px rgba(108,117,125,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "#6c757d";
                  e.target.style.borderColor = "#6c757d";
                  e.target.style.boxShadow = "0 2px 4px rgba(108,117,125,0.2)";
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {showDeleteModal && (
        <div className="modal-overlay" onClick={handleModalClose}>
          <div
            className="delete-modal"
            style={{ width: "400px" }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2
              style={{ 
                width: "300px",
                margin: "30px auto",
                textAlign: "center",
                marginBottom: "50px",
              }}
            >
              What action would you like to take with the user?
            </h2>
            <div className="modal-actions" style={{ justifyContent: "center" }}>
              <button
                className="confirm-btn"
                style={{ borderRadius: "5px", margin: "5px" }}
                onClick={() => handleUserAction("Delete")}
              >
                {" "}
                Delete
              </button>
              <button
                className="confirm-btn"
                style={{ borderRadius: "5px", margin: "5px" }}
                onClick={() => handleUserAction("Suspend")}
              >
                {" "}
                Suspend{" "}
              </button>
              <button
                className="confirm-btn"
                style={{ borderRadius: "5px", margin: "5px" }}
                onClick={() => handleUserAction("Reactivate")}
              >
                {" "}
                Reactivate{" "}
            </button>
          </div>
        </div>
        </div>
      )}
      {showModal && (
        <>
          <div className="modal-overlay" onClick={handleModalClose}>
            <div
              className="delete-modal"
              style={{ width: "400px" }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2>{`${typeDelete} User ? `}</h2>
              {/* <p>
                Your User will be permanently deleted with no chance of
                recovery. this cannot be undone.
              </p> */}

{typeDelete == 'Suspend' ? (
  <p>
   {`Your User will be removed from all the classes they are currently assigned to.`}
  </p>
) : typeDelete == 'Reactivate' ? (
  <p>
    {`To reactivate this User, you must assign them to at least one class.`}
  </p>
) : (
  <p>
    {`Your User will be permanently deleted with no chance of recovery. This cannot be undone.`}
  </p>
)}
              <p>
                Type <strong>{`${typeDelete} ${username}`}</strong>{" "}
                to confirm:
              </p>

              <input
                type="text"
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                placeholder="Type above message"
                className="confirm-input"
        style={{ 
                  margin: "0px",
                  borderColor: errorconfirm == 1 ? "red" : "",
                }}
              />

              {errorconfirm == 1 && (
                <div style={{ textAlign: "right", color: "red" }}>
                  Username does not match
                </div>
              )}

              <div
                className="modal-actions"
                style={{ marginTop: "10px" }}
              >
                <button onClick={handleModalClose} className="cancel-btn">
                  Cancel
        </button>
                <button onClick={handleDelete} className="confirm-btn">

                {typeDelete == 'Suspend' ? 'Suspend' : typeDelete == 'Reactivate' ? 'Reactivate' : 'Delete'}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
