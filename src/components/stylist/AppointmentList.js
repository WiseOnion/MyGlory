import React from 'react';
import AppointmentCard from '../client/AppointmentCard';

const AppointmentList = ({ appointments }) => {
  return (
    <div className="appointment-list">
      {appointments.map(appointment => (
        <AppointmentCard key={appointment.id} appointment={appointment} />
      ))}
    </div>
  );
};

export default AppointmentList;