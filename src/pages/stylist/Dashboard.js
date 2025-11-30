import React from 'react';
import { Calendar, DollarSign, Users, Star, Clock, Check, X, Loader2 } from 'lucide-react';
import { useDashboard } from '../../hooks/useDashboard';

const Dashboard = () => {
  const { stats, upcomingAppointments, messages, reviews, loading, error } = useDashboard(201);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
        <span className="ml-2 text-gray-600">Loading dashboard...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-600">Error loading dashboard: {error}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-2 text-sm text-red-500 hover:text-red-700"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">No data available</p>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) {
      return `Today, ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return `Tomorrow, ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    } else {
      return date.toLocaleDateString('en-US', { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit', 
        minute: '2-digit'
      });
    }
  };

  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'just now';
    if (diffInHours < 24) return `${diffInHours} hrs ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="w-5 h-5 text-purple-600" />
            <span className="text-xs text-green-600 font-medium">+{stats.weekGrowth}%</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{stats.totalBookings}</p>
          <p className="text-sm text-gray-600">Bookings This Month</p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">${stats.monthlyRevenue.toLocaleString()}</p>
          <p className="text-sm text-gray-600">Revenue This Month</p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <Star className="w-5 h-5 text-yellow-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{stats.avgRating}</p>
          <p className="text-sm text-gray-600">Average Rating</p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{stats.totalClients}</p>
          <p className="text-sm text-gray-600">Total Clients</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-6 text-white">
        <h3 className="text-lg font-bold mb-2">Welcome back, Jasmine!</h3>
        <p className="text-purple-100 mb-4">You have 3 appointments today and 2 pending requests</p>
        <div className="flex gap-3">
          <button className="bg-white text-purple-600 px-4 py-2 rounded-lg font-medium hover:bg-purple-50 transition-colors">
            View Calendar
          </button>
          <button className="bg-purple-700 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-800 transition-colors">
            Check Messages
          </button>
        </div>
      </div>

      {/* Upcoming Appointments */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Upcoming Appointments</h2>
          <button className="text-purple-600 text-sm font-medium">View All</button>
        </div>
        <div className="space-y-3">
          {upcomingAppointments.length > 0 ? upcomingAppointments.map((apt) => (
            <div key={apt.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <img src={apt.image || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"} alt={apt.clientName} className="w-12 h-12 rounded-full object-cover" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-gray-900">{apt.clientName}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    apt.status === 'confirmed'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {apt.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{apt.service}</p>
                <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {formatDate(apt.date)}
                  </span>
                  <span>•</span>
                  <span>{apt.duration} hrs</span>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900">${apt.price}</p>
                <div className="flex gap-2 mt-2">
                  <button className="text-green-600 hover:bg-green-50 p-1 rounded">
                    <Check className="w-4 h-4" />
                  </button>
                  <button className="text-red-600 hover:bg-red-50 p-1 rounded">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )) : (
            <p className="text-gray-600 text-center py-4">No upcoming appointments</p>
          )}
        </div>
      </div>

      {/* Messages & Reviews */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Recent Messages */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Messages</h2>
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">2 new</span>
          </div>
          <div className="space-y-3">
            {messages.map((msg) => (
              <div key={msg.id} className={`p-3 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors ${
                msg.unread ? 'bg-purple-50' : 'bg-gray-50'
              }`}>
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-gray-900">{msg.from}</h3>
                  <span className="text-xs text-gray-500">{msg.time}</span>
                </div>
                <p className="text-sm text-gray-600 truncate">{msg.message}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Reviews */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Recent Reviews</h2>
            <button className="text-purple-600 text-sm font-medium">View All</button>
          </div>
          <div className="space-y-4">
            {reviews && reviews.length > 0 ? reviews.map((review) => (
              <div key={review.id} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">{review.clientName}</h3>
                  <div className="flex items-center gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-gray-700 mb-2">{review.comment}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{review.service}</span>
                  <span>{review.date || formatTimeAgo(review.timestamp)}</span>
                </div>
              </div>
            )) : (
              <p className="text-gray-600 text-center py-4">No reviews yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;