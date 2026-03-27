import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sections from './pages/Sections';
import Corporate from './pages/Corporate';
import PrivacyPolicy from './pages/Privacy_Policy';
import Textile from './pages/Textil';
import Articulos from './pages/articulos';
import Displays from './pages/displays';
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
        <Route path="/Corporativo" element={<Corporate />} />
        <Route path="/Textil" element={<Textile />} />
        <Route path="/articulos" element={<Articulos />} />
        <Route path="/Privacy_Policy" element={<PrivacyPolicy />} />
        <Route path="/displays" element={<Displays />} />
        <Route path="/kits" element={<Kits />} />
        <Route path="/tazas" element={<Tazas />} />
        <Route path="/termos" element={<Termos />} />
      </Routes>
      <WhatsappButton />
    </>
  );
};

export default App;