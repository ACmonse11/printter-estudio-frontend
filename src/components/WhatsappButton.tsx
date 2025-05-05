import React, { useState, useEffect } from "react";

const WhatsappButton: React.FC = () => {
  const phoneNumber = "5219833110283"; 
  const message = "¡Hola! Estoy interesado en sus servicios.";
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  const [showText, setShowText] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowText((prev) => !prev);
    }, 10000);

    return () => clearInterval(interval);  
  }, []);

  const buttonClasses = "bg-green-500 hover:bg-green-600 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg transition transform hover:scale-110";
  const textClasses = "bg-gray-100 shadow-lg rounded-md p-3 text-sm text-gray-700 hover:bg-gray-200 transition-opacity duration-700";

  return (
    <div className="fixed bottom-6 right-6 flex items-center space-x-2 z-50">
      <div
        className={`${textClasses} ${showText ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:underline font-semibold"
          aria-label="Chatea con nosotros por WhatsApp"
        >
          ¿Necesitas ayuda? <br /> Chatea con nosotros
        </a>
      </div>
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClasses}
        aria-label="Ir a WhatsApp"
      >
        <i className="fab fa-whatsapp text-3xl" aria-hidden="true"></i>
      </a>
    </div>
  );
};

export default WhatsappButton;
