const express = require('express');
const router = express.Router();

// Mock data for development
let mockBookings = [
  {
    id: 1,
    clientId: 101,
    clientName: "Jessica M.",
    stylistId: 201,
    stylistName: "Jasmine Williams",
    service: "Knotless Braids",
    date: new Date().toISOString(),
    time: "14:00",
    duration: 4,
    price: 180,
    status: "confirmed",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
  },
  {
    id: 2,
    clientId: 102,
    clientName: "Tanya R.",
    stylistId: 201,
    stylistName: "Jasmine Williams",
    service: "Box Braids",
    date: new Date(Date.now() + 86400000).toISOString(),
    time: "10:00",
    duration: 3.5,
    price: 150,
    status: "confirmed",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop"
  }
];

// Get all bookings
router.get('/', (req, res) => {
  res.json({ success: true, data: mockBookings });
});

// Get bookings by stylist ID
router.get('/stylist/:stylistId', (req, res) => {
  const { stylistId } = req.params;
  const bookings = mockBookings.filter(booking => booking.stylistId === parseInt(stylistId));
  res.json({ success: true, data: bookings });
});

// Get booking by ID
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const booking = mockBookings.find(b => b.id === parseInt(id));
  
  if (!booking) {
    return res.status(404).json({ success: false, message: 'Booking not found' });
  }
  
  res.json({ success: true, data: booking });
});

// Create new booking
router.post('/', (req, res) => {
  const newBooking = {
    id: mockBookings.length + 1,
    ...req.body,
    status: 'pending'
  };
  
  mockBookings.push(newBooking);
  res.status(201).json({ success: true, data: newBooking });
});

// Update booking status
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { status, ...updates } = req.body;
  
  const bookingIndex = mockBookings.findIndex(b => b.id === parseInt(id));
  
  if (bookingIndex === -1) {
    return res.status(404).json({ success: false, message: 'Booking not found' });
  }
  
  mockBookings[bookingIndex] = {
    ...mockBookings[bookingIndex],
    ...updates,
    status: status || mockBookings[bookingIndex].status
  };
  
  res.json({ success: true, data: mockBookings[bookingIndex] });
});

// Cancel booking
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const bookingIndex = mockBookings.findIndex(b => b.id === parseInt(id));
  
  if (bookingIndex === -1) {
    return res.status(404).json({ success: false, message: 'Booking not found' });
  }
  
  mockBookings.splice(bookingIndex, 1);
  res.json({ success: true, message: 'Booking cancelled successfully' });
});

module.exports = router;