'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { X, Ruler } from 'lucide-react';
import { useEffect } from 'react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const sizeRows = [
  { size: 'XS', chest: '34–36 in / 86–91 cm', waist: '27–29 in / 69–74 cm', length: '27.0 in / 68.5 cm' },
  { size: 'S', chest: '36–38 in / 91–97 cm', waist: '29–31 in / 74–79 cm', length: '28.0 in / 71.0 cm' },
  { size: 'M', chest: '38–40 in / 97–102 cm', waist: '31–33 in / 79–84 cm', length: '29.0 in / 73.5 cm' },
  { size: 'L', chest: '40–43 in / 102–109 cm', waist: '33–36 in / 84–91 cm', length: '30.0 in / 76.0 cm' },
  { size: 'XL', chest: '43–46 in / 109–117 cm', waist: '36–39 in / 91–99 cm', length: '31.0 in / 78.5 cm' },
  { size: 'XXL', chest: '46–49 in / 117–124 cm', waist: '39–42 in / 99–107 cm', length: '32.0 in / 81.0 cm' },
];

export default function SizeGuideModal({ isOpen, onClose }: SizeGuideModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Size Guide"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 w-full max-w-2xl bg-zinc-950 border border-white/15 rounded-2xl p-6 md:p-8 text-white shadow-2xl"
          >
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <Ruler size={18} className="text-white/70" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500">
                    Atelier Fit Reference
                  </p>
                  <h3 className="text-2xl font-display">Size Guide</h3>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/40 transition-colors"
                aria-label="Close size guide"
              >
                <X size={16} />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs md:text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-gray-400 uppercase tracking-wider text-[10px]">
                    <th className="py-3 pr-4">Size</th>
                    <th className="py-3 px-4">Chest</th>
                    <th className="py-3 px-4">Waist</th>
                    <th className="py-3 pl-4">Length</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {sizeRows.map((row) => (
                    <tr key={row.size} className="hover:bg-white/[0.03] transition-colors">
                      <td className="py-3 pr-4 font-semibold text-white">{row.size}</td>
                      <td className="py-3 px-4 text-gray-300">{row.chest}</td>
                      <td className="py-3 px-4 text-gray-300">{row.waist}</td>
                      <td className="py-3 pl-4 text-gray-300">{row.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-6 text-xs text-gray-500 leading-relaxed">
              Oversized streetwear silhouettes are cut with dropped shoulders and extra room across
              the chest. Take your true size for the intended relaxed drape, or size down one size
              for a closer fit.
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
