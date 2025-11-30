import React from 'react';
import Card from '../common/Card';

const StatCard = ({ title, value, icon }) => {
  return (
    <Card>
      <div className="stat-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{value}</p>
    </Card>
  );
};

export default StatCard;