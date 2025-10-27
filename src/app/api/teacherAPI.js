
import axiosInstance from '../auth';
import { toast } from 'react-toastify';

export const fetchTeacherDetails = async () => {
  try {
    const response = await axiosInstance.get(`/teacherapis/teacher_details/`)
    return response.data; // Return the data directly
  } catch (error) {
    console.error('Error fetching teacher details:', error);
    throw error;
  }
};

export const fetchTeacherClasses = async (subject) => {
  try {
    const url = subject
    ? `/teacherapis/classes/details/?subject=${subject}`
    : `/teacherapis/classes/details/`;

    const response = await axiosInstance.get(url);
    return response.data;
  } catch (error) {
    console.error('Error fetching teacher classes:', error);
    throw error;
  }
}
export const fetchTeacherAssignedChapter = async (subject) => {
  try {
    const url = subject
    ? `/teacherapis/assigned_chapters/?subject=${subject}`
    : `/teacherapis/assigned_chapters/`;

    const response = await axiosInstance.get(url);
    return response.data
  } catch (error) {
    console.error('Error fetching teacher classes:', error);
    throw error;
  }
}

// fetch teacher class list with option grade and subject 
export const fetchTeacherClassesList = async (grade, subject) => {
  try {
    let response;

    // Check if grade and subject are provided
    if (grade && subject) {
      response = await axiosInstance.get(`/teacherapis/classes/list/?grade=${grade}&course_id=${subject}`);
    } else {
      response = await axiosInstance.get(`/teacherapis/classes/list/`);
    }

    return response.data;
  } catch (error) {
    console.error('Error fetching teacher classes:', error);
    throw error;
  }
};

export const fetchTeacherClassOverview = async (class_id, course_id) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/class/data/?class_id=${class_id}&course_id=${course_id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching teacher classes:', error);
    throw error;
  }
}

export const fetchChapterAssignTimeline = async (class_id, course_id) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/chapters_assign_timeline/?class_id=${class_id}&course_id=${course_id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching teacher classes:', error);
    throw error;
  }
}

export const fetchStudentsList = async (class_id, course_id) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/class/students/?class_id=${class_id}&course_id=${course_id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching student list data:', error);
    throw error;
  }
}

// Fetch all students across all classes with optional filters
export const fetchAllStudents = async (class_id = null, course_id = null, activity_log = null) => {
  try {
    const params = new URLSearchParams();
    
    if (class_id) params.append('class_id', class_id);
    if (course_id) params.append('course_id', course_id);
    if (activity_log) params.append('activity_log', activity_log);
    
    const queryString = params.toString();
    const url = `/teacherapis/class/students/${queryString ? `?${queryString}` : ''}`;
    console.log('Fetching from URL:', url);
    
    const response = await axiosInstance.get(url);
    console.log('Raw API response:', response);
    console.log('Response data:', response.data);
    console.log('Response data.students:', response.data?.data?.students);
    
    return response.data;
  } catch (error) {
    console.error('Error fetching all students data:', error);
    throw error;
  }
}

export const fetchMilestonePopupData = async (class_id, course_id, chapter_id) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/milestone_popup_data/?class_id=${class_id}&course_id=${course_id}&chapter_id=${chapter_id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching milestone popup data:', error);
    throw error;
  }
}

// Restore student password using student_id
export const restoreStudentPassword = async (student_id) => {
  try {
    const API_BASE_URL = process.env.NEXT_PUBLIC_LEAP_API_URL;
    const baseUrl = `${API_BASE_URL}onboarding`;
    const response = await axiosInstance.post(`${baseUrl}/restore-password/`, {
      student_id: student_id
    });
    return response.data;
  } catch (error) {
    console.error('Error restoring student password:', error);
    throw error;
  }
}

