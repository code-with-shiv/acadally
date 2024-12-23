"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useTable, useSortBy } from "react-table";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { LuFilter } from "react-icons/lu";
import { CiCalendar } from "react-icons/ci";
import { IoMdAdd } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import { IoSearchOutline } from "react-icons/io5";
import { TbCaretUpDownFilled } from "react-icons/tb";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaAngleDown, FaAngleUp, FaCaretUp, FaCaretDown } from "react-icons/fa";
import "../../../public/style/onboarding.css";
import { useRouter } from "next/navigation";
import axios from "axios";
import axiosInstance from "../auth";
import Loader from "../components/Loader";
import { parse } from "date-fns";
export default function SchoolTable({ schools, setReqValue, isLoader, setIsLoader, setAppliedFilters,
  appliedFilters, classSection, startAppliedFilters, setStartAppliedFilters, endAppliedFilters, setEndAppliedFilters }) {

  console.log('classSection1', classSection);
  const router = useRouter();
  const data = React.useMemo(() => schools, [schools]);
  // const [isLoader,setIsLoader] = useState(false);
  const columns = React.useMemo(
    () => [
      {
        Header: "School ID",
        accessor: "id",
        disableSortBy: true,
      },
      {
        Header: "School Name",
        accessor: "name",
      },
      {
        Header: "Classroom",
        accessor: "classroom",
        Cell: ({ row }) => <ClassroomCell classroom={row.original.classroom} />,
      },
      {
        Header: "Student",
        accessor: "students",
      },
      {
        Header: "Teacher",
        accessor: "teachers",
      },
      {
        Header: "Onboarding Date",
        accessor: "date",
      },
      {
        Header: "Action",
        accessor: "action",
        disableSortBy: true,
        Cell: ({ row }) => (
          <ActionMenu
            schoolId={row.original.id}
            schoolNameValue={row.original.name}
            schoolShortcodeValue={row.original.school_shortcode}
            schoolBoardValue={row.original.school_board}
            setReqValue={setReqValue}
            setIsLoader={setIsLoader}
          />
        ),
      },
    ],
    []
  );

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
    state: { sortBy },
  } = useTable({ columns, data }, useSortBy);

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null); // Date picker state
  const toggleFilter = () => setIsFilterOpen(!isFilterOpen);
  const [startDate, setStartDate] = useState(null);





  const handleCreateSchool = () => {
    setIsLoader(true)
    router.push("/onboarding/createschool");
  };


  return (
    <div className="right_content">
      {/* Dark overlay */}
      {isFilterOpen && (
        <div className="overlay active" onClick={toggleFilter}></div>
      )}

      <div className="table_head">
        <p>School Overview</p>
        <div className="table_head_right">
          <button onClick={toggleFilter} style={{ width: 'auto' }}>
            {" "}
            <LuFilter /> Filter
          </button>
          <button onClick={handleCreateSchool} className="link-button" style={{ width: 'auto' }}>
            {" "}
            <IoMdAdd /> Create School
          </button>
        </div>
      </div>

      {isFilterOpen && (
        <FilterBox
          toggleFilter={toggleFilter}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          appliedFilters={appliedFilters}
          setAppliedFilters={setAppliedFilters} classOptions={classSection} setReqValue={setReqValue}
          startAppliedFilters={startAppliedFilters} setStartAppliedFilters={setStartAppliedFilters} endAppliedFilters={endAppliedFilters} setEndAppliedFilters={setEndAppliedFilters}
        />
      )}

      <div className="table-wrapper">
        <table {...getTableProps()} className="table">
          <thead>
            {headerGroups.map((headerGroup, headerGroupIndex) => (
              <tr {...headerGroup.getHeaderGroupProps()} key={headerGroupIndex}>
                {headerGroup.headers.map((column, columnIndex) => (
                  <th
                    {...column.getHeaderProps(column.getSortByToggleProps())}
                    key={columnIndex}
                  >
                    <div className="th-content">
                      {column.render("Header")}
                      {!column.disableSortBy && (
                        <span>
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
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody {...getTableBodyProps()} className="tbody_scroll">
            {rows.length === 0 ? (
              // If no rows, display the "No School Available" message
              <tr>
                <td colSpan={columns.length} className="no-data-message">
                  No School is available. Please check back later.
                </td>
              </tr>
            ) : (
              // Render the rows as usual
              rows.map((row, rowIndex) => {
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
              })
            )}
          </tbody>


        </table>
      </div>
      {isLoader ? <Loader /> : ''}
    </div>
  );
}

// FilterBox Component
// const FilterBox = ({ toggleFilter, selectedDate, setSelectedDate }) => (
//   <div className="filter-box">
//     <div className="filter-header">
//       <span>Filter</span>
//       <button onClick={toggleFilter} className="filter-cross">
//         <RxCross2 />
//       </button>
//     </div>

//     <div className="filter-body">
//       <div className="filter-body-1">
//         <label>School Name</label>
//         {/* <div className="input-wrapper">
//           <IoSearchOutline className="icon" />
//           <input
//             type="text"
//             className="custom-input"
//             placeholder="Search school"
//           />
//         </div> */}
//         {/* <div className="filter-options">
//           <label>
//             <input type="checkbox" /> DPS Bangalore
//           </label>
//           <label>
//             <input type="checkbox" /> DPS New Delhi
//           </label>
//           <label>
//             <input type="checkbox" /> DPS Gurugram
//           </label>
//         </div> */}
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
//   <div className="filter-body-2">
//     <label>Onboarding Date</label>

//     <div style={{margin:'25px 0'}}>
//       <label style={{marginBottom:'0px'}}>Start Date</label>
//       <div className="input-wrapper">

//         <DatePicker
//           selected={selectedDate}
//           onChange={(date) => setSelectedDate(date)}
//           placeholderText="Select Start date"
//           className="custom-input"
//           dateFormat="dd MMMM yyyy"
//           showYearDropdown
//           scrollableYearDropdown
//         />
//         <CiCalendar className="icon" />
//       </div>
//     </div>

//     <div>

//       <label style={{marginBottom:'0px'}}>End Date</label>
//       <div className="input-wrapper">

//         <DatePicker
//           selected={selectedDate}
//           onChange={(date) => setSelectedDate(date)}
//           placeholderText="Select End date"
//           className="custom-input"
//           dateFormat="dd MMMM yyyy"
//           showYearDropdown
//           scrollableYearDropdown
//         />
//         <CiCalendar className="icon" />
//       </div>
//     </div>
//     {/* <div className="filter-options">
//       <label>
//         <input type="checkbox" /> 01 July 2024
//       </label>
//       <label>
//         <input type="checkbox" /> 12 July 2024
//       </label>
//     </div> */}
//   </div>
// </div>

//     <div className="filter-footer">
//       <button onClick={toggleFilter}>Reset</button>
//       <button onClick={toggleFilter}>Apply</button>
//     </div>
//   </div>
// );

const FilterBox = ({ toggleFilter, selectedDate = { selectedDate },
  setSelectedDate = { setSelectedDate }, appliedFilters, setAppliedFilters, classOptions, setReqValue, startAppliedFilters, setStartAppliedFilters, endAppliedFilters, setEndAppliedFilters }) => {
  console.log('classSectionclassSection', classOptions);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClasses, setSelectedClasses] = useState(appliedFilters || []); // Initialize from applied filters
  const [showMoreClasses, setShowMoreClasses] = useState(false);

  //  ----------- Datepicker ------------------ 

  const [isStartDateOpen, setIsStartDateOpen] = useState(false);
  const [isEndDateOpen, setIsEndDateOpen] = useState(false);

  const handleStartDateIconClick = () => {
    setIsStartDateOpen(!isStartDateOpen);
  };
  const handleStartDateInputFocus = () => {
    setIsStartDateOpen(true);
  };
  const handleStartDateClickOutside = () => {
    setIsStartDateOpen(false);
  };

  // Handlers for opening/closing the end date picker
  const handleEndDateIconClick = () => {
    setIsEndDateOpen(!isEndDateOpen);
  };
  const handleEndDateInputFocus = () => {
    setIsEndDateOpen(true);
  };
  const handleEndDateClickOutside = () => {
    setIsEndDateOpen(false);
  };


  const [startDate, setStartDate] = useState(startAppliedFilters ? parse(startAppliedFilters, "dd/MM/yyyy", new Date()) : null);
  const [endDate, setEndDate] = useState(endAppliedFilters ? parse(endAppliedFilters, "dd/MM/yyyy", new Date()) : null); //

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

  // Handle Apply
  const handleApply = () => {
    // if ([...selectedClasses].length > 0) {
    //   setReqValue((prev) => (prev == 0 ? 1 : 0));
    // }
    // console.log('Apply',[...selectedClasses]);
    // setAppliedFilters([...selectedClasses]); // Persist the selection
    // toggleFilter(); // Close the modal

    console.log('startDatestartDatestartDate', startDate);
    const filters = {
      classes: [...selectedClasses],
      startDate: startDate ? startDate.toLocaleDateString("en-GB") : null,
      endDate: endDate ? endDate.toLocaleDateString("en-GB") : null,
    };

    // if (filters.classes.length > 0 || filters.startDate || filters.endDate) {
    //   setReqValue((prev) => (prev === 0 ? 1 : 0));
    // }
    setReqValue((prev) => (prev === 0 ? 1 : 0));
    console.log("Filters Applied:", filters);
    setAppliedFilters(filters.classes); // Persist the filters
    setStartAppliedFilters(filters.startDate);
    setEndAppliedFilters(filters.endDate);
    toggleFilter(); // Close the modal

  };

  // Handle Reset
  const handleReset = () => {
    setSearchTerm("");
    setStartDate(null);
    setEndDate(null);
    setReqValue((prev) => (prev == 0 ? 1 : 0));
    setAppliedFilters([]);
    setSelectedClasses([]);
    setStartAppliedFilters(null);
    setEndAppliedFilters(null);
  };

  return (
    <div className="filter-box">
      <div className="filter-header">
        <span>Filter</span>
        <button onClick={toggleFilter} className="filter-cross">
          &#10006;
        </button>
      </div>
      <div className="filter-body" style={{marginBottom:'50px'}}>
        <label>School Name</label>
        <div className="input-wrapper">
          <IoSearchOutline className="icon" />
          <input
            type="text"
            className="custom-input"
            placeholder="Search School Name"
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

        <div className="filter-body-2">
          <label>Onboarding Date</label>
          <div style={{ margin: "25px 0" }}>
            <label style={{ marginBottom: "0px" }}>Start Date</label>
            <div className="input-wrapper">
              <DatePicker
                selected={startDate}
                onChange={(date) => setStartDate(date)}
                placeholderText="Select Start date" 
                className="custom-input"
                dateFormat="dd-MM-yyyy"
                showYearDropdown
                scrollableYearDropdown
                open={isStartDateOpen}
                onClickOutside={handleStartDateClickOutside}
                onSelect={() => setIsStartDateOpen(false)}
                onFocus={handleStartDateInputFocus}
                customInput={<input style={{ padding: "10px 40px 10px 10px" }} />}
              />
              <CiCalendar 
              className="icon" 
              onClick={handleStartDateIconClick} 
              style={{ cursor: "pointer", left:'auto' , right:'10px' }}  />
            </div>
          </div>

          <div>
            <label style={{ marginBottom: "0px" }}>End Date</label>
            <div className="input-wrapper">
              <DatePicker
                selected={endDate}
                onChange={(date) => setEndDate(date)}
                placeholderText="Select End date"
                style= {{padding:"10px 40px 10px 10px"}}
                className="custom-input"
              
                dateFormat="dd-MM-yyyy"
                showYearDropdown
                scrollableYearDropdown
                open={isEndDateOpen} // Control visibility for end date picker
                onClickOutside={handleEndDateClickOutside}
                onSelect={() => setIsEndDateOpen(false)}
                onFocus={handleEndDateInputFocus}
                customInput={<input style={{ padding: "10px 40px 10px 10px" }} />}
              />
              <CiCalendar className="icon" onClick={handleEndDateIconClick} style={{ cursor: "pointer", left:'auto' , right:'10px' }} />
            </div>
          </div>
        </div>

      </div>
      <div className="filter-footer">
        <button onClick={handleReset}>Reset</button>
        <button onClick={handleApply}>Apply</button>
      </div>
    </div>
  );
};





// ClassroomCell Component with centered text and icon
const ClassroomCell = ({ classroom }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const toggleExpand = () => setIsExpanded(!isExpanded);
  // const classroomItems = classroom.split(', ');
  const classroomItems = classroom.includes(", ")
    ? classroom.split(", ")
    : [classroom];

  return (
    <div
      onClick={classroomItems.length > 1 ? toggleExpand : null} // Only toggle if more than one classroom
      style={{
        cursor: classroomItems.length > 1 ? "pointer" : "default", // Pointer only if expandable
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "5px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {isExpanded ? (
          classroomItems.map((item, idx) => (
            <div key={idx} style={{ textAlign: "center" }}>
              {item}
            </div>
          ))
        ) : classroomItems.length > 1 ? (
          <div>
            {classroomItems[0]}, +{classroomItems.length - 1} more
          </div>
        ) : (
          <div>{classroomItems[0]}</div> // Show single classroom without "more" text
        )}
      </div>
      {classroomItems.length > 1 && ( // Only show the toggle icon if more than one classroom
        <div>{isExpanded ? <FaAngleUp /> : <FaAngleDown />}</div>
      )}
    </div>
  );
};







const ActionMenu = ({
  schoolId,
  schoolNameValue,
  schoolShortcodeValue,
  schoolBoardValue,
  setReqValue,
  setIsLoader,
}) => {
  const router = useRouter();
  const [openMenu, setOpenMenu] = useState(false);
  const menuRef = useRef(null);

  const toggleMenu = () => setOpenMenu(!openMenu);
  // Close the menu if clicked outside of it
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    // Cleanup the event listener when the component unmounts
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleEdit = (schoolId) => {
    setIsLoader(true);
    const editSchool = schoolId; // Get the value of the button
    router.push(`/onboarding/createschool?schoolEditId=${editSchool}`);
  };

  const handleEditClass = (
    schoolId,
    schoolNameValue,
    schoolShortcodeValue,
    schoolBoardValue
  ) => {
    setIsLoader(true);
    router.push(
      `/onboarding/createclass?schoolname=${schoolNameValue}&schoolcode=${schoolShortcodeValue}&board=${schoolBoardValue}&schoolid=${schoolId}`
    );
  };

  const handleEditCourse = (
    schoolId
  ) => {
    setIsLoader(true);
    console.log(`Edit Course`, schoolId);
    router.push(
      `/onboarding/course/list?school_id=${schoolId}`
    );
  };
  // https://leap2.acadally.com/onboarding/course/addchapter/1
  const handleDelete = (schoolId) => {
    const deleteSchool = schoolId; // Get the value of the button
    const formData = new FormData();
    formData.append("deleted", true);
    // Function to send form data
    async function delete_School() {
      function logFormData(formData) {
        for (const [key, value] of formData.entries()) {
          // console.log(`${key}:`, value);
        }
      }
      logFormData(formData);
      try {
        if (deleteSchool > 0) {
          const formData = new FormData();
          formData.append("deleted", true);
          const response = await axiosInstance.patch(
            `onboarding/schools/${deleteSchool}/update`,
            formData,
            {
              headers: {
                "Content-Type": "multipart/form-data", // Important for form data
              },
            }
          );
          setOpenMenu(false);
          if (response.status == 200 || response.status == 201) {
            setReqValue((prevValue) => 1 - prevValue);
          }
        }
      } catch (error) {
        setOpenMenu(false);
        console.error(
          "Error creating school:",
          error.response?.data || error.message
        );
      }
    }
    delete_School();
  };
  const usersEdit = (
    schoolId,
    schoolNameValue,
    schoolShortcodeValue,
    schoolBoardValue
  ) => {
    setIsLoader(true);
    const editSchool = schoolId; // Get the value of the button
    router.push(
      `/onboarding/userdashboard?schoolEditId=${editSchool}&schoolName=${schoolNameValue}&schoolCode=${schoolShortcodeValue}&schoolBoard=${schoolBoardValue}`
    );
  };
  // https://leap2.acadally.com/onboarding/course/addchapter/1
  return (
    <div className="action-buttons">
      <button
        onClick={() =>
          handleEditClass(
            schoolId,
            schoolNameValue,
            schoolShortcodeValue,
            schoolBoardValue
          )
        }
      >
        Class
      </button>
      <button onClick={() => handleEditCourse(
        schoolId,
      )
      }>Course</button>
      <button
        onClick={() =>
          usersEdit(
            schoolId,
            schoolNameValue,
            schoolShortcodeValue,
            schoolBoardValue
          )
        }
      >
        Users
      </button>
      {/* Three dots menu */}
      <div style={{ position: "relative" }} ref={menuRef}>
        <BsThreeDotsVertical onClick={toggleMenu} />
        {openMenu && (
          <div className="optionmenu">
            <div onClick={() => handleEdit(schoolId)}>Edit</div>
            <div onClick={() => handleDelete(schoolId)}>Delete</div>
          </div>
        )}
      </div>
    </div>
  );
};
