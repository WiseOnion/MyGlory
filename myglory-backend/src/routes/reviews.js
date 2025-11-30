const express = require('express');
const router = express.Router();

// Mock data for reviews
let mockReviews = [
  {
    id: 1,
    clientId: 106,
    clientName: "Destiny L.",
    stylistId: 201,
    stylistName: "Jasmine Williams",
    rating: 5,
    comment: "Best braids I've ever had! So neat and they lasted 6 weeks. Will definitely be back!",
    service: "Knotless Braids",
    date: "2 days ago",
    timestamp: new Date(Date.now() - 172800000).toISOString()
  },
  {
    id: 2,
    clientId: 107,
    clientName: "Amber P.",
    stylistId: 201,
    stylistName: "Jasmine Williams",
    rating: 5,
    comment: "Professional, clean workspace, and my hair turned out exactly how I wanted. Highly recommend!",
    service: "Box Braids",
    date: "1 week ago",
    timestamp: new Date(Date.now() - 604800000).toISOString()
  },
  {
    id: 3,
    clientId: 108,
    clientName: "Samantha K.",
    stylistId: 201,
    stylistName: "Jasmine Williams",
    rating: 4,
    comment: "Good work overall, just took a bit longer than expected but worth it!",
    service: "Cornrows",
    date: "2 weeks ago",
    timestamp: new Date(Date.now() - 1209600000).toISOString()
  }
];

// Get all reviews for a stylist
router.get('/stylist/:stylistId', (req, res) => {
  const { stylistId } = req.params;
  const reviews = mockReviews.filter(review => review.stylistId === parseInt(stylistId));
  
  const avgRating = reviews.length > 0 
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length 
    : 0;
  
  res.json({ 
    success: true, 
    data: {
      reviews,
      averageRating: avgRating,
      totalReviews: reviews.length
    }
  });
});

// Get reviews by service type
router.get('/stylist/:stylistId/service/:service', (req, res) => {
  const { stylistId, service } = req.params;
  const reviews = mockReviews.filter(review => 
    review.stylistId === parseInt(stylistId) && 
    review.service.toLowerCase().includes(service.toLowerCase())
  );
  
  res.json({ success: true, data: reviews });
});

// Create a review
router.post('/', (req, res) => {
  const newReview = {
    id: mockReviews.length + 1,
    ...req.body,
    timestamp: new Date().toISOString(),
    date: "just now"
  };
  
  mockReviews.push(newReview);
  res.status(201).json({ success: true, data: newReview });
});

// Get recent reviews (for dashboard)
router.get('/recent/:stylistId', (req, res) => {
  const { stylistId } = req.params;
  const recentReviews = mockReviews
    .filter(review => review.stylistId === parseInt(stylistId))
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, 5);
    
  res.json({ success: true, data: recentReviews });
});

module.exports = router;