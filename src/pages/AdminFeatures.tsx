import React, { useState } from 'react';
import { Settings, Users, Database, Shield, Bell, BarChart3, Server, Wrench } from 'lucide-react';

const AdminFeatures = () => {
  const [activeSection, setActiveSection] = useState('user-management');

  const adminSections = [
    {
      id: 'user-management',
      name: 'User Management',
      icon: Users,
      description: 'Manage users, roles, and permissions'
    },
    {
      id: 'system-config',
      name: 'System Configuration',
      icon: Settings,
      description: 'Configure system settings and preferences'
    },
    {
      id: 'security',
      name: 'Security & Compliance',
      icon: Shield,
      description: 'Security settings and compliance monitoring'
    },
    {
      id: 'notifications',
      name: 'Notifications',
      icon: Bell,
      description: 'Manage system notifications and alerts'
    },
    {
      id: 'reports',
      name: 'System Reports',
      icon: BarChart3,
      description: 'Generate and manage system reports'
    },
    {
      id: 'maintenance',
      name: 'System Maintenance',
      icon: Wrench,
      description: 'System maintenance and monitoring tools'
    }
  ];

  const users = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      email: 'sarah.johnson@telemedcare.com',
      role: 'Doctor',
      status: 'Active',
      lastLogin: '2024-01-22 10:30 AM',
      consultations: 234
    },
    {
      id: 2,
      name: 'John Smith',
      email: 'john.smith@email.com',
      role: 'Patient',
      status: 'Active',
      lastLogin: '2024-01-22 09:15 AM',
      consultations: 8
    },
    {
      id: 3,
      name: 'Admin User',
      email: 'admin@telemedcare.com',
      role: 'Admin',
      status: 'Active',
      lastLogin: '2024-01-22 11:45 AM',
      consultations: 0
    },
    {
      id: 4,
      name: 'Dr. Michael Chen',
      email: 'michael.chen@telemedcare.com',
      role: 'Doctor',
      status: 'Inactive',
      lastLogin: '2024-01-20 03:20 PM',
      consultations: 198
    }
  ];

  const systemSettings = [
    {
      category: 'General',
      settings: [
        { name: 'Platform Name', value: 'TeleMedCare', type: 'text' },
        { name: 'Default Language', value: 'English', type: 'select' },
        { name: 'Time Zone', value: 'UTC-5 (EST)', type: 'select' },
        { name: 'Date Format', value: 'MM/DD/YYYY', type: 'select' }
      ]
    },
    {
      category: 'Consultation',
      settings: [
        { name: 'Max Consultation Duration', value: '60', type: 'number', unit: 'minutes' },
        { name: 'Auto-end Idle Sessions', value: 'true', type: 'boolean' },
        { name: 'Recording Enabled', value: 'false', type: 'boolean' },
        { name: 'Waiting Room Timeout', value: '10', type: 'number', unit: 'minutes' }
      ]
    },
    {
      category: 'Notifications',
      settings: [
        { name: 'Email Notifications', value: 'true', type: 'boolean' },
        { name: 'SMS Notifications', value: 'true', type: 'boolean' },
        { name: 'Push Notifications', value: 'true', type: 'boolean' },
        { name: 'Emergency Alert Threshold', value: '5', type: 'number', unit: 'minutes' }
      ]
    }
  ];

  const securityMetrics = [
    { name: 'Failed Login Attempts', value: 23, status: 'normal', change: '-15%' },
    { name: 'Active Sessions', value: 156, status: 'normal', change: '+8%' },
    { name: 'Data Encryption', value: '100%', status: 'good', change: '0%' },
    { name: 'Security Incidents', value: 0, status: 'good', change: '0%' }
  ];

  const recentActivities = [
    {
      action: 'User Created',
      user: 'john.doe@email.com',
      timestamp: '2024-01-22 11:30 AM',
      details: 'New patient registration'
    },
    {
      action: 'System Updated',
      user: 'System',
      timestamp: '2024-01-22 10:15 AM',
      details: 'Security patch applied'
    },
    {
      action: 'Consultation Completed',
      user: 'Dr. Sarah Johnson',
      timestamp: '2024-01-22 09:45 AM',
      details: 'Patient consultation with John Smith'
    },
    {
      action: 'Emergency Alert',
      user: 'Emergency System',
      timestamp: '2024-01-22 08:30 AM',
      details: 'Emergency alert resolved'
    }
  ];

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'active': return 'text-green-600 bg-green-50 border-green-200';
      case 'inactive': return 'text-red-600 bg-red-50 border-red-200';
      case 'pending': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getRoleColor = (role) => {
    switch (role.toLowerCase()) {
      case 'admin': return 'text-purple-600 bg-purple-50';
      case 'doctor': return 'text-blue-600 bg-blue-50';
      case 'patient': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-gradient-to-r from-slate-500 to-gray-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Settings className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Admin Dashboard</h1>
          <p className="text-xl text-gray-600">System administration and management tools</p>
        </div>

        {/* Admin Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {adminSections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`p-6 rounded-2xl transition-all transform hover:scale-105 text-left ${
                activeSection === section.id
                  ? 'bg-gradient-to-br from-white to-gray-50 shadow-xl border-2 border-slate-200'
                  : 'bg-white shadow-lg hover:shadow-xl'
              }`}
            >
              <div className="w-12 h-12 bg-gradient-to-r from-slate-500 to-gray-600 rounded-xl flex items-center justify-center mb-4">
                <section.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{section.name}</h3>
              <p className="text-sm text-gray-600">{section.description}</p>
            </button>
          ))}
        </div>

        {/* User Management Section */}
        {activeSection === 'user-management' && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-gray-900">User Management</h2>
              <div className="flex space-x-3">
                <button className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-colors">
                  Export Users
                </button>
                <button className="px-4 py-2 bg-slate-500 text-white rounded-lg hover:bg-slate-600 transition-colors">
                  Add New User
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">User</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Role</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Last Login</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Consultations</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4">
                        <div>
                          <p className="font-medium text-gray-900">{user.name}</p>
                          <p className="text-sm text-gray-600">{user.email}</p>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(user.role)}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(user.status)}`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-gray-600 text-sm">{user.lastLogin}</td>
                      <td className="py-4 px-4 font-medium text-gray-900">{user.consultations}</td>
                      <td className="py-4 px-4">
                        <div className="flex space-x-2">
                          <button className="px-3 py-1 bg-blue-50 text-blue-600 rounded text-sm hover:bg-blue-100 transition-colors">
                            Edit
                          </button>
                          <button className="px-3 py-1 bg-red-50 text-red-600 rounded text-sm hover:bg-red-100 transition-colors">
                            {user.status === 'Active' ? 'Suspend' : 'Activate'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* System Configuration Section */}
        {activeSection === 'system-config' && (
          <div className="space-y-8">
            {systemSettings.map((category) => (
              <div key={category.category} className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-6">{category.category} Settings</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {category.settings.map((setting, index) => (
                    <div key={index} className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">{setting.name}</label>
                      {setting.type === 'text' && (
                        <input
                          type="text"
                          defaultValue={setting.value}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                        />
                      )}
                      {setting.type === 'number' && (
                        <div className="flex">
                          <input
                            type="number"
                            defaultValue={setting.value}
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                          />
                          {setting.unit && (
                            <span className="px-3 py-2 bg-gray-100 border border-l-0 border-gray-300 rounded-r-lg text-gray-700">
                              {setting.unit}
                            </span>
                          )}
                        </div>
                      )}
                      {setting.type === 'boolean' && (
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            defaultChecked={setting.value === 'true'}
                            className="h-4 w-4 text-slate-600 focus:ring-slate-500 border-gray-300 rounded"
                          />
                          <span className="ml-2 text-sm text-gray-600">
                            {setting.value === 'true' ? 'Enabled' : 'Disabled'}
                          </span>
                        </div>
                      )}
                      {setting.type === 'select' && (
                        <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent">
                          <option value={setting.value}>{setting.value}</option>
                        </select>
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex justify-end space-x-3">
                  <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                    Reset
                  </button>
                  <button className="px-4 py-2 bg-slate-500 text-white rounded-lg hover:bg-slate-600 transition-colors">
                    Save Changes
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Security Section */}
        {activeSection === 'security' && (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Security Overview</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {securityMetrics.map((metric, index) => (
                  <div key={index} className="p-6 border border-gray-200 rounded-xl">
                    <h3 className="text-sm font-medium text-gray-600 mb-2">{metric.name}</h3>
                    <p className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</p>
                    <p className={`text-xs font-medium ${
                      metric.status === 'good' ? 'text-green-600' : 
                      metric.status === 'normal' ? 'text-blue-600' : 'text-red-600'
                    }`}>
                      {metric.change} from last week
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Security Settings</h2>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Authentication</h3>
                    <div className="space-y-3">
                      <label className="flex items-center">
                        <input type="checkbox" defaultChecked className="h-4 w-4 text-slate-600" />
                        <span className="ml-2 text-gray-700">Two-factor authentication required</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" defaultChecked className="h-4 w-4 text-slate-600" />
                        <span className="ml-2 text-gray-700">Password complexity requirements</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" className="h-4 w-4 text-slate-600" />
                        <span className="ml-2 text-gray-700">Session timeout after inactivity</span>
                      </label>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Data Protection</h3>
                    <div className="space-y-3">
                      <label className="flex items-center">
                        <input type="checkbox" defaultChecked className="h-4 w-4 text-slate-600" />
                        <span className="ml-2 text-gray-700">End-to-end encryption</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" defaultChecked className="h-4 w-4 text-slate-600" />
                        <span className="ml-2 text-gray-700">Data backup encryption</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" defaultChecked className="h-4 w-4 text-slate-600" />
                        <span className="ml-2 text-gray-700">HIPAA compliance monitoring</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Other sections would follow similar patterns */}
        {activeSection === 'notifications' && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Notification Settings</h2>
            <p className="text-gray-600">Configure system-wide notification preferences and templates.</p>
          </div>
        )}

        {activeSection === 'reports' && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">System Reports</h2>
            <p className="text-gray-600">Generate and schedule automated system reports.</p>
          </div>
        )}

        {activeSection === 'maintenance' && (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">System Health</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
                  <div className="flex items-center space-x-2">
                    <Server className="h-5 w-5 text-green-600" />
                    <span className="font-medium text-green-900">Server Status</span>
                  </div>
                  <p className="text-2xl font-bold text-green-700 mt-2">Operational</p>
                  <p className="text-sm text-green-600">Uptime: 99.9%</p>
                </div>
                
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
                  <div className="flex items-center space-x-2">
                    <Database className="h-5 w-5 text-blue-600" />
                    <span className="font-medium text-blue-900">Database</span>
                  </div>
                  <p className="text-2xl font-bold text-blue-700 mt-2">Healthy</p>
                  <p className="text-sm text-blue-600">Response: 45ms</p>
                </div>
                
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                  <div className="flex items-center space-x-2">
                    <Activity className="h-5 w-5 text-yellow-600" />
                    <span className="font-medium text-yellow-900">Performance</span>
                  </div>
                  <p className="text-2xl font-bold text-yellow-700 mt-2">Good</p>
                  <p className="text-sm text-yellow-600">Load: 65%</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-gray-900">{activity.action}</h4>
                      <p className="text-sm text-gray-600">{activity.details}</p>
                      <p className="text-xs text-gray-500">by {activity.user}</p>
                    </div>
                    <span className="text-sm text-gray-500">{activity.timestamp}</span>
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

export default AdminFeatures;