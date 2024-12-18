// src/hooks/teacher/useTeacherClasses.js

import { useState, useEffect } from 'react';
import { fetchTeacherClassesList } from '../../api/teacherAPI';

export const useTeacherClassesList = () => {
  const [classesList, setClassesList] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getClassesList = async () => {
      try {
        setLoading(true);
        const response = await fetchTeacherClassesList();
        setClassesList(response.data); 
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    getClassesList();
  }, []);

  return { classesList, loading, error };
};
