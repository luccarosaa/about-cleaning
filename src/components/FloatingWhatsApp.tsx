import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { getGeneralQuoteUrl } from '../utils/whatsapp';
import { EASE_OUT } from '../utils/motion';

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);
  const whatsappUrl = getGeneralQuoteUrl('Botão Flutuante');

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 360;
      setVisible((prev) => (prev === next ? prev : next));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          key="floating-whatsapp-cta"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar no WhatsApp"
          title="Falar no WhatsApp"
          initial={{ opacity: 0, transform: 'scale(0.92) translateY(8px)' }}
          animate={{
            opacity: 1,
            transform: 'scale(1) translateY(0px)',
            transition: { duration: 0.24, ease: EASE_OUT },
          }}
          exit={{
            opacity: 0,
            transform: 'scale(0.94) translateY(6px)',
            transition: { duration: 0.16, ease: EASE_OUT },
          }}
          className="btn-tactile fixed bottom-5 right-5 z-30 inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#042548] hover:bg-[#074C8E] text-white border border-white/12 shadow-[var(--shadow-floating)]"
        >
          <MessageCircle
            className="w-5 h-5 text-[#4ADE80] shrink-0"
            aria-hidden="true"
          />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
