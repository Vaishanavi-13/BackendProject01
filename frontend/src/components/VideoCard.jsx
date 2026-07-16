import { Link } from 'react-router-dom';
import { FiEye, FiHeart } from 'react-icons/fi';
import { formatDistanceToNow } from 'date-fns';
import Avatar from './ui/Avatar';

const VideoCard = ({ video }) => {
  return (
    <Link to={`/videos/${video._id}`} className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-lg bg-gray-800 aspect-video mb-3">
        {/* Thumbnail */}
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Duration Badge */}
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 px-2 py-1 rounded text-xs text-white">
          {video.duration ? `${Math.floor(video.duration / 60)}:${String(video.duration % 60).padStart(2, '0')}` : 'LIVE'}
        </div>

        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
              <div className="w-0 h-0 border-l-6 border-l-transparent border-r-0 border-y-4 border-y-transparent ml-1" 
                   style={{borderLeft: '6px solid black', borderTop: '4px solid transparent', borderBottom: '4px solid transparent'}}>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="space-y-2">
        {/* Title */}
        <h3 className="font-semibold text-white group-hover:text-blue-400 line-clamp-2 transition">
          {video.title}
        </h3>

        {/* Channel Info */}
        <div className="flex items-start gap-3">
          <Avatar 
            src={video.owner?.avatar} 
            alt={video.owner?.fullname} 
            size="sm"
            className="flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-300 truncate hover:text-gray-100">
              {video.owner?.fullname}
            </p>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <div className="flex items-center gap-1">
                <FiEye size={14} />
                {video.views?.toLocaleString() || 0} views
              </div>
              <span>•</span>
              <span>{formatDistanceToNow(new Date(video.createdAt), { addSuffix: true })}</span>
            </div>
          </div>
        </div>

        {/* Description Preview */}
        {video.description && (
          <p className="text-xs text-gray-400 line-clamp-2">
            {video.description}
          </p>
        )}
      </div>
    </Link>
  );
};

export default VideoCard;
