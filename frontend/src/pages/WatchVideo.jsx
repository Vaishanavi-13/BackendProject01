import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '@/api/axiosInstance';
import Avatar from '@/components/common/Avatar';
import Button from '@/components/common/Button';
import Skeleton from '@/components/common/Skeleton';
import { FiThumbsUp, FiMessageSquare } from 'react-icons/fi';
import { formatDistanceToNow } from 'date-fns';

const fetchVideo = async (id) => {
  const { data } = await api.get(`/videos/getVideo/${id}`);
  return data.video;
};

const WatchVideo = () => {
  const { id } = useParams();

  const { data: video, isLoading, isError } = useQuery({
    queryKey: ['video', id],
    queryFn: () => fetchVideo(id),
  });

  if (isLoading) {
    return (
      <div className="flex flex-col xl:flex-row gap-6">
        <div className="w-full xl:w-2/3">
          <Skeleton className="w-full aspect-video rounded-xl mb-4" />
          <Skeleton className="h-6 w-3/4 mb-4" />
          <div className="flex gap-4 items-center">
            <Skeleton type="avatar" />
            <Skeleton className="h-4 w-40" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !video) {
    return <div className="text-red-500">Failed to load video.</div>;
  }

  return (
    <div className="flex flex-col xl:flex-row gap-6">
      {/* Main Video Section */}
      <div className="w-full xl:w-2/3 flex flex-col">
        <div className="w-full aspect-video bg-black rounded-xl overflow-hidden mb-4 relative">
          <video 
            src={video.videoFile} 
            poster={video.thumbnail}
            controls 
            autoPlay 
            className="w-full h-full object-contain"
          />
        </div>

        <h1 className="text-xl sm:text-2xl font-bold text-white mb-3">{video.title}</h1>
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
          <div className="flex items-center gap-4">
            <Avatar src={video.owner?.avatar} alt={video.owner?.username} size="lg" />
            <div>
              <h3 className="text-lg font-bold text-white">{video.owner?.fullname || video.owner?.username}</h3>
              <p className="text-sm text-gray-400">Subscriber count unavailable</p>
            </div>
            <Button variant="primary" className="ml-4 rounded-full font-bold">Subscribe</Button>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="secondary" className="rounded-l-full rounded-r-none border-r border-gray-600 flex gap-2">
              <FiThumbsUp size={18} /> Like
            </Button>
            <Button variant="secondary" className="rounded-l-none rounded-r-full">
              Dislike
            </Button>
          </div>
        </div>
        
        {/* Description Box */}
        <div className="bg-yt-dark-surface p-4 rounded-xl mt-2">
          <div className="text-sm font-bold text-white mb-2">
            {video.views} views • {formatDistanceToNow(new Date(video.createdAt), { addSuffix: true })}
          </div>
          <p className="text-sm text-white whitespace-pre-wrap">{video.description}</p>
        </div>

        {/* Comments Section */}
        <div className="mt-8">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <FiMessageSquare /> Comments
          </h2>
          <div className="text-gray-400 text-sm italic">
            Comments functionality is currently disabled due to server maintenance.
          </div>
        </div>
      </div>
      
      {/* Recommended Videos Sidebar */}
      <div className="w-full xl:w-1/3 flex flex-col gap-4">
        <h3 className="text-lg font-bold text-white mb-2">Recommended</h3>
        {/* We would fetch other videos here, using Skeleton for now */}
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex gap-3">
            <Skeleton type="thumbnail" className="w-40 h-24 rounded-lg flex-shrink-0" />
            <div className="flex flex-col gap-2 w-full">
              <Skeleton className="h-4 w-[90%]" />
              <Skeleton className="h-3 w-[60%]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WatchVideo;
