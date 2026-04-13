import { useState, useEffect } from 'react';
import { MarketingGate } from './MarketingGate';
import { BottomSheet } from './BottomSheet';
import { TuberiasView } from './TuberiasView';
import { ORingsView } from './ORingsView';
import { CalculadoraCaudal } from './CalculadoraCaudal';
import { AcademiaView } from './AcademiaView';
import { PerfilView } from './PerfilView';
import { Activity, CircleDashed, User, Download, Calculator, GraduationCap, Settings } from 'lucide-react';

const LOGO_URL = "https://raw.githubusercontent.com/carlamvara/casucci/main/public/Logo_Casucci_transparente.png";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [bottomSheetResult, setBottomSheetResult] = useState<any>(null);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    if (localStorage.getItem('casucci_session') === 'active') {
      setIsAuthenticated(true);
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    });
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
      }
    }
  };

  if (!isAuthenticated) {
    return <MarketingGate onComplete={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen bg-casucci-darker text-white font-sans flex flex-col">
      {/* Red Top Accent Bar */}
      <div className="h-1 bg-casucci-red w-full fixed top-0 z-50 shadow-[0_0_10px_rgba(236,28,36,0.5)]" />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-md mx-auto pb-24">
        {activeTab === 'home' && (
          <div className="px-6 sm:px-8 animate-in fade-in zoom-in-95 duration-700 flex flex-col justify-center min-h-[calc(100vh-80px)] pt-6 relative">
            {/* Subtle Profile Access */}
            <button 
              onClick={() => {
                console.log("Settings clicked");
                setActiveTab('perfil');
              }}
              className="absolute top-4 right-4 p-3 bg-casucci-dark/60 rounded-full border border-casucci-gray/20 text-casucci-gray hover:text-casucci-red transition-all z-50 active:scale-90"
              aria-label="Configuración"
            >
              <Settings className="w-6 h-6" />
            </button>

            {/* Brand Header Section */}
            <div className="flex flex-col items-center mb-4 relative">
               <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-40 h-40 bg-casucci-red/10 blur-3xl rounded-full pointer-events-none" />
               <img src={LOGO_URL} alt="Casucci Logo" className="w-28 sm:w-40 h-auto mb-3 drop-shadow-[0_0_20px_rgba(236,28,36,0.4)] relative z-10" referrerPolicy="no-referrer" />
               <h2 className="text-xl sm:text-3xl font-bold uppercase tracking-[0.2em] text-center leading-tight">
                 Ingeniería <span className="text-casucci-red">Avanzada</span>
               </h2>
               <div className="h-0.5 w-12 bg-casucci-red mt-2 rounded-full" />
            </div>
            
            {/* Bento Grid Layout */}
            <div className="grid grid-cols-2 gap-3 w-full max-w-[320px] mx-auto">
              {/* Primary Card: Tuberías */}
              <div 
                onClick={() => setActiveTab('tuberias')} 
                className="col-span-2 bg-casucci-dark/40 backdrop-blur-sm p-4 rounded-2xl border border-casucci-gray/20 flex items-center justify-between cursor-pointer hover:border-casucci-red group transition-all duration-300 overflow-hidden relative"
              >
                <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-casucci-red/5 rounded-full blur-2xl group-hover:bg-casucci-red/10 transition-colors" />
                <div className="flex flex-col">
                  <span className="text-base font-bold uppercase tracking-wider">Tuberías</span>
                  <span className="text-xs text-casucci-gray">Cálculo de presión y peso</span>
                </div>
                <Activity className="w-6 h-6 text-casucci-red group-hover:scale-110 transition-transform" />
              </div>

              {/* Secondary Card: O-Rings */}
              <div 
                onClick={() => setActiveTab('orings')} 
                className="bg-casucci-dark/40 backdrop-blur-sm p-4 rounded-2xl border border-casucci-gray/20 flex flex-col items-start justify-between aspect-square cursor-pointer hover:border-casucci-red group transition-all duration-300"
              >
                <CircleDashed className="w-6 h-6 text-casucci-red group-hover:rotate-90 transition-transform duration-500" />
                <div className="flex flex-col">
                  <span className="text-sm font-bold uppercase tracking-wider">O-Rings</span>
                  <span className="text-xs text-casucci-gray">Alojamientos</span>
                </div>
              </div>

              {/* Secondary Card: Caudal */}
              <div 
                onClick={() => setActiveTab('calculadora')} 
                className="bg-casucci-dark/40 backdrop-blur-sm p-4 rounded-2xl border border-casucci-gray/20 flex flex-col items-start justify-between aspect-square cursor-pointer hover:border-casucci-red group transition-all duration-300"
              >
                <Calculator className="w-6 h-6 text-casucci-red group-hover:scale-110 transition-transform" />
                <div className="flex flex-col">
                  <span className="text-sm font-bold uppercase tracking-wider">Caudal</span>
                  <span className="text-xs text-casucci-gray">Cálculo Cv</span>
                </div>
              </div>

              {/* Academia Card: Wide Footer Style */}
              <div 
                onClick={() => setActiveTab('academia')} 
                className="col-span-2 bg-casucci-dark/20 p-4 rounded-xl border border-casucci-gray/10 flex items-center gap-4 cursor-pointer hover:bg-casucci-dark/40 transition-all"
              >
                <div className="w-10 h-10 rounded-full bg-casucci-red/10 flex items-center justify-center border border-casucci-red/20">
                  <GraduationCap className="w-5 h-5 text-casucci-red" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold uppercase tracking-widest">Academia Casucci</span>
                  <span className="text-[10px] text-casucci-gray uppercase">Cursos, manuales y soporte técnico</span>
                </div>
              </div>
            </div>
          </div>
        )}
        {activeTab === 'tuberias' && <TuberiasView onResult={setBottomSheetResult} />}
        {activeTab === 'orings' && <ORingsView onResult={setBottomSheetResult} />}
        {activeTab === 'calculadora' && <CalculadoraCaudal />}
        {activeTab === 'academia' && <AcademiaView />}
        {activeTab === 'perfil' && <PerfilView onLogout={() => { localStorage.removeItem('casucci_session'); setIsAuthenticated(false); setActiveTab('home'); }} />}
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 w-full bg-casucci-dark/95 backdrop-blur-md border-t border-casucci-gray/20 flex justify-around items-center p-2 pb-safe z-30 h-20">
        <div className="flex flex-1 justify-around">
          <NavItem icon={<Activity />} label="Tuberías" active={activeTab === 'tuberias'} onClick={() => setActiveTab('tuberias')} />
          <NavItem icon={<CircleDashed />} label="O-Rings" active={activeTab === 'orings'} onClick={() => setActiveTab('orings')} />
        </div>

        <button 
          onClick={() => setActiveTab('home')} 
          className={`relative -top-6 flex flex-col items-center justify-center transition-all duration-300 px-2 ${activeTab === 'home' ? 'scale-125' : 'opacity-90 hover:opacity-100'}`}
        >
          <img src={LOGO_URL} alt="Home" className="w-16 h-auto drop-shadow-[0_0_10px_rgba(236,28,36,0.4)]" referrerPolicy="no-referrer" />
        </button>

        <div className="flex flex-1 justify-around">
          <NavItem icon={<Calculator />} label="Caudal" active={activeTab === 'calculadora'} onClick={() => setActiveTab('calculadora')} />
          <NavItem icon={<GraduationCap />} label="Academia" active={activeTab === 'academia'} onClick={() => setActiveTab('academia')} />
        </div>
      </nav>

      {/* Bottom Sheet for Results */}
      <BottomSheet isOpen={!!bottomSheetResult} onClose={() => setBottomSheetResult(null)} result={bottomSheetResult} />
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void }) {
  return (
    <button onClick={onClick} className={`flex flex-col items-center justify-center w-16 h-14 gap-1 transition-all ${active ? 'text-casucci-red scale-110' : 'text-casucci-gray hover:text-white'}`}>
      <div className="w-6 h-6">{icon}</div>
      <span className="text-[10px] uppercase tracking-wider font-bold">{label}</span>
    </button>
  )
}

