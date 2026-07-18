import { useState } from 'react';
import Avatar from '../common/Avatar';
import { formatDistanceToNow } from 'date-fns';
import { FiHeart, FiMessageCircle, FiMoreVertical } from 'react-icons/fi';
import { likeApi } from '@/api/likeApi';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import api from '@/api/axiosInstance';
import Button from '../common/Button';

const TweetCard = ({ tweet }) => {
  const queryClient = useQueryClient();
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');

  const { data: commentsData, isLoading: commentsLoading } = useQuery({
    queryKey: ['tweetComments', tweet._id],
    queryFn: async () => {
      const res = await api.get(`/comments/getTweetComments/${tweet._id}`);
      return res.data.comments;
    },
    enabled: showComments
  });

  const toggleLikeMutation = useMutation({
    mutationFn: () => likeApi.toggleTweetLike(tweet._id),
    onSuccess: (data) => {
      queryClient.invalidateQueries(['tweets']);
      queryClient.invalidateQueries(['channelTweets']);
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to toggle like');
    },
  });

  const addCommentMutation = useMutation({
    mutationFn: () => api.post('/comments/createComment', { tweetId: tweet._id, content: commentText }),
    onSuccess: () => {
      setCommentText('');
      queryClient.invalidateQueries(['tweetComments', tweet._id]);
      toast.success('Reply added');
    },
    onError: () => {
      toast.error('Failed to add reply');
    }
  });

  const handleLike = () => {
    if (!tweet?._id) return;
    toggleLikeMutation.mutate();
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addCommentMutation.mutate();
  };

  return (
    <div className="bg-yt-dark-surface border border-gray-800 rounded-xl p-4 hover:bg-gray-800/50 transition-colors">
      <div className="flex gap-4">
        <Avatar src={tweet.owner?.avatar} size="md" />
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-medium text-yt-text-primary">{tweet.owner?.fullname}</h3>
                <span className="text-sm text-gray-500">@{tweet.owner?.username}</span>
                <span className="text-sm text-gray-500">•</span>
                <span className="text-sm text-gray-500">
                  {tweet.createdAt ? formatDistanceToNow(new Date(tweet.createdAt), { addSuffix: true }) : ''}
                </span>
              </div>
            </div>
            <button className="text-gray-400 hover:text-white p-2">
              <FiMoreVertical />
            </button>
          </div>
          
          <p className="text-yt-text-primary mt-2 whitespace-pre-wrap">{tweet.content}</p>

          <div className="flex items-center gap-6 mt-4 text-gray-400">
            <button 
              className="flex items-center gap-2 hover:text-blue-500 transition-colors group"
              onClick={() => setShowComments(!showComments)}
            >
              <div className="p-2 rounded-full group-hover:bg-blue-500/10">
                <FiMessageCircle />
              </div>
              <span className="text-sm">Reply</span>
            </button>
            <button 
              className={`flex items-center gap-2 hover:text-youtube-red transition-colors group ${tweet.isLiked ? 'text-youtube-red' : ''}`}
              onClick={handleLike}
              disabled={toggleLikeMutation.isPending}
            >
              <div className="p-2 rounded-full group-hover:bg-red-500/10">
                <FiHeart className={`${tweet.isLiked ? 'fill-current' : ''} ${toggleLikeMutation.isPending ? 'opacity-50' : ''}`} />
              </div>
              <span className="text-sm">{tweet.likesCount || 0}</span>
            </button>
          </div>

          {/* Comments Section */}
          {showComments && (
            <div className="mt-4 pt-4 border-t border-gray-800">
              <form onSubmit={handleAddComment} className="flex gap-3 mb-4">
                <input
                  type="text"
                  placeholder="Post your reply..."
                  className="flex-1 bg-gray-800/50 border border-gray-700 rounded-full px-4 py-2 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                />
                <Button 
                  type="submit" 
                  variant="primary" 
                  className="rounded-full px-6 py-2 text-sm"
                  disabled={!commentText.trim()}
                  isLoading={addCommentMutation.isPending}
                >
                  Reply
                </Button>
              </form>

              {commentsLoading ? (
                <div className="text-center py-4 text-sm text-gray-500">Loading replies...</div>
              ) : commentsData?.length > 0 ? (
                <div className="space-y-4">
                  {commentsData.map((comment) => (
                    <div key={comment._id} className="flex gap-3">
                      <Avatar src={comment.owner?.avatar} size="sm" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm text-white">{comment.owner?.fullname}</span>
                          <span className="text-xs text-gray-500">@{comment.owner?.username}</span>
                          <span className="text-xs text-gray-500">•</span>
                          <span className="text-xs text-gray-500">
                            {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                          </span>
                        </div>
                        <p className="text-sm text-gray-300 mt-1">{comment.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-4 text-sm text-gray-500">No replies yet. Be the first to reply!</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TweetCard;