// Export students data as CSV
export const exportStudents = async (class_id = null, course_id = null, activity_log = null) => {
  try {
    const params = new URLSearchParams();
    
    if (class_id) params.append('class_id', class_id);
    if (course_id) params.append('course_id', course_id);
    if (activity_log) params.append('activity_log', activity_log);
    
    const queryString = params.toString();
    const API_BASE_URL = process.env.NEXT_PUBLIC_LEAP_API_URL;
    const baseUrl = `${API_BASE_URL}onboarding`;
    const url = `${baseUrl}/export/students/${queryString ? `?${queryString}` : ''}`;
    
    const response = await axiosInstance.get(url, {
      responseType: 'blob' // Important for file downloads
    });
    
    // Create blob link to download
    const blob = new Blob([response.data], { type: 'text/csv' });
    const url_blob = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url_blob;
    link.download = 'students_export.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url_blob);
    
    return { success: true };
  } catch (error) {
    console.error('Error exporting students:', error);
    throw error;
  }
}

export const updateEndedChapter = async (chapterId, courseId, sectionId,topic_ids , isCLTAvailable,timestamp) => {
  try {
    const payload = {
      chapter_id: chapterId,
      section_id: sectionId,
      ...(topic_ids && topic_ids.length > 0 && { topic_ids }),
      is_CLT_available: isCLTAvailable,
      chapter_due_date: timestamp,
    };
    const response = await axiosInstance.patch('/teacherapis/end_assign_chapter/', payload);

    if (response.status === 200 && response.data.status === 'success') {
      toast.success(response.data.message || 'Chapter started successfully!');
    } else {
      toast.warning(response.data.message || 'Something went wrong, please try again.');
    }
    return response.data;

  } catch (error) {

    // Handle errors
    if (error.response && error.response.data) {
      // API-specific error messages
      const apiMessage = error.response.data.message || 'Something went wrong.';
      toast.error(apiMessage);
    } else {
      // General network or unexpected errors
      console.error('Error updating ended chapter:', error);
      toast.error('Failed to update the chapter. Please try again.');
    }
    throw error;
  }
};

export const fetchUpcomingChapters = async (class_id, course_id) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/upcoming_chapters/?class_id=${class_id}&course_id=${course_id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching upcoming chapters:', error);
    throw error;
  }
}

export const fetchChapterList = async (class_id, course_id) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/all_chapters/?class_id=${class_id}&course_id=${course_id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching chapter list:', error);
    throw error;
  }
}

export const fetchCompletedChapters = async (class_id, course_id) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/completed_chapters/?class_id=${class_id}&course_id=${course_id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching chapter list:', error);
    throw error;
  }
}

export const fetchChapterData = async (class_id, course_id, chapter_id) => {
  try {
    const response = await axiosInstance.get(
      `/teacherapis/chapter_data/?class_id=${class_id}&course_id=${course_id}&chapter_id=${chapter_id}`
    );

    if (response.status >= 200 && response.status < 300) {
      // toast.success(response.data.message || "Chapter data fetched successfully.");
      return response.data;
    } else {
      toast.error(response.data?.message || "Unexpected response from server.");
      throw new Error(response.data?.message || "Unexpected response status.");
    }
  } catch (error) {
    console.error("Error fetching chapter data:", error);

    if (error.response) {
      const { status_code, message } = error.response.data;

      switch (status_code) {
        case 404:
          toast.error(message || "Requested resource not found (404).");
          break;
        default:
          toast.error(message || `Error: ${status_code}`);
          break;
      }
    } else if (error.request) {
      toast.error("Network error: No response received from server.");
    } else {
      toast.error("Unexpected error occurred. Please try again.");
    }

    throw error;
  }
};

export const startChapter = async (class_id, course_id, chapter_id, payload) => {
  try {
    const response = await axiosInstance.post('/teacherapis/assign_chapter/', payload);
    if (response.status >= 200 && response.status < 300) {
      toast.success( response.data.message);
    } else {
      toast.error( response.data.message);
    }
    return response.data; 
  } catch (error) {
    toast.error( error.response.data.message);
    // toast.error(error);
    throw error;
  }
};


