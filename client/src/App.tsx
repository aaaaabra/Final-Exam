import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import PageShell from './components/PageShell';
import HomePage from './pages/Home';
import PlaybookPage from './pages/Playbook';
import LockerRoomPage from './pages/LockerRoom';
import AnalyticsPage from './pages/Analytics';

const ProtectedRoute = ({ children }: { children: React.ReactElement }) => {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="page">
        <p>Loading profile...</p>
      </div>
    );
  }
  if (!user) {
    return <Navigate to="/" replace />;
  }
  return children;
};

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route
      path="/playbook"
      element={
        <ProtectedRoute>
          <PlaybookPage />
        </ProtectedRoute>
      }
    />
    <Route
      path="/analytics"
      element={
        <ProtectedRoute>
          <AnalyticsPage />
        </ProtectedRoute>
      }
    />
    <Route
      path="/locker-room"
      element={
        <ProtectedRoute>
          <LockerRoomPage />
        </ProtectedRoute>
      }
    />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <PageShell>
          <AppRoutes />
        </PageShell>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;


