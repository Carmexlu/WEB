import React from 'react';
import { ArrowLeft, Phone, Mail } from 'lucide-react';
import QuoteModal from './QuoteModal';

interface ServiceLayoutProps {
  title: string;
  subtitle: string;
  heroImage: string;
  onBack: () => void;
  children: React.ReactNode;
}

export default function ServiceLayout({ title, subtitle, heroImage, onBack, children }: ServiceLayoutProps) {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = React.useState(false);

  const sendToWhatsApp = () => {
    const message = `¡Hola! Me interesa el servicio de ${title} de CARMEXLU. ¿Podrían darme más información?`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/525510923671?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 to-blue-800 py-16">
        <div className="absolute inset-0">
          <img 
            src={heroImage}
            alt={title}
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 to-blue-800/80"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={onBack}
            className="flex items-center text-white hover:text-orange-400 transition-colors duration-300 mb-8"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Volver al inicio
          </button>
          
          <div className="text-center">
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
              {title}
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 max-w-4xl mx-auto">
              {subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <main className="py-16">
        {children}
      </main>

      {/* Contact CTA */}
      <section className="bg-gradient-to-br from-orange-500 to-orange-600 py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            ¿Interesado en este servicio?
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Contáctanos para obtener una cotización personalizada
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={sendToWhatsApp}
              className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center"
            >
              <Phone className="w-5 h-5 mr-2" />
              Llamar ahora
            </button>
            <button 
              onClick={() => setIsQuoteModalOpen(true)}
              className="border-2 border-white text-white hover:bg-white hover:text-orange-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center"
            >
              <Mail className="w-5 h-5 mr-2" />
              Solicitar Cotización
            </button>
          </div>
        </div>
      </section>

      {/* Quote Modal */}
      <QuoteModal 
        isOpen={isQuoteModalOpen} 
        onClose={() => setIsQuoteModalOpen(false)} 
      />
    </div>
  );
}