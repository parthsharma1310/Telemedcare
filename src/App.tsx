import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import UserRegistration from './pages/UserRegistration';
import VideoConsultation from './pages/VideoConsultation';
import AISymptomDetection from './pages/AISymptomDetection';
import LaboratoryModule from './pages/LaboratoryModule';
import PharmacyIntegration from './pages/PharmacyIntegration';
import SpecialCare from './pages/SpecialCare';
import Analytics from './pages/Analytics';
import AdminFeatures from './pages/AdminFeatures';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
        <Navbar />
        <main className="pt-16">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/register" element={<UserRegistration />} />
            <Route path="/consultation" element={<VideoConsultation />} />
            <Route path="/symptom-detection" element={<AISymptomDetection />} />
            <Route path="/laboratory" element={<LaboratoryModule />} />
            <Route path="/pharmacy" element={<PharmacyIntegration />} />
            <Route path="/special-care" element={<SpecialCare />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/admin" element={<AdminFeatures />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;