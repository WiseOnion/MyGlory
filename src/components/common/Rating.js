import React from 'react';

const Rating = ({ value, max = 5 }) => {
  return (
    <div className="rating">
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={i < value ? 'star filled' : 'star'}>
          ★
        </span>
      ))}
    </div>
  );
};

export default Rating;