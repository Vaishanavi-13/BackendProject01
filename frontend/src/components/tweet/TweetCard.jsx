import { useState } from 'react';
import Avatar from '../common/Avatar';
import { formatDistanceToNow } from 'date-fns';
import { FiHeart, FiMessageCircle, FiMoreVertical } from 'react-icons/fi';

const TweetCard = ({ tweet }) => {
  return (
    <div className="bg-yt-dark-surface border border-gray-800 rounded-xl p-4 hover:bg-gray-800/50 transition-colors">
      <div className="flex gap-4">
        <Avatar src={tweet.owner?.avatar} alt={tweet.owner?.username} />
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-2">
              <span className="font-bold text-white">
                {tweet.owner?.fullname || tweet.owner?.username}
              </span>
              <span className="text-sm text-gray-500">@{tweet.owner?.username}</span>
              <span className="text-sm text-gray-500">•</span>
              <span className="text-sm text-gray-500">
                {formatDistanceToNow(new Date(tweet.createdAt), { addSuffix: true })}
              </span>
            </div>
            <button className="text-gray-500 hover:text-white p-1 rounded-full transition-colors">
              <FiMoreVertical />
            </button>
          </div>
          
          <div className="mt-2 text-yt-text-primary whitespace-pre-wrap">
            {tweet.content}
          </div>

          <div className="mt-4 flex items-center gap-6 text-gray-500">
            <button className="flex items-center gap-2 hover:text-blue-500 transition-colors group">
              <div className="p-2 rounded-full group-hover:bg-blue-500/10">
                <FiMessageCircle />
              </div>
              <span className="text-sm">Reply</span>
            </button>
            <button className="flex items-center gap-2 hover:text-youtube-red transition-colors group">
              <div className="p-2 rounded-full group-hover:bg-red-500/10">
                <FiHeart />
              </div>
              <span className="text-sm">Like</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TweetCard;
