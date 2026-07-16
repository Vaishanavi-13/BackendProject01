import axiosInstance from './axiosInstance';

export const playlistApi = {
  // Get user playlists
  getUserPlaylists: (userId) => axiosInstance.get(`/playlists/user/${userId}`),

  // Get playlist by ID
  getPlaylistById: (playlistId) => axiosInstance.get(`/playlists/${playlistId}`),

  // Create playlist
  createPlaylist: (name, description) => 
    axiosInstance.post('/playlists', { name, description }),

  // Update playlist
  updatePlaylist: (playlistId, data) => 
    axiosInstance.patch(`/playlists/${playlistId}`, data),

  // Delete playlist
  deletePlaylist: (playlistId) => axiosInstance.delete(`/playlists/${playlistId}`),

  // Add video to playlist
  addVideoToPlaylist: (playlistId, videoId) => 
    axiosInstance.patch(`/playlists/add/${playlistId}/${videoId}`),

  // Remove video from playlist
  removeVideoFromPlaylist: (playlistId, videoId) => 
    axiosInstance.patch(`/playlists/remove/${playlistId}/${videoId}`),

  // Toggle video in playlist
  togglePlaylistVideo: (videoId, playlistId) => 
    axiosInstance.post(`/playlists/toggle/${videoId}/${playlistId}`),
};
