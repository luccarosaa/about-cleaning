import { MessageCircle } from 'lucide-react';
import { getGeneralQuoteUrl } from '../utils/whatsapp';

export function FloatingWhatsApp() {
  const whatsappUrl = getGeneralQuoteUrl('Botão Flutuante');

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Solicitar cotação pelo WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#16A34A] text-white shadow-lg transition-colors duration-150 px-3.5 py-3 sm:px-4 sm:py-3"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden md:inline text-sm font-semibold whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
