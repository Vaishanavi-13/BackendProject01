import axiosInstance from './axiosInstance';

export const commentApi = {
  // Get comments on a video
  getVideoComments: (videoId) => axiosInstance.get(`/comments/${videoId}`),

  // Add comment to video
  addComment: (videoId, content) => axiosInstance.post(`/comments/${videoId}`, { content }),

  // Update comment
  updateComment: (commentId, content) => axiosInstance.patch(`/comments/${commentId}`, { content }),

  // Delete comment
  deleteComment: (commentId) => axiosInstance.delete(`/comments/${commentId}`),
};
