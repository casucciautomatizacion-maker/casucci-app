import { useState, useEffect } from 'react';
import { MarketingGate } from './MarketingGate';
import { BottomSheet } from './BottomSheet';
import { TuberiasView } from './TuberiasView';
import { ORingsView } from './ORingsView';
import { Activity, CircleDashed, Home, User, Download } from 'lucide-react';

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
    <div className="min-h-screen bg-casucci-darker text-white font-sans">
      {/* Top Bar */}
      <header className="bg-casucci-dark border-b border-casucci-gray/20 p-4 flex justify-between items-center sticky top-0 z-30">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-casucci-red rounded flex items-center justify-center font-bold text-white">C</div>
          <h1 className="font-bold tracking-widest uppercase text-lg">Casucci S.A.</h1>
        </div>
        {deferredPrompt && (
          <button onClick={handleInstallClick} className="flex items-center gap-2 bg-casucci-red/20 text-casucci-red border border-casucci-red/50 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-casucci-red hover:text-white transition-all animate-pulse">
            <Download className="w-3 h-3" /> Instalar App (Offline)
          </button>
        )}
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-md mx-auto">
        {activeTab === 'home' && (
          <div className="p-6 animate-in fade-in duration-500">
            <h2 className="text-3xl font-bold mb-4 uppercase tracking-widest">Ingeniería<br/><span className="text-casucci-red">Avanzada</span></h2>
            <p className="text-casucci-gray mb-8">Bienvenido al sistema PWA Client-Side de Casucci Automatización S.A. Seleccione un módulo en la barra inferior para comenzar.</p>
            
            <div className="grid grid-cols-2 gap-4">
              <div onClick={() => setActiveTab('tuberias')} className="bg-casucci-dark p-6 rounded-2xl border border-casucci-gray/20 flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-casucci-red transition-colors">
                <Activity className="w-10 h-10 text-casucci-red" />
                <span className="uppercase tracking-wider text-sm font-bold">Tuberías</span>
              </div>
              <div onClick={() => setActiveTab('orings')} className="bg-casucci-dark p-6 rounded-2xl border border-casucci-gray/20 flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-casucci-red transition-colors">
                <CircleDashed className="w-10 h-10 text-casucci-red" />
                <span className="uppercase tracking-wider text-sm font-bold">O-Rings</span>
              </div>
            </div>
          </div>
        )}
        {activeTab === 'tuberias' && <TuberiasView onResult={setBottomSheetResult} />}
        {activeTab === 'orings' && <ORingsView onResult={setBottomSheetResult} />}
        {activeTab === 'perfil' && (
          <div className="p-6 animate-in fade-in duration-500">
            <h2 className="text-3xl font-bold mb-6 uppercase tracking-widest border-b border-casucci-red pb-2 inline-block">Perfil</h2>
            <p className="text-casucci-gray">Sesión activa verificada localmente.</p>
            <button onClick={() => { localStorage.removeItem('casucci_session'); setIsAuthenticated(false); }} className="mt-8 border border-casucci-red text-casucci-red px-6 py-3 rounded-xl uppercase tracking-widest font-bold w-full hover:bg-casucci-red hover:text-white transition-colors">
              Cerrar Sesión
            </button>
          </div>
        )}
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 w-full bg-casucci-dark/90 backdrop-blur-md border-t border-casucci-gray/20 flex justify-around items-center p-2 pb-safe z-30">
        <NavItem icon={<Home />} label="Inicio" active={activeTab === 'home'} onClick={() => setActiveTab('home')} />
        <NavItem icon={<Activity />} label="Tuberías" active={activeTab === 'tuberias'} onClick={() => setActiveTab('tuberias')} />
        <NavItem icon={<CircleDashed />} label="O-Rings" active={activeTab === 'orings'} onClick={() => setActiveTab('orings')} />
        <NavItem icon={<User />} label="Perfil" active={activeTab === 'perfil'} onClick={() => setActiveTab('perfil')} />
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
