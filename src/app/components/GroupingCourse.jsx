'use client';
import Link from "next/link";
import { FaArrowLeft, FaCaretUp, FaCaretDown, FaFileCsv } from "react-icons/fa";
import { FiEdit3 } from "react-icons/fi";
import { MdClose } from "react-icons/md";
import { TbCaretUpDownFilled } from "react-icons/tb";
import jsPDF from "jspdf";
import "jspdf-autotable";
import React, { useState, useCallback } from "react";
import Select, { components } from "react-select";
import { useTable, useSortBy } from "react-table";
import Image from 'next/image';
import delete_img from '../../../public/images/Delete_icon.svg';
import export_img from '../../../public/images/csvIcon.svg';

export default function ClassGrouping() {
  const [formData, setFormData] = useState({
    courseName: "",
    subject: "",
    className: [],
  });

  const [classList, setClassList] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [showSubmitButton, setShowSubmitButton] = useState(false);
  const [isDeleteModalVisible, setDeleteModalVisible] = useState(false);
  const [deleteIndex, setDeleteIndex] = useState(null);

  const customStyles = {
    control: (base) => ({
      ...base,
      padding: "10px",
      borderColor: "#dcdcdc",
      backgroundColor: "#fff",
      borderRadius: "5px",
      fontSize: "13px",
      fontWeight: "700",
      color: "rgba(179, 179, 179, 1)",
      display: "flex",
      alignItems: "center",
      minHeight: "50px",
      boxShadow: "none",
    }),
    option: (provided, state) => ({
      ...provided,
      fontWeight: state.isSelected ? 700 : 500,
      fontSize: "14px",
      color: state.isSelected ? "rgba(94, 94, 94, 1)" : "#000",
      backgroundColor: state.isSelected ? "rgba(253, 229, 202, 1)" : "#fff",
      "&:hover": {
        backgroundColor: "rgba(253, 229, 202, 1)",
      },
    }),
    multiValue: (styles) => ({
      ...styles,
      backgroundColor: "rgba(253, 229, 202, 1)",
      color: "#ff8a00",
      borderRadius: "10px",
      border: "1px solid #ff8a00",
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
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      ":hover": {
        backgroundColor: "transparent",
        color: "#ff8a00",
      },
    }),
    dropdownIndicator: (base) => ({
      ...base,
      color: "#ff8a00",
      padding: "0 8px",
      ":hover": {
        color: "#ff8a00",
      },
    }),
    indicatorSeparator: () => ({
      display: "none", // Remove the separator
    }),
    clearIndicator: () => ({
      display: "none", // Remove the cross icon on click
    }),
    placeholder: (styles) => ({
      ...styles,
      color: "rgba(179, 179, 179, 1)",
      fontWeight: "700",
      fontSize: "15px",
    }),
    menuPortal: (base) => ({
      ...base,
      zIndex: 9999,
    }),
  };

  const MultiValueContainer = ({ children, ...props }) => {
    const { selectProps, data } = props;
    const selected = selectProps.value;

    if (selected.length > 2 && selected.indexOf(data) === 1) {
      return (
        <>
          <components.MultiValueContainer {...props}>
            {children}
          </components.MultiValueContainer>
          <span style={{ marginLeft: "5px", color: "#ff8a00", fontSize: "12px" }}>
            +{selected.length - 2} More
          </span>
        </>
      );
    }

    return selected.indexOf(data) < 2 ? (
      <components.MultiValueContainer {...props}>{children}</components.MultiValueContainer>
    ) : null;
  };

  const handleSelectChange = (selectedOptions, name) => {
    setFormData({
      ...formData,
      [name]: selectedOptions,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.courseName && formData.subject && formData.className.length) {
      if (editingIndex !== null) {
        const updatedClassList = [...classList];
        updatedClassList[editingIndex] = formData;
        setClassList(updatedClassList);
        setEditingIndex(null);
      } else {
        setClassList([...classList, formData]);
        setShowSubmitButton(true);
      }

      setFormData({
        courseName: "",
        subject: "",
        className: [],
      });
    }
  };

  const handleDeleteClass = useCallback((classIndex, rowIndex) => {
    const updatedClassList = [...classList];
    updatedClassList[rowIndex].className = updatedClassList[rowIndex].className.filter(
      (_, i) => i !== classIndex
    );
    setClassList(updatedClassList);
  }, [classList]);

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

  const handleEdit = useCallback((index) => {
    setFormData(classList[index]);
    setEditingIndex(index);
  }, [classList]);

  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.autoTable({ html: ".class-table" });
    doc.save("grouped-classes.pdf");
  };

  const classOptions = [
    { value: "Class 6A", label: "Class 6A" },
    { value: "Class 6B", label: "Class 6B" },
    { value: "Class 6C", label: "Class 6C" },
    { value: "Class 6D", label: "Class 6D" },
    { value: "Class 7A", label: "Class 7A" },
    { value: "Class 7B", label: "Class 7B" },
    { value: "Class 7C", label: "Class 7C" },
    { value: "Class 7D", label: "Class 7D" },
  ];

  const subjectOptions = [
    { value: "Math", label: "Math" },
    { value: "Science", label: "Science" },
    { value: "SST", label: "SST" },
    { value: "English", label: "English" },
    { value: "Hindi", label: "Hindi" },
  ];

  const columns = React.useMemo(
    () => [
      {
        Header: "Course Name",
        accessor: "courseName",
        sortType: "basic",
      },
      {
        Header: "Class",
        accessor: "className",
        Cell: ({ value, row }) => {
          const visibleClasses = value.slice(0, 2); // Show only first two classes
          const remainingClassesCount = value.length - 2;

          return (
            <div>
              {visibleClasses.map((classItem, index) => (
                <span key={index} className="class-item">
                  {classItem.label}
                  <MdClose onClick={() => handleDeleteClass(index, row.index)} />
                </span>
              ))}

              {remainingClassesCount > 0 && (
                <span className="more-classes" style={{ color: "#ff8a00", marginLeft: "5px" }}>
                  +{remainingClassesCount} more
                </span>
              )}
            </div>
          );
        },
        sortType: "basic",
      },
      {
        Header: "Subject",
        accessor: "subject.label",
        sortType: "basic",
      },
      {
        Header: "Status",
        accessor: "status",
        Cell: () => (
          <>
            <span className="status-dot" style={{ backgroundColor: "red", marginRight: "10px" }}></span>
            Not Created
          </>
        ),
        sortType: "basic",
      },
      {
        Header: "Action",
        accessor: "action",
        Cell: ({ row }) => (
          <>
            <FiEdit3
              style={{ color: "rgba(97, 102, 174, 1)", cursor: "pointer" }}
              onClick={() => handleEdit(row.index)}
            />
            <Image
              src={delete_img}
              alt="Delete"
              width={20}
              height={20}
              style={{ cursor: "pointer", marginLeft: "10px" }}
              onClick={() => handleDelete(row.index)}  // Trigger the confirmation modal
            />
          </>
        ),
        disableSortBy: true,
      },
    ],
    [handleDelete, handleEdit, handleDeleteClass]
  );

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
  } = useTable(
    {
      columns,
      data: classList,
    },
    useSortBy
  );

  return (
    <div className="right_content">
      <div className="sch-creation-container">
        <div className="left-section">
          <Link href="/createclass" className="link-button">
            <FaArrowLeft />
          </Link>
          <span>Grouping Class & Course</span>
        </div>
        <div className="right-section">
          <div className="step active">
            <div className="circle tick-circle"></div>
            <span>School Creation</span>
            <div className="line active-line"></div>
          </div>
          <div className="step active">
            <div className="circle tick-circle"></div>
            <span>Class Creation</span>
            <div className="line active-line"></div>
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
            <form onSubmit={handleSubmit}>
              <div className="class-formRow">
                <div className="inputGroup" style={{ width: "32%" }}>
                  <label>Course Name</label>
                  <input
                    type="text"
                    name="courseName"
                    value={formData.courseName}
                    onChange={(e) => setFormData({ ...formData, courseName: e.target.value })}
                    placeholder="Write Course Name"
                    className="form-input"
                  />
                </div>

                <div className="inputGroup" style={{ width: "32%" }}>
                  <label>Subject</label>

                  <Select
                    name="subject"
                    value={formData.subject}
                    onChange={(selectedOption) => handleSelectChange(selectedOption, "subject")}
                    options={subjectOptions}
                    styles={customStyles}
                    placeholder="Select Subject"
                    className="dropdown-wrapper"
                    menuPosition="fixed"
                    menuShouldScrollIntoView={false}
                  />
                </div>

                <div className="inputGroup" style={{ width: "32%" }}>
                  <label>Class</label>
                  <Select
                    name="className"
                    value={formData.className}
                    onChange={(selectedOptions) => handleSelectChange(selectedOptions, "className")}
                    options={classOptions}
                    isMulti
                    components={{ MultiValueContainer }}
                    styles={customStyles}
                    placeholder="Select Class"
                    className="dropdown-wrapper"
                    menuPosition="fixed"
                    menuShouldScrollIntoView={false}
                  />
                </div>
              </div>

              <button type="submit" className="create-class-btn">
                {editingIndex !== null ? "Update Class & Course" : "Group Class & Course"}
              </button>
            </form>
          </div>
        </div>

        {classList.length > 0 && (
          <>
            <div className="class-table-section">
              <div className="table-header">
                <span>Total Classes </span>
                <button className="export-btn" onClick={handleExportPDF}>
                  <Image
                    src={export_img}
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
                          {["courseName", "className", "subject.label", "status"].includes(column.id) && (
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

            {showSubmitButton && (
              <Link href="/coursetable" className="nextButton">
                Submit
              </Link>
            )}
          </>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {isDeleteModalVisible && (
        <div className="modal-overlay" onClick={cancelDelete}>
          <div className="delete-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Delete Course?</h2>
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
