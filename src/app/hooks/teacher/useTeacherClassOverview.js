// src/hooks/teacher/useTeacherClasses.js

import { useState, useEffect } from 'react';
import { fetchTeacherClassOverview } from '../../api/teacherAPI';

export const useTeacherClassOverview = (class_id, course_id) => {
    const [classOverview, setClassOverview] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        const getClassOverview = async () => {
            try {
                setLoading(true);
                const response = await fetchTeacherClassOverview(class_id, course_id);
                setClassOverview(response.data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (class_id, course_id) getClassOverview();
    }, [class_id, course_id]);

    return { classOverview, loading, error };
};
