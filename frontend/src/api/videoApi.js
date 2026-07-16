import axiosInstance from './axiosInstance';

export const videoApi = {
  // Get all videos
  getAllVideos: (query = {}) => {
    const params = new URLSearchParams(query);
    return axiosInstance.get(`/videos?${params}`);
  },

  // Get video by ID
  getVideoById: (videoId) => axiosInstance.get(`/videos/${videoId}`),

  // Create video
  uploadVideo: (data) => {
    const formData = new FormData();
    formData.append('videoFile', data.videoFile);
    formData.append('thumbnail', data.thumbnail);
    formData.append('title', data.title);
    formData.append('description', data.description);
    
    return axiosInstance.post('/videos', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },

  // Update video
  updateVideo: (videoId, data) => axiosInstance.patch(`/videos/${videoId}`, data),

  // Delete video
  deleteVideo: (videoId) => axiosInstance.delete(`/videos/${videoId}`),

  // Increment view count
  incrementViews: (videoId) => axiosInstance.patch(`/videos/views/${videoId}`),

  // Get user videos (for channel/profile)
  getUserVideos: (userId) => axiosInstance.get(`/videos/user/${userId}`),

  // Search videos
  searchVideos: (query) => axiosInstance.get(`/videos/search?query=${query}`),
};
