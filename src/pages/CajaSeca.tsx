import React from 'react';
import ServiceLayout from '../components/ServiceLayout';

interface CajaSecaProps {
  onBack: () => void;
}

export default function CajaSeca({ onBack }: CajaSecaProps) {
  return (
    <ServiceLayout
      title="CAJA SECA"
      subtitle="Para todo tipo de camión, nuestros modelos pueden variar acorde a las necesidades de cada cliente"
      heroImage="https://carmexlu.com/wp-content/uploads/2022/07/CARMEXLU40-1024x576.png"
      onBack={onBack}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Main Image */}
        <div className="text-center">
          <img 
            src="https://carmexlu.com/wp-content/uploads/2022/07/CARMEXLU40-1024x576.png"
            alt="Caja Seca CARMEXLU"
            className="w-full max-w-4xl mx-auto rounded-2xl shadow-2xl"
          />
        </div>

        {/* Service Link */}
        <div className="text-center">
          <img 
            src="https://carmexlu.com/wp-content/uploads/2022/06/Captura-de-pantalla-63-1024x616.png"
            alt="Plataformas"
            className="w-full max-w-5xl mx-auto rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 cursor-pointer"
          />
        </div>

        {/* Featured Service */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://carmexlu.com/wp-content/uploads/2022/07/CARMEXLU39.png"
              alt="Caja Seca Especializada"
              className="w-full rounded-2xl shadow-xl"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
              CAJA SECA ESPECIALIZADA
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Diseñamos y fabricamos cajas secas de la más alta calidad, adaptadas específicamente 
              a las necesidades de transporte de cada cliente. Nuestros modelos varían según el 
              tipo de camión y los requerimientos de carga.
            </p>
          </div>
        </div>

        {/* Main Description */}
        <div className="text-center bg-gray-50 py-16 rounded-3xl">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8 max-w-4xl mx-auto">
            PARA TODO TIPO DE CAMIÓN, NUESTROS MODELOS PUEDEN VARIAR ACORDE A LAS NECESIDADES DE CADA CLIENTE
          </h2>
        </div>

        {/* Anti-slip Floor Feature */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-blue-900">
              DUELA METÁLICA ANTIDERRAPANTE
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Nuestras cajas secas incluyen duela metálica antiderrapante de alta resistencia, 
              garantizando la seguridad de la carga durante el transporte y facilitando las 
              operaciones de carga y descarga.
            </p>
          </div>
          <div>
            <img 
              src="https://carmexlu.com/wp-content/uploads/2022/06/Captura-de-pantalla-53-1024x755.png"
              alt="Duela Metálica Antiderrapante"
              className="w-full rounded-2xl shadow-xl"
            />
          </div>
        </div>

        {/* Additional Feature */}
        <div className="text-center">
          <img 
            src="https://carmexlu.com/wp-content/uploads/2022/06/Captura-de-pantalla-79-1024x576.png"
            alt="Características adicionales"
            className="w-full max-w-4xl mx-auto rounded-2xl shadow-xl"
          />
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Durabilidad</h3>
            <p className="text-gray-600">Materiales de alta calidad que garantizan larga vida útil</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Personalización</h3>
            <p className="text-gray-600">Diseños adaptados a las necesidades específicas del cliente</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Seguridad</h3>
            <p className="text-gray-600">Sistemas de cierre y protección de carga avanzados</p>
          </div>
        </div>
      </div>
    </ServiceLayout>
  );
}