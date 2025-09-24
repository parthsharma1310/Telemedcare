import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Video, 
  Brain, 
  TestTube, 
  Pill, 
  Heart, 
  Users, 
  BarChart3, 
  Settings,
  ArrowRight,
  Shield,
  Clock,
  Award
} from 'lucide-react';

const HomePage = () => {
  const modules = [
    {
      title: 'User Registration',
      description: 'Secure patient registration with document verification and profile management',
      icon: Users,
      path: '/register',
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Video Consultation',
      description: 'Connect with healthcare professionals through secure video calls',
      icon: Video,
      path: '/consultation',
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'AI Symptom Detection',
      description: 'Intelligent symptom analysis and preliminary diagnosis assistance',
      icon: Brain,
      path: '/symptom-detection',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Laboratory Module',
      description: 'Test catalog, report delivery, and sample collection management',
      icon: TestTube,
      path: '/laboratory',
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'Pharmacy Integration',
      description: 'Prescription management, medicine tracking, and delivery services',
      icon: Pill,
      path: '/pharmacy',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      title: 'Special Care',
      description: 'Maternal care, elderly care, and emergency alert systems',
      icon: Heart,
      path: '/special-care',
      color: 'from-teal-500 to-green-500'
    },
    {
      title: 'Analytics & Reports',
      description: 'Patient analytics, performance metrics, and comprehensive reporting',
      icon: BarChart3,
      path: '/analytics',
      color: 'from-purple-500 to-violet-500'
    },
    {
      title: 'Admin Features',
      description: 'User management, system configuration, and administrative controls',
      icon: Settings,
      path: '/admin',
      color: 'from-slate-500 to-gray-600'
    }
  ];

  const features = [
    {
      icon: Shield,
      title: 'Secure & Compliant',
      description: 'HIPAA compliant with end-to-end encryption'
    },
    {
      icon: Clock,
      title: '24/7 Availability',
      description: 'Round-the-clock healthcare access'
    },
    {
      icon: Award,
      title: 'Expert Care',
      description: 'Certified healthcare professionals'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-600 via-blue-600 to-purple-600 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Comprehensive
            <span className="block bg-gradient-to-r from-green-300 to-blue-300 bg-clip-text text-transparent">
              Telemedicine Platform
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-green-100 max-w-3xl mx-auto">
            Advanced healthcare solutions with AI-powered diagnostics, secure video consultations, 
            and integrated laboratory and pharmacy services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="px-8 py-4 bg-white text-green-600 rounded-xl font-semibold hover:bg-green-50 transition-colors shadow-lg"
            >
              Get Started
            </Link>
            <Link
              to="/consultation"
              className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-green-600 transition-colors"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose TeleMedCare?</h2>
            <p className="text-xl text-gray-600">Advanced technology meets compassionate care</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-2xl bg-gradient-to-br from-green-50 to-blue-50 hover:shadow-lg transition-shadow">
                <div className="mx-auto w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl flex items-center justify-center mb-4">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Complete Healthcare Ecosystem</h2>
            <p className="text-xl text-gray-600">Integrated modules for comprehensive care management</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {modules.map((module, index) => (
              <Link
                key={index}
                to={module.path}
                className="group block p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${module.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <module.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{module.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{module.description}</p>
                <div className="flex items-center text-blue-600 group-hover:text-blue-700">
                  <span className="text-sm font-medium">Learn More</span>
                  <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-green-100">
            Join thousands of patients who trust TeleMedCare for their healthcare needs
          </p>
          <Link
            to="/register"
            className="inline-flex items-center px-8 py-4 bg-white text-green-600 rounded-xl font-semibold hover:bg-green-50 transition-colors shadow-lg"
          >
            Register Now
            <ArrowRight className="h-5 w-5 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;