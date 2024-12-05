"use client";
import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useTable, useSortBy } from "react-table";
import { FiFilter } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import { IoSearchOutline } from "react-icons/io5";
import { TbCaretUpDownFilled } from "react-icons/tb";
import { FiEdit3 } from "react-icons/fi";
import Image from "next/image";
import { FaCaretUp, FaCaretDown } from "react-icons/fa";
import redDelete from "../../../public/images/redDelet.svg";
import Loader from "../components/Loader";
import { useRouter } from "next/navigation";
import axiosInstance from "../auth";
export default function TotalUser({
  totalStudent,
  totalTeacher,
  schoolSectionData,
  schoolId,
  schoolName,
  schoolCode,
  board,
  setIsLoader,
  isLoader,
  setCallApi
}) {
  // Added searchInput state and filtering logic
  const [searchInput, setSearchInput] = useState(""); // State for search input
  // Filter the schoolSectionData by Class - Section field based on search input
  const router = useRouter();
  const filteredData = useMemo(
    () =>
      schoolSectionData.filter((item) =>
        item.section_name.toLowerCase().includes(searchInput.toLowerCase())
      ),
    [schoolSectionData, searchInput]
  );
  const columns = React.useMemo(
    () => [
      {
        Header: "Class - Section",
        accessor: "section_name",
      },
      {
        Header: "Students",
        accessor: "total_students",
      },
      {
        Header: "Teacher",
        accessor: "total_teachers",
      },
      {
        Header: "Action",
        accessor: "action",
        disableSortBy: true,
        Cell: ({ row }) => (
          <ActionMenu
            row={row}
            schoolSectionData={schoolSectionData}
            schoolId={schoolId}
            schoolName={schoolName}
            schoolCode={schoolCode}
            board={board}
            setIsLoader={setIsLoader}
            setCallApi={setCallApi}
          />
        ),
      },
    ],
    [schoolSectionData, schoolId, schoolName, schoolCode, board]
  );
  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    useTable({ columns, data: filteredData }, useSortBy);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const toggleFilter = () => setIsFilterOpen(!isFilterOpen);

  const handleBulkUpload = () => {
    setIsLoader(true);
    // const editSchool = schoolId; // Get the value of the button
    router.push(`/onboarding/userdashboard/uploaduser?schoolEditId=${schoolId}&schoolName=${schoolName}&schoolCode=${schoolCode}&schoolBoard=${board}&isClass=false`);
  };

  const handleUserList = () => {
    setIsLoader(true);
    // const editSchool = schoolId; // Get the value of the button
    router.push(`/onboarding/userdashboard/teacherstudentlist?schoolEditId=${schoolId}&schoolName=${schoolName}&schoolCode=${schoolCode}&schoolBoard=${board}`);
  };

  return (
    <div className="right_content">
      {isFilterOpen && (
        <div className="overlay active" onClick={toggleFilter}></div>
      )}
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
            <div className="right-section">
              <button onClick={handleBulkUpload}              
                className="userPageLink"
              >
                Bulk Upload
              </button>
                {/* // href={`/onboarding/userdashboard/uploaduser?schoolEditId=${schoolId}&schoolName=${schoolName}&schoolCode=${schoolCode}&schoolBoard=${board}&isClass=false`} */}
              <button onClick={ handleUserList}
                
                style={{ marginLeft: "30px" }}
              >
                {/* href={`/onboarding/userdashboard/teacherstudentlist?schoolEditId=${schoolId}&schoolName=${schoolName}&schoolCode=${schoolCode}&schoolBoard=${board}`} */}
                <FiEdit3
                  style={{
                    marginLeft: "30px",
                    cursor: "pointer",
                    color: "#3B3E98",
                    fontSize: "20px",
                  }}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="table_head" style={{ paddingTop: "0" }}>
        <p>
          Total Users ({totalStudent} + {totalTeacher})
        </p>
        <div className="table_head_right">
          <div className="input-wrapper" style={{ top: "0" }}>
            <IoSearchOutline className="icon" />
            <input
              type="text"
              className="custom-input"
              placeholder="Search by Class - Section"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)} // Added onChange handler for search
            />
          </div>
          <button onClick={toggleFilter} style={{ width: "180px" }}>
            <FiFilter /> Filter
          </button>
        </div>
      </div>
      {isFilterOpen && <FilterBox toggleFilter={toggleFilter} />}
      <div className="table-wrapper" style={{ maxHeight: "55vh"  }}>
        <table {...getTableProps()} className="table">
          <thead>
            {headerGroups.map((headerGroup, headerGroupIndex) => (
              <tr {...headerGroup.getHeaderGroupProps()} key={headerGroupIndex}>
                {headerGroup.headers.map((column, columnIndex) => (
                  <th
                    {...column.getHeaderProps(column.getSortByToggleProps())}
                    key={columnIndex}
                  >
                    <div className="th-content">{column.render("Header")}</div>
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
      {isLoader ? <Loader /> : ''}
    </div>
  );
}
// FilterBox Component with added Search Input (on the left side)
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
// ActionMenu Component with Delete Confirmation Modal
const ActionMenu = ({
  row,
  schoolSectionData,
  // setTableData,
  schoolId,
  schoolName,
  schoolCode,
  board,
 setIsLoader,
 setCallApi
}) => {
  const [showModal, setShowModal] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const router = useRouter();
  const sectionName = row.original.section_name; // Use section for the delete confirmation
  console.log('row.original',row.original);
  const sectionId = row.original.id;
  console.log('sectionId',sectionId);
  const handleDelete = async() => {
    setShowModal(false);
    console.log("Delete Confirmation");
    console.log(sectionName);
    console.log(sectionId);
    console.log(confirmText);
    // const newData = schoolSectionData.filter((_, index) => index !== row.index);
    // // schoolSectionData(newData);
    // console.log(newData);
    // setShowModal(false);

    // console.log("username",username);
    // setShowDeleteModal(false);
    // setShowModal(false);
    let matchString = `Delete ${sectionName}`;
    // console.log("matchString", matchString);
    // console.log("confirmText", confirmText);
    if (matchString == confirmText) {
      console.log("done");
      try {
        // let data = {
        //   user_ids: [userid],
        //   action: typeDelete.toUpperCase(),
        // };
        // Make the API call with axios
        const response = await axiosInstance.delete(
          `onboarding/sections/${sectionId}/delete/`,
          // data, // data payload goes here as the second argument
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        console.log("response", response);
        if (response.status == 200) {
          setCallApi((prev) => (prev == 0 ? 1 : 0));
          console.log(`User Delete Successfully`);
        } else {
          console.error(`Failed to Delete User`);
        }
        setShowModal(false);
      } catch (error) {
        console.error("An error occurred:", error);
        setShowModal(false);
      }
      // setShowDeleteModal(false);
      setShowModal(false);
    } else {
      // setErrorConfirm(1);
    }

  };
  const handleModalClose = () => {
    setShowModal(false);
  };

  const handleBulkUploadAction = () => {
    console.log("Upload");
    setIsLoader(true);
    // const editSchool = schoolId; // Get the value of the button
    router.push(`/onboarding/userdashboard/uploaduser?schoolEditId=${schoolId}&schoolName=${schoolName}&schoolCode=${schoolCode}&schoolBoard=${board}&section_name=${sectionName}`);
  };

  const handleUserListAction = () => {
    console.log("Upload1");
    setIsLoader(true);
    // const editSchool = schoolId; // Get the value of the button
    router.push(`/onboarding/userdashboard/teacherstudentlist?schoolEditId=${schoolId}&schoolName=${schoolName}&schoolCode=${schoolCode}&schoolBoard=${board}&sectionId=${sectionId}`);
  };

  return (
    <div className="action-buttons">
      <button onClick={handleBulkUploadAction}className="userPageLink">
        {" "}
        Create User
      </button>
      {/* /onboarding/userdashboard/uploaduser?schoolEditId=${schoolId}&schoolName=${schoolName}&schoolCode=${schoolCode}&schoolBoard=${board}&section_name=${sectionName} */}
      <button onClick={handleUserListAction}
      // /onboarding/userdashboard/teacherstudentlist?schoolEditId=${schoolId}&schoolName=${schoolName}&schoolCode=${schoolCode}&schoolBoard=${board}
        // href={`/onboarding/userdashboard/uploaduser?schoolEditId=${schoolId}&schoolName=${schoolName}&schoolCode=${schoolCode}&schoolBoard=${board}&section_name=${sectionName}`} 
        style={{ marginLeft: "30px" }}
      >
        <FiEdit3 style={{ cursor: "pointer", color: "#3B3E98" }} />
      </button>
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
