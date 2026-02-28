import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import HomePage from './pages/HomePage';

describe('HomePage', () => {
  it('renders welcome message', () => {
    render(
      <BrowserRouter>
        <HomePage />
      </BrowserRouter>,
    );
    expect(screen.getByText('Welcome to StarterApp')).toBeInTheDocument();
  });

  it('renders feature cards', () => {
    render(
      <BrowserRouter>
        <HomePage />
      </BrowserRouter>,
    );
    expect(screen.getByText('Interactive Maps')).toBeInTheDocument();
    expect(screen.getByText('Rich Text Editor')).toBeInTheDocument();
    expect(screen.getByText('Bootstrap UI')).toBeInTheDocument();
  });
});
