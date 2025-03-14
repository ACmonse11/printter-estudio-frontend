// src/components/Contacto.jsx
// import React from 'react';

const Contact = () => {
  return (
    <div id="contacto" className="section py-30" style={{ backgroundColor: 'rgb(255, 255, 255)' }}>
      <div className="max-w-4xl mx-auto text-center px-6">
        <h2 className="text-4xl font-bold mb-6" style={{ color: 'rgb(91, 78, 79)' }}>Contacto</h2>
        <p className="text-xl text-gray-700 mb-8">
          Contáctanos para más información sobre nuestros productos y servicios. Estamos aquí para ayudarte con lo que necesites.
        </p>
        
        {/* Formulario de contacto */}
        <form className="bg-white p-8 rounded-lg shadow-md" style={{ border: '2px solid rgb(91, 78, 79)' }}>
          <div className="mb-4">
            <label htmlFor="name" className="block text-lg font-semibold" style={{ color: 'rgb(91, 78, 79)' }}>Nombre</label>
            <input 
              type="text" 
              id="name" 
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
              placeholder="Ingresa tu nombre"
            />
          </div>
          
          <div className="mb-4">
            <label htmlFor="email" className="block text-lg font-semibold" style={{ color: 'rgb(91, 78, 79)' }}>Correo Electrónico</label>
            <input 
              type="email" 
              id="email" 
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
              placeholder="Ingresa tu correo"
            />
          </div>
          
          <div className="mb-4">
            <label htmlFor="message" className="block text-lg font-semibold" style={{ color: 'rgb(91, 78, 79)' }}>Mensaje</label>
            <textarea 
              id="message" 
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
              placeholder="Escribe tu mensaje"
            ></textarea>
          </div>
          
          <button 
            type="submit"
            className="bg-black text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-800 transition"
            style={{ backgroundColor: 'rgb(0, 0, 0)' }}
          >
            Enviar
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
