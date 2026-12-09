import { motion } from 'motion/react';
import { ArrowDownRight, Star } from 'lucide-react';
import { getGeneralQuoteUrl } from '../utils/whatsapp';
import { EASE_OUT } from '../utils/motion';
import { WhatsAppIcon } from './WhatsAppIcon';

const HERO_BRAND_IMAGE = './assets/aistudio/rs_w_1240_h_620_cg_true_5156edd6.webp';

export function Hero() {
  const whatsappUrl = getGeneralQuoteUrl('Página Inicial');

  return (
    <section
      id="inicio"
      className="relative bg-[#F7F6F2] hero-atmosphere overflow-x-clip lg:min-h-[calc(100vh-4.5rem)] lg:flex lg:items-center"
    >
      <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 pt-8 pb-16 sm:pt-12 sm:pb-20 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
          {/* Brand Visual First: appears on top on mobile and on the left on desktop */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{
                opacity: 0,
                clipPath: 'inset(0 0 8% 0 round 18px)',
                transform: 'scale(1.025)',
              }}
              animate={{
                opacity: 1,
                clipPath: 'inset(0 0 0% 0 round 18px)',
                transform: 'scale(1)',
              }}
              transition={{ duration: 0.7, delay: 0.04, ease: EASE_OUT }}
              className="relative rounded-[18px] overflow-hidden bg-[#0B1524] ring-1 ring-[#0B1524]/10 shadow-[0_24px_54px_-24px_rgba(4,37,72,0.38)] aspect-[16/10] lg:aspect-auto lg:h-[560px] xl:h-[600px]"
            >
              <img
                src={HERO_BRAND_IMAGE}
                alt="Marca About Cleaning em relevo azul sobre superfície arquitetônica clara"
                className="w-full h-full object-cover object-[56%_center]"
                fetchPriority="high"
              />
            </motion.div>
          </div>

          {/* Headline & Direct Conversion: appears below image on mobile and on the right on desktop */}
          <div className="lg:col-span-5">
            <motion.h1
              initial={{ opacity: 0, transform: 'translateY(14px)' }}
              animate={{ opacity: 1, transform: 'translateY(0px)' }}
              transition={{ duration: 0.54, delay: 0.06, ease: EASE_OUT }}
              className="text-[clamp(2.05rem,3.4vw,3.05rem)] leading-[1.08] tracking-[-0.03em] font-semibold text-[#042548] text-balance"
            >
              Produtos e equipamentos de limpeza com padrão profissional
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, transform: 'translateY(10px)' }}
              animate={{ opacity: 1, transform: 'translateY(0px)' }}
              transition={{ duration: 0.48, delay: 0.12, ease: EASE_OUT }}
              className="mt-5 text-[16px] text-[#475569] leading-[1.65] max-w-[48ch]"
            >
              Atendemos hotéis, restaurantes, condomínios, clínicas, comércios e
              residências em Campos do Jordão com consultoria técnica e entrega ágil.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, transform: 'translateY(8px)' }}
              animate={{ opacity: 1, transform: 'translateY(0px)' }}
              transition={{ duration: 0.46, delay: 0.18, ease: EASE_OUT }}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#042548] hover:bg-[#074C8E] text-white text-[14.5px] font-semibold whitespace-nowrap shrink-0 shadow-[0_8px_20px_-8px_rgba(4,37,72,0.45)]"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#4ADE80] shrink-0" />
                <span>Falar no WhatsApp</span>
              </a>

              <a
                href="#marcas"
                className="btn-tactile hover-arrow-shift inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-[#0B1524]/14 bg-white/80 hover:bg-white hover:border-[#074C8E]/40 text-[#042548] text-[14.5px] font-semibold whitespace-nowrap shrink-0"
              >
                <span>Ver marcas</span>
                <ArrowDownRight
                  className="w-4 h-4 text-[#074C8E] arrow-icon shrink-0"
                  aria-hidden="true"
                />
              </a>
            </motion.div>

            {/* Grounded credentials strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.24, ease: EASE_OUT }}
              className="mt-9 pt-6 border-t border-[#0B1524]/8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#475569]"
            >
              <div className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <Star
                  className="w-3.5 h-3.5 text-[#D97706] fill-current shrink-0"
                  aria-hidden="true"
                />
                <span className="font-semibold text-[#0B1524] tabular-nums">5,0</span>
                <span>no Google</span>
              </div>
              <div className="whitespace-nowrap">
                <span className="font-semibold text-[#0B1524] tabular-nums">+60</span>{' '}
                fornecedores
              </div>
              <div className="whitespace-nowrap">
                <span className="font-semibold text-[#0B1524]">Desde 2016</span> na serra
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
