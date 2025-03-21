import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import logne from "../assets/img/LOGO-NEGRO.png";
import Footer from "../components/Footer";

// Asegúrate de tener estas imágenes en tu proyecto
import madera from "../assets/img/PORTADA-SOCIAL.jpg";

const ServicesSection = () => {
  return (
    <>
      {/* Sección del logo y presentación */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto text-center px-6">
          <div className="flex justify-center mb-8">
            <img src={logne} alt="Printter-Studios" className="w-48 md:w-56 lg:w-64" />
          </div>
          <h2 className="text-5xl font-bold text-gray-900">Nuestros Servicios</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto leading-relaxed">
            Soluciones personalizadas en diversas áreas para cubrir todas tus necesidades.
          </p>
        </div>
      </div>

      {/* Sección de Servicios */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            {
              title: "Social",
              text: "Productos ideales para un regalo inolvidables.",
              link: "/social",
              img: "/src/assets/img/PORTADA-SOCIAL.jpg",
            },
            {
              title: "Corporativo",
              text: "Productos como estrategia para mejorar la relación y experiencia con tus clientes, proveedores y/o invitados.",
              link: "/corporative",
              img: "/src/assets/img/PORTADA-CORPORATIVO.jpg",
            },
            {
              title: "Textil",
              text: "Productos de diferentes tejidos y destinados para diferentes usos.",
              link: "/Textile",
              img: "/src/assets/img/PORTADA-TEXTIL.jpg",
            },
          ].map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="relative bg-white p-8 rounded-lg shadow-lg border-l-8 border-[#000000] text-center hover:shadow-2xl transition-all overflow-hidden"
            >
              <Link to={service.link} className="block">
                <h3 className="text-3xl font-semibold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-700 mb-4 leading-relaxed">{service.text}</p>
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
      </div>

      {/* Sección Informativa */}
      <div className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          {[
            {
              id: "nosotros",
              title: "¿Quiénes somos?",
              text1:
                "En Printter, somos un equipo apasionado por crear experiencias únicas a través de productos personalizados. Creemos que cada detalle cuenta y que cada regalo tiene el poder de emocionar y conectar.",
              text2:
                "Nuestra misión es ofrecer productos de calidad con un diseño excepcional, asegurando que cada cliente tenga una experiencia inigualable.",
            },
            {
              id: "mision",
              title: "Nuestra Misión",
              text1:
                "Brindar soluciones creativas y personalizadas para hacer que cada ocasión sea especial, con productos que capturan la esencia de cada historia.",
              text2:
                "Nos esforzamos por superar expectativas y ofrecer experiencias únicas a través de la personalización y la excelencia en cada detalle.",
            },
            {
              id: "vision",
              title: "Nuestra Visión",
              text1:
                "Ser la empresa líder en personalización, reconocida por la innovación y calidad de nuestros productos.",
              text2:
                "Queremos inspirar a nuestros clientes a expresar su identidad a través de creaciones únicas y memorables.",
            },
          ].map((section, index) => (
            <div
              key={index}
              id={section.id}
              className={`py-20 ${index % 2 === 0 ? "bg-white" : "bg-gray-100"} text-center`}
            >
              <div className="max-w-4xl mx-auto">
                <h2 className="text-4xl font-bold mb-6 text-[#5b4e4f]">{section.title}</h2>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">{section.text1}</p>
                <p className="text-base text-gray-600 leading-relaxed">{section.text2}</p>
              </div>
            </div>
          </div>

          {/* Imagen */}
          <div className="lg:w-1/2">
            <img
              src={section.img}
              alt={section.title}
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        </div>
      ))}

      <Footer />
    </>
  );
};

export default ServicesSection;
