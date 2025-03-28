// import React from "react";

const FormContac = ({ type }: { type: "corporative" | "social" | "Textile" }) => {
  return (
    <div
      id="contacto"
      className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-20 px-6"
    >
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Sección de información con imagen */}
          <div className="relative">
            <img 
              src="https://source.unsplash.com/600x600/?contact,people" 
              alt="Contact Image" 
              className="w-full h-full object-cover"
            />
            
            <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-white p-10">
              <h2 className="text-4xl font-bold mb-4">Contáctanos</h2>
              <p className="text-lg mb-6 leading-relaxed text-center">
                ¿Tienes alguna duda? Nos encantaría escucharte. 
                Déjanos tu mensaje y te responderemos pronto.
              </p>
              
              <div className="space-y-4 text-center">
                <p className="flex items-center justify-center">
                  <span className="material-icons mr-2">email</span>
                  contacto@empresa.com
                </p>
                <p className="flex items-center justify-center">
                  <span className="material-icons mr-2">phone</span>
                  +52 998 155 7847
                </p>
                <p className="flex items-center justify-center">
                  <span className="material-icons mr-2">location_on</span>
                  Calle Ficticia 123, CDMX
                </p>
              </div>
            </div>
          </div>

          {/* Sección del formulario */}
          <div className="p-12">
            <form className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-gray-600 font-medium">Nombre</label>
                  <input 
                    type="text" 
                    id="name"
                    placeholder="Nombre completo"
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gray-400 transition"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="correo" className="block text-gray-600 font-medium">Correo</label>
                  <input 
                    type="email" 
                    id="correo"
                    placeholder="Correo"
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gray-400 transition"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-gray-600 font-medium">Teléfono</label>
                  <input 
                    type="tel" 
                    id="phone"
                    placeholder="Tu teléfono"
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gray-400 transition"
                    required
                  />
                </div>

                {/* Si el formulario es "corporative", mostramos el campo Empresa */}
                {type === "corporative" && (
                  <div>
                    <label htmlFor="company" className="block text-gray-600 font-medium">Empresa</label>
                    <input 
                      type="text" 
                      id="company"
                      placeholder="Nombre de tu empresa"
                      className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gray-400 transition"
                    />
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-gray-600 font-medium">Mensaje</label>
                <textarea 
                  id="message"
                  rows={4}
                  placeholder="Escribe tu mensaje..."
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gray-400 transition"
                  required
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-black hover:bg-gray-800 text-white font-bold py-3 rounded-lg transition duration-300"
              >
                Enviar Mensaje
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormContac;
