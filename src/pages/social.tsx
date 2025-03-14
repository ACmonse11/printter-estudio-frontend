import { useState } from "react";
import { motion } from "framer-motion";
import tote from "../assets/img/TOTEBAG.jpg";
import border from "../assets/img/BORDADOS.jpg";
import fbotones from "../assets/img/FOTOBOTONES.jpg";
import flyers from "../assets/img/FLYERS.jpg";
import Navbar from "../components/Navbar";

const Social = () => {
  const [showMore, setShowMore] = useState(false);

  const handleClick = () => {
    setShowMore(!showMore);
  };

  return (
    <>
    <Navbar/>
      {/* Sección de bienvenida */}
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-gray-900 py-16">
        <motion.div
          className="text-center max-w-4xl p-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-6xl font-extrabold mb-6 drop-shadow-lg">
            Bienvenido a la parte social
          </h1>
          <p className="text-xl mb-6">
            La mejor experiencia en regalos personalizados y soluciones
            exclusivas. Sorprende con un detalle único e inolvidable.
          </p>
          <motion.button
            className="bg-transparent text-gray-900 px-8 py-4 rounded-lg font-bold text-lg border-2 border-gray-900 hover:bg-gray-900 hover:text-white transition duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Descubre más"
            onClick={handleClick}
          >
            {showMore ? "Ver Menos" : "Descubre más"}
          </motion.button>
        </motion.div>

        <motion.div
          className="mt-0 max-w-4xl mx-auto text-center transition-all"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: showMore ? 1 : 0, y: showMore ? 10 : 0 }}
          transition={{ duration: 0.5 }}
        >
          {showMore && (
            <>
              <h2 className="text-4xl font-extrabold mb-4 text-[#5b4e4f]">
                ¿Qué ofrecemos en Social?
              </h2>
              <p className="text-xl text-gray-900 mb-6">
                En Social te ofrecemos una amplia gama de regalos
                personalizados que son perfectos para cualquier ocasión. Desde
                artículos de oficina hasta artículos de lujo, todos nuestros
                productos son exclusivos y están diseñados para sorprender a tus
                seres queridos.
              </p>
              <p className="text-lg text-gray-700">
                Cada producto es personalizado con detalles únicos para
                garantizar que sea el regalo perfecto. ¡Haz que tus momentos
                especiales sean aún más memorables con Printter!
              </p>
            </>
          )}
        </motion.div>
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

      {/* Sección de Productos */}
      <div id="productos" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center px-6">
          <h2 className="text-4xl font-extrabold mb-6 text-[#5b4e4f]">
            Galería de Productos
          </h2>
          <p className="text-xl text-gray-700 mb-12">
            Echa un vistazo a algunos de nuestros productos personalizados más
            populares. Cada uno ha sido diseñado para hacer tu regalo aún más
            especial.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Imagenes de Productos */}
            {[tote, border, fbotones, flyers].map((img, index) => (
              <div
                key={index}
                className="relative rounded-lg overflow-hidden shadow-lg transition-all transform hover:scale-105"
              >
                <img
                  src={img}
                  alt={`Producto ${index }`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex items-center justify-center text-white text-2xl font-bold opacity-0 hover:opacity-100 transition-opacity duration-300">
                  Producto {index + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

       {/* Sección de ¿Por qué somos diferentes? */}
       <div id="diferencia" className="py-16">
        <div className="max-w-7xl mx-auto text-center px-6">
          <motion.h2
            className="text-4xl font-extrabold mb-6 text-[#5b4e4f]"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            ¿Por qué somos diferentes?
          </motion.h2>

          {/* Contenedor de las tarjetas */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            {/* Tarjeta 1 */}
            <motion.div
              className="relative bg-white p-15 rounded-lg shadow-xl hover:shadow-2xl transform transition-all duration-300"
              whileHover={{ scale: 1.05 }}
            >
              <motion.h3
                className="text-2xl font-extrabold text-[#5b4e4f] mb-4"
                initial={{ opacity: 1 }}
                whileHover={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                Personalización Total
              </motion.h3>
              <motion.div
                className="text-gray-700 opacity-0 absolute inset-0 flex items-center justify-center p-4 rounded-lg bg-black"
                whileHover={{ opacity: 20 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-white text-center">
                  Cada uno de nuestros productos puede ser personalizado para
                  adaptarse a tus necesidades, haciendo de cada regalo una pieza
                  única que refleja tu estilo personal.
                </p>
              </motion.div>
            </motion.div>

            {/* Tarjeta 2 */}
            <motion.div
              className="relative bg-white p-15 rounded-lg shadow-xl hover:shadow-2xl transform transition-all duration-300"
              whileHover={{ scale: 1.05 }}
            >
              <motion.h3
                className="text-2xl font-extrabold text-[#5b4e4f] mb-4"
                initial={{ opacity: 1 }}
                whileHover={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                Productos Exclusivos
              </motion.h3>
              <motion.div
                className="text-gray-700 opacity-0 absolute inset-0 flex items-center justify-center p-4 rounded-lg bg-black bg-opacity-70"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-white text-center">
                  Solo trabajamos con materiales de la más alta calidad, lo que
                  garantiza que cada producto no solo sea hermoso, sino también
                  duradero y funcional.
                </p>
              </motion.div>
            </motion.div>

            {/* Tarjeta 3 */}
            <motion.div
              className="relative bg-white p-15 rounded-lg shadow-xl hover:shadow-2xl transform transition-all duration-300"
              whileHover={{ scale: 1.05 }}
            >
              <motion.h3
                className="text-2xl font-extrabold text-[#5b4e4f] mb-4"
                initial={{ opacity: 1 }}
                whileHover={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                Atención al Cliente
              </motion.h3>
              <motion.div
                className="text-gray-700 opacity-0 absolute inset-0 flex items-center justify-center p-4 rounded-lg bg-black bg-opacity-70"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-white text-center">
                  Nos preocupamos por cada uno de nuestros clientes. Te ofrecemos
                  un servicio personalizado que asegura que tengas la mejor
                  experiencia posible al elegir tu regalo.
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Social;