export const UpdateAssignChapter = async (payload) => {
  try {
    const response = await axiosInstance.patch('/teacherapis/update_assign_chapter/', payload);
    if (response.status >= 200 && response.status < 300) {
      if(response.data.message !== ''){
      toast.success( response.data.message);
      }
    } else {
      if(response.data.message !== ''){
      toast.error( response.data.message);
      }
    }
    return response.data;
  
  } catch (error) {
  
    console.error("Error fetching chapter data:", error);
    
    if (error.response) {
      const { status_code, message } = error.response.data;

      switch (status_code) {
        case 404:
          toast.error(message || "Requested resource not found (404).");
          break;
        default:
          toast.error(message || `Error: ${status_code}`);
          break;
      }
    } else if (error.request) {
      toast.error("Network error: No response received from server.");
    } else {
      toast.error("Unexpected error occurred. Please try again.");
    }

    throw error;
  
  }
};


export const fetchQuickEndChapterData = async (class_id, course_id,chapter_id) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/milestone_popup_data/?class_id=${class_id}&course_id=${course_id}&chapter_id=${chapter_id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching chapter list:', error);
    throw error;
  }
}


export const QuickEndChapter = async (class_id, chapter_id,topic_ids,isAssigned) => {
  try {
    const response = await axiosInstance.patch(`/teacherapis/end_assign_chapter/`,
      {
        chapter_id: chapter_id,
        section_id: class_id,
        topic_ids: topic_ids,  // Add topic IDs if needed
        is_CLT_available: isAssigned,
        end_Confirmation:true // optional fields
    },

    );

    if (response.status == 200 && response.data.status === 'success') {
      toast.success(response.data.message || 'Chapter Ended successfully!');
    } else {
      toast.warning(response.data.message || 'Something went wrong, please try again.');
    }

    return response.data;
  } catch (error) {
    console.error('Error fetching chapter list:', error);
    throw error;
  }
}


export const fetchcriticaltaskslist= async () => {
  try {
    const response = await axiosInstance.get(`/teacherapis/critical_tasks/list/`);
    return response.data;
  } catch (error) {
    console.error('Error fetching chapter list:', error);
    throw error;
  }
}


export const TodoListUpdate = async (school_id,
  header,
case_message,
class_id,  
  course_id,
  chapter_id) => {
  try {
    const response = await axiosInstance.post(`/teacherapis/update_notification/`,
      {
        school_id:school_id,
        header:header,
        case:case_message,
        section_id:class_id,
        course_id:course_id,
        chapter_id:chapter_id
    },

    );
    return response.data;
  } catch (error) {
    console.error('Error fetching chapter list:', error);
    throw error;
  }
}



export const fetchtodotaskslist= async () => {
  try {
    const response = await axiosInstance.get(`/teacherapis/todo_tasks/list/`);
    return response.data;
  } catch (error) {
    console.error('Error fetching chapter list:', error);
    throw error;
  }
}

