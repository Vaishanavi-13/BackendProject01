import { Navigate, Route, Routes } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout';
import Loader from '../components/ui/Loader';

const LoginPage = lazy(() => import('../pages/LoginPage'));
const RegisterPage = lazy(() => import('../pages/RegisterPage'));
const HomePage = lazy(() => import('../pages/HomePage'));
const ProfilePage = lazy(() => import('../pages/ProfilePage'));
const UploadPage = lazy(() => import('../pages/UploadPage'));
const VideoPage = lazy(() => import('../pages/VideoPage'));
const TweetsPage = lazy(() => import('../pages/TweetsPage'));

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <Loader />;
  return user ? <Layout>{children}</Layout> : <Navigate to="/login" replace />;
};

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <Loader />;
  return user ? <Navigate to="/" replace /> : children;
};

const AppRoutes = () => (
  <Suspense fallback={<Loader />}>
    <Routes>
      <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />
      <Route path="/" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
      <Route path="/profile/:username" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
      <Route path="/upload" element={<ProtectedRoute><UploadPage /></ProtectedRoute>} />
      <Route path="/videos/:videoId" element={<ProtectedRoute><VideoPage /></ProtectedRoute>} />
      <Route path="/tweets" element={<ProtectedRoute><TweetsPage /></ProtectedRoute>} />
      <Route path="/trending" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
      <Route path="/history" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
      <Route path="/liked" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
      <Route path="/playlists" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </Suspense>
);

export default AppRoutes;
