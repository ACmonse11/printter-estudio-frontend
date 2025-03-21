import { Routes, Route } from 'react-router-dom'; 
import Social from './pages/social';
// import Navbar from './components/Navbar'; 
// import Services from './components/services';
import Contact from './pages/Contact';
import Sections from './pages/sections';
import Corporative from './pages/Corporative';
import Textile from './pages/Textile';

const App = () => {
  return (
    <>
    {/* <Navbar />  */}
      <Routes> 
        <Route path="/" element={<Sections />} />
        <Route path="/social" element={<Social />} /> 
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Corporative" element={<Corporative />} />
        <Route path="/Textile" element={<Textile />} />
      </Routes>
    </>
  );
};

export default App;