export const fetchQuestionList= async (class_id,chapter_id,course_id,topic_id,test_type) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/test_data/?class_id=${class_id}&chapter_id=${chapter_id}&course_id=${course_id}&topic_id=${topic_id}&test_type=${test_type}`,);
    return response.data;
  } catch (error) {
    console.error('Error fetching chapter list:', error);
    throw error;
  }
}
// fetchQuestionList
// updateEndedChapter

export const updateEndedChapterTopic = async (payload) => {
  try {
    const response = await axiosInstance.patch('/teacherapis/update_ended_chapter/', payload);
    if (response.status == 200 && response.data.status === 'success') {
      toast.success(response.data.message || 'Topic assigned successfully!');
    } else {
      toast.warning(response.data.message || 'Something went wrong, please try again.');
    }
    return response.data;
  } catch (error) {

    // Handle errors
    if (error.response && error.response.data) {
      const apiMessage = error.response.data.message || 'Something went wrong.';
      toast.error(apiMessage);
    } else {
      console.error('Error updating ended chapter:', error);
      toast.error('Failed to update the chapter. Please try again.');
    }
    throw error;
  }
};

export const addTicket = async (payload) => {
  try {
    const response = await axiosInstance.post('/onboarding/add_ticket/', payload, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response;
  } catch (error) {
    console.error('Error adding ticket:', error.response?.data || error.message);
    throw error;
  }
};

// get tickets list api {{url}}/onboarding/get_user_tickets/?userid=2
export const getTicketsList = async (userid,start,limit ) => {
  try {
    const response = await axiosInstance.get(`/onboarding/get_user_tickets/?userid=${userid}&start=${start}&page_length=${limit}`);
    return response;
  } catch (error) {
    console.error('Error fetching chapter list:', error);
    throw error;
  }
}

// get ticket details api {{url}}/onboarding/get_ticket/TS-01269
export const getTicketDetails = async (ticketid ) => {
  try {
    const response = await axiosInstance.get(`/onboarding/get_ticket/${ticketid}/`);
    return response;
  } catch (error) {
    console.error('Error fetching chapter list:', error);
    throw error;
  }
}

// report apis
export const getTeacherPerformance = async (class_id, course_id) => {
  try {
    const response = await axiosInstance.get('/teacherapis/reports/teacher_performance/');
    return response.data;
  } catch (error) {
    console.error('Error fetching teacher performance:', error);
    throw error;
  }
}

export const getTeacherClassPerformance = async (subject, grade) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/reports/performance_overview_chart/?subject=${subject}&grade=${grade}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching teacher class performance:', error);
    throw error;
  }
}


export const getChapters = async (classId, courseId) => {
  try {
      const response = await axiosInstance.get(`/teacherapis/all_chapters/?class_id=${classId}&course_id=${courseId}`);
      return response.data;
  } catch (error) {
      console.error('Error fetching chapters:', error);
      throw error;
  }
};

export const getStudents = async (classId, courseId) => {
  try {
      const response = await axiosInstance.get(`/teacherapis/class/students/?class_id=${classId}&course_id=${courseId}`);
      return response.data;
  } catch (error) {
      console.error('Error fetching students:', error);
      throw error;
  }
};

export const getChapter_Crq_Performance = async (class_id, course_id, chapter_id) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/reports/chapter_crq_performance/?class_id=${class_id}&course_id=${course_id}&chapter_id=${chapter_id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching chapter performance:', error);
    throw error;
  }
}

export const getChapterPerformance = async (class_id, course_id, chapter_id) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/reports/chapter_performance/?class_id=${class_id}&course_id=${course_id}&chapter_id=${chapter_id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching chapter performance:', error);
    throw error;
  }
}

export const getChapterPerformanceBreakdown = async (class_id, course_id, chapter_id, lu_id, fetch_type) => {
  try {
    let url; // Declare url variable

    if (fetch_type === 'topic') {
      url = `/teacherapis/reports/chapter_crq_performance_breakdown/?class_id=${class_id}&course_id=${course_id}&chapter_id=${chapter_id}&lu_id=${lu_id}`;
    } else {
      url = `/teacherapis/reports/chapter_crq_performance_breakdown/?class_id=${class_id}&course_id=${course_id}&chapter_id=${chapter_id}&student_id=${lu_id}`;
    }

    const response = await axiosInstance.get(url);
    return response.data;
  } catch (error) {
    console.error('Error fetching chapter performance:', error);
    throw error;
  }
};


export const getChapterTopicPerformance = async (class_id, course_id, chapter_id, lu_id) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/reports/chapter_topic_performance_breakdown/?class_id=${class_id}&course_id=${course_id}&chapter_id=${chapter_id}&topic_id=${lu_id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching chapter performance:', error);
    throw error;
  }
}

export const chapter_subtopic_student_attempts = async (class_id, course_id, chapter_id, topic_id, lu_id) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/reports/chapter_subtopic_student_attempts/?class_id=${class_id}&course_id=${course_id}&chapter_id=${chapter_id}&topic_id=${topic_id}&lu_id=${lu_id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching chapter performance:', error);
    throw error;
  }
}

export const student_performance = async (class_id, course_id, student_id) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/reports/student_performance/?class_id=${class_id}&course_id=${course_id}&student_id=${student_id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching student performance:', error);
    throw error;
  }
}

export const get_student_insights = async (class_id, course_id, chapter_id, student_id, topic_id, insight_type = null) => {
  try {
    let url = `/teacherapis/reports/insights/?class_id=${class_id}&course_id=${course_id}&chapter_id=${chapter_id}&insight_type=${insight_type}`;
    if (insight_type === "chapter_performance_level") {
      url = `/teacherapis/reports/insights/?class_id=${class_id}&course_id=${course_id}&chapter_id=${chapter_id}&insight_type=${insight_type}`;
    }else if (insight_type === "topic_level") {
      url = `/teacherapis/reports/insights/?class_id=${class_id}&course_id=${course_id}&chapter_id=${chapter_id}&topic_id=${topic_id}&insight_type=${insight_type}`;
    }else if (insight_type === "student_overall_level") {
      url = `/teacherapis/reports/insights/?class_id=${class_id}&course_id=${course_id}&chapter_id=${chapter_id}&student_id=${student_id}&insight_type=${insight_type}`;
    }else if (insight_type === "student_chapter_level") {
      url = `/teacherapis/reports/insights/?class_id=${class_id}&course_id=${course_id}&chapter_id=${chapter_id}&student_id=${student_id}&insight_type=${insight_type}`;
    }

    const response = await  axiosInstance.get(url);
    return response.data;
  } catch (error) {
    console.error("Error fetching student insights:", error);
    throw error;
  }
};

export const get_student_insights_pdf = async (class_id, course_id, chapter_id, student_id,  topic_id, insight_type) => {
  let url = `/teacherapis/reports/insights/pdf?class_id=${class_id}&course_id=${course_id}&chapter_id=${chapter_id}&student_id=${student_id}&insight_type=${insight_type}`;
  if (insight_type === "chapter_performance_level") {
    url = `/teacherapis/reports/insights/pdf?class_id=${class_id}&course_id=${course_id}&chapter_id=${chapter_id}&insight_type=${insight_type}`;
  }else if (insight_type === "topic_level") {
    url = `/teacherapis/reports/insights/pdf?class_id=${class_id}&course_id=${course_id}&chapter_id=${chapter_id}&topic_id=${topic_id}&insight_type=${insight_type}`;
  }else if (insight_type === "student_overall_level") {
    url = `/teacherapis/reports/insights/pdf?class_id=${class_id}&course_id=${course_id}&student_id=${student_id}&insight_type=${insight_type}`;
  }else if (insight_type === "student_chapter_level") {
    url = `/teacherapis/reports/insights/pdf?class_id=${class_id}&course_id=${course_id}&chapter_id=${chapter_id}&student_id=${student_id}&insight_type=${insight_type}`;
  }

  try {
    const response = await axiosInstance.get(url);
    return response.data;
  } catch (error) {
    console.error("Error fetching student insights PDF:", error);
    throw error;
  }
};

export const get_student_individual_report_pdf = async (class_id, course_id, student_id) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/reports/student_individual_report/pdf?class_id=${class_id}&course_id=${course_id}&student_id=${student_id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching student individual report PDF:', error);
    throw error;
  }
}




export const chapter_student_performance_breakdown = async (class_id, course_id, chapter_id, student_id) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/reports/chapter_student_performance_breakdown/?class_id=${class_id}&course_id=${course_id}&chapter_id=${chapter_id}&student_id=${student_id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching student performance:', error);
    throw error;
  }
}


export const getTeacherGradesBySubject = async (subject) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/reports/performance_tab/`, {
      params: { subject }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching grades by subject:', error);
    throw error;
  }
};

