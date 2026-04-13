import React, { useState, useEffect } from 'react';
import { User, Save, Loader2, LogOut } from 'lucide-react';

const URL_GOOGLE_SCRIPT = "https://script.google.com/macros/s/AKfycbzf899UkKzzdfjTWOHx2kubnwvz4sIUmjHX1xVRfMKlfw28ZJAE3ZjXO_nZzoh93G_z/exec";

const SECTORES = [
  "Oil&Gas", "Minería", "Nuclear", "Naval", "Cemento", 
  "Papel", "Vidrio", "Energía Renovable", "Otros"
];

export function PerfilView({ onLogout }: { onLogout: () => void }) {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    empresa: '',
    sector: '',
    sectorOtro: '',
    cargo: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const savedData = localStorage.getItem('casucci_user_data');
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      await fetch(URL_GOOGLE_SCRIPT, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      localStorage.setItem('casucci_user_data', JSON.stringify(formData));
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center gap-2 mb-4 border-b border-casucci-red pb-2">
        <User className="text-casucci-red w-6 h-6" />
        <h2 className="text-xl font-bold uppercase tracking-widest">Mi Perfil</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-0.5">
            <label className="text-[9px] text-casucci-gray uppercase font-bold ml-1">Nombre</label>
            <input required type="text" 
              className="w-full bg-black border border-casucci-gray/40 text-white p-2 rounded text-sm focus:border-casucci-red outline-none transition-all"
              value={formData.nombre} onChange={e => setFormData({...formData, nombre: e.target.value})}
            />
          </div>
          <div className="space-y-0.5">
            <label className="text-[9px] text-casucci-gray uppercase font-bold ml-1">Email</label>
            <input required type="email" 
              className="w-full bg-black border border-casucci-gray/40 text-white p-2 rounded text-sm focus:border-casucci-red outline-none transition-all"
              value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-0.5">
            <label className="text-[9px] text-casucci-gray uppercase font-bold ml-1">Empresa</label>
            <input required type="text" 
              className="w-full bg-black border border-casucci-gray/40 text-white p-2 rounded text-sm focus:border-casucci-red outline-none transition-all"
              value={formData.empresa} onChange={e => setFormData({...formData, empresa: e.target.value})}
            />
          </div>
          <div className="space-y-0.5">
            <label className="text-[9px] text-casucci-gray uppercase font-bold ml-1">Cargo</label>
            <input required type="text" 
              className="w-full bg-black border border-casucci-gray/40 text-white p-2 rounded text-sm focus:border-casucci-red outline-none transition-all"
              value={formData.cargo} onChange={e => setFormData({...formData, cargo: e.target.value})}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-0.5">
            <label className="text-[9px] text-casucci-gray uppercase font-bold ml-1">Sector</label>
            <select required 
              className="w-full bg-black border border-casucci-gray/40 text-white p-2 rounded text-sm focus:border-casucci-red outline-none transition-all appearance-none"
              value={formData.sector} onChange={e => setFormData({...formData, sector: e.target.value})}
            >
              {SECTORES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="space-y-0.5">
            <label className="text-[9px] text-casucci-gray uppercase font-bold ml-1">Teléfono</label>
            <input required type="tel" 
              className="w-full bg-black border border-casucci-gray/40 text-white p-2 rounded text-sm focus:border-casucci-red outline-none transition-all"
              value={formData.telefono} onChange={e => setFormData({...formData, telefono: e.target.value})}
            />
          </div>
        </div>
        
        {formData.sector === 'Otros' && (
          <div className="space-y-0.5">
            <label className="text-[9px] text-casucci-gray uppercase font-bold ml-1">Especificar Sector</label>
            <input required type="text" 
              className="w-full bg-black border border-casucci-gray/40 text-white p-2 rounded text-sm focus:border-casucci-red outline-none transition-all"
              value={formData.sectorOtro} onChange={e => setFormData({...formData, sectorOtro: e.target.value})}
            />
          </div>
        )}

        <div className="pt-2 space-y-2">
          <button disabled={loading} type="submit" className="w-full bg-casucci-red text-white font-bold py-2.5 px-4 rounded hover:bg-red-700 active:scale-95 transition-all shadow-[0_0_10px_rgba(236,28,36,0.3)] flex justify-center items-center uppercase tracking-widest text-xs">
            {loading ? <Loader2 className="animate-spin w-4 h-4" /> : (
              <div className="flex items-center gap-2">
                <Save className="w-4 h-4" />
                {success ? '¡Actualizado!' : 'Guardar Cambios'}
              </div>
            )}
          </button>

          <button type="button" onClick={onLogout} className="w-full border border-casucci-gray/20 text-casucci-gray font-bold py-2 px-4 rounded hover:bg-casucci-gray/10 transition-all flex justify-center items-center uppercase tracking-widest gap-2 text-[10px]">
            <LogOut className="w-3 h-3" /> Cerrar Sesión
          </button>
        </div>
      </form>
    </div>
  );
}
