import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/api/axiosInstance';
import VideoCard from '@/components/video/VideoCard';
import Avatar from '@/components/common/Avatar';
import Button from '@/components/common/Button';
import Skeleton from '@/components/common/Skeleton';
import toast from 'react-hot-toast';
import { FiClock, FiThumbsUp, FiUsers, FiFolder, FiPlus } from 'react-icons/fi';

export const WatchHistoryPage = () => {
  const { data: videos, isLoading, isError } = useQuery({
    queryKey: ['watchHistory'],
    queryFn: async () => {
      const { data } = await api.get('/users/get-Watch-History');
      return data?.data?.watchHistory || [];
    },
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => <Skeleton key={i} type="thumbnail" />)}
      </div>
    );
  }

  if (isError) return <p className="text-red-400">Failed to load watch history.</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <FiClock /> Watch History
      </h1>
      {videos.length === 0 ? (
        <p className="text-gray-400">You haven&apos;t watched any videos yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
          {videos.map((video) => <VideoCard key={video._id} video={video} />)}
        </div>
      )}
    </div>
  );
};

export const LikedVideosPage = () => {
  const { data: videos, isLoading, isError } = useQuery({
    queryKey: ['likedVideos'],
    queryFn: async () => {
      const { data } = await api.get('/likes/videos');
      return data?.videos || [];
    },
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => <Skeleton key={i} type="thumbnail" />)}
      </div>
    );
  }

  if (isError) return <p className="text-red-400">Failed to load liked videos.</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <FiThumbsUp /> Liked Videos
      </h1>
      {videos.length === 0 ? (
        <p className="text-gray-400">No liked videos yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
          {videos.map((video) => <VideoCard key={video._id} video={video} />)}
        </div>
      )}
    </div>
  );
};

export const SubscriptionsPage = () => {
  const { data: subscriptions, isLoading, isError } = useQuery({
    queryKey: ['subscriptions'],
    queryFn: async () => {
      const { data } = await api.get('/subscriptions/getSubscriptions');
      return data?.subscriptions || [];
    },
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-20" />)}
      </div>
    );
  }

  if (isError) return <p className="text-red-400">Failed to load subscriptions.</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <FiUsers /> Subscriptions
      </h1>
      {subscriptions.length === 0 ? (
        <p className="text-gray-400">You are not subscribed to any channels yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subscriptions.map((sub) => {
            const channel = sub.channel;
            if (!channel) return null;
            return (
              <Link
                key={sub._id}
                to={`/c/${channel.username}`}
                className="flex items-center gap-4 p-4 rounded-xl bg-yt-dark-surface border border-gray-800 hover:border-gray-600 transition"
              >
                <Avatar src={channel.avatar} alt={channel.username} size="lg" />
                <div className="min-w-0">
                  <h3 className="text-white font-semibold truncate">{channel.fullname || channel.username}</h3>
                  <p className="text-sm text-gray-400 truncate">@{channel.username}</p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};

export const PlaylistsPage = () => {
  const queryClient = useQueryClient();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const { data: playlists, isLoading, isError } = useQuery({
    queryKey: ['playlists'],
    queryFn: async () => {
      const { data } = await api.get('/playlists/getPlaylists');
      return data?.playlists || [];
    },
  });

  const createMutation = useMutation({
    mutationFn: () => api.post('/playlists/createPlaylist', { name: name.trim(), description: description.trim() || 'My playlist' }),
    onSuccess: () => {
      setName('');
      setDescription('');
      queryClient.invalidateQueries({ queryKey: ['playlists'] });
      toast.success('Playlist created');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to create playlist'),
  });

  const handleCreate = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    createMutation.mutate();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <FiFolder /> Playlists
      </h1>

      <form onSubmit={handleCreate} className="bg-yt-dark-surface border border-gray-800 rounded-xl p-4 mb-8 flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New playlist name"
          className="flex-1 bg-yt-dark-bg border border-gray-700 rounded-lg px-3 py-2 text-white outline-none focus:border-blue-500"
        />
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description (optional)"
          className="flex-1 bg-yt-dark-bg border border-gray-700 rounded-lg px-3 py-2 text-white outline-none focus:border-blue-500"
        />
        <Button type="submit" variant="primary" isLoading={createMutation.isPending} className="gap-2">
          <FiPlus /> Create
        </Button>
      </form>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => <Skeleton key={i} type="thumbnail" />)}
        </div>
      ) : isError ? (
        <p className="text-red-400">Failed to load playlists.</p>
      ) : playlists.length === 0 ? (
        <p className="text-gray-400">No playlists yet. Create one above!</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {playlists.map((playlist) => (
            <div key={playlist._id} className="bg-yt-dark-surface border border-gray-800 rounded-xl p-4">
              <h3 className="text-lg font-semibold text-white">{playlist.name}</h3>
              <p className="text-sm text-gray-400 mt-1">{playlist.description}</p>
              <p className="text-xs text-gray-500 mt-3">{playlist.videos?.length || 0} videos</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
