import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const ServicesSection = () => {
  return (

    <div className="py-20">
      <div className="max-w-7xl mx-auto text-center px-6">
        <h2 className="text-4xl font-extrabold mb-6 text-gray-900">
          Nuestros Servicios
        </h2>
        <p className="text-lg ttext-gray-900 mb-12">
          Ofrecemos soluciones personalizadas en diversas áreas para cubrir todas tus necesidades.
        </p>

        {/* Contenedor de las categorías */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Social */}
          
          <motion.div
  whileHover={{ scale: 1.05 }}
  className="relative bg-white p-10 rounded-lg shadow-lg border-l-8 border-[#5b4e4f] text-center hover:shadow-2xl transition-all overflow-hidden"
>
              <Link
              to="/social"
              className="text-teal-600 font-semibold"
            >
           <motion.h3
    className="text-2xl font-bold text-gray-900 mb-4"
    initial={{ opacity: 1 }}
    whileHover={{ opacity: 0 }}
    transition={{ duration: 0.3 }}
  >
    Social
  </motion.h3>
  <motion.p
    className="text-gray-700 mb-4"
    initial={{ opacity: 1 }}
    whileHover={{ opacity: 0 }}
    transition={{ duration: 0.3 }}
  >
      TEXTO DE SOCIAL 
  </motion.p>
  <motion.div
    className="opacity-0 absolute inset-0 flex items-center justify-center bg-black bg-opacity-70 transition-opacity"
    whileHover={{ opacity: 1 }}
    transition={{ duration: 0.4 }}
  >
    {/* Imagen visible al hacer hover */}
    <motion.img
      src="/src/assets/img/PORTADA SOCIAL.jpg"
      alt="Textil"
      className="w-full h-full object-cover rounded-lg"
      initial={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      transition={{ duration: 0.3 }}
    />
  </motion.div>

  {/* Enlace */}
  <motion.div
    initial={{ opacity: 1 }}
    whileHover={{ opacity: 0 }}
    transition={{ duration: 0.3 }}
  >
  </motion.div>
          
            </Link>
          </motion.div>

          {/* Corporativo */}
          <motion.div
  whileHover={{ scale: 1.05 }}
  className="relative bg-white p-10 rounded-lg shadow-lg border-l-8 border-[#5b4e4f] text-center hover:shadow-2xl transition-all overflow-hidden"
>
  <Link to="/corporativo" className="text-teal-600 font-semibold">
  {/* Contenido principal */}
  <motion.h3
    className="text-2xl font-bold text-gray-900 mb-4"
    initial={{ opacity: 1 }}
    whileHover={{ opacity: 0 }}
    transition={{ duration: 0.3 }}
  >
    Corporativo
  </motion.h3>

  <motion.p
    className="text-gray-700 mb-4"
    initial={{ opacity: 1 }}
    whileHover={{ opacity: 0 }}
    transition={{ duration: 0.3 }}
  >
      Potencia tu marca con regalos y artículos promocionales diseñados para empresas.
  </motion.p>

  <motion.div
    className="opacity-0 absolute inset-0 flex items-center justify-center bg-black bg-opacity-70 transition-opacity"
    whileHover={{ opacity: 1 }}
    transition={{ duration: 0.4 }}
  >
    {/* Imagen visible al hacer hover */}
    <motion.img
      src="/src/assets/img/PORTADA CORPORATIVO.jpg"
      alt="Textil"
      className="w-full h-full object-cover rounded-lg"
      initial={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      transition={{ duration: 0.3 }}
    />
  </motion.div>

  {/* Enlace */}
  <motion.div
    initial={{ opacity: 1 }}
    whileHover={{ opacity: 0 }}
    transition={{ duration: 0.3 }}
  >
   
  </motion.div>
  </Link>
</motion.div>
       

          {/* Textil */}
          <motion.div
  whileHover={{ scale: 1.05 }}
  className="relative bg-white p-10 rounded-lg shadow-lg border-l-8 border-[#5b4e4f] text-center hover:shadow-2xl transition-all overflow-hidden"
>
  {/* Contenido principal */}
  <motion.h3
    className="text-2xl font-bold text-gray-900 mb-4"
    initial={{ opacity: 1 }}
    whileHover={{ opacity: 0 }}
    transition={{ duration: 0.3 }}
  >
    Textil
  </motion.h3>

  <motion.p
    className="text-gray-700 mb-4"
    initial={{ opacity: 1 }}
    whileHover={{ opacity: 0 }}
    transition={{ duration: 0.3 }}
  >
    Personaliza prendas y accesorios con la mejor calidad en bordados y estampados.
  </motion.p>

  <motion.div
    className="opacity-0 absolute inset-0 flex items-center justify-center bg-black bg-opacity-70 transition-opacity"
    whileHover={{ opacity: 1 }}
    transition={{ duration: 0.4 }}
  >
    {/* Imagen visible al hacer hover */}
    <motion.img
      src="/src/assets/img/PORTADA TEXTIL.jpg"
      alt="Textil"
      className="w-full h-full object-cover rounded-lg"
      initial={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      transition={{ duration: 0.3 }}
    />
  </motion.div>

  {/* Enlace */}
  <motion.div
    initial={{ opacity: 1 }}
    whileHover={{ opacity: 0 }}
    transition={{ duration: 0.3 }}
  >
  </motion.div>
</motion.div>


        </div>
      </div>
       {/* Sección de Nosotros */}
       <div id="nosotros" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto text-center px-6">
          <h2 className="text-4xl font-extrabold mb-6 text-[#5b4e4f]">
            ¿Quiénes somos?
          </h2>
          <p className="text-xl text-gray-700 mb-6">
            En Printter, somos un equipo apasionado por crear experiencias
            únicas a través de productos personalizados. Creemos que cada regalo
            tiene el poder de emocionar y conectar a las personas de una manera
            especial. Nuestro compromiso es ofrecer soluciones creativas y
            originales que hagan cada momento memorable.
          </p>
          <p className="text-lg text-gray-600">
            Con una amplia variedad de opciones y un enfoque en la calidad,
            Printter se dedica a entregar productos excepcionales que cumplan
            con tus expectativas y más. ¡Gracias por elegirnos para hacer tus
            momentos aún más especiales!
          </p>
        </div>
      </div>

    </div>
    
  );
  
};

export default ServicesSection;
