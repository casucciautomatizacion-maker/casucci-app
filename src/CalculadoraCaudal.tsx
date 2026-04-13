import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gauge, 
  Thermometer, 
  Droplets, 
  Wind, 
  Activity, 
  Info, 
  ChevronDown, 
  Calculator,
  AlertCircle
} from 'lucide-react';

// --- Constants & Data ---

const FLUIDS = {
  liquid: [
    { name: "Agua", sg: 1.0 },
    { name: "Agua de Mar", sg: 1.025 },
    { name: "Nafta", sg: 0.69 },
    { name: "Alcohol Etílico", sg: 0.798 },
    { name: "Acetona", sg: 0.792 },
    { name: "Personalizado", sg: 1.0 }
  ],
  gas: [
    { name: "Aire", sg: 1.0 },
    { name: "Nitrógeno", sg: 0.967 },
    { name: "Metano", sg: 0.554 },
    { name: "Dióxido de Carbono", sg: 1.519 },
    { name: "Hidrógeno", sg: 0.070 },
    { name: "Personalizado", sg: 1.0 }
  ]
};

const UNITS = {
  pressure: [
    { label: "PSI", factor: 1 },
    { label: "kPa", factor: 0.145038 },
    { label: "bar", factor: 14.5038 },
    { label: "mPa", factor: 145.038 }
  ],
  flowLiquid: [
    { label: "GPM", factor: 1 },
    { label: "l/min", factor: 0.264172 },
    { label: "m3/h", factor: 4.40287 }
  ],
  flowGas: [
    { label: "SCFH", factor: 1 },
    { label: "SCFM", factor: 60 },
    { label: "l/min std", factor: 2.11888 },
    { label: "m3/h std", factor: 35.3147 }
  ],
  temp: [
    { label: "°F", factor: 1 },
    { label: "°C", factor: 1 } // Conversion handled specially
  ]
};

// --- Components ---

interface TechnicalModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: string;
  image?: string;
}

