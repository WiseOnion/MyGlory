import React from 'react';
import Card from '../common/Card';

const CalendarWidget = ({ appointments }) => {
  return (
    <Card>
      <h3>Calendar</h3>
      {/* Calendar component here */}
      <p>Upcoming appointments: {appointments.length}</p>
    </Card>
  );
};

export default CalendarWidget;