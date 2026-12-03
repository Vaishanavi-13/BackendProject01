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
import {
  WatchHistoryPage,
  LikedVideosPage,
  SubscriptionsPage,
  PlaylistsPage,
} from './pages/LibraryPages';

const AppContent = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="search" element={<Home />} />
        <Route path="watch/:id" element={<WatchVideo />} />
        <Route path="c/:username" element={<ChannelProfile />} />

        <Route element={<ProtectedRoute />}>
          <Route path="upload" element={<VideoUpload />} />
          <Route path="tweets" element={<Tweets />} />
          <Route path="dashboard" element={<PlaceholderPage title="Dashboard" description="Manage your videos and view channel analytics here." />} />
          <Route path="settings" element={<PlaceholderPage title="Settings" description="Manage your account preferences." />} />
          <Route path="history" element={<WatchHistoryPage />} />
          <Route path="liked-videos" element={<LikedVideosPage />} />
          <Route path="subscriptions" element={<SubscriptionsPage />} />
          <Route path="playlists" element={<PlaylistsPage />} />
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
