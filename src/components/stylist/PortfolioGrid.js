import React from 'react';
import Card from '../common/Card';

const PortfolioGrid = ({ images }) => {
  return (
    <div className="portfolio-grid">
      {images.map(image => (
        <Card key={image.id}>
          <img src={image.src} alt={image.alt} />
        </Card>
      ))}
    </div>
  );
};

export default PortfolioGrid;