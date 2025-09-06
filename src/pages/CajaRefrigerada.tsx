import React from 'react';
import ServiceLayout from '../components/ServiceLayout';

interface CajaRefrigeradaProps {
  onBack: () => void;
}

export default function CajaRefrigerada({ onBack }: CajaRefrigeradaProps) {
  return (
    <ServiceLayout
      title="CAJA REFRIGERADA"
      subtitle="Ideal para proteger sus productos refrigerados o congelados durante el transporte"
      heroImage="https://carmexlu.com/wp-content/uploads/2022/07/CARMEXLU32-1024x678.png"
      onBack={onBack}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Main Description */}
        <div className="text-center bg-gradient-to-br from-blue-50 to-cyan-100 py-16 rounded-3xl">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8 max-w-4xl mx-auto">
            IDEAL PARA PROTEGER SUS PRODUCTOS REFRIGERADOS O CONGELADOS
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Mantenemos la cadena de frío intacta con tecnología de aislamiento avanzada 
            y sistemas de refrigeración de última generación.
          </p>
        </div>

        {/* Hero Image */}
        <div className="text-center">
          <img 
            src="https://carmexlu.com/wp-content/uploads/2022/07/CARMEXLU32-1024x678.png"
            alt="Caja Refrigerada CARMEXLU"
            className="w-full max-w-4xl mx-auto rounded-2xl shadow-2xl"
          />
        </div>

        {/* Key Features */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-cyan-500">
            <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">❄️</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Aislamiento Superior</h3>
            <p className="text-gray-600 text-center">
              Paneles de poliuretano de alta densidad que mantienen la temperatura constante 
              por horas, minimizando el consumo energético.
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-cyan-500">
            <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">🌡️</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Control Preciso</h3>
            <p className="text-gray-600 text-center">
              Sistemas de control de temperatura digital con alarmas y monitoreo remoto 
              para garantizar condiciones óptimas.
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-cyan-500">
            <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">🔒</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Hermeticidad</h3>
            <p className="text-gray-600 text-center">
              Sellos de alta calidad y sistemas de cierre que garantizan la hermeticidad 
              total del compartimento refrigerado.
            </p>
          </div>
        </div>

        {/* Temperature Ranges */}
        <div className="bg-gradient-to-br from-cyan-50 to-blue-50 py-16 rounded-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Rangos de Temperatura
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Adaptamos nuestras cajas refrigeradas a diferentes necesidades de temperatura
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="text-3xl mb-4">🥬</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Frescos</h3>
              <p className="text-cyan-600 font-semibold text-xl mb-2">0°C a 4°C</p>
              <p className="text-gray-600 text-sm">Verduras, frutas, lácteos</p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="text-3xl mb-4">🥩</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Carnes</h3>
              <p className="text-cyan-600 font-semibold text-xl mb-2">-2°C a 2°C</p>
              <p className="text-gray-600 text-sm">Carnes frescas, pescados</p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="text-3xl mb-4">🍦</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Congelados</h3>
              <p className="text-cyan-600 font-semibold text-xl mb-2">-18°C a -25°C</p>
              <p className="text-gray-600 text-sm">Productos congelados</p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="text-3xl mb-4">💊</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Farmacéuticos</h3>
              <p className="text-cyan-600 font-semibold text-xl mb-2">2°C a 8°C</p>
              <p className="text-gray-600 text-sm">Medicamentos, vacunas</p>
            </div>
          </div>
        </div>

        {/* Technical Details */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-blue-900">
              TECNOLOGÍA AVANZADA DE REFRIGERACIÓN
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Nuestras cajas refrigeradas incorporan la más avanzada tecnología en sistemas 
              de refrigeración, garantizando el mantenimiento de la cadena de frío desde 
              el origen hasta el destino final.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                <span className="text-gray-700">Compresores de alta eficiencia energética</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                <span className="text-gray-700">Evaporadores de distribución uniforme</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                <span className="text-gray-700">Sistemas de deshielo automático</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                <span className="text-gray-700">Monitoreo y registro de temperatura</span>
              </div>
            </div>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Componentes del Sistema</h3>
            <div className="space-y-4">
              <div className="border-l-4 border-cyan-500 pl-4">
                <h4 className="font-semibold text-gray-900">Unidad Condensadora</h4>
                <p className="text-gray-600 text-sm">Compresores herméticamente sellados de marcas reconocidas</p>
              </div>
              <div className="border-l-4 border-cyan-500 pl-4">
                <h4 className="font-semibold text-gray-900">Evaporador</h4>
                <p className="text-gray-600 text-sm">Diseño optimizado para distribución uniforme del aire frío</p>
              </div>
              <div className="border-l-4 border-cyan-500 pl-4">
                <h4 className="font-semibold text-gray-900">Control Digital</h4>
                <p className="text-gray-600 text-sm">Termostatos digitales con precisión de ±0.5°C</p>
              </div>
              <div className="border-l-4 border-cyan-500 pl-4">
                <h4 className="font-semibold text-gray-900">Aislamiento</h4>
                <p className="text-gray-600 text-sm">Poliuretano inyectado de 80mm de espesor mínimo</p>
              </div>
            </div>
          </div>
        </div>

        {/* Applications */}
        <div className="bg-gray-50 py-16 rounded-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Sectores de Aplicación
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nuestras cajas refrigeradas son esenciales en múltiples industrias
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🍕</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">Alimentaria</h3>
              <p className="text-gray-600 text-sm text-center">
                Distribución de alimentos frescos, congelados y productos lácteos
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💊</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">Farmacéutica</h3>
              <p className="text-gray-600 text-sm text-center">
                Transporte de medicamentos, vacunas y productos biotecnológicos
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌸</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">Floricultura</h3>
              <p className="text-gray-600 text-sm text-center">
                Preservación de flores frescas y plantas durante el transporte
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🧪</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">Laboratorios</h3>
              <p className="text-gray-600 text-sm text-center">
                Muestras biológicas, reactivos y materiales de investigación
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏥</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">Hospitalaria</h3>
              <p className="text-gray-600 text-sm text-center">
                Órganos, sangre y otros productos médicos críticos
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🍷</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">Bebidas</h3>
              <p className="text-gray-600 text-sm text-center">
                Vinos, cervezas y bebidas que requieren temperatura controlada
              </p>
            </div>
          </div>
        </div>

        {/* Certifications and Standards */}
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Certificaciones y Estándares</h2>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Normativas Sanitarias</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Certificación HACCP para seguridad alimentaria</li>
                  <li>• Cumplimiento con normas FDA y COFEPRIS</li>
                  <li>• Materiales grado alimenticio certificados</li>
                  <li>• Trazabilidad completa de temperatura</li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Eficiencia Energética</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Sistemas de bajo consumo energético</li>
                  <li>• Refrigerantes ecológicos R-404A/R-134a</li>
                  <li>• Aislamiento de alta eficiencia térmica</li>
                  <li>• Optimización de ciclos de refrigeración</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Ventajas Competitivas</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm font-bold">1</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Autonomía Extendida</h4>
                  <p className="text-gray-600">Hasta 12 horas de autonomía sin conexión eléctrica externa</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm font-bold">2</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Recuperación Rápida</h4>
                  <p className="text-gray-600">Tiempo de recuperación de temperatura inferior a 15 minutos</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm font-bold">3</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Mantenimiento Mínimo</h4>
                  <p className="text-gray-600">Diseño robusto que requiere mantenimiento cada 6 meses</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm font-bold">4</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Garantía Extendida</h4>
                  <p className="text-gray-600">3 años de garantía en componentes principales del sistema</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ServiceLayout>
  );
}