import { motion } from "framer-motion";
import { FaCogs, FaGift, FaHeadset } from "react-icons/fa";

const Different = () => {
  const items = [
    {
      icon: <FaCogs className="text-2xl" />,
      title: "Personalización Total",
      description:
        "Haz de cada regalo una obra única. Personaliza nuestros productos según tu estilo y tus necesidades.",
    },
    {
      icon: <FaGift className="text-2xl" />,
      title: "Productos Exclusivos",
      description:
        "Materiales de alta calidad que no solo se ven increíbles, sino que duran y ofrecen funcionalidad sin igual.",
    },
    {
      icon: <FaHeadset className="text-2xl" />,
      title: "Atención al Cliente",
      description:
        "Cada cliente es especial para nosotros, y queremos que tu experiencia sea perfecta.",
    },
  ];

  return (
    <section id="diferencia" className="py-16" aria-labelledby="section-title">
      <div className="max-w-7xl mx-auto text-center px-6">
        <motion.h2
          id="section-title"
          className="text-4xl font-extrabold text-black mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          ¿Por qué somos diferentes?
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          {items.map((item, index) => (
            <motion.div
              key={index}
              className="relative bg-white p-12 rounded-lg shadow-xl hover:shadow-2xl transform transition-all duration-500 ease-in-out group overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
            >
              {/* Versión Desktop: hover con icono flotante */}
              <div className="hidden lg:block">
                <div className="absolute top-4 left-4 w-16 h-16 bg-black text-white rounded-full flex items-center justify-center border-4 border-white shadow-md">
                  {item.icon}
                </div>

                <h3 className="text-3xl font-extrabold text-black mb-4 mt-8">
                  {item.title}
                </h3>

                <motion.div className="absolute top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-80 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg p-6">
                  <p className="text-center text-xl px-6">{item.description}</p>
                </motion.div>
              </div>

              {/* Versión Mobile: Icono arriba, luego texto */}
              <div className="flex flex-col items-center text-center gap-4 lg:hidden">
                <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center border-4 border-white shadow-md">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-black">{item.title}</h3>
                <p className="text-gray-700">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Different;
