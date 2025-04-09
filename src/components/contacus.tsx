import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const FormContac = ({
  type,
}: {
  type: "corporative" | "social" | "Textile";
}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
    type,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const dataToSend = {
      ...formData,
      company:
        formData.type === "corporative" && formData.company
          ? formData.company
          : undefined,
    };

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataToSend),
      });

      const result = await response.text();

      if (response.ok) {
        toast.success("¡Mensaje enviado con éxito! Te responderemos pronto.", {
          position: "top-center",
          autoClose: 5000,
        });

        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          message: "",
          type,
        });
      } else {
        throw new Error(result || "Ocurrió un error al enviar el mensaje.");
      }
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Error desconocido";
      setError(errorMessage);
      toast.error(errorMessage, {
        position: "top-center",
        autoClose: 5000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      id="contacto"
      className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-20 px-6"
    >
      <ToastContainer />
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Cuadro informativo */}
          <div className="relative bg-black text-white">
            {/* Versión para pantallas medianas y grandes */}
            <div className="hidden md:flex h-full flex-col justify-center items-center text-white p-10 bg-black bg-opacity-40">
              <h1 className="text-4xl font-bold mb-4">Contáctanos</h1>
              <p className="text-lg mb-6 leading-relaxed text-center">
                ¿Tienes alguna duda? Nos encantaría escucharte. Déjanos tu
                mensaje y te responderemos pronto.
              </p>
            </div>

            {/* Versión para pantallas pequeñas */}
            <div className="md:hidden flex flex-col justify-center items-center text-white p-6 bg-black bg-opacity-70">
              <h1 className="text-2xl font-bold mb-2">Contáctanos</h1>
              <p className="text-sm text-center">
                ¿Tienes alguna duda? Nos encantaría escucharte. Déjanos tu
                mensaje y te responderemos pronto.
              </p>
            </div>
          </div>

          {/* Sección del formulario */}
          <div className="p-12">
            <form
              className="space-y-6"
              onSubmit={handleSubmit}
              aria-label="Formulario de contacto"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-gray-600 font-medium"
                  >
                    Nombre
                  </label>
                  <input
                    name="name"
                    type="text"
                    id="name"
                    placeholder="Nombre completo"
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gray-400 transition"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-gray-600 font-medium"
                  >
                    Correo
                  </label>
                  <input
                    name="email"
                    type="email"
                    id="email"
                    placeholder="Correo"
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gray-400 transition"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-gray-600 font-medium"
                  >
                    Teléfono
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    id="phone"
                    placeholder="Tu teléfono"
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gray-400 transition"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                {type === "corporative" && (
                  <div>
                    <label
                      htmlFor="company"
                      className="block text-gray-600 font-medium"
                    >
                      Empresa
                    </label>
                    <input
                      name="company"
                      type="text"
                      id="company"
                      placeholder="Nombre de tu empresa"
                      className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gray-400 transition"
                      value={formData.company}
                      onChange={handleChange}
                    />
                  </div>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-gray-600 font-medium"
                >
                  Mensaje
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={4}
                  placeholder="Escribe tu mensaje..."
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gray-400 transition"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                aria-busy={isLoading}
                aria-label="Enviar formulario de contacto"
                className={`w-full ${
                  isLoading ? "bg-gray-600" : "bg-black hover:bg-gray-800"
                } text-white cursor-pointer font-bold py-3 rounded-lg transition duration-300 flex justify-center items-center`}
              >
                {isLoading ? (
                  <>
                    <svg
                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Recibiendo información...
                  </>
                ) : (
                  "Enviar Mensaje"
                )}
              </button>
            </form>

            {error && (
              <div className="mt-4 text-center text-red-500">{error}</div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FormContac;
