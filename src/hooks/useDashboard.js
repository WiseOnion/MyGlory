import { useState, useEffect } from 'react';
import { bookingService } from '../services/bookingService';

// Service functions for API calls
const messageService = {
  getByUser: (userId) => {
    return fetch(`http://localhost:5000/api/messages/user/${userId}`)
      .then(res => res.json());
  },
  getUnreadCount: (userId) => {
    return fetch(`http://localhost:5000/api/messages/unread/${userId}`)
      .then(res => res.json());
  }
};

const reviewService = {
  getRecent: (stylistId) => {
    return fetch(`http://localhost:5000/api/reviews/recent/${stylistId}`)
      .then(res => res.json());
  },
  getByStylist: (stylistId) => {
    return fetch(`http://localhost:5000/api/reviews/stylist/${stylistId}`)
      .then(res => res.json());
  }
};

export const useDashboard = (stylistId = 201) => {
  const [data, setData] = useState({
    stats: null,
    upcomingAppointments: [],
    messages: [],
    reviews: [],
    loading: true,
    error: null
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setData(prev => ({ ...prev, loading: true, error: null }));

        // Fetch all data in parallel
        const [bookingsRes, messagesRes, reviewsRes] = await Promise.all([
          bookingService.getAll(),
          messageService.getByUser(stylistId),
          reviewService.getRecent(stylistId)
        ]);

        const bookings = bookingsRes.success ? bookingsRes.data : [];
        const messages = messagesRes.success ? messagesRes.data : [];
        const reviews = reviewsRes.success ? reviewsRes.data : [];

        // Filter upcoming appointments (today and future)
        const today = new Date();
        const upcomingAppointments = bookings
          .filter(booking => new Date(booking.date) >= today)
          .sort((a, b) => new Date(a.date) - new Date(b.date))
          .slice(0, 3);

        // Calculate stats
        const monthlyRevenue = bookings
          .filter(booking => {
            const bookingDate = new Date(booking.date);
            const currentMonth = today.getMonth();
            const currentYear = today.getFullYear();
            return bookingDate.getMonth() === currentMonth && 
                   bookingDate.getFullYear() === currentYear;
          })
          .reduce((sum, booking) => sum + booking.price, 0);

        const avgRating = reviews.length > 0 
          ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length 
          : 0;

        const stats = {
          totalBookings: bookings.length,
          monthlyRevenue,
          avgRating: avgRating.toFixed(1),
          totalClients: [...new Set(bookings.map(b => b.clientId))].length,
          weekGrowth: 12 // Mock growth percentage
        };

        setData({
          stats,
          upcomingAppointments,
          messages: messages.filter(msg => msg.toId === stylistId).slice(0, 3),
          reviews: reviews.slice(0, 3),
          loading: false,
          error: null
        });

      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setData(prev => ({
          ...prev,
          loading: false,
          error: 'Failed to load dashboard data'
        }));
      }
    };

    fetchDashboardData();
  }, [stylistId]);

  return data;
};