import React from 'react';
import ServiceLayout from '../components/ServiceLayout';

interface RampaHidraulicaProps {
  onBack: () => void;
}

export default function RampaHidraulica({ onBack }: RampaHidraulicaProps) {
  return (
    <ServiceLayout
      title="RAMPA HIDRÁULICA"
      subtitle="Rampa hidráulica para 1000, 1500 y 2000 kilos. Facilita la carga y descarga de mercancías pesadas"
      heroImage="https://carmexlu.com/wp-content/uploads/2022/07/CARMEXLU12-1024x629.png"
      onBack={onBack}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Main Description */}
        <div className="text-center bg-gradient-to-br from-red-50 to-orange-100 py-16 rounded-3xl">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8 max-w-4xl mx-auto">
            RAMPA HIDRÁULICA PARA 1000, 1500 Y 2000 KILOS
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Sistemas hidráulicos de alta resistencia que facilitan las operaciones de carga 
            y descarga, reduciendo tiempos y esfuerzo físico.
          </p>
        </div>

        {/* Capacity Options */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-red-500">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl font-bold text-red-600">1T</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">1000 Kilos</h3>
            <p className="text-gray-600 text-center mb-6">
              Ideal para operaciones de carga ligera a mediana, perfecta para distribución urbana.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Carga máxima: 1000 kg</li>
              <li>• Tiempo de elevación: 45 segundos</li>
              <li>• Dimensiones: 2.0 x 1.5 m</li>
              <li>• Voltaje: 12V DC</li>
            </ul>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-orange-500">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl font-bold text-orange-600">1.5T</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">1500 Kilos</h3>
            <p className="text-gray-600 text-center mb-6">
              Equilibrio perfecto entre capacidad y versatilidad para operaciones comerciales.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Carga máxima: 1500 kg</li>
              <li>• Tiempo de elevación: 50 segundos</li>
              <li>• Dimensiones: 2.2 x 1.6 m</li>
              <li>• Voltaje: 12V DC</li>
            </ul>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl font-bold text-yellow-600">2T</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">2000 Kilos</h3>
            <p className="text-gray-600 text-center mb-6">
              Máxima capacidad para operaciones industriales y carga pesada.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Carga máxima: 2000 kg</li>
              <li>• Tiempo de elevación: 60 segundos</li>
              <li>• Dimensiones: 2.5 x 1.8 m</li>
              <li>• Voltaje: 12V DC</li>
            </ul>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <img 
              src="https://carmexlu.com/wp-content/uploads/2022/07/Captura-de-pantalla-91-1024x632.png"
              alt="Rampa Hidráulica en Operación"
              className="w-full rounded-2xl shadow-xl"
            />
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Operación Segura</h3>
              <p className="text-gray-600">
                Sistema de seguridad integrado con válvulas de alivio y controles de emergencia 
                para garantizar operaciones seguras en todo momento.
              </p>
            </div>
          </div>
          
          <div className="space-y-6">
            <img 
              src="https://carmexlu.com/wp-content/uploads/2022/07/Captura-de-pantalla-92-1024x629.png"
              alt="Detalles de Construcción"
              className="w-full rounded-2xl shadow-xl"
            />
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Construcción Robusta</h3>
              <p className="text-gray-600">
                Estructura de acero de alta resistencia con tratamiento anticorrosivo y 
                componentes hidráulicos de marcas reconocidas mundialmente.
              </p>
            </div>
          </div>
        </div>

        {/* Technical Features */}
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 py-16 rounded-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Características Técnicas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tecnología hidráulica avanzada para máximo rendimiento y confiabilidad
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚙️</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Sistema Hidráulico</h3>
              <p className="text-gray-600 text-sm">Bomba hidráulica de alta presión con motor eléctrico</p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔒</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Seguridad</h3>
              <p className="text-gray-600 text-sm">Válvulas de seguridad y sistemas de bloqueo automático</p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎛️</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Control</h3>
              <p className="text-gray-600 text-sm">Panel de control remoto con cable de 5 metros</p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔧</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Mantenimiento</h3>
              <p className="text-gray-600 text-sm">Acceso fácil a componentes para servicio rutinario</p>
            </div>
          </div>
        </div>

        {/* Detailed Gallery */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <img 
              src="https://carmexlu.com/wp-content/uploads/2022/06/Captura-de-pantalla-74.png"
              alt="Vista lateral de rampa"
              className="w-full h-full object-cover rounded-2xl shadow-xl"
            />
          </div>
          <div className="lg:col-span-1">
            <img 
              src="https://carmexlu.com/wp-content/uploads/2022/07/CARMEXLU43.png"
              alt="Mecanismo hidráulico"
              className="w-full h-full object-cover rounded-2xl shadow-xl"
            />
          </div>
          <div className="lg:col-span-1">
            <img 
              src="https://carmexlu.com/wp-content/uploads/2022/08/CARMEXLU45.png"
              alt="Instalación completa"
              className="w-full h-full object-cover rounded-2xl shadow-xl"
            />
          </div>
        </div>

        {/* Applications and Benefits */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-blue-900">
              APLICACIONES INDUSTRIALES
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Nuestras rampas hidráulicas son esenciales en operaciones logísticas modernas, 
              proporcionando eficiencia y seguridad en el manejo de cargas pesadas.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-gray-700">Centros de distribución y almacenes</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-gray-700">Transporte de electrodomésticos</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-gray-700">Mudanzas y logística especializada</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-gray-700">Industria alimentaria y farmacéutica</span>
              </div>
            </div>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Beneficios Operacionales</h3>
            <div className="space-y-4">
              <div className="border-l-4 border-red-500 pl-4">
                <h4 className="font-semibold text-gray-900">Reducción de Tiempos</h4>
                <p className="text-gray-600 text-sm">Hasta 70% menos tiempo en operaciones de carga/descarga</p>
              </div>
              <div className="border-l-4 border-red-500 pl-4">
                <h4 className="font-semibold text-gray-900">Menor Esfuerzo Físico</h4>
                <p className="text-gray-600 text-sm">Reduce el riesgo de lesiones laborales y fatiga del personal</p>
              </div>
              <div className="border-l-4 border-red-500 pl-4">
                <h4 className="font-semibold text-gray-900">Mayor Productividad</h4>
                <p className="text-gray-600 text-sm">Permite manejar más carga con menos personal</p>
              </div>
              <div className="border-l-4 border-red-500 pl-4">
                <h4 className="font-semibold text-gray-900">Versatilidad</h4>
                <p className="text-gray-600 text-sm">Adaptable a diferentes tipos de vehículos y cargas</p>
              </div>
            </div>
          </div>
        </div>

        {/* Installation and Maintenance */}
        <div className="bg-gray-50 py-16 rounded-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Instalación y Mantenimiento
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Proceso completo desde la instalación hasta el mantenimiento preventivo
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Proceso de Instalación</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Evaluación Técnica</h4>
                    <p className="text-gray-600">Análisis del vehículo y determinación de especificaciones</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Fabricación Personalizada</h4>
                    <p className="text-gray-600">Construcción adaptada a las medidas exactas del vehículo</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Instalación Profesional</h4>
                    <p className="text-gray-600">Montaje por técnicos certificados con garantía completa</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">4</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Capacitación</h4>
                    <p className="text-gray-600">Entrenamiento completo del personal operativo</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Mantenimiento Preventivo</h3>
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Programa de Mantenimiento</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-gray-700">Inspección visual</span>
                    <span className="text-red-600 font-semibold">Semanal</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-gray-700">Verificación de fluidos</span>
                    <span className="text-red-600 font-semibold">Mensual</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-gray-700">Lubricación de componentes</span>
                    <span className="text-red-600 font-semibold">Trimestral</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-gray-700">Revisión completa</span>
                    <span className="text-red-600 font-semibold">Semestral</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-700">Overhaul general</span>
                    <span className="text-red-600 font-semibold">Anual</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ServiceLayout>
  );
}