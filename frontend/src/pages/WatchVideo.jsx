import { useState, useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/api/axiosInstance';
import { subscriptionApi } from '@/api/subscriptionApi';
import { likeApi } from '@/api/likeApi';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';
import Avatar from '@/components/common/Avatar';
import Button from '@/components/common/Button';
import Skeleton from '@/components/common/Skeleton';
import { FiThumbsUp, FiMessageSquare, FiAlertCircle } from 'react-icons/fi';
import { formatDistanceToNow } from 'date-fns';

const formatRelativeTime = (dateValue) => {
  if (!dateValue) return 'Recently';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return 'Recently';
  return formatDistanceToNow(date, { addSuffix: true });
};

const fetchVideo = async (id) => {
  const { data } = await api.get(`/videos/getVideo/${id}`);
  return data.video;
};

const fetchRecommendedVideos = async () => {
  const { data } = await api.get('/videos/getVideos', { params: { limit: 12 } });
  return data.videos || [];
};

const WatchVideo = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [commentText, setCommentText] = useState('');
  const [videoPlaybackError, setVideoPlaybackError] = useState(false);
  const viewedVideoIdRef = useRef(null);

  const { data: video, isLoading, isError, refetch } = useQuery({
    queryKey: ['video', id],
    queryFn: () => fetchVideo(id),
    enabled: Boolean(id),
  });

  const { data: recommendedVideos, isLoading: recommendedLoading } = useQuery({
    queryKey: ['videos', 'recommended'],
    queryFn: fetchRecommendedVideos,
  });

  useEffect(() => {
    setVideoPlaybackError(false);
  }, [id]);

  useEffect(() => {
    if (!id || !video || viewedVideoIdRef.current === id) return;
    viewedVideoIdRef.current = id;

    api.patch(`/videos/views/${id}`)
      .then((res) => {
        const updatedViews = res?.data?.video?.views;
        if (typeof updatedViews === 'number') {
          queryClient.setQueryData(['video', id], (old) =>
            old ? { ...old, views: updatedViews } : old
          );
        }
      })
      .catch(() => {
        // Non-fatal if view tracking fails
      });
  }, [id, video, queryClient]);

  const { data: comments } = useQuery({
    queryKey: ['comments', id],
    queryFn: async () => {
      const { data } = await api.get(`/comments/getComments/${id}`);
      return data.comments || [];
    },
    enabled: Boolean(id),
  });

  const addCommentMutation = useMutation({
    mutationFn: () => api.post('/comments/createComment', { videoId: id, content: commentText }),
    onSuccess: () => {
      setCommentText('');
      queryClient.invalidateQueries({ queryKey: ['comments', id] });
      toast.success('Comment added');
    },
    onError: (error) => toast.error(error.response?.data?.message || 'Failed to add comment'),
  });

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please sign in to comment');
      return;
    }
    if (!commentText.trim()) return;
    addCommentMutation.mutate();
  };

  const toggleSubscriptionMutation = useMutation({
    mutationFn: () => subscriptionApi.toggleSubscription(video?.owner?._id),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['video', id] });
      toast.success(res.data?.message || 'Subscription updated');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to toggle subscription');
    },
  });

  const toggleLikeMutation = useMutation({
    mutationFn: () => likeApi.toggleVideoLike(id),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['video', id] });
      toast.success(res.data?.message || 'Like updated');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to toggle like');
    },
  });

  const handleSubscribe = () => {
    if (!user) {
      toast.error('Please sign in to subscribe');
      return;
    }
    if (!video?.owner?._id) return;
    toggleSubscriptionMutation.mutate();
  };

  const handleLike = () => {
    if (!user) {
      toast.error('Please sign in to like videos');
      return;
    }
    if (!id) return;
    toggleLikeMutation.mutate();
  };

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
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <p className="text-red-500">Failed to load video.</p>
        <Button variant="secondary" onClick={() => refetch()}>Retry</Button>
      </div>
    );
  }

  const sidebarVideos = (recommendedVideos || []).filter((item) => item._id !== id);

  return (
    <div className="flex flex-col xl:flex-row gap-6">
      {/* Main Video Section */}
      <div className="w-full xl:w-2/3 flex flex-col">
        <div className="w-full aspect-video bg-black rounded-xl overflow-hidden mb-4 relative">
          {videoPlaybackError || !video.videoFile ? (
            <div className="w-full h-full flex flex-col items-center justify-center text-gray-300 gap-2 p-4 text-center">
              <FiAlertCircle size={32} className="text-red-400" />
              <p className="font-medium">Unable to play this video stream.</p>
              <p className="text-xs text-gray-400">The media file may be unavailable or in an unsupported format.</p>
            </div>
          ) : (
            <video
              key={video._id}
              src={video.videoFile}
              poster={video.thumbnail}
              controls
              playsInline
              preload="metadata"
              onError={() => setVideoPlaybackError(true)}
              className="w-full h-full object-contain"
            />
          )}
        </div>

        <h1 className="text-xl sm:text-2xl font-bold text-white mb-3">{video.title}</h1>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
          <div className="flex items-center gap-4">
            <Link to={`/c/${video.owner?.username || ''}`}>
              <Avatar src={video.owner?.avatar} alt={video.owner?.username} size="lg" />
            </Link>
            <div>
              <Link to={`/c/${video.owner?.username || ''}`} className="text-lg font-bold text-white hover:text-blue-400 transition-colors">
                {video.owner?.fullname || video.owner?.username}
              </Link>
              <p className="text-sm text-gray-400">
                {video.subscriberCount ?? 0} {(video.subscriberCount ?? 0) === 1 ? 'subscriber' : 'subscribers'}
              </p>
            </div>
            {user?._id !== video.owner?._id && (
              <Button
                variant={video.isSubscribed ? 'secondary' : 'primary'}
                className="ml-4 rounded-full font-bold"
                onClick={handleSubscribe}
                isLoading={toggleSubscriptionMutation.isPending}
              >
                {video.isSubscribed ? 'Subscribed' : 'Subscribe'}
              </Button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={video.isLiked ? 'primary' : 'secondary'}
              className="rounded-full flex gap-2 px-5"
              onClick={handleLike}
              isLoading={toggleLikeMutation.isPending}
            >
              <FiThumbsUp size={18} /> {video.likesCount ?? 0} {video.isLiked ? 'Liked' : 'Like'}
            </Button>
          </div>
        </div>

        {/* Description Box */}
        <div className="bg-yt-dark-surface p-4 rounded-xl mt-2">
          <div className="text-sm font-bold text-white mb-2">
            {video.views ?? 0} views • {formatRelativeTime(video.createdAt)}
          </div>
          <p className="text-sm text-white whitespace-pre-wrap">{video.description}</p>
        </div>

        {/* Comments Section */}
        <div className="mt-8">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <FiMessageSquare /> {comments?.length || 0} Comments
          </h2>

          <form onSubmit={handleAddComment} className="flex gap-4 mb-8">
            <Avatar src={user?.avatar} alt={user?.username} size="md" />
            <div className="flex-1 flex flex-col items-end gap-2">
              <input
                type="text"
                placeholder={user ? 'Add a comment...' : 'Sign in to add a comment...'}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="w-full bg-transparent border-b border-gray-600 pb-1 text-white focus:outline-none focus:border-white transition"
              />
              {commentText && (
                <div className="flex gap-2 mt-2">
                  <Button type="button" variant="secondary" onClick={() => setCommentText('')}>Cancel</Button>
                  <Button type="submit" variant="primary" isLoading={addCommentMutation.isPending}>Comment</Button>
                </div>
              )}
            </div>
          </form>

          <div className="flex flex-col gap-6">
            {comments?.map((comment) => (
              <div key={comment._id} className="flex gap-4">
                <Avatar src={comment.owner?.avatar} alt={comment.owner?.username} size="md" />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-white text-sm">{comment.owner?.fullname || comment.owner?.username}</span>
                    <span className="text-xs text-gray-400">{formatRelativeTime(comment.createdAt)}</span>
                  </div>
                  <p className="text-sm text-gray-200">{comment.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recommended Videos Sidebar */}
      <div className="w-full xl:w-1/3 flex flex-col gap-4">
        <h3 className="text-lg font-bold text-white mb-2">Recommended</h3>
        {recommendedLoading ? (
          [...Array(5)].map((_, i) => (
            <div key={i} className="flex gap-3">
              <Skeleton type="thumbnail" className="w-40 h-24 rounded-lg flex-shrink-0" />
              <div className="flex flex-col gap-2 w-full">
                <Skeleton className="h-4 w-[90%]" />
                <Skeleton className="h-3 w-[60%]" />
              </div>
            </div>
          ))
        ) : sidebarVideos.length === 0 ? (
          <p className="text-sm text-gray-400">No other videos available yet.</p>
        ) : (
          sidebarVideos.map((item) => (
            <Link
              key={item._id}
              to={`/watch/${item._id}`}
              className="flex gap-3 group rounded-lg p-1 hover:bg-yt-dark-surface/60 transition-colors"
            >
              <div className="w-40 h-24 rounded-lg overflow-hidden bg-gray-800 flex-shrink-0">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
              </div>
              <div className="flex flex-col gap-1 min-w-0">
                <h4 className="text-sm font-semibold text-white line-clamp-2 group-hover:text-blue-400 transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs text-gray-400 truncate">
                  {item.owner?.fullname || item.owner?.username}
                </p>
                <p className="text-xs text-gray-400">
                  {item.views ?? 0} views • {formatRelativeTime(item.createdAt)}
                </p>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
};

export default WatchVideo;
