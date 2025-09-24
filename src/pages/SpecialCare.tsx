import React, { useState } from 'react';
import { Heart, Baby, Users, AlertTriangle, Activity, Phone, Calendar, Shield } from 'lucide-react';

const SpecialCare = () => {
  const [activeCategory, setActiveCategory] = useState('maternal');

  const careCategories = [
    {
      id: 'maternal',
      name: 'Maternal Care',
      icon: Baby,
      color: 'from-pink-500 to-rose-500',
      description: 'Comprehensive pregnancy and maternal health support'
    },
    {
      id: 'elderly',
      name: 'Elderly Care',
      icon: Users,
      color: 'from-blue-500 to-indigo-500',
      description: 'Specialized care for senior citizens'
    },
    {
      id: 'emergency',
      name: 'Emergency Alert',
      icon: AlertTriangle,
      color: 'from-red-500 to-orange-500',
      description: 'Emergency response and critical care'
    },
    {
      id: 'monitoring',
      name: 'Health Monitor',
      icon: Activity,
      color: 'from-green-500 to-teal-500',
      description: 'Continuous health monitoring and alerts'
    }
  ];

  const maternalServices = [
    {
      title: 'Prenatal Consultations',
      description: 'Regular check-ups during pregnancy with certified obstetricians',
      features: ['Monthly check-ups', 'Ultrasound tracking', 'Nutrition guidance', 'Risk assessment']
    },
    {
      title: 'Postpartum Support',
      description: 'Comprehensive care for new mothers and babies',
      features: ['Breastfeeding support', 'Mental health screening', 'Baby care guidance', 'Recovery monitoring']
    },
    {
      title: 'High-Risk Pregnancy',
      description: 'Specialized monitoring for complicated pregnancies',
      features: ['24/7 monitoring', 'Specialist consultations', 'Emergency protocols', 'Family support']
    }
  ];

  const elderlyServices = [
    {
      title: 'Chronic Disease Management',
      description: 'Ongoing care for diabetes, hypertension, and other conditions',
      features: ['Medication management', 'Regular monitoring', 'Diet planning', 'Lifestyle coaching']
    },
    {
      title: 'Cognitive Health',
      description: 'Memory care and cognitive assessment services',
      features: ['Memory screening', 'Brain training', 'Family education', 'Early intervention']
    },
    {
      title: 'Mobility Support',
      description: 'Physical therapy and mobility assistance',
      features: ['Home exercises', 'Fall prevention', 'Assistive devices', 'Progress tracking']
    }
  ];

  const emergencyFeatures = [
    {
      title: 'One-Touch Emergency',
      description: 'Instant connection to emergency services',
      icon: Phone,
      action: 'Activate Now'
    },
    {
      title: 'Emergency Contacts',
      description: 'Quick access to family and medical contacts',
      icon: Users,
      action: 'Manage Contacts'
    },
    {
      title: 'Medical Information',
      description: 'Critical health info for emergency responders',
      icon: Shield,
      action: 'Update Info'
    },
    {
      title: 'Location Services',
      description: 'GPS tracking for emergency response',
      icon: AlertTriangle,
      action: 'Enable Location'
    }
  ];

  const monitoringMetrics = [
    {
      title: 'Heart Rate',
      value: '72 BPM',
      status: 'Normal',
      trend: 'stable',
      color: 'green'
    },
    {
      title: 'Blood Pressure',
      value: '120/80',
      status: 'Normal',
      trend: 'up',
      color: 'green'
    },
    {
      title: 'Blood Sugar',
      value: '95 mg/dL',
      status: 'Normal',
      trend: 'down',
      color: 'green'
    },
    {
      title: 'Temperature',
      value: '98.6°F',
      status: 'Normal',
      trend: 'stable',
      color: 'green'
    },
    {
      title: 'Weight',
      value: '150 lbs',
      status: 'Stable',
      trend: 'down',
      color: 'blue'
    },
    {
      title: 'Sleep Quality',
      value: '8.2/10',
      status: 'Good',
      trend: 'up',
      color: 'green'
    }
  ];

  const appointments = [
    {
      date: '2024-01-25',
      time: '10:00 AM',
      type: 'Prenatal Check-up',
      doctor: 'Dr. Sarah Johnson'
    },
    {
      date: '2024-01-28',
      time: '2:00 PM',
      type: 'Elderly Care Assessment',
      doctor: 'Dr. Michael Chen'
    }
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Heart className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Special Care Services</h1>
          <p className="text-xl text-gray-600">Specialized healthcare for unique needs and situations</p>
        </div>

        {/* Care Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {careCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`p-6 rounded-2xl transition-all transform hover:scale-105 ${
                activeCategory === category.id
                  ? 'bg-gradient-to-br from-white to-gray-50 shadow-xl border-2 border-teal-200'
                  : 'bg-white shadow-lg hover:shadow-xl'
              }`}
            >
              <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center mb-4 mx-auto`}>
                <category.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{category.name}</h3>
              <p className="text-sm text-gray-600">{category.description}</p>
            </button>
          ))}
        </div>

        {/* Maternal Care Content */}
        {activeCategory === 'maternal' && (
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-8 border border-pink-100">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Maternal Care Services</h2>
              <p className="text-lg text-gray-600 mb-8">
                Comprehensive care throughout your pregnancy journey and beyond, ensuring the health of both mother and baby.
              </p>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {maternalServices.map((service, index) => (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-700">
                          <div className="w-2 h-2 bg-pink-500 rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Appointments */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Upcoming Appointments</h3>
              <div className="space-y-4">
                {appointments.filter(apt => apt.type.includes('Prenatal')).map((appointment, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-pink-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <Calendar className="h-5 w-5 text-pink-600" />
                      <div>
                        <p className="font-medium text-gray-900">{appointment.type}</p>
                        <p className="text-sm text-gray-600">{appointment.doctor}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">{new Date(appointment.date).toLocaleDateString()}</p>
                      <p className="text-sm text-gray-600">{appointment.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Elderly Care Content */}
        {activeCategory === 'elderly' && (
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Elderly Care Services</h2>
              <p className="text-lg text-gray-600 mb-8">
                Dedicated healthcare services designed specifically for the unique needs of senior citizens.
              </p>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {elderlyServices.map((service, index) => (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-700">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Care Plan */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Personalized Care Plan</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold text-blue-900">Daily Medications</h4>
                    <p className="text-sm text-blue-700">5 medications scheduled with reminders</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-semibold text-green-900">Exercise Routine</h4>
                    <p className="text-sm text-green-700">30 minutes light exercise daily</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <h4 className="font-semibold text-yellow-900">Nutrition Plan</h4>
                    <p className="text-sm text-yellow-700">Heart-healthy diet with low sodium</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <h4 className="font-semibold text-purple-900">Social Activities</h4>
                    <p className="text-sm text-purple-700">Weekly virtual social sessions</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Emergency Alert Content */}
        {activeCategory === 'emergency' && (
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-8 border border-red-100">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Emergency Alert System</h2>
              <p className="text-lg text-gray-600 mb-8">
                24/7 emergency response system ensuring immediate help when you need it most.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {emergencyFeatures.map((feature, index) => (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-lg text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-orange-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 mb-4">{feature.description}</p>
                    <button className="w-full py-2 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-lg font-medium hover:from-red-600 hover:to-orange-600 transition-colors">
                      {feature.action}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Emergency Protocols */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Emergency Response Protocol</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4 p-4 bg-red-50 rounded-lg">
                  <div className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center font-bold text-sm">1</div>
                  <div>
                    <h4 className="font-semibold text-red-900">Alert Triggered</h4>
                    <p className="text-sm text-red-700">Emergency button pressed or automatic alert detected</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-4 bg-orange-50 rounded-lg">
                  <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold text-sm">2</div>
                  <div>
                    <h4 className="font-semibold text-orange-900">Immediate Response</h4>
                    <p className="text-sm text-orange-700">Emergency services notified within 30 seconds</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-4 bg-yellow-50 rounded-lg">
                  <div className="w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center font-bold text-sm">3</div>
                  <div>
                    <h4 className="font-semibold text-yellow-900">Family Notification</h4>
                    <p className="text-sm text-yellow-700">Emergency contacts alerted simultaneously</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-4 bg-green-50 rounded-lg">
                  <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-sm">4</div>
                  <div>
                    <h4 className="font-semibold text-green-900">Medical Information</h4>
                    <p className="text-sm text-green-700">Critical health data shared with responders</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Health Monitoring Content */}
        {activeCategory === 'monitoring' && (
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl p-8 border border-green-100">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Health Monitoring Dashboard</h2>
              <p className="text-lg text-gray-600 mb-8">
                Real-time health monitoring with intelligent alerts and trend analysis.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {monitoringMetrics.map((metric, index) => (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">{metric.title}</h3>
                      <Activity className={`h-5 w-5 text-${metric.color}-500`} />
                    </div>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-gray-900 mb-1">{metric.value}</p>
                      <p className={`text-sm font-medium text-${metric.color}-600`}>{metric.status}</p>
                      <div className="mt-2 flex items-center justify-center space-x-1">
                        <div className={`w-2 h-2 rounded-full bg-${metric.color}-500`}></div>
                        <span className="text-xs text-gray-500">{metric.trend} trend</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Alerts and Notifications */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Recent Alerts & Notifications</h3>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-blue-900">Medication Reminder</h4>
                      <p className="text-sm text-blue-700">Time to take your blood pressure medication</p>
                    </div>
                    <span className="text-xs text-blue-600">2 min ago</span>
                  </div>
                </div>
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-green-900">Exercise Goal Achieved</h4>
                      <p className="text-sm text-green-700">You've completed your daily 30-minute walk!</p>
                    </div>
                    <span className="text-xs text-green-600">1 hour ago</span>
                  </div>
                </div>
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-yellow-900">Upcoming Appointment</h4>
                      <p className="text-sm text-yellow-700">Doctor visit scheduled for tomorrow at 2:00 PM</p>
                    </div>
                    <span className="text-xs text-yellow-600">3 hours ago</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-teal-600 to-green-600 text-white rounded-2xl p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Immediate Special Care?</h2>
          <p className="text-xl mb-8 text-teal-100">Our specialized healthcare team is available 24/7</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-teal-600 rounded-xl font-semibold hover:bg-teal-50 transition-colors">
              Schedule Consultation
            </button>
            <button className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-teal-600 transition-colors">
              Emergency Contact
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecialCare;