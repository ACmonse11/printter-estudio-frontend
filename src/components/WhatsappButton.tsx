import React, { useState, useEffect } from "react";

const WhatsappButton: React.FC = () => {
  const phoneNumber = "5219833110283"; // Número con código de país
  const message = "¡Hola! Estoy interesado en sus servicios.";
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  const [showText, setShowText] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowText((prev) => !prev);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 flex items-center space-x-2 z-50">
      {/* Texto (aparece y desaparece con animación) */}
      <div
        className={`bg-gray-100 shadow-lg rounded-md p-3 text-sm text-gray-700 hover:bg-gray-200 transition-opacity duration-700 ${
          showText ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:underline"
        >
          ¿Necesitas ayuda? <br /> Chatea con nosotros
        </a>
      </div>

      {/* Botón flotante (siempre visible) */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 hover:bg-green-600 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg transition transform hover:scale-110"
      >
        <i className="fab fa-whatsapp text-3xl"></i>
      </a>
    </div>
  );
};

export default WhatsappButton;