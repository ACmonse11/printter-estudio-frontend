import { useState } from "react";
import { motion } from "framer-motion";
import portadacor from "../assets/img/corporative/pagecorporative.png";
import kit5 from "../assets/img/corporative/kit5.png";
import kit1 from "../assets/img/corporative/kit1.png";
import kit7 from "../assets/img/corporative/kit7.png";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ComponentContac from "../components/ComponetContact";

const Corporative = () => {
  const [showMore, setShowMore] = useState(false);

  const handleClick = () => {
    setShowMore(!showMore);
  };

  return (
    <>
      <Navbar />
      {/* Sección de bienvenida */}
      <div
        className="min-h-screen flex items-center justify-center bg-gray-100 text-gray-900 py-16"
        style={{
          backgroundImage: `url(${portadacor})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black opacity-70"></div>

        <div className="id container mx-auto px-6 py-20 flex flex-col items-center text-white relative z-10">
          <div className="text-center">
            <motion.h1
              className="text-5xl lg:text-6xl font-extrabold mb-6 drop-shadow-lg"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Promocionales Corporativo
            </motion.h1>

            <motion.p
              className="text-[20px] text-center mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
            >
              Descubre cómo un detalle puede mejorar la relación y experiencia
              con tus clientes, proveedores e invitados.{" "}
            </motion.p>

            <motion.button
              className="bg-transparent text-white px-8 py-4 rounded-lg font-bold text-lg border-2 border-white hover:bg-white hover:text-gray-900 transition duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleClick}
            >
              Ver mas
            </motion.button>

            {/* <motion.div
          className="mt-0 max-w-4xl mx-auto text-center transition-all"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: showMore ? 1 : 0, y: showMore ? 10 : 0 }}
          >
          {showMore && (
            <>
              <h2 className="text-4xl font-extrabold mb-4" text-white>
                ¿Qué ofrecemos en Corporativo?
              </h2>
              <p className="text-xl text-white-900 mb-6">
                En Corporativo te ofrecemos una amplia gama de regalos
                personalizados que son perfectos para cualquier ocasión. Desde
                artículos de oficina hasta artículos de lujo, todos nuestros
                productos son exclusivos y están diseñados para sorprender a tus
                seres queridos.
              </p>
              <p className="text-lg text-white-700">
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

      <div id="productos" className="py-16">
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
            {/* Imágenes de Productos */}
            {[kit5, kit1, kit7].map((img, index) => (
              <div
                key={index}
                className="relative rounded-lg overflow-hidden shadow-lg transition-all transform hover:scale-105"
              >
                {/* Contenedor de la imagen */}
                <div
                  className="w-full h-64 bg-cover bg-center"
                  style={{ backgroundImage: `url(${img})` }}
                >
                  {/* Capa de superposición */}
                  <div className="absolute inset-0">Producto {index + 1}</div>
                </div>

                {/* Botón debajo de la imagen */}
                <div className="mt-4 px-6 pb-4 cursor-pointer">
                  <button className="bg-[#5b4e4f]  text-white py-2 px-6 rounded-lg font-bold text-lg hover:bg-[#3c3332] transition duration-300 w-full">
                    Ver Catálogo
                  </button>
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
            className="text-4xl font-extrabold text-blacks mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            ¿Por qué somos diferentes?
          </motion.h2>

          {/* Contenedor de las tarjetas */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            {/* Tarjeta 1 */}
            <div className="relative bg-[#ffffff] p-12 rounded-lg shadow-xl hover:shadow-2xl transform transition-all duration-500 ease-in-out">
              <div className="absolute top-[-40px] left-[-40px] w-20 h-20 bg-[#5b4e4f] text-white rounded-full flex items-center justify-center border-4 border-white">
                <i className="fas fa-cogs text-2xl"></i>{" "}
                {/* Icono de personalización */}
              </div>
              <motion.h3
                className="text-3xl font-extrabold text-[#5b4e4f] mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                Personalización Total
              </motion.h3>
              <motion.div
                className="text-gray-800 opacity-0 absolute inset-0 flex items-center justify-center p-6 rounded-lg bg-black bg-opacity-70"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-white text-center text-xl px-8">
                  Haz de cada regalo una obra única. Personaliza nuestros
                  productos según tu estilo y tus necesidades.
                </p>
              </motion.div>
            </div>

            {/* Tarjeta 2 */}
            <div className="relative bg-[#ffffff] p-12 rounded-lg shadow-xl hover:shadow-2xl transform transition-all duration-500 ease-in-out">
              <div className="absolute top-[-40px] left-[-40px] w-20 h-20 bg-[#5b4e4f] text-white rounded-full flex items-center justify-center border-4 border-white">
                <i className="fas fa-gift text-2xl"></i>{" "}
                {/* Icono de productos exclusivos */}
              </div>
              <motion.h3
                className="text-3xl font-extrabold text-[#5b4e4f] mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                Productos Exclusivos
              </motion.h3>
              <motion.div
                className="text-gray-800 opacity-0 absolute inset-0 flex items-center justify-center p-6 rounded-lg bg-black bg-opacity-70"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-white text-center text-xl px-8">
                  Materiales de alta calidad que no solo se ven increíbles, sino
                  que duran y ofrecen funcionalidad sin igual.
                </p>
              </motion.div>
            </div>

            {/* Tarjeta 3 */}
            <div className="relative bg-[#ffffff] p-12 rounded-lg shadow-xl hover:shadow-2xl transform transition-all duration-500 ease-in-out">
              <div className="absolute top-[-40px] left-[-40px] w-20 h-20 bg-[#5b4e4f] text-white rounded-full flex items-center justify-center border-4 border-white">
                <i className="fas fa-headset text-2xl"></i>{" "}
                {/* Icono de atención al cliente */}
              </div>
              <motion.h3
                className="text-3xl font-extrabold text-[#5b4e4f] mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                Atención al Cliente
              </motion.h3>
              <motion.div
                className="text-gray-800 opacity-0 absolute inset-0 flex items-center justify-center p-6 rounded-lg bg-black bg-opacity-70"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-white text-center text-xl px-8">
                  Un servicio excepcional. Cada cliente es especial para
                  nosotros, y queremos que tu experiencia sea perfecta.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Sección de Servicios Corporativos */}
      <div id="servicios" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center px-6">
          <h2 className="text-4xl font-extrabold mb-6 text-[#5b4e4f]">
            Servicios Corporativos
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
                Nos encargamos de armar todos los kits que necesites, para que
                puedas dedicarte a lo que realmente importa.
              </p>
            </div>

            {/* Reconocimientos */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Reconocimientos
              </h3>
              <p className="text-gray-700 mb-4">
                Herramientas importantes que ayudan a las personas a sentirse
                valoradas por su organización y aumentan el compromiso y el
                rendimiento de los colaboradores.
              </p>
            </div>

            {/* Agendas */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Agendas
              </h3>
              <p className="text-gray-700 mb-4">
                Desde un regalo de bienvenida hasta para tus eventos más
                importantes.
              </p>
            </div>

            {/* Artículos promocionales */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Artículos Promocionales
              </h3>
              <p className="text-gray-700 mb-4">
                Ofrecemos una selección de artículos que fortalezcan la
                identidad de las marcas.
              </p>
            </div>

            {/* Papelería Corporativa */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Papelería Corporativa
              </h3>
              <p className="text-gray-700 mb-4">
                Ofrecemos papelería con los elementos gráficos que tienen como
                objetivo principal representar a la empresa en un tono
                profesional.
              </p>
            </div>

            {/* Regalos Corporativos */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Regalos Corporativos
              </h3>
              <p className="text-gray-700 mb-4">
                Personalizamos cada detalle con la identidad de tu empresa.
              </p>
            </div>

            {/* Cajas Personalizadas */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Cajas Personalizadas
              </h3>
              <p className="text-gray-700 mb-4">
                Creamos cajas, empaques y complementos que son perfectos para
                que nuestros clientes realicen sus envíos de manera segura y
                reflejando la personalidad de cada marca.
              </p>
            </div>

            {/* Señalética */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-extrabold text-[#5b4e4f] mb-4">
                Señalética
              </h3>
              <p className="text-gray-700 mb-4">
                Ofrecemos servicio de impresión de señalización y decoración
                para empresas y comercios.
              </p>
            </div>
          </div>
        </div>
      </div>
      <ComponentContac />

      <Footer />
    </>
  );
};

export default Corporative;
