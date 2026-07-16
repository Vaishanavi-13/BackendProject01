import axiosInstance from './axiosInstance';

export const userApi = {
  // Authentication
  register: (data) => axiosInstance.post('/users/register', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),

  login: (data) => axiosInstance.post('/users/login', data),

  logout: () => axiosInstance.post('/users/logout'),

  refreshToken: () => axiosInstance.post('/users/refreshToken'),

  getCurrentUser: () => axiosInstance.get('/users/current-user'),

  // Profile
  updateProfile: (data) => axiosInstance.patch('/users/account', data),

  changePassword: (data) => axiosInstance.put('/users/change-Password', data),

  updateAvatar: (file) => {
    const formData = new FormData();
    formData.append('avatar', file);
    return axiosInstance.patch('/users/avatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },

  updateCoverImage: (file) => {
    const formData = new FormData();
    formData.append('coverImage', file);
    return axiosInstance.patch('/users/coverImage', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },

  // Channel Profile
  getChannelProfile: (username) => axiosInstance.get(`/users/c/${username}`),

  // Watch History
  getWatchHistory: () => axiosInstance.get('/users/get-Watch-History'),
};
