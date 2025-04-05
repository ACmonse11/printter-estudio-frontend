import Navbar from "../components/Navbar";

const Privacy_Policy = () => {
    return (
        
        <>
            <Navbar />

            <div className="max-w-4xl mx-auto mt-10 px-4 py-20 bg-white rounded-2xl shadow-md">
                <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Aviso de Privacidad Sitio Web Integral</h1>
                <p className="text-gray-700 mb-4">
                Printter Estudio es el responsable del uso y protección de sus datos personales, y al respecto le informamos lo siguiente:
                </p>

                <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-2">1. Departamento de Privacidad</h2>
                <p className="text-gray-700 mb-4">
                Para atender cualquier solicitud acerca del ejercicio de sus derechos ARCO, para la revocación del consentimiento que nos haya otorgado del tratamiento de sus datos personales, para limitar el uso o divulgación de sus datos, o acerca de las finalidades para el tratamiento de sus datos personales, ponemos a su disposición nuestro Departamento de Privacidad en los siguientes medios de contacto:
                </p>
                <p className="text-gray-700 mb-4">
                Departamento de Privacidad</p>
                <p className="text-gray-700 mb-4">
                Correo electrónico: ventas.1@printterestudio.com</p>
                <p className="text-gray-700 mb-4">
                Para poder comunicarnos con usted, necesitamos los siguientes datos personales y de contacto en su solicitud:</p>
                <ul className="list-disc list-inside text-gray-700">
    <li>Nombre del titular</li>
    <li>Carta de autorización en caso de que la solicitud la haga otra persona que no sea el titular</li>
    <li>Copia de identificación del titular</li>
    <li>Correo electrónico</li>
    <li>Teléfono</li>
</ul>

                

                <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-2">2. Uso de la Información</h2>
                <p className="text-gray-700 mb-4">
                    Utilizamos tu información para ofrecerte nuestros servicios, responder tus consultas, y enviarte actualizaciones relacionadas con tu cuenta o intereses, siempre con tu consentimiento.
                </p>

                <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-2">3. Protección de Datos</h2>
                <p className="text-gray-700 mb-4">
                    Implementamos medidas de seguridad técnicas y organizativas para proteger tu información contra accesos no autorizados, pérdida o alteración.
                </p>

                <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-2">4. Tus Derechos</h2>
                <p className="text-gray-700 mb-4">
                    Tienes derecho a acceder, rectificar o eliminar tus datos personales en cualquier momento. Para ejercer estos derechos, puedes ponerte en contacto con nosotros.
                </p>

                <p className="text-gray-700 mt-6">
                    Al utilizar nuestros servicios, aceptas esta Política de Privacidad. Nos reservamos el derecho de modificarla en cualquier momento, por lo que te recomendamos revisarla periódicamente.
                </p>
            </div>
        </>
    );
};

export default Privacy_Policy;