const TechnicalModal = ({ isOpen, onClose, title, content, image }: TechnicalModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            className="relative w-full max-w-lg bg-casucci-dark border-t sm:border border-casucci-gray/20 rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl overflow-hidden"
          >
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-1.5 bg-casucci-gray/20 rounded-full sm:hidden" />
            
            <div className="flex items-center gap-3 mb-4 mt-2 sm:mt-0">
              <div className="w-10 h-10 rounded-full bg-casucci-red/10 flex items-center justify-center">
                <Info className="w-5 h-5 text-casucci-red" />
              </div>
              <h3 className="text-xl font-bold uppercase tracking-wider">{title}</h3>
            </div>
            
            <div className="space-y-4 text-sm text-casucci-gray leading-relaxed">
              <p>{content}</p>
              {image && (
                <div className="bg-white/5 rounded-2xl p-4 border border-casucci-gray/10">
                  <img src={image} alt={title} className="w-full h-auto rounded-lg" referrerPolicy="no-referrer" />
                </div>
              )}
            </div>
            
            <button 
              onClick={onClose}
              className="w-full mt-6 bg-casucci-red text-white font-bold py-3 rounded-xl uppercase tracking-widest text-xs hover:bg-red-700 transition-colors"
            >
              Entendido
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

interface UnitSelectorProps {
  label: string;
  value: string;
  options: { label: string; factor: number }[];
  onChange: (label: string) => void;
}

const UnitSelector = ({ label, value, options, onChange }: UnitSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button 
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 bg-casucci-gray/10 px-2 py-1.5 rounded-lg text-[10px] font-bold text-casucci-gray hover:bg-casucci-gray/20 transition-all uppercase border border-transparent hover:border-casucci-gray/30"
      >
        {value} <ChevronDown className="w-3 h-3" />
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[110] flex items-end justify-center sm:absolute sm:inset-auto sm:right-0 sm:bottom-full sm:mb-2">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm sm:hidden"
            />
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="relative w-full bg-casucci-dark border-t border-casucci-gray/20 rounded-t-3xl p-4 shadow-2xl sm:w-32 sm:rounded-xl sm:border sm:p-1 overflow-hidden"
            >
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-casucci-gray/20 rounded-full sm:hidden" />
              <div className="pt-4 sm:pt-0">
                {options.map((opt) => (
                  <button
                    key={opt.label}
                    onClick={() => {
                      onChange(opt.label);
                      setIsOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 sm:px-3 sm:py-2 text-xs sm:text-[10px] font-bold uppercase hover:bg-casucci-red/10 transition-colors ${value === opt.label ? 'text-casucci-red bg-casucci-red/5' : 'text-casucci-gray'}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export function CalculadoraCaudal() {
  const [fluidType, setFluidType] = useState<'liquid' | 'gas'>('liquid');
  const [calcMode, setCalcMode] = useState<'cv' | 'flow'>('cv');
  
  // Modal State
  const [modalInfo, setModalInfo] = useState<{ isOpen: boolean; title: string; content: string; image?: string }>({
    isOpen: false,
    title: '',
    content: ''
  });

  const openModal = (title: string, content: string, image?: string) => {
    setModalInfo({ isOpen: true, title, content, image });
  };
  const [p1, setP1] = useState<number>(100);
  const [p1Unit, setP1Unit] = useState('PSI');
  const [p2, setP2] = useState<number>(80);
  const [p2Unit, setP2Unit] = useState('PSI');
  const [flow, setFlow] = useState<number>(100);
  const [flowUnit, setFlowUnit] = useState('GPM');
  const [cvInput, setCvInput] = useState<number>(2.5);
  const [temp, setTemp] = useState<number>(70);
  const [tempUnit, setTempUnit] = useState('°F');
  const [sg, setSg] = useState<number>(1.0);
  const [selectedFluid, setSelectedFluid] = useState(FLUIDS.liquid[0].name);

  // Result
  const [result, setResult] = useState<number>(0);
  const [isCritical, setIsCritical] = useState(false);

  // Sync SG when fluid changes
  useEffect(() => {
    const fluid = FLUIDS[fluidType].find(f => f.name === selectedFluid);
    if (fluid && fluid.name !== "Personalizado") {
      setSg(fluid.sg);
    }
  }, [selectedFluid, fluidType]);

  // Main Calculation Logic
  useEffect(() => {
    // 1. Convert pressures to PSI
    const convP1 = UNITS.pressure.find(u => u.label === p1Unit)?.factor || 1;
    const convP2 = UNITS.pressure.find(u => u.label === p2Unit)?.factor || 1;
    const p1Psi = p1 * convP1;
    const p2Psi = p2 * convP2;
    const deltaP = p1Psi - p2Psi;

    if (deltaP <= 0) {
      setResult(0);
      return;
    }

    if (fluidType === 'liquid') {
      const convFlow = UNITS.flowLiquid.find(u => u.label === flowUnit)?.factor || 1;
      
      if (calcMode === 'cv') {
        const qGpm = flow * convFlow;
        const cv = qGpm * Math.sqrt(sg / deltaP);
        setResult(cv);
      } else {
        const qGpm = cvInput * Math.sqrt(deltaP / sg);
        setResult(qGpm / convFlow);
      }
      setIsCritical(false);
    } else {
      // Gas Logic
      const p1Abs = p1Psi + 14.7;
      const p2Abs = p2Psi + 14.7;
      
      // Temperature to Rankine
      let tRankine = temp;
      if (tempUnit === '°C') {
        tRankine = (temp * 9/5) + 32 + 459.67;
      } else {
        tRankine = temp + 459.67;
      }

      const criticalLimit = 0.5 * p1Abs;
      const critical = deltaP >= criticalLimit;
      setIsCritical(critical);

      const convFlow = UNITS.flowGas.find(u => u.label === flowUnit)?.factor || 1;

      if (calcMode === 'cv') {
        const qScfh = flow * convFlow;
        let cv = 0;
        if (critical) {
          cv = qScfh / (1360 * 0.5 * p1Abs * Math.sqrt(1 / (sg * tRankine)));
        } else {
          cv = qScfh / (1360 * Math.sqrt((deltaP * p2Abs) / (sg * tRankine)));
        }
        setResult(cv);
      } else {
        let qScfh = 0;
        if (critical) {
          qScfh = cvInput * 1360 * 0.5 * p1Abs * Math.sqrt(1 / (sg * tRankine));
        } else {
          qScfh = cvInput * 1360 * Math.sqrt((deltaP * p2Abs) / (sg * tRankine));
        }
        setResult(qScfh / convFlow);
      }
    }
  }, [p1, p1Unit, p2, p2Unit, flow, flowUnit, cvInput, temp, tempUnit, sg, fluidType, calcMode]);

  const formatResult = (val: number) => {
    if (isNaN(val) || !isFinite(val)) return "0.0000";
    return val.toLocaleString('es-AR', { minimumFractionDigits: 4, maximumFractionDigits: 4 });
  };

  return (
    <div className="p-4 sm:p-6 animate-in fade-in duration-500 pb-24">
      {/* Result Header */}
      <div className="bg-casucci-darker rounded-3xl p-6 mb-6 relative overflow-hidden shadow-2xl border-b-4 border-casucci-red">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Calculator className="w-24 h-24 text-white" />
        </div>
        <div className="relative z-10">
          <div className="text-right text-[10px] font-bold uppercase tracking-[0.2em] text-casucci-gray mb-1">
            Resultado {calcMode === 'cv' ? 'Cv' : 'Caudal'}
          </div>
          <div className="flex items-baseline justify-end gap-2">
            <span className="text-4xl sm:text-6xl font-black tracking-tighter text-white">
              {formatResult(result)}
            </span>
            <span className="text-xl font-bold text-casucci-red uppercase">
              {calcMode === 'cv' ? 'Cv' : flowUnit}
            </span>
          </div>
        </div>
      </div>

      {/* Mode Selectors */}
      <div className="flex gap-2 mb-6">
        <div className="flex-1 bg-casucci-gray/5 p-1 rounded-xl flex">
          <button 
            onClick={() => { setFluidType('gas'); setFlowUnit('SCFM'); setSelectedFluid(FLUIDS.gas[0].name); }}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold uppercase transition-all ${fluidType === 'gas' ? 'bg-white text-black shadow-sm' : 'text-casucci-gray hover:text-white'}`}
          >
            <Wind className={`w-4 h-4 ${fluidType === 'gas' ? 'text-casucci-red' : ''}`} /> Gas
          </button>
          <button 
            onClick={() => { setFluidType('liquid'); setFlowUnit('GPM'); setSelectedFluid(FLUIDS.liquid[0].name); }}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold uppercase transition-all ${fluidType === 'liquid' ? 'bg-white text-black shadow-sm' : 'text-casucci-gray hover:text-white'}`}
          >
            <Droplets className={`w-4 h-4 ${fluidType === 'liquid' ? 'text-casucci-red' : ''}`} /> Líquido
          </button>
        </div>

        <div className="flex-1 bg-casucci-gray/5 p-1 rounded-xl flex">
          <button 
            onClick={() => setCalcMode('cv')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold uppercase transition-all ${calcMode === 'cv' ? 'bg-casucci-red text-white shadow-sm' : 'text-casucci-gray hover:text-white'}`}
          >
            <Calculator className="w-4 h-4" /> Cv
          </button>
          <button 
            onClick={() => setCalcMode('flow')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold uppercase transition-all ${calcMode === 'flow' ? 'bg-casucci-red text-white shadow-sm' : 'text-casucci-gray hover:text-white'}`}
          >
            <Activity className="w-4 h-4" /> Caudal
          </button>
        </div>
      </div>

      {/* Input Grid */}
      <div className="grid grid-cols-2 gap-3">
        {/* P1 */}
        <div className="bg-white border border-casucci-gray/20 rounded-2xl p-3 flex flex-col gap-1 shadow-sm">
          <div className="flex items-center justify-between">
            <label className="text-[10px] font-bold text-casucci-gray uppercase flex items-center gap-1">
              <Gauge className="w-3 h-3" /> P1
            </label>
            <button 
              onClick={() => openModal('Presión de Entrada (P1)', 'La presión medida inmediatamente antes de la válvula de control. Es fundamental para determinar la caída de presión disponible.')}
              className="p-1 hover:bg-casucci-gray/10 rounded-full transition-colors"
            >
              <Info className="w-3 h-3 text-casucci-gray/40" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <input 
              type="number" 
              value={p1}
              onChange={(e) => setP1(Number(e.target.value))}
              className="w-full bg-transparent text-lg font-black text-black outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
            <UnitSelector label="P1" value={p1Unit} options={UNITS.pressure} onChange={setP1Unit} />
          </div>
        </div>

        {/* P2 */}
        <div className="bg-white border border-casucci-gray/20 rounded-2xl p-3 flex flex-col gap-1 shadow-sm">
          <div className="flex items-center justify-between">
            <label className="text-[10px] font-bold text-casucci-gray uppercase flex items-center gap-1">
              <Gauge className="w-3 h-3" /> P2
            </label>
            <button 
              onClick={() => openModal('Presión de Salida (P2)', 'La presión medida inmediatamente después de la válvula de control. La diferencia entre P1 y P2 es el motor del flujo.')}
              className="p-1 hover:bg-casucci-gray/10 rounded-full transition-colors"
            >
              <Info className="w-3 h-3 text-casucci-gray/40" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <input 
              type="number" 
              value={p2}
              onChange={(e) => setP2(Number(e.target.value))}
              className="w-full bg-transparent text-lg font-black text-black outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
            <UnitSelector label="P2" value={p2Unit} options={UNITS.pressure} onChange={setP2Unit} />
          </div>
        </div>

        {/* Delta P Indicator */}
        <div className="col-span-2 bg-casucci-gray/5 rounded-xl p-2 px-4 flex items-center justify-between border border-dashed border-casucci-gray/20">
          <button 
            onClick={() => openModal('Caída de Presión (ΔP)', 'Representa la pérdida de energía del fluido al pasar por la restricción de la válvula. En gases, si ΔP > 50% de P1 abs, el flujo se vuelve sónico (crítico).')}
            className="flex items-center gap-2 text-[10px] font-bold text-casucci-gray uppercase hover:text-casucci-red transition-colors"
          >
            Caída de Presión (ΔP) <Info className="w-3 h-3 opacity-40" />
          </button>
          <div className="flex items-center gap-2">
            {isCritical && fluidType === 'gas' && (
              <div className="flex items-center gap-1 text-[9px] font-bold text-casucci-red bg-casucci-red/10 px-2 py-0.5 rounded-full uppercase">
                <AlertCircle className="w-3 h-3" /> Flujo Crítico
              </div>
            )}
            <span className="text-sm font-black text-emerald-500">
              {(p1 - p2).toFixed(2)} {p1Unit}
            </span>
          </div>
        </div>

        {/* Temperature (Only for Gas) */}
        {fluidType === 'gas' && (
          <div className="bg-white border border-casucci-gray/20 rounded-2xl p-3 flex flex-col gap-1 shadow-sm">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-bold text-casucci-gray uppercase flex items-center gap-1">
                <Thermometer className="w-3 h-3" /> Temperatura
              </label>
            </div>
            <div className="flex items-center gap-2">
              <input 
                type="number" 
                value={temp}
                onChange={(e) => setTemp(Number(e.target.value))}
                className="w-full bg-transparent text-lg font-black outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <UnitSelector label="Temp" value={tempUnit} options={UNITS.temp} onChange={setTempUnit} />
            </div>
          </div>
        )}

        {/* Fluid Selector */}
        <div className={`${fluidType === 'gas' ? 'col-span-1' : 'col-span-2'} bg-white border border-casucci-gray/20 rounded-2xl p-3 flex flex-col gap-1 shadow-sm`}>
          <div className="flex items-center justify-between">
            <label className="text-[10px] font-bold text-casucci-gray uppercase flex items-center gap-1">
              <Droplets className="w-3 h-3" /> Fluido
            </label>
          </div>
          <select 
            value={selectedFluid}
            onChange={(e) => setSelectedFluid(e.target.value)}
            className="w-full bg-transparent text-sm font-bold outline-none appearance-none"
          >
            {FLUIDS[fluidType].map(f => (
              <option key={f.name} value={f.name}>{f.name}</option>
            ))}
          </select>
        </div>

        {/* SG Input */}
        <div className="bg-white border border-casucci-gray/20 rounded-2xl p-3 flex flex-col gap-1 shadow-sm">
          <div className="flex items-center justify-between">
            <label className="text-[10px] font-bold text-casucci-gray uppercase flex items-center gap-1">
              <Activity className="w-3 h-3" /> Gravedad Específica (G)
            </label>
            <button 
              onClick={() => openModal('Gravedad Específica (G)', 'Relación entre la densidad del fluido y la densidad del agua (líquidos) o aire (gases) en condiciones estándar.')}
              className="p-1 hover:bg-casucci-gray/10 rounded-full transition-colors"
            >
              <Info className="w-3 h-3 text-casucci-gray/40" />
            </button>
          </div>
          <input 
            type="number" 
            step="0.001"
            value={sg}
            onChange={(e) => setSg(Number(e.target.value))}
            className="w-full bg-transparent text-lg font-black text-black outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          />
        </div>

        {/* Dynamic Input (Flow or Cv) */}
        <div className="bg-white border border-casucci-gray/20 rounded-2xl p-3 flex flex-col gap-1 shadow-sm">
          <div className="flex items-center justify-between">
            <label className="text-[10px] font-bold text-casucci-gray uppercase flex items-center gap-1">
              {calcMode === 'cv' ? <Activity className="w-3 h-3" /> : <Calculator className="w-3 h-3" />}
              {calcMode === 'cv' ? 'Caudal' : 'Cv'}
            </label>
            <button 
              onClick={() => openModal(calcMode === 'cv' ? 'Caudal (Q)' : 'Coeficiente de Flujo (Cv)', calcMode === 'cv' ? 'El volumen de fluido que pasa por la válvula por unidad de tiempo.' : 'Capacidad de flujo de una válvula. Se define como el número de galones de agua por minuto que pasarán a través de una válvula con una caída de presión de 1 PSI.')}
              className="p-1 hover:bg-casucci-gray/10 rounded-full transition-colors"
            >
              <Info className="w-3 h-3 text-casucci-gray/40" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <input 
              type="number" 
              value={calcMode === 'cv' ? flow : cvInput}
              onChange={(e) => calcMode === 'cv' ? setFlow(Number(e.target.value)) : setCvInput(Number(e.target.value))}
              className="w-full bg-transparent text-lg font-black text-black outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
            {calcMode === 'cv' && (
              <UnitSelector 
                label="Flow" 
                value={flowUnit} 
                options={fluidType === 'liquid' ? UNITS.flowLiquid : UNITS.flowGas} 
                onChange={setFlowUnit} 
              />
            )}
          </div>
        </div>
      </div>

      <TechnicalModal 
        isOpen={modalInfo.isOpen}
        onClose={() => setModalInfo({ ...modalInfo, isOpen: false })}
        title={modalInfo.title}
        content={modalInfo.content}
        image={modalInfo.image}
      />
    </div>
  );
}
