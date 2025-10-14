import { useState, useEffect } from 'react';
import { fetchAllStudents } from '../../api/teacherAPI';

export const useAllStudents = (classId = null, courseId = null, activityLog = null) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchStudents = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchAllStudents(classId, courseId, activityLog);
      console.log('API Response:', response);
      console.log('Students data:', response.data?.students);
      console.log('Students length:', response.data?.students?.length);
      setStudents(response.data?.students || []);
    } catch (err) {
      setError(err.message || 'Failed to fetch students');
      console.error('Error fetching students:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [classId, courseId, activityLog]);

  return {
    students,
    loading,
    error,
    refetch: fetchStudents
  };
};
