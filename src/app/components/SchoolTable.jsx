'use client';
import React, { useState,useRef,useEffect } from 'react';
import Link from 'next/link';
import { useTable, useSortBy } from 'react-table';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { CiFilter } from 'react-icons/ci';
import { IoIosAdd } from 'react-icons/io';
import { RxCross2 } from 'react-icons/rx';
import { IoSearchOutline } from 'react-icons/io5';
import { TbCaretUpDownFilled } from 'react-icons/tb';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { FaAngleDown, FaAngleUp, FaCaretUp, FaCaretDown } from 'react-icons/fa';
import '../../../public/style/onboarding.css';
export default function SchoolTable({schools}) {

    // const data = React.useMemo(() => schools, [schools]);
    console.log(schools);
    const data = React.useMemo(() => schools, [schools]);

  // const data = React.useMemo(
  //   () => [
  //     { id: 111, name: 'DPS Gurugram', classroom: 'C6 - 3', students: 450, teachers: 10, date: '01 July 2024' },
  //     { id: 112, name: 'DPS New Delhi', classroom: 'C6 - 3, C7 - 4, C8 - 9', students: 347, teachers: 8, date: '12 July 2024' },
  //     { id: 111, name: 'DPS Gurugram', classroom: 'C6 - 3, C7 - 4, C8 - 9', students: 451, teachers: 10, date: '01 July 2024' },
  //     { id: 112, name: 'DPS New Delhi', classroom: 'C6 - 3, C7 - 4, C8 - 9', students: 341, teachers: 8, date: '12 July 2024' },
  //     { id: 113, name: 'DPS Gurugram', classroom: 'C6 - 3, C7 - 4, C8 - 9', students: 452, teachers: 10, date: '01 July 2024' },
  //     { id: 114, name: 'DPS New Delhi', classroom: 'C6 - 3, C7 - 4, C8 - 9', students: 342, teachers: 8, date: '12 July 2024' },
  //     { id: 115, name: 'DPS Gurugram', classroom: 'C6 - 3, C7 - 4, C8 - 9', students: 453, teachers: 10, date: '01 July 2024' },
  //     { id: 116, name: 'DPS New Delhi', classroom: 'C6 - 3, C7 - 4, C8 - 9', students: 343, teachers: 8, date: '12 July 2024' },
  //     { id: 117, name: 'DPS Gurugram', classroom: 'C6 - 3, C7 - 4, C8 - 9', students: 454, teachers: 10, date: '01 July 2024' },
  //     { id: 118, name: 'DPS New Delhi', classroom: 'C6 - 3, C7 - 4, C8 - 9', students: 344, teachers: 8, date: '12 July 2024' },
  //     { id: 111, name: 'DPS Gurugram', classroom: 'C6 - 3, C7 - 4, C8 - 9', students: 455, teachers: 10, date: '01 July 2024' },
  //     { id: 112, name: 'DPS New Delhi', classroom: 'C6 - 3, C7 - 4, C8 - 9', students: 345, teachers: 8, date: '12 July 2024' },
  //     { id: 113, name: 'DPS Gurugram', classroom: 'C6 - 3, C7 - 4, C8 - 9', students: 456, teachers: 10, date: '01 July 2024' },
  //     { id: 114, name: 'DPS New Delhi', classroom: 'C6 - 3, C7 - 4, C8 - 9', students: 346, teachers: 8, date: '12 July 2024' },
  //     { id: 115, name: 'DPS Gurugram', classroom: 'C6 - 3, C7 - 4, C8 - 9', students: 457, teachers: 10, date: '01 July 2024' },
  //     { id: 116, name: 'DPS New Delhi', classroom: 'C6 - 3, C7 - 4, C8 - 9', students: 347, teachers: 8, date: '12 July 2024' },
  //     { id: 117, name: 'DPS Gurugram', classroom: 'C6 - 3, C7 - 4, C8 - 9', students: 458, teachers: 10, date: '01 July 2024' },
  //     { id: 118, name: 'DPS New Delhi', classroom: 'C6 - 3, C7 - 4, C8 - 9', students: 348, teachers: 8, date: '12 July 2024' },
  //     // Add more school data as needed
  //   ],
  //   []
  // );

  const columns = React.useMemo(
    () => [
      {
        Header: 'School ID',
        accessor: 'id',
        disableSortBy: true,
      },
      {
        Header: 'School Name',
        accessor: 'name',
      },
      {
        Header: 'Classroom',
        accessor: 'classroom',
        Cell: ({ row }) => (
          <ClassroomCell classroom={row.original.classroom} />
        ),
      },
      {
        Header: 'Student',
        accessor: 'students',
      },
      {
        Header: 'Teacher',
        accessor: 'teachers',
      },
      {
        Header: 'Onboarding Date',
        accessor: 'date',
      },
      {
        Header: 'Action',
        accessor: 'action',
        disableSortBy: true,
        Cell: ({row}) => (
          <ActionMenu schoolId={row.original.id} />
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

  return (
    <div className="right_content">
      {/* Dark overlay */}
      {isFilterOpen && <div className="overlay active" onClick={toggleFilter}></div>}

      <div className="table_head">
        <p>School Overview</p>
        <div className="table_head_right">
          <button onClick={toggleFilter}> <CiFilter /> Filter</button>
          <Link href="/createschool" className="link-button"> <IoIosAdd /> Create School</Link>
        </div>
      </div>

      {isFilterOpen && (
        <FilterBox toggleFilter={toggleFilter} selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
      )}

      <div className="table-wrapper">
        <table {...getTableProps()} className="table">
          <thead>
            {headerGroups.map((headerGroup, headerGroupIndex) => (
              <tr {...headerGroup.getHeaderGroupProps()} key={headerGroupIndex}>
                {headerGroup.headers.map((column, columnIndex) => (
                  <th {...column.getHeaderProps(column.getSortByToggleProps())} key={columnIndex}>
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

          <tbody {...getTableBodyProps()} className='tbody_scroll'>
            {rows.map((row, rowIndex) => {
              prepareRow(row);
              return (
                <tr {...row.getRowProps()} key={rowIndex}>
                  {row.cells.map((cell, cellIndex) => (
                    <td {...cell.getCellProps()} key={cellIndex}>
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

// FilterBox Component
const FilterBox = ({ toggleFilter, selectedDate, setSelectedDate }) => (
  <div className="filter-box">
    <div className="filter-header">
      <span>Filter</span>
      <button onClick={toggleFilter} className='filter-cross'><RxCross2 /></button>
    </div>

    <div className="filter-body">
      <div className='filter-body-1'>
        <label>School Name</label>
        <div className="input-wrapper">
          <IoSearchOutline className="icon" />
          <input type="text" className="custom-input" placeholder="Search school" />
        </div>
        <div className="filter-options">
          <label><input type="checkbox" /> DPS Bangalore</label>
          <label><input type="checkbox" /> DPS New Delhi</label>
          <label><input type="checkbox" /> DPS Gurugram</label>
        </div>
      </div>
      <div className="filter-body-2">
        <label>Onboarding Date</label>
        <div className="input-wrapper">
          <IoSearchOutline className="icon" />
          <DatePicker
            selected={selectedDate}
            onChange={(date) => setSelectedDate(date)}
            placeholderText="Search date"
            className="custom-input"
            dateFormat="dd MMMM yyyy"
          />
        </div>
        <div className="filter-options">
          <label><input type="checkbox" /> 01 July 2024</label>
          <label><input type="checkbox" /> 12 July 2024</label>
        </div>
      </div>
    </div>

    <div className="filter-footer">
      <button onClick={toggleFilter}>Reset</button>
      <button onClick={toggleFilter}>Apply</button>
    </div>
  </div>
);

// ClassroomCell Component with centered text and icon
const ClassroomCell = ({ classroom }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const toggleExpand = () => setIsExpanded(!isExpanded);
  // const classroomItems = classroom.split(', ');
  const classroomItems = classroom.includes(', ') ? classroom.split(', ') : [classroom];

return (
    <div
      onClick={classroomItems.length > 1 ? toggleExpand : null} // Only toggle if more than one classroom
      style={{
        cursor: classroomItems.length > 1 ? 'pointer' : 'default', // Pointer only if expandable
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '5px'
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {isExpanded ? (
          classroomItems.map((item, idx) => (
            <div key={idx} style={{ textAlign: 'center' }}>{item}</div>
          ))
        ) : (
          classroomItems.length > 1 ? (
            <div>{classroomItems[0]}, +{classroomItems.length - 1} more</div>
          ) : (
            <div>{classroomItems[0]}</div> // Show single classroom without "more" text
          )
        )}
      </div>
      {classroomItems.length > 1 && ( // Only show the toggle icon if more than one classroom
        <div>
          {isExpanded ? <FaAngleUp /> : <FaAngleDown />}
        </div>
      )}
    </div>
  );

  // return (
  //   <div
  //     onClick={toggleExpand}
  //     style={{
  //       cursor: 'pointer',
  //       display: 'flex',
  //       justifyContent: 'center',
  //       alignItems: 'center',
  //       gap: '5px'
  //     }}
  //   >
  //     <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
  //       {isExpanded ? (
  //         classroomItems.map((item, idx) => (
  //           <div key={idx} style={{ textAlign: 'center' }}>{item}</div>
  //         ))
  //       ) : (
  //         <div>{classroomItems[0]}, +{classroomItems.length - 1} more</div>
  //       )}
  //     </div>
  //     <div>
  //       {isExpanded ? <FaAngleUp /> : <FaAngleDown />}
  //     </div>
  //   </div>
  // );
};
const ActionMenu = ({schoolId}) => {
  // const [openMenu, setOpenMenu] = useState(false);
  // const toggleMenu = () => setOpenMenu(!openMenu);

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

    document.addEventListener('mousedown', handleClickOutside);

    // Cleanup the event listener when the component unmounts
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);


  // return (
  //   <div className="action-buttons">
  //     <button>Class</button>
  //     <button>Course</button>
  //     <button>Users</button>

  //     {/* Three dots menu */}
  //     <div style={{ position: 'relative' }}>
  //       <BsThreeDotsVertical onClick={toggleMenu} />
  //       {openMenu && (
  //         <div className="optionmenu">
  //           <div>Edit</div>
  //           <div>Delete</div>
  //         </div>
  //       )}
  //     </div>
  //   </div>
  // );
  return (
    <div className="action-buttons">
      <button onClick={() => console.log(`Edit ${schoolId}`)}>Class</button>
      <button onClick={() => console.log(`Edit ${schoolId}`)}>Course</button>
      <button onClick={() => console.log(`Edit ${schoolId}`)}>Users</button>

      {/* Three dots menu */}
      <div style={{ position: 'relative' }} ref={menuRef}>
        <BsThreeDotsVertical onClick={toggleMenu} />
        {openMenu && (
          <div className="optionmenu">
            {/* <div>Edit</div>
            <div>Delete</div> */}
            <div onClick={() => console.log(`Edit ${schoolId}`)}>Edit</div>
            <div onClick={() => console.log(`Delete ${schoolId}`)}>Delete</div>

          </div>
        )}
      </div>
    </div>
  );

};
