"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { FaAngleRight } from "react-icons/fa6";
import Loader from "../../components/teacher/Loader";
import { useRouter } from "next/navigation";
import Select from "react-select";
import { FiChevronDown, FiSearch } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import CRQ from '../../../../public/images/teacher/CRQ.svg';
import CLT from '../../../../public/images/teacher/CLTIcon.svg';
import Quiz from '../../../../public/images/teacher/Quiz.svg';
import ResourceSnapnotes from '../../../../public/images/teacher/resourceSnapnotes.svg';
import ResourceWaveform from '../../../../public/images/teacher/resourceWaveform.svg';
import SnapnotesModal from './modals/SnapnotesModal';
import QuestionsModal from './modals/QuestionsModal';
import { fetchResourceFilters, fetchTopicVideos, fetchSnapnotes, fetchTests } from '../../api/teacherAPI';



const ResourceLibrary = () => {
  const router = useRouter();
  const [isLoader, setIsLoader] = useState(false);
  const [query, setQuery] = useState("");
  const [resources, setResources] = useState([]);
  const [selectedClass, setSelectedClass] = useState({ value: 'all', label: 'All', course_id: 'all' });
  const [selectedChapter, setSelectedChapter] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [chapters, setChapters] = useState([]);
  const [topics, setTopics] = useState([]);
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [courses, setCourses] = useState([]);
  const [isLoadingFilters, setIsLoadingFilters] = useState(false);
  const [apiTopicVideos, setApiTopicVideos] = useState([]);
  const [isLoadingTopicVideos, setIsLoadingTopicVideos] = useState(false);
  const [topicVideosCount, setTopicVideosCount] = useState(0);
  const [videoDurations, setVideoDurations] = useState({});
  const [apiSnapnotes, setApiSnapnotes] = useState([]);
  const [isLoadingSnapnotes, setIsLoadingSnapnotes] = useState(false);
  const [snapnotesCount, setSnapnotesCount] = useState(0);
  const [apiConceptVideos, setApiConceptVideos] = useState([]);
  const [isLoadingConceptVideos, setIsLoadingConceptVideos] = useState(false);
  const [conceptVideosCount, setConceptVideosCount] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSnapnote, setSelectedSnapnote] = useState(null);
  const [apiTests, setApiTests] = useState([]);
  const [isLoadingTests, setIsLoadingTests] = useState(false);
  const [testsCount, setTestsCount] = useState(0);
  const [isQuestionsModalOpen, setIsQuestionsModalOpen] = useState(false);
  const [selectedTest, setSelectedTest] = useState(null);
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");

  // Debounce search query to avoid excessive API calls
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 500); // 500ms delay

    return () => clearTimeout(timer);
  }, [searchQuery]);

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
      // Seek to 2 seconds to get a good thumbnail frame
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

  // Sample chapter data based on selected class
  const getChapterOptions = () => {
    if (!selectedClass || selectedClass.value === 'all') {
      // If no class selected or 'All' selected, show all chapters from all courses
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

  // Sample topic data based on selected chapter
  const getTopicOptions = () => {
    if (!selectedClass || !selectedChapter || selectedChapter.value === 'all') {
      // If no chapter selected or 'All' selected, show all topics from selected class or all classes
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
        // Show all topics from all courses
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

    fetchFilters();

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

  // Update chapters when class selection changes
  useEffect(() => {
    setChapters(getChapterOptions());
    if (selectedClass && selectedClass.value !== 'all') {
      // Keep current chapter selection if it's still valid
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
      // Keep current topic selection if it's still valid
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

  // Fetch topic videos when filters change
  useEffect(() => {
    const fetchVideos = async () => {
      setIsLoadingTopicVideos(true);
      try {
        // Determine API parameters based on selections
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

        const searchParam = debouncedSearchQuery.trim() || null;
        // Increase page_size when searching to get all results
        const pageSize = searchParam ? 1000 : 12;
        console.log('Fetching videos with params:', { course_id, chapter_id, topic_id, search: searchParam, page_size: pageSize }); // Debug log

        const response = await fetchTopicVideos(course_id, chapter_id, topic_id, 1, pageSize, searchParam);
        console.log('API Response:', response); // Debug log to see the response structure
        
        if (response?.data?.resources) {
          console.log('Videos found:', response.data.resources.length); // Debug log
          setApiTopicVideos(response.data.resources);
          // Set total count from pagination data or fallback to array length
          setTopicVideosCount(response.data.pagination?.total_count || response.data.resources.length);
        } else if (response?.resources) {
          // Fallback for different response structure
          console.log('Videos found (fallback):', response.resources.length); // Debug log
          setApiTopicVideos(response.resources);
          setTopicVideosCount(response.pagination?.total_count || response.resources.length);
        } else {
          console.log('No videos found in response'); // Debug log
          setApiTopicVideos([]);
          setTopicVideosCount(0);
        }
      } catch (error) {
        console.error('Error fetching topic videos:', error);
        setApiTopicVideos([]);
        setTopicVideosCount(0);
      } finally {
        setIsLoadingTopicVideos(false);
      }
    };

    fetchVideos();
  }, [selectedClass, selectedChapter, selectedTopic, debouncedSearchQuery]);

  // Fetch snapnotes when filters change
  useEffect(() => {
    const fetchSnapnotesData = async () => {
      setIsLoadingSnapnotes(true);
      try {
        // Determine API parameters based on selections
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

        const searchParam = debouncedSearchQuery.trim() || null;
        // Increase page_size when searching to get all results
        const pageSize = searchParam ? 1000 : 12;
        console.log('Fetching snapnotes with params:', { course_id, chapter_id, topic_id, search: searchParam, page_size: pageSize });

        const response = await fetchSnapnotes(course_id, chapter_id, topic_id, 1, pageSize, searchParam);
        console.log('Snapnotes API Response:', response);
        
        if (response?.data?.resources) {
          // Process the new nested structure - each resource becomes a snapnote
          const processedSnapnotes = response.data.resources.map(resource => ({
            course_id: resource.course_id,
            chapter_id: resource.chapter_id,
            topic_id: resource.topic_id,
            chapter_name: resource.chapter_name,
            topic_name: resource.topic_name,
            name: resource.topic_name || resource.chapter_name,
            card_count: resource.cards ? resource.cards.filter(card => card.core_concept && Array.isArray(card.core_concept) && card.core_concept.length > 0).length : 0,
            cards: resource.cards || []
          }));
          
          console.log('Processed snapnotes found:', processedSnapnotes.length);
          setApiSnapnotes(processedSnapnotes);
          // Set total count from snapnotes_pagination data or count of snapnotes with cards
          const snapnotesWithCards = processedSnapnotes.filter(snapnote => snapnote.card_count > 0);
          setSnapnotesCount(response.data.snapnotes_pagination?.total_count || response.data.pagination?.total_count || snapnotesWithCards.length);
        } else {
          console.log('No snapnotes found in response');
          setApiSnapnotes([]);
          setSnapnotesCount(0);
        }
      } catch (error) {
        console.error('Error fetching snapnotes:', error);
        setApiSnapnotes([]);
        setSnapnotesCount(0);
      } finally {
        setIsLoadingSnapnotes(false);
      }
    };

    fetchSnapnotesData();
  }, [selectedClass, selectedChapter, selectedTopic, debouncedSearchQuery]);

  // Fetch concept videos when filters change
  useEffect(() => {
    const fetchConceptVideosData = async () => {
      setIsLoadingConceptVideos(true);
      try {
        // Determine API parameters based on selections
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

        const searchParam = debouncedSearchQuery.trim() || null;
        // Increase page_size when searching to get all results
        const pageSize = searchParam ? 1000 : 12;
        console.log('Fetching concept videos with params:', { course_id, chapter_id, topic_id, search: searchParam, page_size: pageSize });

        const response = await fetchSnapnotes(course_id, chapter_id, topic_id, 1, pageSize, searchParam);
        console.log('Concept Videos API Response:', response);
        
        if (response?.data?.resources) {
          // Filter only entries that have video_url - handle new nested structure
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
          setConceptVideosCount(response.data.videos_pagination?.total_count || response.data.pagination?.total_count || allVideosWithUrls.length);
        } else if (response?.resources) {
          // Fallback - filter only entries that have video_url - handle new nested structure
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
          setConceptVideosCount(response.videos_pagination?.total_count || response.pagination?.total_count || allVideosWithUrls.length);
        } else {
          console.log('No concept videos found in response');
          setApiConceptVideos([]);
          setConceptVideosCount(0);
        }
      } catch (error) {
        console.error('Error fetching concept videos:', error);
        setApiConceptVideos([]);
        setConceptVideosCount(0);
      } finally {
        setIsLoadingConceptVideos(false);
      }
    };

    fetchConceptVideosData();
  }, [selectedClass, selectedChapter, selectedTopic, debouncedSearchQuery]);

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
        const searchParam = debouncedSearchQuery.trim() || null;
        // Increase page_size when searching to get all results
        const pageSize = searchParam ? 1000 : 12;
        console.log('Fetching tests with params:', { course_id, chapter_id, topic_id, search: searchParam, page_size: pageSize });
        const response = await fetchTests(course_id, chapter_id, topic_id, 1, pageSize, searchParam);
        if (response?.data?.resources) {
          setApiTests(response.data.resources);
          // Count tests that have questions
          const testsWithQuestions = response.data.resources.filter(test => test.questions && test.questions.length > 0);
          setTestsCount(response.data.pagination?.total_count || testsWithQuestions.length);
        } else if (response?.resources) {
          setApiTests(response.resources);
          const testsWithQuestions = response.resources.filter(test => test.questions && test.questions.length > 0);
          setTestsCount(response.pagination?.total_count || testsWithQuestions.length);
        } else {
          setApiTests([]);
          setTestsCount(0);
        }
      } catch (error) {
        console.error('Error fetching tests:', error);
        setApiTests([]);
        setTestsCount(0);
      } finally {
        setIsLoadingTests(false);
      }
    };

    fetchTestsData();
  }, [selectedClass, selectedChapter, selectedTopic, debouncedSearchQuery]);

  const handleGoBack = () => {
    if (router && typeof router.back === "function") router.back();
  };

  const handleClassChange = (selectedOption) => {
    setSelectedClass(selectedOption);
    // If a specific class is selected (not "All"), set chapter to "All", otherwise null
    if (selectedOption && selectedOption.value !== 'all') {
      setSelectedChapter({ value: 'all', label: 'All', chapter_id: 'all' });
    } else {
      setSelectedChapter(null);
    }
    setSelectedTopic(null); // Reset topic when class changes
  };

  const handleChapterChange = (selectedOption) => {
    setSelectedChapter(selectedOption);
    // If a specific chapter is selected (not "All"), set topic to "All", otherwise null
    if (selectedOption && selectedOption.value !== 'all') {
      setSelectedTopic({ value: 'all', label: 'All', topic_id: 'all' });
    } else {
      setSelectedTopic(null);
    }
  };

  const handleTopicChange = (selectedOption) => {
    setSelectedTopic(selectedOption);
  };

  const handleVideoClick = (video) => {
    setSelectedMedia(video);
  };

  const handleSnapnoteCardClick = (snapnote) => {
    setSelectedSnapnote(snapnote);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedSnapnote(null);
  };

  const handleTestCardClick = (test) => {
    setSelectedTest(test);
    setIsQuestionsModalOpen(true);
  };

  const handleCloseQuestionsModal = () => {
    setIsQuestionsModalOpen(false);
    setSelectedTest(null);
  };

  const filtered = resources.filter((r) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      r.title.toLowerCase().includes(q) || r.subject.toLowerCase().includes(q)
    );
  });


    const handleGoTopicVideos = () => {
        setIsLoader(true);
        // Pass filter data to the topic video page
        const filterData = {
          selectedClass,
          selectedChapter,
          selectedTopic,
          courses
        };
        localStorage.setItem('resourceFilters', JSON.stringify(filterData));
        router.push(`/teacher/resource_library/resource_topic_video`);
    };

    const handleGoConceptVideos = () => {
        setIsLoader(true);
        // Pass filter data to the concept video page
        const filterData = {
          selectedClass,
          selectedChapter,
          selectedTopic,
          courses
        };
        localStorage.setItem('resourceFilters', JSON.stringify(filterData));
        router.push(`/teacher/resource_library/resource_concept_video`);
    };

     const handleGoSnapnotes = () => {
        setIsLoader(true);
        // Pass filter data to the snapnotes page
        const filterData = {
          selectedClass,
          selectedChapter,
          selectedTopic,
          courses
        };
        localStorage.setItem('resourceFilters', JSON.stringify(filterData));
        router.push(`/teacher/resource_library/resource_snapnote`);
    };

    const handleGoQuestion = () => {
        setIsLoader(true);
        // Pass filter data to the question page
        const filterData = {
          selectedClass,
          selectedChapter,
          selectedTopic,
          courses
        };
        localStorage.setItem('resourceFilters', JSON.stringify(filterData));
        router.push(`/teacher/resource_library/resource_question`);
    };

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
                  isDisabled={!selectedClass || selectedClass.value === 'all'}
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
                  isDisabled={!selectedChapter || selectedChapter.value === 'all'}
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


        


        {/* Topic Videos Section */}
        <div className="resources-library-section">
            <div className="resources-library-header">
              
                <h3>Topic Videos ({topicVideosCount})</h3>
                <button className="view-all-btn" onClick={handleGoTopicVideos}>View All</button>
            </div>
            
            {isLoadingTopicVideos ? (
              <div style={{ padding: '20px', textAlign: 'center' }}>
                  Loading topic videos...
              </div>
            ) : apiTopicVideos.length === 0 ? (
              <div style={{ padding: '20px', textAlign: 'center', color: '#666' }}>
                  No videos available
              </div>
            ) : (
              <div className="resources-library-grid">
                  {apiTopicVideos.slice(0, 3).map((video, index) => {
                    const videoKey = `${video.course_id}-${video.chapter_id}-${video.topic_id}-${index}`;
                    return (
                      <div key={videoKey} className="resources-library-card" onClick={() => handleVideoClick(video)}>

                          <div className="resources-library-video-thumbnail">
                              <video
                                  className="resources-library-video-thumbnail-element"
                                  src={video.url}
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
                              <h4>{video.topic_name}</h4>
                              <p>{video.chapter_name}</p>
                          </div>
                      </div>
                    );
                  })}
              </div>
            )}
        </div>


        {/* Concept Videos Section */}
        <div className="resources-library-section">
            <div className="resources-library-header">
               <h3>Concept Videos ({conceptVideosCount})</h3>
                <button className="view-all-btn" onClick={handleGoConceptVideos}>View All</button>
            </div>
            
            {isLoadingConceptVideos ? (
                <div style={{ padding: '20px', textAlign: 'center' }}>
                    Loading concept videos...
                </div>
            ) : apiConceptVideos.length === 0 ? (
                <div style={{ padding: '20px', textAlign: 'center', color: '#666' }}>
                    No concept videos available
                </div>
            ) : (
                <div className="resources-library-grid">
                    {apiConceptVideos.slice(0, 3).map((video, index) => {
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
                                <p>{video.chapter_name}</p>
                            </div>
                          </div>
                        );
                    })}
                </div>
            )}
        </div>


        {/* Questions Section */}
        <div className="resources-library-section">
            <div className="resources-library-header">
                <h3>Questions ({testsCount})</h3>
                <button className="view-all-btn" onClick={handleGoQuestion}>View All</button>
            </div>
            
            {isLoadingTests ? (
                <div style={{ padding: '20px', textAlign: 'center' }}>
                    Loading questions...
                </div>
            ) : apiTests.filter(test => test.questions && test.questions.length > 0).length === 0 ? (
                <div style={{ padding: '20px', textAlign: 'center', color: '#666' }}>
                    No questions available
                </div>
            ) : (
                <div className="resources-library-grid">
                    {apiTests
                        .filter(test => test.questions && test.questions.length > 0)
                        .slice(0, 3)
                        .map((test, index) => (
                        <div 
                            key={`${test.course_id}-${test.chapter_id}-${test.topic_id || 'no-topic'}-${index}`} 
                            className="resources-library-card"
                            onClick={() => handleTestCardClick(test)}
                            style={{ cursor: 'pointer' }}
                        >
                            <div className="resource-library-card-top">
                                <div className="">
                                    <Image src={test.icon} alt={test.type} width={50} height={50} />
                                </div>
                                <div className="resources-library-card-content">
                                    <h4>{test.chapter_name}</h4>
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




        {/* Snapnotes Section */}
        <div className="resources-library-section">
            <div className="resources-library-header">
                <h3>Snapnotes ({snapnotesCount})</h3>
                <button className="view-all-btn" onClick={handleGoSnapnotes}>View All</button>
            </div>
            
            {isLoadingSnapnotes ? (
                <div style={{ padding: '20px', textAlign: 'center' }}>
                    Loading snapnotes...
                </div>
            ) : apiSnapnotes.filter(snapnote => snapnote.card_count > 0).length === 0 ? (
                <div style={{ padding: '20px', textAlign: 'center', color: '#666' }}>
                    No snapnotes available
                </div>
            ) : (
                <div className="resources-library-grid">
                    {apiSnapnotes
                        .filter(snapnote => snapnote.card_count > 0) // Filter out snapnotes with 0 cards
                        .slice(0, 3)
                        .map((snapnote, index) => (
                        <div 
                            key={`${snapnote.course_id}-${snapnote.chapter_id}-${snapnote.topic_id}-${index}`} 
                            className="resources-library-card"
                            onClick={() => handleSnapnoteCardClick(snapnote)}
                            style={{ cursor: 'pointer' }}
                        >
                            <div className="resource-library-card-top">
                                <div className="resource-library-icon">
                                    <Image src={ResourceSnapnotes} alt="ResourceSnapnotes" width={30} height={30} />
                                </div>
                                <div className="resources-library-card-content">
                                    <h4>{snapnote.topic_name}</h4>
                                    <p>{snapnote.chapter_name}</p>
                                </div>
                            </div>
                            
                            <div className="resource-library-card-bottom">
                                <div className="resources-library-card-questions">
                                    <p>Cards : <span> {snapnote.card_count} </span></p>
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





        {/* Audio Notes (11) */}
        {/* <div className="resources-library-section">
            <div className="resources-library-header">
                <h3>Audio Notes (11)</h3>
                <button className="view-all-btn">View All</button>
            </div>
            
            <div className="resources-library-grid">

                <div className="resources-library-card">
                    <div className="resource-library-card-top">
                        <div className="resource-library-icon">
                            <Image src={ResourceWaveform} alt="ResourceWaveform" width={30} height={30} />
                        </div>
                        <div className="resources-library-card-content">
                            <h4>Commutative Property of Addition of Integers</h4>
                            <p>Symmetry</p>
                        </div>
                    </div>
                    
                    <div className="resource-library-card-bottom">
                        <div className="resources-library-card-questions">
                            <p>Duration : <span> 10:30 </span></p>
                        </div>
                        <div className="resources-library-arrow">
                            <FaAngleRight />
                        </div>
                    </div>
                </div>
                
            </div>
        </div> */}




      
      

        {/* Video Modal */}
        {selectedMedia && (
            <div className="tch-modal-overlay">
            <div
                className="tch-modal-content"
                style={{ minWidth: "800px", minHeight: "500px" }}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3>Video</h3>
                <button
                    className="close-button"
                    onClick={() => setSelectedMedia(false)}
                >
                    <RxCross2 />
                </button>
                </div>
                <p className="modalDetail">
                {selectedMedia.topicName || selectedMedia.name || selectedMedia.topic_name || selectedMedia.chapter_name}
                </p>
                <div className="video-container" style={{ marginTop: "30px" }}>
                {selectedMedia?.url ? (
                    <video
                    width="100%"
                    height="400px"
                    controls
                    controlsList="nodownload noremoteplayback"
                    onContextMenu={(e) => e.preventDefault()}
                    autoPlay={true}
                    playsInline
                    >
                    <source src={selectedMedia.url} type="video/mp4" />
                    </video>
                ) : (
                    <p>No video available</p>
                )}
                </div>
            </div>
            </div>
        )}
        
        {/* Snapnotes Modal */}
        <SnapnotesModal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            rFeedbackData={selectedSnapnote?.cards || []}
            revId={null}
            sectionId={null}
            setIsLoader={null}
            review_name={selectedSnapnote?.topic_name}
            subject_name={selectedSnapnote?.chapter_name}
            hideStartTest={true}
            userData={null}
            testText="review"
            activeTab="teacher"
        />
        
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
        
        {isLoader && <Loader />}
    </div>
  );
};

export default ResourceLibrary;
