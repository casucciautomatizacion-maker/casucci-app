import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { X, Info, Activity, Wrench } from 'lucide-react';

// Componente Interno: Manómetro Analógico
const Gauge = ({ value, max, title, subtitle, unit, color, highlight = false }: any) => {
  const pct = Math.min(Math.max(value / max, 0), 1);
  const angle = -135 + (pct * 270);
  
  return (
    <div className={`flex flex-col items-center p-2 md:p-4 rounded-2xl relative bg-white ${highlight ? 'shadow-xl border-2 border-[#ec1c24] z-10 scale-105 md:scale-110' : 'shadow-md border border-slate-200'}`}>
      <div className="relative w-14 h-14 sm:w-20 sm:h-20 md:w-28 md:h-28">
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-sm">
          <path d="M 20 80 A 45 45 0 1 1 80 80" fill="none" stroke="#f1f5f9" strokeWidth="10" strokeLinecap="round" />
          <motion.path 
            d="M 20 80 A 45 45 0 1 1 80 80" 
            fill="none" 
            stroke={color} 
            strokeWidth="10" 
            strokeLinecap="round" 
            initial={{ pathLength: 0 }}
            animate={{ pathLength: pct }}
            transition={{ type: "spring", stiffness: 50, damping: 15 }}
          />
          <motion.g animate={{ rotate: angle }} transition={{ type: "spring", stiffness: 50, damping: 15 }} style={{ originX: "50px", originY: "50px" }}>
            <polygon points="47,50 53,50 50,15" fill="#1e293b" />
            <circle cx="50" cy="50" r="5" fill="#1e293b" />
            <circle cx="50" cy="50" r="2" fill="#ffffff" />
          </motion.g>
        </svg>
        <div className="absolute bottom-0 left-0 right-0 text-center">
          <div className={`text-[10px] sm:text-sm md:text-xl font-black leading-none ${highlight ? 'text-[#ec1c24]' : 'text-slate-800'}`}>{value.toFixed(1)}</div>
          <div className="text-[6px] sm:text-[8px] md:text-[10px] font-bold text-slate-500 uppercase">{unit}</div>
        </div>
      </div>
      <div className="text-[8px] sm:text-[10px] md:text-xs font-bold text-slate-800 mt-1 md:mt-2 text-center leading-tight">{title}</div>
      {subtitle && <div className="hidden sm:block text-[9px] text-slate-500 text-center">{subtitle}</div>}
    </div>
  );
};

