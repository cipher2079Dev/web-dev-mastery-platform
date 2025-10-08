// This file contains a custom hook for managing content in the admin dashboard.
// It provides functions to fetch, create, update, and delete content items.

import { useState, useEffect } from 'react';
import { fetchContent, createContent, updateContent, deleteContent } from '../utils/adminApi';

const useContentManagement = () => {
    const [content, setContent] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadContent = async () => {
            try {
                const data = await fetchContent();
                setContent(data);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        loadContent();
    }, []);

    const addContent = async (newContent) => {
        try {
            const createdContent = await createContent(newContent);
            setContent((prevContent) => [...prevContent, createdContent]);
        } catch (err) {
            setError(err);
        }
    };

    const editContent = async (id, updatedContent) => {
        try {
            const updated = await updateContent(id, updatedContent);
            setContent((prevContent) =>
                prevContent.map((item) => (item.id === id ? updated : item))
            );
        } catch (err) {
            setError(err);
        }
    };

    const removeContent = async (id) => {
        try {
            await deleteContent(id);
            setContent((prevContent) => prevContent.filter((item) => item.id !== id));
        } catch (err) {
            setError(err);
        }
    };

    return {
        content,
        loading,
        error,
        addContent,
        editContent,
        removeContent,
    };
};

export default useContentManagement;