
"use client";
import '../../../../public/style/teacher.css';
import React, { useEffect, useState, useRef, useMemo } from 'react';
import Image from 'next/image';
import { useRouter } from "next/navigation";
import Select from "react-select";
import { FiChevronDown, FiSearch } from "react-icons/fi";
import { FaAngleRight } from "react-icons/fa6";

import BookAlt from '../../../../public/images/teacher/book-alt.svg';
import Left from '../../../../public/images/teacher/left.svg';
import { fetchResourceFilters, fetchTests } from '../../api/teacherAPI';
import QuestionsModal from './modals/QuestionsModal';
import Loader from "../../components/teacher/Loader";


const ResourceQuestion = () => {
    const router = useRouter();
    const [selectedSection, setSelectedSection] = useState(null);
    const [sectionOptions, setSectionOptions] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [isLoader, setIsLoader] = useState(false);
    // API integration state
    const [courses, setCourses] = useState([]);
    const [selectedClass, setSelectedClass] = useState(null);
    const [selectedChapter, setSelectedChapter] = useState(null);
    const [selectedTopic, setSelectedTopic] = useState(null);
    const [chapters, setChapters] = useState([]);
    const [topics, setTopics] = useState([]);
    const [apiTests, setApiTests] = useState([]);
    const [isLoadingTests, setIsLoadingTests] = useState(false);
    const [isLoadingFilters, setIsLoadingFilters] = useState(false);
    const [isQuestionsModalOpen, setIsQuestionsModalOpen] = useState(false);
    const [selectedTest, setSelectedTest] = useState(null);
    
    // Pagination state
    const [paginationData, setPaginationData] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize] = useState(12); // Fixed page size
    const [globalSearchQuery, setGlobalSearchQuery] = useState("");
    const [searchTimeout, setSearchTimeout] = useState(null);
    
    // Dynamic class options from API
    const classOptions = [
        { value: 'all', label: 'All', course_id: 'all' },
        ...courses.map(course => ({
            value: course.course_id,
            label: course.section_name,
            course_id: course.course_id
        }))
    ];

    // Dynamic chapter options based on selected class
    const getChapterOptions = () => {
        if (!selectedClass || selectedClass.value === 'all') {
            const allChapters = courses.flatMap(course => 
                course.chapters.map(chapter => ({
                    value: chapter.chapter_id,
                    label: chapter.chapter_name,
                    chapter_id: chapter.chapter_id
                }))
            );
            return [{ value: 'all', label: 'All', chapter_id: 'all' }, ...allChapters];
        }
        const selectedCourse = courses.find(course => course.course_id === selectedClass.value);
        const chapters = selectedCourse ? selectedCourse.chapters.map(chapter => ({
            value: chapter.chapter_id,
            label: chapter.chapter_name,
            chapter_id: chapter.chapter_id
        })) : [];
        return [{ value: 'all', label: 'All', chapter_id: 'all' }, ...chapters];
    };

    // Dynamic topic options based on selected chapter
    const getTopicOptions = () => {
        if (!selectedClass || !selectedChapter || selectedChapter.value === 'all') {
            let allTopics = [];
            if (selectedClass && selectedClass.value !== 'all') {
                const selectedCourse = courses.find(course => course.course_id === selectedClass.value);
                if (selectedCourse) {
                    allTopics = selectedCourse.chapters.flatMap(chapter => 
                        chapter.topics.map(topic => ({
                            value: topic.topic_id,
                            label: topic.topic_name,
                            topic_id: topic.topic_id
                        }))
                    );
                }
            } else {
                allTopics = courses.flatMap(course => 
                    course.chapters.flatMap(chapter => 
                        chapter.topics.map(topic => ({
                            value: topic.topic_id,
                            label: topic.topic_name,
                            topic_id: topic.topic_id
                        }))
                    )
                );
            }
            return [{ value: 'all', label: 'All', topic_id: 'all' }, ...allTopics];
        }
        const selectedCourse = courses.find(course => course.course_id === selectedClass.value);
        if (!selectedCourse) return [{ value: 'all', label: 'All', topic_id: 'all' }];
        const selectedChapterData = selectedCourse.chapters.find(chapter => chapter.chapter_id === selectedChapter.value);
        const topics = selectedChapterData ? selectedChapterData.topics.map(topic => ({
            value: topic.topic_id,
            label: topic.topic_name,
            topic_id: topic.topic_id
        })) : [];
        return [{ value: 'all', label: 'All', topic_id: 'all' }, ...topics];
    };

    // Custom styles for react-select (same as ClassDropdown)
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
            overflow: "hidden",
            whiteSpace: "nowrap",
            textOverflow: "ellipsis",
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
        menuList: (base) => ({
            ...base,
            maxHeight: '200px',
            overflowY: 'auto',
        }),
        menu: (base) => ({
            ...base,
            zIndex: 9999,
        }),
        option: (styles, { isSelected, isFocused }) => ({
            ...styles,
            backgroundColor: isSelected
                ? '#6166AE26'
                : isFocused
                    ? 'rgba(246, 246, 246, 1)'
                    : 'white',
            color: isSelected ? '#6166AE' : '#000',
            cursor: 'pointer',
            ':hover': {
                backgroundColor: '#6166AE26',
                color: '#6166AE',
            },
        }),
    };

    useEffect(() => {
        // Fetch initial filter data from API
        const fetchFilters = async () => {
            setIsLoadingFilters(true);
            try {
                const response = await fetchResourceFilters();
                if (response?.data?.courses) {
                    setCourses(response.data.courses);
                }
            } catch (error) {
                console.error('Error fetching resource filters:', error);
            } finally {
                setIsLoadingFilters(false);
            }
        };

        // Load filter data from localStorage if coming from ResourceLibrary
        const savedFilters = localStorage.getItem('resourceFilters');
        if (savedFilters) {
            try {
                const filterData = JSON.parse(savedFilters);
                setSelectedClass(filterData.selectedClass);
                setSelectedChapter(filterData.selectedChapter);
                setSelectedTopic(filterData.selectedTopic);
                if (filterData.courses) {
                    setCourses(filterData.courses);
                }
                localStorage.removeItem('resourceFilters');
            } catch (error) {
                console.error('Error parsing saved filters:', error);
            }
        }

        fetchFilters();

        // Initialize section options (keeping existing functionality)
        setSectionOptions([
            { value: "section1", label: "Section A" },
            { value: "section2", label: "Section B" },
            { value: "section3", label: "Section C" },
        ]);
    }, []);

    // Update chapters when class selection changes
    useEffect(() => {
        setChapters(getChapterOptions());
        if (selectedClass && selectedClass.value !== 'all') {
            const newChapters = getChapterOptions();
            const isCurrentChapterValid = selectedChapter && newChapters.some(ch => ch.value === selectedChapter.value);
            if (!isCurrentChapterValid) {
                setSelectedChapter(null);
                setSelectedTopic(null);
            }
        }
    }, [selectedClass, courses]);

    // Update topics when chapter selection changes
    useEffect(() => {
        setTopics(getTopicOptions());
        if (selectedChapter && selectedChapter.value !== 'all') {
            const newTopics = getTopicOptions();
            const isCurrentTopicValid = selectedTopic && newTopics.some(tp => tp.value === selectedTopic.value);
            if (!isCurrentTopicValid) {
                setSelectedTopic(null);
            }
        }
    }, [selectedChapter, selectedClass, courses]);

    // Initialize dropdowns when courses are loaded
    useEffect(() => {
        if (courses.length > 0) {
            setChapters(getChapterOptions());
            setTopics(getTopicOptions());
        }
    }, [courses]);

    // Fetch tests when filters change
    useEffect(() => {
        const fetchTestsData = async () => {
            setIsLoadingTests(true);
            try {
                let course_id = null;
                let chapter_id = null;
                let topic_id = null;

                if (selectedClass && selectedClass.value !== 'all') {
                    course_id = selectedClass.value;
                }
                if (selectedChapter && selectedChapter.value !== 'all') {
                    chapter_id = selectedChapter.value;
                }
                if (selectedTopic && selectedTopic.value !== 'all') {
                    topic_id = selectedTopic.value;
                }
                
                console.log('Fetching tests with params:', { course_id, chapter_id, topic_id, page: currentPage, page_size: pageSize, search: globalSearchQuery });
                
                const response = await fetchTests(course_id, chapter_id, topic_id, currentPage, pageSize, globalSearchQuery);
                
                if (response?.data?.resources) {
                    setApiTests(response.data.resources);
                    setPaginationData(response.data.pagination);
                } else if (response?.resources) {
                    setApiTests(response.resources);
                    setPaginationData(response.pagination);
                } else {
                    setApiTests([]);
                    setPaginationData(null);
                }
            } catch (error) {
                console.error('Error fetching tests:', error);
                setApiTests([]);
                setPaginationData(null);
            } finally {
                setIsLoadingTests(false);
            }
        };

        fetchTestsData();
    }, [selectedClass, selectedChapter, selectedTopic, currentPage, globalSearchQuery]);

    const handleGoBack = () => {
        if (router && typeof router.back === "function") {
            router.back();
        }
    };

    const handleClassChange = (selectedOption) => {
        setSelectedClass(selectedOption);
        setSelectedChapter(null); // Reset chapter when class changes
        setSelectedTopic(null); // Reset topic when class changes
        setCurrentPage(1); // Reset to first page when class changes
    };

    const handleChapterChange = (selectedOption) => {
        setSelectedChapter(selectedOption);
        setSelectedTopic(null); // Reset topic when chapter changes
        setCurrentPage(1); // Reset to first page when chapter changes
    };

    const handleTopicChange = (selectedOption) => {
        setSelectedTopic(selectedOption);
        setCurrentPage(1); // Reset to first page when topic changes
    };

    const handleTestCardClick = (test) => {
        setSelectedTest(test);
        setIsQuestionsModalOpen(true);
    };

    const handleCloseQuestionsModal = () => {
        setIsQuestionsModalOpen(false);
        setSelectedTest(null);
    };

    // Handle global search with debouncing
    const handleGlobalSearch = (value) => {
        setGlobalSearchQuery(value);
        setCurrentPage(1); // Reset to first page when searching
    };

    // Debounce search input
    useEffect(() => {
        if (searchTimeout) {
            clearTimeout(searchTimeout);
        }
        const timeout = setTimeout(() => {
            if (searchQuery !== globalSearchQuery) {
                handleGlobalSearch(searchQuery);
            }
        }, 500);
        setSearchTimeout(timeout);

        return () => {
            if (timeout) clearTimeout(timeout);
        };
    }, [searchQuery]);

    // Pagination handlers
    const handlePageChange = (newPage) => {
        if (newPage >= 1 && paginationData && newPage <= paginationData.total_pages) {
            setCurrentPage(newPage);
            // Scroll to top when page changes
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const handlePreviousPage = () => {
        if (paginationData && paginationData.has_previous) {
            handlePageChange(currentPage - 1);
        }
    };

    const handleNextPage = () => {
        if (paginationData && paginationData.has_next) {
            handlePageChange(currentPage + 1);
        }
    };


    // Use API data directly since filtering and pagination is handled server-side
    const filteredTests = apiTests.filter((test) => {
        return test.questions && test.questions.length > 0;
    });

    return (
        <div className="child-page">
            <div className="class-overview-header">
                <div className="classheading">
                    <span onClick={handleGoBack} style={{ cursor: 'pointer' }}>
                        <Image src={Left} alt="Back Icon" width={20} height={20} />
                    </span>
                    <h2>Questions ({paginationData ? paginationData.total_count : filteredTests.length})</h2>
                </div>


              
            </div>

            
            <div className="resource-library-filters">
                <div className="left-filters">
                    {/* Class Dropdown */}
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
                            isLoading={isLoadingFilters}
                        />
                    </div>

                    {/* Chapter Dropdown */}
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
                            isDisabled={!selectedClass || selectedClass.value === 'all'}
                        />
                    </div>

                    {/* Topic Dropdown */}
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
                            isDisabled={!selectedChapter || selectedChapter.value === 'all'}
                        />
                    </div>
                </div>

                {/* Search Container */}
                <div className="search-container">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search across all questions..."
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

            {/* Questions Grid */}
            <div className="resources-library-section">
                {isLoadingTests ? (
                    <Loader />
                ) : filteredTests.length === 0 ? (
                    <div className="no-results" style={{ textAlign: 'center', padding: '50px', color: '#666' }}>
                        <p>No questions found matching your search.</p>
                    </div>
                ) : (
                    <div className="resources-library-grid">
                        {filteredTests.map((test, index) => (
                            <div 
                                key={`${test.course_id}-${test.chapter_id}-${test.topic_id || 'no-topic'}-${index}`} 
                                className="resources-library-card"
                                onClick={() => handleTestCardClick(test)}
                                style={{ cursor: 'pointer' }}
                            >
                                <div className="resource-library-card-top">
                                    <div className="resource-library-icon">
                                        <Image src={test.icon} alt={test.type} width={30} height={30} />
                                    </div>
                                    <div className="resources-library-card-content">
                                        <h4>{test.chapter_name}</h4>
                                        {test.type === "Quest" && (
                                            <h5 style={{ display: 'flex', alignItems: 'center', gap: '5px' , fontWeight: '500' , fontSize: '12px' , color: '#949494'}}>
                                                <Image src={BookAlt} alt="book" width={15} height={15} />
                                                {test.topic_name}
                                            </h5>
                                        )}
                                        <p>{test.type}</p>
                                    </div>
                                </div>
                                
                                <div className="resource-library-card-bottom">
                                    <div className="resources-library-card-questions">
                                        <p>Questions : <span> {test.questions.length} </span></p>
                                    </div>
                                    <div className="resources-library-arrow">
                                        <FaAngleRight />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Pagination */}
            {paginationData && paginationData.total_pages > 1 && (
                <div className="pagination-container" style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: '10px',
                    margin: '30px 0',
                    padding: '20px'
                }}>
                    <button
                        onClick={handlePreviousPage}
                        disabled={!paginationData.has_previous}
                        style={{
                            padding: '8px 16px',
                            borderRadius: '6px',
                            border: '1px solid #6166AE',
                            backgroundColor: paginationData.has_previous ? '#fff' : '#f5f5f5',
                            color: paginationData.has_previous ? '#6166AE' : '#999',
                            cursor: paginationData.has_previous ? 'pointer' : 'not-allowed',
                            fontSize: '14px'
                        }}
                    >
                        Previous
                    </button>

                    <div style={{ display: 'flex', gap: '5px' }}>
                        {(() => {
                            const totalPages = paginationData.total_pages;
                            const current = paginationData.current_page;
                            const pages = [];
                            
                            // Show first page
                            if (current > 3) {
                                pages.push(
                                    <button
                                        key={1}
                                        onClick={() => handlePageChange(1)}
                                        style={{
                                            padding: '8px 12px',
                                            borderRadius: '6px',
                                            border: '1px solid #6166AE',
                                            backgroundColor: '#fff',
                                            color: '#6166AE',
                                            cursor: 'pointer',
                                            fontSize: '14px'
                                        }}
                                    >
                                        1
                                    </button>
                                );
                                if (current > 4) {
                                    pages.push(<span key="ellipsis1" style={{ padding: '8px 4px' }}>...</span>);
                                }
                            }
                            
                            // Show pages around current
                            for (let i = Math.max(1, current - 2); i <= Math.min(totalPages, current + 2); i++) {
                                pages.push(
                                    <button
                                        key={i}
                                        onClick={() => handlePageChange(i)}
                                        style={{
                                            padding: '8px 12px',
                                            borderRadius: '6px',
                                            border: '1px solid #6166AE',
                                            backgroundColor: i === current ? '#6166AE' : '#fff',
                                            color: i === current ? '#fff' : '#6166AE',
                                            cursor: 'pointer',
                                            fontSize: '14px',
                                            fontWeight: i === current ? 'bold' : 'normal'
                                        }}
                                    >
                                        {i}
                                    </button>
                                );
                            }
                            
                            // Show last page
                            if (current < totalPages - 2) {
                                if (current < totalPages - 3) {
                                    pages.push(<span key="ellipsis2" style={{ padding: '8px 4px' }}>...</span>);
                                }
                                pages.push(
                                    <button
                                        key={totalPages}
                                        onClick={() => handlePageChange(totalPages)}
                                        style={{
                                            padding: '8px 12px',
                                            borderRadius: '6px',
                                            border: '1px solid #6166AE',
                                            backgroundColor: '#fff',
                                            color: '#6166AE',
                                            cursor: 'pointer',
                                            fontSize: '14px'
                                        }}
                                    >
                                        {totalPages}
                                    </button>
                                );
                            }
                            
                            return pages;
                        })()
                        }
                    </div>

                    <button
                        onClick={handleNextPage}
                        disabled={!paginationData.has_next}
                        style={{
                            padding: '8px 16px',
                            borderRadius: '6px',
                            border: '1px solid #6166AE',
                            backgroundColor: paginationData.has_next ? '#fff' : '#f5f5f5',
                            color: paginationData.has_next ? '#6166AE' : '#999',
                            cursor: paginationData.has_next ? 'pointer' : 'not-allowed',
                            fontSize: '14px'
                        }}
                    >
                        Next
                    </button>

                    <div style={{
                        marginLeft: '20px',
                        fontSize: '14px',
                        color: '#666'
                    }}>
                        Page {paginationData.current_page} of {paginationData.total_pages} 
                        ({paginationData.total_count} total questions)
                    </div>
                </div>
            )}

            {/* Questions Modal */}
            <QuestionsModal
                isOpen={isQuestionsModalOpen}
                onClose={handleCloseQuestionsModal}
                testData={selectedTest}
                testType={selectedTest?.type}
                topicName={selectedTest?.topic_name}
                chapterName={selectedTest?.chapter_name}
                forceStudentTab={true}
            />

        </div>
    );
};

export default ResourceQuestion;
    