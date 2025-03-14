import { Routes, Route } from 'react-router-dom'; 
import Welcome from './pages/welcome'; 
import Navbar from './components/Navbar'; 
// import Services from './components/services';
import Contact from './pages/Contact';

const App = () => {
  return (
    <>
    <Navbar /> 
      <Routes> 
        <Route path="/" element={<Welcome />} /> 
  
        <Route path="/contact" element={<Contact />} />
      </Routes>
    
    </>
  );
};

export default App;
