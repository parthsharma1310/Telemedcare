import React, { useState } from 'react';
import { Pill, Search, ShoppingCart, Truck, CheckCircle, Clock, MapPin, Star } from 'lucide-react';

const PharmacyIntegration = () => {
  const [activeTab, setActiveTab] = useState('medications');
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState([]);

  const medications = [
    {
      id: 1,
      name: 'Amoxicillin 500mg',
      type: 'Antibiotic',
      price: 12.99,
      inStock: true,
      prescription: true,
      rating: 4.5,
      image: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=200',
      description: 'Broad-spectrum antibiotic for bacterial infections'
    },
    {
      id: 2,
      name: 'Ibuprofen 200mg',
      type: 'Pain Relief',
      price: 8.99,
      inStock: true,
      prescription: false,
      rating: 4.3,
      image: 'https://images.pexels.com/photos/3683051/pexels-photo-3683051.jpeg?auto=compress&cs=tinysrgb&w=200',
      description: 'Anti-inflammatory pain reliever'
    },
    {
      id: 3,
      name: 'Lisinopril 10mg',
      type: 'Blood Pressure',
      price: 15.50,
      inStock: false,
      prescription: true,
      rating: 4.7,
      image: 'https://images.pexels.com/photos/3683071/pexels-photo-3683071.jpeg?auto=compress&cs=tinysrgb&w=200',
      description: 'ACE inhibitor for hypertension'
    },
    {
      id: 4,
      name: 'Vitamin D3 1000 IU',
      type: 'Supplement',
      price: 19.99,
      inStock: true,
      prescription: false,
      rating: 4.6,
      image: 'https://images.pexels.com/photos/3683098/pexels-photo-3683098.jpeg?auto=compress&cs=tinysrgb&w=200',
      description: 'Essential vitamin D supplement'
    }
  ];

  const prescriptions = [
    {
      id: 1,
      doctorName: 'Dr. Sarah Johnson',
      date: '2024-01-20',
      medications: ['Amoxicillin 500mg', 'Ibuprofen 200mg'],
      status: 'Ready for pickup',
      pharmacy: 'HealthMart Pharmacy'
    },
    {
      id: 2,
      doctorName: 'Dr. Michael Chen',
      date: '2024-01-15',
      medications: ['Lisinopril 10mg'],
      status: 'Processing',
      pharmacy: 'City Pharmacy'
    }
  ];

  const orders = [
    {
      id: 1,
      orderNumber: 'ORD-2024-001',
      date: '2024-01-22',
      items: ['Vitamin D3 1000 IU', 'Ibuprofen 200mg'],
      total: 28.98,
      status: 'Delivered',
      trackingNumber: 'TRK123456789'
    },
    {
      id: 2,
      orderNumber: 'ORD-2024-002',
      date: '2024-01-18',
      items: ['Amoxicillin 500mg'],
      total: 12.99,
      status: 'In Transit',
      trackingNumber: 'TRK987654321'
    }
  ];

  const filteredMedications = medications.filter(med =>
    med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    med.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToCart = (medication) => {
    const existingItem = cart.find(item => item.id === medication.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === medication.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...medication, quantity: 1 }]);
    }
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'delivered': return 'text-green-600 bg-green-50 border-green-200';
      case 'in transit': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'processing': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'ready for pickup': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Pill className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Pharmacy Integration</h1>
          <p className="text-xl text-gray-600">Prescription management, ordering, and delivery tracking</p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center mb-8">
          <div className="flex bg-gray-100 rounded-xl p-1">
            {[
              { id: 'medications', label: 'Medications', icon: Pill },
              { id: 'prescriptions', label: 'Prescriptions', icon: CheckCircle },
              { id: 'orders', label: 'Order History', icon: Truck }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-white shadow-md text-yellow-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Medications Tab */}
        {activeTab === 'medications' && (
          <div className="space-y-8">
            {/* Search Bar */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="relative">
                <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search medications..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Medication Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredMedications.map((medication) => (
                <div key={medication.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <img
                    src={medication.image}
                    alt={medication.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{medication.name}</h3>
                      {medication.prescription && (
                        <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                          Rx
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-yellow-600 font-medium mb-2">{medication.type}</p>
                    <p className="text-gray-600 text-sm mb-3">{medication.description}</p>
                    
                    <div className="flex items-center mb-3">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">{medication.rating}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-2xl font-bold text-yellow-600">${medication.price}</p>
                        <p className={`text-xs ${medication.inStock ? 'text-green-600' : 'text-red-600'}`}>
                          {medication.inStock ? 'In Stock' : 'Out of Stock'}
                        </p>
                      </div>
                      <button
                        onClick={() => addToCart(medication)}
                        disabled={!medication.inStock}
                        className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-lg font-medium hover:from-yellow-600 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Shopping Cart */}
            {cart.length > 0 && (
              <div className="fixed bottom-6 right-6 bg-white rounded-2xl shadow-xl p-6 max-w-md max-h-96 overflow-y-auto">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Shopping Cart</h3>
                  <ShoppingCart className="h-5 w-5 text-yellow-600" />
                </div>
                
                <div className="space-y-3 mb-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between items-center text-sm">
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-gray-600">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
                
                <div className="border-t pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-semibold">Total:</span>
                    <span className="text-2xl font-bold text-yellow-600">${getCartTotal().toFixed(2)}</span>
                  </div>
                  <button className="w-full py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-xl font-semibold hover:from-yellow-600 hover:to-orange-600 transition-colors">
                    Checkout
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Prescriptions Tab */}
        {activeTab === 'prescriptions' && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Your Prescriptions</h2>
            
            <div className="space-y-6">
              {prescriptions.map((prescription) => (
                <div key={prescription.id} className="p-6 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Prescription #{prescription.id}</h3>
                      <p className="text-gray-600">Prescribed by {prescription.doctorName}</p>
                      <p className="text-sm text-gray-500">Date: {new Date(prescription.date).toLocaleDateString()}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(prescription.status)}`}>
                      {prescription.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Medications:</h4>
                      <ul className="space-y-1">
                        {prescription.medications.map((med, index) => (
                          <li key={index} className="text-gray-600 text-sm">• {med}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <MapPin className="h-4 w-4" />
                      <span>{prescription.pharmacy}</span>
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    <button className="px-4 py-2 bg-yellow-50 text-yellow-600 rounded-lg hover:bg-yellow-100 transition-colors">
                      View Details
                    </button>
                    {prescription.status === 'Ready for pickup' && (
                      <button className="px-4 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors">
                        Mark as Picked Up
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Order History Tab */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Order History</h2>
            
            <div className="space-y-6">
              {orders.map((order) => (
                <div key={order.id} className="p-6 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{order.orderNumber}</h3>
                      <p className="text-gray-600">Order Date: {new Date(order.date).toLocaleDateString()}</p>
                      <p className="text-sm text-gray-500">Tracking: {order.trackingNumber}</p>
                    </div>
                    <div className="text-right">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                      <p className="text-2xl font-bold text-yellow-600 mt-2">${order.total}</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">Items:</h4>
                    <ul className="space-y-1">
                      {order.items.map((item, index) => (
                        <li key={index} className="text-gray-600 text-sm">• {item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex space-x-3">
                    <button className="flex items-center space-x-2 px-4 py-2 bg-yellow-50 text-yellow-600 rounded-lg hover:bg-yellow-100 transition-colors">
                      <Truck className="h-4 w-4" />
                      <span>Track Package</span>
                    </button>
                    <button className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors">
                      Reorder
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Features */}
        <div className="mt-16">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">Pharmacy Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Easy Refills</h3>
              <p className="text-gray-600">Simple prescription refills with automatic reminders</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Free delivery on orders over $35 with tracking</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Pill className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Quality Assured</h3>
              <p className="text-gray-600">Licensed pharmacies with genuine medications</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PharmacyIntegration;