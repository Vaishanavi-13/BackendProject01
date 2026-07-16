import axiosInstance from './axiosInstance';

export const tweetApi = {
  // Get all tweets for a user
  getUserTweets: (userId) => axiosInstance.get(`/tweets/user/${userId}`),

  // Create tweet
  createTweet: (content) => axiosInstance.post('/tweets', { content }),

  // Update tweet
  updateTweet: (tweetId, content) => axiosInstance.patch(`/tweets/${tweetId}`, { content }),

  // Delete tweet
  deleteTweet: (tweetId) => axiosInstance.delete(`/tweets/${tweetId}`),
};
