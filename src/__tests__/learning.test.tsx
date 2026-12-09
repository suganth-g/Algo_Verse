import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CodeExample } from '../components/learning/CodeExample';
import { QuizInterface } from '../components/learning/QuizInterface';

describe('AlgoVerse Phase 07 Frontend Learning Components', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('switches multi-language CodeExample tabs between JS, Python, C++, and Java', () => {
    render(
      <CodeExample
        data={{
          javascript: 'function jsTwoSum() {}',
          python: 'def py_two_sum(): pass',
          cpp: 'int cppTwoSum() { return 0; }',
          java: 'int javaTwoSum() { return 0; }',
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(1)',
        }}
      />
    );

    expect(screen.getByText('function jsTwoSum() {}')).toBeDefined();
    fireEvent.click(screen.getByRole('tab', { name: 'Python' }));
    expect(screen.getByText('def py_two_sum(): pass')).toBeDefined();
    fireEvent.click(screen.getByRole('tab', { name: 'C++' }));
    expect(screen.getByText('int cppTwoSum() { return 0; }')).toBeDefined();
    fireEvent.click(screen.getByRole('tab', { name: 'Java' }));
    expect(screen.getByText('int javaTwoSum() { return 0; }')).toBeDefined();
  });

  it('validates that all quiz questions must be answered before submission', () => {
    render(
      <QuizInterface
        quiz={{
          id: 'q1',
          title: 'Module 01 Quiz',
          questions: [
            {
              id: 'qq1',
              prompt: 'What is Big Theta?',
              type: 'SINGLE_CHOICE',
              difficulty: 'EASY',
              options: [
                { id: 'o1', label: 'Tight bound' },
                { id: 'o2', label: 'Upper bound' },
              ],
            },
          ],
        }}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Submit Quiz' }));
    expect(screen.getByText('Please answer all questions before submitting.')).toBeDefined();
  });
});
