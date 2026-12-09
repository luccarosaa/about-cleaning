import { ArrowDown, MessageCircle } from 'lucide-react';
import { getGeneralQuoteUrl } from '../utils/whatsapp';

const HERO_BRAND_IMAGE = '/assets/aistudio/rs_w_1240_h_620_cg_true_5156edd6.webp';

export function Hero() {
  const whatsappUrl = getGeneralQuoteUrl('Página Inicial');

  return (
    <section id="inicio" className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Clean, direct brand presentation */}
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#4682B4]">
              Campos do Jordão - SP · Distribuição Profissional e Residencial
            </p>

            <h1 className="mt-3 font-display text-[clamp(1.95rem,3.4vw,2.95rem)] leading-[1.18] tracking-wide font-semibold text-[#074C8E] text-balance">
              Produtos e equipamentos de limpeza para sua empresa e residência
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Entre em contato conosco e conheça as vantagens de ser nosso cliente.
              Atendemos hotéis, restaurantes, condomínios, clínicas, comércios e residências
              com atendimento consultivo direto e entrega em Campos do Jordão.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white text-sm sm:text-base font-semibold transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Solicitar Cotação pelo WhatsApp</span>
              </a>

              <a
                href="#marcas"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md border border-[#074C8E]/30 bg-white hover:border-[#074C8E] text-[#074C8E] text-sm sm:text-base font-semibold transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Ver Marcas em Destaque</span>
                <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Official About Cleaning architectural brand image */}
          <div className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-slate-200 bg-[#F8FAFC]">
              <img
                src={HERO_BRAND_IMAGE}
                alt="Marca About Cleaning em relevo azul sobre superfície arquitetônica clara"
                className="w-full h-full object-cover aspect-[16/10]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
