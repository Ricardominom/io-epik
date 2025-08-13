import React, { useState } from 'react';
import { Database, FileText, Clock } from 'lucide-react';
import DatabaseTab from './components/DatabaseTab';
import DocumentTab from './components/DocumentTab';
import FutureTab from './components/FutureTab';
import LoadingScreen from './components/LoadingScreen';
import DocumentViewer from './components/DocumentViewer';

export type ClientRecord = {
  id: number;
  nombreCliente: string;
  numeroCaso: string;
  asunto: string;
  fecha: string;
  email: string;
};

function App() {
  const [activeTab, setActiveTab] = useState<'base-datos' | 'documentos' | 'futuro' | 'loading' | 'document'>('base-datos');
  const [selectedClient, setSelectedClient] = useState<ClientRecord | null>(null);

  // Datos de clientes actualizados
  const clientData: ClientRecord[] = [
    {
      id: 1,
      nombreCliente: "Marcus Richardson",
      numeroCaso: "BC-2024-001",
      asunto: "Análisis de Reestructuración Corporativa",
      fecha: "2024-12-15",
      email: "m.richardson@globalcorp.com"
    },
    {
      id: 2,
      nombreCliente: "Sarah Chen",
      numeroCaso: "BC-2024-002",
      asunto: "Revisión de Fusiones y Adquisiciones",
      fecha: "2024-12-14",
      email: "s.chen@technanova.com"
    },
    {
      id: 3,
      nombreCliente: "David Thompson",
      numeroCaso: "BC-2024-003",
      asunto: "Evaluación de Cartera de Inversiones",
      fecha: "2024-12-13",
      email: "d.thompson@wealthmanagement.com"
    },
    {
      id: 4,
      nombreCliente: "Elena Rodríguez",
      numeroCaso: "BC-2024-004",
      asunto: "Solicitud de Préstamo Comercial",
      fecha: "2024-12-12",
      email: "e.rodriguez@pinnacleenterprises.com"
    },
    {
      id: 5,
      nombreCliente: "James Anderson",
      numeroCaso: "BC-2024-005",
      asunto: "Financiamiento de Comercio Internacional",
      fecha: "2024-12-11",
      email: "j.anderson@globaltrading.com"
    },
    {
      id: 6,
      nombreCliente: "Lisa Park",
      numeroCaso: "BC-2024-006",
      asunto: "Consultoría en Gestión de Riesgos",
      fecha: "2024-12-10",
      email: "l.park@securecapital.com"
    },
    {
      id: 7,
      nombreCliente: "Michael Foster",
      numeroCaso: "BC-2024-007",
      asunto: "Revisión de Operaciones de Tesorería",
      fecha: "2024-12-09",
      email: "m.foster@corporatefinance.com"
    },
    {
      id: 8,
      nombreCliente: "Amanda Williams",
      numeroCaso: "BC-2024-008",
      asunto: "Soporte de Auditoría de Cumplimiento",
      fecha: "2024-12-08",
      email: "a.williams@regulatoryservices.com"
    },
    {
      id: 9,
      nombreCliente: "Robert Kim",
      numeroCaso: "BC-2024-009",
      asunto: "Asesoría en Mercados de Capital",
      fecha: "2024-12-07",
      email: "r.kim@investmentbank.com"
    },
    {
      id: 10,
      nombreCliente: "Jennifer García",
      numeroCaso: "BC-2024-010",
      asunto: "Soluciones de Banca Corporativa",
      fecha: "2024-12-06",
      email: "j.garcia@enterprisebanking.com"
    }
  ];

  const handleGenerateDocument = (client: ClientRecord) => {
    setSelectedClient(client);
    setActiveTab('loading');
    
    // Simular carga de 5 segundos
    setTimeout(() => {
      setActiveTab('document');
    }, 5000);
  };

  const handleBackToDatabase = () => {
    setActiveTab('base-datos');
  };

  const tabs = [
    { id: 'base-datos', label: 'Base de Datos', icon: Database },
    { id: 'documentos', label: 'Documentos', icon: FileText },
    { id: 'futuro', label: 'Futuro', icon: Clock }
  ] as const;

  const renderTabContent = () => {
    switch (activeTab) {
      case 'base-datos':
        return <DatabaseTab clientData={clientData} onGenerateDocument={handleGenerateDocument} />;
      case 'documentos':
        return <DocumentTab clientData={clientData} />;
      case 'loading':
        return <LoadingScreen />;
      case 'document':
        return <DocumentViewer client={selectedClient} onBack={handleBackToDatabase} />;
      case 'futuro':
        return <FutureTab />;
      default:
        return <DatabaseTab clientData={clientData} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-slate-200">
        <div className="px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
              <Database className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">IO-EPIK</h1>
              <p className="text-sm text-slate-600">Sistema de Gestión de Clientes</p>
            </div>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      {(activeTab === 'base-datos' || activeTab === 'documentos' || activeTab === 'futuro') && (
        <nav className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="flex">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-4 px-2 text-sm font-medium transition-all duration-200 relative ${
                  activeTab === tab.id
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-slate-600 hover:text-slate-800 hover:bg-slate-50'
                }`}
              >
                <div className="flex flex-col items-center space-y-1">
                  <Icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </div>
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </nav>
      )}

      {/* Tab Content */}
      <main className="flex-1">
        {renderTabContent()}
      </main>
    </div>
  );
}

export default App;