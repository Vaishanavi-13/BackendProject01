import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { videoApi, subscriptionApi, likeApi } from '../api';
import { toast } from 'react-hot-toast';
import { FiThumbsUp, FiShare2, FiMoreVertical, FiPlay } from 'react-icons/fi';
import Button from '../components/ui/Button';
import Avatar from '../components/ui/Avatar';
import Loader from '../components/ui/Loader';
import CommentSection from '../components/CommentSection';
import { formatDistanceToNow } from 'date-fns';
import { useAuth } from '../context/AuthContext';

const VideoPage = () => {
  const { videoId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [likeCount, setLikeCount] = useState(0);

  const fetchVideo = async () => {
    try {
      setLoading(true);
      const data = await videoApi.getVideoById(videoId);
      setVideo(data);
      setLikeCount(data.likeCount || 0);
      // Check if user liked this video
      const likedVideos = await likeApi.getLikedVideos();
      setIsLiked(likedVideos.some(v => v._id === videoId));
      // Check if user subscribed to channel
      if (data.owner?._id) {
        const subscriptions = await subscriptionApi.getSubscriptions();
        setIsSubscribed(subscriptions.some(s => s.channel._id === data.owner._id));
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load video');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideo();
  }, [videoId]);

  const handleLike = async () => {
    try {
      await likeApi.toggleLikeVideo(videoId);
      setIsLiked(!isLiked);
      setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
    } catch (error) {
      toast.error('Failed to update like');
    }
  };

  const handleSubscribe = async () => {
    try {
      await subscriptionApi.toggleSubscription(video.owner._id);
      setIsSubscribed(!isSubscribed);
      toast.success(isSubscribed ? 'Unsubscribed' : 'Subscribed');
    } catch (error) {
      toast.error('Failed to update subscription');
    }
  };

  const handleDelete = async () => {
    if (user._id !== video.owner._id) {
      toast.error('You can only delete your own videos');
      return;
    }
    try {
      await videoApi.deleteVideo(videoId);
      toast.success('Video deleted');
      navigate('/');
    } catch (error) {
      toast.error('Failed to delete video');
    }
  };

  if (loading) return <Loader />;
  if (!video) return <div className="text-white text-center py-20">Video not found</div>;

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Video Player */}
        <div className="relative w-full bg-black rounded-lg overflow-hidden mb-6 aspect-video">
          <video
            src={video.videoFile}
            controls
            className="w-full h-full"
            onPlay={() => videoApi.incrementViews(videoId)}
          />
        </div>

        {/* Video Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-4">
            {/* Title */}
            <h1 className="text-3xl font-bold text-white">{video.title}</h1>

            {/* Video Meta */}
            <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-gray-400">
              <div className="flex items-center gap-4">
                <span>{video.views?.toLocaleString() || 0} views</span>
                <span>•</span>
                <span>{formatDistanceToNow(new Date(video.createdAt), { addSuffix: true })}</span>
              </div>
              {user._id === video.owner._id && (
                <div className="relative">
                  <button
                    onClick={() => setShowOptions(!showOptions)}
                    className="p-2 hover:bg-gray-800 rounded-full transition"
                  >
                    <FiMoreVertical size={20} />
                  </button>
                  {showOptions && (
                    <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-lg border border-gray-700 z-10">
                      <Link
                        to={`/videos/${videoId}/edit`}
                        className="block px-4 py-2 text-gray-300 hover:bg-gray-700 transition"
                      >
                        Edit Video
                      </Link>
                      <button
                        onClick={handleDelete}
                        className="w-full text-left px-4 py-2 text-red-400 hover:bg-gray-700 transition border-t border-gray-700"
                      >
                        Delete Video
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Channel Info & Subscribe */}
            <div className="flex items-center justify-between py-4 border-t border-b border-gray-700">
              <div className="flex items-center gap-4">
                <Avatar src={video.owner?.avatar} alt={video.owner?.fullname} size="md" />
                <div>
                  <p className="font-semibold text-white">{video.owner?.fullname}</p>
                  <Link
                    to={`/profile/${video.owner?.username}`}
                    className="text-sm text-gray-400 hover:text-gray-200"
                  >
                    @{video.owner?.username}
                  </Link>
                </div>
              </div>
              {user._id !== video.owner._id && (
                <Button
                  onClick={handleSubscribe}
                  variant={isSubscribed ? 'secondary' : 'primary'}
                >
                  {isSubscribed ? 'Subscribed' : 'Subscribe'}
                </Button>
              )}
            </div>

            {/* Description */}
            <div className="bg-gray-800 rounded-lg p-4">
              <p className="text-gray-300 whitespace-pre-wrap">{video.description}</p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleLike}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                  isLiked
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                <FiThumbsUp size={18} />
                <span>{likeCount}</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-gray-300 hover:bg-gray-700 rounded-lg transition">
                <FiShare2 size={18} />
                Share
              </button>
            </div>

            {/* Comments Section */}
            <CommentSection videoId={videoId} owner={video.owner} />
          </div>

          {/* Sidebar - Recommended Videos */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Recommended</h3>
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex gap-2 p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition cursor-pointer">
                  <img
                    src="https://via.placeholder.com/120x67"
                    alt="Recommended"
                    className="w-24 h-14 rounded object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white line-clamp-2">Recommended Video Title</p>
                    <p className="text-xs text-gray-400">Channel Name</p>
                    <p className="text-xs text-gray-400">1.2M views</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPage;
