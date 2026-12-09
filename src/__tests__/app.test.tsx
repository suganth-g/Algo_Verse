import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '../components/ui/Button';
import { ThemeProvider } from '../context/ThemeContext';
import { ThemeToggle } from '../components/ui/ThemeToggle';
import { loginSchema, signupSchema } from '../utils/validators';

describe('AlgoVerse Phase 02 Foundation', () => {
  it('renders Button variants and handles click', () => {
    let clicked = false;
    render(<Button onClick={() => (clicked = true)}>Start Learning</Button>);
    const btn = screen.getByRole('button', { name: /start learning/i });
    fireEvent.click(btn);
    expect(clicked).toBe(true);
  });

  it('toggles theme between light and dark', () => {
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );
    const toggle = screen.getByRole('button');
    const initialDark = document.documentElement.classList.contains('dark');
    fireEvent.click(toggle);
    expect(document.documentElement.classList.contains('dark')).toBe(!initialDark);
  });

  it('validates login and signup schemas with Zod', () => {
    expect(loginSchema.safeParse({ email: 'bad', password: '123' }).success).toBe(false);
    expect(loginSchema.safeParse({ email: 'user@algoverse.dev', password: 'password123' }).success).toBe(true);
    expect(signupSchema.safeParse({ name: 'Aarav', email: 'user@algoverse.dev', password: 'password123' }).success).toBe(true);
  });
});
