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
import axios from "axios";

export default function StudentEdit() {
  const [studentData, setStudentData] = useState([]);
  const [teacherData, setTeacherData] = useState([]);
  const [isTeacherView, setIsTeacherView] = useState(false); // Toggle between student and teacher view
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState(""); // Search query state

  const toggleFilter = () => setIsFilterOpen(!isFilterOpen);

  const columns = useMemo(() => {
    return isTeacherView
      ? teacherColumns(setTeacherData)
      : studentColumns(setStudentData);
  }, [isTeacherView]);

  // Filtered data based on the search query
  const filteredData = useMemo(() => {
    const dataToFilter = isTeacherView ? teacherData : studentData;
    return dataToFilter.filter((item) => {
      const searchLower = searchQuery.toLowerCase();
      return (
        // item.firstname.toLowerCase().includes(searchLower) ||
        // item.lastname.toLowerCase().includes(searchLower) ||
        item.username.toLowerCase().includes(searchLower)
        // item.email.toLowerCase().includes(searchLower)
      );
    });
  }, [searchQuery, studentData, teacherData, isTeacherView]);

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
      data: filteredData, // Use the filtered data here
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

  const OnboardingApiUrl = process.env.NEXT_PUBLIC_ONBOARDING_API_URL;

  useEffect(() => {
    const yourBearerToken =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzI5MDExNjA0LCJpYXQiOjE3Mjg5NzU2MDQsImp0aSI6IjYzNWNkZjE3YWU5YjQyYTk5Mjc4NTE3OTFlZDRlYjJlIiwidXNlcl9pZCI6IjY3MGNhMGU5YjBjMmI3YTJmYjA4Njg5OSJ9.PYfL9nE4QxozoUVEX-eFTrEMUCx7nTTOpvPJfj4I0To";

    const fetchData = async () => {
      try {
        const studentResponse = await axios.get(`${OnboardingApiUrl}student/`, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${yourBearerToken}`,
          },
        });

        if (studentResponse.status === 200) {
          const formattedData = studentResponse.data.data.map((item) => ({
            email: item.user_link?.username,
            username: item.student_name,
            userid: item.public_id,
            classsection: item.class_code,
            status: item.is_active,
            admissionid: item.admission_number,
            firstname: item.user_link?.first_name,
            mobilenumber: item.user_link?.phone_number,
            lastname: item.user_link?.last_name,
          }));
          setStudentData(formattedData);
        }

        const teacherResponse = await axios.get(`${OnboardingApiUrl}teacher/`, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${yourBearerToken}`,
          },
        });

        if (teacherResponse.status === 200) {
          const formattedTeacherData = teacherResponse.data.data.map(
            (item) => ({
              email: item.user_link?.username,
              username: item.user_link.username,
              userid: item.public_id,
              classsection: item.class_codes,
              status: item.is_active,
              firstname: item.user_link?.first_name,
              mobilenumber: item.user_link?.phone_number,
              lastname: item.user_link?.last_name,
            })
          );
          setTeacherData(formattedTeacherData);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [OnboardingApiUrl]);

  return (
    <div className="right_content">
      {/* Header for switching between Student and Teacher View */}
      <div className="sch-creation-container">
        <div className="left-section">
          <Link href="/createuser" className="link-button">
            <FaArrowLeft />
          </Link>
          <span>Edit User</span>
        </div>

        <div className="right-section" style={{ width: "160px" }}>
          <Link
            href="/teacherdetail"
            className="download-template-btn"
            style={{ padding: "10px 33px" }}
          >
            <IoAddSharp />
            Add User
          </Link>
        </div>
      </div>

      {isFilterOpen && (
        <div className="overlay active" onClick={toggleFilter}></div>
      )}

      {/* Filter Component */}
      {isFilterOpen && <FilterBox toggleFilter={toggleFilter} />}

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
                <span className="info-item-down">DPS Bangalore</span>
              </div>
              <div className="info-item">
                <span className="info-item-up">School Code</span>
                <span className="info-item-down">111</span>
              </div>
              <div className="info-item">
                <span className="info-item-up">Board</span>
                <span className="info-item-down">CBSE</span>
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
              Student - {studentData.length}
            </span>

            <span
              className={isTeacherView ? "active-toggle" : ""}
              onClick={() => setIsTeacherView(true)}
              style={{ cursor: "pointer" }}
            >
              Teacher - {teacherData.length}
            </span>
          </div>
        </div>

        {/* Table Header */}
        <div className="table_head" style={{ paddingTop: "0" }}>
          <p>
            {isTeacherView
              ? `Total Teachers (${teacherData.length})`
              : `Total Students (${studentData.length})`}
          </p>

          <div className="table_head_right" style={{ justifyContent: "right" }}>
            <div className="input-wrapper" style={{ top: "0", width: "33%" }}>
              <IoSearchOutline className="icon" />
              <input
                type="text"
                className="custom-input"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)} // Update search query
              />
            </div>

            <button
              onClick={toggleFilter}
              style={{ width: "100px", padding: "5px 10px" }}
            >
              <FiFilter style={{ fontSize: "20px" }} /> Filter
            </button>
            {!isTeacherView && (
              <>
                <Link
                  href="/reshufflestudent"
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
                </Link>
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
            >
              <MdOutlineFileDownload style={{ fontSize: "20px" }} /> Export
            </button>
          </div>
        </div>

        <div className="table-wrapper">
          {/* Student or Teacher Table */}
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

        <div
          style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}
        >
          <button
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
          <Link
            href="/previewuser"
            className="nextButton"
            style={{ width: "250px" }}
          >
            Send Onboarding Message
          </Link>
        </div>
      </div>
    </div>
  );
}

// Columns for Student and Teacher tables
const studentColumns = (setTableData) => [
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
  },
  {
    Header: "Action",
    accessor: "action",
    Cell: ({ row }) => <ActionMenu row={row} setTableData={setTableData} />, // Pass props
  },
];

