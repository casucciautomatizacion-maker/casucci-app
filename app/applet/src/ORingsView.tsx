import { useState } from 'react';
import { ORings } from './coreLogic';
import appData from './data.json';
import { CircleDashed } from 'lucide-react';

export function ORingsView({ onResult }: { onResult: (res: any) => void }) {
  const [eje, setEje] = useState('');
  const [seccion, setSeccion] = useState(appData.orings.secciones_mm[0]);

  const handleCalcular = () => {
    const res = ORings.calcularAlojamiento(Number(eje), Number(seccion));
    onResult(res);
  };

  return (
    <div className="p-6 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-3xl font-bold mb-6 uppercase tracking-widest border-b border-casucci-red pb-2 inline-block">Diseño O-Rings</h2>
      
      <div className="space-y-5">
        <div>
          <label className="block text-casucci-gray text-sm font-bold mb-2 uppercase tracking-wider">Diámetro del Eje (mm)</label>
          <input type="number" step="0.01" className="w-full bg-black border border-casucci-gray/40 text-white p-4 rounded-xl focus:border-casucci-red outline-none"
            value={eje} onChange={e => setEje(e.target.value)} placeholder="Ej: 50.0" />
        </div>

        <div>
          <label className="block text-casucci-gray text-sm font-bold mb-2 uppercase tracking-wider">Sección del O-Ring (mm)</label>
          <select className="w-full bg-black border border-casucci-gray/40 text-white p-4 rounded-xl focus:border-casucci-red outline-none appearance-none"
            value={seccion} onChange={e => setSeccion(Number(e.target.value))}>
            {appData.orings.secciones_mm.map(s => <option key={s} value={s}>{s} mm</option>)}
          </select>
        </div>

        <button onClick={handleCalcular} className="w-full bg-casucci-red text-white font-bold py-4 px-6 rounded-xl hover:bg-red-700 active:scale-95 transition-all shadow-[0_0_20px_rgba(236,28,36,0.3)] flex justify-center items-center gap-2 uppercase tracking-widest mt-8">
          <CircleDashed className="w-5 h-5" /> Calcular Alojamiento
        </button>
      </div>
    </div>
  )
}
