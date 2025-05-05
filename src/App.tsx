import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Social from './pages/Social';
import Sections from './pages/Sections';
import Corporate from './pages/Corporate';
import PrivacyPolicy from './pages/Privacy_Policy';
import Textile from './pages/Textil';
import WhatsappButton from './components/WhatsappButton';
import '@fortawesome/fontawesome-free/css/all.min.css';

const App: React.FC = () => {
  return (
    <>
      <Routes> 
        <Route path="/" element={<Sections />} />
        <Route path="/Social" element={<Social />} />
        <Route path="/Corporativo" element={<Corporate />} />
        <Route path="/Textil" element={<Textile />} />
        <Route path="/Privacy_Policy" element={<PrivacyPolicy />} />
      </Routes>
      <WhatsappButton />
    </>
  );
};

export default App;