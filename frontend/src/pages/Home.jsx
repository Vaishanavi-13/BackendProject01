import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '@/api/axiosInstance';
import VideoCard from '@/components/video/VideoCard';
import Skeleton from '@/components/common/Skeleton';
import Button from '@/components/common/Button';
import { FiVideoOff } from 'react-icons/fi';

const fetchVideos = async ({ query, sortBy }) => {
  const { data } = await api.get('/videos/getVideos', {
    params: {
      ...(query ? { query } : {}),
      sortBy,
    },
  });
  return data.videos || [];
};

const Home = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = (searchParams.get('q') || searchParams.get('search') || '').trim();
  const [sortBy, setSortBy] = useState('recent');

  const { data: videos, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['videos', searchQuery, sortBy],
    queryFn: () => fetchVideos({ query: searchQuery, sortBy }),
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="flex flex-col gap-3">
            <Skeleton type="thumbnail" />
            <div className="flex gap-3">
              <Skeleton type="avatar" />
              <div className="flex flex-col gap-2 flex-1 pt-1">
                <Skeleton className="h-4 w-[90%]" />
                <Skeleton className="h-3 w-[60%]" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4 text-center">
        <p className="text-red-400">
          Error loading videos: {error.response?.data?.message || error.message}
        </p>
        <Button variant="secondary" onClick={() => refetch()}>
          Retry
        </Button>
      </div>
    );
  }

  if (!videos || videos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-gray-400">
        <FiVideoOff size={48} className="mb-4 text-gray-600" />
        <h2 className="text-xl font-medium text-white mb-2">
          {searchQuery ? `No videos found for "${searchQuery}"` : 'No videos available'}
        </h2>
        <p>{searchQuery ? 'Try a different search term.' : 'Upload a video to see it here.'}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        {searchQuery ? (
          <h1 className="text-xl font-semibold text-white">
            Search results for "{searchQuery}"
          </h1>
        ) : (
          <div />
        )}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSortBy('recent')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
              sortBy === 'recent' ? 'bg-white text-black' : 'bg-yt-dark-surface text-gray-300 hover:bg-gray-700'
            }`}
          >
            Latest
          </button>
          <button
            type="button"
            onClick={() => setSortBy('views')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
              sortBy === 'views' ? 'bg-white text-black' : 'bg-yt-dark-surface text-gray-300 hover:bg-gray-700'
            }`}
          >
            Most Viewed
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
        {videos.map((video) => (
          <VideoCard key={video._id} video={video} />
        ))}
      </div>
    </div>
  );
};

export default Home;
