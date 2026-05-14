import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders without crashing', () => {
    render(<App />);
    expect(document.querySelector('[data-setfarm-root="tetris"]')).toBeInTheDocument();
  });

  it('exposes window.app after mount', () => {
    render(<App />);
    expect(window.app).toBeDefined();
    expect(window.app!.state).toBeDefined();
    expect(window.app!.actions).toBeDefined();
  });
});
