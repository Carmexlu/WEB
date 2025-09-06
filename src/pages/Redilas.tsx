import React from 'react';
import ServiceLayout from '../components/ServiceLayout';

interface RedilasProps {
  onBack: () => void;
}

export default function Redilas({ onBack }: RedilasProps) {
  return (
    <ServiceLayout
      title="REDILAS"
      subtitle="Ideal para unidades pickup, así protegen los productos o materiales de carga ligera"
      heroImage="https://carmexlu.com/wp-content/uploads/2022/07/CARMEXLU6.png"
      onBack={onBack}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Main Description */}
        <div className="text-center bg-gradient-to-br from-green-50 to-green-100 py-16 rounded-3xl">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8 max-w-4xl mx-auto">
            IDEAL PARA UNIDADES PICKUP, ASÍ PROTEGEN LOS PRODUCTOS O MATERIALES DE CARGA LIGERA
          </h2>
        </div>

        {/* Hero Image */}
        <div className="text-center">
          <img 
            src="https://carmexlu.com/wp-content/uploads/2022/07/CARMEXLU6.png"
            alt="Redilas CARMEXLU"
            className="w-full max-w-4xl mx-auto rounded-2xl shadow-2xl"
          />
        </div>

        {/* Benefits Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-blue-900">
              PROTECCIÓN Y VERSATILIDAD
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Nuestras redilas están especialmente diseñadas para unidades pickup, ofreciendo 
              la protección perfecta para productos y materiales de carga ligera. Son la solución 
              ideal para comerciantes, distribuidores y empresas que requieren transportar 
              mercancía de forma segura y eficiente.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-700">Fácil instalación y remoción</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-700">Materiales resistentes a la intemperie</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-700">Diseño aerodinámico</span>
              </div>
            </div>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Características Principales</h3>
            <div className="space-y-4">
              <div className="border-l-4 border-green-500 pl-4">
                <h4 className="font-semibold text-gray-900">Altura Optimizada</h4>
                <p className="text-gray-600 text-sm">Diseño que maximiza la capacidad de carga sin comprometer la aerodinámica</p>
              </div>
              <div className="border-l-4 border-green-500 pl-4">
                <h4 className="font-semibold text-gray-900">Construcción Robusta</h4>
                <p className="text-gray-600 text-sm">Estructura de acero que garantiza durabilidad y resistencia</p>
              </div>
              <div className="border-l-4 border-green-500 pl-4">
                <h4 className="font-semibold text-gray-900">Acabado Premium</h4>
                <p className="text-gray-600 text-sm">Pintura electroestática que resiste la corrosión y el desgaste</p>
              </div>
            </div>
          </div>
        </div>

        {/* Applications Grid */}
        <div className="bg-gray-50 py-16 rounded-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Aplicaciones Ideales
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Perfectas para diversos tipos de negocio y transporte
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🛒</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">Comercio</h3>
              <p className="text-gray-600 text-sm text-center">
                Transporte de mercancía para tiendas, abarrotes y distribuidores locales
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏠</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">Mudanzas</h3>
              <p className="text-gray-600 text-sm text-center">
                Protección de muebles y objetos personales durante el transporte
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔧</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">Servicios</h3>
              <p className="text-gray-600 text-sm text-center">
                Transporte de herramientas y equipos para servicios técnicos
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📦</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">Paquetería</h3>
              <p className="text-gray-600 text-sm text-center">
                Entrega segura de paquetes y documentos importantes
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌱</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">Jardinería</h3>
              <p className="text-gray-600 text-sm text-center">
                Transporte de plantas, tierra y herramientas de jardinería
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🍕</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">Alimentos</h3>
              <p className="text-gray-600 text-sm text-center">
                Distribución de productos alimenticios y bebidas
              </p>
            </div>
          </div>
        </div>

        {/* Technical Details */}
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-900">Especificaciones Técnicas</h2>
            
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-green-500">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Dimensiones</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Altura: 40-60 cm (personalizable)</li>
                  <li>• Adaptable a diferentes modelos de pickup</li>
                  <li>• Diseño modular para fácil almacenamiento</li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-green-500">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Materiales</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Acero al carbón de alta resistencia</li>
                  <li>• Tratamiento anticorrosivo</li>
                  <li>• Pintura electroestática de larga duración</li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-green-500">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Instalación</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Sistema de sujeción sin perforar la caja</li>
                  <li>• Instalación en menos de 30 minutos</li>
                  <li>• Incluye herrajes y manual de instalación</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-900">Ventajas Competitivas</h2>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm font-bold">1</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Diseño Aerodinámico</h4>
                  <p className="text-gray-600">Reduce la resistencia al viento, mejorando el consumo de combustible</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm font-bold">2</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Versatilidad</h4>
                  <p className="text-gray-600">Se adapta a múltiples tipos de carga y necesidades de transporte</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm font-bold">3</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Durabilidad</h4>
                  <p className="text-gray-600">Construcción robusta que garantiza años de uso intensivo</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm font-bold">4</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Fácil Mantenimiento</h4>
                  <p className="text-gray-600">Diseño simple que facilita la limpieza y el mantenimiento regular</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ServiceLayout>
  );
}