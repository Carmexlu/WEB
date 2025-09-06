import React from 'react';
import ServiceLayout from '../components/ServiceLayout';

interface CampersProps {
  onBack: () => void;
}

export default function Campers({ onBack }: CampersProps) {
  return (
    <ServiceLayout
      title="CAMPERS"
      subtitle="Soluciones móviles para aventuras y trabajo. Diseñados para brindar comodidad y funcionalidad en cualquier lugar"
      heroImage="https://carmexlu.com/wp-content/uploads/2022/07/CARMEXLU36-1-1024x685.png"
      onBack={onBack}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Hero Image */}
        <div className="text-center">
          <img 
            src="https://carmexlu.com/wp-content/uploads/2022/07/CARMEXLU36-1-1024x685.png"
            alt="Campers CARMEXLU"
            className="w-full max-w-4xl mx-auto rounded-2xl shadow-2xl"
          />
        </div>

        {/* Main Description */}
        <div className="text-center bg-gradient-to-br from-purple-50 to-purple-100 py-16 rounded-3xl">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8 max-w-4xl mx-auto">
            ESPACIOS MÓVILES DISEÑADOS PARA LA AVENTURA Y EL TRABAJO
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Nuestros campers combinan funcionalidad, comodidad y durabilidad para crear 
            el espacio perfecto donde quiera que vayas.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-xl">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">🏕️</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Aventura</h3>
            <p className="text-gray-600 text-center">
              Perfectos para camping, viajes largos y exploración de lugares remotos con todas las comodidades
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-xl">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">🔧</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Trabajo</h3>
            <p className="text-gray-600 text-center">
              Oficinas móviles, talleres portátiles y espacios de trabajo para proyectos en campo
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-xl">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">🏠</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Hogar</h3>
            <p className="text-gray-600 text-center">
              Espacios habitables temporales con todas las amenidades básicas para vivir cómodamente
            </p>
          </div>
        </div>

        {/* Detailed Features */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-blue-900">
              DISEÑO INTELIGENTE Y FUNCIONAL
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Cada camper está diseñado pensando en la máxima utilización del espacio, 
              incorporando soluciones inteligentes de almacenamiento y áreas multifuncionales 
              que se adaptan a diferentes necesidades y estilos de vida.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="text-gray-700">Aislamiento térmico y acústico superior</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="text-gray-700">Sistemas eléctricos y de plomería integrados</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="text-gray-700">Ventanas y ventilación optimizada</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="text-gray-700">Acabados interiores de alta calidad</span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Configuraciones Disponibles</h3>
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-lg shadow-md">
                <h4 className="font-semibold text-gray-900 mb-2">Camper Básico</h4>
                <p className="text-sm text-gray-600">Espacio de descanso con almacenamiento básico</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-md">
                <h4 className="font-semibold text-gray-900 mb-2">Camper Completo</h4>
                <p className="text-sm text-gray-600">Incluye cocina, baño y área de estar</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-md">
                <h4 className="font-semibold text-gray-900 mb-2">Camper Premium</h4>
                <p className="text-sm text-gray-600">Todas las amenidades más sistemas avanzados</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-md">
                <h4 className="font-semibold text-gray-900 mb-2">Personalizado</h4>
                <p className="text-sm text-gray-600">Diseño completamente adaptado a sus necesidades</p>
              </div>
            </div>
          </div>
        </div>

        {/* Gallery Section */}
        <div className="bg-gray-50 py-16 rounded-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Galería de Proyectos
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Algunos ejemplos de nuestros campers personalizados
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="aspect-w-16 aspect-h-12">
                <img 
                  src="https://carmexlu.com/wp-content/uploads/2022/08/CARMEXLU45.png"
                  alt="Camper Proyecto 1"
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Camper Aventura</h3>
                <p className="text-gray-600 text-sm">Diseñado para expediciones largas con máxima autonomía</p>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="aspect-w-16 aspect-h-12">
                <img 
                  src="https://carmexlu.com/wp-content/uploads/2022/06/Captura-de-pantalla-74.png"
                  alt="Camper Proyecto 2"
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Oficina Móvil</h3>
                <p className="text-gray-600 text-sm">Espacio de trabajo completamente equipado</p>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="aspect-w-16 aspect-h-12">
                <img 
                  src="https://carmexlu.com/wp-content/uploads/2022/07/CARMEXLU43.png"
                  alt="Camper Proyecto 3"
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Hogar Móvil</h3>
                <p className="text-gray-600 text-sm">Todas las comodidades de casa en formato compacto</p>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Specifications */}
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Especificaciones Técnicas</h2>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Estructura</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Chasis reforzado de acero estructural</li>
                  <li>• Paredes con aislamiento térmico de alta densidad</li>
                  <li>• Techo impermeable con sistema de drenaje</li>
                  <li>• Piso antideslizante y resistente a la humedad</li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Sistemas</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Sistema eléctrico 12V/110V</li>
                  <li>• Plomería con tanques de agua limpia y grises</li>
                  <li>• Calefacción y ventilación</li>
                  <li>• Iluminación LED de bajo consumo</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Proceso de Personalización</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm font-bold">1</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Consulta Inicial</h4>
                  <p className="text-gray-600">Analizamos sus necesidades y definimos el proyecto ideal</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm font-bold">2</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Diseño 3D</h4>
                  <p className="text-gray-600">Creamos renders detallados para visualizar el resultado final</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm font-bold">3</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Fabricación</h4>
                  <p className="text-gray-600">Construcción con materiales premium y acabados de calidad</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm font-bold">4</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Entrega</h4>
                  <p className="text-gray-600">Instalación completa y capacitación en el uso de todos los sistemas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ServiceLayout>
  );
}