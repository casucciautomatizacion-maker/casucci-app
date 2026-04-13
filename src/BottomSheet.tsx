import { motion, AnimatePresence } from 'motion/react';
import { X, AlertTriangle, CheckCircle2 } from 'lucide-react';

export function BottomSheet({ isOpen, onClose, result }: { isOpen: boolean, onClose: () => void, result: any }) {
  if (!result) return null;

  const isError = !result.success;

  const formatKey = (key: string) => {
    return key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-40 backdrop-blur-sm" 
            onClick={onClose} 
          />
          <motion.div 
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 bg-casucci-dark border-t-2 border-casucci-red z-50 rounded-t-3xl p-6 shadow-[0_-10px_40px_rgba(236,28,36,0.2)] max-h-[80vh] overflow-y-auto"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-3">
                {isError ? <AlertTriangle className="text-casucci-red w-8 h-8" /> : <CheckCircle2 className="text-green-500 w-8 h-8" />}
                <h3 className="text-2xl font-bold text-white uppercase tracking-wider">
                  {isError ? 'Error de Cálculo' : 'Resultados'}
                </h3>
              </div>
              <button onClick={onClose} className="text-casucci-gray hover:text-white bg-black/50 p-2 rounded-full transition-colors"><X className="w-5 h-5" /></button>
            </div>
            
            <div className="text-gray-200">
              {isError ? (
                <p className="text-lg border-l-4 border-casucci-red pl-4 py-2 bg-casucci-red/10 rounded-r">{result.error}</p>
              ) : (
                <div className="space-y-4">
                  {Object.entries(result.data).map(([key, value]) => (
                    <div key={key} className="bg-black/50 p-4 rounded-xl border border-casucci-gray/20 flex justify-between items-center">
                      <span className="text-casucci-gray uppercase text-sm font-bold tracking-wider">{formatKey(key)}</span>
                      <span className="text-xl font-bold text-white">{String(value)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            <button onClick={onClose} className="w-full mt-8 bg-transparent border border-casucci-gray text-white font-bold py-3 px-6 rounded hover:bg-casucci-gray/20 active:scale-95 transition-all uppercase tracking-widest">
              Cerrar Panel
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
