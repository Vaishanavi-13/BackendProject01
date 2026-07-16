import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '@/api/axiosInstance';
import Avatar from '@/components/common/Avatar';
import Button from '@/components/common/Button';
import Skeleton from '@/components/common/Skeleton';
import { FiUsers, FiVideo } from 'react-icons/fi';

const fetchChannelProfile = async (username) => {
  const { data } = await api.get(`/users/c/${username}`);
  return data.data;
};

const ChannelProfile = () => {
  const { username } = useParams();

  const { data: channel, isLoading, isError } = useQuery({
    queryKey: ['channel', username],
    queryFn: () => fetchChannelProfile(username),
  });

  if (isLoading) {
    return (
      <div className="w-full flex flex-col items-center">
        <Skeleton className="w-full h-48 md:h-64 rounded-xl mb-12" />
        <div className="w-full max-w-4xl px-4 flex flex-col md:flex-row items-center md:items-start gap-6 -mt-24 md:-mt-16">
          <Skeleton type="avatar" className="w-32 h-32 border-4 border-yt-dark-bg" />
          <div className="flex flex-col gap-3 flex-1 w-full md:mt-16">
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-4 w-40" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !channel) {
    return <div className="text-red-500 text-center py-20">Failed to load channel profile.</div>;
  }

  return (
    <div className="w-full">
      {/* Cover Image */}
      <div className="w-full h-48 md:h-64 bg-gray-800 rounded-xl overflow-hidden mb-6 relative">
        {channel.coverImage ? (
          <img src={channel.coverImage} alt="Cover" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-blue-900 to-purple-900" />
        )}
      </div>

      {/* Profile Info */}
      <div className="w-full max-w-5xl mx-auto px-4 flex flex-col md:flex-row items-center md:items-start gap-6">
        <Avatar 
          src={channel.avatar} 
          alt={channel.username} 
          className="w-32 h-32 md:w-40 md:h-40 border-4 border-yt-dark-bg -mt-20 md:-mt-12 z-10" 
        />
        
        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left gap-1">
          <h1 className="text-3xl font-bold text-white">{channel.fullname}</h1>
          <p className="text-gray-400 font-medium">@{channel.username}</p>
          
          <div className="flex items-center gap-4 mt-2 text-gray-400 text-sm">
            <span className="flex items-center gap-1"><FiUsers /> {channel.subscriberCount} subscribers</span>
            <span className="flex items-center gap-1"><FiVideo /> {channel.subscriptionCount} subscribed to</span>
          </div>

          <div className="mt-4 flex gap-3">
            <Button 
              variant={channel.isSubscribed ? 'secondary' : 'primary'} 
              className="rounded-full px-6 font-bold"
            >
              {channel.isSubscribed ? 'Subscribed' : 'Subscribe'}
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="w-full max-w-5xl mx-auto mt-8 border-b border-gray-800 flex overflow-x-auto">
        <button className="px-6 py-3 border-b-2 border-white text-white font-medium">Videos</button>
        <button className="px-6 py-3 border-b-2 border-transparent text-gray-400 hover:text-gray-300 font-medium">Playlists</button>
        <button className="px-6 py-3 border-b-2 border-transparent text-gray-400 hover:text-gray-300 font-medium">Tweets</button>
      </div>

      {/* Videos Section (Placeholder for now) */}
      <div className="w-full max-w-5xl mx-auto mt-6">
        <p className="text-gray-500 text-center py-12">Videos will be displayed here.</p>
      </div>
    </div>
  );
};

export default ChannelProfile;
