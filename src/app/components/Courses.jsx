'use client';
import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { useTable, useSortBy, useFilters } from 'react-table';
import { IoSearchOutline } from 'react-icons/io5';
import 'react-datepicker/dist/react-datepicker.css';
import { FiFilter } from "react-icons/fi";
import { FaPlus } from "react-icons/fa6";
import { RxCross2 } from 'react-icons/rx';
import { FaCaretUp, FaCaretDown, FaAngleDown, FaAngleUp } from 'react-icons/fa';
import { TbCaretUpDownFilled } from 'react-icons/tb';
import Image from 'next/image';
import axiosInstance from '../auth';
import Loader from "../components/Loader";


export default function Courses() {
  const [tableData, setTableData] = useState([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // get school id from url 
  const params = (new URL(document.location)).searchParams;
  const school_id = params.get("school_id");

  useEffect(() => {
    // Function to fetch courses
    const fetchCourses = async () => {
      setLoading(true);  // Start loading
      // setError(null);     // Reset previous errors

      try {
        const url = school_id
          ? `onboarding/courseslist/?school_id=${school_id}`
          : 'onboarding/courseslist/'; // If no school_id, fetch all courses

        const result = await axiosInstance.get(url, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (result.status === 200 && result.data?.data) {
          console.log("Fetched result:", result.data.data);
          const formattedData = result.data.data.map(course => ({
            id: course.course_id,
            short_code: course.short_code,
            courseName: course.course_name,
            schoolName: course.school_name,
            class: course.sections.map(section => section.section_name).join(', '),
            subject: course.subject,
            board: course.board,
            updatedOn: new Date(course.updated_on).toLocaleDateString(),
            is_chapter_added: course.is_chapter_added,
          }));
          setTableData(formattedData);
        } else {
          setError('Error fetching courses: Invalid response format');
          console.error('Error fetching courses:', result.message);
        }
      } catch (err) {
        setError('Error fetching courses: ' + err.message);
        console.error('Error fetching courses:', err);
      } finally {
        setLoading(false); // End loading
      }
    };

    // Clear data when school_id changes (or on first render)
    setTableData([]);
    fetchCourses();
  }, [school_id]);

  const columns = useMemo(
    () => [
      {
        Header: 'Course ID',
        accessor: 'id',
        disableSortBy: true,
      },
      {
        Header: 'Short Code',
        accessor: 'short_code',
      },
      {
        Header: 'Course Name',
        accessor: 'courseName',
      },
      {
        Header: 'School Name',
        accessor: 'schoolName',
      },
      {
        Header: 'Class',
        accessor: 'class',
        Cell: ({ row }) => <ClassroomCell classroom={row.original.class} />,
        disableSortBy: true,
      },
      {
        Header: 'Subject',
        accessor: 'subject',
        disableSortBy: true,
      },
      {
        Header: 'Board',
        accessor: 'board',
      },
      {
        Header: 'Updated On',
        accessor: 'updatedOn',
      },
      {
        Header: 'Action',
        accessor: 'action',
        disableSortBy: true,
        Cell: ({ row }) => (
          <ActionMenu row={row} tableData={tableData} setTableData={setTableData} />
        ),
      },
    ],
    [tableData]
  );

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
  } = useTable({ columns, data: tableData }, useFilters, useSortBy);

  const toggleFilter = () => setIsFilterOpen(!isFilterOpen);

  return (
    <div className="right_content">
         {loading ? <Loader /> : ''}
      <div className="table_head">
        <p>Courses</p>
        <div className="table_head_right">
          <button onClick={toggleFilter}><FiFilter /> Filter</button>
          <Link href="/coursecreation" className="link-button"><FaPlus /> Create Course</Link>
        </div>
      </div>

      {isFilterOpen && <FilterBox toggleFilter={toggleFilter} />}
      {isFilterOpen && <div className="overlay active" onClick={toggleFilter}></div>}

      <div className="table-wrapper">
        <table {...getTableProps()} className="table">
          <thead>
            {headerGroups.map((headerGroup) => (
              <tr {...headerGroup.getHeaderGroupProps()} key={headerGroup.id}>
                {headerGroup.headers.map((column) => (
                  <th {...column.getHeaderProps(column.getSortByToggleProps())} key={column.id}>
                    <div className="th-content">
                      {column.render('Header')}
                      {!column.disableSortBy && (
                        <span>
                          {column.isSorted
                            ? column.isSortedDesc
                              ? <FaCaretDown />
                              : <FaCaretUp />
                            : <TbCaretUpDownFilled />}
                        </span>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody {...getTableBodyProps()} className="tbody_scroll">
            {rows.map((row) => {
              prepareRow(row);
              return (
                <tr {...row.getRowProps()} key={row.id}>
                  {row.cells.map((cell) => (
                    <td {...cell.getCellProps()} key={cell.column.id}>
                      {cell.render('Cell')}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}


// FilterBox Component with Board, School Name, and Class filters
const FilterBox = ({ toggleFilter }) => {
  const [showMoreSchools, setShowMoreSchools] = useState(false);
  const [showMoreClasses, setShowMoreClasses] = useState(false);

  const boards = ['CBSE', 'NCERT'];
  const schools = ['DPS Bangalore', 'Lorem Ipsum 1', 'Lorem Ipsum 2', 'Lorem Ipsum 3', 'Lorem Ipsum 4', 'Lorem Ipsum 5'];
  const classes = ['Class 6A', 'Class 7A', 'Class 8A', 'Class 6B', 'Class 6C', 'Class 6D', 'Class 7B', 'Class 7C'];

  return (
    <div className="filter-box">
      <div className="filter-header">
        <span>Filter</span>
        <button onClick={toggleFilter} className='filter-cross'><RxCross2 /></button>
      </div>

      <div className="filter-body">
        {/* Board Filter */}
        <div className='filter-body-1'>
          <label>Board</label>
          <div className="filter-options">
            {boards.map((board, index) => (
              <label key={index}><input type="checkbox" /> {board}</label>
            ))}
          </div>
        </div>

        {/* School Name Filter */}
        <div className='filter-body-1'>
          <label>School Name</label>
          <div className="input-wrapper">
            <IoSearchOutline className="icon" />
            <input type="text" className="custom-input" placeholder="Search school" />
          </div>
          <div className="filter-options">
            {schools.slice(0, showMoreSchools ? schools.length : 3).map((school, index) => (
              <label key={index}><input type="checkbox" /> {school}</label>
            ))}

            <div className="show-more-container">
              <button className="show-more-btn" onClick={() => setShowMoreSchools(!showMoreSchools)}>
                {showMoreSchools ? 'Show Less' : 'Show More'}
              </button>
            </div>
          </div>
        </div>

        {/* Class Filter */}
        <div className='filter-body-2'>
          <label>Class</label>
          <div className="input-wrapper">
            <IoSearchOutline className="icon" />
            <input type="text" className="custom-input" placeholder="Search class" />
          </div>
          <div className="filter-options">
            {classes.slice(0, showMoreClasses ? classes.length : 3).map((className, index) => (
              <label key={index}><input type="checkbox" /> {className}</label>
            ))}
            <div className="show-more-container">
              <button className="show-more-btn" onClick={() => setShowMoreClasses(!showMoreClasses)}>
                {showMoreClasses ? 'Show Less' : 'Show More'}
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












// // ClassroomCell Component with centered text and icon for expanding classes
// const ClassroomCell = ({ classroom }) => {
//   const [isExpanded, setIsExpanded] = useState(false);
//   const toggleExpand = () => setIsExpanded(!isExpanded);
//   const classroomItems = classroom.split(', ');

//   return (
//     <div
//       onClick={toggleExpand}
//       style={{
//         cursor: 'pointer',
//         display: 'flex',
//         justifyContent: 'center',
//         alignItems: 'center',
//         gap: '5px'
//       }}
//     >
//       <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
//         {isExpanded ? (
//           classroomItems.map((item, idx) => (
//             <div key={idx} style={{ textAlign: 'center' }}>{item}</div>
//           ))
//         ) : (
//           <div>{classroomItems[0]}, +{classroomItems.length - 1} more</div>
//         )}
//       </div>
//       <div>
//         {isExpanded ? <FaAngleUp /> : <FaAngleDown />}
//       </div>
//     </div>
//   );
// };


























// ClassroomCell Component with centered text and icon
const ClassroomCell = ({ classroom }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const toggleExpand = () => setIsExpanded(!isExpanded);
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

















// ActionMenu Component with Delete Confirmation Modal
const ActionMenu = ({ row, tableData, setTableData }) => {
  const [showModal, setShowModal] = useState(false);
  const [confirmText, setConfirmText] = useState('');
  const courseName = row.original.courseName;

  const handleDelete = () => {
    const newData = tableData.filter((_, index) => index !== row.index);
    setTableData(newData);
    setShowModal(false);
  };

  const handleModalClose = () => {
    setShowModal(false);
  };
  return (
    <div className="action-buttons">
      {/* added condition on row.original.is_chapter_added if true then show view course else show update */}
      {row.original.is_chapter_added ? (
        <Link href={`/onboarding/course/updatechapter/${row.original.id}`} passHref>
        {/* <Link href="/onboarding/course/" passHref> */}
          <button className='update-chapter'>Update Course</button>
        </Link>
      ) : (
        <Link href={`/onboarding/course/addchapter/${row.original.id}`} passHref>
        {/* <Link href="/onboarding/course/addchapter/" passHref> */}
          <button className="create-chapter">Create Course</button>
        </Link>
      )}
      <Image
        src="/images/redDelet.svg"
        alt="Delete"
        width={20}
        height={24}
        style={{ cursor: 'pointer' }}
        onClick={() => setShowModal(true)}
      />

      {showModal && (
        <>
          <div className="modal-overlay" onClick={handleModalClose}>
            <div className="delete-modal" style={{width:"400px"}} onClick={(e) => e.stopPropagation()}>
              <h2>Delete Class?</h2>
              <p>Your class will be permanently deleted with no chance of recovery. This cannot be undone.</p>
              <p>
                Type <strong>{`"Delete ${courseName}"`}</strong> to confirm:
              </p>
              <input
                type="text"
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                placeholder="Type above message"
                className="confirm-input"
              />

              <div className="modal-actions">
                <button onClick={handleModalClose} className="cancel-btn">Cancel</button>
                <button
                  onClick={handleDelete}
                  className="confirm-btn"
                  disabled={confirmText !== `Delete ${courseName}`} // Disable button if the text doesn't match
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