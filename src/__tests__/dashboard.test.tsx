import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '../context/ThemeContext';
import { AuthProvider } from '../context/AuthContext';
import { ProtectedRoute } from '../components/common/ProtectedRoute';
import { ActivityHeatmap } from '../components/dashboard/ActivityHeatmap';
import { DashboardPage } from '../pages/student/DashboardPage';
import { dashboardService } from '../services/dashboardService';
import { apiClient } from '../services/api/apiClient';

describe('AlgoVerse Phase 06 Frontend Dashboard & Profile', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('redirects unauthenticated users from ProtectedRoute to /login', async () => {
    vi.spyOn(apiClient, 'post').mockRejectedValue(new Error('Unauthorized'));

    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <ThemeProvider>
          <AuthProvider>
            <Routes>
              <Route path="/login" element={<div>Login Screen</div>} />
              <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<div>Secret Dashboard</div>} />
              </Route>
            </Routes>
          </AuthProvider>
        </ThemeProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Login Screen')).toBeDefined();
    });
  });

  it('renders ActivityHeatmap empty state when no activity records exist', () => {
    render(<ActivityHeatmap entries={[]} totalActiveDays={0} currentStreak={0} longestStreak={0} />);
    expect(screen.getByText('No recorded activity yet')).toBeDefined();
  });

  it('renders DashboardPage empty states cleanly from API responses', async () => {
    vi.spyOn(apiClient, 'post').mockResolvedValue({
      data: { data: { accessToken: 'tok', user: { id: 'u1', email: 'a@b.c', username: 'aarav', fullName: 'Aarav', roles: ['STUDENT'] } } },
    });
    vi.spyOn(dashboardService, 'getOverview').mockResolvedValue({
      statistics: {
        totalSolved: 0,
        easySolved: 0,
        mediumSolved: 0,
        hardSolved: 0,
        totalSubmissions: 0,
        totalXp: 0,
        level: 1,
        coursesEnrolled: 0,
        coursesCompleted: 0,
      },
      streak: { currentStreak: 0, longestStreak: 0 },
      goals: [],
      recentSubmissions: [],
      learningOverview: [],
      achievements: [],
    });
    vi.spyOn(dashboardService, 'getActivityCalendar').mockResolvedValue({
      timezone: 'UTC',
      totalActiveDays: 0,
      currentStreak: 0,
      longestStreak: 0,
      entries: [],
    });

    render(
      <MemoryRouter>
        <ThemeProvider>
          <AuthProvider>
            <DashboardPage />
          </AuthProvider>
        </ThemeProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('No recorded activity yet')).toBeDefined();
      expect(screen.getByText('No submissions yet')).toBeDefined();
      expect(screen.getByText('No enrolled courses yet')).toBeDefined();
    });
  });
});
