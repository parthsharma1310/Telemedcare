import React, { useState } from 'react';
import { Video, Calendar, Clock, User, Star, Phone, MessageSquare, Camera, Mic } from 'lucide-react';

const VideoConsultation = () => {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [isCallActive, setIsCallActive] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);

  const doctors = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialty: 'General Medicine',
      rating: 4.9,
      experience: '8 years',
      image: 'https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?auto=compress&cs=tinysrgb&w=300',
      price: '$75',
      nextAvailable: 'Today 2:00 PM'
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      specialty: 'Cardiology',
      rating: 4.8,
      experience: '12 years',
      image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=300',
      price: '$120',
      nextAvailable: 'Tomorrow 10:00 AM'
    },
    {
      id: 3,
      name: 'Dr. Emily Rodriguez',
      specialty: 'Dermatology',
      rating: 4.9,
      experience: '10 years',
      image: 'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=300',
      price: '$95',
      nextAvailable: 'Today 4:30 PM'
    }
  ];

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
  ];

  if (isCallActive) {
    return (
      <div className="min-h-screen bg-gray-900 relative">
        {/* Video Call Interface */}
        <div className="h-screen flex flex-col">
          {/* Main Video Area */}
          <div className="flex-1 relative">
            {/* Doctor's Video */}
            <div className="h-full bg-gray-800 flex items-center justify-center">
              <img
                src={selectedDoctor?.image || 'https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?auto=compress&cs=tinysrgb&w=800'}
                alt="Doctor"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-1 rounded-lg">
                Dr. Sarah Johnson
              </div>
            </div>
            
            {/* Patient's Video (Picture-in-Picture) */}
            <div className="absolute top-4 right-4 w-48 h-36 bg-gray-700 rounded-xl overflow-hidden border-2 border-white/20">
              <div className="w-full h-full bg-gradient-to-br from-green-500 to-blue-500 flex items-center justify-center">
                <User className="h-12 w-12 text-white" />
              </div>
              <div className="absolute bottom-2 left-2 bg-black/50 text-white px-2 py-1 rounded text-sm">
                You
              </div>
            </div>
          </div>

          {/* Call Controls */}
          <div className="bg-gray-800 p-6">
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className={`p-4 rounded-full ${isMuted ? 'bg-red-500' : 'bg-gray-600'} hover:bg-opacity-80 transition-colors`}
              >
                <Mic className={`h-6 w-6 ${isMuted ? 'text-white' : 'text-gray-300'}`} />
              </button>
              
              <button
                onClick={() => setIsVideoOn(!isVideoOn)}
                className={`p-4 rounded-full ${!isVideoOn ? 'bg-red-500' : 'bg-gray-600'} hover:bg-opacity-80 transition-colors`}
              >
                <Camera className={`h-6 w-6 ${!isVideoOn ? 'text-white' : 'text-gray-300'}`} />
              </button>
              
              <button className="p-4 rounded-full bg-gray-600 hover:bg-opacity-80 transition-colors">
                <MessageSquare className="h-6 w-6 text-gray-300" />
              </button>
              
              <button
                onClick={() => setIsCallActive(false)}
                className="p-4 rounded-full bg-red-500 hover:bg-red-600 transition-colors"
              >
                <Phone className="h-6 w-6 text-white transform rotate-[135deg]" />
              </button>
            </div>
            
            <div className="text-center mt-4">
              <p className="text-white">Consultation with Dr. Sarah Johnson</p>
              <p className="text-gray-400 text-sm">Duration: 00:15:32</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Video Consultation</h1>
          <p className="text-xl text-gray-600">Connect with healthcare professionals from anywhere</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Doctor Selection */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Choose Your Doctor</h2>
            <div className="space-y-4">
              {doctors.map((doctor) => (
                <div
                  key={doctor.id}
                  className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${
                    selectedDoctor?.id === doctor.id
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 hover:border-green-300 bg-white'
                  }`}
                  onClick={() => setSelectedDoctor(doctor)}
                >
                  <div className="flex items-center space-x-4">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-16 h-16 rounded-xl object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-lg font-semibold text-gray-900">{doctor.name}</h3>
                        <div className="text-right">
                          <p className="text-lg font-bold text-green-600">{doctor.price}</p>
                          <p className="text-sm text-gray-500">per session</p>
                        </div>
                      </div>
                      <p className="text-green-600 font-medium">{doctor.specialty}</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="text-sm text-gray-600">{doctor.rating}</span>
                        </div>
                        <span className="text-sm text-gray-600">{doctor.experience} experience</span>
                        <span className="text-sm text-blue-600 font-medium">{doctor.nextAvailable}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Booking Panel */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Book Appointment</h3>
            
            {selectedDoctor && (
              <>
                <div className="mb-6 p-4 bg-green-50 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <img
                      src={selectedDoctor.image}
                      alt={selectedDoctor.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div>
                      <p className="font-semibold text-gray-900">{selectedDoctor.name}</p>
                      <p className="text-sm text-green-600">{selectedDoctor.specialty}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Available Times</label>
                    <div className="grid grid-cols-2 gap-2">
                      {timeSlots.map((time) => (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={`p-3 text-sm rounded-lg border transition-colors ${
                            selectedTime === time
                              ? 'bg-green-500 text-white border-green-500'
                              : 'border-gray-300 text-gray-700 hover:border-green-300 hover:bg-green-50'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-gray-600">Consultation Fee</span>
                      <span className="text-lg font-semibold">{selectedDoctor.price}</span>
                    </div>
                    <button
                      onClick={() => setIsCallActive(true)}
                      disabled={!selectedDate || !selectedTime}
                      className="w-full py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl font-semibold hover:from-green-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <Video className="h-5 w-5 inline mr-2" />
                      Start Video Call
                    </button>
                  </div>
                </div>
              </>
            )}

            {!selectedDoctor && (
              <div className="text-center py-8">
                <Video className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Select a doctor to book your consultation</p>
              </div>
            )}
          </div>
        </div>

        {/* Features */}
        <div className="mt-16">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">Why Choose Video Consultation?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Save Time</h3>
              <p className="text-gray-600">No waiting rooms or travel time. Get care from home.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Video className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">HD Video Quality</h3>
              <p className="text-gray-600">Crystal clear video and audio for effective consultations.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <User className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Expert Doctors</h3>
              <p className="text-gray-600">Access to qualified healthcare professionals.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoConsultation;