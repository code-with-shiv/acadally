"use client";
import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useTable, useSortBy, useRowSelect } from "react-table";
import { FiFilter } from "react-icons/fi";
import { IoSearchOutline } from "react-icons/io5";
import { FaArrowLeft, FaCaretDown, FaCaretUp } from "react-icons/fa";

import { IoAddSharp } from "react-icons/io5";
import { MdOutlineFileDownload } from "react-icons/md";
import { PiShuffleBold } from "react-icons/pi";
import { FiTrendingUp } from "react-icons/fi";
import { FiEdit3 } from "react-icons/fi";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import redDelete from "../../../public/images/redDelet.svg";

import { TbCaretUpDownFilled } from "react-icons/tb";
import { useRouter } from "next/navigation";
import axiosInstance from "../auth";
import Loader from "../components/Loader";
import axios from "axios";

import { saveAs } from 'file-saver';
import { parse } from 'json2csv';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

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
  onboardingStatusApplied, setOnboardingStatusApplied,
  rolevalue
}) {

  const teacherCount = allData.total_teacher_count;
  const studentCount = allData.total_students_count;
  const [allStudentData, setAllStudentData] = useState([]);
  const [allTeacherData, setAllTeacherData] = useState([]);
  const [totalTeacher, setTotalTeacher] = useState(0);
  const [totalStudent, setTotalStudent] = useState(0);
  const teacherDatas = allData.teachers;
  const studentDatas = allData.students;

  console.log('rolevalue',rolevalue);

  const router = useRouter();

  const [classSection, setClassSection] = useState([]);
  // console.log('appliedFiltersappliedFilters',appliedFilters);
  useEffect(() => {
    setIsLoader(true);
    // let apiUrl;
    // apiUrl = `${OnboardingApiUrl}schools/${schoolId}/sections/`;
    const apiCall = async () => {
      try {
        const response = await axiosInstance.get(`onboarding/schools/${schoolId}/sections_names/
`, {
          headers: {
            "Content-Type": "application/json",
            // Authorization: `Bearer ${yourBearerToken}`,
          },
        });

        if (response.status == 200) {

          console.log('responsesection', response.data.data);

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
          console.log('result1', result);
          // setIsLoader(false);
        }
        // setIsLoader(false);
      } catch (error) {
        // setIsLoader(false);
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
        classsection: teacher.class_course_association.length > 0
          ? teacher.class_course_association.map(item => item.class_name).join(',')
          : '',
        mobilenumber: teacher.user_id.phone_number, // Assuming Indian phone numbers
        email: teacher.user_id.email,
        onboardingstatus: teacher.onboarding_state ? "Sent" : "Not Sent",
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
        onboardingstatus: student.onboarding_state ? "Sent" : "Not Sent",
        roles: student.user_id.roles,
      }));

      setAllStudentData(transformedDataStudent);
    }
  }, [teacherDatas, studentDatas]);
console.log('rolevaluerolevaluerolevalue',rolevalue);
  const [isTeacherView, setIsTeacherView] = useState(false ); // Toggle between student and teacher view
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const toggleFilter = () => setIsFilterOpen(!isFilterOpen);

  useEffect(() => {
    console.log('rolevaluerolevaluerolevalue', rolevalue);
    setIsTeacherView(rolevalue == 2 ? true : false);
  }, [rolevalue]); 

  const [searchQuery, setSearchQuery] = useState(""); // Search query state

  console.log('isTeacherViewisTeacherView', isTeacherView);
  // Filter the data based on search query
  const filteredData = useMemo(() => {
    const dataToFilter = isTeacherView ? allTeacherData : allStudentData;

    return dataToFilter.filter((item) => {
      const searchLower = searchQuery.toLowerCase();
      return (
        item.firstname.toLowerCase().includes(searchLower) ||
        item.lastname.toLowerCase().includes(searchLower) ||
        item.username.toLowerCase().includes(searchLower) ||
        item.email.toLowerCase().includes(searchLower)
      );
    });
  }, [searchQuery, allStudentData, allTeacherData, isTeacherView]);

  const columns = useMemo(() => {
    return isTeacherView
      ? teacherColumns(setCallApi, schoolId, schoolName, schoolCode, board,setIsLoader)
      : studentColumns(setCallApi, schoolId, schoolName, schoolCode, board, setIsLoader);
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
      data: filteredData, // Use filtered data here
    },
    useSortBy, // Sorting hook
    useRowSelect,
    (hooks) => {
      hooks.visibleColumns.push((columns) => [
        {
          id: "selection",
          Header: ({ getToggleAllRowsSelectedProps }) => (
            <input type="checkbox" {...getToggleAllRowsSelectedProps()} />
          ),
          Cell: ({ row }) => (
            <input type="checkbox" {...row.getToggleRowSelectedProps()} />
          ),
        },
        ...columns,
      ]);
    }
  );

  const selectedUserIds = selectedFlatRows.map((row) => row.original.userid);
  // Log the selected userIds to the console
  console.log("Selected User IDs: ", selectedUserIds);

  const handleGoBack = () => {
    setIsLoader(true);
    router.back();
  };

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [confirmTextAll, setConfirmTextAll] = useState("");
  const [typeDeleteAll, setTypeDeleteAll] = useState("");
  const [errorConfirmAll, setErrorConfirmAll] = useState(0);
  const handleModalClose = () => {
    setShowDeleteModal(false);
    setShowModal(false);
  };

  const handleUserActionAll = async (action) => {
    setConfirmTextAll("");
    setErrorConfirmAll(0);
    setTypeDeleteAll(action);
    console.log("action", action);

    setShowDeleteModal(false);
    setShowModal(true);
  };

  const handleDeleteAll = async () => {
    console.log("schoolName", schoolName);
    let matchStringAll = `${typeDeleteAll} ${schoolName}`;
    if (matchStringAll == confirmTextAll) {
      try {
        let data = {
          user_ids: selectedUserIds,
          action: typeDeleteAll.toUpperCase(),
        };
        console.log("datadata", data);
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
          console.log(`User ${typeDeleteAll}d successfully`);
        } else {
          console.error(`Failed to ${typeDeleteAll} user`);
        }
      } catch (error) {
        console.error("An error occurred:", error);
      }
      // setShowDeleteModal(false);
      setShowModal(false);
    } else {
      setErrorConfirmAll(1);
    }
  };
  const handleCreateUserOne = () => {
    setIsLoader(true);
    // const editSchool = schoolId; // Get the value of the button
    router.push(`/onboarding/userdashboard/createuser?schoolEditId=${schoolId}&schoolName=${schoolName}&schoolCode=${schoolCode}&schoolBoard=${board}`);
  };

  const handlereshuffle = () => {
    setIsLoader(true);
    // const editSchool = schoolId; // Get the value of the button
    router.push(`/onboarding/userdashboard/reshufflestudent?schoolEditId=${schoolId}&schoolName=${schoolName}&schoolCode=${schoolCode}&schoolBoard=${board}`);
  };
  // setIsLoader


  const handleExport = async () => {
    let user_role = isTeacherView ? 'teacher' : 'student';

    try {
      // Make API call to get user data in JSON format
      const response = await axiosInstance.get(`/onboarding/export/users/?school_id=${schoolId}&user_role=${user_role}`);

      // Check if response is successful
      if (response.status === 200) {
        // Convert JSON data to CSV
        const csvData = parse(response.data.data); // Assuming the response data is an array of user data

        // Create a Blob object and trigger download
        const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
        saveAs(blob, `${user_role}_data.csv`); // Save as "user_data.csv"
      } else {
        console.error("Error fetching data:", response.status);
      }
    } catch (error) {
      console.error("Error during API call:", error);
    }
  };


  const handleOnboardingMessage = async () => {
    setIsLoader(true);
    console.log("username1111111");
    console.log("isTeacherView", isTeacherView);
    console.log("selectedUserIdsselectedUserIds", selectedUserIds);

    let user_role = isTeacherView ? 'teacher' : 'student';

    let users_id = selectedUserIds.length > 0 ? selectedUserIds.join(",") : '';

    console.log('users_id', users_id);
    console.log('user_role', user_role);
    try {
      // Make API call to get user data in JSON format
      const response = await axiosInstance.post(`onboarding/send-onboarding-message/?user_ids=${users_id}&user_role=${user_role}`);
      console.log('send msg', response);

      // Check if response is successful
      if (response.status == 200) {
        // Convert JSON data to CSV
        setIsLoader(false);
        console.log('send msg1', response);
        toast.success(response.data.message, {
          position: "bottom-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
          onClose: () => {
          },
        });
      } else {
        console.error("Error fetching data:", response.status);
      }
    } catch (error) {
      setIsLoader(false);
      toast.error(response.data.message, {
        position: "bottom-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        onClose: () => {
        },
      });
      console.error("Error during API call:", error);
    }
    // setCallApi((prev) => (prev == 0 ? 1 : 0));
    setTimeout(() => {
      setCallApi((prev) => (prev === 0 ? 1 : 0));
    }, 4000); // 4000 milliseconds = 4 seconds
    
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
            style={{ padding: "10px 33px" }}
          >
            <IoAddSharp />
            Add User
          </button>
        </div>
      </div>
      {isFilterOpen && (
        <div className="overlay active" onClick={toggleFilter}></div>
      )}
      {isFilterOpen && <FilterBox toggleFilter={toggleFilter} appliedFilters={appliedFilters}
          setAppliedFilters={setAppliedFilters} classOptions={classSection} setCallApi={setCallApi} sectionId={sectionId} onboardingStatusApplied={onboardingStatusApplied} setOnboardingStatusApplied={setOnboardingStatusApplied}/>}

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
          style={{ margin: "10px 0", padding: "20px 20px 0" }}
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
          <p>
            {isTeacherView
              ? `Total Teachers (${totalTeacher})`
              : `Total Students (${totalStudent})`}
          </p>

          <div className="table_head_right" style={{ justifyContent: "right" }}>
            <div className="input-wrapper" style={{ top: "0", width: "28%" }}>
              <IoSearchOutline className="icon" />
              <input
                type="text"
                className="custom-input"
                placeholder="Search"
                value={searchQuery} // Bind the input to the searchQuery state
                onChange={(e) => setSearchQuery(e.target.value)} // Update searchQuery on input change
              />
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
                <button onClick={handlereshuffle}
                  // href={`/onboarding/userdashboard/reshufflestudent?schoolEditId=${schoolId}&schoolName=${schoolName}&schoolCode=${schoolCode}&schoolBoard=${board} `}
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
                <Link
                  href="/promotion"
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
                </Link>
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

        {/* Table Content */}
        <div className="table-wrapper" style={{ maxHeight:'calc(100vh - 200px)'}}>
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
        </div>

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
            <button onClick={() => handleOnboardingMessage()} className="nextButton" style={{ width: "250px" }}>
              Send Onboarding Message
            </button>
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
                    <p>
                    Your Users will be permanently deleted with no chance of recovery. this cannot be undone.
                    </p>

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
                      <button
                        onClick={handleDeleteAll}
                        className="confirm-btn"
                      // disabled={confirmText !== `Delete test`}
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                </div>

              </>
            )}
          </div>
        )}
      </div>
      {isLoader ? <Loader /> : ''}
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
    {
      Header: "Onboarding Status",
      accessor: "onboardingstatus",
     
      Cell: ({ row }) => {
        // Access the 'created' value from the row's original data
        console.log('row.originalonboardingstatus',row.original);
        const isCreated = (row.original.onboardingstatus == 'Sent') ? true : false;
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
    {
      Header: "Onboarding Status",
      accessor: "onboardingstatus",

      Cell: ({ row }) => {
        // Access the 'created' value from the row's original data
        console.log('row.originalonboardingstatus',row.original);
        const isCreated = (row.original.onboardingstatus == 'Sent') ? true : false;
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

// FilterBox Component
// const FilterBox = ({ toggleFilter }) => {
//   const [showMoreClasses, setShowMoreClasses] = useState(false);
//   const classes = [
//     "Class 6A",
//     "Class 7A",
//     "Class 8A",
//     "Class 6B",
//     "Class 6C",
//     "Class 6D",
//     "Class 7B",
//     "Class 7C",
//   ];

//   return (
//     <div className="filter-box">
//       <div className="filter-header">
//         <span>Filter</span>
//         <button onClick={toggleFilter} className="filter-cross">
//           <RxCross2 />
//         </button>
//       </div>
//       <div className="filter-body">
//         <div className="filter-body-2">
//           <label>Class</label>
//           <div className="input-wrapper">
//             <IoSearchOutline className="icon" />
//             <input
//               type="text"
//               className="custom-input"
//               placeholder="Search class"
//             />
//           </div>
//           <div className="filter-options">
//             {classes
//               .slice(0, showMoreClasses ? classes.length : 5)
//               .map((className, index) => (
//                 <label key={index}>
//                   <input type="checkbox" /> {className}
//                 </label>
//               ))}
//             <div className="show-more-container">
//               <button
//                 className="show-more-btn"
//                 onClick={() => setShowMoreClasses(!showMoreClasses)}
//               >
//                 {showMoreClasses ? "Show Less" : "Show More"}
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="filter-footer">
//         <button onClick={toggleFilter}>Reset</button>
//         <button onClick={toggleFilter}>Apply</button>
//       </div>
//     </div>
//   );
// };

// const FilterBox = ({ toggleFilter, appliedFilters, setAppliedFilters,classOptions,setCallApi }) => {
//   console.log('classSectionclassSection',classOptions);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedClasses, setSelectedClasses] = useState(appliedFilters || [31]); // Initialize from applied filters
//   const [showMoreClasses, setShowMoreClasses] = useState(false);

//   // Filter classes based on search term
//   const filteredClasses = classOptions.filter((classOption) =>
//     classOption.label.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   // Handle checkbox selection
//   const handleCheckboxChange = (value) => {
//     setSelectedClasses((prevSelected) =>
//       prevSelected.includes(value)
//         ? prevSelected.filter((item) => item !== value)
//         : [...prevSelected, value]
//     );
//   };

//   // Handle Apply
//   const handleApply = () => {
//     if ([...selectedClasses].length > 0) {
//     setCallApi((prev) => (prev == 0 ? 1 : 0));
//     }
//     console.log('Apply',[...selectedClasses]);
//     setAppliedFilters([...selectedClasses]); // Persist the selection
//     toggleFilter(); // Close the modal
//   };

//   // Handle Reset
//   const handleReset = () => {
//     setSearchTerm("");
//     setCallApi((prev) => (prev == 0 ? 1 : 0));
//     setAppliedFilters([]);
//     setSelectedClasses([]);
//   };

//   return (
//     <div className="filter-box">
//       <div className="filter-header">
//         <span>Filter</span>
//         <button onClick={toggleFilter} className="filter-cross">
//           &#10006;
//         </button>
//       </div>
//       <div className="filter-body">
//         <label>Class</label>
//         <div className="input-wrapper">
//           <input
//             type="text"
//             className="custom-input"
//             placeholder="Search class"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//         </div>
//         <div className="filter-options">
//           {filteredClasses
//             .slice(0, showMoreClasses ? filteredClasses.length : 5) // Show more functionality
//             .map((classOption, index) => (
//               <label key={index}>
//                 <input
//                   type="checkbox"
//                   value={classOption.value}
//                   checked={selectedClasses.includes(classOption.value)} // Retain checkbox state
//                   onChange={() => handleCheckboxChange(classOption.value)}
//                 />
//                 {classOption.label}
//               </label>
//             ))}
//           {filteredClasses.length > 5 && ( // Only show the button if there are more than 5 items
//             <div className="show-more-container">
//               <button
//                 className="show-more-btn"
//                 onClick={() => setShowMoreClasses(!showMoreClasses)}
//               >
//                 {showMoreClasses ? "Show Less" : "Show More"}
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//       <div className="filter-footer">
//         <button onClick={handleReset}>Reset</button>
//         <button onClick={handleApply}>Apply</button>
//       </div>
//     </div>
//   );
// };

const FilterBox = ({ toggleFilter, appliedFilters, setAppliedFilters, classOptions, setCallApi,sectionId,onboardingStatusApplied, setOnboardingStatusApplied }) => {
  console.log('classSectionclassSection', classOptions);
    // State for managing "Sent" and "Not Sent" checkboxes
    const [onboardingStatus, setOnboardingStatus] = useState({
      sent: onboardingStatusApplied?.sent || false,
      notSent: onboardingStatusApplied?.notSent || false,    
    });
  
  console.log('sectionId', sectionId);
  const [searchTerm, setSearchTerm] = useState("");
  let sectionDefault = sectionId ? [parseInt(sectionId)] : [];
  console.log('sectionDefault', sectionDefault);
  // Initialize the selectedClasses with appliedFilters or default to [31]
  const [selectedClasses, setSelectedClasses] = useState(appliedFilters.length > 0 ? appliedFilters : sectionDefault); // Default to 31 (Class 6B)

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

  // Handle Apply
  const handleApply = () => {
    if ([...selectedClasses].length > 0) {
      setCallApi((prev) => (prev === 0 ? 1 : 0));
    }
    console.log('onboardingStatus',onboardingStatus);
    console.log('Apply', [...selectedClasses]);
    setAppliedFilters([...selectedClasses]); // Persist the selection

    setOnboardingStatusApplied(onboardingStatus);
    toggleFilter(); // Close the modal
  };

  // Handle Reset
  const handleReset = () => {
    
    setSearchTerm("");
    setCallApi((prev) => (prev === 0 ? 1 : 0));
    setAppliedFilters([]);
    setSelectedClasses(sectionDefault); // Reset to default selection (Class 6B)
    setOnboardingStatusApplied({ sent: false, notSent: false }); // Reset onboarding status
    console.log('onboardingStatus',onboardingStatus);
  };

  return (
    <div className="filter-box">
      <div className="filter-header">
        <span>Filter</span>
        <button onClick={toggleFilter} className="filter-cross">
          &#10006;
        </button>
      </div>

      <div className='filter-body-1'>
        <label>Onboarding Status </label>
        <div className="filter-options">
          {/* <label><input type="checkbox" /> Sent</label>
          <label><input type="checkbox" />Not Sent </label> */}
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

      <div className="filter-body" style={{ marginTop: '0px' }}>
        <label>Class</label>
        <div className="input-wrapper">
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
  setIsLoader
}) => {
  const [showModal, setShowModal] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [typeDelete, setTypeDelete] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [errorconfirm, setErrorConfirm] = useState(0);
  const sectionName = row.original.classsection;
  // Use section for the delete confirmation
  const userid = row.original.userid;
  const role = row.original.roles;
  const username = row.original.username;
  // setCallApi(6);
  const handleDelete = async () => {
    // setIsLoader(false);
    console.log("username", username);
    setShowDeleteModal(false);

    let matchString = `${typeDelete} ${username}`;
    console.log("matchString", matchString);
    console.log("confirmText", confirmText);
    if (matchString == confirmText) {
      console.log("done");
      try {
        let data = {
          user_ids: [userid],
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
        console.log("response", response);
        if (response.status == 200) {
          toast.success(response.data.message, {
            position: "bottom-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
            onClose: () => {
            },
          });
          // setCallApi((prev) => (prev == 0 ? 1 : 0));
          setTimeout(() => {
            setCallApi((prev) => (prev === 0 ? 1 : 0));
          }, 4000);
          console.log(`User ${typeDelete}d successfully`);
        //   toast.success(response.data.message, {
        //   position: "bottom-center",
        //   autoClose: 5000,
        //   hideProgressBar: false,
        //   closeOnClick: true,
        //   pauseOnHover: true,
        //   draggable: true,
        //   progress: undefined,
        //   theme: "colored",
        //   onClose: () => {
        //   },
        // });
        } else {
          console.error(`Failed to ${typeDelete} user`);
        }
      } catch (error) {
        toast.error(error.message, {
          position: "bottom-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
          onClose: () => {
          },
        });
        console.error("An error occurred:", error);
      }
      // setShowDeleteModal(false);
      setShowModal(false);
    } else {
      setErrorConfirm(1);
    }
  };

  const handleModalClose = () => {
    setShowDeleteModal(false);
    setShowModal(false);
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
    router.push(`/onboarding/userdashboard/createuser?schoolEditId=${schoolId}&schoolName=${schoolName}&schoolCode=${schoolCode}&schoolBoard=${board}&user=${userid}&role=${role}`
    );
  };


  return (
    <div className="dfjc" style={{ gap: "6px" }}>
      <button
        className="simple-button"
        onClick={handleUserEdit}
      >
        <FiEdit3 style={{ cursor: "pointer", color: "#3B3E98" }} />
      </button>

      <Image
        src={redDelete}
        alt="Delete"
        width={20}
        height={24}
        style={{ cursor: "pointer"}}
        onClick={() => setShowDeleteModal(true)}
      />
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
              // onClick={() => { setShowDeleteModal(false); setShowModal(true); }}
              >
                {" "}
                Delete
              </button>
              <button
                className="confirm-btn"
                style={{ borderRadius: "5px", margin: "5px" }}
                // onClick={() => { setShowDeleteModal(false); setShowModal(true); }}
                onClick={() => handleUserAction("Suspend")}
              >
                {" "}
                Suspend{" "}
              </button>
              <button
                className="confirm-btn"
                style={{ borderRadius: "5px", margin: "5px" }}
                // onClick={() => { setShowDeleteModal(false); setShowModal(true); }}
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
              <h2>{`${typeDelete} ${role} ?`}</h2>
              <p>
                {`Your ${role} will be permanently deleted with no chance of recovery. this cannot be undone.`}
              </p>

              <p>
                Type <strong>{`${typeDelete} ${username}`}</strong> to confirm:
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

              <div className="modal-actions" style={{ marginTop: "10px" }}>
                <button onClick={handleModalClose} className="cancel-btn">
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="confirm-btn"
                // disabled={confirmText !== `Delete ${sectionName}`}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
