import React, { useState, useEffect } from 'react';
import { Search, MapPin, Star, Bell, User, Menu, Calendar, Heart, Clock, TrendingUp, Sparkles, ChevronRight, Plus, Settings, X, MessageCircle } from 'lucide-react';

const HomePage = () => {
  const [user, setUser] = useState(null);
  const [expandedBooking, setExpandedBooking] = useState(null);
  const [location, setLocation] = useState('Fayettiville, NC');
  const [upcomingAppointments, setUpcomingAppointments] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [showMenu, setShowMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedView, setSelectedView] = useState('home'); // home, appointments, favorites, settings

  useEffect(() => {
    // Get user data from localStorage or set default
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      setUser({ firstName: 'Wisdom', email: 'sarah@example.com' });
    }

    // Test backend connection
    fetch('http://localhost:5000/api/health')
      .then(response => response.json())
      .then(data => {
        console.log('Backend connection successful:', data);
      })
      .catch(error => {
        console.error('Backend connection failed:', error);
      });

    // Mock data
    setUpcomingAppointments([
      {
        id: 1,
        stylist: "Jasmine Williams",
        service: "Knotless Braids",
        date: "Dec 1, 2024",
        time: "2:00 PM",
        status: "confirmed",
        image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&h=100&fit=crop"
      }
    ]);

    setRecentlyViewed([
      {
        id: 1,
        name: "Jasmine Williams",
        specialty: "Braids & Protective Styles",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop"
      },
      {
        id: 2,
        name: "Destiny Cole",
        specialty: "Natural Hair & Silk Press",
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop"
      }
    ]);

    setFavorites([
      {
        id: 3,
        name: "Alicia Thompson",
        specialty: "Locs & Twists",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
      }
    ]);
  }, []);

  const stylists = [
    {
      id: 1,
      name: "Jasmine Williams",
      specialty: "Braids & Protective Styles",
      rating: 4.9,
      reviews: 127,
      price: "$$",
      distance: "2.3 miles",
      image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop",
      portfolio: [
        "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=300&h=300&fit=crop",
        "https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=300&h=300&fit=crop",
        "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=300&h=300&fit=crop"
      ],
      available: ["Today 2pm", "Tomorrow 10am", "Sat 1pm"],
      bio: "Specializing in knotless braids, box braids, and cornrows. 8+ years experience.",
      services: [
        { name: "Knotless Braids", price: 180, duration: "4-5 hrs" },
        { name: "Box Braids", price: 150, duration: "3-4 hrs" },
        { name: "Cornrows", price: 85, duration: "2 hrs" }
      ]
    },
    {
      id: 2,
      name: "Destiny Cole",
      specialty: "Natural Hair & Silk Press",
      rating: 5.0,
      reviews: 89,
      price: "$$$",
      distance: "3.1 miles",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
      portfolio: [
        "https://images.unsplash.com/photo-1522337094846-8a818192de1f?w=300&h=300&fit=crop",
        "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=300&h=300&fit=crop",
        "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=300&h=300&fit=crop"
      ],
      available: ["Today 4pm", "Mon 11am", "Tue 9am"],
      bio: "Licensed cosmetologist. Silk press specialist with heat damage prevention focus.",
      services: [
        { name: "Silk Press", price: 95, duration: "2 hrs" },
        { name: "Deep Condition Treatment", price: 45, duration: "1 hr" },
        { name: "Trim & Style", price: 65, duration: "1.5 hrs" }
      ]
    },
    {
      id: 3,
      name: "Alicia Thompson",
      specialty: "Locs & Twists",
      rating: 4.8,
      reviews: 156,
      price: "$$",
      distance: "1.8 miles",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
      portfolio: [
        "https://images.unsplash.com/photo-1595475884562-073c30d45670?w=300&h=300&fit=crop",
        "https://images.unsplash.com/photo-1503185912284-5271ff81b9a8?w=300&h=300&fit=crop",
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=300&h=300&fit=crop"
      ],
      available: ["Fri 12pm", "Sat 3pm", "Sun 10am"],
      bio: "Loc maintenance, retwists, and starter locs. Gentle hands, healthy hair.",
      services: [
        { name: "Loc Retwist", price: 75, duration: "2 hrs" },
        { name: "Starter Locs", price: 200, duration: "5 hrs" },
        { name: "Two Strand Twists", price: 90, duration: "2.5 hrs" }
      ]
    }
  ];

  const notifications = [
    { id: 1, text: "Your appointment with Jasmine Williams is confirmed for tomorrow at 2:00 PM", time: "5m ago", unread: true },
    { id: 2, text: "Destiny Cole has a cancellation available today at 4:00 PM", time: "1h ago", unread: true },
    { id: 3, text: "Don't forget to leave a review for your recent appointment!", time: "2d ago", unread: false }
  ];

  const handleSearch = () => {
    alert('Search functionality - This would navigate to the search page with filters and results');
    console.log('Searching with location:', location);
  };

  const handleBookAppointment = (stylistId) => {
    setExpandedBooking(expandedBooking === stylistId ? null : stylistId);
  };

  const handleViewAllAppointments = () => {
    setSelectedView('appointments');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewFavorites = () => {
    setSelectedView('favorites');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewSettings = () => {
    setSelectedView('settings');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleFavorite = (stylistId) => {
    const isFavorite = favorites.some(fav => fav.id === stylistId);
    if (isFavorite) {
      setFavorites(favorites.filter(fav => fav.id !== stylistId));
      alert('Removed from favorites');
    } else {
      const stylist = stylists.find(s => s.id === stylistId);
      if (stylist) {
        setFavorites([...favorites, {
          id: stylist.id,
          name: stylist.name,
          specialty: stylist.specialty,
          rating: stylist.rating,
          image: stylist.image
        }]);
        alert('Added to favorites!');
      }
    }
  };

  // Simple Booking Modal Component
  const BookingModal = ({ stylist, onClose }) => {
    const [selectedService, setSelectedService] = useState(null);
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedTime, setSelectedTime] = useState(null);

    const handleConfirmBooking = () => {
      if (selectedService && selectedDate && selectedTime) {
        alert(`Booking confirmed!\n\nStylist: ${stylist.name}\nService: ${selectedService.name}\nDate: ${selectedDate}\nTime: ${selectedTime}\nPrice: $${selectedService.price}`);
        onClose();
      } else {
        alert('Please select a service, date, and time');
      }
    };

    return (
      <div className="p-6 bg-gray-50">
        <h3 className="font-bold text-lg text-gray-900 mb-4">Book with {stylist.name}</h3>
        
        {/* Services */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Select Service</label>
          <div className="space-y-2">
            {stylist.services.map((service, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedService(service)}
                className={`w-full p-3 rounded-lg border-2 text-left transition-all ${
                  selectedService?.name === service.name
                    ? 'border-purple-600 bg-purple-50'
                    : 'border-gray-200 bg-white hover:border-purple-300'
                }`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-gray-900">{service.name}</p>
                    <p className="text-sm text-gray-600">{service.duration}</p>
                  </div>
                  <p className="font-bold text-purple-600">${service.price}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Available Times */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Select Date & Time</label>
          <div className="grid grid-cols-3 gap-2">
            {stylist.available.map((slot, idx) => (
              <button
                key={idx}
                onClick={() => {
                  const [date, time] = slot.includes('Today') || slot.includes('Tomorrow') 
                    ? [slot.split(' ')[0], slot.split(' ')[1]] 
                    : [slot.split(' ')[0] + ' ' + slot.split(' ')[1], slot.split(' ')[2]];
                  setSelectedDate(date);
                  setSelectedTime(time);
                }}
                className={`p-2 rounded-lg border-2 text-sm font-medium transition-all ${
                  selectedDate && selectedTime && slot.includes(selectedDate) && slot.includes(selectedTime)
                    ? 'border-purple-600 bg-purple-50 text-purple-600'
                    : 'border-gray-200 bg-white hover:border-purple-300'
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleConfirmBooking}
            className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
          >
            Confirm Booking
          </button>
          <button
            onClick={onClose}
            className="px-6 border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-all"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  };

  // Stylist Card Component
  const StylistCardComponent = ({ stylist }) => {
    const isExpanded = expandedBooking === stylist.id;
    const isFavorite = favorites.some(fav => fav.id === stylist.id);
    
    return (
      <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all overflow-hidden border border-gray-100">
        <div className="flex gap-4 p-4">
          <img
            src={stylist.image}
            alt={stylist.name}
            className="w-24 h-24 rounded-lg object-cover cursor-pointer"
            onClick={() => alert(`View full profile for ${stylist.name}`)}
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="font-semibold text-lg text-gray-900 truncate cursor-pointer hover:text-purple-600" onClick={() => alert(`View full profile for ${stylist.name}`)}>
                  {stylist.name}
                </h3>
                <p className="text-sm text-gray-600 mb-2">{stylist.specialty}</p>
              </div>
              <button
                onClick={() => handleToggleFavorite(stylist.id)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
              </button>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">{stylist.rating}</span>
                <span className="text-gray-500">({stylist.reviews})</span>
              </div>
              <span className="text-gray-400">•</span>
              <span className="text-gray-600">{stylist.price}</span>
              <span className="text-gray-400">•</span>
              <div className="flex items-center gap-1 text-gray-600">
                <MapPin className="w-3 h-3" />
                <span>{stylist.distance}</span>
              </div>
            </div>
            <div className="mt-2 flex gap-2">
              {stylist.available.slice(0, 2).map((slot, i) => (
                <span key={i} className="text-xs bg-purple-50 text-purple-700 px-2 py-1 rounded-full">
                  {slot}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="flex gap-1 px-4 pb-4">
          {stylist.portfolio.slice(0, 3).map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`Work ${i+1}`}
              className="w-1/3 h-20 object-cover rounded cursor-pointer hover:opacity-75 transition-opacity"
              onClick={() => alert('View portfolio gallery')}
            />
          ))}
        </div>
        <div className="px-4 pb-4">
          <button
            onClick={() => handleBookAppointment(stylist.id)}
            className={`w-full py-2 px-4 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
              isExpanded
                ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg transform hover:scale-105'
            }`}
          >
            <Calendar className="w-4 h-4" />
            {isExpanded ? 'Close Booking' : 'Book Appointment'}
          </button>
        </div>
        
        {isExpanded && (
          <div className="border-t border-gray-200">
            <BookingModal
              stylist={stylist}
              onClose={() => setExpandedBooking(null)}
            />
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#FAECD6]">
      {/* Header */}
      <div className="bg-white border-b border-earth-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => setSelectedView('home')}
              className="cursor-pointer"
            >
              <img
                src="/assets/images/logo.png"
                alt="MyGlory"
                className="h-16 w-auto"
              />
            </button>

            <div className="flex items-center gap-4">
              {/* Messages */}
              <button
                onClick={() => window.location.href = '/messages'}
                className="relative"
              >
                <MessageCircle className="w-5 h-5 text-earth-600 cursor-pointer hover:text-warm-600 transition-colors" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-warm-500 rounded-full"></span>
              </button>

              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative"
                >
                  <Bell className="w-5 h-5 text-earth-600 cursor-pointer hover:text-warm-600 transition-colors" />
                  {notifications.some(n => n.unread) && (
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-warm-500 rounded-full"></span>
                  )}
                </button>

                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-earth-200 p-4 z-20">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-earth-900">Notifications</h3>
                      <button onClick={() => setShowNotifications(false)}>
                        <X className="w-4 h-4 text-earth-400" />
                      </button>
                    </div>
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {notifications.map(notif => (
                        <div key={notif.id} className={`p-3 rounded-lg ${notif.unread ? 'bg-warm-50' : 'bg-cream-50'}`}>
                          <p className="text-sm text-earth-900 mb-1">{notif.text}</p>
                          <p className="text-xs text-earth-500">{notif.time}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* User Menu */}
              <button onClick={() => setSelectedView('settings')}>
                <User className="w-5 h-5 text-earth-600 cursor-pointer hover:text-warm-600 transition-colors" />
              </button>

              {/* Menu */}
              <button onClick={() => setShowMenu(!showMenu)}>
                <Menu className="w-5 h-5 text-earth-600 cursor-pointer hover:text-warm-600 transition-colors" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Dropdown */}
      {showMenu && (
        <div className="bg-white border-b border-earth-200">
          <div className="px-4 py-3 space-y-2">
            <button onClick={() => { setSelectedView('home'); setShowMenu(false); }} className="block w-full text-left py-2 text-earth-700 hover:text-warm-600">
              Home
            </button>
            <button onClick={() => { window.location.href = '/messages'; setShowMenu(false); }} className="block w-full text-left py-2 text-earth-700 hover:text-warm-600">
              Messages
            </button>
            <button onClick={() => { handleViewAllAppointments(); setShowMenu(false); }} className="block w-full text-left py-2 text-earth-700 hover:text-warm-600">
              My Appointments
            </button>
            <button onClick={() => { handleViewFavorites(); setShowMenu(false); }} className="block w-full text-left py-2 text-earth-700 hover:text-warm-600">
              Favorites
            </button>
            <button onClick={() => { handleViewSettings(); setShowMenu(false); }} className="block w-full text-left py-2 text-earth-700 hover:text-warm-600">
              Settings
            </button>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Settings View */}
        {selectedView === 'settings' && (
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-6">
              <button onClick={() => setSelectedView('home')} className="text-purple-600 hover:text-purple-700">
                ← Back
              </button>
              <h2 className="text-3xl font-bold text-gray-900">Settings</h2>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Account Information</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input type="text" value={user?.firstName || ''} className="w-full px-4 py-2 border border-gray-300 rounded-lg" readOnly />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input type="email" value={user?.email || ''} className="w-full px-4 py-2 border border-gray-300 rounded-lg" readOnly />
                </div>
                <button className="bg-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-purple-700">
                  Update Profile
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Appointments View */}
        {selectedView === 'appointments' && (
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-6">
              <button onClick={() => setSelectedView('home')} className="text-purple-600 hover:text-purple-700">
                ← Back
              </button>
              <h2 className="text-3xl font-bold text-gray-900">My Appointments</h2>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm p-6">
              {upcomingAppointments.length > 0 ? (
                <div className="space-y-4">
                  {upcomingAppointments.map((appointment) => (
                    <div key={appointment.id} className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                      <img src={appointment.image} alt={appointment.stylist} className="w-16 h-16 rounded-full object-cover" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{appointment.stylist}</h3>
                        <p className="text-sm text-gray-600">{appointment.service}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{appointment.date} at {appointment.time}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-semibold hover:bg-purple-700">
                          View Details
                        </button>
                        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-50">
                          Cancel
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">No upcoming appointments</p>
                  <button 
                    onClick={() => setSelectedView('home')}
                    className="bg-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-purple-700"
                  >
                    Book Now
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Favorites View */}
        {selectedView === 'favorites' && (
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-6">
              <button onClick={() => setSelectedView('home')} className="text-purple-600 hover:text-purple-700">
                ← Back
              </button>
              <h2 className="text-3xl font-bold text-gray-900">My Favorites</h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {favorites.map((stylist) => (
                <div key={stylist.id} className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all">
                  <div className="flex items-center gap-3 mb-3">
                    <img src={stylist.image} alt={stylist.name} className="w-16 h-16 rounded-lg object-cover" />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{stylist.name}</h3>
                      <p className="text-sm text-gray-600">{stylist.specialty}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{stylist.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => alert(`Booking with ${stylist.name}`)}
                      className="flex-1 bg-purple-600 text-white py-2 rounded-lg text-sm font-semibold hover:bg-purple-700"
                    >
                      Book Now
                    </button>
                    <button 
                      onClick={() => handleToggleFavorite(stylist.id)}
                      className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      <X className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Home View */}
        {selectedView === 'home' && (
          <>
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-warm-600 to-cream-600 rounded-2xl p-8 mb-8 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold mb-2">
                    Welcome back{user?.firstName ? `, ${user.firstName}` : ''}! 👋
                  </h1>
                  <p className="text-cream-100 mb-4">
                    Ready to find your perfect stylist?
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
                      className="bg-white text-warm-600 px-6 py-3 rounded-full font-semibold hover:bg-cream-50 transition-colors flex items-center gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      Book Appointment
                    </button>
                    <button
                      onClick={handleViewFavorites}
                      className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-warm-600 transition-colors"
                    >
                      View Favorites
                    </button>
                  </div>
                </div>
                <div className="hidden md:block">
                  <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center">
                    <Sparkles className="w-16 h-16 text-white" />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                {/* Quick Search */}
                <div className="bg-[#FAECD6] rounded-xl shadow-sm p-6">
                  <h2 className="text-xl font-bold text-black mb-4">Find a Stylist</h2>
                  <div className="bg-[#FAECD6] rounded-xl p-4">
                    <div className="flex gap-3">
                      <div className="flex-1 flex items-center gap-2 bg-white rounded-lg px-4 py-3">
                        <Search className="w-5 h-5 text-black" />
                        <input
                          type="text"
                          placeholder="Search braids, silk press, locs..."
                          className="flex-1 bg-transparent outline-none text-black placeholder-black"
                        />
                      </div>
                      <div className="flex items-center gap-2 bg-white rounded-lg px-4 py-3 min-w-fit">
                        <MapPin className="w-5 h-5 text-black" />
                        <input
                          type="text"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          className="w-32 bg-transparent outline-none text-black"
                        />
                      </div>
                      <button
                        onClick={handleSearch}
                        className="bg-gradient-to-r from-warm-600 to-cream-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
                      >
                        Search
                      </button>
                    </div>
                  </div>
                </div>

                {/* Upcoming Appointments */}
                {upcomingAppointments.length > 0 && (
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-xl font-bold text-gray-900">Upcoming Appointments</h2>
                      <button 
                        onClick={handleViewAllAppointments}
                        className="text-purple-600 font-medium flex items-center gap-1 hover:text-purple-700"
                      >
                        View All <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="space-y-4">
                      {upcomingAppointments.map((appointment) => (
                        <div key={appointment.id} className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg cursor-pointer hover:shadow-md transition-all" onClick={() => alert('View appointment details')}>
                          <img
                            src={appointment.image}
                            alt={appointment.stylist}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900">{appointment.stylist}</h3>
                            <p className="text-sm text-gray-600">{appointment.service}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <Calendar className="w-4 h-4 text-gray-400" />
                              <span className="text-sm text-gray-600">{appointment.date} at {appointment.time}</span>
                            </div>
                          </div>
                          <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                            appointment.status === 'confirmed'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {appointment.status}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Recently Viewed */}
                {recentlyViewed.length > 0 && (
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-xl font-bold text-gray-900">Recently Viewed</h2>
                      <button 
                        onClick={() => alert('View all recently viewed stylists')}
                        className="text-purple-600 font-medium flex items-center gap-1 hover:text-purple-700"
                      >
                        View All <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      {recentlyViewed.map((stylist) => (
                        <div key={stylist.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer" onClick={() => alert(`View ${stylist.name}'s profile`)}>
                          <img
                            src={stylist.image}
                            alt={stylist.name}
                            className="w-16 h-16 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900">{stylist.name}</h3>
                            <p className="text-sm text-gray-600">{stylist.specialty}</p>
                            <div className="flex items-center gap-1 mt-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm font-medium">{stylist.rating}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Recommended Stylists */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-gray-900">Recommended for You</h2>
                    <button 
                      onClick={() => alert('View all recommended stylists')}
                      className="text-purple-600 font-medium flex items-center gap-1 hover:text-purple-700"
                    >
                      View All <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="space-y-4">
                    {stylists.slice(0, 3).map((stylist) => (
                      <StylistCardComponent key={stylist.id} stylist={stylist} />
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Quick Actions */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
                  <div className="space-y-3">
                    <button 
                      onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      Book New Appointment
                    </button>
                    <button 
                      onClick={handleViewFavorites}
                      className="w-full border-2 border-purple-600 text-purple-600 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors flex items-center justify-center gap-2"
                    >
                      <Heart className="w-4 h-4" />
                      View Favorites
                    </button>
                    <button 
                      onClick={handleViewAllAppointments}
                      className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                    >
                      <Clock className="w-4 h-4" />
                      My Appointments
                    </button>
                    <button 
                      onClick={handleViewSettings}
                      className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                    >
                      <Settings className="w-4 h-4" />
                      Settings
                    </button>
                  </div>
                </div>

                {/* Favorites */}
                {favorites.length > 0 && (
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">My Favorites</h3>
                    <div className="space-y-3">
                      {favorites.map((stylist) => (
                        <div key={stylist.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer" onClick={() => alert(`View ${stylist.name}'s profile`)}>
                          <img
                            src={stylist.image}
                            alt={stylist.name}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{stylist.name}</h4>
                            <p className="text-sm text-gray-600">{stylist.specialty}</p>
                          </div>
                          <Heart className="w-4 h-4 text-red-500 fill-current" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Stats */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Your Stats</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">Appointments</p>
                          <p className="text-sm text-gray-600">This month</p>
                        </div>
                      </div>
                      <span className="text-2xl font-bold text-purple-600">3</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
                          <TrendingUp className="w-5 h-5 text-pink-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">Spent</p>
                          <p className="text-sm text-gray-600">This month</p>
                        </div>
                      </div>
                      <span className="text-2xl font-bold text-pink-600">$450</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default HomePage;