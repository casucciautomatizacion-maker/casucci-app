import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Loader2, Mail, MessageSquare, Phone, ArrowLeft, Chrome } from 'lucide-react';

const URL_GOOGLE_SCRIPT = "https://script.google.com/macros/s/AKfycbzf899UkKzzdfjTWOHx2kubnwvz4sIUmjHX1xVRfMKlfw28ZJAE3ZjXO_nZzoh93G_z/exec";

const SECTORES = [
  "Oil&Gas", "Minería", "Nuclear", "Naval", "Cemento", 
  "Papel", "Vidrio", "Energía Renovable", "Otros"
];

type Step = 'INITIAL' | 'REGISTER' | 'LOGIN' | 'OTP_METHOD' | 'OTP_VERIFY';

export function MarketingGate({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState<Step>('INITIAL');
  const [otpMethod, setOtpMethod] = useState<'SMS' | 'WHATSAPP' | 'MAIL' | null>(null);
  const [otpCode, setOtpCode] = useState('');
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
  const [error, setError] = useState('');

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep('OTP_METHOD');
  };

  const handleOtpMethodSelect = (method: 'SMS' | 'WHATSAPP' | 'MAIL') => {
    setOtpMethod(method);
    setLoading(true);
    // Simulación de envío
    setTimeout(() => {
      setLoading(false);
      setStep('OTP_VERIFY');
    }, 1500);
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Simulación de guardado en Google Sheets
      await fetch(URL_GOOGLE_SCRIPT, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      localStorage.setItem('casucci_session', 'active');
      localStorage.setItem('casucci_user_data', JSON.stringify(formData));
      onComplete();
    } catch (err) {
      setError('Error de conexión. Verifique su red e intente nuevamente.');
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      localStorage.setItem('casucci_session', 'active');
      onComplete();
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-casucci-darker flex flex-col items-center justify-center p-6 overflow-y-auto"
    >
      <div className="w-full max-w-md bg-casucci-dark p-8 rounded-2xl border border-casucci-gray/20 shadow-[0_0_30px_rgba(236,28,36,0.15)] relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-casucci-red/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-casucci-red/10 rounded-full flex items-center justify-center border border-casucci-red/30">
            <ShieldCheck className="text-casucci-red w-8 h-8" />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 'INITIAL' && (
            <motion.div key="initial" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="text-center">
                <h1 className="text-2xl font-bold uppercase tracking-wider mb-2">Bienvenido</h1>
                <p className="text-casucci-gray text-sm">Acceda a las herramientas de ingeniería avanzada de Casucci.</p>
              </div>
              
              <div className="space-y-3">
                <button onClick={() => setStep('REGISTER')} className="w-full bg-casucci-red text-white font-bold py-3 px-6 rounded hover:bg-red-700 active:scale-95 transition-all shadow-[0_0_15px_rgba(236,28,36,0.3)] uppercase tracking-widest text-sm">
                  Crear Cuenta
                </button>
                <button onClick={() => setStep('LOGIN')} className="w-full border border-casucci-gray/30 text-white font-bold py-3 px-6 rounded hover:bg-casucci-gray/10 active:scale-95 transition-all uppercase tracking-widest text-sm">
                  Iniciar Sesión
                </button>
              </div>

              <div className="relative flex items-center py-2">
                <div className="flex-grow border-t border-casucci-gray/20"></div>
                <span className="flex-shrink mx-4 text-casucci-gray text-[10px] uppercase tracking-widest">O continuar con</span>
                <div className="flex-grow border-t border-casucci-gray/20"></div>
              </div>

              <button onClick={handleGoogleLogin} className="w-full bg-white text-black font-bold py-3 px-6 rounded hover:bg-gray-200 active:scale-95 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-sm">
                <Chrome className="w-5 h-5" /> Google
              </button>
            </motion.div>
          )}

          {step === 'REGISTER' && (
            <motion.div key="register" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <button onClick={() => setStep('INITIAL')} className="flex items-center gap-2 text-casucci-gray hover:text-white mb-4 transition-colors text-xs uppercase tracking-widest">
                <ArrowLeft className="w-4 h-4" /> Volver
              </button>
              <h2 className="text-xl font-bold mb-6 uppercase tracking-wider">Registro de Usuario</h2>
              <form onSubmit={handleRegisterSubmit} className="space-y-3">
                <input required type="text" placeholder="Nombre Completo" 
                  className="w-full bg-black border border-casucci-gray/40 text-white p-3 rounded text-sm focus:border-casucci-red outline-none transition-all"
                  value={formData.nombre} onChange={e => setFormData({...formData, nombre: e.target.value})}
                />
                <input required type="email" placeholder="Email Corporativo" 
                  className="w-full bg-black border border-casucci-gray/40 text-white p-3 rounded text-sm focus:border-casucci-red outline-none transition-all"
                  value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                />
                <input required type="tel" placeholder="Teléfono Móvil (WhatsApp)" 
                  className="w-full bg-black border border-casucci-gray/40 text-white p-3 rounded text-sm focus:border-casucci-red outline-none transition-all"
                  value={formData.telefono} onChange={e => setFormData({...formData, telefono: e.target.value})}
                />
                <input required type="text" placeholder="Empresa" 
                  className="w-full bg-black border border-casucci-gray/40 text-white p-3 rounded text-sm focus:border-casucci-red outline-none transition-all"
                  value={formData.empresa} onChange={e => setFormData({...formData, empresa: e.target.value})}
                />
                <select required 
                  className="w-full bg-black border border-casucci-gray/40 text-white p-3 rounded text-sm focus:border-casucci-red outline-none transition-all appearance-none"
                  value={formData.sector} onChange={e => setFormData({...formData, sector: e.target.value})}
                >
                  <option value="" disabled>Sector</option>
                  {SECTORES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                {formData.sector === 'Otros' && (
                  <input required type="text" placeholder="Especifique su sector" 
                    className="w-full bg-black border border-casucci-gray/40 text-white p-3 rounded text-sm focus:border-casucci-red outline-none transition-all"
                    value={formData.sectorOtro} onChange={e => setFormData({...formData, sectorOtro: e.target.value})}
                  />
                )}
                <input required type="text" placeholder="Cargo" 
                  className="w-full bg-black border border-casucci-gray/40 text-white p-3 rounded text-sm focus:border-casucci-red outline-none transition-all"
                  value={formData.cargo} onChange={e => setFormData({...formData, cargo: e.target.value})}
                />
                <button type="submit" className="w-full bg-casucci-red text-white font-bold py-3 px-6 rounded hover:bg-red-700 active:scale-95 transition-all uppercase tracking-widest text-sm mt-4">
                  Continuar
                </button>
              </form>
            </motion.div>
          )}

          {step === 'LOGIN' && (
            <motion.div key="login" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <button onClick={() => setStep('INITIAL')} className="flex items-center gap-2 text-casucci-gray hover:text-white mb-4 transition-colors text-xs uppercase tracking-widest">
                <ArrowLeft className="w-4 h-4" /> Volver
              </button>
              <h2 className="text-xl font-bold mb-6 uppercase tracking-wider">Iniciar Sesión</h2>
              <form onSubmit={(e) => { e.preventDefault(); setStep('OTP_METHOD'); }} className="space-y-4">
                <p className="text-xs text-casucci-gray mb-2">Ingrese su email para recibir un código de acceso.</p>
                <input required type="email" placeholder="Email" 
                  className="w-full bg-black border border-casucci-gray/40 text-white p-3 rounded text-sm focus:border-casucci-red outline-none transition-all"
                  value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                />
                <button type="submit" className="w-full bg-casucci-red text-white font-bold py-3 px-6 rounded hover:bg-red-700 active:scale-95 transition-all uppercase tracking-widest text-sm mt-2">
                  Recibir Código
                </button>
              </form>
            </motion.div>
          )}

          {step === 'OTP_METHOD' && (
            <motion.div key="otp_method" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="text-center">
              <h2 className="text-xl font-bold mb-2 uppercase tracking-wider">Verificación OTP</h2>
              <p className="text-casucci-gray text-sm mb-8">Seleccione el método para recibir su código de seguridad.</p>
              
              <div className="grid grid-cols-1 gap-3">
                <button 
                  disabled={loading}
                  onClick={() => handleOtpMethodSelect('WHATSAPP')}
                  className="flex items-center justify-between p-4 bg-black border border-casucci-gray/30 rounded-xl hover:border-casucci-red transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-5 h-5 text-casucci-red" />
                    <span className="text-sm font-bold uppercase tracking-widest">WhatsApp</span>
                  </div>
                  {loading && otpMethod === 'WHATSAPP' ? <Loader2 className="animate-spin w-4 h-4" /> : <div className="w-2 h-2 rounded-full bg-casucci-gray/20 group-hover:bg-casucci-red transition-colors" />}
                </button>

                <button 
                  disabled={loading}
                  onClick={() => handleOtpMethodSelect('SMS')}
                  className="flex items-center justify-between p-4 bg-black border border-casucci-gray/30 rounded-xl hover:border-casucci-red transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-casucci-red" />
                    <span className="text-sm font-bold uppercase tracking-widest">SMS</span>
                  </div>
                  {loading && otpMethod === 'SMS' ? <Loader2 className="animate-spin w-4 h-4" /> : <div className="w-2 h-2 rounded-full bg-casucci-gray/20 group-hover:bg-casucci-red transition-colors" />}
                </button>

                <button 
                  disabled={loading}
                  onClick={() => handleOtpMethodSelect('MAIL')}
                  className="flex items-center justify-between p-4 bg-black border border-casucci-gray/30 rounded-xl hover:border-casucci-red transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-casucci-red" />
                    <span className="text-sm font-bold uppercase tracking-widest">Email</span>
                  </div>
                  {loading && otpMethod === 'MAIL' ? <Loader2 className="animate-spin w-4 h-4" /> : <div className="w-2 h-2 rounded-full bg-casucci-gray/20 group-hover:bg-casucci-red transition-colors" />}
                </button>
              </div>
            </motion.div>
          )}

          {step === 'OTP_VERIFY' && (
            <motion.div key="otp_verify" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="text-center">
              <h2 className="text-xl font-bold mb-2 uppercase tracking-wider">Ingrese el Código</h2>
              <p className="text-casucci-gray text-sm mb-8">Hemos enviado un código de 6 dígitos a su {otpMethod}.</p>
              
              <form onSubmit={handleVerifyOtp} className="space-y-6">
                <input 
                  required 
                  type="text" 
                  maxLength={6}
                  placeholder="000000"
                  className="w-full bg-black border border-casucci-gray/40 text-white p-4 rounded-xl text-2xl text-center font-mono tracking-[0.5em] focus:border-casucci-red outline-none transition-all"
                  value={otpCode}
                  onChange={e => setOtpCode(e.target.value.replace(/\D/g, ''))}
                />
                
                <button disabled={loading || otpCode.length < 6} type="submit" className="w-full bg-casucci-red text-white font-bold py-3 px-6 rounded hover:bg-red-700 active:scale-95 transition-all uppercase tracking-widest text-sm disabled:opacity-50">
                  {loading ? <Loader2 className="animate-spin w-5 h-5 mx-auto" /> : 'Verificar y Entrar'}
                </button>

                <button type="button" onClick={() => setStep('OTP_METHOD')} className="text-[10px] text-casucci-gray uppercase tracking-widest hover:text-white transition-colors">
                  Reenviar código
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <button 
          type="button"
          onClick={() => {
            localStorage.setItem('casucci_session', 'active');
            onComplete();
          }}
          className="w-full mt-8 text-[9px] text-casucci-gray/40 uppercase tracking-[0.2em] hover:text-casucci-red transition-colors text-center"
        >
          Bypass Development Mode
        </button>
      </div>
    </motion.div>
  );
}
