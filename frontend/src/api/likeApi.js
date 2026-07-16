import axiosInstance from './axiosInstance';

export const likeApi = {
  // Toggle like on video
  toggleVideoLike: (videoId) => 
    axiosInstance.post(`/likes/toggle/v/${videoId}`),

  // Toggle like on comment
  toggleCommentLike: (commentId) => 
    axiosInstance.post(`/likes/toggle/c/${commentId}`),

  // Toggle like on tweet
  toggleTweetLike: (tweetId) => 
    axiosInstance.post(`/likes/toggle/t/${tweetId}`),

  // Get videos liked by user
  getLikedVideos: () => axiosInstance.get('/likes/videos'),

  // Get comments liked by user
  getLikedComments: () => axiosInstance.get('/likes/comments'),

  // Get tweets liked by user
  getLikedTweets: () => axiosInstance.get('/likes/tweets'),
};
