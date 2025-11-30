import React from 'react';
import Card from '../common/Card';
import Button from '../common/Button';

const AppointmentCard = ({ appointment }) => {
  return (
    <Card>
      <h3>{appointment.service}</h3>
      <p>With {appointment.stylist}</p>
      <p>{appointment.date} at {appointment.time}</p>
      <Button>Reschedule</Button>
      <Button variant="secondary">Cancel</Button>
    </Card>
  );
};

export default AppointmentCard;