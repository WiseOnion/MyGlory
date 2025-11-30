import React, { useState, useEffect } from 'react';
import { Search, MapPin, Star, SlidersHorizontal, Calendar } from 'lucide-react';
import BookingModal from '../../components/client/BookingModal';

const SearchResults = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('Atlanta, GA');
  const [filters, setFilters] = useState({
    specialty: '',
    priceRange: '',
    rating: '',
    availability: '',
    distance: ''
  });
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('rating');
  const [results, setResults] = useState([]);
  const [bookingModal, setBookingModal] = useState({ isOpen: false, stylist: null });

  // Mock search results - in real app, this would come from API
  useEffect(() => {
    const mockResults = [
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
          { name: "Knotless Braids", price: "$180", duration: "4-5 hrs" },
          { name: "Box Braids", price: "$150", duration: "3-4 hrs" },
          { name: "Cornrows", price: "$85", duration: "2 hrs" }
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
          { name: "Silk Press", price: "$95", duration: "2 hrs" },
          { name: "Deep Condition Treatment", price: "$45", duration: "1 hr" },
          { name: "Trim & Style", price: "$65", duration: "1.5 hrs" }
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
          { name: "Loc Retwist", price: "$75", duration: "2 hrs" },
          { name: "Starter Locs", price: "$200", duration: "5 hrs" },
          { name: "Two Strand Twists", price: "$90", duration: "2.5 hrs" }
        ]
      },
      {
        id: 4,
        name: "Maya Johnson",
        specialty: "Color & Installs",
        rating: 4.9,
        reviews: 203,
        price: "$$$",
        distance: "4.2 miles",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
        portfolio: [
          "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=300&h=300&fit=crop",
          "https://images.unsplash.com/photo-1505033575518-a36ea2ef75ae?w=300&h=300&fit=crop",
          "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=300&h=300&fit=crop"
        ],
        available: ["Today 6pm", "Wed 1pm", "Thu 11am"],
        bio: "Certified colorist. Sew-ins, quick weaves, and custom color. Healthy hair guaranteed.",
        services: [
          { name: "Sew-In Install", price: "$250", duration: "4 hrs" },
          { name: "Color Treatment", price: "$150", duration: "3 hrs" },
          { name: "Quick Weave", price: "$120", duration: "2 hrs" }
        ]
      }
    ];

    // Apply filters and sorting
    let filteredResults = mockResults.filter(stylist => {
      if (filters.specialty && !stylist.specialty.toLowerCase().includes(filters.specialty.toLowerCase())) return false;
      if (filters.rating && stylist.rating < parseFloat(filters.rating)) return false;
      return true;
    });

    // Sort results
    filteredResults.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'distance':
          return parseFloat(a.distance) - parseFloat(b.distance);
        case 'price-low':
          return a.price.length - b.price.length;
        case 'price-high':
          return b.price.length - a.price.length;
        default:
          return 0;
      }
    });

    setResults(filteredResults);
  }, [searchQuery, filters, sortBy]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleBookAppointment = (stylist) => {
    setBookingModal({ isOpen: true, stylist });
  };

  const handleCloseBookingModal = () => {
    setBookingModal({ isOpen: false, stylist: null });
  };

  const clearFilters = () => {
    setFilters({
      specialty: '',
      priceRange: '',
      rating: '',
      availability: '',
      distance: ''
    });
  };

  const StylistCardComponent = ({ stylist }) => (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer overflow-hidden border border-gray-100">
      <div className="flex gap-4 p-4">
        <img
          src={stylist.image}
          alt={stylist.name}
          className="w-24 h-24 rounded-lg object-cover"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg text-gray-900 truncate">{stylist.name}</h3>
          <p className="text-sm text-gray-600 mb-2">{stylist.specialty}</p>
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
            className="w-1/3 h-20 object-cover rounded"
          />
        ))}
      </div>
      <div className="px-4 pb-4">
        <button
          onClick={() => handleBookAppointment(stylist)}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 px-4 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all flex items-center justify-center gap-2"
        >
          <Calendar className="w-4 h-4" />
          Book Appointment
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src="/assets/images/logo.png"
                alt="MyGlory"
                className="h-12 w-auto"
              />
            </div>
            <div className="flex items-center gap-4">
              <button className="text-gray-600 hover:text-purple-600 transition-colors">
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Search Bar */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="flex gap-3">
            <div className="flex-1 flex items-center gap-2 bg-gray-50 rounded-lg px-4 py-3">
              <Search className="w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search braids, silk press, locs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent outline-none text-gray-900 placeholder-gray-400"
              />
            </div>
            <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-4 py-3 min-w-fit">
              <MapPin className="w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-32 bg-transparent outline-none text-gray-900"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`p-3 rounded-lg border transition-colors ${
                showFilters ? 'bg-purple-100 border-purple-300 text-purple-700' : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
              }`}
            >
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Filters Sidebar */}
          {showFilters && (
            <div className="w-80 bg-white rounded-xl shadow-sm p-6 h-fit">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900">Filters</h3>
                <button
                  onClick={clearFilters}
                  className="text-sm text-purple-600 hover:text-purple-700 font-medium"
                >
                  Clear all
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Specialty</label>
                  <select
                    value={filters.specialty}
                    onChange={(e) => handleFilterChange('specialty', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  >
                    <option value="">All specialties</option>
                    <option value="braids">Braids & Protective Styles</option>
                    <option value="natural">Natural Hair & Silk Press</option>
                    <option value="locs">Locs & Twists</option>
                    <option value="color">Color & Installs</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Minimum Rating</label>
                  <select
                    value={filters.rating}
                    onChange={(e) => handleFilterChange('rating', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  >
                    <option value="">Any rating</option>
                    <option value="4.5">4.5+ stars</option>
                    <option value="4.0">4.0+ stars</option>
                    <option value="3.5">3.5+ stars</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                  <select
                    value={filters.priceRange}
                    onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  >
                    <option value="">Any price</option>
                    <option value="budget">$ - Budget friendly</option>
                    <option value="moderate">$$ - Moderate</option>
                    <option value="premium">$$$ - Premium</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Distance</label>
                  <select
                    value={filters.distance}
                    onChange={(e) => handleFilterChange('distance', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  >
                    <option value="">Any distance</option>
                    <option value="5">Within 5 miles</option>
                    <option value="10">Within 10 miles</option>
                    <option value="25">Within 25 miles</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Results */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">
                <span className="font-semibold text-gray-900">{results.length} stylists</span> found near {location}
              </p>
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                >
                  <option value="rating">Highest rated</option>
                  <option value="distance">Closest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Results Grid */}
            <div className="space-y-4">
              {results.map((stylist) => (
                <StylistCardComponent key={stylist.id} stylist={stylist} />
              ))}
            </div>

            {results.length === 0 && (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No stylists found</h3>
                <p className="text-gray-600 mb-4">Try adjusting your search criteria or location</p>
                <button
                  onClick={clearFilters}
                  className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <BookingModal
        isOpen={bookingModal.isOpen}
        onClose={handleCloseBookingModal}
        stylist={bookingModal.stylist}
      />
    </div>
  );
};

export default SearchResults;