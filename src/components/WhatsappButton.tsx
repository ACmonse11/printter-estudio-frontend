import React from "react";

const WhatsappButton: React.FC = () => {
  const phoneNumber = "5219833110283"; // Número con código de país
  const message = "¡Hola! Estoy interesado en sus servicios.";
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed bottom-6 right-6 flex items-center space-x-2 z-50">
      {/* Texto */}
      <div className="bg-gray-100 shadow-lg rounded-md p-3 text-sm text-gray-700 hover:bg-gray-200 transition">
        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
          ¿Necesitas ayuda? <br /> Chatea con nosotros
        </a>
      </div>

      {/* Botón flotante */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition transform hover:scale-110"
      >
        <i className="fab fa-whatsapp text-2xl"></i>
      </a>
    </div>
  );
};

export default WhatsappButton;
