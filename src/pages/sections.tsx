import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import logne from "../assets/img/LOGO-NEGRO.png";
import Footer from "../components/Footer";

const ServicesSection = () => {
  return (
    <>
      {/* Contenedor principal */}
      <div className="py-12 bg-gray-50">
        {/* Sección del logo y título */}
        <div className="max-w-6xl mx-auto text-center px-6">
          <div className="flex justify-center mb-6">
            <img src={logne} alt="Printter-Studios" className="w-40 md:w-48 lg:w-56" />
          </div>
          <h2 className="text-4xl font-extrabold text-gray-900">Nuestros Servicios</h2>
          <p className="text-lg text-gray-700 mt-4 max-w-3xl mx-auto">
            Ofrecemos soluciones personalizadas en diversas áreas para cubrir todas tus necesidades.
          </p>
        </div>

        {/* Contenedor de servicios */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-6">
          {/* Tarjeta de servicio */}
          {[
            { title: "Social", text: "TEXTO DE SOCIAL", link: "/social", img: "/src/assets/img/PORTADA-SOCIAL.jpg" },
            { title: "Corporativo", text: "Potencia tu marca con regalos promocionales.", link: "/corporative", img: "/src/assets/img/PORTADA-CORPORATIVO.jpg" },
            { title: "Textil", text: "Personaliza prendas con la mejor calidad.", link: "/Textile", img: "/src/assets/img/PORTADA-TEXTIL.jpg" }
          ].map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="relative bg-white p-8 rounded-lg shadow-lg border-l-8 border-[#5b4e4f] text-center hover:shadow-2xl transition-all overflow-hidden"
            >
              <Link to={service.link} className="block">
                {/* Contenido principal */}
                <motion.h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</motion.h3>
                <motion.p className="text-gray-700 mb-4">{service.text}</motion.p>

                {/* Imagen oculta que aparece al pasar el mouse */}
                <motion.div
                  className="opacity-0 absolute inset-0 flex items-center justify-center bg-black bg-opacity-70 transition-opacity"
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <motion.img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-full object-cover rounded-lg"
                    initial={{ scale: 1 }}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Sección informativa */}
        {[
          {
            id: "nosotros",
            title: "¿Quiénes somos?",
            text1:
              "En Printter, somos un equipo apasionado por crear experiencias únicas a través de productos personalizados. Creemos que cada regalo tiene el poder de emocionar y conectar a las personas de una manera especial.",
            text2:
              "Con una amplia variedad de opciones y un enfoque en la calidad, Printter se dedica a entregar productos excepcionales que cumplan con tus expectativas y más. ¡Gracias por elegirnos para hacer tus momentos aún más especiales!"
          },
          {
            id: "mision",
            title: "Misión",
            text1:
              "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta recusandae at eum eligendi enim asperiores.",
            text2:
              "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla quaerat recusandae nisi dolores."
          },
          {
            id: "vision",
            title: "Visión",
            text1:
              "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta recusandae at eum eligendi enim asperiores.",
            text2:
              "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla quaerat recusandae nisi dolores."
          }
        ].map((section, index) => (
          <div key={index} id={section.id} className="py-15 bg-white">
            <div className="max-w-4xl mx-auto text-center px-6">
              <h2 className="text-4xl font-extrabold mb-6 text-[#5b4e4f]">{section.title}</h2>
              <p className="text-xl text-gray-700 mb-6">{section.text1}</p>
              <p className="text-lg text-gray-600">{section.text2}</p>
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </>
  );
};

export default ServicesSection;
