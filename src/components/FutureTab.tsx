import React from 'react';
import { Sparkles, TrendingUp, Shield, Zap } from 'lucide-react';

function FutureTab() {
  const upcomingFeatures = [
    {
      icon: TrendingUp,
      title: 'Análisis Avanzado',
      description: 'Informes integrales y análisis de datos para carteras de clientes'
    },
    {
      icon: Shield,
      title: 'Seguridad Mejorada',
      description: 'Autenticación multifactor y protocolos de cifrado avanzados'
    },
    {
      icon: Zap,
      title: 'Integración de IA',
      description: 'Procesamiento automatizado de documentos y recomendaciones inteligentes'
    }
  ];

  return (
    <div className="p-4 space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-8 text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Mejoras Futuras</h2>
          <p className="text-slate-600 max-w-md mx-auto">
            Nuevas funciones emocionantes están en desarrollo para mejorar su experiencia bancaria
          </p>
        </div>

        <div className="px-6 pb-8 space-y-4">
          {upcomingFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="flex items-start space-x-4 p-4 bg-slate-50 rounded-lg border border-slate-100"
              >
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-800 mb-1">{feature.title}</h3>
                  <p className="text-sm text-slate-600">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="px-6 py-4 bg-gradient-to-r from-blue-50 to-purple-50 border-t border-slate-200">
          <div className="text-center">
            <p className="text-sm text-slate-700 mb-2">Manténgase atento a las actualizaciones</p>
            <div className="flex justify-center items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FutureTab;