import { useState } from "react";
import { motion } from "framer-motion";
import portadasocial from "../assets/img/social/pagesocial.png";
import stick from "../assets/img/social/stickers.png";
import cardpre from "../assets/img/social/cardpres.png";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Contact from "../components/ContacComponent";

const Social = () => {
  const [showMore, setShowMore] = useState(false);

  const handleClick = () => {
    setShowMore(!showMore);
  };

  return (
    <>
      <Navbar />
      <div
        className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#CCBAB1] to-[#D9D9D9] relative"
        style={{
          backgroundImage: `url(${portadasocial})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Filtro de opacidad sobre la imagen */}
        <div className="absolute inset-0 bg-black opacity-70"></div>{" "}
        {/* Fondo semitransparente */}
        <div className="id container mx-auto px-6 py-20 flex flex-col items-center text-white relative z-10">
          {/* Texto y Botón */}
          <div className="text-center">
            <motion.h1
              className="text-5xl lg:text-6xl font-extrabold mb-6 drop-shadow-lg"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Bienvenido a Social
            </motion.h1>
            <motion.p
              className=" text-[20px] text-center mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
            >
              Encuentra el obsequio perfecto para crear momentos inolvidables,
              detalles únicos que dejarán una huella.
            </motion.p>

            <motion.button
              className="bg-transparent text-white px-8 py-4 rounded-lg font-bold text-lg border-2 border-white hover:bg-white hover:text-gray-900 transition duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleClick}
            >
              {showMore ? "Ver Menos" : "Descubre más"}
            </motion.button>

            {/* <motion.div
          className="mt-0 max-w-4xl mx-auto text-center transition-all"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: showMore ? 1 : 0, y: showMore ? 10 : 0 }}
          transition={{ duration: 0.5 }}
        >
          {showMore && (
            <>
              <h2 classNam
              +oik7uy |23456789o0p'´+trewqa<FDGHJKL vbne="text-4xl font-extrabold mb-4 text-[#5b4e4f]">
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
        </motion.div> */}
          </div>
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
            {[stick, cardpre].map((img, index) => (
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
              className="relative bg-white p-6 rounded-lg shadow-xl hover:shadow-2xl transform transition-all duration-300"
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
                whileHover={{ opacity: 1 }}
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
              className="relative bg-white p-6 rounded-lg shadow-xl hover:shadow-2xl transform transition-all duration-300"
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
              className="relative bg-white p-6 rounded-lg shadow-xl hover:shadow-2xl transform transition-all duration-300"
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
                  Nos preocupamos por cada uno de nuestros clientes. Te
                  ofrecemos un servicio personalizado que asegura que tengas la
                  mejor experiencia posible al elegir tu regalo.
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div id="servicios" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center px-6">
          <h2 className="text-4xl font-extrabold mb-6 text-[#5b4e4f]">
            Servicios Social
          </h2>
          <p className="text-xl text-gray-700 mb-12">
            Ofrecemos una variedad de soluciones para satisfacer las necesidades
            de tu empresa, siempre con el objetivo de ayudarte a destacar y
            lograr tus objetivos.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Kit */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Kits
              </h3>
              <p className="text-gray-700 mb-4">
                Para eventos xv años, graduaciones, fiestas
              </p>
            </div>

            {/* Gorras */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Gorras
              </h3>
              <p className="text-gray-700 mb-4">Personalizadas</p>
            </div>

            {/* Playeras */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Playeras
              </h3>
              <p className="text-gray-700 mb-4">Algodon, dryfit, polo</p>
            </div>

            {/* Artículos de bodas */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Artículos de bodas
              </h3>
              <p className="text-gray-700 mb-4">
                Tote bags, copas, llaveros, pantuflas, chanclas
              </p>
            </div>

            {/* Termos */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Termos
              </h3>
              <p className="text-gray-700 mb-4">
                Tazas, tequileros, copas, vasos
              </p>
            </div>

            {/* Tags */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Tags
              </h3>
              <p className="text-gray-700 mb-4">Etiquetas para tus productos</p>
            </div>

            {/* Stickers */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Stickers
              </h3>
              <p className="text-gray-700 mb-4">Escolares o sociales</p>
            </div>

            {/* Papelería social */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Papelería social
              </h3>
              <p className="text-gray-700 mb-4">
                Invitaciones, tarjetas, chip bags, cake toppers, menús,
                etiquetas de vino
              </p>
            </div>

            {/* Agendas */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Agendas
              </h3>
              <p className="text-gray-700 mb-4">
                Para fin de año, personalizada
              </p>
            </div>

            {/* Cajas personalizadas */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Cajas personalizadas
              </h3>
              <p className="text-gray-700 mb-4">para bodas o dulceros</p>
            </div>

            {/* Welcome bags */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Welcome bags
              </h3>
              <p className="text-gray-700 mb-4">
                Tote bags de cualquier tamaño
              </p>
            </div>

            {/* Otros */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Otros
              </h3>
              <p className="text-gray-700 mb-4">
                Rompecabezas, relojes, sabanas, calcetines, calendarios,
                botellas de vino
              </p>
            </div>
          </div>
        </div>
      </div>
      <Contact/>
      <Footer/>
    </>
  );
};

export default Social;
