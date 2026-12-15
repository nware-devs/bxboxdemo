import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BXO_CONTACT } from '../data/bxoData';
import { WhatsAppBrandIcon } from './SocialIcons';

interface FloatingActionsProps {
  onBookTrial: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onBookTrial }) => {
  return (
    <>
      {/* Standalone Floating WhatsApp Icon (no frame, no box, no capsule) */}
      <a
        href={BXO_CONTACT.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp a BXO Boxing"
        title="Escribir por WhatsApp a BXO"
        className="fixed bottom-16 right-4 md:bottom-6 md:right-6 z-40 inline-flex items-center justify-center transition-transform duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4B400] rounded-full drop-shadow-[0_6px_16px_rgba(0,0,0,0.28)]"
      >
        <WhatsAppBrandIcon className="w-14 h-14" />
      </a>

      {/* Compact Mobile Fixed Bottom Bar */}
      <div className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#141413]/10 px-4 py-2">
        <button
          type="button"
          onClick={onBookTrial}
          className="w-full py-3 px-4 rounded-lg bg-[#F4B400] hover:bg-[#d99b00] text-[#141413] text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
        >
          <span>Prueba tu primera clase gratis ($0)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </>
  );
};
