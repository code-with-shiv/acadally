// ClassDropdown.jsx
import React, { useState, useEffect, useMemo } from "react";
import Select from "react-select";
import { FiChevronDown } from "react-icons/fi";
import { useTeacherClassesList } from '../../hooks/teacher/useTeacherClassesList';

const ClassDropdown = ({ onClassChange }) => {
    // Fetching classes list internally
    const { classesList, loading: classesLoading, error: classesError } = useTeacherClassesList();

    // Internal state for selected class
    const [selectedClass, setSelectedClass] = useState(null);

    // Generate class options for the dropdown
    const classOptions = useMemo(() => {
        return classesList?.map((classData) => ({
            value: classData.class_name,
            label: classData.class_name,
            sectionId: classData.section_id,
            courseId: classData.course_id,
        })) || [];
    }, [classesList]); // Recalculate only when classesList changes

    // Handle dropdown change
    const handleDropdownChange = (selectedOption) => {
        console.log("Selected Class:", selectedOption);
        const newSectionId = selectedOption.sectionId;
        const newCourseId = selectedOption.courseId;

        setSelectedClass(selectedOption);  // Update selected class

        // Pass selected values to the parent component (if onClassChange is provided)
        if (onClassChange) {
            onClassChange(newSectionId, newCourseId, selectedOption);
        }
    };

    // Handle URL params for selecting class from the URL (optional, can be removed if not needed)
    useEffect(() => {
        const searchParams = new URLSearchParams(window.location.search);
        const class_id = parseInt(searchParams.get('class_id'), 10);
        const course_id = parseInt(searchParams.get('course_id'), 10);

        if (class_id && course_id) {
            // setClassId(class_id);
            // setCourseId(course_id);
            const classOption = classOptions.find(
                (option) => option.sectionId === class_id && option.courseId === course_id
            );
            if (classOption) {
                setSelectedClass(classOption);  // Set the selected class from URL params
            }
        }
    }, [classOptions]); // Re-run when classOptions change

    // Optionally handle loading and error states
    if (classesLoading) return <div>Loading classes...</div>;
    if (classesError) return <div>Error loading classes</div>;


    const customStyles = {
        control: (base) => ({
            ...base,
            border: '1px solid #6166AE',
            boxShadow: '0px 2px 5px rgba(0, 0, 0, 0.1)',
            borderRadius: '8px',
            padding: '5px',
            cursor: 'pointer',
            '&:hover': {
                borderColor: '#6166AE',
            },
        }),
        valueContainer: (base) => ({
            ...base,
            padding: '5px 15px',
        }),
        placeholder: (base) => ({
            ...base,
            color: '#949494',
            fontSize: '16px',
        }),
        singleValue: (base) => ({
            ...base,
            color: '#3B3B3B',
            fontSize: '16px',
        }),
        dropdownIndicator: (base) => ({
            ...base,
            color: '#6166AE',
        }),
        indicatorSeparator: () => ({
            display: 'none',
        }),
    };
    return (
        <div className="dropdown-container">
            <Select
                instanceId="class-select"
                value={selectedClass}
                onChange={handleDropdownChange}
                options={classOptions}
                placeholder="Select Class"
                styles={customStyles}
                isSearchable={false}
                components={{ DropdownIndicator: () => <FiChevronDown /> }}
            />
        </div>
    );
};

export default ClassDropdown;
