import React, { useState } from 'react';

const ContentEditor = () => {
    const [content, setContent] = useState('');
    const [title, setTitle] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState('');

    const handleContentChange = (event) => {
        setContent(event.target.value);
    };

    const handleTitleChange = (event) => {
        setTitle(event.target.value);
    };

    const handleSave = async () => {
        setIsSaving(true);
        setMessage('');

        try {
            // Simulate an API call to save content
            await new Promise((resolve) => setTimeout(resolve, 1000));
            setMessage('Content saved successfully!');
        } catch (error) {
            setMessage('Error saving content. Please try again.');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="content-editor">
            <h2>Content Editor</h2>
            <input
                type="text"
                placeholder="Enter title"
                value={title}
                onChange={handleTitleChange}
                className="title-input"
            />
            <textarea
                placeholder="Write your content here..."
                value={content}
                onChange={handleContentChange}
                className="content-textarea"
            />
            <button onClick={handleSave} disabled={isSaving}>
                {isSaving ? 'Saving...' : 'Save Content'}
            </button>
            {message && <p className="message">{message}</p>}
        </div>
    );
};

export default ContentEditor;