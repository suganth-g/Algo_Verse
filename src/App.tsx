import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { LoadingScreen } from './components/common/LoadingScreen';
import { NotFound } from './components/common/NotFound';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { PublicLayout } from './layouts/PublicLayout';
import { StudentLayout } from './layouts/StudentLayout';
import { AdminLayout } from './layouts/AdminLayout';

const LandingPage = lazy(() => import('./pages/public/LandingPage').then((m) => ({ default: m.LandingPage })));
const FeaturesPage = lazy(() => import('./pages/public/PublicPages').then((m) => ({ default: m.FeaturesPage })));
const RoadmapPage = lazy(() => import('./pages/public/PublicPages').then((m) => ({ default: m.RoadmapPage })));
const PricingPage = lazy(() => import('./pages/public/PublicPages').then((m) => ({ default: m.PricingPage })));
const AboutPage = lazy(() => import('./pages/public/PublicPages').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/public/PublicPages').then((m) => ({ default: m.ContactPage })));
const DesignSystemPage = lazy(() => import('./pages/public/DesignSystemPage').then((m) => ({ default: m.DesignSystemPage })));
const LoginPage = lazy(() => import('./pages/public/AuthPages').then((m) => ({ default: m.LoginPage })));
const SignupPage = lazy(() => import('./pages/public/AuthPages').then((m) => ({ default: m.SignupPage })));
const ForgotPasswordPage = lazy(() => import('./pages/public/AuthPages').then((m) => ({ default: m.ForgotPasswordPage })));
const ResetPasswordPage = lazy(() => import('./pages/public/AuthPages').then((m) => ({ default: m.ResetPasswordPage })));
const VerifyEmailPage = lazy(() => import('./pages/public/AuthPages').then((m) => ({ default: m.VerifyEmailPage })));
const PublicProfilePage = lazy(() => import('./pages/student/PublicProfilePage').then((m) => ({ default: m.PublicProfilePage })));

const DashboardPage = lazy(() => import('./pages/student/DashboardPage').then((m) => ({ default: m.DashboardPage })));
const DSALearningPage = lazy(() => import('./pages/student/DSALearningPage').then((m) => ({ default: m.DSALearningPage })));
const ProblemsPage = lazy(() => import('./pages/student/ProblemsPage').then((m) => ({ default: m.ProblemsPage })));
const WorkspacePage = lazy(() => import('./pages/student/WorkspacePage').then((m) => ({ default: m.WorkspacePage })));
const VisualizerPage = lazy(() => import('./pages/student/VisualizerPage').then((m) => ({ default: m.VisualizerPage })));
const AIAssistantPage = lazy(() => import('./pages/student/AIAssistantPage').then((m) => ({ default: m.AIAssistantPage })));
const AnalyticsPage = lazy(() => import('./pages/student/AnalyticsPage').then((m) => ({ default: m.AnalyticsPage })));
const GamificationPage = lazy(() => import('./pages/student/GamificationPage').then((m) => ({ default: m.GamificationPage })));
const CommunityPage = lazy(() => import('./pages/student/CommunityPage').then((m) => ({ default: m.CommunityPage })));
const NotesPage = lazy(() => import('./pages/student/ExtraStudentPages').then((m) => ({ default: m.NotesPage })));
const BookmarksPage = lazy(() => import('./pages/student/ExtraStudentPages').then((m) => ({ default: m.BookmarksPage })));
const SubmissionsPlaceholderPage = lazy(() => import('./pages/student/ExtraStudentPages').then((m) => ({ default: m.SubmissionsPlaceholderPage })));
const ProfilePage = lazy(() => import('./pages/student/ProfilePage').then((m) => ({ default: m.ProfilePage })));
const SettingsPage = lazy(() => import('./pages/student/SettingsPage').then((m) => ({ default: m.SettingsPage })));
const NotificationsPage = lazy(() => import('./pages/student/NotificationsPage').then((m) => ({ default: m.NotificationsPage })));

const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })));

export function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <MotionConfig reducedMotion="user">
            <BrowserRouter>
              <Suspense fallback={<LoadingScreen />}>
                <Routes>
                  {/* Public Routes */}
                  <Route element={<PublicLayout />}>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/features" element={<FeaturesPage />} />
                    <Route path="/roadmap" element={<RoadmapPage />} />
                    <Route path="/pricing" element={<PricingPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/design-system" element={<DesignSystemPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/signup" element={<SignupPage />} />
                    <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                    <Route path="/reset-password" element={<ResetPasswordPage />} />
                    <Route path="/verify-email" element={<VerifyEmailPage />} />
                    <Route path="/u/:username" element={<PublicProfilePage />} />
                  </Route>

                  {/* Protected Student Routes */}
                  <Route element={<ProtectedRoute />}>
                    <Route element={<StudentLayout />}>
                      <Route path="/dashboard" element={<DashboardPage />} />
                      <Route path="/learn" element={<DSALearningPage />} />
                      <Route path="/learn/:topicId" element={<DSALearningPage />} />
                      <Route path="/learn/:topicId/lessons/:lessonId" element={<DSALearningPage />} />
                      <Route path="/problems" element={<ProblemsPage />} />
                      <Route path="/problems/:problemId" element={<ProblemsPage />} />
                      <Route path="/submissions" element={<SubmissionsPlaceholderPage />} />
                      <Route path="/editor" element={<WorkspacePage />} />
                      <Route path="/workspace" element={<WorkspacePage />} />
                      <Route path="/visualizer" element={<VisualizerPage />} />
                      <Route path="/ai-assistant" element={<AIAssistantPage />} />
                      <Route path="/analytics" element={<AnalyticsPage />} />
                      <Route path="/progress" element={<AnalyticsPage />} />
                      <Route path="/gamification" element={<GamificationPage />} />
                      <Route path="/achievements" element={<GamificationPage />} />
                      <Route path="/leaderboard" element={<GamificationPage />} />
                      <Route path="/contests" element={<CommunityPage />} />
                      <Route path="/contests/:contestId" element={<CommunityPage />} />
                      <Route path="/community" element={<CommunityPage />} />
                      <Route path="/notes" element={<NotesPage />} />
                      <Route path="/bookmarks" element={<BookmarksPage />} />
                      <Route path="/profile" element={<ProfilePage />} />
                      <Route path="/settings" element={<SettingsPage />} />
                      <Route path="/notifications" element={<NotificationsPage />} />
                    </Route>
                  </Route>

                  {/* Protected Admin Routes */}
                  <Route element={<ProtectedRoute requiredRole="ADMIN" />}>
                    <Route element={<AdminLayout />}>
                      <Route path="/admin" element={<AdminDashboardPage />} />
                      <Route path="/admin/*" element={<AdminDashboardPage />} />
                    </Route>
                  </Route>

                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </BrowserRouter>
          </MotionConfig>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
