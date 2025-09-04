
import React from 'react';
import type { Service } from './types';
import ServiceCard from './components/ServiceCard';

const servicesData: Service[] = [
  {
    category: 'A Domicilio',
    type: 'pc',
    title: 'Pack Limpieza + Optimización PC',
    description: 'Servicio completo de limpieza de componentes, cambio de pasta térmica y optimización de software para máximo rendimiento.',
    price: 30000
  },
  {
    category: 'A Domicilio',
    type: 'laptop',
    title: 'Pack Limpieza + Optimización Laptop',
    description: 'Limpieza interna exhaustiva, cambio de pasta térmica y optimización del sistema para que tu laptop vuele.',
    price: 25000
  },
  {
    category: 'A Domicilio',
    type: 'pc',
    title: 'Limpieza Full PC',
    description: 'Mantenimiento profundo de hardware, limpieza de todos los componentes y cambio de pasta térmica para evitar sobrecalentamiento.',
    price: 25000
  },
    {
    category: 'A Domicilio',
    type: 'laptop',
    title: 'Limpieza Full Laptop',
    description: 'Servicio de limpieza interna de tu notebook con cambio de pasta térmica. Esencial para su durabilidad.',
    price: 20000
  },
    {
    category: 'En mi Taller',
    type: 'pc',
    title: 'Limpieza Full PC (Taller)',
    description: 'Trae tu PC a mi taller para una limpieza completa y cambio de pasta térmica a un precio preferencial.',
    price: 20000
  },
    {
    category: 'En mi Taller',
    type: 'laptop',
    title: 'Limpieza Full Laptop (Taller)',
    description: 'Deja tu laptop en mis manos. Realizo una limpieza interna profunda y cambio de pasta térmica en mi taller.',
    price: 15000
  },
];

const optimizationService = {
    title: "Optimización de Sistema Adicional",
    description: "Limpieza de software, eliminación de archivos basura y optimización de inicio para que tu equipo sea más rápido.",
    price: 7000
}

const WhatsAppButton: React.FC<{ text: string, className?: string, variant?: 'primary' | 'secondary' }> = ({ text, className, variant = 'primary' }) => {
  const phoneNumber = "56937636849";
  const message = "Hola Matías, te contacto desde tu página web por tus servicios de mantención.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  const baseClasses = "inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 transition-all duration-300 transform hover:scale-105";

  const variantClasses = {
    primary: "bg-green-500 text-white hover:bg-green-600 focus:ring-green-500",
    secondary: "bg-transparent border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-gray-900 focus:ring-cyan-400"
  };

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseClasses} ${variantClasses[variant]} ${className || ''}`}
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3" fill="currentColor" viewBox="0 0 24 24">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.269.655 4.357 1.849 6.069l-1.254 4.587 4.68-1.234zM9.33 8.511c-.07-.127-.238-.198-.498-.218-.237-.019-.517-.023-.747.06-.24.084-.504.224-.683.48-.194.273-.78.767-.78 1.865s.794 2.158.91 2.326c.116.168 1.555 2.536 3.763 3.325.54.204 1.023.325 1.373.418.522.137.994.117 1.372-.084.436-.227 1.365-.666 1.568-1.311.208-.659.208-1.217.142-1.311-.065-.094-.24-.158-.517-.275-.277-.118-1.636-.803-1.893-.893-.257-.09-.444-.141-.632.141-.188.283-.717.893-.879 1.077-.162.185-.324.204-.601.064-.277-.14-.994-.368-1.896-1.164-.703-.615-1.177-1.364-1.324-1.588-.147-.224-.019-.356.118-.473.121-.104.277-.282.411-.422.119-.127.162-.224.24-.377.079-.152.038-.282-.019-.377-.057-.095-.517-1.234-.704-1.697z" />
      </svg>
      {text}
    </a>
  );
};

const Header: React.FC = () => (
    <header className="relative text-center text-white py-32 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{backgroundImage: "url('https://picsum.photos/id/1074/1600/900?grayscale&blur=2')"}}></div>
        <div className="absolute inset-0 bg-gray-900 bg-opacity-70 backdrop-blur-sm"></div>
        <div className="relative z-10">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 animate-fade-in-down">
                Dale una <span className="text-cyan-400">Nueva Vida</span> a tu Computador
            </h1>
            <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-300 mb-8 animate-fade-in-up">
                Servicio técnico profesional por Matías Valladares. Soluciones rápidas y efectivas a domicilio o en mi taller.
            </p>
            <WhatsAppButton text="Hablar por WhatsApp" />
        </div>
    </header>
);

const ServicesSection: React.FC = () => (
    <section id="services" className="py-20 px-4 bg-gray-900">
        <div className="container mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12 text-white">Nuestros Servicios</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {servicesData.map((service, index) => (
                    <ServiceCard key={index} service={service} />
                ))}
            </div>
             <div className="mt-12 bg-gray-800/50 border border-gray-700 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between shadow-lg">
                <div>
                    <h3 className="text-2xl font-bold text-cyan-400">Servicio Adicional: Optimización de Sistema</h3>
                    <p className="text-gray-300 mt-2 max-w-2xl">{optimizationService.description}</p>
                </div>
                <div className="mt-4 md:mt-0 md:ml-8 text-center">
                    <p className="text-3xl font-extrabold text-white">
                        + {new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(optimizationService.price)}
                    </p>
                    <p className="text-gray-400 text-sm">Agrégalo a cualquier servicio de limpieza</p>
                </div>
            </div>
        </div>
    </section>
);


const PaymentMethods: React.FC = () => (
    <section className="py-20 bg-gray-800">
        <div className="container mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-8">Aceptamos Todos los Medios de Pago</h2>
            <div className="flex justify-center items-center space-x-6 flex-wrap">
                <div className="p-4 bg-gray-700 rounded-lg flex items-center m-2">
                    <span className="text-lg font-semibold text-white">Efectivo</span>
                </div>
                 <div className="p-4 bg-gray-700 rounded-lg flex items-center m-2">
                    <span className="text-lg font-semibold text-white">Transferencia</span>
                </div>
                <div className="p-4 bg-gray-700 rounded-lg flex items-center m-2">
                    <img src="https://www.logo.wine/a/logo/Mastercard/Mastercard-Logo.wine.svg" alt="Mastercard" className="h-8"/>
                </div>
                <div className="p-4 bg-gray-700 rounded-lg flex items-center m-2">
                    <img src="https://www.logo.wine/a/logo/Visa_Inc./Visa_Inc.-Logo.wine.svg" alt="Visa" className="h-8"/>
                </div>
                 <div className="p-4 bg-gray-700 rounded-lg flex items-center m-2">
                    <span className="text-lg font-semibold text-white">MACH</span>
                </div>
            </div>
        </div>
    </section>
);

const Footer: React.FC = () => (
    <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto text-center">
            <h3 className="text-2xl font-bold">¿Listo para mejorar tu equipo?</h3>
            <p className="text-gray-400 mt-2 mb-6">Contáctame y agenda una visita. ¡Tu computador te lo agradecerá!</p>
            <WhatsAppButton text="Contactar ahora" variant="secondary" />
            <div className="mt-8 border-t border-gray-800 pt-6">
                <p className="text-gray-500">
                    &copy; {new Date().getFullYear()} Matías Valladares. Servicio Técnico de Confianza.
                </p>
            </div>
        </div>
    </footer>
);


export default function App() {
  return (
    <div className="bg-gray-900 min-h-screen font-sans">
      <main>
        <Header />
        <ServicesSection />
        <PaymentMethods />
      </main>
      <Footer />
    </div>
  )
}
