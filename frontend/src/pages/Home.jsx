import { useQuery } from '@tanstack/react-query';
import api from '@/api/axiosInstance';
import VideoCard from '@/components/video/VideoCard';
import Skeleton from '@/components/common/Skeleton';
import { FiVideoOff } from 'react-icons/fi';

const fetchVideos = async () => {
  const { data } = await api.get('/videos/getVideos');
  return data.videos || [];
};

const Home = () => {
  const { data: videos, isLoading, isError, error } = useQuery({
    queryKey: ['videos'],
    queryFn: fetchVideos,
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
      <div className="flex flex-col items-center justify-center h-64 text-red-500">
        <p>Error loading videos: {error.message}</p>
      </div>
    );
  }

  if (!videos || videos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-gray-400">
        <FiVideoOff size={48} className="mb-4 text-gray-600" />
        <h2 className="text-xl font-medium text-white mb-2">No videos available</h2>
        <p>Upload a video to see it here.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
        {videos.map((video) => (
          <VideoCard key={video._id} video={video} />
        ))}
      </div>
    </div>
  );
};

export default Home;
