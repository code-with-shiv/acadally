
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

export const fetchTeacherClasses = async () => {
  try {
    const response = await axiosInstance.get(`/teacherapis/classes/details/`);
    return response.data;
  } catch (error) {
    console.error('Error fetching teacher classes:', error);
    throw error;
  }
}
export const fetchTeacherAssignedChapter = async () => {
  try {
    const response = await axiosInstance.get(`/teacherapis/assigned_chapters/`);
    return response.data
  } catch (error) {
    console.error('Error fetching teacher classes:', error);
    throw error;
  }
}

export const fetchTeacherClassesList = async () => {
  try {
    const response = await axiosInstance.get(`/teacherapis/classes/list/`);
    return response.data;
  } catch (error) {
    console.error('Error fetching teacher classes:', error);
    throw error;
  }
}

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

export const fetchMilestonePopupData = async (class_id, course_id, chapter_id) => {
  try {
    const response = await axiosInstance.get(`/teacherapis/milestone_popup_data/?class_id=${class_id}&course_id=${course_id}&chapter_id=${chapter_id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching milestone popup data:', error);
    throw error;
  }
}

export const updateEndedChapter = async (chapterId, courseId, sectionId, isCLTAvailable) => {
  try {
    const payload = {
      chapter_id: chapterId,
      section_id: sectionId,
      is_CLT_available: isCLTAvailable,
    };
    const response = await axiosInstance.patch('/teacherapis/end_assign_chapter/', payload);
    return response.data;
  } catch (error) {
    console.error('Error updating ended chapter:', error);
    throw error;
  }
};

export const fetchUpcomingChapters = async (class_id, course_id) => {
  try {
    const response = await axiosInstance.get('/teacherapis/upcoming_chapters/?class_id=' + class_id + '&course_id=' + course_id);
    return response.data;
  } catch (error) {
    console.error('Error fetching upcoming chapters:', error);
    throw error;
  }
}

export const fetchChapterList = async (class_id, course_id) => {
  try {
    const response = await axiosInstance.get('/teacherapis/all_chapters/?class_id=' + class_id + '&course_id=' + course_id);
    return response.data;
  } catch (error) {
    console.error('Error fetching chapter list:', error);
    throw error;
  }
}

export const fetchCompletedChapters = async (class_id, course_id) => {
  try {
    const response = await axiosInstance.get('/teacherapis/completed_chapters/?class_id=' + class_id + '&course_id=' + course_id);
    return response.data;
  } catch (error) {
    console.error('Error fetching chapter list:', error);
    throw error;
  }
}

export const fetchChapterData = async (class_id, course_id, chapter_id) => {
  try {
    const response = await axiosInstance.get('/teacherapis/chapter_data/?class_id=' + class_id + '&course_id=' + course_id + '&chapter_id=' + chapter_id);
    //   console.log("response- zee ",response.data);
    return response.data;
  } catch (error) {
    console.error('Error fetching chapter data:', error);
    throw error;
  }
}

export const startChapter = async (class_id, course_id, chapter_id, payload) => {
  try {
    // Log the payload for debugging
    console.log('Sending API request with payload:', payload);

    // Send the POST request using axiosInstance
    const response = await axiosInstance.post('/teacherapis/assign_chapter/', payload);

    // Check if the response status is 2xx, and show success toast
    if (response.status >= 200 && response.status < 300) {
      toast.success('Chapter started successfully!');
    } else {
      // In case of an unexpected status code, show an error toast
      toast.error('Failed to start chapter. Please try again.');
    }
    return response.data; // Return the response data if successful
  } catch (error) {
    toast.error('Error starting chapter. Please try again.');
    throw error; // Rethrow the error to propagate it to the caller
  }
};