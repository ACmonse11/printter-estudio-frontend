// src/components/Contacto.jsx
// import React from 'react';

const Contact = () => {
  return (
    <div
      id="contacto"
      className="section py-16 bg-white"
    >
      <div className="max-w-4xl mx-auto text-center px-6">
        <h2 className="text-4xl font-extrabold text-gray-800 mb-6">Contáctanos</h2>
        <p className="text-xl text-gray-700 mb-12">
          Promedio de respuesta: 3 horas
        </p>

        {/* Formulario de contacto */}
        <form
          className="bg-white p-8 rounded-lg shadow-lg border border-gray-200"
          style={{ border: '2px solid rgba(0, 0, 0, 0.1)' }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label
                htmlFor="name"
                className="block text-lg font-semibold text-gray-700 mb-2"
              >
                Nombre
              </label>
              <input
                type="text"
                id="name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400 transition duration-300"
                placeholder="Ingresa tu nombre"
                required
              />
            </div>

            <div>
              <label
                htmlFor="lastname"
                className="block text-lg font-semibold text-gray-700 mb-2"
              >
                Apellido
              </label>
              <input
                type="text"
                id="lastname"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400 transition duration-300"
                placeholder="Ingresa tu apellido"
                required
              />
            </div>
          </div>

          <div className="mb-6">
            <label
              htmlFor="email"
              className="block text-lg font-semibold text-gray-700 mb-2"
            >
              Correo Electrónico
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400 transition duration-300"
              placeholder="Ingresa tu correo electrónico"
              required
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="phone"
              className="block text-lg font-semibold text-gray-700 mb-2"
            >
              Teléfono
            </label>
            <input
              type="tel"
              id="phone"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400 transition duration-300"
              placeholder="Ingresa tu número de teléfono"
              required
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="company"
              className="block text-lg font-semibold text-gray-700 mb-2"
            >
              Empresa
            </label>
            <input
              type="text"
              id="company"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400 transition duration-300"
              placeholder="Ingresa el nombre de tu empresa"
              required
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="message"
              className="block text-lg font-semibold text-gray-700 mb-2"
            >
                Motivo de Contacto
            </label>
            <textarea
              id="message"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400 transition duration-300"
              placeholder="Escribe tu mensaje"
              required
            ></textarea>
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="bg-teal-600 text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-teal-700 transition duration-300"
            >
              Enviar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
