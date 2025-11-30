import React, { useState } from 'react';
import { Star, MapPin, Calendar, Heart } from 'lucide-react';
import BookingModal from './BookingModal';

const StylistCard = ({ stylist, showBookButton = true, onBookClick }) => {
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const handleBookClick = () => {
    if (onBookClick) {
      onBookClick(stylist);
    } else {
      setIsBookModalOpen(true);
    }
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  const handleCloseModal = () => {
    setIsBookModalOpen(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all overflow-hidden border border-earth-200">
      <div className="flex gap-4 p-4">
        <img
          src={stylist.image}
          alt={stylist.name}
          className="w-24 h-24 rounded-lg object-cover"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <h3 className="font-semibold text-lg text-earth-900 truncate">{stylist.name}</h3>
            <button
              onClick={handleFavoriteClick}
              className="p-1 hover:bg-cream-100 rounded-full transition-colors"
            >
              <Heart
                className={`w-5 h-5 transition-colors ${
                  isFavorite ? 'text-warm-600 fill-current' : 'text-earth-400'
                }`}
              />
            </button>
          </div>
          <p className="text-sm text-earth-600 mb-2">{stylist.specialty}</p>
          <div className="flex items-center gap-3 text-sm mb-2">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-warm-500 text-warm-500" />
              <span className="font-medium text-black">{stylist.rating}</span>
              <span className="text-earth-500">({stylist.reviews})</span>
            </div>
            <span className="text-earth-400">•</span>
            <span className="text-earth-600">{stylist.price}</span>
            {stylist.distance && (
              <>
                <span className="text-earth-400">•</span>
                <div className="flex items-center gap-1 text-earth-600">
                  <MapPin className="w-3 h-3" />
                  <span>{stylist.distance}</span>
                </div>
              </>
            )}
          </div>
          {stylist.available && (
            <div className="mt-2 flex gap-2 flex-wrap">
              {stylist.available.slice(0, 3).map((slot, i) => (
                <span key={i} className="text-xs bg-warm-50 text-warm-700 px-2 py-1 rounded-full">
                  {slot}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
      
      {stylist.portfolio && (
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
      )}

      {showBookButton && (
        <div className="px-4 pb-4">
          <button
            onClick={handleBookClick}
            className="w-full bg-gradient-to-r from-warm-600 to-cream-600 text-white py-2 px-4 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all flex items-center justify-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            Book Appointment
          </button>
        </div>
      )}

      {stylist.bio && (
        <div className="px-4 pb-4">
          <p className="text-sm text-earth-600 line-clamp-2">{stylist.bio}</p>
        </div>
      )}

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookModalOpen}
        onClose={handleCloseModal}
        stylist={stylist}
      />
    </div>
  );
};

export default StylistCard;