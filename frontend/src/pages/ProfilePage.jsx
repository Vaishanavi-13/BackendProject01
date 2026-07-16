import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { userApi, videoApi } from '../api';
import { toast } from 'react-hot-toast';
import Loader from '../components/ui/Loader';
import Avatar from '../components/ui/Avatar';
import Button from '../components/ui/Button';
import { FiShare2 } from 'react-icons/fi';

const ProfilePage = () => {
  const { username } = useParams();
  const [profile, setProfile] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const data = await userApi.getChannelProfile(username);
        setProfile(data);
        
        if (data._id) {
          const userVideos = await videoApi.getUserVideos(data._id);
          setVideos(userVideos || []);
        }
      } catch (error) {
        toast.error('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    if (username) fetchProfile();
  }, [username]);

  if (loading) return <Loader />;

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {profile && (
        <>
          {/* Cover Image */}
          <div className="relative h-48 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg mb-20">
            <img
              src={profile.coverImage}
              alt="Cover"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* Profile Section */}
          <div className="max-w-6xl mx-auto -mt-16 mb-8 flex flex-col md:flex-row gap-6 items-start md:items-end">
            <Avatar src={profile.avatar} alt={profile.fullname} size="xl" className="w-32 h-32 border-4 border-gray-900" />
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-white">{profile.fullname}</h1>
              <p className="text-gray-400">@{profile.username}</p>
              {profile.description && <p className="text-gray-300 mt-2">{profile.description}</p>}
            </div>
            <div className="flex gap-3">
              <Button variant="primary">Subscribe</Button>
              <Button variant="secondary"><FiShare2 size={18} /></Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 max-w-6xl mx-auto mb-8">
            <div className="bg-gray-800 rounded-lg p-4 text-center">
              <p className="text-gray-400 text-sm">Subscribers</p>
              <p className="text-2xl font-bold text-white">{profile.subscribersCount || 0}</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 text-center">
              <p className="text-gray-400 text-sm">Videos</p>
              <p className="text-2xl font-bold text-white">{videos.length}</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 text-center">
              <p className="text-gray-400 text-sm">Views</p>
              <p className="text-2xl font-bold text-white">{profile.totalViews || 0}</p>
            </div>
          </div>

          {/* Videos Grid */}
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-4">Videos</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {videos.map(video => (
                <div key={video._id} className="rounded-lg overflow-hidden bg-gray-800 hover:bg-gray-700 transition cursor-pointer">
                  <img src={video.thumbnail} alt={video.title} className="w-full aspect-video object-cover" />
                  <div className="p-3">
                    <p className="font-semibold text-white truncate">{video.title}</p>
                    <p className="text-sm text-gray-400">{video.views?.toLocaleString() || 0} views</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ProfilePage;
