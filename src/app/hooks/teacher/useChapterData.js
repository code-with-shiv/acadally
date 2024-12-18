import { useState, useEffect } from 'react';
import { fetchChapterData } from '../../api/teacherAPI';

export const useChapterData = () => {
    const [ChapterData, setChapterData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const fetchData = async (class_id, course_id, chapter_id, chapterName, className) => {
        
        try {
            setLoading(true);
            setError(null);
            const response = await fetchChapterData(class_id, course_id, chapter_id);
            setChapterData({
                ...response.data,
                chapter_name: response.data.chapter_name,
                class_name: className,
                chapter_id: chapter_id,
                class_id: class_id,
                course_id: course_id
            });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return { ChapterData, loading, error, fetchData };
};
