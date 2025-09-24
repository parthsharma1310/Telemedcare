import React, { useState } from 'react';
import { BarChart3, TrendingUp, Users, Calendar, PieChart, Activity, Download, Filter } from 'lucide-react';

const Analytics = () => {
  const [activeTab, setActiveTab] = useState('patient');
  const [dateRange, setDateRange] = useState('30days');

  const patientMetrics = {
    totalPatients: 2847,
    activePatients: 2156,
    newPatients: 143,
    patientGrowth: '+12.5%'
  };

  const doctorMetrics = {
    totalDoctors: 45,
    consultationsToday: 127,
    averageRating: 4.7,
    responseTime: '3.2 min'
  };

  const systemMetrics = {
    totalConsultations: 8942,
    completedTests: 3421,
    prescriptionsFilled: 5632,
    emergencyAlerts: 23
  };

  const patientDemographics = [
    { ageGroup: '18-30', count: 456, percentage: 16 },
    { ageGroup: '31-45', count: 789, percentage: 28 },
    { ageGroup: '46-60', count: 923, percentage: 32 },
    { ageGroup: '61-75', count: 534, percentage: 19 },
    { ageGroup: '75+', count: 145, percentage: 5 }
  ];

  const consultationTrends = [
    { month: 'Jan', consultations: 642, satisfaction: 4.5 },
    { month: 'Feb', consultations: 758, satisfaction: 4.6 },
    { month: 'Mar', consultations: 892, satisfaction: 4.7 },
    { month: 'Apr', consultations: 1023, satisfaction: 4.8 },
    { month: 'May', consultations: 1156, satisfaction: 4.7 },
    { month: 'Jun', consultations: 1289, satisfaction: 4.9 }
  ];

  const topConditions = [
    { condition: 'Hypertension', cases: 342, change: '+8%' },
    { condition: 'Diabetes Type 2', cases: 287, change: '+12%' },
    { condition: 'Anxiety', cases: 234, change: '+15%' },
    { condition: 'Depression', cases: 198, change: '+7%' },
    { condition: 'Asthma', cases: 156, change: '-3%' }
  ];

  const doctorPerformance = [
    { 
      name: 'Dr. Sarah Johnson', 
      consultations: 234, 
      rating: 4.9, 
      responseTime: '2.1 min',
      specialty: 'General Medicine'
    },
    { 
      name: 'Dr. Michael Chen', 
      consultations: 198, 
      rating: 4.8, 
      responseTime: '2.8 min',
      specialty: 'Cardiology'
    },
    { 
      name: 'Dr. Emily Rodriguez', 
      consultations: 176, 
      rating: 4.7, 
      responseTime: '3.1 min',
      specialty: 'Dermatology'
    },
    { 
      name: 'Dr. James Wilson', 
      consultations: 165, 
      rating: 4.6, 
      responseTime: '3.4 min',
      specialty: 'Psychiatry'
    }
  ];

  const recentReports = [
    {
      title: 'Monthly Patient Analytics Report',
      date: '2024-01-20',
      type: 'Patient Analytics',
      size: '2.4 MB'
    },
    {
      title: 'Doctor Performance Summary',
      date: '2024-01-18',
      type: 'Performance',
      size: '1.8 MB'
    },
    {
      title: 'System Health Report',
      date: '2024-01-15',
      type: 'System',
      size: '3.1 MB'
    }
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-violet-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <BarChart3 className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Analytics & Reports</h1>
          <p className="text-xl text-gray-600">Comprehensive insights and performance metrics</p>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex space-x-2">
              {[
                { id: 'patient', label: 'Patient Analytics' },
                { id: 'doctor', label: 'Doctor Performance' },
                { id: 'system', label: 'System Reports' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-purple-500 text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            
            <div className="flex items-center space-x-4">
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="7days">Last 7 days</option>
                <option value="30days">Last 30 days</option>
                <option value="3months">Last 3 months</option>
                <option value="6months">Last 6 months</option>
                <option value="1year">Last year</option>
              </select>
              
              <button className="flex items-center space-x-2 px-4 py-2 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition-colors">
                <Filter className="h-4 w-4" />
                <span>Filter</span>
              </button>
              
              <button className="flex items-center space-x-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors">
                <Download className="h-4 w-4" />
                <span>Export</span>
              </button>
            </div>
          </div>
        </div>

        {/* Patient Analytics Tab */}
        {activeTab === 'patient' && (
          <div className="space-y-8">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Total Patients</h3>
                  <Users className="h-6 w-6 text-purple-500" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-2">{patientMetrics.totalPatients.toLocaleString()}</p>
                <p className="text-sm text-green-600 font-medium">{patientMetrics.patientGrowth} from last month</p>
              </div>
              
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Active Patients</h3>
                  <Activity className="h-6 w-6 text-green-500" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-2">{patientMetrics.activePatients.toLocaleString()}</p>
                <p className="text-sm text-gray-600">75.7% of total patients</p>
              </div>
              
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">New Patients</h3>
                  <TrendingUp className="h-6 w-6 text-blue-500" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-2">{patientMetrics.newPatients}</p>
                <p className="text-sm text-gray-600">This month</p>
              </div>
              
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Avg. Satisfaction</h3>
                  <BarChart3 className="h-6 w-6 text-yellow-500" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-2">4.8/5</p>
                <p className="text-sm text-green-600 font-medium">+0.2 from last month</p>
              </div>
            </div>

            {/* Patient Demographics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Patient Demographics by Age</h3>
                <div className="space-y-4">
                  {patientDemographics.map((demo, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-gray-700 font-medium">{demo.ageGroup}</span>
                      <div className="flex items-center space-x-3">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-purple-500 to-violet-500 h-2 rounded-full"
                            style={{ width: `${demo.percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-600 w-12">{demo.count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Top Medical Conditions</h3>
                <div className="space-y-4">
                  {topConditions.map((condition, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{condition.condition}</p>
                        <p className="text-sm text-gray-600">{condition.cases} cases</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        condition.change.startsWith('+') 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {condition.change}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Consultation Trends */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Consultation Trends</h3>
              <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                {consultationTrends.map((trend, index) => (
                  <div key={index} className="text-center">
                    <div className="h-24 flex items-end justify-center mb-2">
                      <div 
                        className="w-8 bg-gradient-to-t from-purple-500 to-violet-500 rounded-t"
                        style={{ height: `${(trend.consultations / 1300) * 100}%` }}
                      ></div>
                    </div>
                    <p className="text-sm font-medium text-gray-900">{trend.month}</p>
                    <p className="text-xs text-gray-600">{trend.consultations}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Doctor Performance Tab */}
        {activeTab === 'doctor' && (
          <div className="space-y-8">
            {/* Doctor Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Total Doctors</h3>
                  <Users className="h-6 w-6 text-purple-500" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-2">{doctorMetrics.totalDoctors}</p>
                <p className="text-sm text-gray-600">Active practitioners</p>
              </div>
              
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Today's Consultations</h3>
                  <Calendar className="h-6 w-6 text-blue-500" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-2">{doctorMetrics.consultationsToday}</p>
                <p className="text-sm text-green-600 font-medium">+23% from yesterday</p>
              </div>
              
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Average Rating</h3>
                  <BarChart3 className="h-6 w-6 text-yellow-500" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-2">{doctorMetrics.averageRating}/5</p>
                <p className="text-sm text-gray-600">Patient satisfaction</p>
              </div>
              
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Avg. Response Time</h3>
                  <Activity className="h-6 w-6 text-green-500" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-2">{doctorMetrics.responseTime}</p>
                <p className="text-sm text-green-600 font-medium">15s faster than target</p>
              </div>
            </div>

            {/* Doctor Performance Table */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Doctor Performance Leaderboard</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Doctor</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Specialty</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Consultations</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Rating</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Response Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {doctorPerformance.map((doctor, index) => (
                      <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-violet-500 rounded-full flex items-center justify-center text-white font-medium">
                              {doctor.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <span className="font-medium text-gray-900">{doctor.name}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-gray-600">{doctor.specialty}</td>
                        <td className="py-4 px-4 font-medium text-gray-900">{doctor.consultations}</td>
                        <td className="py-4 px-4">
                          <div className="flex items-center space-x-1">
                            <span className="font-medium text-gray-900">{doctor.rating}</span>
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <div key={i} className={`w-3 h-3 ${i < Math.floor(doctor.rating) ? 'text-yellow-400' : 'text-gray-300'}`}>⭐</div>
                              ))}
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-gray-600">{doctor.responseTime}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* System Reports Tab */}
        {activeTab === 'system' && (
          <div className="space-y-8">
            {/* System Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Total Consultations</h3>
                  <BarChart3 className="h-6 w-6 text-purple-500" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-2">{systemMetrics.totalConsultations.toLocaleString()}</p>
                <p className="text-sm text-green-600 font-medium">+18% from last month</p>
              </div>
              
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Tests Completed</h3>
                  <Activity className="h-6 w-6 text-green-500" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-2">{systemMetrics.completedTests.toLocaleString()}</p>
                <p className="text-sm text-gray-600">This month</p>
              </div>
              
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Prescriptions Filled</h3>
                  <PieChart className="h-6 w-6 text-blue-500" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-2">{systemMetrics.prescriptionsFilled.toLocaleString()}</p>
                <p className="text-sm text-blue-600 font-medium">96% success rate</p>
              </div>
              
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Emergency Alerts</h3>
                  <TrendingUp className="h-6 w-6 text-red-500" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-2">{systemMetrics.emergencyAlerts}</p>
                <p className="text-sm text-gray-600">Average response: 2.3 min</p>
              </div>
            </div>

            {/* Recent Reports */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900">Generated Reports</h3>
                <button className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors">
                  Generate New Report
                </button>
              </div>
              
              <div className="space-y-4">
                {recentReports.map((report, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-violet-500 rounded-xl flex items-center justify-center">
                        <BarChart3 className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{report.title}</h4>
                        <p className="text-sm text-gray-600">{report.type} • {report.size}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-gray-500">{new Date(report.date).toLocaleDateString()}</span>
                      <button className="flex items-center space-x-2 px-4 py-2 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition-colors">
                        <Download className="h-4 w-4" />
                        <span>Download</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Analytics;