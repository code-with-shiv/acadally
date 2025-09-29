
"use client";
import '../../../../public/style/teacher.css';
import React, { useEffect, useState, useRef, useMemo } from 'react';
import Image from 'next/image';
import { useRouter } from "next/navigation";
import Select from "react-select";
import { FiChevronDown, FiSearch } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import Left from '../../../../public/images/teacher/left.svg';
import { fetchResourceFilters, fetchSnapnotes } from '../../api/teacherAPI';

const ResourceConceptVideo = () => {
    const router = useRouter();
    const [selectedSection, setSelectedSection] = useState(null);
    const [sectionOptions, setSectionOptions] = useState([]);
    const [isLoadingSections, setIsLoadingSections] = useState(false);
    const [reportData, setReportData] = useState(null);
    const [selectedMedia, setSelectedMedia] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");
    
    // API integration state
    const [courses, setCourses] = useState([]);
    const [selectedClass, setSelectedClass] = useState(null);
    const [selectedChapter, setSelectedChapter] = useState(null);
    const [selectedTopic, setSelectedTopic] = useState(null);
    const [chapters, setChapters] = useState([]);
    const [topics, setTopics] = useState([]);
    const [apiConceptVideos, setApiConceptVideos] = useState([]);
    const [isLoadingVideos, setIsLoadingVideos] = useState(false);
    const [isLoadingFilters, setIsLoadingFilters] = useState(false);
    const [videoDurations, setVideoDurations] = useState({});

    // Function to format duration from seconds to MM:SS format
    const formatDuration = (seconds) => {
        if (!seconds || isNaN(seconds)) return '--:--';
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    };

    // Function to handle video metadata loaded
    const handleVideoLoadedMetadata = (videoElement, videoKey) => {
        if (videoElement && videoElement.duration) {
            setVideoDurations(prev => ({
                ...prev,
                [videoKey]: videoElement.duration
            }));
            videoElement.currentTime = 2;
        }
    };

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

    // Fetch concept videos when filters change
    useEffect(() => {
        const fetchConceptVideosData = async () => {
            setIsLoadingVideos(true);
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

                console.log('Fetching all concept videos with params:', { course_id, chapter_id, topic_id });

                const response = await fetchSnapnotes(course_id, chapter_id, topic_id);
                console.log('Concept Videos API Response:', response);
                
                if (response?.data?.resources) {
                    // Process the new nested structure
                    const allVideosWithUrls = [];
                    
                    response.data.resources.forEach(resource => {
                        if (resource.cards && Array.isArray(resource.cards)) {
                            resource.cards.forEach(card => {
                                if (card.video_url && card.video_url.trim() !== '') {
                                    // Combine card data with resource-level chapter and topic info
                                    allVideosWithUrls.push({
                                        ...card,
                                        course_id: resource.course_id,
                                        chapter_id: resource.chapter_id,
                                        topic_id: resource.topic_id,
                                        chapter_name: resource.chapter_name,
                                        topic_name: resource.topic_name
                                    });
                                }
                            });
                        }
                    });
                    
                    console.log('Concept videos with URLs found:', allVideosWithUrls.length);
                    setApiConceptVideos(allVideosWithUrls);
                } else if (response?.resources) {
                    // Fallback for old structure - process the nested structure
                    const allVideosWithUrls = [];
                    
                    response.resources.forEach(resource => {
                        if (resource.cards && Array.isArray(resource.cards)) {
                            resource.cards.forEach(card => {
                                if (card.video_url && card.video_url.trim() !== '') {
                                    allVideosWithUrls.push({
                                        ...card,
                                        course_id: resource.course_id,
                                        chapter_id: resource.chapter_id,
                                        topic_id: resource.topic_id,
                                        chapter_name: resource.chapter_name,
                                        topic_name: resource.topic_name
                                    });
                                }
                            });
                        }
                    });
                    
                    console.log('Concept videos with URLs found (fallback):', allVideosWithUrls.length);
                    setApiConceptVideos(allVideosWithUrls);
                } else {
                    console.log('No concept videos found in response');
                    setApiConceptVideos([]);
                }
            } catch (error) {
                console.error('Error fetching concept videos:', error);
                setApiConceptVideos([]);
            } finally {
                setIsLoadingVideos(false);
            }
        };

        fetchConceptVideosData();
    }, [selectedClass, selectedChapter, selectedTopic]);

    const handleGoBack = () => {
        if (router && typeof router.back === "function") {
            router.back();
        }
    };

    const handleSectionChange = (selectedOption) => {
        setSelectedSection(selectedOption);
    };

    const handleClassChange = (selectedOption) => {
        setSelectedClass(selectedOption);
    };

    const handleChapterChange = (selectedOption) => {
        setSelectedChapter(selectedOption);
    };

    const handleTopicChange = (selectedOption) => {
        setSelectedTopic(selectedOption);
    };

    const handleVideoClick = (video) => {
        setSelectedMedia(video);
    };

    // Filter videos based on search query - now using API data with new structure
    const filteredVideos = apiConceptVideos.filter((video) => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return true;
        return (
            video.name?.toLowerCase().includes(q) ||
            video.chapter_name?.toLowerCase().includes(q) ||
            video.topic_name?.toLowerCase().includes(q)
        );
    });

    return (
        <div className="child-page">
            <div className="class-overview-header">
                <div className="classheading">
                    <span onClick={handleGoBack} style={{ cursor: 'pointer' }}>
                        <Image src={Left} alt="Back Icon" width={20} height={20} />
                    </span>
                    <h2>Concept Videos ({filteredVideos.length})</h2>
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
                        />
                    </div>
                </div>

                {/* Search Container */}
                <div className="search-container">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search concept videos..."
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

            

            {/* Concept Videos Grid */}
            <div className="resources-library-section">
                {isLoadingVideos ? (
                    <div style={{ padding: '20px', textAlign: 'center' }}>
                        Loading concept videos...
                    </div>
                ) : filteredVideos.length === 0 ? (
                    <div className="no-results" style={{ textAlign: 'center', padding: '50px', color: '#666' }}>
                        <p>No concept videos found matching your search.</p>
                    </div>
                ) : (
                    <div className="resources-library-grid">
                        {filteredVideos.map((video, index) => {
                            const videoKey = `concept-${video.course_id}-${video.chapter_id}-${video.topic_id}-${video.lu_id}-${index}`;
                            return (
                                <div key={videoKey} className="resources-library-card" onClick={() => handleVideoClick({...video, url: video.video_url, topicName: video.name})}>
                                    <div className="resources-library-video-thumbnail">
                                        <video
                                            className="resources-library-video-thumbnail-element"
                                            src={video.video_url}
                                            muted
                                            preload="metadata"
                                            onLoadedMetadata={(e) => handleVideoLoadedMetadata(e.target, videoKey)}
                                        />
                                        <div className="resources-library-video-duration">
                                            {formatDuration(videoDurations[videoKey])}
                                        </div>
                                        <div className="resources-library-play-overlay">
                                            <div className="resources-library-play-button">▶</div>
                                        </div>
                                    </div>

                                    <div className="resources-library-card-content" style={{marginTop: '10px'}}>
                                        <h4>{video.name}</h4>
                                        <p>{video.topic_name} - {video.chapter_name}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Video Modal */}
            {selectedMedia && (
                <div className="tch-modal-overlay">
                    <div
                        className="tch-modal-content"
                        style={{ minWidth: "800px", minHeight: "500px" }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h3>Concept Video</h3>
                            <button
                                className="close-button"
                                onClick={() => setSelectedMedia(null)}
                            >
                                <RxCross2 />
                            </button>
                        </div>
                        <p className="modalDetail">
                            {selectedMedia.name}
                        </p>
                        <div className="video-container" style={{ marginTop: "30px" }}>
                            {selectedMedia?.url || selectedMedia?.video_url ? (
                                <video
                                    width="100%"
                                    height="400px"
                                    controls
                                    controlsList="nodownload noremoteplayback"
                                    onContextMenu={(e) => e.preventDefault()}
                                    autoPlay={true}
                                    playsInline
                                >
                                    <source src={selectedMedia.url || selectedMedia.video_url} type="video/mp4" />
                                </video>
                            ) : (
                                <p>No video available</p>
                            )}
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default ResourceConceptVideo;
    