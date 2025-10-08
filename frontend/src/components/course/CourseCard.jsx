import React from 'react';
import PropTypes from 'prop-types';
import './CourseCard.css';

const CourseCard = ({ course }) => {
    return (
        <div className="course-card">
            <img src={course.image} alt={course.title} className="course-image" />
            <div className="course-details">
                <h3 className="course-title">{course.title}</h3>
                <p className="course-description">{course.description}</p>
                <div className="course-footer">
                    <span className="course-duration">{course.duration} hours</span>
                    <span className="course-price">${course.price}</span>
                </div>
                <button className="enroll-button">Enroll Now</button>
            </div>
        </div>
    );
};

CourseCard.propTypes = {
    course: PropTypes.shape({
        image: PropTypes.string.isRequired,
        title: PropTypes.string.isRequired,
        description: PropTypes.string.isRequired,
        duration: PropTypes.number.isRequired,
        price: PropTypes.number.isRequired,
    }).isRequired,
};

export default CourseCard;