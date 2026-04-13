import { useState } from 'react';
import { Tuberias } from './coreLogic';
import appData from './data.json';
import { Calculator } from 'lucide-react';

export function TuberiasView({ onResult }: { onResult: (res: any) => void }) {
  const [material, setMaterial] = useState(appData.materiales[0].id);
  const [od, setOd] = useState('');
  const [espesor, setEspesor] = useState('');
  const [temp, setTemp] = useState('');
  const [co, setCo] = useState(1);

  const handleCalcular = () => {
    const resPresion = Tuberias.calcularPresiones(
      Number(material), Number(od), Number(espesor), Number(co), Number(temp)
    );
    
    if (!resPresion.success) {
      onResult(resPresion);
      return;
    }

    const resPeso = Tuberias.calcularPesoPorMetro(Number(od), Number(espesor));
    
    onResult({
      success: true,
      data: {
        ...resPresion.data,
        ...(resPeso.success ? resPeso.data : {})
      }
    });
  };

  return (
    <div className="p-6 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-3xl font-bold mb-6 uppercase tracking-widest border-b border-casucci-red pb-2 inline-block">Cálculo de Tuberías</h2>
      
      <div className="space-y-5">
        <div>
          <label className="block text-casucci-gray text-sm font-bold mb-2 uppercase tracking-wider">Material</label>
          <select className="w-full bg-black border border-casucci-gray/40 text-white p-4 rounded-xl focus:border-casucci-red outline-none appearance-none"
            value={material} onChange={e => setMaterial(Number(e.target.value))}>
            {appData.materiales.map(m => <option key={m.id} value={m.id}>{m.nombre}</option>)}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-casucci-gray text-sm font-bold mb-2 uppercase tracking-wider">D. Exterior (mm)</label>
            <input type="number" step="0.01" className="w-full bg-black border border-casucci-gray/40 text-white p-4 rounded-xl focus:border-casucci-red outline-none"
              value={od} onChange={e => setOd(e.target.value)} placeholder="Ej: 25.4" />
          </div>
          <div>
            <label className="block text-casucci-gray text-sm font-bold mb-2 uppercase tracking-wider">Espesor (mm)</label>
            <input type="number" step="0.01" className="w-full bg-black border border-casucci-gray/40 text-white p-4 rounded-xl focus:border-casucci-red outline-none"
              value={espesor} onChange={e => setEspesor(e.target.value)} placeholder="Ej: 2.11" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-casucci-gray text-sm font-bold mb-2 uppercase tracking-wider">Temp. (°C)</label>
            <input type="number" className="w-full bg-black border border-casucci-gray/40 text-white p-4 rounded-xl focus:border-casucci-red outline-none"
              value={temp} onChange={e => setTemp(e.target.value)} placeholder="Ej: 120" />
          </div>
          <div>
            <label className="block text-casucci-gray text-sm font-bold mb-2 uppercase tracking-wider">Cond. Operativa</label>
            <select className="w-full bg-black border border-casucci-gray/40 text-white p-4 rounded-xl focus:border-casucci-red outline-none appearance-none"
              value={co} onChange={e => setCo(Number(e.target.value))}>
              <option value={1}>CO-1 (Leve)</option>
              <option value={2}>CO-2 (Media)</option>
              <option value={3}>CO-3 (Severa)</option>
            </select>
          </div>
        </div>

        <button onClick={handleCalcular} className="w-full bg-casucci-red text-white font-bold py-4 px-6 rounded-xl hover:bg-red-700 active:scale-95 transition-all shadow-[0_0_20px_rgba(236,28,36,0.3)] flex justify-center items-center gap-2 uppercase tracking-widest mt-8">
          <Calculator className="w-5 h-5" /> Calcular Parámetros
        </button>
      </div>
    </div>
  )
}