const teacherColumns = (setTableData) => [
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
  },
  {
    Header: "Action",
    accessor: "action",
    Cell: ({ row }) => <ActionMenu row={row} setTableData={setTableData} />, // Pass props
  },
];

// FilterBox Component
const FilterBox = ({ toggleFilter }) => {
  const [showMoreClasses, setShowMoreClasses] = useState(false);
  const classes = [
    "Class 6A",
    "Class 7A",
    "Class 8A",
    "Class 6B",
    "Class 6C",
    "Class 6D",
    "Class 7B",
    "Class 7C",
  ];

  return (
    <div className="filter-box">
      <div className="filter-header">
        <span>Filter</span>
        <button onClick={toggleFilter} className="filter-cross">
          <RxCross2 />
        </button>
      </div>
      <div className="filter-body">
        <div className="filter-body-2">
          <label>Class</label>
          <div className="input-wrapper">
            <IoSearchOutline className="icon" />
            <input
              type="text"
              className="custom-input"
              placeholder="Search class"
            />
          </div>
          <div className="filter-options">
            {classes
              .slice(0, showMoreClasses ? classes.length : 5)
              .map((className, index) => (
                <label key={index}>
                  <input type="checkbox" /> {className}
                </label>
              ))}
            <div className="show-more-container">
              <button
                className="show-more-btn"
                onClick={() => setShowMoreClasses(!showMoreClasses)}
              >
                {showMoreClasses ? "Show Less" : "Show More"}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="filter-footer">
        <button onClick={toggleFilter}>Reset</button>
        <button onClick={toggleFilter}>Apply</button>
      </div>
    </div>
  );
};

// ActionMenu Component
const ActionMenu = ({ row, setTableData }) => {
  const [showModal, setShowModal] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const sectionName = row.original.classsection; // Use section for the delete confirmation

  const handleDelete = () => {
    const newData = row.original.section.filter(
      (_, index) => index !== row.index
    );
    setTableData(newData);
    setShowModal(false);
  };

  const handleModalClose = () => {
    setShowModal(false);
  };

  return (
    <div className="action-buttons" style={{ gap: "3px" }}>
      <Link href="./edituser">
        <FiEdit3 style={{ cursor: "pointer", color: "#3B3E98" }} />
      </Link>
      <Image
        src={redDelete}
        alt="Delete"
        width={20}
        height={24}
        style={{ cursor: "pointer", marginLeft: "10px" }}
        onClick={() => setShowModal(true)}
      />

      {showModal && (
        <>
          <div className="modal-overlay" onClick={handleModalClose}>
            <div
              className="delete-modal"
              style={{ width: "400px" }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2>Delete Class-Section?</h2>
              <p>
                The section will be permanently deleted with no chance of
                recovery. This cannot be undone.
              </p>
              <p>
                Type <strong>{`"Delete ${sectionName}"`}</strong> to confirm:
              </p>
              <input
                type="text"
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                placeholder="Type above message"
                className="confirm-input"
              />

              <div className="modal-actions">
                <button onClick={handleModalClose} className="cancel-btn">
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="confirm-btn"
                  disabled={confirmText !== `Delete ${sectionName}`}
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
