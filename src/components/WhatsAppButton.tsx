import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../services/settingsService';
import type { SiteSettings } from '../types';

interface WhatsAppButtonProps {
  settings: SiteSettings;
  visible?: boolean;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ settings, visible = true }) => {
  if (!visible || !settings.whatsappEnabled) return null;

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    'Hello KK Interiors & Designs, I would like to discuss an interior design project.'
  );

  if (!whatsappUrl) return null;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with KK Interiors & Designs on WhatsApp"
      className="fixed bottom-6 right-6 z-40 group inline-flex items-center space-x-2 bg-[#26201C] hover:bg-[#B46B4E] text-[#FAF8F5] border border-[#DCD3C5]/40 px-3.5 py-2.5 shadow-lg transition-all duration-300 rounded-xs"
    >
      <MessageCircle className="w-4 h-4 text-[#B46B4E] group-hover:text-white transition-colors" />
      <span className="hidden sm:inline text-[11px] font-sans uppercase tracking-wider font-medium">
        WhatsApp Studio
      </span>
    </a>
  );
};
