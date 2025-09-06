import React from 'react';
import ServiceLayout from '../components/ServiceLayout';

interface PlataformasProps {
  onBack: () => void;
}

export default function Plataformas({ onBack }: PlataformasProps) {
  return (
    <ServiceLayout
      title="PLATAFORMAS"
      subtitle="Ideal para transporte de materiales de construcción. Este tipo de carrocería se puede diseñar a las necesidades de carga de cada cliente"
      heroImage="https://carmexlu.com/wp-content/uploads/2022/07/CARMEXLU20-1024x624.png"
      onBack={onBack}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Main Description */}
        <div className="text-center bg-gradient-to-br from-blue-50 to-blue-100 py-16 rounded-3xl">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8 max-w-5xl mx-auto">
            IDEAL PARA TRANSPORTE DE MATERIALES DE CONSTRUCCIÓN. ESTE TIPO DE CARROCERÍA SE PUEDE DISEÑAR A LAS NECESIDADES DE CARGA DE CADA CLIENTE
          </h2>
        </div>

        {/* Anti-slip Floor Feature */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-blue-900">
              PISO ANTIDERRAPANTE
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Nuestras plataformas cuentan con piso antiderrapante especializado que garantiza 
              la seguridad durante la carga y descarga de materiales pesados. Diseñado para 
              soportar las condiciones más exigentes del transporte de construcción.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="text-gray-700">Resistente a impactos y abrasión</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="text-gray-700">Superficie texturizada para mayor agarre</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="text-gray-700">Fácil limpieza y mantenimiento</span>
              </div>
            </div>
          </div>
          <div>
            <img 
              src="https://carmexlu.com/wp-content/uploads/2022/06/Captura-de-pantalla-76-1024x692.png"
              alt="Piso Antiderrapante"
              className="w-full rounded-2xl shadow-xl"
            />
          </div>
        </div>

        {/* Open Platform Feature */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://carmexlu.com/wp-content/uploads/2022/06/Captura-de-pantalla-77-1024x724.png"
              alt="Plataforma Abierta"
              className="w-full rounded-2xl shadow-xl"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-blue-900">
              PLATAFORMA ABIERTA
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Diseño versátil que permite el transporte de cargas de diferentes dimensiones. 
              Perfecta para materiales de construcción, maquinaria y equipos industriales 
              que requieren acceso desde múltiples ángulos.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg shadow-md">
                <h4 className="font-semibold text-gray-900 mb-2">Versatilidad</h4>
                <p className="text-sm text-gray-600">Adaptable a diferentes tipos de carga</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-md">
                <h4 className="font-semibold text-gray-900 mb-2">Accesibilidad</h4>
                <p className="text-sm text-gray-600">Carga y descarga desde todos los lados</p>
              </div>
            </div>
          </div>
        </div>

        {/* Applications Section */}
        <div className="bg-gray-50 py-16 rounded-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Aplicaciones Principales
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nuestras plataformas son ideales para diversos sectores industriales
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏗️</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Construcción</h3>
              <p className="text-gray-600 text-sm">Materiales de construcción y herramientas</p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏭</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Industrial</h3>
              <p className="text-gray-600 text-sm">Maquinaria y equipos pesados</p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚛</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Logística</h3>
              <p className="text-gray-600 text-sm">Transporte de carga general</p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌾</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Agrícola</h3>
              <p className="text-gray-600 text-sm">Productos y equipos agrícolas</p>
            </div>
          </div>
        </div>

        {/* Technical Specifications */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Capacidad de Carga</h3>
            <p className="text-gray-600 mb-4">Diseñadas para soportar cargas pesadas con total seguridad</p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Hasta 15 toneladas</li>
              <li>• Distribución uniforme del peso</li>
              <li>• Refuerzos estructurales</li>
            </ul>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Materiales</h3>
            <p className="text-gray-600 mb-4">Construcción con materiales de primera calidad</p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Acero estructural de alta resistencia</li>
              <li>• Tratamiento anticorrosivo</li>
              <li>• Soldaduras certificadas</li>
            </ul>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Personalización</h3>
            <p className="text-gray-600 mb-4">Adaptamos cada plataforma a sus necesidades específicas</p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Dimensiones personalizadas</li>
              <li>• Accesorios opcionales</li>
              <li>• Sistemas de sujeción</li>
            </ul>
          </div>
        </div>
      </div>
    </ServiceLayout>
  );
}