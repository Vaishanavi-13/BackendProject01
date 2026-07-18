import { Link } from 'react-router-dom';
import Avatar from '../common/Avatar';
import { formatDistanceToNow } from 'date-fns';
import { motion } from 'framer-motion';

const VideoCard = ({ video }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col gap-3 group"
    >
      <Link to={`/watch/${video._id}`} className="relative w-full aspect-video rounded-xl overflow-hidden bg-gray-800">
        <img 
          src={video.thumbnail} 
          alt={video.title} 
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded-md font-medium">
          {Math.floor(video.duration / 60)}:{(Math.floor(video.duration % 60)).toString().padStart(2, '0')}
        </div>
      </Link>
      
      <div className="flex gap-3 px-1">
        <Link to={`/c/${video.owner?.username}`}>
          <Avatar src={video.owner?.avatar} alt={video.owner?.username} size="md" />
        </Link>
        <div className="flex flex-col overflow-hidden">
          <Link to={`/watch/${video._id}`} className="text-white font-semibold line-clamp-2 leading-tight group-hover:text-blue-400 transition-colors">
            {video.title}
          </Link>
          <Link to={`/c/${video.owner?.username}`} className="text-gray-400 text-sm mt-1 hover:text-white transition-colors">
            {video.owner?.fullname || video.owner?.username}
          </Link>
          <div className="text-gray-400 text-sm flex items-center gap-1">
            <span>{video.views || 0} views</span>
            <span className="text-[10px]">•</span>
            <span>{video.createdAt ? formatDistanceToNow(new Date(video.createdAt), { addSuffix: true }) : 'Unknown'}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default VideoCard;
