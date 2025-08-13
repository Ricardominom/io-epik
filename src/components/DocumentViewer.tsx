import React, { useState } from 'react';
import { ArrowLeft, Download, Edit3, Save, X } from 'lucide-react';
import type { ClientRecord } from '../App';

interface DocumentViewerProps {
  client: ClientRecord | null;
  onBack: () => void;
}

function DocumentViewer({ client, onBack }: DocumentViewerProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editableContent, setEditableContent] = useState('');

  if (!client) return null;

  const currentDate = new Date().toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const documentContent = `
DOCUMENTO LEGAL CORPORATIVO

CASO: ${client.numeroCaso}
FECHA: ${currentDate}

INFORMACIÓN DEL CLIENTE:
Nombre: ${client.nombreCliente}
Email: ${client.email}
Fecha de Registro: ${new Date(client.fecha).toLocaleDateString('es-ES')}

ASUNTO: ${client.asunto}

RESUMEN EJECUTIVO:
Por medio del presente documento, se establece el marco legal y operativo correspondiente al caso ${client.numeroCaso}, bajo la supervisión del sistema IO-EPIK de gestión bancaria corporativa.

ANTECEDENTES:
El cliente ${client.nombreCliente} ha solicitado servicios especializados en materia de ${client.asunto.toLowerCase()}, requiriendo un análisis detallado de las implicaciones legales y financieras correspondientes.

ANÁLISIS LEGAL:
1. MARCO NORMATIVO APLICABLE
   - Ley General de Instituciones de Crédito
   - Código de Comercio
   - Ley del Mercado de Valores
   - Disposiciones de carácter general aplicables

2. EVALUACIÓN DE RIESGOS
   - Riesgo crediticio: BAJO
   - Riesgo operacional: MEDIO
   - Riesgo de mercado: BAJO
   - Cumplimiento regulatorio: ALTO

3. RECOMENDACIONES
   - Implementar controles adicionales de seguimiento
   - Establecer reportes periódicos de cumplimiento
   - Mantener documentación actualizada
   - Revisar términos y condiciones aplicables

CONCLUSIONES:
Con base en el análisis realizado, se determina que el caso presenta condiciones favorables para su procesamiento, cumpliendo con todos los requisitos normativos establecidos por las autoridades competentes.

PRÓXIMOS PASOS:
1. Revisión y aprobación por el comité correspondiente
2. Implementación de las medidas recomendadas
3. Seguimiento continuo del caso
4. Reportes de cumplimiento según calendario establecido

RESPONSABLES:
Sistema IO-EPIK
Departamento de Banca Corporativa
Fecha de emisión: ${currentDate}

---
Este documento ha sido generado automáticamente por el sistema IO-EPIK y contiene información confidencial. Su distribución está restringida únicamente a personal autorizado.
  `.trim();

  const handleEdit = () => {
    setEditableContent(documentContent);
    setIsEditing(true);
  };

  const handleSave = () => {
    setIsEditing(false);
    // Aquí se podría implementar la lógica para guardar los cambios
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditableContent('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header del documento */}
      <div className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-10">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-slate-600 hover:text-slate-800 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Volver</span>
            </button>
            
            <div className="flex items-center space-x-2">
              {!isEditing ? (
                <>
                  <button
                    onClick={handleEdit}
                    className="flex items-center space-x-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                    <span>Editar</span>
                  </button>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all">
                    <Download className="w-4 h-4" />
                    <span>Descargar</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={handleCancel}
                    className="flex items-center space-x-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
                  >
                    <X className="w-4 h-4" />
                    <span>Cancelar</span>
                  </button>
                  <button
                    onClick={handleSave}
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 transition-all"
                  >
                    <Save className="w-4 h-4" />
                    <span>Guardar</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Contenido del documento */}
      <div className="p-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
            <div className="px-8 py-6 bg-gradient-to-r from-blue-600 to-blue-700">
              <h1 className="text-2xl font-bold text-white">Documento Legal Generado</h1>
              <p className="text-blue-100 mt-1">Caso: {client.numeroCaso}</p>
            </div>
            
            <div className="p-8">
              {isEditing ? (
                <textarea
                  value={editableContent}
                  onChange={(e) => setEditableContent(e.target.value)}
                  className="w-full h-96 p-4 border border-slate-300 rounded-lg font-mono text-sm leading-relaxed resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Edite el contenido del documento..."
                />
              ) : (
                <div className="prose prose-slate max-w-none">
                  <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-700 bg-slate-50 p-6 rounded-lg border border-slate-200">
                    {documentContent}
                  </pre>
                </div>
              )}
            </div>

            <div className="px-8 py-4 bg-slate-50 border-t border-slate-200">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>Generado por IO-EPIK el {currentDate}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Documento válido</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DocumentViewer;