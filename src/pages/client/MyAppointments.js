import React from 'react';
import AppointmentCard from '../../components/client/AppointmentCard';

const MyAppointments = () => {
  const appointments = [];

  return (
    <div className="my-appointments">
      <h1>My Appointments</h1>
      {appointments.map(appointment => (
        <AppointmentCard key={appointment.id} appointment={appointment} />
      ))}
    </div>
  );
};

export default MyAppointments;