import { useState, useEffect } from 'react';
import { fetchCourses, fetchCourseById } from '../utils/api';

const useCourse = (courseId) => {
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getCourse = async () => {
      try {
        setLoading(true);
        const data = courseId ? await fetchCourseById(courseId) : await fetchCourses();
        setCourse(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    getCourse();
  }, [courseId]);

  return { course, loading, error };
};

export default useCourse;