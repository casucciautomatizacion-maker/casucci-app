import React, { useState } from 'react';
import { BookOpen, FileText, PlayCircle, Download, Activity } from 'lucide-react';
import DPSimulator from './DPSimulator';

const COURSES = [
  {
    id: 1,
    title: "Transmisores de Presión Diferencial",
    description: "Cómo funcionan y aplicaciones críticas en la industria.",
    duration: "15 min",
    type: "Video + PDF",
    hasSimulator: true
  },
  {
    id: 2,
    title: "Selección de Válvulas de Control",
    description: "Guía técnica para dimensionamiento y selección de materiales.",
    duration: "20 min",
    type: "Documentación",
    hasSimulator: false
  }
];

const DOCUMENTS = [
  { name: "Manual de Instalación Válvulas Casucci", size: "2.4 MB" },
  { name: "Tabla de Compatibilidad Química O-Rings", size: "1.1 MB" },
  { name: "Guía de Mantenimiento Preventivo", size: "3.8 MB" }
];

export function AcademiaView() {
  const [showSimulator, setShowSimulator] = useState(false);

  return (
    <div className="p-6 animate-in fade-in duration-500 pb-24">
      <div className="flex items-center gap-3 mb-8 border-b border-casucci-red pb-4">
        <BookOpen className="text-casucci-red w-8 h-8" />
        <h2 className="text-3xl font-bold uppercase tracking-widest">Academia</h2>
      </div>

      <section className="mb-10">
        <h3 className="text-casucci-red font-bold uppercase tracking-widest text-sm mb-4 flex items-center gap-2">
          <PlayCircle className="w-4 h-4" /> Cursos y Capacitación
        </h3>
        <div className="space-y-4">
          {COURSES.map(course => (
            <div 
              key={course.id} 
              onClick={() => course.hasSimulator && setShowSimulator(true)}
              className="bg-casucci-dark p-4 rounded-xl border border-casucci-gray/20 hover:border-casucci-red transition-all cursor-pointer group"
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-lg group-hover:text-casucci-red transition-colors">{course.title}</h4>
                <span className="text-[10px] bg-casucci-red/20 text-casucci-red px-2 py-1 rounded uppercase font-bold">{course.duration}</span>
              </div>
              <p className="text-casucci-gray text-xs mb-3">{course.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[10px] text-casucci-gray uppercase font-bold">
                  <FileText className="w-3 h-3" /> {course.type}
                </div>
                {course.hasSimulator && (
                  <div className="flex items-center gap-1 text-[10px] text-emerald-500 uppercase font-black animate-pulse">
                    <Activity className="w-3 h-3" /> Simulador Disponible
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-casucci-red font-bold uppercase tracking-widest text-sm mb-4 flex items-center gap-2">
          <Download className="w-4 h-4" /> Centro de Descargas
        </h3>
        <div className="space-y-3">
          {DOCUMENTS.map((doc, i) => (
            <div key={i} className="bg-black/40 p-4 rounded-xl border border-casucci-gray/10 flex items-center justify-between hover:bg-casucci-dark transition-all cursor-pointer">
              <div className="flex items-center gap-3">
                <FileText className="text-casucci-gray w-5 h-5" />
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{doc.name}</span>
                  <span className="text-[10px] text-casucci-gray uppercase">{doc.size}</span>
                </div>
              </div>
              <Download className="w-4 h-4 text-casucci-gray hover:text-casucci-red transition-colors" />
            </div>
          ))}
        </div>
      </section>

      {showSimulator && <DPSimulator onClose={() => setShowSimulator(false)} />}
    </div>
  );
}
