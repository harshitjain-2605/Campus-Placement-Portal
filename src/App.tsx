import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { DemoBanner } from './components/layout/DemoBanner';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ToastContainer } from './components/layout/ToastContainer';
import { JobDetailModal } from './components/common/JobDetailModal';
import { StudentLayout } from './components/layout/StudentLayout';
import { AdminLayout } from './components/layout/AdminLayout';
import { ProtectedRoute } from './features/auth/ProtectedRoute';

// Public pages
import { LandingPage } from './pages/public/LandingPage';
import { AboutPage } from './pages/public/AboutPage';
import { FeaturesPage } from './pages/public/FeaturesPage';
import { HowItWorksPage } from './pages/public/HowItWorksPage';
import { ContactPage } from './pages/public/ContactPage';
import { LoginPage } from './pages/public/LoginPage';
import { RegisterPage } from './pages/public/RegisterPage';

// Student pages
import { StudentDashboard } from './pages/student/StudentDashboard';
import { StudentProfile } from './pages/student/StudentProfile';
import { StudentResume } from './pages/student/StudentResume';
import { StudentJobs } from './pages/student/StudentJobs';
import { StudentJobDetails } from './pages/student/StudentJobDetails';
import { StudentSavedJobs } from './pages/student/StudentSavedJobs';
import { StudentApplications } from './pages/student/StudentApplications';
import { StudentApplicationDetails } from './pages/student/StudentApplicationDetails';
import { StudentNotifications } from './pages/student/StudentNotifications';
import { StudentSettings } from './pages/student/StudentSettings';

// Admin pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminStudents } from './pages/admin/AdminStudents';
import { AdminStudentDetails } from './pages/admin/AdminStudentDetails';
import { AdminCompanies } from './pages/admin/AdminCompanies';
import { AdminCompanyDetails } from './pages/admin/AdminCompanyDetails';
import { AdminJobDrives } from './pages/admin/AdminJobDrives';
import { AdminCreateJob } from './pages/admin/AdminCreateJob';
import { AdminEditJob } from './pages/admin/AdminEditJob';
import { AdminJobApplicants } from './pages/admin/AdminJobApplicants';
import { AdminApplications } from './pages/admin/AdminApplications';
import { AdminAnalytics } from './pages/admin/AdminAnalytics';
import { AdminReports } from './pages/admin/AdminReports';
import { AdminBroadcasts } from './pages/admin/AdminBroadcasts';
import { AdminSettings } from './pages/admin/AdminSettings';

const AppContent: React.FC = () => {
  const { currentRoute, selectedJob, setSelectedJob } = useApp();

  // Route matching logic
  const renderStudentPage = () => {
    // Dynamic job detail
    if (currentRoute.startsWith('/student/jobs/')) {
      const jobId = currentRoute.replace('/student/jobs/', '');
      return <StudentJobDetails jobId={jobId} />;
    }

    // Dynamic application detail
    if (currentRoute.startsWith('/student/applications/')) {
      const appId = currentRoute.replace('/student/applications/', '');
      return <StudentApplicationDetails appId={appId} />;
    }

    switch (currentRoute) {
      case '/student/dashboard':
        return <StudentDashboard />;
      case '/student/profile':
        return <StudentProfile />;
      case '/student/resume':
        return <StudentResume />;
      case '/student/jobs':
      case '/student/opportunities':
      case '/student/eligibility':
        return <StudentJobs />;
      case '/student/saved-jobs':
        return <StudentSavedJobs />;
      case '/student/applications':
        return <StudentApplications />;
      case '/student/notifications':
        return <StudentNotifications />;
      case '/student/settings':
        return <StudentSettings />;
      default:
        return <StudentDashboard />;
    }
  };

  const renderAdminPage = () => {
    // Dynamic student details
    if (currentRoute.startsWith('/admin/students/')) {
      const studentId = currentRoute.replace('/admin/students/', '');
      return <AdminStudentDetails studentId={studentId} />;
    }

    // Dynamic company details
    if (currentRoute.startsWith('/admin/companies/')) {
      const companyId = currentRoute.replace('/admin/companies/', '');
      return <AdminCompanyDetails companyId={companyId} />;
    }

    // Dynamic job subroutes
    if (currentRoute === '/admin/jobs/create') {
      return <AdminCreateJob />;
    }
    if (currentRoute.startsWith('/admin/jobs/') && currentRoute.endsWith('/applicants')) {
      const jobId = currentRoute.replace('/admin/jobs/', '').replace('/applicants', '');
      return <AdminJobApplicants jobId={jobId} />;
    }
    if (currentRoute.startsWith('/admin/jobs/') && currentRoute.endsWith('/edit')) {
      const jobId = currentRoute.replace('/admin/jobs/', '').replace('/edit', '');
      return <AdminEditJob jobId={jobId} />;
    }

    switch (currentRoute) {
      case '/admin/dashboard':
        return <AdminDashboard />;
      case '/admin/students':
        return <AdminStudents />;
      case '/admin/companies':
        return <AdminCompanies />;
      case '/admin/jobs':
        return <AdminJobDrives />;
      case '/admin/applications':
        return <AdminApplications />;
      case '/admin/analytics':
        return <AdminAnalytics />;
      case '/admin/reports':
        return <AdminReports />;
      case '/admin/notifications':
        return <AdminBroadcasts />;
      case '/admin/settings':
        return <AdminSettings />;
      default:
        return <AdminDashboard />;
    }
  };

  const renderPublicPage = () => {
    switch (currentRoute) {
      case '/':
      case '/overview':
      case '/landing':
        return <LandingPage />;
      case '/login':
        return <LoginPage />;
      case '/register':
        return <RegisterPage />;
      case '/about':
        return <AboutPage />;
      case '/features':
        return <FeaturesPage />;
      case '/how-it-works':
        return <HowItWorksPage />;
      case '/contact':
        return <ContactPage />;
      default:
        return <LandingPage />;
    }
  };

  const isStudentRoute = currentRoute.startsWith('/student');
  const isAdminRoute = currentRoute.startsWith('/admin');
  const isAuthPage = currentRoute === '/login' || currentRoute === '/register';

  return (
    <div className="min-h-screen flex flex-col bg-bg text-text transition-colors duration-200">
      {/* Universal Demo Switcher Banner */}
      <DemoBanner />

      {isStudentRoute ? (
        <ProtectedRoute allowedRoles={['student']}>
          <StudentLayout activeRoute={currentRoute}>
            {renderStudentPage()}
          </StudentLayout>
        </ProtectedRoute>
      ) : isAdminRoute ? (
        <ProtectedRoute allowedRoles={['admin']}>
          <AdminLayout activeRoute={currentRoute}>
            {renderAdminPage()}
          </AdminLayout>
        </ProtectedRoute>
      ) : (
        <>
          {!isAuthPage && <Navbar />}
          <main className="flex-1">
            {renderPublicPage()}
          </main>
          {!isAuthPage && <Footer />}
        </>
      )}

      {/* Global Interactive Job Detail & Eligibility Modal */}
      {selectedJob && (
        <JobDetailModal
          job={selectedJob}
          onClose={() => setSelectedJob(null)}
        />
      )}

      {/* Real-Time Interactive Toasts */}
      <ToastContainer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