// Componente Principal: Simulador DP
export default function DPSimulator({ onClose }: { onClose: () => void }) {
  const [p1, setP1] = useState(30);
  const [p2, setP2] = useState(10);
  const maxPressure = 50;

  useEffect(() => {
    if (p2 > p1) setP2(p1);
  }, [p1, p2]);

  const dp = p1 - p2;
  const flowDuration = dp === 0 ? 0 : Math.max(0.2, 3 - (dp / maxPressure) * 2.8);
  const isClogged = dp > 25;

  return (
    <div className="fixed inset-0 bg-slate-900/95 backdrop-blur-md z-[100] flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 md:p-6 border-b border-slate-800 shrink-0 bg-slate-900">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-white flex items-center gap-2">
            <Activity className="text-[#ec1c24]" /> Simulador DP
          </h2>
          <p className="text-slate-400 text-[10px] md:text-sm mt-1">Casucci Automatización S.A.</p>
        </div>
        <button onClick={onClose} className="w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-full flex items-center justify-center text-white transition-colors">
          <X size={24} />
        </button>
      </div>

      {/* Contenido con Scroll */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6">
        <div className="w-full max-w-4xl mx-auto bg-slate-50 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
          
          {/* 1. SECCIÓN CONTROLES */}
          <div className="p-6 md:p-8 bg-white border-b border-slate-200">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-6 flex items-center gap-2">
              <Wrench size={16} /> Configuración de Presiones
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-bold text-slate-700">P1 (Aguas Arriba)</label>
                    <span className="font-black text-blue-600">{p1} BAR</span>
                  </div>
                  <input type="range" min="0" max={maxPressure} value={p1} onChange={(e) => setP1(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-500" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-bold text-slate-700">P2 (Aguas Abajo)</label>
                    <span className="font-black text-blue-600">{p2} BAR</span>
                  </div>
                  <input type="range" min="0" max={maxPressure} value={p2} onChange={(e) => setP2(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-500" />
                </div>
              </div>
            </div>
          </div>

          {/* 2. SECCIÓN VISUALIZACIÓN */}
          <div className="relative h-[400px] md:h-[450px] bg-slate-100 flex items-center justify-center overflow-hidden border-b border-slate-200">
            {/* Tubería */}
            <div className="absolute inset-0 flex items-center">
              <div className="w-full h-16 md:h-24 bg-slate-300 border-y-4 border-slate-400 relative flex items-center overflow-hidden shadow-inner">
                {dp > 0 && (
                  <motion.div 
                    className="absolute inset-0 w-[200%] flex items-center opacity-40"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: flowDuration }}
                  >
                    <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTSAxMCAyMCBMIDMwIDIwIE0gMjUgMTUgTCAzMCAyMCBMIDI1IDI1IiBzdHJva2U9IiM5NGEzYjgiIHN0cm9rZS13aWR0aD0iMiIgZmlsbD0ibm9uZSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PC9zdmc+')] bg-[length:40px_40px]"></div>
                  </motion.div>
                )}
              </div>
            </div>
            {/* Elemento de Restricción */}
            <div className="absolute z-10 flex flex-col items-center">
              <div className="flex gap-12 md:gap-24 mb-2">
                <div className="w-1 h-12 md:h-16 bg-slate-400"></div>
                <div className="w-1 h-12 md:h-16 bg-slate-400"></div>
              </div>
              <div className="w-10 h-24 md:w-16 md:h-32 bg-slate-500 border-4 border-slate-600 rounded-sm flex items-center justify-center shadow-lg relative">
                <div className="w-full h-full opacity-40 bg-[repeating-linear-gradient(45deg,transparent,transparent_4px,#1e293b_4px,#1e293b_8px)]"></div>
                {isClogged && <div className="absolute inset-0 bg-[#ec1c24]/20 animate-pulse"></div>}
              </div>
            </div>
            {/* Relojes */}
            <div className="absolute inset-x-0 top-4 md:top-8 flex justify-center items-start px-2 md:px-12 z-20">
              <div className="flex justify-between w-full max-w-2xl relative">
                <div className="transform translate-y-4 md:translate-y-0"><Gauge value={p1} max={maxPressure} title="P1" unit="BAR" color="#3b82f6" /></div>
                <div className="transform translate-y-16 md:translate-y-20"><Gauge value={dp} max={maxPressure} title="Transmisor ΔP" unit="BAR" color="#ec1c24" highlight={true} /></div>
                <div className="transform translate-y-4 md:translate-y-0"><Gauge value={p2} max={maxPressure} title="P2" unit="BAR" color="#3b82f6" /></div>
              </div>
            </div>
          </div>

          {/* 3. SECCIÓN ANÁLISIS */}
          <div className="p-6 md:p-8 bg-white">
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2"><Info size={16} /> Análisis</h3>
              {isClogged ? (
                <div className="text-[#ec1c24] bg-red-50 p-4 rounded-xl border border-red-100 font-bold">¡Alerta de Obstrucción! ΔP: {dp.toFixed(1)} BAR</div>
              ) : (
                <div className="text-slate-700">Flujo Activo. ΔP detectada: <span className="font-black text-[#ec1c24]">{dp.toFixed(1)} BAR</span></div>
              )}
              <div className="mt-6 pt-6 border-t border-slate-200 flex justify-between items-center">
                <span className="text-xs font-bold text-slate-400">FÓRMULA:</span>
                <span className="bg-slate-900 text-white px-4 py-2 rounded-lg font-mono">ΔP = P1 - P2</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
