"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { FaAngleRight } from "react-icons/fa6";
import Loader from "../studentcomponent/Loader";
import { useRouter } from "next/navigation";
import Select from "react-select";
import { FiChevronDown, FiSearch } from "react-icons/fi";
import CRQ from '../../../../public/images/teacher/CRQ.svg';
import CLT from '../../../../public/images/teacher/CLTIcon.svg';
import Quiz from '../../../../public/images/teacher/Quiz.svg';



const ResourceLibrary = () => {
  const router = useRouter();
  const [isLoader, setIsLoader] = useState(false);
  const [activeTab, setActiveTab] = useState("files");
  const [query, setQuery] = useState("");
  const [resources, setResources] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedChapter, setSelectedChapter] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [chapters, setChapters] = useState([]);
  const [topics, setTopics] = useState([]);

  // Class options for dropdown
  const classOptions = [
    { value: "class1", label: "Class 1 Science" },
    { value: "class2", label: "Class 2 Math" },
    { value: "class3", label: "Class 3 English" },
    { value: "class4", label: "Class 4 Science" },
    { value: "class5", label: "Class 5 Math" },
    { value: "class6", label: "Class 6 Science" },
    { value: "class7", label: "Class 7 Science" },
    { value: "class8", label: "Class 8 Math" },
  ];

  // Sample chapter data based on selected class
  const getChapterOptions = (classValue) => {
    const chapterData = {
      class7: [
        { value: "ch1", label: "Chapter 1: Introduction to Physics" },
        { value: "ch2", label: "Chapter 2: Matter and Energy" },
        { value: "ch3", label: "Chapter 3: Chemical Reactions" },
      ],
      class8: [
        { value: "ch1", label: "Chapter 1: Algebra Basics" },
        { value: "ch2", label: "Chapter 2: Geometry" },
        { value: "ch3", label: "Chapter 3: Statistics" },
      ],
      // Add more classes as needed
    };
    return chapterData[classValue] || [];
  };

  // Sample topic data based on selected chapter
  const getTopicOptions = (chapterValue) => {
    const topicData = {
      ch1: [
        { value: "topic1", label: "Topic 1: Basic Concepts" },
        { value: "topic2", label: "Topic 2: Fundamentals" },
        { value: "topic3", label: "Topic 3: Applications" },
      ],
      ch2: [
        { value: "topic1", label: "Topic 1: Properties" },
        { value: "topic2", label: "Topic 2: States of Matter" },
        { value: "topic3", label: "Topic 3: Transformations" },
      ],
      // Add more chapters as needed
    };
    return topicData[chapterValue] || [];
  };

  // Custom styles for react-select
  const customStyles = {
    control: (base) => ({
      ...base,
      border: "1px solid #6166AE",
      boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.1)",
      borderRadius: "8px",
      padding: "5px",
      cursor: "pointer",
      "&:hover": {
        borderColor: "#6166AE",
      },
    }),
    valueContainer: (base) => ({
      ...base,
      padding: "5px 15px",
    }),
    placeholder: (base) => ({
      ...base,
      color: "#949494",
      fontSize: "16px",
      overflow: "hidden",
      whiteSpace: "nowrap",
      textOverflow: "ellipsis",
    }),
    singleValue: (base) => ({
      ...base,
      color: "#3B3B3B",
      fontSize: "16px",
    }),
    dropdownIndicator: (base) => ({
      ...base,
      color: "#6166AE",
    }),
    indicatorSeparator: () => ({
      display: "none",
    }),
    menuList: (base) => ({
      ...base,
      maxHeight: "200px",
      overflowY: "auto",
    }),
    menu: (base) => ({
      ...base,
      zIndex: 9999,
    }),
    option: (styles, { isSelected, isFocused }) => ({
      ...styles,
      backgroundColor: isSelected
        ? "#6166AE26"
        : isFocused
        ? "rgba(246, 246, 246, 1)"
        : "white",
      color: isSelected ? "#6166AE" : "#000",
      cursor: "pointer",
      ":hover": {
        backgroundColor: "#6166AE26",
        color: "#6166AE",
      },
    }),
  };

  useEffect(() => {
    // Placeholder: load sample resources (in real app call API)
    setIsLoader(true);
    const timer = setTimeout(() => {
      setResources([
        { id: 1, title: "Algebra Basics", type: "pdf", subject: "Math" },
        {
          id: 2,
          title: "Photosynthesis Notes",
          type: "doc",
          subject: "Science",
        },
        { id: 3, title: "World Map", type: "image", subject: "Geography" },
      ]);
      setIsLoader(false);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  const handleGoBack = () => {
    if (router && typeof router.back === "function") router.back();
  };

  const handleClassChange = (selectedOption) => {
    setSelectedClass(selectedOption);
    setSelectedChapter(null);
    setSelectedTopic(null);
    setChapters(getChapterOptions(selectedOption?.value));
    setTopics([]);
  };

  const handleChapterChange = (selectedOption) => {
    setSelectedChapter(selectedOption);
    setSelectedTopic(null);
    setTopics(getTopicOptions(selectedOption?.value));
  };

  const handleTopicChange = (selectedOption) => {
    setSelectedTopic(selectedOption);
  };

  const filtered = resources.filter((r) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      r.title.toLowerCase().includes(q) || r.subject.toLowerCase().includes(q)
    );
  });

  return (
    <div className="parent-page">
        <div className="resource-library-filters">
            <div className="left-filters">
            <div className="resource-filter">
                <Select
                instanceId="class-select"
                value={selectedClass}
                onChange={handleClassChange}
                options={classOptions}
                placeholder="Select Class"
                styles={customStyles}
                isSearchable={false}
                components={{ DropdownIndicator: () => <FiChevronDown /> }}
                />
            </div>

            <div className="resource-filter">
                <Select
                instanceId="chapter-select"
                value={selectedChapter}
                onChange={handleChapterChange}
                options={chapters}
                placeholder="Select Chapter"
                styles={customStyles}
                isSearchable={false}
                components={{ DropdownIndicator: () => <FiChevronDown /> }}
                isDisabled={!selectedClass}
                />
            </div>

            <div className="resource-filter">
                <Select
                instanceId="topic-select"
                value={selectedTopic}
                onChange={handleTopicChange}
                options={topics}
                placeholder="Select Topic"
                styles={customStyles}
                isSearchable={false}
                components={{ DropdownIndicator: () => <FiChevronDown /> }}
                isDisabled={!selectedChapter}
                />
            </div>
            </div>

            <div className="search-container">
            <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search here..."
                style={{
                width: "100%",
                padding: "10px 10px 10px 35px",
                borderRadius: "8px",
                border: "1px solid #6166AE",
                fontSize: "16px",
                outline: "none",
                boxShadow: "0px 2px 5px rgba(0,0,0,0.06)",
                }}
            />
            <FiSearch
                style={{
                position: "absolute",
                left: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#6166AE",
                fontSize: "22px",
                }}
            />
            </div>
        </div>


        {/* Questions Section */}
        <div className="resources-library-section">
            <div className="resources-library-header">
                <h3>Questions (11)</h3>
                <button className="view-all-btn">View All</button>
            </div>
            
            <div className="resources-library-grid">
                <div className="resources-library-card">
                    <div className="resource-library-card-top">
                        <div className="resource-library-icon">
                            <Image src={CLT} alt="CLT" width={30} height={30} />
                        </div>
                        <div className="resources-library-card-content">
                            <h4>Electric Current and its Effects</h4>
                            <p>Milestone</p>
                        </div>
                    </div>
                    
                    <div className="resource-library-card-bottom">
                        <div className="resources-library-card-questions">
                            <p>Question : <span> 10 </span></p>
                        </div>
                        <div className="resources-library-arrow">
                            <FaAngleRight />
                        </div>
                    </div>
                </div>

                <div className="resources-library-card">
                    <div className="resource-library-card-top">
                        <div className="resource-library-icon">
                            <Image src={CRQ} alt="CRQ" width={30} height={30} />
                        </div>
                        <div className="resources-library-card-content">
                            <h4>Electric Current and its Effects</h4>
                            <p>Readiness</p>
                        </div>
                    </div>

                    <div className="resource-library-card-bottom">
                        <div className="resources-library-card-questions">
                            <p>Question : <span> 10 </span></p>
                        </div>
                        <div className="resources-library-arrow">
                            <FaAngleRight />
                        </div>
                    </div>
                </div>

                <div className="resources-library-card">
                    <div className="resource-library-card-top">
                        <div className="resource-library-icon">
                            <Image src={Quiz} alt="Quiz" width={30} height={30} />
                        </div>
                        <div className="resources-library-card-content">
                            <h4>Electric Current and its Effects</h4>
                            <p>Quest</p>
                        </div>
                    </div>

                    <div className="resource-library-card-bottom">
                        <div className="resources-library-card-questions">
                            <p>Question : <span> 10 </span></p>
                        </div>
                        <div className="resources-library-arrow">
                            <FaAngleRight />
                        </div>
                    </div>
                </div>
            </div>
        </div>



















        <div className="revision-main-container">
            <div className="revision-header">
            <div className="revision-tabs">
                <button
                className={`revision-tab ${
                    activeTab === "files" ? "active" : ""
                }`}
                onClick={() => setActiveTab("files")}
                >
                Files
                </button>
                <button
                className={`revision-tab ${
                    activeTab === "videos" ? "active" : ""
                }`}
                onClick={() => setActiveTab("videos")}
                >
                Videos
                </button>
                <button
                className={`revision-tab ${
                    activeTab === "links" ? "active" : ""
                }`}
                onClick={() => setActiveTab("links")}
                >
                Links
                </button>
            </div>

            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <input
                type="text"
                placeholder="Search resources"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="revision-search-input"
                />
                <button className="revision-create-btn">Add Resource</button>
            </div>
            </div>

            <div className="revision-tests-container">
            {isLoader ? (
                <div style={{ minHeight: 150 }}>
                <Loader />
                </div>
            ) : (
                <div className="resources-grid">
                {filtered.length === 0 ? (
                    <p>No resources found.</p>
                ) : (
                    filtered.map((res) => (
                    <div key={res.id} className="resource-card">
                        <div className="resource-meta">
                        <strong>{res.title}</strong>
                        <span className="resource-type">
                            {res.type.toUpperCase()}
                        </span>
                        </div>
                        <div className="resource-subject">{res.subject}</div>
                        <div className="resource-actions">
                        <button className="btn-link">View</button>
                        <button className="btn-link">Download</button>
                        </div>
                    </div>
                    ))
                )}
                </div>
            )}
            </div>

            {isLoader && <Loader />}
        </div>
    </div>
  );
};

export default ResourceLibrary;