export const fetchGradeSubjects = async () => {
  try {
    const response = await axiosInstance.get('/teacherapis/revision/grade/subjects/');
    return response.data;
  } catch (error) {
    console.error('Error fetching grade subjects:', error);
    throw error;
  }
};

export const fetchSubjectChapters = async (courseId) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/revision/grade/subject/chapters/?course_id=${courseId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching subject chapters:', error);
    throw error;
  }
};

// Generate revision test API
export const generateRevisionTest = async (course_id, chapters) => {
  try {
    const payload = {
      course_id: course_id,
      chapters: chapters
    };
    
    const response = await axiosInstance.post('/teacherapis/revision/test/', payload);
    return response.data;
  } catch (error) {
    console.error('Error generating revision test:', error);
    throw error;
  }
};

// Fetch students for revision test
export const fetchRevisionStudents = async (course_id, chapter_ids) => {
  try {
    const chapterIdsParam = Array.isArray(chapter_ids) ? chapter_ids.join(',') : chapter_ids;
    const response = await axiosInstance.get(`/teacherapis/revision/grade/students/?course_id=${course_id}&chapter_ids=${chapterIdsParam}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching revision students:', error);
    throw error;
  }
};

// Assign revision test to students
export const assignRevisionTest = async (revision_test_id, assignment_mode, ids, test_name, question_ids = null) => {
  try {
    const payload = {
      revision_test_id: revision_test_id,
      assignment_mode: assignment_mode,
      test_name: test_name
    };

    // Add question_ids if provided (for both modes)
    if (question_ids && question_ids.length > 0) {
      payload.question_ids = question_ids;
    }

    // Add appropriate IDs based on assignment mode
    if (assignment_mode === 'byclasses') {
      payload.section_ids = ids;
    } else if (assignment_mode === 'bystudents') {
      payload.student_ids = ids;
    }

    const response = await axiosInstance.patch('/teacherapis/revision/test/assignees/', payload);
    return response.data;
  } catch (error) {
    console.error('Error assigning revision test:', error);
    throw error;
  }
};

// Fetch revision tests
export const fetchRevisionTests = async (type = 'assigned') => {
  try {
    const response = await axiosInstance.get(`/teacherapis/revision/tests/?type=${type}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching revision tests:', error);
    throw error;
  }
};

// Fetch revision test details by ID
export const fetchRevisionTestDetails = async (revision_test_id) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/revision/test?revision_test_id=${revision_test_id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching revision test details:', error);
    throw error;
  }
};

