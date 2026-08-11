import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './auth/ProtectedRoute';
import { AppShell } from './components/layout/AppShell';

// Public Legal & Confirmation Pages
import PrivacyPolicyPage from './pages/public/PrivacyPolicyPage';
import ThankYouPage from './pages/public/ThankYouPage';

// Auth pages
import LoginPageDefault from './pages/auth/LoginPage';
import ForgotPasswordPageDefault from './pages/auth/ForgotPasswordPage';

// Student pages
import StudentDashboardDefault from './pages/student/Dashboard';
import StudentCoursesDefault from './pages/student/Courses';
import CourseDetailDefault from './pages/student/CourseDetail';
import LearningInterfaceDefault, { LearningInterface } from './pages/student/LearningInterface';
import StudentAssignmentsDefault from './pages/student/Assignments';
import StudentAssessmentsDefault from './pages/student/Assessments';
import QuizInterfaceDefault from './pages/student/QuizInterface';
import StudentLeaderboard from './pages/student/Leaderboard';
import StudentProgressDefault from './pages/student/Progress';
import StudentCertificatesDefault from './pages/student/Certificates';
import StudentResourcesDefault from './pages/student/Resources';
import StudentNotificationsDefault from './pages/student/Notifications';
import StudentProfileDefault from './pages/student/Profile';

// Admin pages
import AdminDashboardDefault from './pages/admin/Dashboard';
import AdminStudentsDefault from './pages/admin/Students';
import AdminCoursesDefault from './pages/admin/Courses';
import AdminCourseContentDefault from './pages/admin/CourseContent';
import AdminAssignmentsDefault from './pages/admin/Assignments';
import AdminAssessmentsDefault from './pages/admin/Assessments';
import AdminAnalyticsDefault from './pages/admin/Analytics';
import AdminReportsDefault from './pages/admin/Reports';
import AdminNotificationsDefault from './pages/admin/Notifications';
import AdminSettingsDefault from './pages/admin/Settings';

// 404
import { NotFoundPage } from './pages/NotFound';

export const router = createBrowserRouter([
  // Entry point: Direct redirect to /login
  { path: '/',                element: <Navigate to="/login" replace /> },
  { path: '/privacy-policy',  element: <PrivacyPolicyPage /> },
  { path: '/thank-you',       element: <ThankYouPage /> },

  // Auth routes
  { path: '/login',           element: <LoginPageDefault /> },
  { path: '/forgot-password', element: <ForgotPasswordPageDefault /> },

  // Student routes
  {
    element: <ProtectedRoute allowedRoles={['student']} />,
    children: [
      {
        element: <AppShell />,
        children: [
          { path: '/student/dashboard',    element: <StudentDashboardDefault /> },
          { path: '/student/courses',      element: <StudentCoursesDefault /> },
          { path: '/student/courses/:id',  element: <CourseDetailDefault /> },
          { path: '/student/assignments',  element: <StudentAssignmentsDefault /> },
          { path: '/student/assessments',  element: <StudentAssessmentsDefault /> },
          { path: '/student/leaderboard',  element: <StudentLeaderboard /> },
          { path: '/student/progress',     element: <StudentProgressDefault /> },
          { path: '/student/certificates', element: <StudentCertificatesDefault /> },
          { path: '/student/resources',    element: <StudentResourcesDefault /> },
          { path: '/student/notifications',element: <StudentNotificationsDefault /> },
          { path: '/student/profile',      element: <StudentProfileDefault /> },
        ],
      },
      // Standalone (no shell)
      { path: '/student/learning/:lessonId', element: <LearningInterfaceDefault /> },
      { path: '/student/assessments/:id/quiz', element: <QuizInterfaceDefault /> },
    ],
  },

  // Admin routes
  {
    element: <ProtectedRoute allowedRoles={['admin']} />,
    children: [
      {
        element: <AppShell />,
        children: [
          { path: '/admin/dashboard',    element: <AdminDashboardDefault /> },
          { path: '/admin/students',     element: <AdminStudentsDefault /> },
          { path: '/admin/courses',      element: <AdminCoursesDefault /> },
          { path: '/admin/courses/:id',  element: <AdminCourseContentDefault /> },
          { path: '/admin/assignments',  element: <AdminAssignmentsDefault /> },
          { path: '/admin/assessments',  element: <AdminAssessmentsDefault /> },
          { path: '/admin/analytics',    element: <AdminAnalyticsDefault /> },
          { path: '/admin/reports',      element: <AdminReportsDefault /> },
          { path: '/admin/notifications',element: <AdminNotificationsDefault /> },
          { path: '/admin/settings',     element: <AdminSettingsDefault /> },
        ],
      },
    ],
  },

  // 404 Catch-all
  { path: '*',  element: <NotFoundPage /> },
]);
