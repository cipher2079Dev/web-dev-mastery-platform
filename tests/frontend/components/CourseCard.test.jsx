import React from 'react';
import { render, screen } from '@testing-library/react';
import CourseCard from '../../../src/components/course/CourseCard';

describe('CourseCard Component', () => {
  const course = {
    title: 'Learn CSS, HTML, and JavaScript',
    description: 'A comprehensive course to master web development.',
    image: 'course-image.jpg',
    price: '$99',
  };

  test('renders course title', () => {
    render(<CourseCard course={course} />);
    const titleElement = screen.getByText(/Learn CSS, HTML, and JavaScript/i);
    expect(titleElement).toBeInTheDocument();
  });

  test('renders course description', () => {
    render(<CourseCard course={course} />);
    const descriptionElement = screen.getByText(/A comprehensive course to master web development./i);
    expect(descriptionElement).toBeInTheDocument();
  });

  test('renders course price', () => {
    render(<CourseCard course={course} />);
    const priceElement = screen.getByText(/\$99/i);
    expect(priceElement).toBeInTheDocument();
  });

  test('renders course image', () => {
    render(<CourseCard course={course} />);
    const imageElement = screen.getByAltText(/Learn CSS, HTML, and JavaScript/i);
    expect(imageElement).toBeInTheDocument();
    expect(imageElement).toHaveAttribute('src', course.image);
  });
});