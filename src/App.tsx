import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sections from './pages/sections';
import PrivacyPolicy from './pages/Privacy_Policy';
import Textile from './pages/Textil';
import Articulos from './pages/articulos';
import Embalajes from './pages/Embalajes';
import Papeleria from './pages/Papeleria';
import Kits from './pages/kits';
import Tazas from './pages/tazas';
import Termos from './pages/termos';
import WhatsappButton from './components/WhatsappButton';
import '@fortawesome/fontawesome-free/css/all.min.css';

const App: React.FC = () => {
  return (
    <>
      <Routes> 
        <Route path="/" element={<Sections />} />
        <Route path="/Textil" element={<Textile />} />
        <Route path="/Articulos" element={<Articulos />} />
        <Route path="/Privacy_Policy" element={<PrivacyPolicy />} />
        <Route path="/Embalajes" element={<Embalajes />} />
        <Route path="/Papeleria" element={<Papeleria />} />
        <Route path="/Kits" element={<Kits />} />
        <Route path="/Tazas" element={<Tazas />} />
        <Route path="/Termos" element={<Termos />} />
      </Routes>
      <WhatsappButton />
    </>
  );
};

export default App;