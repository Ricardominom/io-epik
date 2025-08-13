import React, { useState } from 'react';
import { FileText, Download, CheckCircle, Loader2, User, Calendar } from 'lucide-react';
import type { ClientRecord } from '../App';

interface DocumentTabProps {
  clientData: ClientRecord[];
}

function DocumentTab({ clientData }: DocumentTabProps) {
  const [processingIds, setProcessingIds] = useState<Set<number>>(new Set());
  const [completedIds, setCompletedIds] = useState<Set<number>>(new Set());

  const handleGenerateDocument = async (clientId: number) => {
    setProcessingIds(prev => new Set([...prev, clientId]));
    
    // Simulate document generation process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setProcessingIds(prev => {
      const newSet = new Set(prev);
      newSet.delete(clientId);
      return newSet;
    });
    
    setCompletedIds(prev => new Set([...prev, clientId]));
    
    // Reset completed status after 3 seconds
    setTimeout(() => {
      setCompletedIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(clientId);
        return newSet;
      });
    }, 3000);
  };

  const getButtonState = (clientId: number) => {
    if (processingIds.has(clientId)) return 'processing';
    if (completedIds.has(clientId)) return 'completed';
    return 'default';
  };

  const getButtonContent = (state: string) => {
    switch (state) {
      case 'processing':
        return (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Generando...</span>
          </>
        );
      case 'completed':
        return (
          <>
            <CheckCircle className="w-4 h-4" />
            <span>Generado</span>
          </>
        );
      default:
        return (
          <>
            <Download className="w-4 h-4" />
            <span>Generar</span>
          </>
        );
    }
  };

  const getButtonStyles = (state: string) => {
    switch (state) {
      case 'processing':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'completed':
        return 'bg-green-100 text-green-700 border-green-200';
      default:
        return 'bg-gradient-to-r from-blue-600 to-blue-700 text-white border-blue-600 hover:from-blue-700 hover:to-blue-800 active:scale-95';
    }
  };

  return (
    <div className="p-4 space-y-4">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-blue-700">
          <h2 className="text-lg font-semibold text-white">Generación de Documentos</h2>
          <p className="text-blue-100 text-sm">Generar documentos e informes de clientes</p>
        </div>

        <div className="divide-y divide-slate-100">
          {clientData.map((client, index) => {
            const buttonState = getButtonState(client.id);
            
            return (
              <div
                key={client.id}
                className={`p-4 transition-colors hover:bg-slate-50 ${
                  index % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'
                }`}
              >
                <div className="flex items-center justify-between space-x-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="w-4 h-4 text-white" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-slate-800 truncate">{client.nombreCliente}</h3>
                        <p className="text-sm text-blue-600 font-medium">{client.numeroCaso}</p>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <FileText className="w-4 h-4 text-slate-500 flex-shrink-0" />
                        <span className="text-sm text-slate-700 truncate">{client.asunto}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-slate-500 flex-shrink-0" />
                        <span className="text-sm text-slate-600">
                          {new Date(client.fecha).toLocaleDateString('es-ES', {
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleGenerateDocument(client.id)}
                    disabled={buttonState !== 'default'}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg border font-medium text-sm transition-all duration-200 ${getButtonStyles(buttonState)}`}
                  >
                    {getButtonContent(buttonState)}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200">
          <div className="flex items-center justify-between text-sm text-slate-600">
            <span>{clientData.length} documentos disponibles</span>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Sistema listo</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DocumentTab;