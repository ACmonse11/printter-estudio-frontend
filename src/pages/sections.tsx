import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import logne from "../assets/img/LOGO-NEGRO.png";
import Footer from "../components/Footer";

// Asegúrate de tener estas imágenes en tu proyecto
import madera from "../assets/img/FONDO TULIPANES TEXTIL NEGRO.png";
import tulipanesrosa from "../assets/img/FONDO TULIPANES SOCIAL BCO.jpg"
import fondonegro from "../assets/img/FONDO TULIPANES CORP.png"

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
      {/* Sección Informativa alternando texto e imagen */}
      {[
        {
          id: "nosotros",
          title: "¿Quiénes somos?",
          text: "Equipo de profesionales con superpoderes creativos capaces de crear y conceptualizar la magia que necesita tu marca para trascender fronteras en calidad y creatividad. Somos un laboratorio de ideas que brinda soluciones innovadoras a las necesidades de tu empresa o negocio a través de la construcción de la idea creativa de tu proyecto o la selección de materiales y acabados requeridos para tu proyecto.",
          img: madera,
          reverse: false, // Imagen a la derecha
        },
        {
          id: "mision",
          title: "Nuestra Misión",
          text: "Brindar soluciones creativas y personalizadas para hacer que cada ocasión sea especial, con productos que capturan la esencia de cada historia. Nos esforzamos por superar expectativas y ofrecer experiencias únicas a través de la personalización y la excelencia en cada detalle.",
          img: tulipanesrosa,
          reverse: true, // Imagen a la izquierda
        },
        {
          id: "vision",
          title: "Nuestra Visión",
          text: "Ser la empresa líder en personalización, reconocida por la innovación y calidad de nuestros productos. Queremos inspirar a nuestros clientes a expresar su identidad a través de creaciones únicas y memorables.",
          img: fondonegro,
          reverse: false, // Imagen a la derecha
        },
      ].map((section, index) => (
        <div
          key={index}
          id={section.id}
          className={`flex flex-col lg:flex-row ${
            section.reverse ? "lg:flex-row-reverse" : ""
          } items-stretch bg-white my-10 shadow-lg rounded-lg`}
        >
          {/* Texto */}
          <div className="lg:w-1/2 flex items-center justify-center p-12">
            <div className="max-w-md">
              <h2 className="text-4xl font-bold mb-6 text-[#5b4e4f]">{section.title}</h2>
              <p className="text-lg leading-relaxed text-gray-700">{section.text}</p>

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
