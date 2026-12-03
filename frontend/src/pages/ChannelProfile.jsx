import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/api/axiosInstance';
import { subscriptionApi } from '@/api/subscriptionApi';
import toast from 'react-hot-toast';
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

  const [activeTab, setActiveTab] = useState('Videos');

  const { data: videos } = useQuery({
    queryKey: ['userVideos', channel?._id],
    queryFn: async () => {
      const { data } = await api.get(`/videos/user/${channel._id}`);
      return data.videos;
    },
    enabled: !!channel?._id && activeTab === 'Videos'
  });

  const { data: playlists } = useQuery({
    queryKey: ['userPlaylists', channel?._id],
    queryFn: async () => {
      const { data } = await api.get(`/playlists/user/${channel._id}`);
      return data.playlists;
    },
    enabled: !!channel?._id && activeTab === 'Playlists'
  });

  const { data: tweets } = useQuery({
    queryKey: ['userTweets', channel?._id],
    queryFn: async () => {
      const { data } = await api.get(`/tweets/user/${channel._id}`);
      return data.tweets;
    },
    enabled: !!channel?._id && activeTab === 'Tweets'
  });

  const queryClient = useQueryClient();

  const toggleSubscriptionMutation = useMutation({
    mutationFn: () => subscriptionApi.toggleSubscription(channel?._id),
    onSuccess: () => {
      queryClient.invalidateQueries(['channel', username]);
      toast.success(channel?.isSubscribed ? 'Unsubscribed' : 'Subscribed');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to toggle subscription');
    },
  });

  const handleSubscribe = () => {
    if (!channel?._id) return;
    toggleSubscriptionMutation.mutate();
  };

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
              onClick={handleSubscribe}
              isLoading={toggleSubscriptionMutation.isPending}
            >
              {channel.isSubscribed ? 'Subscribed' : 'Subscribe'}
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="w-full max-w-5xl mx-auto mt-8 border-b border-gray-800 flex overflow-x-auto">
        {['Videos', 'Playlists', 'Tweets'].map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 border-b-2 font-medium transition ${
              activeTab === tab 
                ? 'border-white text-white' 
                : 'border-transparent text-gray-400 hover:text-gray-300'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content Section */}
      <div className="w-full max-w-5xl mx-auto mt-6 mb-20">
        {activeTab === 'Videos' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {videos?.length > 0 ? (
              videos.map(video => (
                <Link key={video._id} to={`/watch/${video._id}`} className="flex flex-col gap-2 cursor-pointer group">
                  <div className="w-full aspect-video rounded-xl overflow-hidden bg-gray-800">
                    <img src={video.thumbnail} alt={video.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                  </div>
                  <h3 className="text-white font-semibold line-clamp-2 group-hover:text-blue-400 transition-colors">{video.title}</h3>
                  <p className="text-gray-400 text-sm">{video.views || 0} views</p>
                </Link>
              ))
            ) : (
              <p className="text-gray-500 text-center py-12 col-span-full">No videos found.</p>
            )}
          </div>
        )}

        {activeTab === 'Playlists' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {playlists?.length > 0 ? (
              playlists.map(playlist => (
                <div key={playlist._id} className="flex flex-col gap-2 cursor-pointer group">
                  <div className="w-full aspect-video rounded-xl overflow-hidden bg-gray-800 flex items-center justify-center">
                    <span className="text-white font-bold">{playlist.videos?.length || 0} Videos</span>
                  </div>
                  <h3 className="text-white font-semibold line-clamp-2">{playlist.name}</h3>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-12 col-span-full">No playlists found.</p>
            )}
          </div>
        )}

        {activeTab === 'Tweets' && (
          <div className="flex flex-col gap-4">
            {tweets?.length > 0 ? (
              tweets.map(tweet => (
                <div key={tweet._id} className="bg-gray-900 p-4 rounded-xl">
                  <div className="flex items-center gap-3 mb-3">
                    <Avatar src={channel.avatar} alt={channel.username} size="sm" />
                    <div>
                      <h4 className="text-white font-bold">{channel.fullname}</h4>
                      <p className="text-gray-400 text-xs">@{channel.username}</p>
                    </div>
                  </div>
                  <p className="text-white">{tweet.content}</p>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-12">No tweets found.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChannelProfile;
