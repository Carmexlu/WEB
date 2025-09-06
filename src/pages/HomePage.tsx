import React from 'react';
import { ChevronRight, Award, Shield, Truck } from 'lucide-react';
import QuoteModal from '../components/QuoteModal';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = React.useState(false);

  const services = [
    {
      id: 'caja-seca',
      title: 'CAJA SECA',
      image: 'https://carmexlu.com/wp-content/uploads/2022/06/Captura-de-pantalla-45-2-1024x716.png',
    },
    {
      id: 'plataformas',
      title: 'PLATAFORMAS',
      image: 'https://carmexlu.com/wp-content/uploads/2022/07/CARMEXLU20-1024x624.png',
    },
    {
      id: 'redilas',
      title: 'REDILAS',
      image: 'https://carmexlu.com/wp-content/uploads/2022/07/CARMEXLU6.png',
    },
    {
      id: 'campers',
      title: 'CAMPERS',
      image: 'https://carmexlu.com/wp-content/uploads/2022/07/CARMEXLU36-1-1024x685.png',
    },
    {
      id: 'caja-refrigerada',
      title: 'CAJA REFRIGERADA',
      image: 'https://carmexlu.com/wp-content/uploads/2022/07/CARMEXLU32-1024x678.png',
    },
    {
      id: 'rampa-hidraulica',
      title: 'RAMPA HIDRÁULICA',
      image: 'https://carmexlu.com/wp-content/uploads/2022/07/CARMEXLU12-1024x629.png',
    }
  ];

  const features = [
    {
      icon: <Award className="w-12 h-12" />,
      title: 'CALIDAD',
      description: 'Trabajamos con los mejores materiales del mercado'
    },
    {
      icon: <Truck className="w-12 h-12" />,
      title: 'LIGEREZA',
      description: 'Cajas 100% de durabilidad'
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: 'SEGURIDAD',
      description: 'Altos estándares de calidad'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 min-h-screen flex items-center">
        {/* Background GIF */}
        <div className="absolute inset-0">
          <img 
            src="/public/Vídeo-sin-título-‐-Hecho-con-Clipchamp (2) (1) (1).gif"
            alt="CARMEXLU Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-blue-800/70 to-blue-700/80"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-8">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Especialistas en
                <span className="text-orange-400 block">Fabricación Industrial</span>
              </h1>
              <p className="text-xl lg:text-2xl text-blue-100 leading-relaxed">
                Dedicados a la fabricación de cajas secas, plataformas, redilas, campers y más...
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl"
                >
                  Ver Servicios
                  <ChevronRight className="inline ml-2 w-5 h-5" />
                </button>
                <button 
                  onClick={() => setIsQuoteModalOpen(true)}
                  className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
                >
                  Contactar
                </button>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="relative">
                <img 
                  src="https://carmexlu.com/wp-content/uploads/2022/07/Captura-de-pantalla-106.png" 
                  alt="Carmexlu Manufacturing"
                  className="w-full h-auto rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-700"
                />
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-orange-500 rounded-full flex items-center justify-center shadow-xl">
                  <Truck className="w-12 h-12 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Nuestros <span className="text-orange-500">Servicios</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ofrecemos soluciones completas de fabricación industrial con la más alta calidad y tecnología avanzada
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={service.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => onNavigate(service.id)}
              >
                <div className="aspect-w-16 aspect-h-12 overflow-hidden">
                  <img 
                    src={service.image}
                    alt={service.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-500 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <div className="inline-flex items-center text-orange-500 hover:text-orange-600 font-semibold transition-colors duration-300">
                    Ver más detalles
                    <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              ¿Por qué elegir <span className="text-orange-400">CARMEXLU?</span>
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Comprometidos con la excelencia en cada proyecto que realizamos
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={feature.title}
                className="text-center group"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="bg-orange-500 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-orange-400 group-hover:scale-110 transition-all duration-500 shadow-xl">
                  <div className="text-white group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-orange-400 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-lg text-blue-100 leading-relaxed max-w-xs mx-auto">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            ¿Listo para tu próximo <span className="text-orange-500">proyecto?</span>
          </h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Contáctanos hoy mismo y descubre cómo podemos ayudarte a materializar tus ideas con la más alta calidad
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setIsQuoteModalOpen(true)}
              className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              Solicitar Cotización
            </button>
            <button className="border-2 border-gray-300 text-gray-700 hover:border-orange-500 hover:text-orange-500 px-10 py-4 rounded-lg font-semibold text-lg transition-all duration-300">
              Ver Portfolio
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">CARMEXLU</h3>
            <p className="text-gray-400 mb-6">Fabricación industrial de calidad superior</p>
            <div className="border-t border-gray-700 pt-8">
              <p className="text-gray-500">© 2024 CARMEXLU. Todos los derechos reservados.</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Quote Modal */}
      <QuoteModal 
        isOpen={isQuoteModalOpen} 
        onClose={() => setIsQuoteModalOpen(false)} 
      />
    </div>
  );
}