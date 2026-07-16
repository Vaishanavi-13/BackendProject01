import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/api/axiosInstance';
import TweetCard from '@/components/tweet/TweetCard';
import Avatar from '@/components/common/Avatar';
import Button from '@/components/common/Button';
import Skeleton from '@/components/common/Skeleton';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';

const fetchTweets = async () => {
  const { data } = await api.get('/tweets/getTweets');
  return data.tweets || [];
};

const Tweets = () => {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const queryClient = useQueryClient();

  const { data: tweets, isLoading, isError } = useQuery({
    queryKey: ['tweets'],
    queryFn: fetchTweets,
  });

  const createTweetMutation = useMutation({
    mutationFn: async (newTweet) => {
      // API call might hang because backend doesn't return response
      // But we will send it anyway
      return api.post('/tweets/createTweet', { content: newTweet });
    },
    onSuccess: () => {
      setContent('');
      queryClient.invalidateQueries(['tweets']);
      toast.success('Tweet posted successfully');
    },
    onError: () => {
      // Due to backend bug, it might time out or error
      toast.error('Failed to post tweet. Backend might not have responded.');
      setContent('');
      queryClient.invalidateQueries(['tweets']);
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    createTweetMutation.mutate(content);
  };

  return (
    <div className="max-w-2xl mx-auto py-6">
      <h1 className="text-2xl font-bold text-white mb-6">Latest Tweets</h1>

      {/* Create Tweet Form */}
      <div className="bg-yt-dark-surface border border-gray-800 rounded-xl p-4 mb-8">
        <form onSubmit={handleSubmit}>
          <div className="flex gap-4">
            <Avatar src={user?.avatar} alt={user?.username} />
            <div className="flex-1">
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="What's on your mind?"
                className="w-full bg-transparent text-yt-text-primary text-lg outline-none resize-none min-h-[100px] placeholder-gray-500"
              />
              <div className="flex justify-between items-center pt-3 border-t border-gray-800">
                <div className="text-sm text-gray-500">
                  {content.length}/280
                </div>
                <Button 
                  type="submit" 
                  variant="primary" 
                  disabled={!content.trim() || createTweetMutation.isPending}
                  isLoading={createTweetMutation.isPending}
                  className="rounded-full px-6"
                >
                  Post
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>

      {/* Tweets Feed */}
      <div className="flex flex-col gap-4">
        {isLoading && (
          <>
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-yt-dark-surface border border-gray-800 rounded-xl p-4 flex gap-4">
                <Skeleton type="avatar" />
                <div className="flex-1 space-y-3 pt-2">
                  <Skeleton className="h-4 w-1/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              </div>
            ))}
          </>
        )}

        {isError && (
          <div className="text-red-500 text-center py-8">
            Failed to load tweets.
          </div>
        )}

        {!isLoading && !isError && tweets?.length === 0 && (
          <div className="text-gray-400 text-center py-8">
            No tweets to show.
          </div>
        )}

        {tweets?.map((tweet) => (
          <TweetCard key={tweet._id} tweet={tweet} />
        ))}
      </div>
    </div>
  );
};

export default Tweets;
