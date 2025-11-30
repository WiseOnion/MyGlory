const express = require('express');
const router = express.Router();

// Mock data for messages
let mockMessages = [
  {
    id: 1,
    from: "Maria S.",
    fromId: 103,
    to: "Jasmine Williams",
    toId: 201,
    message: "Hi! Do you have any availability this week for knotless braids?",
    time: "10 min ago",
    timestamp: new Date().toISOString(),
    unread: true,
    type: "client_to_stylist"
  },
  {
    id: 2,
    from: "Jasmine Williams",
    fromId: 201,
    to: "Keisha J.",
    toId: 104,
    message: "Thank you so much! My hair looks amazing 💜",
    time: "2 hrs ago",
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    unread: false,
    type: "stylist_to_client"
  },
  {
    id: 3,
    from: "Ashley B.",
    fromId: 105,
    to: "Jasmine Williams",
    toId: 201,
    message: "Can I reschedule my appointment to Friday?",
    time: "5 hrs ago",
    timestamp: new Date(Date.now() - 18000000).toISOString(),
    unread: true,
    type: "client_to_stylist"
  }
];

// Get all messages for a user
router.get('/user/:userId', (req, res) => {
  const { userId } = req.params;
  const messages = mockMessages.filter(msg => 
    msg.fromId === parseInt(userId) || msg.toId === parseInt(userId)
  );
  res.json({ success: true, data: messages });
});

// Get conversation between two users
router.get('/conversation/:user1/:user2', (req, res) => {
  const { user1, user2 } = req.params;
  const conversation = mockMessages.filter(msg => 
    (msg.fromId === parseInt(user1) && msg.toId === parseInt(user2)) ||
    (msg.fromId === parseInt(user2) && msg.toId === parseInt(user1))
  );
  res.json({ success: true, data: conversation });
});

// Send a message
router.post('/', (req, res) => {
  const newMessage = {
    id: mockMessages.length + 1,
    ...req.body,
    timestamp: new Date().toISOString(),
    time: "just now",
    unread: true
  };
  
  mockMessages.push(newMessage);
  res.status(201).json({ success: true, data: newMessage });
});

// Mark message as read
router.put('/:id/read', (req, res) => {
  const { id } = req.params;
  const messageIndex = mockMessages.findIndex(m => m.id === parseInt(id));
  
  if (messageIndex === -1) {
    return res.status(404).json({ success: false, message: 'Message not found' });
  }
  
  mockMessages[messageIndex].unread = false;
  res.json({ success: true, data: mockMessages[messageIndex] });
});

// Get unread message count
router.get('/unread/:userId', (req, res) => {
  const { userId } = req.params;
  const unreadCount = mockMessages.filter(msg => 
    msg.toId === parseInt(userId) && msg.unread
  ).length;
  
  res.json({ success: true, data: { unreadCount } });
});

module.exports = router;