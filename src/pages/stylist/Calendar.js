import React from 'react';

const Calendar = () => {
  const upcomingAppointments = [
    {
      id: 1,
      client: "Jessica M.",
      service: "Knotless Braids",
      time: "Today, 2:00 PM",
      duration: "4 hrs",
      price: "$180",
      status: "confirmed",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
    },
    {
      id: 2,
      client: "Tanya R.",
      service: "Box Braids",
      time: "Tomorrow, 10:00 AM",
      duration: "3.5 hrs",
      price: "$150",
      status: "confirmed",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop"
    },
    {
      id: 3,
      client: "Lauren K.",
      service: "Cornrows",
      time: "Sat, Nov 30, 1:00 PM",
      duration: "2 hrs",
      price: "$85",
      status: "pending",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop"
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Calendar</h2>
      <div className="grid grid-cols-7 gap-2 mb-4">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="text-center text-sm font-semibold text-gray-600 py-2">
            {day}
          </div>
        ))}
        {[...Array(30)].map((_, i) => (
          <div key={i} className={`aspect-square flex items-center justify-center rounded-lg text-sm cursor-pointer ${
            i === 15 ? 'bg-purple-600 text-white font-bold' :
            [2, 5, 10, 12, 18, 22, 25].includes(i) ? 'bg-purple-100 text-purple-700 font-medium' :
            'bg-gray-50 text-gray-700 hover:bg-gray-100'
          }`}>
            {i + 1}
          </div>
        ))}
      </div>
      <div className="mt-6">
        <h3 className="font-semibold text-gray-900 mb-3">Today's Schedule</h3>
        <div className="space-y-2">
          {upcomingAppointments.filter(apt => apt.time.includes('Today')).map((apt) => (
            <div key={apt.id} className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
              <div className="bg-purple-600 text-white px-3 py-2 rounded-lg text-sm font-bold">
                {apt.time.split(', ')[1]}
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">{apt.client} - {apt.service}</h4>
                <p className="text-sm text-gray-600">{apt.duration}</p>
              </div>
              <p className="font-bold text-gray-900">{apt.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Calendar;