// Fetch revision test sections by ID
export const fetchRevisionTestSections = async (revision_test_id) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/revision/test/sections?revision_test_id=${revision_test_id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching revision test sections:', error);
    throw error;
  }
};

// Fetch revision test section reports
export const fetchRevisionTestSectionReports = async (revision_test_id, section_id) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/revision/test/section/reports?revision_test_id=${revision_test_id}&section_id=${section_id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching revision test section reports:', error);
    throw error;
  }
};

// Fetch topics with subtopics for a specific chapter
export const fetchChapterTopicsWithSubtopics = async (course_id, chapter_id) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/revision/grade/subject/chapter/topics/?course_id=${course_id}&chapter_id=${chapter_id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching chapter topics with subtopics:', error);
    throw error;
  }
};

// Fetch question pool for adding questions
export const fetchQuestionPool = async (lu_id, lu_level) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/revision/test/question-pool/?lu_id=${lu_id}&lu_level=${lu_level}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching question pool:', error);
    throw error;
  }
};

// Fetch replacement question
export const fetchReplacementQuestion = async (lu_id, lu_level, question_id) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/revision/test/question-pool/?lu_id=${lu_id}&lu_level=${lu_level}&question_id=${question_id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching replacement question:', error);
    throw error;
  }
};

