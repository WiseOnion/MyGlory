import React from 'react';
import { Heart, MessageCircle, Calendar, Star } from 'lucide-react';

const StylistProfile = () => {
  const stylist = {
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
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button className="text-gray-600 font-medium">
              ← Back
            </button>
            <div className="flex gap-4">
              <Heart className="w-5 h-5 text-gray-600 cursor-pointer" />
              <MessageCircle className="w-5 h-5 text-gray-600 cursor-pointer" />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Profile Header */}
        <div className="flex gap-6 mb-6">
          <img
            src={stylist.image}
            alt={stylist.name}
            className="w-32 h-32 rounded-xl object-cover"
          />
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">{stylist.name}</h1>
            <p className="text-gray-600 mb-3">{stylist.specialty}</p>
            <div className="flex items-center gap-4 mb-3">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{stylist.rating}</span>
                <span className="text-gray-500">({stylist.reviews} reviews)</span>
              </div>
              <span className="text-gray-400">•</span>
              <span className="text-gray-600">{stylist.price}</span>
              <span className="text-gray-400">•</span>
              <div className="flex items-center gap-1 text-gray-600">
                <span>{stylist.distance} away</span>
              </div>
            </div>
            <p className="text-gray-700">{stylist.bio}</p>
          </div>
        </div>

        {/* Portfolio */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Portfolio</h2>
          <div className="grid grid-cols-3 gap-3">
            {stylist.portfolio.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`Work ${i+1}`}
                className="w-full h-48 object-cover rounded-lg"
              />
            ))}
          </div>
        </div>

        {/* Services */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Services</h2>
          <div className="space-y-3">
            {stylist.services.map((service, i) => (
              <div key={i} className="bg-gray-50 rounded-lg p-4 flex justify-between items-center">
                <div>
                  <h3 className="font-semibold text-gray-900">{service.name}</h3>
                  <p className="text-sm text-gray-600">{service.duration}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">{service.price}</p>
                  <button className="text-sm text-purple-600 font-medium mt-1">
                    Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Availability */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Next Available</h2>
          <div className="flex gap-3">
            {stylist.available.map((slot, i) => (
              <button
                key={i}
                className="flex-1 bg-purple-50 border-2 border-purple-600 text-purple-700 font-medium py-3 rounded-lg hover:bg-purple-100 transition-colors"
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
          <div className="max-w-6xl mx-auto flex gap-3">
            <button className="flex-1 bg-purple-600 text-white font-semibold py-4 rounded-xl hover:bg-purple-700 transition-colors flex items-center justify-center gap-2">
              <Calendar className="w-5 h-5" />
              Book Appointment
            </button>
            <button className="bg-white border-2 border-purple-600 text-purple-600 font-semibold px-6 py-4 rounded-xl hover:bg-purple-50 transition-colors flex items-center justify-center">
              <MessageCircle className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StylistProfile;