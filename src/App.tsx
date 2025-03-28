import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Social from './pages/Social';
import Contact from './pages/Contact';
import Sections from './pages/Sections';
import Corporative from './pages/Corporative';
import PrivacyPolicy from './pages/Privacy_Policy';
import Textile from './pages/Textile';
import WhatsappButton from './components/WhatsappButton';
import '@fortawesome/fontawesome-free/css/all.min.css';

const App: React.FC = () => {
  return (
    <>
      {/* <Navbar />  */}
      <Routes> 
        <Route path="/" element={<Sections />} />
        <Route path="/social" element={<Social />} /> 
        <Route path="/contact" element={<Contact />} />
        <Route path="/corporative" element={<Corporative />} />
        <Route path="/textile" element={<Textile />} />
        <Route path="/Privacy_Policy" element={<PrivacyPolicy />} />
      </Routes>

      {/* Botón flotante de WhatsApp */}
      <WhatsappButton />
    </>
  );
};

export default App;
