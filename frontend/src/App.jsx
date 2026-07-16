import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import ProtectedRoute from './components/layout/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import WatchVideo from './pages/WatchVideo';
import VideoUpload from './pages/VideoUpload';
import Tweets from './pages/Tweets';
import ChannelProfile from './pages/ChannelProfile';
import PlaceholderPage from './pages/PlaceholderPage';
import { useAuth } from './context/AuthContext';
import { FiLoader } from 'react-icons/fi';

const AppContent = () => {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-yt-dark-bg text-white">
        <FiLoader className="animate-spin text-youtube-red" size={48} />
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Main Layout Routes */}
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="/watch/:id" element={<WatchVideo />} />
        
        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/upload" element={<VideoUpload />} />
          <Route path="/tweets" element={<Tweets />} />
          <Route path="/c/:username" element={<ChannelProfile />} />
          
          <Route path="/dashboard" element={<PlaceholderPage title="Dashboard" description="Manage your videos and view channel analytics here." />} />
          <Route path="/settings" element={<PlaceholderPage title="Settings" description="Manage your account preferences." />} />
          <Route path="/history" element={<PlaceholderPage title="Watch History" description="View videos you've watched in the past." />} />
          <Route path="/liked-videos" element={<PlaceholderPage title="Liked Videos" description="Videos you have liked will appear here." />} />
          <Route path="/subscriptions" element={<PlaceholderPage title="Subscriptions" description="Channels you are subscribed to." />} />
          <Route path="/playlists" element={<PlaceholderPage title="Playlists" description="Manage your custom video playlists." />} />
        </Route>
      </Route>
      
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
