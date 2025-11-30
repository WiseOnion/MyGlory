import { api } from './api';

export const messageService = {
  // Get all messages for a user
  getUserMessages: (userId) => {
    return api.get(`/messages/user/${userId}`);
  },

  // Get conversation between two users
  getConversation: (user1, user2) => {
    return api.get(`/messages/conversation/${user1}/${user2}`);
  },

  // Send a message
  sendMessage: (messageData) => {
    return api.post('/messages', messageData);
  },

  // Mark message as read
  markAsRead: (messageId) => {
    return api.put(`/messages/${messageId}/read`);
  },

  // Get unread message count
  getUnreadCount: (userId) => {
    return api.get(`/messages/unread/${userId}`);
  }
};