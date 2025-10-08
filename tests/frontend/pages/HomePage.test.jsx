import React from 'react';
import { render, screen } from '@testing-library/react';
import HomePage from '../../pages/HomePage';

describe('HomePage', () => {
  test('renders the homepage with the correct title', () => {
    render(<HomePage />);
    const titleElement = screen.getByText(/Welcome to the Web Dev Mastery Platform/i);
    expect(titleElement).toBeInTheDocument();
  });

  test('renders the course cards section', () => {
    render(<HomePage />);
    const courseCardsElement = screen.getByRole('heading', { name: /Courses/i });
    expect(courseCardsElement).toBeInTheDocument();
  });

  test('renders the footer', () => {
    render(<HomePage />);
    const footerElement = screen.getByText(/© 2025 Web Dev Mastery/i);
    expect(footerElement).toBeInTheDocument();
  });
});