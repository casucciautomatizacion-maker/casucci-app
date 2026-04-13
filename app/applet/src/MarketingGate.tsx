import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Loader2 } from 'lucide-react';

const URL_GOOGLE_SCRIPT = "https://script.google.com/macros/s/AKfycbzf899UkKzzdfjTWOHx2kubnwvz4sIUmjHX1xVRfMKlfw28ZJAE3ZjXO_nZzoh93G_z/exec";

const SECTORES = [
  "Oil&Gas", "Minería", "Nuclear", "Naval", "Cemento", 
  "Papel", "Vidrio", "Energía Renovable", "Otros"
];

export function MarketingGate({ onComplete }: { onComplete: () => void }) {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    empresa: '',
    sector: '',
    sectorOtro: '',
    cargo: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Fetch POST a la URL de Google Script
      await fetch(URL_GOOGLE_SCRIPT, {
        method: 'POST',
        mode: 'no-cors', // Necesario para Google Apps Script sin preflight complejo
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });
      
      // Asumimos éxito si no hay error de red (no-cors no devuelve status 200 legible)
      localStorage.setItem('casucci_session', 'active');
      onComplete();
    } catch (err) {
      setError('Error de conexión. Verifique su red e intente nuevamente.');
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-casucci-darker flex flex-col items-center justify-center p-6 overflow-y-auto"
    >
      <div className="w-full max-w-md bg-casucci-dark p-8 rounded-2xl border border-casucci-gray/20 shadow-[0_0_30px_rgba(236,28,36,0.15)]">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-casucci-red/10 rounded-full flex items-center justify-center border border-casucci-red/30">
            <ShieldCheck className="text-casucci-red w-8 h-8" />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-center mb-2 uppercase tracking-wider">Acceso Restringido</h1>
        <p className="text-casucci-gray text-center mb-8 text-sm">
          Sistema de Ingeniería Casucci. Por favor, identifíquese para acceder a las herramientas de cálculo.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input required type="text" placeholder="Nombre Completo" 
              className="w-full bg-black border border-casucci-gray/40 text-white p-3 rounded focus:border-casucci-red focus:ring-1 focus:ring-casucci-red outline-none transition-all"
              value={formData.nombre} onChange={e => setFormData({...formData, nombre: e.target.value})}
            />
          </div>
          <div>
            <input required type="email" placeholder="Email Corporativo" 
              className="w-full bg-black border border-casucci-gray/40 text-white p-3 rounded focus:border-casucci-red focus:ring-1 focus:ring-casucci-red outline-none transition-all"
              value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <div>
            <input required type="text" placeholder="Empresa" 
              className="w-full bg-black border border-casucci-gray/40 text-white p-3 rounded focus:border-casucci-red focus:ring-1 focus:ring-casucci-red outline-none transition-all"
              value={formData.empresa} onChange={e => setFormData({...formData, empresa: e.target.value})}
            />
          </div>
          <div>
            <select required 
              className="w-full bg-black border border-casucci-gray/40 text-white p-3 rounded focus:border-casucci-red focus:ring-1 focus:ring-casucci-red outline-none transition-all appearance-none"
              value={formData.sector} onChange={e => setFormData({...formData, sector: e.target.value})}
            >
              <option value="" disabled>Seleccione su Sector</option>
              {SECTORES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          
          <AnimatePresence>
            {formData.sector === 'Otros' && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <input required type="text" placeholder="Especifique su sector" 
                  className="w-full bg-black border border-casucci-gray/40 text-white p-3 rounded focus:border-casucci-red focus:ring-1 focus:ring-casucci-red outline-none transition-all mt-4"
                  value={formData.sectorOtro} onChange={e => setFormData({...formData, sectorOtro: e.target.value})}
                />
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <input required type="text" placeholder="Cargo" 
              className="w-full bg-black border border-casucci-gray/40 text-white p-3 rounded focus:border-casucci-red focus:ring-1 focus:ring-casucci-red outline-none transition-all"
              value={formData.cargo} onChange={e => setFormData({...formData, cargo: e.target.value})}
            />
          </div>

          {error && <p className="text-casucci-red text-sm text-center">{error}</p>}

          <button disabled={loading} type="submit" className="w-full bg-casucci-red text-white font-bold py-3 px-6 rounded hover:bg-red-700 active:scale-95 transition-all shadow-[0_0_15px_rgba(236,28,36,0.4)] flex justify-center items-center uppercase tracking-widest mt-4 disabled:opacity-70">
            {loading ? <Loader2 className="animate-spin w-5 h-5" /> : 'Ingresar al Sistema'}
          </button>
        </form>
      </div>
    </motion.div>
  );
}