export const sendRevisionNudge = async (revision_test_id, section_id) => {
  try {
    const response = await axiosInstance.post('/teacherapis/revision/test/section/nudge/', {
      revision_test_id,
      section_id
    });
    return response.data;
  } catch (error) {
    console.error('Error sending nudge:', error);
    throw error;
  }
};

// Download revision test section report PDF
export const downloadRevisionTestReportPDF = async (revision_test_id, section_id) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/revision/test/section/reports/pdf/?revision_test_id=${revision_test_id}&section_id=${section_id}`);
    return response.data;
  } catch (error) {
    console.error('Error downloading revision test report PDF:', error);
    throw error;
  }
};


// Fetch chapter topics for revision customization
export const fetchChapterTopics = async (course_id, chapter_id) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/revision/grade/subject/chapter/topics/?course_id=${course_id}&chapter_id=${chapter_id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching chapter topics:', error);
    throw error;
  }
};





// Fetch resource filters for dropdowns
export const fetchResourceFilters = async (course_id = null, chapter_id = null, topic_id = null) => {
  try {
    
    const params = new URLSearchParams();
    
    if (course_id) params.append('course_id', course_id);
    if (chapter_id) params.append('chapter_id', chapter_id);
    if (topic_id) params.append('topic_id', topic_id);
    
    const queryString = params.toString();
    const response = await axiosInstance.get(`/teacherapis/resource/filters/${queryString ? `?${queryString}` : ''}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching resource filters:', error);
    throw error;
  }
};

// Fetch topic videos
export const fetchTopicVideos = async (course_id, chapter_id = null, topic_id = null, page = 1, page_size = 12, search = null) => {
  try {
    const params = new URLSearchParams();
    
    if (course_id) params.append('course_id', course_id);
    if (chapter_id) params.append('chapter_id', chapter_id);
    if (topic_id) params.append('topic_id', topic_id);
    if (page) params.append('page', page);
    if (page_size) params.append('page_size', page_size);
    if (search && search.trim()) params.append('search', search.trim());
    
    const queryString = params.toString();
    const response = await axiosInstance.get(`/teacherapis/resource/topic/videos/${queryString ? `?${queryString}` : ''}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching topic videos:', error);
    throw error;
  }
};

// Fetch snapnotes/learning units
export const fetchSnapnotes = async (course_id, chapter_id = null, topic_id = null, page = 1, page_size = 12, search = null) => {
  try {
    const params = new URLSearchParams();
    
    if (course_id) params.append('course_id', course_id);
    if (chapter_id) params.append('chapter_id', chapter_id);
    if (topic_id) params.append('topic_id', topic_id);
    if (page) params.append('page', page);
    if (page_size) params.append('page_size', page_size);
    if (search && search.trim()) params.append('search', search.trim());
    
    const queryString = params.toString();
    const response = await axiosInstance.get(`/teacherapis/resource/lu/${queryString ? `?${queryString}` : ''}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching snapnotes:', error);
    throw error;
  }
};

// Fetch tests/questions
export const fetchTests = async (course_id, chapter_id = null, topic_id = null, page = 1, page_size = 12, search = null) => {
  try {
    const params = new URLSearchParams();
    
    if (course_id) params.append('course_id', course_id);
    if (chapter_id) params.append('chapter_id', chapter_id);
    if (topic_id) params.append('topic_id', topic_id);
    if (page) params.append('page', page);
    if (page_size) params.append('page_size', page_size);
    if (search && search.trim()) params.append('search', search.trim());
    
    const queryString = params.toString();
    const response = await axiosInstance.get(`/teacherapis/resource/tests/${queryString ? `?${queryString}` : ''}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching tests:', error);
    throw error;
  }
};

// Configure revision question settings
export const configureRevisionQuestions = async (course_id, chapters) => {
  try {
    const response = await axiosInstance.post('/teacherapis/revision/question-configuration/', {
      course_id,
      chapters
    });
    return response.data;
  } catch (error) {
    console.error('Error configuring revision questions:', error);
    throw error;
  }
};
















