import axiosInstance from './axiosInstance';

export const subscriptionApi = {
  // Toggle subscription (subscribe/unsubscribe)
  toggleSubscription: (channelId) => 
    axiosInstance.post(`/subscriptions/c/${channelId}`),

  // Get channel subscribers
  getChannelSubscribers: (channelId) => 
    axiosInstance.get(`/subscriptions/c/${channelId}`),

  // Get user subscriptions (channels the user is subscribed to)
  getUserSubscriptions: (subscriberId) => 
    axiosInstance.get(`/subscriptions/u/${subscriberId}`),
};
