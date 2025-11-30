import React, { useState, useEffect } from 'react';
import { Calendar, Clock, ArrowLeft, ArrowRight, Check, X, Star } from 'lucide-react';

const BookingModal = ({ isOpen, onClose, stylist }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [contactInfo] = useState({
    name: '',
    phone: '',
    email: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const steps = [
    { id: 1, title: 'Services', icon: Check },
    { id: 2, title: 'Date & Time', icon: Calendar },
    { id: 3, title: 'Details', icon: Check },
    { id: 4, title: 'Payment', icon: Check },
    { id: 5, title: 'Confirm', icon: Check }
  ];

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setCurrentStep(1);
      setSelectedServices([]);
      setSelectedDate('');
      setSelectedTime('');
      setSpecialRequests('');
    }
  }, [isOpen]);

  const handleServiceToggle = (service) => {
    setSelectedServices(prev =>
      prev.find(s => s.name === service.name)
        ? prev.filter(s => s.name !== service.name)
        : [...prev, service]
    );
  };

  const calculateTotal = () => {
    return selectedServices.reduce((total, service) => {
      const price = parseFloat(service.price.replace('$', ''));
      return total + price;
    }, 0);
  };

  const handleBooking = async () => {
    setIsLoading(true);
    try {
      // Mock booking API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      // In real app, this would call the backend API
      console.log('Booking confirmed:', {
        stylistId: stylist.id,
        services: selectedServices,
        date: selectedDate,
        time: selectedTime,
        specialRequests,
        total: calculateTotal()
      });

      alert('Booking confirmed! You will receive a confirmation email shortly.');
      onClose();
    } catch (error) {
      alert('Booking failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const nextStep = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return selectedServices.length > 0;
      case 2:
        return selectedDate && selectedTime;
      case 3:
        return contactInfo.name && contactInfo.phone && contactInfo.email;
      case 4:
        return true; // Payment step - always allow to proceed for demo
      case 5:
        return true;
      default:
        return false;
    }
  };

  // Generate available dates (next 30 days)
  const generateAvailableDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  // Generate available times
  const generateAvailableTimes = () => {
    const times = [];
    for (let hour = 9; hour <= 18; hour++) {
      for (let minute of [0, 30]) {
        const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        times.push(timeString);
      }
    }
    return times;
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      {steps.map((step, index) => (
        <React.Fragment key={step.id}>
          <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
            currentStep >= step.id
              ? 'bg-purple-600 text-white'
              : 'bg-gray-200 text-gray-400'
          }`}>
            {currentStep > step.id ? (
              <Check className="w-5 h-5" />
            ) : (
              <step.icon className="w-5 h-5" />
            )}
          </div>
          {index < steps.length - 1 && (
            <div className={`w-12 h-0.5 ${
              currentStep > step.id ? 'bg-purple-600' : 'bg-gray-200'
            }`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );

  const renderStep1 = () => (
    <div>
      <h3 className="text-xl font-bold text-gray-900 mb-4">Select Services</h3>
      <p className="text-gray-600 mb-6">Choose the services you'd like to book with {stylist?.name || 'this stylist'}</p>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {(stylist?.services || []).map((service, index) => (
          <div
            key={index}
            onClick={() => handleServiceToggle(service)}
            className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
              selectedServices.find(s => s.name === service.name)
                ? 'border-purple-500 bg-purple-50'
                : 'border-gray-200 hover:border-purple-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-gray-900">{service.name}</h4>
                <p className="text-sm text-gray-600">{service.duration}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-purple-600">{service.price}</p>
                {selectedServices.find(s => s.name === service.name) && (
                  <Check className="w-5 h-5 text-purple-600 mx-auto mt-1" />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedServices.length > 0 && (
        <div className="mt-6 p-4 bg-purple-50 rounded-lg">
          <h4 className="font-semibold text-gray-900 mb-2">Selected Services:</h4>
          <div className="space-y-1">
            {selectedServices.map((service, index) => (
              <div key={index} className="flex justify-between text-sm">
                <span>{service.name}</span>
                <span className="font-medium">{service.price}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-purple-200 mt-3 pt-3 flex justify-between font-bold">
            <span>Total:</span>
            <span className="text-purple-600">${calculateTotal().toFixed(2)}</span>
          </div>
        </div>
      )}
    </div>
  );

  const renderStep2 = () => (
    <div>
      <h3 className="text-xl font-bold text-gray-900 mb-4">Choose Date & Time</h3>
      <p className="text-gray-600 mb-6">Select your preferred appointment date and time</p>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Date Selection */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Select Date
          </h4>
          <div className="grid grid-cols-3 gap-2 max-h-64 overflow-y-auto">
            {generateAvailableDates().map((date, index) => (
              <button
                key={index}
                onClick={() => setSelectedDate(date.toISOString().split('T')[0])}
                className={`p-3 text-center rounded-lg border transition-all ${
                  selectedDate === date.toISOString().split('T')[0]
                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                    : 'border-gray-200 hover:border-purple-300'
                }`}
              >
                <div className="text-sm font-medium">
                  {date.toLocaleDateString('en-US', { weekday: 'short' })}
                </div>
                <div className="text-lg font-bold">
                  {date.getDate()}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Time Selection */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Select Time
          </h4>
          <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto">
            {generateAvailableTimes().map((time, index) => (
              <button
                key={index}
                onClick={() => setSelectedTime(time)}
                className={`p-3 text-center rounded-lg border transition-all ${
                  selectedTime === time
                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                    : 'border-gray-200 hover:border-purple-300'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      </div>

      {(selectedDate || selectedTime) && (
        <div className="mt-6 p-4 bg-purple-50 rounded-lg">
          <h4 className="font-semibold text-gray-900 mb-2">Selected:</h4>
          <div className="flex items-center gap-4 text-sm">
            {selectedDate && (
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-purple-600" />
                <span>{new Date(selectedDate).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}</span>
              </div>
            )}
            {selectedTime && (
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-purple-600" />
                <span>{selectedTime}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );

  const renderStep3 = () => (
    <div>
      <h3 className="text-xl font-bold text-gray-900 mb-4">Review & Confirm</h3>
      <p className="text-gray-600 mb-6">Please review your booking details before confirming</p>

      {/* Stylist Info */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-4">
          <img
            src={stylist?.image}
            alt={stylist?.name || 'Stylist'}
            className="w-16 h-16 rounded-full object-cover"
          />
          <div>
            <h4 className="font-semibold text-gray-900">{stylist?.name || 'Stylist'}</h4>
            <p className="text-sm text-gray-600">{stylist?.specialty || 'Hair Professional'}</p>
            <div className="flex items-center gap-1 mt-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{stylist?.rating || '5.0'}</span>
              <span className="text-sm text-gray-500">({stylist?.reviews || '0'} reviews)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Details */}
      <div className="space-y-4 mb-6">
        <div className="flex justify-between items-center py-2 border-b border-gray-200">
          <span className="font-medium text-gray-900">Services:</span>
          <div className="text-right">
            {selectedServices.map((service, index) => (
              <div key={index} className="text-sm">
                {service.name} - {service.price}
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center py-2 border-b border-gray-200">
          <span className="font-medium text-gray-900">Date & Time:</span>
          <div className="text-right text-sm">
            <div>{new Date(selectedDate).toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}</div>
            <div>{selectedTime}</div>
          </div>
        </div>

        <div className="flex justify-between items-center py-2 border-b border-gray-200">
          <span className="font-medium text-gray-900">Duration:</span>
          <span className="text-sm">
            {selectedServices.reduce((total, service) => {
              const duration = service.duration.split(' ')[0];
              return total + parseInt(duration);
            }, 0)} hours
          </span>
        </div>

        <div className="flex justify-between items-center py-3">
          <span className="font-bold text-lg text-gray-900">Total:</span>
          <span className="font-bold text-lg text-purple-600">${calculateTotal().toFixed(2)}</span>
        </div>
      </div>

      {/* Special Requests */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Special Requests (Optional)
        </label>
        <textarea
          value={specialRequests}
          onChange={(e) => setSpecialRequests(e.target.value)}
          placeholder="Any special requests or notes for your stylist..."
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent resize-none"
        />
      </div>

      {/* Terms */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
        <p className="text-sm text-yellow-800">
          <strong>Important:</strong> Please arrive 10 minutes early. Cancellations must be made at least 24 hours in advance. Late cancellations may incur a fee.
        </p>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div>
      <div className="mb-8">
        <h3 className="text-xl font-bold text-gray-900 mb-2">Payment</h3>
        <p className="text-gray-600">Secure your appointment with payment</p>
      </div>

      {/* Order Summary */}
      <div className="bg-white rounded-2xl p-6 shadow-sm mb-6 border-2 border-purple-200">
        <h4 className="font-bold text-gray-900 mb-4">Order Summary</h4>
        <div className="space-y-3">
          {selectedServices.map((service, index) => (
            <div key={index} className="flex justify-between">
              <span className="text-gray-600">{service.name}</span>
              <span className="font-semibold">{service.price}</span>
            </div>
          ))}
          <div className="flex justify-between">
            <span className="text-gray-600">Service Fee</span>
            <span className="font-semibold">$5.00</span>
          </div>
          <div className="border-t pt-3 flex justify-between font-bold">
            <span className="text-gray-900">Total</span>
            <span className="text-purple-600">${calculateTotal() + 5}</span>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
        <h4 className="font-bold text-gray-900 mb-4">Payment Method</h4>
        <div className="space-y-3 mb-6">
          <button className="w-full p-4 border-2 border-purple-600 bg-purple-50 rounded-xl flex items-center gap-3 transition-all">
            <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
              <Check className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-purple-600">Credit / Debit Card</span>
          </button>
        </div>

        {/* Card Details */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
            <input
              type="text"
              placeholder="1234 5678 9012 3456"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
              <input
                type="text"
                placeholder="MM/YY"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
              <input
                type="text"
                placeholder="123"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Cardholder Name</label>
            <input
              type="text"
              placeholder="Jane Doe"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="bg-purple-50 rounded-xl p-4 mb-6 border border-purple-200">
        <div className="flex items-start gap-3">
          <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            <Check className="w-3 h-3 text-white" />
          </div>
          <div className="text-sm text-purple-900">
            <p className="font-semibold mb-1">Secure Payment</p>
            <p>Your payment information is encrypted and secure. You can cancel up to 24 hours before your appointment for a full refund.</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep5 = () => (
    <div className="text-center">
      <div className="bg-white rounded-3xl p-12 shadow-lg mb-6">
        <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check className="w-10 h-10 text-white" />
        </div>
        <h3 className="text-3xl font-bold text-gray-900 mb-3">Booking Confirmed!</h3>
        <p className="text-gray-600 text-lg mb-8">
          Your appointment has been successfully booked
        </p>

        {/* Booking Details */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 mb-6 text-left">
          <div className="flex items-center gap-4 mb-4 pb-4 border-b border-purple-200">
            <img
              src={stylist?.image}
              alt={stylist?.name || 'Stylist'}
              className="w-16 h-16 rounded-xl object-cover"
            />
            <div>
              <h4 className="font-bold text-gray-900">{stylist?.name || 'Stylist'}</h4>
              <p className="text-sm text-gray-600">{stylist?.specialty || 'Hair Professional'}</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-purple-600" />
              <span className="text-gray-900 font-medium">{new Date(selectedDate).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })} at {selectedTime}</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-purple-600" />
              <span className="text-gray-900 font-medium">{selectedServices.reduce((total, service) => {
                const duration = service.duration.split(' ')[0];
                return total + parseInt(duration);
              }, 0)} hours</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center">
                <span className="text-xs text-white font-bold">$</span>
              </div>
              <span className="text-gray-900 font-medium">{selectedServices.map(s => s.name).join(', ')} - ${calculateTotal()}</span>
            </div>
          </div>
        </div>

        {/* Confirmation Number */}
        <div className="bg-gray-50 rounded-xl p-4 mb-8">
          <p className="text-sm text-gray-600 mb-1">Confirmation Number</p>
          <p className="text-2xl font-bold text-gray-900 font-mono">MGY-{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
        </div>

        {/* Next Steps */}
        <div className="bg-white border-2 border-purple-200 rounded-xl p-6 mb-6 text-left">
          <h4 className="font-bold text-gray-900 mb-4">What's Next?</h4>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-sm font-bold text-purple-600">1</span>
              </div>
              <p className="text-gray-700">Check your email for confirmation and appointment details</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-sm font-bold text-purple-600">2</span>
              </div>
              <p className="text-gray-700">Message your stylist if you have any questions or special requests</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-sm font-bold text-purple-600">3</span>
              </div>
              <p className="text-gray-700">Arrive on time with clean, detangled hair</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-bold hover:shadow-lg transform hover:scale-105 transition-all">
            Add to Calendar
          </button>
          <button className="w-full bg-white border-2 border-purple-600 text-purple-600 py-4 rounded-xl font-bold hover:bg-purple-50 transition-all">
            Message Stylist
          </button>
          <button
            onClick={onClose}
            className="w-full text-gray-600 py-4 rounded-xl font-medium hover:bg-gray-100 transition-all"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return renderStep1();
      case 2:
        return renderStep2();
      case 3:
        return renderStep3();
      case 4:
        return renderStep4();
      case 5:
        return renderStep5();
      default:
        return null;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="bg-white rounded-b-2xl overflow-hidden">
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Book Appointment</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        {renderStepIndicator()}

        {/* Step Content */}
        <div className="min-h-[300px]">
          {renderCurrentStep()}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
          <button
            onClick={prevStep}
            disabled={currentStep === 1}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <div className="text-sm text-gray-500">
            Step {currentStep} of {steps.length}
          </div>

          {currentStep < 5 ? (
            <button
              onClick={nextStep}
              disabled={!canProceed()}
              className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              {currentStep === 4 ? 'Complete Payment' : 'Next'}
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleBooking}
              disabled={isLoading}
              className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  Booking Complete!
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingModal;