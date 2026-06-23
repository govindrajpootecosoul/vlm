import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import SplashPage from './pages/SplashPage';
import RoleSelectionPage from './pages/RoleSelectionPage';
import LoginPage from './pages/LoginPage';
import OtpPage from './pages/OtpPage';
import CreateProfilePage from './pages/CreateProfilePage';
import OnboardingPage from './pages/OnboardingPage';
import LearningPlanPage from './pages/LearningPlanPage';
import DashboardPage from './pages/DashboardPage';
import AskDoubtPage from './pages/AskDoubtPage';
import AiTutorPage from './pages/AiTutorPage';
import SessionHistoryPage from './pages/SessionHistoryPage';
import ParentAddChildPage from './pages/parent/ParentAddChildPage';
import ParentDashboardPage from './pages/parent/ParentDashboardPage';
import ParentLiveActivityPage from './pages/parent/ParentLiveActivityPage';
import ParentPerformancePage from './pages/parent/ParentPerformancePage';
import ParentDoubtHistoryPage from './pages/parent/ParentDoubtHistoryPage';

export default function App() {
  const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined;

  return (
    <BrowserRouter basename={basename}>
      <AppShell>
        <Routes>
          <Route path="/" element={<SplashPage />} />
          <Route path="/roles" element={<RoleSelectionPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/otp" element={<OtpPage />} />
          <Route path="/create-profile" element={<CreateProfilePage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/learning-plan" element={<LearningPlanPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/ask-doubt" element={<AskDoubtPage />} />
          <Route path="/ai-tutor" element={<AiTutorPage />} />
          <Route path="/session-history" element={<SessionHistoryPage />} />
          <Route path="/parent/add-child" element={<ParentAddChildPage />} />
          <Route path="/parent/dashboard" element={<ParentDashboardPage />} />
          <Route path="/parent/live-activity" element={<ParentLiveActivityPage />} />
          <Route path="/parent/performance" element={<ParentPerformancePage />} />
          <Route path="/parent/doubt-history" element={<ParentDoubtHistoryPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}
