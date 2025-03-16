import { Routes, Route } from 'react-router-dom'; 
import  Social from './pages/social'; 
// import Navbar from './components/Navbar'; 
// import Services from './components/services';
import Contact from './pages/Contact';
import Sections from './pages/sections';
import Corporativo from './pages/corporativo';

const App = () => {
  return (
    <>
    {/* <Navbar />  */}
      <Routes> 
        <Route path="/" element={<Sections />} />
        <Route path="/social" element={<Social />} /> 
        <Route path="/contact" element={<Contact />} />
        <Route path="/corporativo" element={<Corporativo />} />
      </Routes>
    </>
  );
};

export default App;
