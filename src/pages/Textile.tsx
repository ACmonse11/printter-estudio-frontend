import { useState } from "react";
import { motion } from "framer-motion";
import portadatextil from "../assets/img/texttil/pagetextile.png";
import tote from "../assets/img/texttil/tote.png";
import shirtwhite from "../assets/img/texttil/shirt.png";
import shirblack from "../assets/img/texttil/shirtblack.png";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FormContac from "../components/contacus";
import Different from "../components/Different";


const Textile = () => {
  const [showMore, setShowMore] = useState(false);

  const handleClick = () => {
    setShowMore(!showMore);
  };

  return (
    <>
      <Navbar />
      {/* Sección de bienvenida */}
      <div
        className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#CCBAB1] to-[#D9D9D9] relative"
        style={{
          backgroundImage: `url(${portadatextil})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black opacity-70"></div>

        <div className="id container mx-auto px-6 py-20 flex flex-col items-center text-white relative z-10">
          <motion.h1
            className="text-5xl lg:text-6xl font-extrabold mb-6 drop-shadow-lg"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl font-extrabold mb-6 drop-shadow-lg">
              Bienvenido a Textil
            </h1>
          </motion.h1>
          <motion.p
            className="text-[20px] text-center mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            Los textiles son esenciales para el uso y el público al que se
            destinan.
          </motion.p>

          <motion.button
            className="bg-transparent text-white px-8 py-4 rounded-lg font-bold text-lg border-2 border-white hover:bg-white hover:text-gray-900 transition duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleClick}
          >
            {showMore ? "Ver Menos" : "Descubre más"}
          </motion.button>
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
            {[tote, shirtwhite, shirblack].map((img, index) => (
              <div
                key={index}
                className="relative rounded-lg overflow-hidden shadow-lg transition-all transform hover:scale-105"
              >
                <img
                  src={img}
                  alt={`Producto ${index}`}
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
      <Different/>

      <div id="servicios" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center px-6">
          <h2 className="text-4xl font-extrabold mb-6 text-[#5b4e4f]">
            Servicios Textil
          </h2>
          <p className="text-xl text-gray-700 mb-12">
            Ofrecemos una variedad de soluciones para satisfacer las necesidades
            de tu empresa, siempre con el objetivo de ayudarte a destacar y
            lograr tus objetivos.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Uniformes corporativos */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Uniformes corporativos
              </h3>
              <p className="text-gray-700 mb-4">
                Empresariales, casuales, industriales, medicos, chef
              </p>
            </div>

            {/* Uniformes deportivos */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Uniformes deportivos
              </h3>
              <p className="text-gray-700 mb-4">Dry fit, full print</p>
            </div>

            {/* Uniformes escolares */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Uniformes escolares
              </h3>
              <p className="text-gray-700 mb-4">Playeras, chamarras, hoodies</p>
            </div>

            {/* Toallas de microfibra */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
              Toallas de microfibra
              </h3>
              <p className="text-gray-700 mb-4">
                Hoteles, eventos deportivos, gimnasios, ecoturismo, spa,
                escuelas de natación, retiros, conciertos
              </p>
            </div>

            {/* Playeras de campaña */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Playeras de campaña
              </h3>
              <p className="text-gray-700 mb-4">
                Playeras de campaña politica o social
              </p>
            </div>

            {/* Lonas */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Lonas
              </h3>
              <p className="text-gray-700 mb-4">
                Impresión Offset en gran formato
              </p>
            </div>

            {/* Bolsas de mantas */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Bolsas de manta
              </h3>
              <p className="text-gray-700 mb-4">Tote bags</p>
            </div>

            {/* Bolsas ecologicas */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Bolsas ecologicas
              </h3>
              <p className="text-gray-700 mb-4">Para publicidad</p>
            </div>
          </div>
        </div>
      </div>
      <FormContac type="Textile"/>
      <Footer/>
    </>
  );
};

export default Textile;
