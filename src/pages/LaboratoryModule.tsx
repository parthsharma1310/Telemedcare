import React, { useState } from 'react';
import { TestTube, Calendar, MapPin, Download, Search, Filter, Clock, CheckCircle } from 'lucide-react';

const LaboratoryModule = () => {
  const [activeTab, setActiveTab] = useState('catalog');
  const [selectedTests, setSelectedTests] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const testCategories = [
    'Blood Tests', 'Urine Tests', 'Cardiac Tests', 'Diabetes Tests', 'Liver Tests', 'Thyroid Tests'
  ];

  const tests = [
    {
      id: 1,
      name: 'Complete Blood Count (CBC)',
      category: 'Blood Tests',
      price: 25,
      description: 'Comprehensive blood analysis including red blood cells, white blood cells, and platelets',
      preparationTime: 'No fasting required',
      sampleType: 'Blood',
      reportTime: '4-6 hours'
    },
    {
      id: 2,
      name: 'Lipid Profile',
      category: 'Cardiac Tests',
      price: 35,
      description: 'Cholesterol and triglyceride levels assessment',
      preparationTime: '12 hours fasting',
      sampleType: 'Blood',
      reportTime: '6-8 hours'
    },
    {
      id: 3,
      name: 'HbA1c (Glycated Hemoglobin)',
      category: 'Diabetes Tests',
      price: 30,
      description: 'Average blood sugar levels over the past 2-3 months',
      preparationTime: 'No fasting required',
      sampleType: 'Blood',
      reportTime: '4-6 hours'
    },
    {
      id: 4,
      name: 'Liver Function Test',
      category: 'Liver Tests',
      price: 40,
      description: 'Comprehensive liver health assessment',
      preparationTime: '8 hours fasting',
      sampleType: 'Blood',
      reportTime: '6-8 hours'
    },
    {
      id: 5,
      name: 'Thyroid Function Test',
      category: 'Thyroid Tests',
      price: 45,
      description: 'TSH, T3, T4 levels assessment',
      preparationTime: 'No fasting required',
      sampleType: 'Blood',
      reportTime: '8-12 hours'
    },
    {
      id: 6,
      name: 'Urinalysis',
      category: 'Urine Tests',
      price: 20,
      description: 'Complete urine examination for infections and abnormalities',
      preparationTime: 'Clean catch sample',
      sampleType: 'Urine',
      reportTime: '2-4 hours'
    }
  ];

  const reports = [
    {
      id: 1,
      testName: 'Complete Blood Count',
      date: '2024-01-15',
      status: 'Ready',
      doctor: 'Dr. Sarah Johnson'
    },
    {
      id: 2,
      testName: 'Lipid Profile',
      date: '2024-01-18',
      status: 'Processing',
      doctor: 'Dr. Michael Chen'
    },
    {
      id: 3,
      testName: 'Thyroid Function Test',
      date: '2024-01-20',
      status: 'Ready',
      doctor: 'Dr. Emily Rodriguez'
    }
  ];

  const appointments = [
    {
      id: 1,
      date: '2024-01-25',
      time: '9:00 AM',
      location: 'Main Lab - Downtown',
      tests: ['CBC', 'Lipid Profile'],
      status: 'Confirmed'
    },
    {
      id: 2,
      date: '2024-01-28',
      time: '10:30 AM',
      location: 'Express Lab - Uptown',
      tests: ['HbA1c'],
      status: 'Pending'
    }
  ];

  const filteredTests = tests.filter(test =>
    test.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    test.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleTest = (testId) => {
    if (selectedTests.includes(testId)) {
      setSelectedTests(selectedTests.filter(id => id !== testId));
    } else {
      setSelectedTests([...selectedTests, testId]);
    }
  };

  const getTotalPrice = () => {
    return selectedTests.reduce((total, testId) => {
      const test = tests.find(t => t.id === testId);
      return total + (test?.price || 0);
    }, 0);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <TestTube className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Laboratory Module</h1>
          <p className="text-xl text-gray-600">Comprehensive diagnostic testing and report management</p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center mb-8">
          <div className="flex bg-gray-100 rounded-xl p-1">
            {[
              { id: 'catalog', label: 'Test Catalog', icon: TestTube },
              { id: 'appointments', label: 'Sample Collection', icon: Calendar },
              { id: 'reports', label: 'Reports', icon: Download }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-white shadow-md text-orange-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Test Catalog Tab */}
        {activeTab === 'catalog' && (
          <div className="space-y-8">
            {/* Search and Filter */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search tests..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
                <button className="flex items-center space-x-2 px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-50">
                  <Filter className="h-5 w-5" />
                  <span>Filter</span>
                </button>
              </div>

              {/* Test Categories */}
              <div className="flex flex-wrap gap-2 mb-6">
                {testCategories.map((category) => (
                  <button
                    key={category}
                    className="px-4 py-2 bg-orange-50 text-orange-600 rounded-lg hover:bg-orange-100 transition-colors"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Test Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTests.map((test) => (
                <div
                  key={test.id}
                  className={`bg-white rounded-2xl shadow-lg p-6 cursor-pointer transition-all ${
                    selectedTests.includes(test.id)
                      ? 'ring-2 ring-orange-500 bg-orange-50'
                      : 'hover:shadow-xl'
                  }`}
                  onClick={() => toggleTest(test.id)}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">{test.name}</h3>
                      <p className="text-sm text-orange-600 font-medium">{test.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-orange-600">${test.price}</p>
                      <div className={`w-6 h-6 rounded-full border-2 mt-2 ${
                        selectedTests.includes(test.id)
                          ? 'bg-orange-500 border-orange-500'
                          : 'border-gray-300'
                      }`}>
                        {selectedTests.includes(test.id) && (
                          <CheckCircle className="w-6 h-6 text-white" />
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4">{test.description}</p>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Preparation:</span>
                      <span className="text-gray-900">{test.preparationTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Sample:</span>
                      <span className="text-gray-900">{test.sampleType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Report Time:</span>
                      <span className="text-gray-900">{test.reportTime}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Selected Tests Summary */}
            {selectedTests.length > 0 && (
              <div className="fixed bottom-6 right-6 bg-white rounded-2xl shadow-xl p-6 max-w-md">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Selected Tests ({selectedTests.length})</h3>
                <div className="space-y-2 mb-4">
                  {selectedTests.map(testId => {
                    const test = tests.find(t => t.id === testId);
                    return (
                      <div key={testId} className="flex justify-between text-sm">
                        <span>{test?.name}</span>
                        <span>${test?.price}</span>
                      </div>
                    );
                  })}
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-semibold">Total:</span>
                    <span className="text-2xl font-bold text-orange-600">${getTotalPrice()}</span>
                  </div>
                  <button className="w-full py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-semibold hover:from-orange-600 hover:to-red-600 transition-colors">
                    Schedule Collection
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Sample Collection Tab */}
        {activeTab === 'appointments' && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Sample Collection Appointments</h2>
            
            <div className="space-y-4">
              {appointments.map((appointment) => (
                <div key={appointment.id} className="p-6 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                        <Calendar className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {new Date(appointment.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                        </h3>
                        <p className="text-gray-600">{appointment.time}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      appointment.status === 'Confirmed'
                        ? 'bg-green-50 text-green-700 border border-green-200'
                        : 'bg-yellow-50 text-yellow-700 border border-yellow-200'
                    }`}>
                      {appointment.status}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2 text-gray-600">
                      <MapPin className="h-4 w-4" />
                      <span>{appointment.location}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <TestTube className="h-4 w-4" />
                      <span>Tests: {appointment.tests.join(', ')}</span>
                    </div>
                  </div>
                  
                  <div className="mt-4 flex space-x-3">
                    <button className="px-4 py-2 bg-orange-50 text-orange-600 rounded-lg hover:bg-orange-100 transition-colors">
                      Reschedule
                    </button>
                    <button className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors">
                      Cancel
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <button className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-semibold hover:from-orange-600 hover:to-red-600 transition-colors">
                Schedule New Collection
              </button>
            </div>
          </div>
        )}

        {/* Reports Tab */}
        {activeTab === 'reports' && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Test Reports</h2>
            
            <div className="space-y-4">
              {reports.map((report) => (
                <div key={report.id} className="p-6 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        report.status === 'Ready'
                          ? 'bg-green-100'
                          : 'bg-yellow-100'
                      }`}>
                        {report.status === 'Ready' ? (
                          <CheckCircle className="h-6 w-6 text-green-600" />
                        ) : (
                          <Clock className="h-6 w-6 text-yellow-600" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{report.testName}</h3>
                        <p className="text-gray-600">Date: {new Date(report.date).toLocaleDateString()}</p>
                        <p className="text-gray-600">Doctor: {report.doctor}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        report.status === 'Ready'
                          ? 'bg-green-50 text-green-700 border border-green-200'
                          : 'bg-yellow-50 text-yellow-700 border border-yellow-200'
                      }`}>
                        {report.status}
                      </span>
                      {report.status === 'Ready' && (
                        <button className="flex items-center space-x-2 px-4 py-2 bg-orange-50 text-orange-600 rounded-lg hover:bg-orange-100 transition-colors">
                          <Download className="h-4 w-4" />
                          <span>Download</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-xl">
              <h3 className="font-semibold text-blue-800 mb-2">Report Delivery Options</h3>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Email notifications when reports are ready</li>
                <li>• Secure online portal access</li>
                <li>• Physical delivery to registered address</li>
                <li>• Integration with your healthcare provider</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LaboratoryModule;