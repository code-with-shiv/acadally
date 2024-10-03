'use client';
import Link from "next/link";
import { FaArrowLeft, FaCaretDown, FaCaretUp} from "react-icons/fa";
import { FiEdit3 } from "react-icons/fi";
import { TbCaretUpDownFilled } from "react-icons/tb";
import jsPDF from "jspdf";
import "jspdf-autotable";
import React, { useEffect, useState } from "react";
import Select, { components } from "react-select";
import { useTable, useSortBy } from "react-table";
import { FaAngleDown } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";
import Image from 'next/image';
import { useCallback } from 'react';
import delete_img from '../../../public/images/Delete_icon.svg';
import axios from "axios";
import csv_img from "../../../public/images/csvIcon.svg";

console.log(delete_img);
export default function ClassCreation({ schoolId,schoolName, schoolCode, board }) {
  // const [formData, setFormData] = useState({
  //   className: "",
  //   numSections: "",
  //   sectionSuffix: "",
  //   subject: [],
  //   language: [],
  // });

  const [classList, setClassList] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [isDeleteModalVisible, setDeleteModalVisible] = useState(false);
  const [deleteIndex, setDeleteIndex] = useState(null);

  // const [classTableCode, setClassTableCode] = useState('');
  // const [classTableName, setClassTableName] = useState('');
  // const [sectionTable, setSectionTable] = useState('');
  // const [subjectTable, setSubjectTable] = useState([]);
  // const [languageTable, setLanguage] = useState([]);
  const [classData, setClassData] = useState([]);


  const [className, setClassName] = useState(null);
  const [numSections, setNumSections] = useState('');
  const [sectionSuffix, setSectionSuffix] = useState('');
  const [subjects, setSubjects] = useState([]);
  const [languages, setLanguages] = useState([]);

  const [buttonValue, setButtonValue] = useState('');
  const [reqValue, setReqValue] = useState(0);

  // const handleSelectChange = (selectedOptions, setter) => {
  //   const values = selectedOptions ? selectedOptions.map(option => option.value) : [];
  //   setter(values); // Update the respective state
  // };

  const yourBearerToken =
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzI3NzgyODI1LCJpYXQiOjE3Mjc3NzkyMjUsImp0aSI6IjZjMzUwMTFkMGYyNDRmOWNhNGZkN2IzYjFlMTUwM2EyIiwidXNlcl9pZCI6IjY2ZjUwMzI5ZTFhMDAwNGY3M2ZhMjYzZSJ9.0zQqzPPYd6JAg4Kss-jCyA4MvwctIWwI6bAJWZMfLVs";

  const handleSelectChange = (selectedOptions) => {
    // Map selected options to the desired format
    const formattedSubjects = selectedOptions ? selectedOptions.map(option => ({ subject: option.label })) : [];
    console.log('dddd');
    console.log(selectedOptions);
    setSubjects(selectedOptions); // Update state with formatted subjects
  };

  const handleSelectChangelang = (selectedOptions) => {
    // Extract labels from selected options and store them as an array of strings
    const selectedLanguages = selectedOptions ? selectedOptions.map(option => option.label) : [];
    // setLanguages(selectedLanguages); // Update state with selected languages
    setLanguages(selectedOptions);
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
    
  //   const formData = {
  //     className,
  //     numSections,
  //     sectionSuffix,
  //     subjects,
  //     languages,
  //   };

  //   if(buttonValue == 1){


  //     useEffect(() => {
  //       // API call inside useEffect
  //       const createSection = async () => {
  //         const token = "your-jwt-token-here"; // Replace this with your actual JWT token
    
  //         // const data = {
  //         //   grade: 6,
  //         //   number_of_sections: 2,
  //         //   school_id: 1,
  //         //   section_suffix: "uppercase",
  //         //   languages: ["English", "Hindi"],
  //         //   subjects: [
  //         //     { subject: "Maths" },
  //         //     { subject: "Science" },
  //         //     { subject: "Art" }
  //         //   ]
  //         // };
    
  //         const yourBearerToken =
  //           "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzI3NzYzNzA0LCJpYXQiOjE3Mjc3NjAxMDQsImp0aSI6ImI5YWIwM2U0NzgwZjQ2Y2Y5NDAwN2U2YzBjMGYwMGVhIiwidXNlcl9pZCI6IjY2ZjUwMzI5ZTFhMDAwNGY3M2ZhMjYzZSJ9.TdlzyQ5qiRmqrObuuebukf9zkj9aVVJXHmN4lI-cbic";
  //         try {
  //           const response = await axios.post(
  //             "https://leap2.acadally.com/onboarding/schools/",
  //             formData,
  //             {
  //               headers: {
  //                 'Content-Type': 'application/json',
  //                 Authorization: `Bearer ${yourBearerToken}`,
  //               },
  //             }
  //           );
            
  //           console.log('API Response:', response.data);
  //           // Handle success (e.g., show a success message or redirect)
  //         } catch (error) {
  //           console.error('Error calling API:', error.response?.data || error.message);
  //           // Handle error (e.g., show an error message)
  //         }
  //       };
    
  //       createSection(); // Call the API when the component mounts
  //     }, []);

  //   }else if(buttonValue == 0){
  //     console.log('update data');
  //   }
  //   console.log('value', buttonValue);
  //   console.log('Form Data:', formData); // Access all form data here

  //   // if();
  // };

  // const value = e.target.value;
  const isFormValid = () => {
    return (
      className &&
      numSections.trim() !== '' &&
      sectionSuffix.trim() !== '' &&
      subjects.length > 0 &&
      languages.length > 0
    );
  };

  // const [classList, setClassList] = useState([]);
 


  // const [formData, setFormData] = useState({
  //   className: null,
  //   numSections: '',
  //   sectionSuffix: '',
  //   subjects: [],
  //   languages: [],
  // });

  // const handleInputChange = (event) => {
  //   const { name, value } = event.target;
  //   setFormData((prevData) => ({
  //     ...prevData,
  //     [name]: value,
  //   }));
  // };

  // const handleSelectChange = (selectedOptions, name) => {
  //   setFormData((prevData) => ({
  //     ...prevData,
  //     [name]: selectedOptions,
  //   }));
  // };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   // Here you can access all form data
  //   // console.log('Form Data:', formData);
  //   // Perform any action with the data, e.g., send it to an API
  // };




  // const handleSelectChange = (selectedOptions, name) => {
  //   setFormData({
  //     ...formData,
  //     [name]: selectedOptions,
  //   });
  // };

  // const handleInputChange = (e) => {
  //   const { name, value } = e.target;
  //   const updatedValue = name === 'sectionSuffix' ? value.toUpperCase() : value;
  //   setFormData({
  //     ...formData,
  //     [name]: updatedValue,
  //   });
  // };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.autoTable({ html: ".class-table" });
    doc.save("classes.pdf");
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();

  //   console.log("formData");
  //   console.log(formData);
  //   console.log("formData");
  //   if (formData.className && formData.numSections && formData.subject.length && formData.language.length) {
  //     if (editingIndex !== null) {
  //       const updatedClassList = [...classList];
  //       updatedClassList[editingIndex] = formData;
        
  //       setClassList(updatedClassList);
  //       setEditingIndex(null);
  //     } else {
  //       console.log(classList);
  //       console.log(formData);
  //       setClassList([...classList, formData]);
  //     }

  //     setFormData({
  //       className: "",
  //       numSections: "",
  //       sectionSuffix: "",
  //       subject: [],
  //       language: [],
  //     });
  //   }
  // };

  const handleDelete = useCallback((index) => {
    setDeleteIndex(index);
    setDeleteModalVisible(true);  // Show the delete confirmation modal
  }, []);

  const confirmDelete = () => {
    const updatedClassList = classList.filter((_, i) => i !== deleteIndex);
    setClassList(updatedClassList);
    setDeleteModalVisible(false);
    setDeleteIndex(null);
  };

  const cancelDelete = () => {
    setDeleteModalVisible(false);
    setDeleteIndex(null);
  };

  const handleEdit = useCallback((rowData) => {

    // Set form data with the row data
  //  setFormData(rowData); // Assuming you want to fill the form with the row data
    // Set the index of the currently editing item (if needed)
    // setEditingIndex(rowData.public_id); // or whatever unique identifier you prefer
    setEditingIndex(1);
    console.log("Editing row data:", rowData);

    const getSection = async () => {
      
      // const yourBearerToken =
      //   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzI3Nzc1MzMwLCJpYXQiOjE3Mjc3NzE3MzAsImp0aSI6IjRkYzU1YWNhMTAyYTQ5MDI4MDZlYzY4YTc2N2QyMGYxIiwidXNlcl9pZCI6IjY2ZjUwMzI5ZTFhMDAwNGY3M2ZhMjYzZSJ9.rxU04IYlWmimJv3cze2Yk_6Yr0EaRpHsURHMBU5Mkhk";
      try {
        const response = await axios.get(
          `https://leap2.acadally.com/onboarding/sections/${rowData}/`,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${yourBearerToken}`,
            },
          }
        );
        
        console.log('API Response:', response);
        if(response.data.status_code ==200){
          console.log('API New Response:', response.data.data);

          console.log(response.data.data.section_suffix);
          console.log(response.data.data.languages);
          console.log(response.data.data.subjects);

          setSectionSuffix(response.data.data.section_suffix);
          const formattedSubjects = response.data.data.subjects
  .filter(item => item.subject) // Filter out any objects with null or empty subjects
  .map(item => ({
    value: item.subject,
    label: item.subject
  }));

console.log({ value: formattedSubjects });


setSubjects(formattedSubjects);

// const formattedLanguages = response.data.data.languages

const languagesString = response.data.data.languages.replace(/'/g, '"'); // Replace single quotes with double quotes
const languagesArray = JSON.parse(languagesString); 

const formattedLanguages = languagesArray.map(language => ({
  value: language,
  label: language,
}));

console.log(formattedLanguages);


console.log({ value: formattedLanguages });

setLanguages(formattedLanguages);
          // const formatLanguages = (languageString) => {
          //   try {
          //     // Convert the string representation to an actual array
          //     const parsedArray = JSON.parse(languageString.replace(/'/g, '"'));
          //     // Join the array into a string
          //     return parsedArray.join(', ');
          //   } catch (error) {
          //     console.error("Failed to parse languages:", error);
          //     return languageString; // Return the original string in case of error
          //   }
          // };
          // const extractedData = response.data.data.map(item => {
          //   // Ensure item.subjects is an array or default to an empty array
          //   const subjects = Array.isArray(item.subjects)
          //     ? item.subjects.map(sub => sub.subject) // Convert subjects to an array of subject names
          //     : item.subjects ? [item.subjects] : []; // Handle single subject case, or set to empty array if null
          //   return {
          //     public_id: item.public_id,
          //     subjects: subjects, // Will always be an array
          //     section_name: item.section_name,
          //     grade: item.grade,
          //     class_code: item.class_code,
          //     languages: formatLanguages(item.languages), // Convert languages format
          //   };
          // });

          // console.log(extractedData);
          // setClassData(extractedData);

        }
        // Handle success (e.g., show a success message or redirect)
      } catch (error) {
        console.error('Error calling API:', error);
        // Handle error (e.g., show an error message)
      }
    };
    // setReqValue(0);
    getSection(); // Call the API when the component mounts

    // You can access all values like this:
 //   const { public_id, subjects, section_name, grade, class_code, languages } = rowData;
  
    // Perform additional logic here if needed
  },[]); 

  const handleRemoveLanguage = useCallback((classIndex, languageIndex) => {
    const updatedClassList = [...classList];
    updatedClassList[classIndex].language.splice(languageIndex, 1);
    setClassList(updatedClassList);
  }, [classList]);

  const subjectOptions = [
    { value: "Math", label: "Math" },
    { value: "Science", label: "Science" },
    { value: "Art", label: "Art" },
  ];

  const languageOptions = [
    { value: "English", label: "English" },
    { value: "Hindi", label: "Hindi" },
  ];

  const customStyles = {
    control: (base) => ({
      ...base,
      padding: "10px",
      borderColor: "#dcdcdc",
      boxShadow: "none",
      borderRadius: "5px",
      fontSize: "14px",
      fontWeight: "500",
      display: "flex",
      alignItems: "center",
      minHeight: "50px",
      maxHeight: "50px",
      overflow: "hidden",
      whiteSpace: "nowrap",
    }),
    multiValue: (styles) => ({
      ...styles,
      backgroundColor: "rgba(253, 229, 202, 1)",
      color: "#ff8a00",
      borderRadius: "10px",
      border: "1px solid #ff8a00",
      margin: "2px",
    }),
    multiValueLabel: (styles) => ({
      ...styles,
      color: "#ff8a00",
    }),
    multiValueRemove: (styles) => ({
      ...styles,
      color: "#ff8a00",
      cursor: "pointer",
      backgroundColor: "transparent",
      border: "none",
      ":hover": {
        backgroundColor: "transparent",
        color: "#ff8a00",
      },
    }),
    indicatorSeparator: () => ({
      display: "none",
    }),
    clearIndicator: () => ({
      display: "none", // Disable cross button
    }),
    dropdownIndicator: (base) => ({
      ...base,
      color: "#ff8a00",
      padding: "0 8px",
      fontSize: "22px"
    }),
    option: (styles, { isSelected }) => ({
      ...styles,
      backgroundColor: isSelected ? "rgba(253, 229, 202, 1)" : "#fff",
      color: isSelected ? "#ff8a00" : "#000",
      ":hover": {
        backgroundColor: "rgba(253, 229, 202, 1)",
        color: "#ff8a00",
      },
    }),
    placeholder: (base) => ({
      ...base,
      color: "rgba(179, 179, 179, 1)",
      fontWeight: "700",
      fontSize: "15px",
    }),
  };

  const MultiValueContainer = ({ children, ...props }) => {
    const { selectProps, data } = props;
    const selected = selectProps.value;

    if (selected.length > 1 && selected.indexOf(data) === 0) {
      return (
        <>
          <components.MultiValueContainer {...props}>{children}</components.MultiValueContainer>
          <span style={{ marginLeft: "5px", color: "#ff8a00", fontSize: "12px", fontWeight: "600" }}>
            +{selected.length - 1} More
          </span>
        </>
      );
    }

    return selected.indexOf(data) === 0 ? (
      <components.MultiValueContainer {...props}>{children}</components.MultiValueContainer>
    ) : null;
  };

  const DropdownIndicator = (props) => {
    return (
      <components.DropdownIndicator {...props}>
        <FaAngleDown color="#ff8a00" fontSize={"15px"} />
      </components.DropdownIndicator>
    );
  };
  console.log("classData");
  
  console.log(classData);
  console.log("classData");


  const columns = React.useMemo(
    () => [
      {
        Header: "Class Code",
        accessor: "class_code",
        id: "classCode",
        disableSortBy: true,
      },
      {
        Header: "Class Name",
        accessor: "section_name",
        id: "className",
        sortType: "basic",
      },
      {
        Header: "Grade",
        accessor: "grade",
        sortType: "basic",
      },
      {
        Header: "Subjects",
        accessor: "subjects",
        Cell: ({ value }) => {
          if (Array.isArray(value)) {
            return value.join(", "); // Join if value is an array
          }
          return value; // Return as-is if not an array
        },
        disableSortBy: true,
      },
      {
        Header: "Languages",
        accessor: "languages",
        Cell: ({ value }) => {
          if (Array.isArray(value)) {
            return value.join(", "); // Join if value is an array
          }
          return value; // Return as-is if not an array
        },
        sortType: "basic",
      },
      {
        Header: "Action",
        accessor: "action",
        Cell: ({ row }) => (
          <>
            <FiEdit3
              style={{ color: "rgba(97, 102, 174, 1)", cursor: "pointer" }}
              // onClick={() => handleEdit(row.index)}
              onClick={() => handleEdit(row.original.public_id)}
            />
            <Image
              src={delete_img}
              alt="Delete"
              width={20}
              height={20}
              style={{ cursor: "pointer", marginLeft: "10px" }}
              // onClick={() => handleDelete(row.index)}
              onClick={() => handleDelete(row.original.public_id)} 
            />
          </>
        ),
        disableSortBy: true,
      },
    ],
    [handleDelete, handleEdit]
  );
  
  // const columns = React.useMemo(
  //   () => [
  //     {
  //       Header: "Class Code",
  //       accessor: "className.label",
  //       id: "classCode",
  //       disableSortBy: true,
  //     },
  //     {
  //       Header: "Class Name",
  //       accessor: "className.label",
  //       id: "className",
  //       sortType: "basic",
  //     },
  //     {
  //       Header: "Section",
  //       accessor: "sectionSuffix",
  //       // Cell: ({ value }) => value.toUpperCase(),
  //       sortType: "basic",
  //     },
  //     {
  //       Header: "Subject",
  //       accessor: "subject",
  //       // Cell: ({ value }) => value.map((s) => s.label).join(", "),
  //       disableSortBy: true,
  //     },
  //     {
  //       Header: "Language",
  //       accessor: "language",
  //       // Cell: ({ row }) =>
  //       //   row.original.language.map((l, i) => (
  //       //     <span key={i} className="table-lang">
  //       //       {l.label}
  //       //       <span onClick={() => handleRemoveLanguage(row.index, i)}>
  //       //         <RxCross2 />
  //       //       </span>
  //       //     </span>
  //       //   )),
  //       sortType: "basic",
  //     },
  //     {
  //       Header: "Action",
  //       accessor: "action",
  //       Cell: ({ row }) => (
  //         <>
  //           <FiEdit3
  //             style={{ color: "rgba(97, 102, 174, 1)", cursor: "pointer" }}
  //             onClick={() => handleEdit(row.index)}
  //           />
  //           <Image
  //             src={delete_img}
  //             alt="Delete"
  //             width={20}
  //             height={20}
  //             style={{ cursor: "pointer", marginLeft: "10px" }}
  //             onClick={() => handleDelete(row.index)}  // Trigger the confirmation modal
  //           />
  //         </>
  //       ),
  //       disableSortBy: true,
  //     },
  //   ],
  //   [handleDelete, handleEdit, handleRemoveLanguage]
  // );

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
  } = useTable(
    {
      columns,
      data: classData,
    },
    useSortBy
  );

  // useEffect(() => {
  //   // API call inside useEffect
  //   const createSection = async () => {
  //     const token = "your-jwt-token-here"; // Replace this with your actual JWT token

  //     const data = {
  //       grade: 6,
  //       number_of_sections: 2,
  //       school_id: 1,
  //       section_suffix: "uppercase",
  //       languages: ["English", "Hindi"],
  //       subjects: [
  //         { subject: "Maths" },
  //         { subject: "Science" },
  //         { subject: "Art" }
  //       ]
  //     };

  //     const yourBearerToken =
  //       "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzI3NzU5NjQzLCJpYXQiOjE3Mjc3NTYwNDMsImp0aSI6IjZiODY0YjQxYWEyYjRmMmZiYWNkYmFlZTdlNmU0MjI0IiwidXNlcl9pZCI6IjY2ZjUwMzI5ZTFhMDAwNGY3M2ZhMjYzZSJ9.N-wPLbv2ZbZzXI36EYmp5EWGbogUxq66kxct5yeyF7c";
  //     // try {
  //     //   const response = await axios.post(
  //     //     "https://leap2.acadally.com/onboarding/schools/",
  //     //     data,
  //     //     {
  //     //       headers: {
  //     //         'Content-Type': 'application/json',
  //     //         Authorization: `Bearer ${yourBearerToken}`,
  //     //       },
  //     //     }
  //     //   );
  //     //   console.log('API Response:', response.data);
  //     //   // Handle success (e.g., show a success message or redirect)
  //     // } catch (error) {
  //     //   console.error('Error calling API:', error.response?.data || error.message);
  //     //   // Handle error (e.g., show an error message)
  //     // }
  //   };

  //   createSection(); // Call the API when the component mounts
  // }, []);



  const handleSubmit = (e) => {
    e.preventDefault();
    
   
    if(buttonValue == 1){


      const school_id = Number(schoolId);
      const number_of_sections = Number(numSections);
      const section_suffix = sectionSuffix;
      const grade = Number(className.match(/\d+/)[0]); 
    
      const languageArray = languages.map(language => language.value);

      const subjectArray = subjects.map(subject => ({
        subject: subject.value
      }));
      
      console.log(subjectArray);
      
      const formData = {
        school_id,
        grade,
        number_of_sections,
        section_suffix,
        subjects: subjectArray,  // Rename subjectArray if needed
        languages: languageArray, 
      };
  console.log('schoolid',schoolId);
  console.log(formData);

  
      // useEffect(() => {
        // API call inside useEffect
        const createSection = async () => {
          // const token = "your-jwt-token-here"; // Replace this with your actual JWT token
    
          // const data = {
          //   grade: 6,
          //   number_of_sections: 2,
          //   school_id: 1,
          //   section_suffix: "uppercase",
          //   languages: ["English", "Hindi"],
          //   subjects: [
          //     { subject: "Maths" },
          //     { subject: "Science" },
          //     { subject: "Art" }
          //   ]
          // };
    
          // const yourBearerToken =
          //   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzI3Nzc1MzMwLCJpYXQiOjE3Mjc3NzE3MzAsImp0aSI6IjRkYzU1YWNhMTAyYTQ5MDI4MDZlYzY4YTc2N2QyMGYxIiwidXNlcl9pZCI6IjY2ZjUwMzI5ZTFhMDAwNGY3M2ZhMjYzZSJ9.rxU04IYlWmimJv3cze2Yk_6Yr0EaRpHsURHMBU5Mkhk";
          try {
            const response = await axios.post(
              "https://leap2.acadally.com/onboarding/sections/create/",
              formData,
              {
                headers: {
                  'Content-Type': 'application/json',
                  Authorization: `Bearer ${yourBearerToken}`,
                },
              }
            );
            
            console.log('API Response:', response.data);
            if(response.data.status_code == 201) {
              console.log('ddd');
              console.log(response.data);
              console.log('dddd');
              // resetFormFields();
            }
            // Handle success (e.g., show a success message or redirect)
          } catch (error) {
            console.error('Error calling API:', error.response?.data || error.message);
            // Handle error (e.g., show an error message)
          }
        };
        setReqValue(1);
        createSection(); // Call the API when the component mounts
      // }, []);

    }else if(buttonValue == 0){
      console.log('update data');

      const school_id = Number(schoolId);
      // const number_of_sections = Number(numSections);
      const section_suffix = sectionSuffix;
      // const grade = Number(className.match(/\d+/)[0]); 
    
      const formData = {
        school_id,
        // grade,
        // number_of_sections,
        section_suffix,
        subjects,
        languages,
      };
  console.log('schoolid',schoolId);
  console.log('Form Data:', formData); 

    }
    // console.log('value', buttonValue);
    // Access all form data here

    // if();
  };

  useEffect(() => {
    // API call inside useEffect
    const getSection = async () => {
      

      // const data = {
      //   grade: 6,
      //   number_of_sections: 2,
      //   school_id: 1,
      //   section_suffix: "uppercase",
      //   languages: ["English", "Hindi"],
      //   subjects: [
      //     { subject: "Maths" },
      //     { subject: "Science" },
      //     { subject: "Art" }
      //   ]
      // };

      // const yourBearerToken =
      //   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzI3Nzc5MjA3LCJpYXQiOjE3Mjc3NzU2MDcsImp0aSI6ImEwZTQxOTU5NTRlZDRmZTdiYmMxMzZlM2VmYThhZTc4IiwidXNlcl9pZCI6IjY2ZjUwMzI5ZTFhMDAwNGY3M2ZhMjYzZSJ9.4nVq9GaK91QDXFS2_8LPrseo_3ePWOuiZlUMLP3f858";
      try {
        const response = await axios.get(
          "https://leap2.acadally.com/onboarding/sections/",
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${yourBearerToken}`,
            },
          }
        );
        
        console.log('API Response:', response);
        if(response.status ==200){
          // console.log(response.data.data);

          // console.log(response.data.data.subjects);
          
          // setClassTableCode(response.data.data.public_id);
          // setClassTableName(response.data.data.section_name);
          // setSectionTable(response.data.data.grade);
          // setSubjectTable(response.data.data.languages);
          // setLanguage(response.data.data.subjects);
          // console.log('aaaaaaaa');
          // console.log(response.data.data);

          const formatLanguages = (languageString) => {
            try {
              // Convert the string representation to an actual array
              const parsedArray = JSON.parse(languageString.replace(/'/g, '"'));
              // Join the array into a string
              return parsedArray.join(', ');
            } catch (error) {
              console.error("Failed to parse languages:", error);
              return languageString; // Return the original string in case of error
            }
          };
          
          // const extractedData = response.data.data.map(item => ({
          //   public_id: item.public_id,
          //   subjects: item.subjects.map(sub => sub.subject), // Convert subjects to an array of subject names
          //   section_name: item.section_name,
          //   grade: item.grade,
          //   class_code: item.class_code,
          //   languages: formatLanguages(item.languages), // Convert languages format
          // }));
          // const extractedData = response.data.data.map(item => {
          //   const subjects = Array.isArray(item.subjects)
          //     ? item.subjects.map(sub => sub.subject) // Convert subjects to an array of subject names
          //     : item.subjects // Handle case where there's only one subject, if it's not an array
          
          //   return {
          //     public_id: item.public_id,
          //     subjects: subjects.length ? subjects : [], // Ensure it's always an array, even if empty
          //     section_name: item.section_name,
          //     grade: item.grade,
          //     class_code: item.class_code,
          //     languages: formatLanguages(item.languages), // Convert languages format
          //   };
          // });
          const extractedData = response.data.data.map(item => {
            // Ensure item.subjects is an array or default to an empty array
            const subjects = Array.isArray(item.subjects)
              ? item.subjects.map(sub => sub.subject) // Convert subjects to an array of subject names
              : item.subjects ? [item.subjects] : []; // Handle single subject case, or set to empty array if null
          
            return {
              public_id: item.public_id,
              subjects: subjects, // Will always be an array
              section_name: item.section_name,
              grade: item.grade,
              class_code: item.class_code,
              languages: formatLanguages(item.languages), // Convert languages format
            };
          });
                    
          
          console.log(extractedData);
          setClassData(extractedData);
          // setClassData(response.data.data.map(item => ({
          //   id: response.data.data.public_id,
          //   school_name: response.data.data.school_name,
          //   grade:response.data.data.grade,
          //   // school_shortcode: item.school_shortcode,
          //   // subjects:response.data.data.subjects.join(','),
            
          //   // languages:response.data.data.languages,
           
          // })));
          // console.log('test');
          // console.log(classData);
          // console.log('test');
        }
        // Handle success (e.g., show a success message or redirect)
      } catch (error) {
        console.error('Error calling API:', error);
        // Handle error (e.g., show an error message)
      }
    };
    setReqValue(0);
    getSection(); // Call the API when the component mounts

  }, [reqValue]);

  const resetFormFields = () => {
    setClassName(null);
    setNumSections('');
    setSectionSuffix('');
    setSubjects([]);
    setLanguages([]);
    setEditingIndex(null); // Reset editing index if needed
  };

  const customStyless = {
    control: (provided, state) => ({
      ...provided,
      backgroundColor: state.isDisabled ? '#f0f0f0' : '#fff',
      cursor: state.isDisabled ? 'not-allowed' : 'default',
      opacity: state.isDisabled ? 0.5 : 1,
    }),
    placeholder: (provided) => ({
      ...provided,
      color: '#999',
    }),
  };

  return (
    <div className="right_content">
      <div className="sch-creation-container">
        <div className="left-section">
          <Link href="/createschool" className="link-button">
            <FaArrowLeft />
          </Link>
          <span>Create Class</span>
        </div>
        <div className="right-section">
          <div className="step active">
            <div className="circle tick-circle"></div>
            <span>School Creation</span>
            <div className="line active-line"></div>
          </div>
          <div className="step active">
            <div className="circle">2</div>
            <span>Class Creation</span>
            <div className="line"></div>
          </div>
          <div className="step">
            <div className="circle">3</div>
            <span>Class Grouping</span>
          </div>
        </div>
      </div>

      <div className="creation-wreaper">
        <div className="create-classSection">
          <div className="class-form">
            <div className="school-info">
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

            <form onSubmit={handleSubmit}>
              <div className="class-formRow">
                <div className="inputGroup">
                  <label>Class</label>
                  <Select
                    name="className"
                    //  value={className}
                    // onChange={(selectedOptions) => handleSelectChange(selectedOptions, "className")}
                    onChange={(selectedOptions) => {
                      setClassName(selectedOptions ? selectedOptions.value : null);
                    }}
        
                    options={[
                      { value: "Class 1", label: "Class 1" },
                      { value: "Class 2", label: "Class 2" },
                      { value: "Class 3", label: "Class 3" },
                      { value: "Class 4", label: "Class 4" },
                      { value: "Class 5", label: "Class 5" },
                      { value: "Class 6", label: "Class 6" },
                      { value: "Class 7", label: "Class 7" },
                      { value: "Class 8", label: "Class 8" },
                      { value: "Class 9", label: "Class 9" },
                      { value: "Class 10", label: "Class 10" },
                      { value: "Class 11", label: "Class 11" },
                      { value: "Class 12", label: "Class 12" },
                    ]}
                    placeholder="Select Class"
                    styles={customStyles}
                    components={{ DropdownIndicator }}
                    menuPosition="fixed"
                    disabled={true}
                    // disabled={editingIndex !== null}
                  />
                </div>

                <div className="inputGroup">
                  <label>Number of Sections</label>
                  <input
                    type="text"
                    name="numSections"
                    // value={numSections}
                    // onChange={handleInputChange}
                    onChange={(e) => setNumSections(e.target.value)} 
                    placeholder="Enter No. of Sections"
                    className="form-input"
                    disabled={editingIndex !== null} // Disable if editing
                  />
                </div>

                <div className="inputGroup">
                  <label>Section Suffix</label>
                  <input
                    type="text"
                    name="sectionSuffix"
                    value={sectionSuffix}
                    // onChange={handleInputChange(e)=>{e.target.value}}
                    onChange={(e) => setSectionSuffix(e.target.value)}
                    placeholder="Enter Section Suffix"
                    className="form-input"
                  />
                </div>

                <div className="inputGroup">
                  <label>Subjects</label>
                  <Select
                    name="subject"
                    // value={subjects}
                    value={subjects}
                    
                    // onChange={(selectedOptions) => handleSelectChange(selectedOptions, "subject")}
                    onChange={handleSelectChange} 
                    options={subjectOptions}
                    isMulti
                    styles={customStyles}
                    components={{ MultiValueContainer, DropdownIndicator }}
                    placeholder="Select Subject"
                    hideSelectedOptions={false}
                    menuPosition="fixed"
                  />
                </div>

                <div className="inputGroup">
                  <label>Language</label>
                  <Select
                    name="language"
                    value={languages}
                    // onChange={(selectedOptions) => handleSelectChange(selectedOptions, "language")}
                    onChange={handleSelectChangelang}
                    options={languageOptions}
                    isMulti
                    styles={customStyles}
                    components={{ MultiValueContainer, DropdownIndicator }}
                    placeholder="Select Language"
                    hideSelectedOptions={false}
                    menuPosition="fixed"
                  />
                </div>
              </div>
              <button type="submit" className="create-class-btn" 
              disabled={editingIndex !==null ? false :!isFormValid()}
              value = {editingIndex !== null ? 0 : 1}
              onClick={(e)=> setButtonValue(e.target.value)}
              // onClick={() => { setButtonValue(newValue); }}
        
              >
                {editingIndex !== null ? "Update Class" : "Create Class"}
              </button>
            </form>
          </div>
        </div>

        {classData.length > 0 && (
          <>
            <div className="class-table-section">
              <div className="table-header">
                <span>Total Classes </span>
                <button className="export-btn" onClick={handleExportPDF}>
                  <Image
                    src={csv_img}
                    alt="Export CSV"
                    width={20}
                    height={20}
                    style={{ marginRight: "8px" }}
                  />
                  Export Classes
                </button>
              </div>

              <table {...getTableProps()} className="class-table">
                <thead>
                  {headerGroups.map((headerGroup) => (
                    <tr {...headerGroup.getHeaderGroupProps()} key={headerGroup.id}>
                      {headerGroup.headers.map((column) => (
                        <th {...column.getHeaderProps(column.getSortByToggleProps())} key={column.id}>
                          {column.render("Header")}
                          {["className", "sectionSuffix", "language"].includes(column.id) && (
                            <span style={{ marginLeft: "5px" }}>
                              {column.isSorted ? (
                                column.isSortedDesc ? (
                                  <FaCaretDown />
                                ) : (
                                  <FaCaretUp />
                                )
                              ) : (
                                <TbCaretUpDownFilled />
                              )}
                            </span>
                          )}
                        </th>
                      ))}
                    </tr>
                  ))}
                </thead>
                <tbody {...getTableBodyProps()}>
                  {rows.map((row) => {
                    prepareRow(row);
                    return (
                      <tr {...row.getRowProps()} key={row.id}>
                        {row.cells.map((cell) => (
                          <td {...cell.getCellProps()} key={cell.column.id}>{cell.render("Cell")}</td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <Link href="/groupingcourse" className="nextButton">
              Save & Next
            </Link>
          </>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {isDeleteModalVisible && (
        <div className="modal-overlay" onClick={cancelDelete}>
          <div className="delete-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Delete Classes?</h2>
            <p>Are you sure you want to delete these classes?</p>
            <div className="modal-actions">
              <button onClick={cancelDelete} className="cancel-btn">Cancel</button>
              <button onClick={confirmDelete} className="confirm-btn">Publish</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
